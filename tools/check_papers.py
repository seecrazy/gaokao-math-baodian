#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check_papers.py — 200 套全真模拟卷组卷校验（v1.2）

运行方式（Windows，无需安装任何东西）：
    python tools\\check_papers.py

原理：用 Windows 自带的 cscript(JScript) 直接跑线上引擎
（assets/js/{bank,mock-paper,paper-tpl-*,paper-pool,paper}.js），
导出全部 200 套卷面，再在 Python 侧断言：
  1. 模板层：≥ 90 个模板（single ≥ 45 / multi ≥ 15 / fill ≥ 15 / solve ≥ 28）、
     每模板参数组合 ≥ 12 且实例 ≥ 12、模板实例总数 ≥ 1100、
     kp 必须存在于 knowledge.js 考点表、展开无错误（TERR/PERR）、引擎无告警；
  2. 卷面结构：200 套 × 19 题，题型/分值序列固定（8×5 + 3×6 + 3×5 + 13/15/15/17/17 = 150）；
  3. 前 60 套两两零重复题（硬断言）；61–200 套的重复只作统计展示；
  4. 前 60 套蓝图硬断言：单选 T7≥2/T1≥1/T2≥1/T5≥1、多选 3 互异专题、
     填空 ≥2 专题且 ≥1 中难、解答槽位专题匹配；
  5. 确定性：独立跑两遍，200 套卷面逐字节一致。

改了题池（bank.js / mock-paper.js / paper-tpl-*.js / paper-pool.js / paper.js）
之后重新运行本脚本即可，无需任何生成物或缓存。"""
import codecs
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HARNESS = os.path.join(ROOT, "tools", "jsharness.js")

errors = []      # 硬失败
infos = []       # 统计/提示


def fail(msg):
    errors.append(msg)


def info(msg):
    infos.append(msg)


def unescape(s):
    """把挂具的 \\uXXXX ASCII 转义还原成可读文本"""
    try:
        return codecs.decode(s.encode("ascii", "replace"), "unicode_escape")
    except Exception:
        return s


def run_harness():
    """把挂具转成 UTF-16LE(带 BOM) 临时文件后交给 cscript，返回输出行列表"""
    with open(HARNESS, "r", encoding="utf-8") as f:
        source = f.read()
    fd, tmp = tempfile.mkstemp(suffix=".js", prefix="gk_jsharness_")
    os.close(fd)
    with open(tmp, "w", encoding="utf-16") as f:  # utf-16 = LE + BOM，WSH 可识别
        f.write(source)
    try:
        proc = subprocess.run(
            ["cscript", "//nologo", tmp, ROOT],
            capture_output=True, timeout=300, cwd=ROOT,
        )
    except FileNotFoundError:
        print("FATAL: 找不到 cscript（Windows Script Host）。请在 Windows 上运行。")
        sys.exit(2)
    except subprocess.TimeoutExpired:
        print("FATAL: cscript 超时（300s）。")
        sys.exit(2)
    finally:
        try:
            os.unlink(tmp)
        except OSError:
            pass
    out = proc.stdout.decode("utf-8", errors="replace")
    lines = [ln.strip() for ln in out.splitlines() if ln.strip()]
    if proc.returncode != 0:
        err = proc.stderr.decode("utf-8", errors="replace")
        fail("cscript 退出码 %d：%s" % (proc.returncode, err.strip()[:500]))
    return lines


def parse(lines):
    data = {"tpl": [], "terr": [], "perr": [], "warn": [], "paper": {}, "pool": None}
    for ln in lines:
        parts = ln.split("|")
        head = parts[0]
        if head == "TPL":
            data["tpl"].append(parts[1:])
        elif head == "TERR":
            data["terr"].append((parts[1], "|".join(parts[2:])))
        elif head == "PERR":
            data["perr"].append("|".join(parts[1:]))
        elif head == "WARN":
            data["warn"].append("|".join(parts[1:]))
        elif head == "PAPER":
            pid = int(parts[1])
            entries = []
            for seg in parts[2:]:
                bits = seg.split(",")
                if len(bits) != 5:
                    fail("PAPER %d 条目格式错误: %s" % (pid, seg))
                    continue
                entries.append({
                    "type": bits[0], "id": bits[1], "topic": bits[2],
                    "max": int(bits[3]), "diff": int(bits[4]),
                })
            data["paper"][pid] = entries
        elif head == "POOL":
            data["pool"] = dict(
                kv.split("=") for kv in parts[1:] if "=" in kv
            )
        elif head == "FATAL":
            fail("挂具致命错误: " + "|".join(parts[1:]))
        # DONE / 其他行忽略
    return data


def check_kps(tpl_rows):
    """knowledge.js 考点表 ⊇ 模板用到的 kp"""
    kp_file = os.path.join(ROOT, "assets", "js", "knowledge.js")
    with open(kp_file, "r", encoding="utf-8") as f:
        src = f.read()
    kps = set(re.findall(r'id:\s*"([a-z0-9-]+)"', src))
    if not kps:
        fail("knowledge.js 未能解析出考点表")
        return
    used = set()
    for row in tpl_rows:
        if len(row) >= 4:
            used.add(row[3])
    unknown = sorted(used - kps)
    if unknown:
        fail("模板使用了不存在的考点: " + ", ".join(unknown))
    else:
        info("考点校验：%d 个模板 kp 全部命中 knowledge.js 的 %d 个考点" %
             (len(tpl_rows), len(kps)))


def check_templates(data):
    if data["terr"]:
        for tid, msg in data["terr"]:
            fail("模板 %s 校验失败: %s" % (tid, unescape(msg)))
    if data["perr"]:
        for msg in data["perr"]:
            fail("模板展开失败: " + unescape(msg))

    rows = data["tpl"]
    if len(rows) < 90:
        fail("模板数不足: %d < 90" % len(rows))
    else:
        info("模板总数: %d（目标 ≥ 90）" % len(rows))

    by_type = {}
    for row in rows:
        tid, ttype, topic, kp, diff, product, inst = row[0], row[1], row[2], row[3], row[4], int(row[5]), int(row[6])
        by_type[ttype] = by_type.get(ttype, 0) + 1
        if product < 12:
            fail("模板 %s 组合数 %d < 12" % (tid, product))
        if inst < 12:
            fail("模板 %s 实例数 %d < 12" % (tid, inst))
    info("模板分型: " + ", ".join("%s=%d" % kv for kv in sorted(by_type.items())))
    for t, minimum in (("single", 45), ("multi", 15), ("fill", 15), ("solve", 28)):
        if by_type.get(t, 0) < minimum:
            fail("%s 模板数 %d < %d" % (t, by_type.get(t, 0), minimum))

    total_inst = sum(int(r[6]) for r in rows)
    if total_inst < 1100:
        fail("模板实例总数 %d < 1100" % total_inst)
    else:
        info("模板实例总数: %d（目标 ≥ 1100）" % total_inst)

    check_kps(rows)


SOLVE_MAX = [13, 15, 15, 17, 17]
STRUCT_MAX = [5] * 8 + [6] * 3 + [5] * 3 + SOLVE_MAX


def check_papers(data):
    papers = data["paper"]
    if sorted(papers.keys()) != list(range(1, 201)):
        fail("卷数异常: 得到 %d 套，编号 %s" %
             (len(papers), "缺" + str(sorted(set(range(1, 201)) - set(papers.keys())))[:80]))
        return

    blueprint_violations_61plus = 0
    repeat_ids_beyond_60 = 0

    def blueprint_ok(entries):
        """返回 (ok, 原因)；只按蓝图检查，供前 60 套硬断言"""
        singles = entries[0:8]
        multis = entries[8:11]
        fills = entries[11:14]
        solves = entries[14:19]
        st = {}
        for q in singles:
            st[q["topic"]] = st.get(q["topic"], 0) + 1
        if st.get("T7", 0) < 2:
            return False, "单选 T7=%d<2" % st.get("T7", 0)
        for t in ("T1", "T2", "T5"):
            if st.get(t, 0) < 1:
                return False, "单选缺 " + t
        if len(set(q["topic"] for q in multis)) != 3:
            return False, "多选专题不互异"
        if len(set(q["topic"] for q in fills)) < 2:
            return False, "填空专题 < 2"
        if not any(q["diff"] >= 2 for q in fills):
            return False, "填空无中难"
        expect = [({"T5", "T6", "T7"}, "解答13"), ({"T3", "T4"}, "解答15"),
                  ({"T3", "T4"}, "解答15"), ({"T2"}, "解答17"), ({"T1"}, "解答17")]
        for q, (allowed, name) in zip(solves, expect):
            if q["topic"] not in allowed:
                return False, "%s 专题 %s ∉ %s" % (name, q["topic",
                                                    ], "/".join(sorted(allowed)))
        return True, ""

    seen = {}          # qid -> 首次出现的套号
    zero_zone_dup = 0
    for pid in range(1, 201):
        e = papers[pid]
        if len(e) != 19:
            fail("第 %d 套题数 %d ≠ 19" % (pid, len(e)))
            continue
        types = [q["type"] for q in e]
        want_types = ["single"] * 8 + ["multi"] * 3 + ["fill"] * 3 + ["solve"] * 5
        if types != want_types:
            fail("第 %d 套题型序列错误: %s" % (pid, ",".join(types)))
        maxs = [q["max"] for q in e]
        if maxs != STRUCT_MAX:
            fail("第 %d 套分值序列错误: %s" % (pid, maxs))
        if sum(maxs) != 150:
            fail("第 %d 套总分 %d ≠ 150" % (pid, sum(maxs)))
        for q in e:
            if q["diff"] not in (1, 2, 3):
                fail("第 %d 套 %s diff=%d 非法" % (pid, q["id"], q["diff"]))
        ids = [q["id"] for q in e]
        if len(set(ids)) != 19:
            dup = [i for i in set(ids) if ids.count(i) > 1]
            fail("第 %d 套内部重复题: %s" % (pid, ",".join(dup)))

        ok, why = blueprint_ok(e)
        if pid <= 60:
            if not ok:
                fail("第 %d 套蓝图违规: %s" % (pid, why))
        elif not ok:
            blueprint_violations_61plus += 1

        for qid in ids:
            prev = seen.get(qid)
            if prev is not None:
                if pid <= 60 and prev <= 60:
                    zero_zone_dup += 1
                    fail("零重复违规: 题 %s 同时出现在第 %d、%d 套" % (qid, prev, pid))
                else:
                    repeat_ids_beyond_60 += 1
            else:
                seen[qid] = pid

    if zero_zone_dup == 0:
        info("前 60 套两两零重复: √（60 × 19 = 1140 个题位全部互异）")
    info("第 61 套起的重复题位: %d（统计项，不作断言）" % repeat_ids_beyond_60)
    if blueprint_violations_61plus:
        info("61–200 套蓝图软违规: %d 套（统计项）" % blueprint_violations_61plus)


def check_determinism(lines_a, lines_b):
    pa = [ln for ln in lines_a if ln.startswith("PAPER|")]
    pb = [ln for ln in lines_b if ln.startswith("PAPER|")]
    if pa != pb:
        diff = sum(1 for x, y in zip(pa, pb) if x != y) + abs(len(pa) - len(pb))
        fail("确定性失败: 两遍运行有 %d 套卷面不一致" % diff)
    else:
        info("确定性: 两遍独立运行 200 套卷面逐字节一致 √")


def check_pool(data):
    pool = data["pool"]
    if not pool:
        fail("缺少 POOL 统计行")
        return
    info("模板实例池: single=%s multi=%s fill=%s solve=%s；手写解答题=%s；实例索引=%s" %
         (pool.get("single"), pool.get("multi"), pool.get("fill"),
          pool.get("solve"), pool.get("mocksolve"), pool.get("index")))
    if data["warn"]:
        for w in data["warn"]:
            fail("引擎告警: " + unescape(w))


def main():
    if not os.path.exists(HARNESS):
        print("FATAL: 缺少 tools/jsharness.js")
        return 2

    print("=" * 60)
    print("高考数学满分宝典 · 200 套组卷校验")
    print("=" * 60)

    lines_a = run_harness()
    data_a = parse(lines_a)
    if not any(ln.startswith("DONE") for ln in lines_a):
        fail("挂具未跑到 DONE（引擎中途崩溃）")

    lines_b = run_harness()  # 独立进程第二遍 → 确定性
    data_b = parse(lines_b)

    check_templates(data_a)
    check_pool(data_a)
    check_papers(data_a)
    check_determinism(lines_a, lines_b)

    print()
    for msg in infos:
        print("  · " + msg)
    print()
    if errors:
        for msg in errors[:40]:
            print("  × " + msg)
        if len(errors) > 40:
            print("  … 另有 %d 条失败" % (len(errors) - 40))
        print()
        print("结果：FAIL（%d 项）" % len(errors))
        return 1
    print("结果：PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
