/* jsharness.js — 用 Windows 自带 cscript (JScript/ES3) 跑组卷引擎的挂具
   用法: cscript //nologo tools\jsharness.js <repo_root>
   输出（全部 ASCII，非 ASCII 一律转成 \uXXXX）:
     POOL|single=N|multi=N|fill=N|solve=N|index=N|templates=N
     TPL|<id>|<type>|<topic>|<kp>|<diff>|<product>|<instCount>
     TERR|<tplId>|<msg>      模板静态校验失败
     PERR|<msg>              模板展开失败（paper-pool.js 记录）
     WARN|<msg>              引擎运行告警（题池不足等）
     PAPER|<id>|<type>,<qid>,<topic>,<max>,<diff>|...(19 项)
     DONE
   依赖文件: assets/js/{bank,mock-paper,paper-tpl-*,paper-pool,paper}.js
   说明: paper.js 只需要 window.GK 存在，故不加载 core.js/document 相关代码。 */

/* ---------- 输出工具（ASCII 转义） ---------- */
function ascii(s) {
  var out = "", i, c;
  s = String(s);
  for (i = 0; i < s.length; i++) {
    c = s.charCodeAt(i);
    if (c > 126 || c < 32) {
      var hex = c.toString(16);
      out += "\\u" + ("0000" + hex).substring(hex.length);
    } else {
      out += s.charAt(i);
    }
  }
  return out;
}
function echo(line) { WScript.Echo(line); }

/* ---------- ES3 垫片（JScript 5.x 缺 ES5 数组方法） ---------- */
if (!Array.prototype.forEach) {
  Array.prototype.forEach = function (fn, self) {
    for (var i = 0; i < this.length; i++) {
      if (i in this) fn.call(self, this[i], i, this);
    }
  };
}
if (!Array.prototype.map) {
  Array.prototype.map = function (fn, self) {
    var r = [];
    for (var i = 0; i < this.length; i++) {
      if (i in this) r[i] = fn.call(self, this[i], i, this);
    }
    return r;
  };
}
if (!Array.prototype.filter) {
  Array.prototype.filter = function (fn, self) {
    var r = [];
    for (var i = 0; i < this.length; i++) {
      if (i in this && fn.call(self, this[i], i, this)) r.push(this[i]);
    }
    return r;
  };
}
if (!Array.prototype.some) {
  Array.prototype.some = function (fn, self) {
    for (var i = 0; i < this.length; i++) {
      if (i in this && fn.call(self, this[i], i, this)) return true;
    }
    return false;
  };
}
if (!Array.prototype.every) {
  Array.prototype.every = function (fn, self) {
    for (var i = 0; i < this.length; i++) {
      if (i in this && !fn.call(self, this[i], i, this)) return false;
    }
    return true;
  };
}
if (!Array.prototype.indexOf) {
  Array.prototype.indexOf = function (v) {
    for (var i = 0; i < this.length; i++) {
      if (i in this && this[i] === v) return i;
    }
    return -1;
  };
}
if (!Array.isArray) {
  Array.isArray = function (x) {
    return Object.prototype.toString.call(x) === "[object Array]";
  };
}
if (!Object.keys) {
  Object.keys = function (o) {
    var r = [];
    for (var k in o) {
      if (Object.prototype.hasOwnProperty.call(o, k)) r.push(k);
    }
    return r;
  };
}
if (!Math.imul) {
  Math.imul = function (a, b) {
    var ah = (a >>> 16) & 0xffff, al = a & 0xffff;
    var bh = (b >>> 16) & 0xffff, bl = b & 0xffff;
    return ((al * bl) + (((ah * bl + al * bh) << 16) >>> 0)) | 0;
  };
}
if (!String.prototype.trim) {
  String.prototype.trim = function () {
    return this.replace(/^\s+|\s+$/g, "");
  };
}

/* ---------- 最小 window / console ---------- */
var window = { GK: {} };
var warnings = [];
var console = {
  warn: function (m) { warnings.push(String(m)); },
  log: function (m) { warnings.push(String(m)); },
  error: function (m) { warnings.push(String(m)); }
};

/* ---------- 文件读取（ADODB.Stream 按 UTF-8 解码；失败退回 FSO） ---------- */
var fso = new ActiveXObject("Scripting.FileSystemObject");

function readFile(path) {
  try {
    var st = new ActiveXObject("ADODB.Stream");
    st.Type = 2;          // text
    st.Charset = "utf-8";
    st.Open();
    st.LoadFromFile(path);
    var txt = st.ReadText();
    st.Close();
    return txt;
  } catch (e) {
    var tf = fso.OpenTextFile(path, 1, false); // 0 = ASCII 退回
    var t = tf.ReadAll();
    tf.Close();
    return t;
  }
}

function joinPath(a, b) {
  if (a.charAt(a.length - 1) === "\\" || a.charAt(a.length - 1) === "/") return a + b;
  return a + "\\" + b;
}

/* ---------- 载入引擎源文件 ---------- */
var args = WScript.Arguments;
var root = args.length > 0 ? String(args(0)) : ".";
var jsDir = joinPath(root, "assets\\js");

function load(name) {
  var path = joinPath(jsDir, name);
  if (!fso.FileExists(path)) {
    echo("FATAL|missing file: " + name);
    WScript.Quit(2);
  }
  eval(readFile(path));
}

load("bank.js");
load("mock-paper.js");

/* paper-tpl-*.js 按文件名排序加载 */
var tplFiles = [];
var folder = fso.GetFolder(jsDir);
var enum1 = new Enumerator(folder.Files);
for (; !enum1.atEnd(); enum1.moveNext()) {
  var f = enum1.item();
  if (/^paper-tpl-[a-z0-9-]+\.js$/.test(f.Name)) tplFiles.push(f.Name);
}
tplFiles.sort();
tplFiles.forEach(function (n) { load(n); });

load("paper-pool.js");
load("paper.js");

/* ---------- 模板静态校验 ---------- */
var api = window.GK_POOL_API;
var templates = window.GK_TEMPLATES || [];
var seenTpl = {};

templates.forEach(function (t) {
  function err(msg) { echo("TERR|" + (t && t.id ? t.id : "?") + "|" + ascii(msg)); }
  if (!t || typeof t !== "object") { err("模板不是对象"); return; }
  if (!t.id || !/^[a-z0-9][a-z0-9-]*$/.test(t.id)) err("id 非法");
  else if (seenTpl[t.id]) err("id 重复");
  seenTpl[t.id] = 1;
  if (["single", "multi", "fill", "solve"].indexOf(t.type) < 0) err("type 非法");
  if (!/^T[1-7]$/.test(String(t.topic))) err("topic 非法");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(t.kp))) err("kp 非法");
  if ([1, 2, 3].indexOf(t.diff) < 0) err("diff 非法");

  var product = 0;
  try { product = api.combos(t.vars).length; }
  catch (e) { err("vars: " + e.message); }
  if (product && product < 12) err("组合数不足: " + product + " < 12");

  if (t.type === "fill") {
    if (!t.accept || !t.accept.length) err("缺 accept");
    else t.accept.forEach(function (a) {
      if (!/\{\{[^{}]+\}\}/.test(String(a))) err("accept 无表达式: " + a);
    });
  } else if (t.type === "solve") {
    if ([13, 15, 17].indexOf(t.max) < 0) err("max 须为 13/15/17: " + t.max);
    if (!t.points || !t.points.length) err("缺 points");
    else {
      var sum = 0, bad = false;
      t.points.forEach(function (p) {
        if (!p || typeof p.t !== "string" || !p.t.length) bad = true;
        if (!p || typeof p.s !== "number" || p.s <= 0) bad = true;
        else sum += p.s;
      });
      if (bad) err("points 条目须 {t:非空字符串, s:正数}");
      if (sum !== t.max) err("points 分值和 " + sum + " ≠ max " + t.max);
    }
    if (typeof t.ref !== "string" || !t.ref.length) err("缺 ref 参考解答");
  } else {
    if (!t.options || t.options.length !== 4) err("options 须 4 项");
    if (!t.answer || !t.answer.length) err("缺 answer");
    else {
      t.answer.forEach(function (i) {
        if (typeof i !== "number" || i < 0 || i > 3) err("answer 下标越界: " + i);
      });
      if (t.type === "single" && t.answer.length !== 1) err("单选 answer 须 1 项");
      if (t.answerExpr && t.options && t.options[t.answer[0]] !== undefined) {
        if (String(t.options[t.answer[0]]).indexOf("{{" + t.answerExpr + "}}") < 0) {
          err("正确选项未内含 answerExpr {{" + t.answerExpr + "}}");
        }
      }
    }
    /* 纯数值选项逐组合互异（防 distractor 撞正确值/互相撞） */
    if (t.options && t.options.length === 4 && product) {
      var pure = [];
      t.options.forEach(function (o, idx) {
        var m = /^\{\{([^{}]+)\}\}$/.exec(String(o));
        if (m) pure.push([idx, m[1]]);
      });
      if (pure.length >= 2) {
        var envs = api.combos(t.vars);
        if (envs.length > api.maxCombos) envs = envs.slice(0, api.maxCombos);
        envs.forEach(function (env, n) {
          var seen = {};
          pure.forEach(function (p) {
            var v;
            try { v = api.evalExpr(p[1], env); }
            catch (e2) { err("选项表达式: " + e2.message); return; }
            if (seen[v] !== undefined) {
              err("组合 #" + (n + 1) + " 选项 " + (seen[v] + 1) + "/" + (p[0] + 1) +
                " 数值撞车: " + v);
            } else {
              seen[v] = p[0];
            }
          });
        });
      }
    }
  }
  echo("TPL|" + t.id + "|" + t.type + "|" + t.topic + "|" + t.kp + "|" + t.diff +
    "|" + product + "|" + (product > api.maxCombos ? api.maxCombos : product));
});

/* 展开错误（paper-pool.js 收集） */
(window.GK_POOL_ERRORS || []).forEach(function (m) {
  echo("PERR|" + ascii(m));
});

/* ---------- 题池统计 ---------- */
var pool = window.GK_PAPER_POOL || { single: [], multi: [], fill: [] };
var solves = [];
(window.GK_MOCK || []).forEach(function (q) {
  if (q.type === "solve") solves.push(q);
});
echo("POOL|single=" + pool.single.length + "|multi=" + pool.multi.length +
  "|fill=" + pool.fill.length + "|solve=" + (pool.solve ? pool.solve.length : 0) +
  "|mocksolve=" + solves.length +
  "|index=" + Object.keys(window.GK_POOL_INDEX || {}).length +
  "|templates=" + templates.length);

/* ---------- 组卷 1..200 并输出 ---------- */
var P = window.GK.PAPER;
for (var id = 1; id <= P.count; id++) {
  var paper = P.build(id);
  var parts = [];
  paper.forEach(function (q) {
    parts.push(q.type + "," + q.id + "," + q.topic + "," + q.max + "," + (q.diff || 2));
  });
  echo("PAPER|" + id + "|" + parts.join("|"));
}

warnings.forEach(function (w) { echo("WARN|" + ascii(w)); });
echo("DONE");
