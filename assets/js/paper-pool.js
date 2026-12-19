/* 高考数学满分宝典 · 参数化模板引擎（v1.2 题池扩容）
   模板 = 题干/选项/讲解里的 {{整数算术表达式}} + 参数域；展开后成为具体题目实例。
   数据：window.GK_TEMPLATES（paper-tpl-*.js 各文件 concat 注入，见文末格式说明）。
   产物：
     window.GK_PAPER_POOL = { single:[], multi:[], fill:[] }  组卷引擎（paper.js）读取
     window.GK_POOL_INDEX = { 实例id: 题目 }                   错题本解析（quiz.js）读取
     window.GK_POOL_ERRORS = []                                展开失败的模板（check_papers 拦截）
   模板格式（vars 为 [名称, 取值数组] 对的数组，顺序即展开顺序，最后一个参数变化最快）：
     { id: "ts7-01", type: "single", topic: "T7", kp: "set-ops", diff: 1,
       vars: [["n", [3, 4, 5]], ["m", [1, 2]]],          // 组合数 = 3×2 = 6（须 ≥ 12）
       stem: "…{{n}}…{{m}}…{{n*m+1}}…",
       options: ["{{n+m}}", "{{n-m}}", "{{n*m}}", "{{n+m+1}}"],  // 固定 4 项
       answer: [2],                                       // 正确选项下标（固定）
       answerExpr: "n*m",                                 // 可选：正确选项须内含 {{n*m}}（校验用）
       explain: "…{{n}}×{{m}} = {{n*m}}…" }
     填空题用 accept 代替 options/answer：
       { id: "tf-01", type: "fill", …, accept: ["{{a+b}}", "{{b+a}}"] }
     解答题（v1.3/B3 题池）用 max/points/ref：
       { id: "ts-01", type: "solve", …, max: 13,
         points: [{ t: "第 1 步：…{{n}}…", s: 4 }, { t: "…", s: 9 }],  // s 之和须 = max
         ref: "参考解答…{{n*m}}…" }
   表达式规则：只允许 数字、参数名、+ - * / ( ) 与一元负号；中间可为小数（如 6/2），
   但每个组合的最终结果必须是整数（否则该模板展开失败并记入 GK_POOL_ERRORS）。
   同一模板所有选项的数值不得与正确选项相同（工具校验纯数值选项）。 */
(function () {
  "use strict";

  var MAX_COMBOS = 24; // 每模板最多展开的组合数（截断前 24 个）
  var errors = [];

  /* ---------- {{expr}} 求值：递归下降，只认整数算术 ---------- */
  function evalExpr(expr, env) {
    var s = String(expr).replace(/\s+/g, "");
    var pos = 0;

    function peek() { return s.charAt(pos); }

    function parseExpr() {
      var v = parseTerm();
      while (peek() === "+" || peek() === "-") {
        var op = s.charAt(pos); pos++;
        var r = parseTerm();
        v = op === "+" ? v + r : v - r;
      }
      return v;
    }

    function parseTerm() {
      var v = parseFactor();
      while (peek() === "*" || peek() === "/") {
        var op = s.charAt(pos); pos++;
        var r = parseFactor();
        if (op === "*") v = v * r;
        else {
          if (r === 0) throw new Error("除数为 0");
          v = v / r;
        }
      }
      return v;
    }

    function parseFactor() {
      var c = peek();
      if (c === "-") { pos++; return -parseFactor(); }
      if (c === "+") { pos++; return parseFactor(); }
      if (c === "(") {
        pos++;
        var v = parseExpr();
        if (peek() !== ")") throw new Error("缺右括号 @" + pos);
        pos++;
        return v;
      }
      var m = /^\d+(\.\d+)?/.exec(s.substring(pos));
      if (m) { pos += m[0].length; return parseFloat(m[0]); }
      m = /^[a-zA-Z_][a-zA-Z0-9_]*/.exec(s.substring(pos));
      if (m) {
        pos += m[0].length;
        var name = m[0];
        if (!Object.prototype.hasOwnProperty.call(env, name)) {
          throw new Error("未知参数 " + name);
        }
        return env[name];
      }
      throw new Error("意外字符 “" + c + "” @" + pos);
    }

    var val = parseExpr();
    if (pos !== s.length) throw new Error("表达式尾部残留 @" + pos);
    if (typeof val !== "number" || val !== Math.floor(val)) {
      throw new Error("结果非整数：" + val);
    }
    return val;
  }

  function subst(str, env) {
    return String(str).replace(/\{\{([^{}]*)\}\}/g, function (all, e) {
      try {
        return String(evalExpr(e, env));
      } catch (err) {
        throw new Error("表达式 “" + e + "”：" + err.message);
      }
    });
  }

  /* ---------- 参数组合（最后一位参数变化最快） ---------- */
  function combos(vars) {
    if (!vars || !vars.length) return [{}];
    var names = [], lists = [], i;
    for (i = 0; i < vars.length; i++) {
      if (!vars[i] || vars[i].length !== 2 || !vars[i][1] || !vars[i][1].length) {
        throw new Error("vars 格式错误（应为 [名称, 取值数组] 对）");
      }
      names.push(vars[i][0]);
      lists.push(vars[i][1]);
    }
    var acc = [{}];
    for (i = 0; i < names.length; i++) {
      var next = [], j, k;
      for (j = 0; j < acc.length; j++) {
        for (k = 0; k < lists[i].length; k++) {
          var copy = {}, key;
          for (key in acc[j]) {
            if (Object.prototype.hasOwnProperty.call(acc[j], key)) copy[key] = acc[j][key];
          }
          copy[names[i]] = lists[i][k];
          next.push(copy);
        }
      }
      acc = next;
    }
    return acc;
  }

  /* ---------- 展开单个模板 → 实例数组 ---------- */
  function expandTemplate(t) {
    var envs = combos(t.vars).slice(0, MAX_COMBOS);
    return envs.map(function (env, n) {
      var inst = {
        id: t.id + "#" + (n + 1),
        topic: t.topic,
        kp: t.kp,
        diff: t.diff,
        type: t.type,
        stem: subst(t.stem, env),
        explain: t.explain ? subst(t.explain, env) : ""
      };
      if (t.type === "fill") {
        inst.accept = (t.accept || []).map(function (a) { return subst(a, env); });
      } else if (t.type === "solve") {
        /* 解答题：max 固定（槽位分值），评分点分值 s 固定（总和须等于 max），
           评分点文字与参考解答走 {{}} 替换 */
        inst.max = t.max;
        inst.points = (t.points || []).map(function (p) {
          return { t: subst(p.t, env), s: p.s };
        });
        inst.ref = t.ref ? subst(t.ref, env) : "";
      } else {
        inst.options = (t.options || []).map(function (o) { return subst(o, env); });
        inst.answer = (t.answer || []).slice();
      }
      return inst;
    });
  }

  /* ---------- 加载时展开 ---------- */
  function build() {
    var pool = { single: [], multi: [], fill: [], solve: [] };
    var index = {};
    var templates = window.GK_TEMPLATES || [];
    var seenIds = {};

    templates.forEach(function (t) {
      try {
        if (!t || !t.id || !pool[t.type]) throw new Error("缺 id 或 type 非法");
        if (seenIds[t.id]) throw new Error("模板 id 重复");
        seenIds[t.id] = 1;
        var insts = expandTemplate(t);
        insts.forEach(function (inst) {
          if (index[inst.id]) throw new Error("实例 id 重复：" + inst.id);
          index[inst.id] = inst;
          pool[t.type].push(inst);
        });
      } catch (err) {
        errors.push((t && t.id ? t.id : "?") + ": " + err.message);
      }
    });

    window.GK_PAPER_POOL = pool;
    window.GK_POOL_INDEX = index;
    window.GK_POOL_ERRORS = errors;
    if (errors.length && window.console) {
      console.warn("[paper-pool] " + errors.length + " 个模板展开失败：\n" + errors.join("\n"));
    }
  }

  build();

  /* 供 tools/check_papers.py 的 JScript 挂具做静态校验 */
  window.GK_POOL_API = {
    evalExpr: evalExpr,
    subst: subst,
    combos: combos,
    expandTemplate: expandTemplate,
    maxCombos: MAX_COMBOS
  };
})();
