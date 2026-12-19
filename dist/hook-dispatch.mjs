#!/usr/bin/env node
import { createRequire as __createRequire } from "node:module";
const require = __createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/content-type/index.js
var require_content_type = __commonJS({
  "node_modules/content-type/index.js"(exports) {
    "use strict";
    var PARAM_REGEXP = /; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g;
    var TEXT_REGEXP = /^[\u000b\u0020-\u007e\u0080-\u00ff]+$/;
    var TOKEN_REGEXP = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
    var QESC_REGEXP = /\\([\u000b\u0020-\u00ff])/g;
    var QUOTE_REGEXP = /([\\"])/g;
    var TYPE_REGEXP = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
    exports.format = format;
    exports.parse = parse2;
    function format(obj) {
      if (!obj || typeof obj !== "object") {
        throw new TypeError("argument obj is required");
      }
      var parameters = obj.parameters;
      var type = obj.type;
      if (!type || !TYPE_REGEXP.test(type)) {
        throw new TypeError("invalid type");
      }
      var string3 = type;
      if (parameters && typeof parameters === "object") {
        var param;
        var params = Object.keys(parameters).sort();
        for (var i = 0; i < params.length; i++) {
          param = params[i];
          if (!TOKEN_REGEXP.test(param)) {
            throw new TypeError("invalid parameter name");
          }
          string3 += "; " + param + "=" + qstring(parameters[param]);
        }
      }
      return string3;
    }
    function parse2(string3) {
      if (!string3) {
        throw new TypeError("argument string is required");
      }
      var header = typeof string3 === "object" ? getcontenttype(string3) : string3;
      if (typeof header !== "string") {
        throw new TypeError("argument string is required to be a string");
      }
      var index = header.indexOf(";");
      var type = index !== -1 ? header.slice(0, index).trim() : header.trim();
      if (!TYPE_REGEXP.test(type)) {
        throw new TypeError("invalid media type");
      }
      var obj = new ContentType(type.toLowerCase());
      if (index !== -1) {
        var key;
        var match;
        var value;
        PARAM_REGEXP.lastIndex = index;
        while (match = PARAM_REGEXP.exec(header)) {
          if (match.index !== index) {
            throw new TypeError("invalid parameter format");
          }
          index += match[0].length;
          key = match[1].toLowerCase();
          value = match[2];
          if (value.charCodeAt(0) === 34) {
            value = value.slice(1, -1);
            if (value.indexOf("\\") !== -1) {
              value = value.replace(QESC_REGEXP, "$1");
            }
          }
          obj.parameters[key] = value;
        }
        if (index !== header.length) {
          throw new TypeError("invalid parameter format");
        }
      }
      return obj;
    }
    function getcontenttype(obj) {
      var header;
      if (typeof obj.getHeader === "function") {
        header = obj.getHeader("content-type");
      } else if (typeof obj.headers === "object") {
        header = obj.headers && obj.headers["content-type"];
      }
      if (typeof header !== "string") {
        throw new TypeError("content-type header is missing from object");
      }
      return header;
    }
    function qstring(val) {
      var str = String(val);
      if (TOKEN_REGEXP.test(str)) {
        return str;
      }
      if (str.length > 0 && !TEXT_REGEXP.test(str)) {
        throw new TypeError("invalid parameter value");
      }
      return '"' + str.replace(QUOTE_REGEXP, "\\$1") + '"';
    }
    function ContentType(type) {
      this.parameters = /* @__PURE__ */ Object.create(null);
      this.type = type;
    }
  }
});

// node_modules/ajv/dist/compile/codegen/code.js
var require_code = __commonJS({
  "node_modules/ajv/dist/compile/codegen/code.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.regexpCode = exports.getEsmExportName = exports.getProperty = exports.safeStringify = exports.stringify = exports.strConcat = exports.addCodeArg = exports.str = exports._ = exports.nil = exports._Code = exports.Name = exports.IDENTIFIER = exports._CodeOrName = void 0;
    var _CodeOrName = class {
    };
    exports._CodeOrName = _CodeOrName;
    exports.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
    var Name = class extends _CodeOrName {
      constructor(s) {
        super();
        if (!exports.IDENTIFIER.test(s))
          throw new Error("CodeGen: name must be a valid identifier");
        this.str = s;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        return false;
      }
      get names() {
        return { [this.str]: 1 };
      }
    };
    exports.Name = Name;
    var _Code = class extends _CodeOrName {
      constructor(code) {
        super();
        this._items = typeof code === "string" ? [code] : code;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        if (this._items.length > 1)
          return false;
        const item = this._items[0];
        return item === "" || item === '""';
      }
      get str() {
        var _a;
        return (_a = this._str) !== null && _a !== void 0 ? _a : this._str = this._items.reduce((s, c) => `${s}${c}`, "");
      }
      get names() {
        var _a;
        return (_a = this._names) !== null && _a !== void 0 ? _a : this._names = this._items.reduce((names, c) => {
          if (c instanceof Name)
            names[c.str] = (names[c.str] || 0) + 1;
          return names;
        }, {});
      }
    };
    exports._Code = _Code;
    exports.nil = new _Code("");
    function _(strs, ...args) {
      const code = [strs[0]];
      let i = 0;
      while (i < args.length) {
        addCodeArg(code, args[i]);
        code.push(strs[++i]);
      }
      return new _Code(code);
    }
    exports._ = _;
    var plus = new _Code("+");
    function str(strs, ...args) {
      const expr = [safeStringify(strs[0])];
      let i = 0;
      while (i < args.length) {
        expr.push(plus);
        addCodeArg(expr, args[i]);
        expr.push(plus, safeStringify(strs[++i]));
      }
      optimize(expr);
      return new _Code(expr);
    }
    exports.str = str;
    function addCodeArg(code, arg) {
      if (arg instanceof _Code)
        code.push(...arg._items);
      else if (arg instanceof Name)
        code.push(arg);
      else
        code.push(interpolate(arg));
    }
    exports.addCodeArg = addCodeArg;
    function optimize(expr) {
      let i = 1;
      while (i < expr.length - 1) {
        if (expr[i] === plus) {
          const res = mergeExprItems(expr[i - 1], expr[i + 1]);
          if (res !== void 0) {
            expr.splice(i - 1, 3, res);
            continue;
          }
          expr[i++] = "+";
        }
        i++;
      }
    }
    function mergeExprItems(a, b) {
      if (b === '""')
        return a;
      if (a === '""')
        return b;
      if (typeof a == "string") {
        if (b instanceof Name || a[a.length - 1] !== '"')
          return;
        if (typeof b != "string")
          return `${a.slice(0, -1)}${b}"`;
        if (b[0] === '"')
          return a.slice(0, -1) + b.slice(1);
        return;
      }
      if (typeof b == "string" && b[0] === '"' && !(a instanceof Name))
        return `"${a}${b.slice(1)}`;
      return;
    }
    function strConcat(c1, c2) {
      return c2.emptyStr() ? c1 : c1.emptyStr() ? c2 : str`${c1}${c2}`;
    }
    exports.strConcat = strConcat;
    function interpolate(x) {
      return typeof x == "number" || typeof x == "boolean" || x === null ? x : safeStringify(Array.isArray(x) ? x.join(",") : x);
    }
    function stringify(x) {
      return new _Code(safeStringify(x));
    }
    exports.stringify = stringify;
    function safeStringify(x) {
      return JSON.stringify(x).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    }
    exports.safeStringify = safeStringify;
    function getProperty(key) {
      return typeof key == "string" && exports.IDENTIFIER.test(key) ? new _Code(`.${key}`) : _`[${key}]`;
    }
    exports.getProperty = getProperty;
    function getEsmExportName(key) {
      if (typeof key == "string" && exports.IDENTIFIER.test(key)) {
        return new _Code(`${key}`);
      }
      throw new Error(`CodeGen: invalid export name: ${key}, use explicit $id name mapping`);
    }
    exports.getEsmExportName = getEsmExportName;
    function regexpCode(rx) {
      return new _Code(rx.toString());
    }
    exports.regexpCode = regexpCode;
  }
});

// node_modules/ajv/dist/compile/codegen/scope.js
var require_scope = __commonJS({
  "node_modules/ajv/dist/compile/codegen/scope.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ValueScope = exports.ValueScopeName = exports.Scope = exports.varKinds = exports.UsedValueState = void 0;
    var code_1 = require_code();
    var ValueError = class extends Error {
      constructor(name) {
        super(`CodeGen: "code" for ${name} not defined`);
        this.value = name.value;
      }
    };
    var UsedValueState;
    (function(UsedValueState2) {
      UsedValueState2[UsedValueState2["Started"] = 0] = "Started";
      UsedValueState2[UsedValueState2["Completed"] = 1] = "Completed";
    })(UsedValueState || (exports.UsedValueState = UsedValueState = {}));
    exports.varKinds = {
      const: new code_1.Name("const"),
      let: new code_1.Name("let"),
      var: new code_1.Name("var")
    };
    var Scope = class {
      constructor({ prefixes, parent } = {}) {
        this._names = {};
        this._prefixes = prefixes;
        this._parent = parent;
      }
      toName(nameOrPrefix) {
        return nameOrPrefix instanceof code_1.Name ? nameOrPrefix : this.name(nameOrPrefix);
      }
      name(prefix) {
        return new code_1.Name(this._newName(prefix));
      }
      _newName(prefix) {
        const ng = this._names[prefix] || this._nameGroup(prefix);
        return `${prefix}${ng.index++}`;
      }
      _nameGroup(prefix) {
        var _a, _b;
        if (((_b = (_a = this._parent) === null || _a === void 0 ? void 0 : _a._prefixes) === null || _b === void 0 ? void 0 : _b.has(prefix)) || this._prefixes && !this._prefixes.has(prefix)) {
          throw new Error(`CodeGen: prefix "${prefix}" is not allowed in this scope`);
        }
        return this._names[prefix] = { prefix, index: 0 };
      }
    };
    exports.Scope = Scope;
    var ValueScopeName = class extends code_1.Name {
      constructor(prefix, nameStr) {
        super(nameStr);
        this.prefix = prefix;
      }
      setValue(value, { property, itemIndex }) {
        this.value = value;
        this.scopePath = (0, code_1._)`.${new code_1.Name(property)}[${itemIndex}]`;
      }
    };
    exports.ValueScopeName = ValueScopeName;
    var line = (0, code_1._)`\n`;
    var ValueScope = class extends Scope {
      constructor(opts) {
        super(opts);
        this._values = {};
        this._scope = opts.scope;
        this.opts = { ...opts, _n: opts.lines ? line : code_1.nil };
      }
      get() {
        return this._scope;
      }
      name(prefix) {
        return new ValueScopeName(prefix, this._newName(prefix));
      }
      value(nameOrPrefix, value) {
        var _a;
        if (value.ref === void 0)
          throw new Error("CodeGen: ref must be passed in value");
        const name = this.toName(nameOrPrefix);
        const { prefix } = name;
        const valueKey = (_a = value.key) !== null && _a !== void 0 ? _a : value.ref;
        let vs = this._values[prefix];
        if (vs) {
          const _name = vs.get(valueKey);
          if (_name)
            return _name;
        } else {
          vs = this._values[prefix] = /* @__PURE__ */ new Map();
        }
        vs.set(valueKey, name);
        const s = this._scope[prefix] || (this._scope[prefix] = []);
        const itemIndex = s.length;
        s[itemIndex] = value.ref;
        name.setValue(value, { property: prefix, itemIndex });
        return name;
      }
      getValue(prefix, keyOrRef) {
        const vs = this._values[prefix];
        if (!vs)
          return;
        return vs.get(keyOrRef);
      }
      scopeRefs(scopeName, values = this._values) {
        return this._reduceValues(values, (name) => {
          if (name.scopePath === void 0)
            throw new Error(`CodeGen: name "${name}" has no value`);
          return (0, code_1._)`${scopeName}${name.scopePath}`;
        });
      }
      scopeCode(values = this._values, usedValues, getCode) {
        return this._reduceValues(values, (name) => {
          if (name.value === void 0)
            throw new Error(`CodeGen: name "${name}" has no value`);
          return name.value.code;
        }, usedValues, getCode);
      }
      _reduceValues(values, valueCode, usedValues = {}, getCode) {
        let code = code_1.nil;
        for (const prefix in values) {
          const vs = values[prefix];
          if (!vs)
            continue;
          const nameSet = usedValues[prefix] = usedValues[prefix] || /* @__PURE__ */ new Map();
          vs.forEach((name) => {
            if (nameSet.has(name))
              return;
            nameSet.set(name, UsedValueState.Started);
            let c = valueCode(name);
            if (c) {
              const def = this.opts.es5 ? exports.varKinds.var : exports.varKinds.const;
              code = (0, code_1._)`${code}${def} ${name} = ${c};${this.opts._n}`;
            } else if (c = getCode === null || getCode === void 0 ? void 0 : getCode(name)) {
              code = (0, code_1._)`${code}${c}${this.opts._n}`;
            } else {
              throw new ValueError(name);
            }
            nameSet.set(name, UsedValueState.Completed);
          });
        }
        return code;
      }
    };
    exports.ValueScope = ValueScope;
  }
});

// node_modules/ajv/dist/compile/codegen/index.js
var require_codegen = __commonJS({
  "node_modules/ajv/dist/compile/codegen/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.or = exports.and = exports.not = exports.CodeGen = exports.operators = exports.varKinds = exports.ValueScopeName = exports.ValueScope = exports.Scope = exports.Name = exports.regexpCode = exports.stringify = exports.getProperty = exports.nil = exports.strConcat = exports.str = exports._ = void 0;
    var code_1 = require_code();
    var scope_1 = require_scope();
    var code_2 = require_code();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return code_2._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return code_2.str;
    } });
    Object.defineProperty(exports, "strConcat", { enumerable: true, get: function() {
      return code_2.strConcat;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return code_2.nil;
    } });
    Object.defineProperty(exports, "getProperty", { enumerable: true, get: function() {
      return code_2.getProperty;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return code_2.stringify;
    } });
    Object.defineProperty(exports, "regexpCode", { enumerable: true, get: function() {
      return code_2.regexpCode;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return code_2.Name;
    } });
    var scope_2 = require_scope();
    Object.defineProperty(exports, "Scope", { enumerable: true, get: function() {
      return scope_2.Scope;
    } });
    Object.defineProperty(exports, "ValueScope", { enumerable: true, get: function() {
      return scope_2.ValueScope;
    } });
    Object.defineProperty(exports, "ValueScopeName", { enumerable: true, get: function() {
      return scope_2.ValueScopeName;
    } });
    Object.defineProperty(exports, "varKinds", { enumerable: true, get: function() {
      return scope_2.varKinds;
    } });
    exports.operators = {
      GT: new code_1._Code(">"),
      GTE: new code_1._Code(">="),
      LT: new code_1._Code("<"),
      LTE: new code_1._Code("<="),
      EQ: new code_1._Code("==="),
      NEQ: new code_1._Code("!=="),
      NOT: new code_1._Code("!"),
      OR: new code_1._Code("||"),
      AND: new code_1._Code("&&"),
      ADD: new code_1._Code("+")
    };
    var Node = class {
      optimizeNodes() {
        return this;
      }
      optimizeNames(_names, _constants) {
        return this;
      }
    };
    var Def = class extends Node {
      constructor(varKind, name, rhs) {
        super();
        this.varKind = varKind;
        this.name = name;
        this.rhs = rhs;
      }
      render({ es5, _n }) {
        const varKind = es5 ? scope_1.varKinds.var : this.varKind;
        const rhs = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
        return `${varKind} ${this.name}${rhs};` + _n;
      }
      optimizeNames(names, constants2) {
        if (!names[this.name.str])
          return;
        if (this.rhs)
          this.rhs = optimizeExpr(this.rhs, names, constants2);
        return this;
      }
      get names() {
        return this.rhs instanceof code_1._CodeOrName ? this.rhs.names : {};
      }
    };
    var Assign = class extends Node {
      constructor(lhs, rhs, sideEffects) {
        super();
        this.lhs = lhs;
        this.rhs = rhs;
        this.sideEffects = sideEffects;
      }
      render({ _n }) {
        return `${this.lhs} = ${this.rhs};` + _n;
      }
      optimizeNames(names, constants2) {
        if (this.lhs instanceof code_1.Name && !names[this.lhs.str] && !this.sideEffects)
          return;
        this.rhs = optimizeExpr(this.rhs, names, constants2);
        return this;
      }
      get names() {
        const names = this.lhs instanceof code_1.Name ? {} : { ...this.lhs.names };
        return addExprNames(names, this.rhs);
      }
    };
    var AssignOp = class extends Assign {
      constructor(lhs, op, rhs, sideEffects) {
        super(lhs, rhs, sideEffects);
        this.op = op;
      }
      render({ _n }) {
        return `${this.lhs} ${this.op}= ${this.rhs};` + _n;
      }
    };
    var Label = class extends Node {
      constructor(label) {
        super();
        this.label = label;
        this.names = {};
      }
      render({ _n }) {
        return `${this.label}:` + _n;
      }
    };
    var Break = class extends Node {
      constructor(label) {
        super();
        this.label = label;
        this.names = {};
      }
      render({ _n }) {
        const label = this.label ? ` ${this.label}` : "";
        return `break${label};` + _n;
      }
    };
    var Throw = class extends Node {
      constructor(error2) {
        super();
        this.error = error2;
      }
      render({ _n }) {
        return `throw ${this.error};` + _n;
      }
      get names() {
        return this.error.names;
      }
    };
    var AnyCode = class extends Node {
      constructor(code) {
        super();
        this.code = code;
      }
      render({ _n }) {
        return `${this.code};` + _n;
      }
      optimizeNodes() {
        return `${this.code}` ? this : void 0;
      }
      optimizeNames(names, constants2) {
        this.code = optimizeExpr(this.code, names, constants2);
        return this;
      }
      get names() {
        return this.code instanceof code_1._CodeOrName ? this.code.names : {};
      }
    };
    var ParentNode = class extends Node {
      constructor(nodes = []) {
        super();
        this.nodes = nodes;
      }
      render(opts) {
        return this.nodes.reduce((code, n) => code + n.render(opts), "");
      }
      optimizeNodes() {
        const { nodes } = this;
        let i = nodes.length;
        while (i--) {
          const n = nodes[i].optimizeNodes();
          if (Array.isArray(n))
            nodes.splice(i, 1, ...n);
          else if (n)
            nodes[i] = n;
          else
            nodes.splice(i, 1);
        }
        return nodes.length > 0 ? this : void 0;
      }
      optimizeNames(names, constants2) {
        const { nodes } = this;
        let i = nodes.length;
        while (i--) {
          const n = nodes[i];
          if (n.optimizeNames(names, constants2))
            continue;
          subtractNames(names, n.names);
          nodes.splice(i, 1);
        }
        return nodes.length > 0 ? this : void 0;
      }
      get names() {
        return this.nodes.reduce((names, n) => addNames(names, n.names), {});
      }
    };
    var BlockNode = class extends ParentNode {
      render(opts) {
        return "{" + opts._n + super.render(opts) + "}" + opts._n;
      }
    };
    var Root = class extends ParentNode {
    };
    var Else = class extends BlockNode {
    };
    Else.kind = "else";
    var If = class _If extends BlockNode {
      constructor(condition, nodes) {
        super(nodes);
        this.condition = condition;
      }
      render(opts) {
        let code = `if(${this.condition})` + super.render(opts);
        if (this.else)
          code += "else " + this.else.render(opts);
        return code;
      }
      optimizeNodes() {
        super.optimizeNodes();
        const cond = this.condition;
        if (cond === true)
          return this.nodes;
        let e = this.else;
        if (e) {
          const ns = e.optimizeNodes();
          e = this.else = Array.isArray(ns) ? new Else(ns) : ns;
        }
        if (e) {
          if (cond === false)
            return e instanceof _If ? e : e.nodes;
          if (this.nodes.length)
            return this;
          return new _If(not(cond), e instanceof _If ? [e] : e.nodes);
        }
        if (cond === false || !this.nodes.length)
          return void 0;
        return this;
      }
      optimizeNames(names, constants2) {
        var _a;
        this.else = (_a = this.else) === null || _a === void 0 ? void 0 : _a.optimizeNames(names, constants2);
        if (!(super.optimizeNames(names, constants2) || this.else))
          return;
        this.condition = optimizeExpr(this.condition, names, constants2);
        return this;
      }
      get names() {
        const names = super.names;
        addExprNames(names, this.condition);
        if (this.else)
          addNames(names, this.else.names);
        return names;
      }
    };
    If.kind = "if";
    var For = class extends BlockNode {
    };
    For.kind = "for";
    var ForLoop = class extends For {
      constructor(iteration) {
        super();
        this.iteration = iteration;
      }
      render(opts) {
        return `for(${this.iteration})` + super.render(opts);
      }
      optimizeNames(names, constants2) {
        if (!super.optimizeNames(names, constants2))
          return;
        this.iteration = optimizeExpr(this.iteration, names, constants2);
        return this;
      }
      get names() {
        return addNames(super.names, this.iteration.names);
      }
    };
    var ForRange = class extends For {
      constructor(varKind, name, from, to) {
        super();
        this.varKind = varKind;
        this.name = name;
        this.from = from;
        this.to = to;
      }
      render(opts) {
        const varKind = opts.es5 ? scope_1.varKinds.var : this.varKind;
        const { name, from, to } = this;
        return `for(${varKind} ${name}=${from}; ${name}<${to}; ${name}++)` + super.render(opts);
      }
      get names() {
        const names = addExprNames(super.names, this.from);
        return addExprNames(names, this.to);
      }
    };
    var ForIter = class extends For {
      constructor(loop, varKind, name, iterable) {
        super();
        this.loop = loop;
        this.varKind = varKind;
        this.name = name;
        this.iterable = iterable;
      }
      render(opts) {
        return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(opts);
      }
      optimizeNames(names, constants2) {
        if (!super.optimizeNames(names, constants2))
          return;
        this.iterable = optimizeExpr(this.iterable, names, constants2);
        return this;
      }
      get names() {
        return addNames(super.names, this.iterable.names);
      }
    };
    var Func = class extends BlockNode {
      constructor(name, args, async) {
        super();
        this.name = name;
        this.args = args;
        this.async = async;
      }
      render(opts) {
        const _async = this.async ? "async " : "";
        return `${_async}function ${this.name}(${this.args})` + super.render(opts);
      }
    };
    Func.kind = "func";
    var Return = class extends ParentNode {
      render(opts) {
        return "return " + super.render(opts);
      }
    };
    Return.kind = "return";
    var Try = class extends BlockNode {
      render(opts) {
        let code = "try" + super.render(opts);
        if (this.catch)
          code += this.catch.render(opts);
        if (this.finally)
          code += this.finally.render(opts);
        return code;
      }
      optimizeNodes() {
        var _a, _b;
        super.optimizeNodes();
        (_a = this.catch) === null || _a === void 0 ? void 0 : _a.optimizeNodes();
        (_b = this.finally) === null || _b === void 0 ? void 0 : _b.optimizeNodes();
        return this;
      }
      optimizeNames(names, constants2) {
        var _a, _b;
        super.optimizeNames(names, constants2);
        (_a = this.catch) === null || _a === void 0 ? void 0 : _a.optimizeNames(names, constants2);
        (_b = this.finally) === null || _b === void 0 ? void 0 : _b.optimizeNames(names, constants2);
        return this;
      }
      get names() {
        const names = super.names;
        if (this.catch)
          addNames(names, this.catch.names);
        if (this.finally)
          addNames(names, this.finally.names);
        return names;
      }
    };
    var Catch = class extends BlockNode {
      constructor(error2) {
        super();
        this.error = error2;
      }
      render(opts) {
        return `catch(${this.error})` + super.render(opts);
      }
    };
    Catch.kind = "catch";
    var Finally = class extends BlockNode {
      render(opts) {
        return "finally" + super.render(opts);
      }
    };
    Finally.kind = "finally";
    var CodeGen = class {
      constructor(extScope, opts = {}) {
        this._values = {};
        this._blockStarts = [];
        this._constants = {};
        this.opts = { ...opts, _n: opts.lines ? "\n" : "" };
        this._extScope = extScope;
        this._scope = new scope_1.Scope({ parent: extScope });
        this._nodes = [new Root()];
      }
      toString() {
        return this._root.render(this.opts);
      }
      // returns unique name in the internal scope
      name(prefix) {
        return this._scope.name(prefix);
      }
      // reserves unique name in the external scope
      scopeName(prefix) {
        return this._extScope.name(prefix);
      }
      // reserves unique name in the external scope and assigns value to it
      scopeValue(prefixOrName, value) {
        const name = this._extScope.value(prefixOrName, value);
        const vs = this._values[name.prefix] || (this._values[name.prefix] = /* @__PURE__ */ new Set());
        vs.add(name);
        return name;
      }
      getScopeValue(prefix, keyOrRef) {
        return this._extScope.getValue(prefix, keyOrRef);
      }
      // return code that assigns values in the external scope to the names that are used internally
      // (same names that were returned by gen.scopeName or gen.scopeValue)
      scopeRefs(scopeName) {
        return this._extScope.scopeRefs(scopeName, this._values);
      }
      scopeCode() {
        return this._extScope.scopeCode(this._values);
      }
      _def(varKind, nameOrPrefix, rhs, constant) {
        const name = this._scope.toName(nameOrPrefix);
        if (rhs !== void 0 && constant)
          this._constants[name.str] = rhs;
        this._leafNode(new Def(varKind, name, rhs));
        return name;
      }
      // `const` declaration (`var` in es5 mode)
      const(nameOrPrefix, rhs, _constant) {
        return this._def(scope_1.varKinds.const, nameOrPrefix, rhs, _constant);
      }
      // `let` declaration with optional assignment (`var` in es5 mode)
      let(nameOrPrefix, rhs, _constant) {
        return this._def(scope_1.varKinds.let, nameOrPrefix, rhs, _constant);
      }
      // `var` declaration with optional assignment
      var(nameOrPrefix, rhs, _constant) {
        return this._def(scope_1.varKinds.var, nameOrPrefix, rhs, _constant);
      }
      // assignment code
      assign(lhs, rhs, sideEffects) {
        return this._leafNode(new Assign(lhs, rhs, sideEffects));
      }
      // `+=` code
      add(lhs, rhs) {
        return this._leafNode(new AssignOp(lhs, exports.operators.ADD, rhs));
      }
      // appends passed SafeExpr to code or executes Block
      code(c) {
        if (typeof c == "function")
          c();
        else if (c !== code_1.nil)
          this._leafNode(new AnyCode(c));
        return this;
      }
      // returns code for object literal for the passed argument list of key-value pairs
      object(...keyValues) {
        const code = ["{"];
        for (const [key, value] of keyValues) {
          if (code.length > 1)
            code.push(",");
          code.push(key);
          if (key !== value || this.opts.es5) {
            code.push(":");
            (0, code_1.addCodeArg)(code, value);
          }
        }
        code.push("}");
        return new code_1._Code(code);
      }
      // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
      if(condition, thenBody, elseBody) {
        this._blockNode(new If(condition));
        if (thenBody && elseBody) {
          this.code(thenBody).else().code(elseBody).endIf();
        } else if (thenBody) {
          this.code(thenBody).endIf();
        } else if (elseBody) {
          throw new Error('CodeGen: "else" body without "then" body');
        }
        return this;
      }
      // `else if` clause - invalid without `if` or after `else` clauses
      elseIf(condition) {
        return this._elseNode(new If(condition));
      }
      // `else` clause - only valid after `if` or `else if` clauses
      else() {
        return this._elseNode(new Else());
      }
      // end `if` statement (needed if gen.if was used only with condition)
      endIf() {
        return this._endBlockNode(If, Else);
      }
      _for(node, forBody) {
        this._blockNode(node);
        if (forBody)
          this.code(forBody).endFor();
        return this;
      }
      // a generic `for` clause (or statement if `forBody` is passed)
      for(iteration, forBody) {
        return this._for(new ForLoop(iteration), forBody);
      }
      // `for` statement for a range of values
      forRange(nameOrPrefix, from, to, forBody, varKind = this.opts.es5 ? scope_1.varKinds.var : scope_1.varKinds.let) {
        const name = this._scope.toName(nameOrPrefix);
        return this._for(new ForRange(varKind, name, from, to), () => forBody(name));
      }
      // `for-of` statement (in es5 mode replace with a normal for loop)
      forOf(nameOrPrefix, iterable, forBody, varKind = scope_1.varKinds.const) {
        const name = this._scope.toName(nameOrPrefix);
        if (this.opts.es5) {
          const arr = iterable instanceof code_1.Name ? iterable : this.var("_arr", iterable);
          return this.forRange("_i", 0, (0, code_1._)`${arr}.length`, (i) => {
            this.var(name, (0, code_1._)`${arr}[${i}]`);
            forBody(name);
          });
        }
        return this._for(new ForIter("of", varKind, name, iterable), () => forBody(name));
      }
      // `for-in` statement.
      // With option `ownProperties` replaced with a `for-of` loop for object keys
      forIn(nameOrPrefix, obj, forBody, varKind = this.opts.es5 ? scope_1.varKinds.var : scope_1.varKinds.const) {
        if (this.opts.ownProperties) {
          return this.forOf(nameOrPrefix, (0, code_1._)`Object.keys(${obj})`, forBody);
        }
        const name = this._scope.toName(nameOrPrefix);
        return this._for(new ForIter("in", varKind, name, obj), () => forBody(name));
      }
      // end `for` loop
      endFor() {
        return this._endBlockNode(For);
      }
      // `label` statement
      label(label) {
        return this._leafNode(new Label(label));
      }
      // `break` statement
      break(label) {
        return this._leafNode(new Break(label));
      }
      // `return` statement
      return(value) {
        const node = new Return();
        this._blockNode(node);
        this.code(value);
        if (node.nodes.length !== 1)
          throw new Error('CodeGen: "return" should have one node');
        return this._endBlockNode(Return);
      }
      // `try` statement
      try(tryBody, catchCode, finallyCode) {
        if (!catchCode && !finallyCode)
          throw new Error('CodeGen: "try" without "catch" and "finally"');
        const node = new Try();
        this._blockNode(node);
        this.code(tryBody);
        if (catchCode) {
          const error2 = this.name("e");
          this._currNode = node.catch = new Catch(error2);
          catchCode(error2);
        }
        if (finallyCode) {
          this._currNode = node.finally = new Finally();
          this.code(finallyCode);
        }
        return this._endBlockNode(Catch, Finally);
      }
      // `throw` statement
      throw(error2) {
        return this._leafNode(new Throw(error2));
      }
      // start self-balancing block
      block(body, nodeCount) {
        this._blockStarts.push(this._nodes.length);
        if (body)
          this.code(body).endBlock(nodeCount);
        return this;
      }
      // end the current self-balancing block
      endBlock(nodeCount) {
        const len = this._blockStarts.pop();
        if (len === void 0)
          throw new Error("CodeGen: not in self-balancing block");
        const toClose = this._nodes.length - len;
        if (toClose < 0 || nodeCount !== void 0 && toClose !== nodeCount) {
          throw new Error(`CodeGen: wrong number of nodes: ${toClose} vs ${nodeCount} expected`);
        }
        this._nodes.length = len;
        return this;
      }
      // `function` heading (or definition if funcBody is passed)
      func(name, args = code_1.nil, async, funcBody) {
        this._blockNode(new Func(name, args, async));
        if (funcBody)
          this.code(funcBody).endFunc();
        return this;
      }
      // end function definition
      endFunc() {
        return this._endBlockNode(Func);
      }
      optimize(n = 1) {
        while (n-- > 0) {
          this._root.optimizeNodes();
          this._root.optimizeNames(this._root.names, this._constants);
        }
      }
      _leafNode(node) {
        this._currNode.nodes.push(node);
        return this;
      }
      _blockNode(node) {
        this._currNode.nodes.push(node);
        this._nodes.push(node);
      }
      _endBlockNode(N1, N2) {
        const n = this._currNode;
        if (n instanceof N1 || N2 && n instanceof N2) {
          this._nodes.pop();
          return this;
        }
        throw new Error(`CodeGen: not in block "${N2 ? `${N1.kind}/${N2.kind}` : N1.kind}"`);
      }
      _elseNode(node) {
        const n = this._currNode;
        if (!(n instanceof If)) {
          throw new Error('CodeGen: "else" without "if"');
        }
        this._currNode = n.else = node;
        return this;
      }
      get _root() {
        return this._nodes[0];
      }
      get _currNode() {
        const ns = this._nodes;
        return ns[ns.length - 1];
      }
      set _currNode(node) {
        const ns = this._nodes;
        ns[ns.length - 1] = node;
      }
    };
    exports.CodeGen = CodeGen;
    function addNames(names, from) {
      for (const n in from)
        names[n] = (names[n] || 0) + (from[n] || 0);
      return names;
    }
    function addExprNames(names, from) {
      return from instanceof code_1._CodeOrName ? addNames(names, from.names) : names;
    }
    function optimizeExpr(expr, names, constants2) {
      if (expr instanceof code_1.Name)
        return replaceName(expr);
      if (!canOptimize(expr))
        return expr;
      return new code_1._Code(expr._items.reduce((items, c) => {
        if (c instanceof code_1.Name)
          c = replaceName(c);
        if (c instanceof code_1._Code)
          items.push(...c._items);
        else
          items.push(c);
        return items;
      }, []));
      function replaceName(n) {
        const c = constants2[n.str];
        if (c === void 0 || names[n.str] !== 1)
          return n;
        delete names[n.str];
        return c;
      }
      function canOptimize(e) {
        return e instanceof code_1._Code && e._items.some((c) => c instanceof code_1.Name && names[c.str] === 1 && constants2[c.str] !== void 0);
      }
    }
    function subtractNames(names, from) {
      for (const n in from)
        names[n] = (names[n] || 0) - (from[n] || 0);
    }
    function not(x) {
      return typeof x == "boolean" || typeof x == "number" || x === null ? !x : (0, code_1._)`!${par(x)}`;
    }
    exports.not = not;
    var andCode = mappend(exports.operators.AND);
    function and(...args) {
      return args.reduce(andCode);
    }
    exports.and = and;
    var orCode = mappend(exports.operators.OR);
    function or(...args) {
      return args.reduce(orCode);
    }
    exports.or = or;
    function mappend(op) {
      return (x, y) => x === code_1.nil ? y : y === code_1.nil ? x : (0, code_1._)`${par(x)} ${op} ${par(y)}`;
    }
    function par(x) {
      return x instanceof code_1.Name ? x : (0, code_1._)`(${x})`;
    }
  }
});

// node_modules/ajv/dist/compile/util.js
var require_util = __commonJS({
  "node_modules/ajv/dist/compile/util.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkStrictMode = exports.getErrorPath = exports.Type = exports.useFunc = exports.setEvaluated = exports.evaluatedPropsToName = exports.mergeEvaluated = exports.eachItem = exports.unescapeJsonPointer = exports.escapeJsonPointer = exports.escapeFragment = exports.unescapeFragment = exports.schemaRefOrVal = exports.schemaHasRulesButRef = exports.schemaHasRules = exports.checkUnknownRules = exports.alwaysValidSchema = exports.toHash = void 0;
    var codegen_1 = require_codegen();
    var code_1 = require_code();
    function toHash(arr) {
      const hash = {};
      for (const item of arr)
        hash[item] = true;
      return hash;
    }
    exports.toHash = toHash;
    function alwaysValidSchema(it, schema) {
      if (typeof schema == "boolean")
        return schema;
      if (Object.keys(schema).length === 0)
        return true;
      checkUnknownRules(it, schema);
      return !schemaHasRules(schema, it.self.RULES.all);
    }
    exports.alwaysValidSchema = alwaysValidSchema;
    function checkUnknownRules(it, schema = it.schema) {
      const { opts, self } = it;
      if (!opts.strictSchema)
        return;
      if (typeof schema === "boolean")
        return;
      const rules = self.RULES.keywords;
      for (const key in schema) {
        if (!rules[key])
          checkStrictMode(it, `unknown keyword: "${key}"`);
      }
    }
    exports.checkUnknownRules = checkUnknownRules;
    function schemaHasRules(schema, rules) {
      if (typeof schema == "boolean")
        return !schema;
      for (const key in schema)
        if (rules[key])
          return true;
      return false;
    }
    exports.schemaHasRules = schemaHasRules;
    function schemaHasRulesButRef(schema, RULES) {
      if (typeof schema == "boolean")
        return !schema;
      for (const key in schema)
        if (key !== "$ref" && RULES.all[key])
          return true;
      return false;
    }
    exports.schemaHasRulesButRef = schemaHasRulesButRef;
    function schemaRefOrVal({ topSchemaRef, schemaPath }, schema, keyword, $data) {
      if (!$data) {
        if (typeof schema == "number" || typeof schema == "boolean")
          return schema;
        if (typeof schema == "string")
          return (0, codegen_1._)`${schema}`;
      }
      return (0, codegen_1._)`${topSchemaRef}${schemaPath}${(0, codegen_1.getProperty)(keyword)}`;
    }
    exports.schemaRefOrVal = schemaRefOrVal;
    function unescapeFragment(str) {
      return unescapeJsonPointer(decodeURIComponent(str));
    }
    exports.unescapeFragment = unescapeFragment;
    function escapeFragment(str) {
      return encodeURIComponent(escapeJsonPointer(str));
    }
    exports.escapeFragment = escapeFragment;
    function escapeJsonPointer(str) {
      if (typeof str == "number")
        return `${str}`;
      return str.replace(/~/g, "~0").replace(/\//g, "~1");
    }
    exports.escapeJsonPointer = escapeJsonPointer;
    function unescapeJsonPointer(str) {
      return str.replace(/~1/g, "/").replace(/~0/g, "~");
    }
    exports.unescapeJsonPointer = unescapeJsonPointer;
    function eachItem(xs, f) {
      if (Array.isArray(xs)) {
        for (const x of xs)
          f(x);
      } else {
        f(xs);
      }
    }
    exports.eachItem = eachItem;
    function makeMergeEvaluated({ mergeNames, mergeToName, mergeValues: mergeValues3, resultToName }) {
      return (gen, from, to, toName) => {
        const res = to === void 0 ? from : to instanceof codegen_1.Name ? (from instanceof codegen_1.Name ? mergeNames(gen, from, to) : mergeToName(gen, from, to), to) : from instanceof codegen_1.Name ? (mergeToName(gen, to, from), from) : mergeValues3(from, to);
        return toName === codegen_1.Name && !(res instanceof codegen_1.Name) ? resultToName(gen, res) : res;
      };
    }
    exports.mergeEvaluated = {
      props: makeMergeEvaluated({
        mergeNames: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true && ${from} !== undefined`, () => {
          gen.if((0, codegen_1._)`${from} === true`, () => gen.assign(to, true), () => gen.assign(to, (0, codegen_1._)`${to} || {}`).code((0, codegen_1._)`Object.assign(${to}, ${from})`));
        }),
        mergeToName: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true`, () => {
          if (from === true) {
            gen.assign(to, true);
          } else {
            gen.assign(to, (0, codegen_1._)`${to} || {}`);
            setEvaluated(gen, to, from);
          }
        }),
        mergeValues: (from, to) => from === true ? true : { ...from, ...to },
        resultToName: evaluatedPropsToName
      }),
      items: makeMergeEvaluated({
        mergeNames: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true && ${from} !== undefined`, () => gen.assign(to, (0, codegen_1._)`${from} === true ? true : ${to} > ${from} ? ${to} : ${from}`)),
        mergeToName: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true`, () => gen.assign(to, from === true ? true : (0, codegen_1._)`${to} > ${from} ? ${to} : ${from}`)),
        mergeValues: (from, to) => from === true ? true : Math.max(from, to),
        resultToName: (gen, items) => gen.var("items", items)
      })
    };
    function evaluatedPropsToName(gen, ps) {
      if (ps === true)
        return gen.var("props", true);
      const props = gen.var("props", (0, codegen_1._)`{}`);
      if (ps !== void 0)
        setEvaluated(gen, props, ps);
      return props;
    }
    exports.evaluatedPropsToName = evaluatedPropsToName;
    function setEvaluated(gen, props, ps) {
      Object.keys(ps).forEach((p) => gen.assign((0, codegen_1._)`${props}${(0, codegen_1.getProperty)(p)}`, true));
    }
    exports.setEvaluated = setEvaluated;
    var snippets = {};
    function useFunc(gen, f) {
      return gen.scopeValue("func", {
        ref: f,
        code: snippets[f.code] || (snippets[f.code] = new code_1._Code(f.code))
      });
    }
    exports.useFunc = useFunc;
    var Type;
    (function(Type2) {
      Type2[Type2["Num"] = 0] = "Num";
      Type2[Type2["Str"] = 1] = "Str";
    })(Type || (exports.Type = Type = {}));
    function getErrorPath(dataProp, dataPropType, jsPropertySyntax) {
      if (dataProp instanceof codegen_1.Name) {
        const isNumber = dataPropType === Type.Num;
        return jsPropertySyntax ? isNumber ? (0, codegen_1._)`"[" + ${dataProp} + "]"` : (0, codegen_1._)`"['" + ${dataProp} + "']"` : isNumber ? (0, codegen_1._)`"/" + ${dataProp}` : (0, codegen_1._)`"/" + ${dataProp}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
      }
      return jsPropertySyntax ? (0, codegen_1.getProperty)(dataProp).toString() : "/" + escapeJsonPointer(dataProp);
    }
    exports.getErrorPath = getErrorPath;
    function checkStrictMode(it, msg, mode = it.opts.strictSchema) {
      if (!mode)
        return;
      msg = `strict mode: ${msg}`;
      if (mode === true)
        throw new Error(msg);
      it.self.logger.warn(msg);
    }
    exports.checkStrictMode = checkStrictMode;
  }
});

// node_modules/ajv/dist/compile/names.js
var require_names = __commonJS({
  "node_modules/ajv/dist/compile/names.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var names = {
      // validation function arguments
      data: new codegen_1.Name("data"),
      // data passed to validation function
      // args passed from referencing schema
      valCxt: new codegen_1.Name("valCxt"),
      // validation/data context - should not be used directly, it is destructured to the names below
      instancePath: new codegen_1.Name("instancePath"),
      parentData: new codegen_1.Name("parentData"),
      parentDataProperty: new codegen_1.Name("parentDataProperty"),
      rootData: new codegen_1.Name("rootData"),
      // root data - same as the data passed to the first/top validation function
      dynamicAnchors: new codegen_1.Name("dynamicAnchors"),
      // used to support recursiveRef and dynamicRef
      // function scoped variables
      vErrors: new codegen_1.Name("vErrors"),
      // null or array of validation errors
      errors: new codegen_1.Name("errors"),
      // counter of validation errors
      this: new codegen_1.Name("this"),
      // "globals"
      self: new codegen_1.Name("self"),
      scope: new codegen_1.Name("scope"),
      // JTD serialize/parse name for JSON string and position
      json: new codegen_1.Name("json"),
      jsonPos: new codegen_1.Name("jsonPos"),
      jsonLen: new codegen_1.Name("jsonLen"),
      jsonPart: new codegen_1.Name("jsonPart")
    };
    exports.default = names;
  }
});

// node_modules/ajv/dist/compile/errors.js
var require_errors = __commonJS({
  "node_modules/ajv/dist/compile/errors.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.extendErrors = exports.resetErrorsCount = exports.reportExtraError = exports.reportError = exports.keyword$DataError = exports.keywordError = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var names_1 = require_names();
    exports.keywordError = {
      message: ({ keyword }) => (0, codegen_1.str)`must pass "${keyword}" keyword validation`
    };
    exports.keyword$DataError = {
      message: ({ keyword, schemaType }) => schemaType ? (0, codegen_1.str)`"${keyword}" keyword must be ${schemaType} ($data)` : (0, codegen_1.str)`"${keyword}" keyword is invalid ($data)`
    };
    function reportError(cxt, error2 = exports.keywordError, errorPaths, overrideAllErrors) {
      const { it } = cxt;
      const { gen, compositeRule, allErrors } = it;
      const errObj = errorObjectCode(cxt, error2, errorPaths);
      if (overrideAllErrors !== null && overrideAllErrors !== void 0 ? overrideAllErrors : compositeRule || allErrors) {
        addError(gen, errObj);
      } else {
        returnErrors(it, (0, codegen_1._)`[${errObj}]`);
      }
    }
    exports.reportError = reportError;
    function reportExtraError(cxt, error2 = exports.keywordError, errorPaths) {
      const { it } = cxt;
      const { gen, compositeRule, allErrors } = it;
      const errObj = errorObjectCode(cxt, error2, errorPaths);
      addError(gen, errObj);
      if (!(compositeRule || allErrors)) {
        returnErrors(it, names_1.default.vErrors);
      }
    }
    exports.reportExtraError = reportExtraError;
    function resetErrorsCount(gen, errsCount) {
      gen.assign(names_1.default.errors, errsCount);
      gen.if((0, codegen_1._)`${names_1.default.vErrors} !== null`, () => gen.if(errsCount, () => gen.assign((0, codegen_1._)`${names_1.default.vErrors}.length`, errsCount), () => gen.assign(names_1.default.vErrors, null)));
    }
    exports.resetErrorsCount = resetErrorsCount;
    function extendErrors({ gen, keyword, schemaValue, data, errsCount, it }) {
      if (errsCount === void 0)
        throw new Error("ajv implementation error");
      const err = gen.name("err");
      gen.forRange("i", errsCount, names_1.default.errors, (i) => {
        gen.const(err, (0, codegen_1._)`${names_1.default.vErrors}[${i}]`);
        gen.if((0, codegen_1._)`${err}.instancePath === undefined`, () => gen.assign((0, codegen_1._)`${err}.instancePath`, (0, codegen_1.strConcat)(names_1.default.instancePath, it.errorPath)));
        gen.assign((0, codegen_1._)`${err}.schemaPath`, (0, codegen_1.str)`${it.errSchemaPath}/${keyword}`);
        if (it.opts.verbose) {
          gen.assign((0, codegen_1._)`${err}.schema`, schemaValue);
          gen.assign((0, codegen_1._)`${err}.data`, data);
        }
      });
    }
    exports.extendErrors = extendErrors;
    function addError(gen, errObj) {
      const err = gen.const("err", errObj);
      gen.if((0, codegen_1._)`${names_1.default.vErrors} === null`, () => gen.assign(names_1.default.vErrors, (0, codegen_1._)`[${err}]`), (0, codegen_1._)`${names_1.default.vErrors}.push(${err})`);
      gen.code((0, codegen_1._)`${names_1.default.errors}++`);
    }
    function returnErrors(it, errs) {
      const { gen, validateName, schemaEnv } = it;
      if (schemaEnv.$async) {
        gen.throw((0, codegen_1._)`new ${it.ValidationError}(${errs})`);
      } else {
        gen.assign((0, codegen_1._)`${validateName}.errors`, errs);
        gen.return(false);
      }
    }
    var E = {
      keyword: new codegen_1.Name("keyword"),
      schemaPath: new codegen_1.Name("schemaPath"),
      // also used in JTD errors
      params: new codegen_1.Name("params"),
      propertyName: new codegen_1.Name("propertyName"),
      message: new codegen_1.Name("message"),
      schema: new codegen_1.Name("schema"),
      parentSchema: new codegen_1.Name("parentSchema")
    };
    function errorObjectCode(cxt, error2, errorPaths) {
      const { createErrors } = cxt.it;
      if (createErrors === false)
        return (0, codegen_1._)`{}`;
      return errorObject(cxt, error2, errorPaths);
    }
    function errorObject(cxt, error2, errorPaths = {}) {
      const { gen, it } = cxt;
      const keyValues = [
        errorInstancePath(it, errorPaths),
        errorSchemaPath(cxt, errorPaths)
      ];
      extraErrorProps(cxt, error2, keyValues);
      return gen.object(...keyValues);
    }
    function errorInstancePath({ errorPath }, { instancePath }) {
      const instPath = instancePath ? (0, codegen_1.str)`${errorPath}${(0, util_1.getErrorPath)(instancePath, util_1.Type.Str)}` : errorPath;
      return [names_1.default.instancePath, (0, codegen_1.strConcat)(names_1.default.instancePath, instPath)];
    }
    function errorSchemaPath({ keyword, it: { errSchemaPath } }, { schemaPath, parentSchema }) {
      let schPath = parentSchema ? errSchemaPath : (0, codegen_1.str)`${errSchemaPath}/${keyword}`;
      if (schemaPath) {
        schPath = (0, codegen_1.str)`${schPath}${(0, util_1.getErrorPath)(schemaPath, util_1.Type.Str)}`;
      }
      return [E.schemaPath, schPath];
    }
    function extraErrorProps(cxt, { params, message }, keyValues) {
      const { keyword, data, schemaValue, it } = cxt;
      const { opts, propertyName, topSchemaRef, schemaPath } = it;
      keyValues.push([E.keyword, keyword], [E.params, typeof params == "function" ? params(cxt) : params || (0, codegen_1._)`{}`]);
      if (opts.messages) {
        keyValues.push([E.message, typeof message == "function" ? message(cxt) : message]);
      }
      if (opts.verbose) {
        keyValues.push([E.schema, schemaValue], [E.parentSchema, (0, codegen_1._)`${topSchemaRef}${schemaPath}`], [names_1.default.data, data]);
      }
      if (propertyName)
        keyValues.push([E.propertyName, propertyName]);
    }
  }
});

// node_modules/ajv/dist/compile/validate/boolSchema.js
var require_boolSchema = __commonJS({
  "node_modules/ajv/dist/compile/validate/boolSchema.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.boolOrEmptySchema = exports.topBoolOrEmptySchema = void 0;
    var errors_1 = require_errors();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var boolError = {
      message: "boolean schema is false"
    };
    function topBoolOrEmptySchema(it) {
      const { gen, schema, validateName } = it;
      if (schema === false) {
        falseSchemaError(it, false);
      } else if (typeof schema == "object" && schema.$async === true) {
        gen.return(names_1.default.data);
      } else {
        gen.assign((0, codegen_1._)`${validateName}.errors`, null);
        gen.return(true);
      }
    }
    exports.topBoolOrEmptySchema = topBoolOrEmptySchema;
    function boolOrEmptySchema(it, valid) {
      const { gen, schema } = it;
      if (schema === false) {
        gen.var(valid, false);
        falseSchemaError(it);
      } else {
        gen.var(valid, true);
      }
    }
    exports.boolOrEmptySchema = boolOrEmptySchema;
    function falseSchemaError(it, overrideAllErrors) {
      const { gen, data } = it;
      const cxt = {
        gen,
        keyword: "false schema",
        data,
        schema: false,
        schemaCode: false,
        schemaValue: false,
        params: {},
        it
      };
      (0, errors_1.reportError)(cxt, boolError, void 0, overrideAllErrors);
    }
  }
});

// node_modules/ajv/dist/compile/rules.js
var require_rules = __commonJS({
  "node_modules/ajv/dist/compile/rules.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getRules = exports.isJSONType = void 0;
    var _jsonTypes = ["string", "number", "integer", "boolean", "null", "object", "array"];
    var jsonTypes = new Set(_jsonTypes);
    function isJSONType(x) {
      return typeof x == "string" && jsonTypes.has(x);
    }
    exports.isJSONType = isJSONType;
    function getRules() {
      const groups = {
        number: { type: "number", rules: [] },
        string: { type: "string", rules: [] },
        array: { type: "array", rules: [] },
        object: { type: "object", rules: [] }
      };
      return {
        types: { ...groups, integer: true, boolean: true, null: true },
        rules: [{ rules: [] }, groups.number, groups.string, groups.array, groups.object],
        post: { rules: [] },
        all: {},
        keywords: {}
      };
    }
    exports.getRules = getRules;
  }
});

// node_modules/ajv/dist/compile/validate/applicability.js
var require_applicability = __commonJS({
  "node_modules/ajv/dist/compile/validate/applicability.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.shouldUseRule = exports.shouldUseGroup = exports.schemaHasRulesForType = void 0;
    function schemaHasRulesForType({ schema, self }, type) {
      const group = self.RULES.types[type];
      return group && group !== true && shouldUseGroup(schema, group);
    }
    exports.schemaHasRulesForType = schemaHasRulesForType;
    function shouldUseGroup(schema, group) {
      return group.rules.some((rule) => shouldUseRule(schema, rule));
    }
    exports.shouldUseGroup = shouldUseGroup;
    function shouldUseRule(schema, rule) {
      var _a;
      return schema[rule.keyword] !== void 0 || ((_a = rule.definition.implements) === null || _a === void 0 ? void 0 : _a.some((kwd) => schema[kwd] !== void 0));
    }
    exports.shouldUseRule = shouldUseRule;
  }
});

// node_modules/ajv/dist/compile/validate/dataType.js
var require_dataType = __commonJS({
  "node_modules/ajv/dist/compile/validate/dataType.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.reportTypeError = exports.checkDataTypes = exports.checkDataType = exports.coerceAndCheckDataType = exports.getJSONTypes = exports.getSchemaTypes = exports.DataType = void 0;
    var rules_1 = require_rules();
    var applicability_1 = require_applicability();
    var errors_1 = require_errors();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var DataType;
    (function(DataType2) {
      DataType2[DataType2["Correct"] = 0] = "Correct";
      DataType2[DataType2["Wrong"] = 1] = "Wrong";
    })(DataType || (exports.DataType = DataType = {}));
    function getSchemaTypes(schema) {
      const types = getJSONTypes(schema.type);
      const hasNull = types.includes("null");
      if (hasNull) {
        if (schema.nullable === false)
          throw new Error("type: null contradicts nullable: false");
      } else {
        if (!types.length && schema.nullable !== void 0) {
          throw new Error('"nullable" cannot be used without "type"');
        }
        if (schema.nullable === true)
          types.push("null");
      }
      return types;
    }
    exports.getSchemaTypes = getSchemaTypes;
    function getJSONTypes(ts) {
      const types = Array.isArray(ts) ? ts : ts ? [ts] : [];
      if (types.every(rules_1.isJSONType))
        return types;
      throw new Error("type must be JSONType or JSONType[]: " + types.join(","));
    }
    exports.getJSONTypes = getJSONTypes;
    function coerceAndCheckDataType(it, types) {
      const { gen, data, opts } = it;
      const coerceTo = coerceToTypes(types, opts.coerceTypes);
      const checkTypes = types.length > 0 && !(coerceTo.length === 0 && types.length === 1 && (0, applicability_1.schemaHasRulesForType)(it, types[0]));
      if (checkTypes) {
        const wrongType = checkDataTypes(types, data, opts.strictNumbers, DataType.Wrong);
        gen.if(wrongType, () => {
          if (coerceTo.length)
            coerceData(it, types, coerceTo);
          else
            reportTypeError(it);
        });
      }
      return checkTypes;
    }
    exports.coerceAndCheckDataType = coerceAndCheckDataType;
    var COERCIBLE = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
    function coerceToTypes(types, coerceTypes) {
      return coerceTypes ? types.filter((t) => COERCIBLE.has(t) || coerceTypes === "array" && t === "array") : [];
    }
    function coerceData(it, types, coerceTo) {
      const { gen, data, opts } = it;
      const dataType = gen.let("dataType", (0, codegen_1._)`typeof ${data}`);
      const coerced = gen.let("coerced", (0, codegen_1._)`undefined`);
      if (opts.coerceTypes === "array") {
        gen.if((0, codegen_1._)`${dataType} == 'object' && Array.isArray(${data}) && ${data}.length == 1`, () => gen.assign(data, (0, codegen_1._)`${data}[0]`).assign(dataType, (0, codegen_1._)`typeof ${data}`).if(checkDataTypes(types, data, opts.strictNumbers), () => gen.assign(coerced, data)));
      }
      gen.if((0, codegen_1._)`${coerced} !== undefined`);
      for (const t of coerceTo) {
        if (COERCIBLE.has(t) || t === "array" && opts.coerceTypes === "array") {
          coerceSpecificType(t);
        }
      }
      gen.else();
      reportTypeError(it);
      gen.endIf();
      gen.if((0, codegen_1._)`${coerced} !== undefined`, () => {
        gen.assign(data, coerced);
        assignParentData(it, coerced);
      });
      function coerceSpecificType(t) {
        switch (t) {
          case "string":
            gen.elseIf((0, codegen_1._)`${dataType} == "number" || ${dataType} == "boolean"`).assign(coerced, (0, codegen_1._)`"" + ${data}`).elseIf((0, codegen_1._)`${data} === null`).assign(coerced, (0, codegen_1._)`""`);
            return;
          case "number":
            gen.elseIf((0, codegen_1._)`${dataType} == "boolean" || ${data} === null
              || (${dataType} == "string" && ${data} && ${data} == +${data})`).assign(coerced, (0, codegen_1._)`+${data}`);
            return;
          case "integer":
            gen.elseIf((0, codegen_1._)`${dataType} === "boolean" || ${data} === null
              || (${dataType} === "string" && ${data} && ${data} == +${data} && !(${data} % 1))`).assign(coerced, (0, codegen_1._)`+${data}`);
            return;
          case "boolean":
            gen.elseIf((0, codegen_1._)`${data} === "false" || ${data} === 0 || ${data} === null`).assign(coerced, false).elseIf((0, codegen_1._)`${data} === "true" || ${data} === 1`).assign(coerced, true);
            return;
          case "null":
            gen.elseIf((0, codegen_1._)`${data} === "" || ${data} === 0 || ${data} === false`);
            gen.assign(coerced, null);
            return;
          case "array":
            gen.elseIf((0, codegen_1._)`${dataType} === "string" || ${dataType} === "number"
              || ${dataType} === "boolean" || ${data} === null`).assign(coerced, (0, codegen_1._)`[${data}]`);
        }
      }
    }
    function assignParentData({ gen, parentData, parentDataProperty }, expr) {
      gen.if((0, codegen_1._)`${parentData} !== undefined`, () => gen.assign((0, codegen_1._)`${parentData}[${parentDataProperty}]`, expr));
    }
    function checkDataType(dataType, data, strictNums, correct = DataType.Correct) {
      const EQ = correct === DataType.Correct ? codegen_1.operators.EQ : codegen_1.operators.NEQ;
      let cond;
      switch (dataType) {
        case "null":
          return (0, codegen_1._)`${data} ${EQ} null`;
        case "array":
          cond = (0, codegen_1._)`Array.isArray(${data})`;
          break;
        case "object":
          cond = (0, codegen_1._)`${data} && typeof ${data} == "object" && !Array.isArray(${data})`;
          break;
        case "integer":
          cond = numCond((0, codegen_1._)`!(${data} % 1) && !isNaN(${data})`);
          break;
        case "number":
          cond = numCond();
          break;
        default:
          return (0, codegen_1._)`typeof ${data} ${EQ} ${dataType}`;
      }
      return correct === DataType.Correct ? cond : (0, codegen_1.not)(cond);
      function numCond(_cond = codegen_1.nil) {
        return (0, codegen_1.and)((0, codegen_1._)`typeof ${data} == "number"`, _cond, strictNums ? (0, codegen_1._)`isFinite(${data})` : codegen_1.nil);
      }
    }
    exports.checkDataType = checkDataType;
    function checkDataTypes(dataTypes, data, strictNums, correct) {
      if (dataTypes.length === 1) {
        return checkDataType(dataTypes[0], data, strictNums, correct);
      }
      let cond;
      const types = (0, util_1.toHash)(dataTypes);
      if (types.array && types.object) {
        const notObj = (0, codegen_1._)`typeof ${data} != "object"`;
        cond = types.null ? notObj : (0, codegen_1._)`!${data} || ${notObj}`;
        delete types.null;
        delete types.array;
        delete types.object;
      } else {
        cond = codegen_1.nil;
      }
      if (types.number)
        delete types.integer;
      for (const t in types)
        cond = (0, codegen_1.and)(cond, checkDataType(t, data, strictNums, correct));
      return cond;
    }
    exports.checkDataTypes = checkDataTypes;
    var typeError = {
      message: ({ schema }) => `must be ${schema}`,
      params: ({ schema, schemaValue }) => typeof schema == "string" ? (0, codegen_1._)`{type: ${schema}}` : (0, codegen_1._)`{type: ${schemaValue}}`
    };
    function reportTypeError(it) {
      const cxt = getTypeErrorContext(it);
      (0, errors_1.reportError)(cxt, typeError);
    }
    exports.reportTypeError = reportTypeError;
    function getTypeErrorContext(it) {
      const { gen, data, schema } = it;
      const schemaCode = (0, util_1.schemaRefOrVal)(it, schema, "type");
      return {
        gen,
        keyword: "type",
        data,
        schema: schema.type,
        schemaCode,
        schemaValue: schemaCode,
        parentSchema: schema,
        params: {},
        it
      };
    }
  }
});

// node_modules/ajv/dist/compile/validate/defaults.js
var require_defaults = __commonJS({
  "node_modules/ajv/dist/compile/validate/defaults.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.assignDefaults = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    function assignDefaults(it, ty) {
      const { properties, items } = it.schema;
      if (ty === "object" && properties) {
        for (const key in properties) {
          assignDefault(it, key, properties[key].default);
        }
      } else if (ty === "array" && Array.isArray(items)) {
        items.forEach((sch, i) => assignDefault(it, i, sch.default));
      }
    }
    exports.assignDefaults = assignDefaults;
    function assignDefault(it, prop, defaultValue) {
      const { gen, compositeRule, data, opts } = it;
      if (defaultValue === void 0)
        return;
      const childData = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(prop)}`;
      if (compositeRule) {
        (0, util_1.checkStrictMode)(it, `default is ignored for: ${childData}`);
        return;
      }
      let condition = (0, codegen_1._)`${childData} === undefined`;
      if (opts.useDefaults === "empty") {
        condition = (0, codegen_1._)`${condition} || ${childData} === null || ${childData} === ""`;
      }
      gen.if(condition, (0, codegen_1._)`${childData} = ${(0, codegen_1.stringify)(defaultValue)}`);
    }
  }
});

// node_modules/ajv/dist/vocabularies/code.js
var require_code2 = __commonJS({
  "node_modules/ajv/dist/vocabularies/code.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateUnion = exports.validateArray = exports.usePattern = exports.callValidateCode = exports.schemaProperties = exports.allSchemaProperties = exports.noPropertyInData = exports.propertyInData = exports.isOwnProperty = exports.hasPropFunc = exports.reportMissingProp = exports.checkMissingProp = exports.checkReportMissingProp = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var names_1 = require_names();
    var util_2 = require_util();
    function checkReportMissingProp(cxt, prop) {
      const { gen, data, it } = cxt;
      gen.if(noPropertyInData(gen, data, prop, it.opts.ownProperties), () => {
        cxt.setParams({ missingProperty: (0, codegen_1._)`${prop}` }, true);
        cxt.error();
      });
    }
    exports.checkReportMissingProp = checkReportMissingProp;
    function checkMissingProp({ gen, data, it: { opts } }, properties, missing) {
      return (0, codegen_1.or)(...properties.map((prop) => (0, codegen_1.and)(noPropertyInData(gen, data, prop, opts.ownProperties), (0, codegen_1._)`${missing} = ${prop}`)));
    }
    exports.checkMissingProp = checkMissingProp;
    function reportMissingProp(cxt, missing) {
      cxt.setParams({ missingProperty: missing }, true);
      cxt.error();
    }
    exports.reportMissingProp = reportMissingProp;
    function hasPropFunc(gen) {
      return gen.scopeValue("func", {
        // eslint-disable-next-line @typescript-eslint/unbound-method
        ref: Object.prototype.hasOwnProperty,
        code: (0, codegen_1._)`Object.prototype.hasOwnProperty`
      });
    }
    exports.hasPropFunc = hasPropFunc;
    function isOwnProperty(gen, data, property) {
      return (0, codegen_1._)`${hasPropFunc(gen)}.call(${data}, ${property})`;
    }
    exports.isOwnProperty = isOwnProperty;
    function propertyInData(gen, data, property, ownProperties) {
      const cond = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(property)} !== undefined`;
      return ownProperties ? (0, codegen_1._)`${cond} && ${isOwnProperty(gen, data, property)}` : cond;
    }
    exports.propertyInData = propertyInData;
    function noPropertyInData(gen, data, property, ownProperties) {
      const cond = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(property)} === undefined`;
      return ownProperties ? (0, codegen_1.or)(cond, (0, codegen_1.not)(isOwnProperty(gen, data, property))) : cond;
    }
    exports.noPropertyInData = noPropertyInData;
    function allSchemaProperties(schemaMap) {
      return schemaMap ? Object.keys(schemaMap).filter((p) => p !== "__proto__") : [];
    }
    exports.allSchemaProperties = allSchemaProperties;
    function schemaProperties(it, schemaMap) {
      return allSchemaProperties(schemaMap).filter((p) => !(0, util_1.alwaysValidSchema)(it, schemaMap[p]));
    }
    exports.schemaProperties = schemaProperties;
    function callValidateCode({ schemaCode, data, it: { gen, topSchemaRef, schemaPath, errorPath }, it }, func, context, passSchema) {
      const dataAndSchema = passSchema ? (0, codegen_1._)`${schemaCode}, ${data}, ${topSchemaRef}${schemaPath}` : data;
      const valCxt = [
        [names_1.default.instancePath, (0, codegen_1.strConcat)(names_1.default.instancePath, errorPath)],
        [names_1.default.parentData, it.parentData],
        [names_1.default.parentDataProperty, it.parentDataProperty],
        [names_1.default.rootData, names_1.default.rootData]
      ];
      if (it.opts.dynamicRef)
        valCxt.push([names_1.default.dynamicAnchors, names_1.default.dynamicAnchors]);
      const args = (0, codegen_1._)`${dataAndSchema}, ${gen.object(...valCxt)}`;
      return context !== codegen_1.nil ? (0, codegen_1._)`${func}.call(${context}, ${args})` : (0, codegen_1._)`${func}(${args})`;
    }
    exports.callValidateCode = callValidateCode;
    var newRegExp = (0, codegen_1._)`new RegExp`;
    function usePattern({ gen, it: { opts } }, pattern) {
      const u = opts.unicodeRegExp ? "u" : "";
      const { regExp } = opts.code;
      const rx = regExp(pattern, u);
      return gen.scopeValue("pattern", {
        key: rx.toString(),
        ref: rx,
        code: (0, codegen_1._)`${regExp.code === "new RegExp" ? newRegExp : (0, util_2.useFunc)(gen, regExp)}(${pattern}, ${u})`
      });
    }
    exports.usePattern = usePattern;
    function validateArray(cxt) {
      const { gen, data, keyword, it } = cxt;
      const valid = gen.name("valid");
      if (it.allErrors) {
        const validArr = gen.let("valid", true);
        validateItems(() => gen.assign(validArr, false));
        return validArr;
      }
      gen.var(valid, true);
      validateItems(() => gen.break());
      return valid;
      function validateItems(notValid) {
        const len = gen.const("len", (0, codegen_1._)`${data}.length`);
        gen.forRange("i", 0, len, (i) => {
          cxt.subschema({
            keyword,
            dataProp: i,
            dataPropType: util_1.Type.Num
          }, valid);
          gen.if((0, codegen_1.not)(valid), notValid);
        });
      }
    }
    exports.validateArray = validateArray;
    function validateUnion(cxt) {
      const { gen, schema, keyword, it } = cxt;
      if (!Array.isArray(schema))
        throw new Error("ajv implementation error");
      const alwaysValid = schema.some((sch) => (0, util_1.alwaysValidSchema)(it, sch));
      if (alwaysValid && !it.opts.unevaluated)
        return;
      const valid = gen.let("valid", false);
      const schValid = gen.name("_valid");
      gen.block(() => schema.forEach((_sch, i) => {
        const schCxt = cxt.subschema({
          keyword,
          schemaProp: i,
          compositeRule: true
        }, schValid);
        gen.assign(valid, (0, codegen_1._)`${valid} || ${schValid}`);
        const merged = cxt.mergeValidEvaluated(schCxt, schValid);
        if (!merged)
          gen.if((0, codegen_1.not)(valid));
      }));
      cxt.result(valid, () => cxt.reset(), () => cxt.error(true));
    }
    exports.validateUnion = validateUnion;
  }
});

// node_modules/ajv/dist/compile/validate/keyword.js
var require_keyword = __commonJS({
  "node_modules/ajv/dist/compile/validate/keyword.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateKeywordUsage = exports.validSchemaType = exports.funcKeywordCode = exports.macroKeywordCode = void 0;
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var code_1 = require_code2();
    var errors_1 = require_errors();
    function macroKeywordCode(cxt, def) {
      const { gen, keyword, schema, parentSchema, it } = cxt;
      const macroSchema = def.macro.call(it.self, schema, parentSchema, it);
      const schemaRef = useKeyword(gen, keyword, macroSchema);
      if (it.opts.validateSchema !== false)
        it.self.validateSchema(macroSchema, true);
      const valid = gen.name("valid");
      cxt.subschema({
        schema: macroSchema,
        schemaPath: codegen_1.nil,
        errSchemaPath: `${it.errSchemaPath}/${keyword}`,
        topSchemaRef: schemaRef,
        compositeRule: true
      }, valid);
      cxt.pass(valid, () => cxt.error(true));
    }
    exports.macroKeywordCode = macroKeywordCode;
    function funcKeywordCode(cxt, def) {
      var _a;
      const { gen, keyword, schema, parentSchema, $data, it } = cxt;
      checkAsyncKeyword(it, def);
      const validate = !$data && def.compile ? def.compile.call(it.self, schema, parentSchema, it) : def.validate;
      const validateRef = useKeyword(gen, keyword, validate);
      const valid = gen.let("valid");
      cxt.block$data(valid, validateKeyword);
      cxt.ok((_a = def.valid) !== null && _a !== void 0 ? _a : valid);
      function validateKeyword() {
        if (def.errors === false) {
          assignValid();
          if (def.modifying)
            modifyData(cxt);
          reportErrs(() => cxt.error());
        } else {
          const ruleErrs = def.async ? validateAsync() : validateSync();
          if (def.modifying)
            modifyData(cxt);
          reportErrs(() => addErrs(cxt, ruleErrs));
        }
      }
      function validateAsync() {
        const ruleErrs = gen.let("ruleErrs", null);
        gen.try(() => assignValid((0, codegen_1._)`await `), (e) => gen.assign(valid, false).if((0, codegen_1._)`${e} instanceof ${it.ValidationError}`, () => gen.assign(ruleErrs, (0, codegen_1._)`${e}.errors`), () => gen.throw(e)));
        return ruleErrs;
      }
      function validateSync() {
        const validateErrs = (0, codegen_1._)`${validateRef}.errors`;
        gen.assign(validateErrs, null);
        assignValid(codegen_1.nil);
        return validateErrs;
      }
      function assignValid(_await = def.async ? (0, codegen_1._)`await ` : codegen_1.nil) {
        const passCxt = it.opts.passContext ? names_1.default.this : names_1.default.self;
        const passSchema = !("compile" in def && !$data || def.schema === false);
        gen.assign(valid, (0, codegen_1._)`${_await}${(0, code_1.callValidateCode)(cxt, validateRef, passCxt, passSchema)}`, def.modifying);
      }
      function reportErrs(errors) {
        var _a2;
        gen.if((0, codegen_1.not)((_a2 = def.valid) !== null && _a2 !== void 0 ? _a2 : valid), errors);
      }
    }
    exports.funcKeywordCode = funcKeywordCode;
    function modifyData(cxt) {
      const { gen, data, it } = cxt;
      gen.if(it.parentData, () => gen.assign(data, (0, codegen_1._)`${it.parentData}[${it.parentDataProperty}]`));
    }
    function addErrs(cxt, errs) {
      const { gen } = cxt;
      gen.if((0, codegen_1._)`Array.isArray(${errs})`, () => {
        gen.assign(names_1.default.vErrors, (0, codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`).assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
        (0, errors_1.extendErrors)(cxt);
      }, () => cxt.error());
    }
    function checkAsyncKeyword({ schemaEnv }, def) {
      if (def.async && !schemaEnv.$async)
        throw new Error("async keyword in sync schema");
    }
    function useKeyword(gen, keyword, result) {
      if (result === void 0)
        throw new Error(`keyword "${keyword}" failed to compile`);
      return gen.scopeValue("keyword", typeof result == "function" ? { ref: result } : { ref: result, code: (0, codegen_1.stringify)(result) });
    }
    function validSchemaType(schema, schemaType, allowUndefined = false) {
      return !schemaType.length || schemaType.some((st) => st === "array" ? Array.isArray(schema) : st === "object" ? schema && typeof schema == "object" && !Array.isArray(schema) : typeof schema == st || allowUndefined && typeof schema == "undefined");
    }
    exports.validSchemaType = validSchemaType;
    function validateKeywordUsage({ schema, opts, self, errSchemaPath }, def, keyword) {
      if (Array.isArray(def.keyword) ? !def.keyword.includes(keyword) : def.keyword !== keyword) {
        throw new Error("ajv implementation error");
      }
      const deps = def.dependencies;
      if (deps === null || deps === void 0 ? void 0 : deps.some((kwd) => !Object.prototype.hasOwnProperty.call(schema, kwd))) {
        throw new Error(`parent schema must have dependencies of ${keyword}: ${deps.join(",")}`);
      }
      if (def.validateSchema) {
        const valid = def.validateSchema(schema[keyword]);
        if (!valid) {
          const msg = `keyword "${keyword}" value is invalid at path "${errSchemaPath}": ` + self.errorsText(def.validateSchema.errors);
          if (opts.validateSchema === "log")
            self.logger.error(msg);
          else
            throw new Error(msg);
        }
      }
    }
    exports.validateKeywordUsage = validateKeywordUsage;
  }
});

// node_modules/ajv/dist/compile/validate/subschema.js
var require_subschema = __commonJS({
  "node_modules/ajv/dist/compile/validate/subschema.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.extendSubschemaMode = exports.extendSubschemaData = exports.getSubschema = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    function getSubschema(it, { keyword, schemaProp, schema, schemaPath, errSchemaPath, topSchemaRef }) {
      if (keyword !== void 0 && schema !== void 0) {
        throw new Error('both "keyword" and "schema" passed, only one allowed');
      }
      if (keyword !== void 0) {
        const sch = it.schema[keyword];
        return schemaProp === void 0 ? {
          schema: sch,
          schemaPath: (0, codegen_1._)`${it.schemaPath}${(0, codegen_1.getProperty)(keyword)}`,
          errSchemaPath: `${it.errSchemaPath}/${keyword}`
        } : {
          schema: sch[schemaProp],
          schemaPath: (0, codegen_1._)`${it.schemaPath}${(0, codegen_1.getProperty)(keyword)}${(0, codegen_1.getProperty)(schemaProp)}`,
          errSchemaPath: `${it.errSchemaPath}/${keyword}/${(0, util_1.escapeFragment)(schemaProp)}`
        };
      }
      if (schema !== void 0) {
        if (schemaPath === void 0 || errSchemaPath === void 0 || topSchemaRef === void 0) {
          throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
        }
        return {
          schema,
          schemaPath,
          topSchemaRef,
          errSchemaPath
        };
      }
      throw new Error('either "keyword" or "schema" must be passed');
    }
    exports.getSubschema = getSubschema;
    function extendSubschemaData(subschema, it, { dataProp, dataPropType: dpType, data, dataTypes, propertyName }) {
      if (data !== void 0 && dataProp !== void 0) {
        throw new Error('both "data" and "dataProp" passed, only one allowed');
      }
      const { gen } = it;
      if (dataProp !== void 0) {
        const { errorPath, dataPathArr, opts } = it;
        const nextData = gen.let("data", (0, codegen_1._)`${it.data}${(0, codegen_1.getProperty)(dataProp)}`, true);
        dataContextProps(nextData);
        subschema.errorPath = (0, codegen_1.str)`${errorPath}${(0, util_1.getErrorPath)(dataProp, dpType, opts.jsPropertySyntax)}`;
        subschema.parentDataProperty = (0, codegen_1._)`${dataProp}`;
        subschema.dataPathArr = [...dataPathArr, subschema.parentDataProperty];
      }
      if (data !== void 0) {
        const nextData = data instanceof codegen_1.Name ? data : gen.let("data", data, true);
        dataContextProps(nextData);
        if (propertyName !== void 0)
          subschema.propertyName = propertyName;
      }
      if (dataTypes)
        subschema.dataTypes = dataTypes;
      function dataContextProps(_nextData) {
        subschema.data = _nextData;
        subschema.dataLevel = it.dataLevel + 1;
        subschema.dataTypes = [];
        it.definedProperties = /* @__PURE__ */ new Set();
        subschema.parentData = it.data;
        subschema.dataNames = [...it.dataNames, _nextData];
      }
    }
    exports.extendSubschemaData = extendSubschemaData;
    function extendSubschemaMode(subschema, { jtdDiscriminator, jtdMetadata, compositeRule, createErrors, allErrors }) {
      if (compositeRule !== void 0)
        subschema.compositeRule = compositeRule;
      if (createErrors !== void 0)
        subschema.createErrors = createErrors;
      if (allErrors !== void 0)
        subschema.allErrors = allErrors;
      subschema.jtdDiscriminator = jtdDiscriminator;
      subschema.jtdMetadata = jtdMetadata;
    }
    exports.extendSubschemaMode = extendSubschemaMode;
  }
});

// node_modules/fast-deep-equal/index.js
var require_fast_deep_equal = __commonJS({
  "node_modules/fast-deep-equal/index.js"(exports, module) {
    "use strict";
    module.exports = function equal(a, b) {
      if (a === b) return true;
      if (a && b && typeof a == "object" && typeof b == "object") {
        if (a.constructor !== b.constructor) return false;
        var length, i, keys;
        if (Array.isArray(a)) {
          length = a.length;
          if (length != b.length) return false;
          for (i = length; i-- !== 0; )
            if (!equal(a[i], b[i])) return false;
          return true;
        }
        if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
        if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
        if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
        keys = Object.keys(a);
        length = keys.length;
        if (length !== Object.keys(b).length) return false;
        for (i = length; i-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
        for (i = length; i-- !== 0; ) {
          var key = keys[i];
          if (!equal(a[key], b[key])) return false;
        }
        return true;
      }
      return a !== a && b !== b;
    };
  }
});

// node_modules/json-schema-traverse/index.js
var require_json_schema_traverse = __commonJS({
  "node_modules/json-schema-traverse/index.js"(exports, module) {
    "use strict";
    var traverse = module.exports = function(schema, opts, cb) {
      if (typeof opts == "function") {
        cb = opts;
        opts = {};
      }
      cb = opts.cb || cb;
      var pre = typeof cb == "function" ? cb : cb.pre || function() {
      };
      var post = cb.post || function() {
      };
      _traverse(opts, pre, post, schema, "", schema);
    };
    traverse.keywords = {
      additionalItems: true,
      items: true,
      contains: true,
      additionalProperties: true,
      propertyNames: true,
      not: true,
      if: true,
      then: true,
      else: true
    };
    traverse.arrayKeywords = {
      items: true,
      allOf: true,
      anyOf: true,
      oneOf: true
    };
    traverse.propsKeywords = {
      $defs: true,
      definitions: true,
      properties: true,
      patternProperties: true,
      dependencies: true
    };
    traverse.skipKeywords = {
      default: true,
      enum: true,
      const: true,
      required: true,
      maximum: true,
      minimum: true,
      exclusiveMaximum: true,
      exclusiveMinimum: true,
      multipleOf: true,
      maxLength: true,
      minLength: true,
      pattern: true,
      format: true,
      maxItems: true,
      minItems: true,
      uniqueItems: true,
      maxProperties: true,
      minProperties: true
    };
    function _traverse(opts, pre, post, schema, jsonPtr, rootSchema, parentJsonPtr, parentKeyword, parentSchema, keyIndex) {
      if (schema && typeof schema == "object" && !Array.isArray(schema)) {
        pre(schema, jsonPtr, rootSchema, parentJsonPtr, parentKeyword, parentSchema, keyIndex);
        for (var key in schema) {
          var sch = schema[key];
          if (Array.isArray(sch)) {
            if (key in traverse.arrayKeywords) {
              for (var i = 0; i < sch.length; i++)
                _traverse(opts, pre, post, sch[i], jsonPtr + "/" + key + "/" + i, rootSchema, jsonPtr, key, schema, i);
            }
          } else if (key in traverse.propsKeywords) {
            if (sch && typeof sch == "object") {
              for (var prop in sch)
                _traverse(opts, pre, post, sch[prop], jsonPtr + "/" + key + "/" + escapeJsonPtr(prop), rootSchema, jsonPtr, key, schema, prop);
            }
          } else if (key in traverse.keywords || opts.allKeys && !(key in traverse.skipKeywords)) {
            _traverse(opts, pre, post, sch, jsonPtr + "/" + key, rootSchema, jsonPtr, key, schema);
          }
        }
        post(schema, jsonPtr, rootSchema, parentJsonPtr, parentKeyword, parentSchema, keyIndex);
      }
    }
    function escapeJsonPtr(str) {
      return str.replace(/~/g, "~0").replace(/\//g, "~1");
    }
  }
});

// node_modules/ajv/dist/compile/resolve.js
var require_resolve = __commonJS({
  "node_modules/ajv/dist/compile/resolve.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSchemaRefs = exports.resolveUrl = exports.normalizeId = exports._getFullPath = exports.getFullPath = exports.inlineRef = void 0;
    var util_1 = require_util();
    var equal = require_fast_deep_equal();
    var traverse = require_json_schema_traverse();
    var SIMPLE_INLINED = /* @__PURE__ */ new Set([
      "type",
      "format",
      "pattern",
      "maxLength",
      "minLength",
      "maxProperties",
      "minProperties",
      "maxItems",
      "minItems",
      "maximum",
      "minimum",
      "uniqueItems",
      "multipleOf",
      "required",
      "enum",
      "const"
    ]);
    function inlineRef(schema, limit = true) {
      if (typeof schema == "boolean")
        return true;
      if (limit === true)
        return !hasRef(schema);
      if (!limit)
        return false;
      return countKeys(schema) <= limit;
    }
    exports.inlineRef = inlineRef;
    var REF_KEYWORDS = /* @__PURE__ */ new Set([
      "$ref",
      "$recursiveRef",
      "$recursiveAnchor",
      "$dynamicRef",
      "$dynamicAnchor"
    ]);
    function hasRef(schema) {
      for (const key in schema) {
        if (REF_KEYWORDS.has(key))
          return true;
        const sch = schema[key];
        if (Array.isArray(sch) && sch.some(hasRef))
          return true;
        if (typeof sch == "object" && hasRef(sch))
          return true;
      }
      return false;
    }
    function countKeys(schema) {
      let count = 0;
      for (const key in schema) {
        if (key === "$ref")
          return Infinity;
        count++;
        if (SIMPLE_INLINED.has(key))
          continue;
        if (typeof schema[key] == "object") {
          (0, util_1.eachItem)(schema[key], (sch) => count += countKeys(sch));
        }
        if (count === Infinity)
          return Infinity;
      }
      return count;
    }
    function getFullPath(resolver, id = "", normalize) {
      if (normalize !== false)
        id = normalizeId(id);
      const p = resolver.parse(id);
      return _getFullPath(resolver, p);
    }
    exports.getFullPath = getFullPath;
    function _getFullPath(resolver, p) {
      const serialized = resolver.serialize(p);
      return serialized.split("#")[0] + "#";
    }
    exports._getFullPath = _getFullPath;
    var TRAILING_SLASH_HASH = /#\/?$/;
    function normalizeId(id) {
      return id ? id.replace(TRAILING_SLASH_HASH, "") : "";
    }
    exports.normalizeId = normalizeId;
    function resolveUrl(resolver, baseId, id) {
      id = normalizeId(id);
      return resolver.resolve(baseId, id);
    }
    exports.resolveUrl = resolveUrl;
    var ANCHOR = /^[a-z_][-a-z0-9._]*$/i;
    function getSchemaRefs(schema, baseId) {
      if (typeof schema == "boolean")
        return {};
      const { schemaId, uriResolver } = this.opts;
      const schId = normalizeId(schema[schemaId] || baseId);
      const baseIds = { "": schId };
      const pathPrefix = getFullPath(uriResolver, schId, false);
      const localRefs = {};
      const schemaRefs = /* @__PURE__ */ new Set();
      traverse(schema, { allKeys: true }, (sch, jsonPtr, _, parentJsonPtr) => {
        if (parentJsonPtr === void 0)
          return;
        const fullPath = pathPrefix + jsonPtr;
        let innerBaseId = baseIds[parentJsonPtr];
        if (typeof sch[schemaId] == "string")
          innerBaseId = addRef.call(this, sch[schemaId]);
        addAnchor.call(this, sch.$anchor);
        addAnchor.call(this, sch.$dynamicAnchor);
        baseIds[jsonPtr] = innerBaseId;
        function addRef(ref) {
          const _resolve = this.opts.uriResolver.resolve;
          ref = normalizeId(innerBaseId ? _resolve(innerBaseId, ref) : ref);
          if (schemaRefs.has(ref))
            throw ambiguos(ref);
          schemaRefs.add(ref);
          let schOrRef = this.refs[ref];
          if (typeof schOrRef == "string")
            schOrRef = this.refs[schOrRef];
          if (typeof schOrRef == "object") {
            checkAmbiguosRef(sch, schOrRef.schema, ref);
          } else if (ref !== normalizeId(fullPath)) {
            if (ref[0] === "#") {
              checkAmbiguosRef(sch, localRefs[ref], ref);
              localRefs[ref] = sch;
            } else {
              this.refs[ref] = fullPath;
            }
          }
          return ref;
        }
        function addAnchor(anchor) {
          if (typeof anchor == "string") {
            if (!ANCHOR.test(anchor))
              throw new Error(`invalid anchor "${anchor}"`);
            addRef.call(this, `#${anchor}`);
          }
        }
      });
      return localRefs;
      function checkAmbiguosRef(sch1, sch2, ref) {
        if (sch2 !== void 0 && !equal(sch1, sch2))
          throw ambiguos(ref);
      }
      function ambiguos(ref) {
        return new Error(`reference "${ref}" resolves to more than one schema`);
      }
    }
    exports.getSchemaRefs = getSchemaRefs;
  }
});

// node_modules/ajv/dist/compile/validate/index.js
var require_validate = __commonJS({
  "node_modules/ajv/dist/compile/validate/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getData = exports.KeywordCxt = exports.validateFunctionCode = void 0;
    var boolSchema_1 = require_boolSchema();
    var dataType_1 = require_dataType();
    var applicability_1 = require_applicability();
    var dataType_2 = require_dataType();
    var defaults_1 = require_defaults();
    var keyword_1 = require_keyword();
    var subschema_1 = require_subschema();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var resolve_1 = require_resolve();
    var util_1 = require_util();
    var errors_1 = require_errors();
    function validateFunctionCode(it) {
      if (isSchemaObj(it)) {
        checkKeywords(it);
        if (schemaCxtHasRules(it)) {
          topSchemaObjCode(it);
          return;
        }
      }
      validateFunction(it, () => (0, boolSchema_1.topBoolOrEmptySchema)(it));
    }
    exports.validateFunctionCode = validateFunctionCode;
    function validateFunction({ gen, validateName, schema, schemaEnv, opts }, body) {
      if (opts.code.es5) {
        gen.func(validateName, (0, codegen_1._)`${names_1.default.data}, ${names_1.default.valCxt}`, schemaEnv.$async, () => {
          gen.code((0, codegen_1._)`"use strict"; ${funcSourceUrl(schema, opts)}`);
          destructureValCxtES5(gen, opts);
          gen.code(body);
        });
      } else {
        gen.func(validateName, (0, codegen_1._)`${names_1.default.data}, ${destructureValCxt(opts)}`, schemaEnv.$async, () => gen.code(funcSourceUrl(schema, opts)).code(body));
      }
    }
    function destructureValCxt(opts) {
      return (0, codegen_1._)`{${names_1.default.instancePath}="", ${names_1.default.parentData}, ${names_1.default.parentDataProperty}, ${names_1.default.rootData}=${names_1.default.data}${opts.dynamicRef ? (0, codegen_1._)`, ${names_1.default.dynamicAnchors}={}` : codegen_1.nil}}={}`;
    }
    function destructureValCxtES5(gen, opts) {
      gen.if(names_1.default.valCxt, () => {
        gen.var(names_1.default.instancePath, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.instancePath}`);
        gen.var(names_1.default.parentData, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentData}`);
        gen.var(names_1.default.parentDataProperty, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentDataProperty}`);
        gen.var(names_1.default.rootData, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.rootData}`);
        if (opts.dynamicRef)
          gen.var(names_1.default.dynamicAnchors, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.dynamicAnchors}`);
      }, () => {
        gen.var(names_1.default.instancePath, (0, codegen_1._)`""`);
        gen.var(names_1.default.parentData, (0, codegen_1._)`undefined`);
        gen.var(names_1.default.parentDataProperty, (0, codegen_1._)`undefined`);
        gen.var(names_1.default.rootData, names_1.default.data);
        if (opts.dynamicRef)
          gen.var(names_1.default.dynamicAnchors, (0, codegen_1._)`{}`);
      });
    }
    function topSchemaObjCode(it) {
      const { schema, opts, gen } = it;
      validateFunction(it, () => {
        if (opts.$comment && schema.$comment)
          commentKeyword(it);
        checkNoDefault(it);
        gen.let(names_1.default.vErrors, null);
        gen.let(names_1.default.errors, 0);
        if (opts.unevaluated)
          resetEvaluated(it);
        typeAndKeywords(it);
        returnResults(it);
      });
      return;
    }
    function resetEvaluated(it) {
      const { gen, validateName } = it;
      it.evaluated = gen.const("evaluated", (0, codegen_1._)`${validateName}.evaluated`);
      gen.if((0, codegen_1._)`${it.evaluated}.dynamicProps`, () => gen.assign((0, codegen_1._)`${it.evaluated}.props`, (0, codegen_1._)`undefined`));
      gen.if((0, codegen_1._)`${it.evaluated}.dynamicItems`, () => gen.assign((0, codegen_1._)`${it.evaluated}.items`, (0, codegen_1._)`undefined`));
    }
    function funcSourceUrl(schema, opts) {
      const schId = typeof schema == "object" && schema[opts.schemaId];
      return schId && (opts.code.source || opts.code.process) ? (0, codegen_1._)`/*# sourceURL=${schId} */` : codegen_1.nil;
    }
    function subschemaCode(it, valid) {
      if (isSchemaObj(it)) {
        checkKeywords(it);
        if (schemaCxtHasRules(it)) {
          subSchemaObjCode(it, valid);
          return;
        }
      }
      (0, boolSchema_1.boolOrEmptySchema)(it, valid);
    }
    function schemaCxtHasRules({ schema, self }) {
      if (typeof schema == "boolean")
        return !schema;
      for (const key in schema)
        if (self.RULES.all[key])
          return true;
      return false;
    }
    function isSchemaObj(it) {
      return typeof it.schema != "boolean";
    }
    function subSchemaObjCode(it, valid) {
      const { schema, gen, opts } = it;
      if (opts.$comment && schema.$comment)
        commentKeyword(it);
      updateContext(it);
      checkAsyncSchema(it);
      const errsCount = gen.const("_errs", names_1.default.errors);
      typeAndKeywords(it, errsCount);
      gen.var(valid, (0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
    }
    function checkKeywords(it) {
      (0, util_1.checkUnknownRules)(it);
      checkRefsAndKeywords(it);
    }
    function typeAndKeywords(it, errsCount) {
      if (it.opts.jtd)
        return schemaKeywords(it, [], false, errsCount);
      const types = (0, dataType_1.getSchemaTypes)(it.schema);
      const checkedTypes = (0, dataType_1.coerceAndCheckDataType)(it, types);
      schemaKeywords(it, types, !checkedTypes, errsCount);
    }
    function checkRefsAndKeywords(it) {
      const { schema, errSchemaPath, opts, self } = it;
      if (schema.$ref && opts.ignoreKeywordsWithRef && (0, util_1.schemaHasRulesButRef)(schema, self.RULES)) {
        self.logger.warn(`$ref: keywords ignored in schema at path "${errSchemaPath}"`);
      }
    }
    function checkNoDefault(it) {
      const { schema, opts } = it;
      if (schema.default !== void 0 && opts.useDefaults && opts.strictSchema) {
        (0, util_1.checkStrictMode)(it, "default is ignored in the schema root");
      }
    }
    function updateContext(it) {
      const schId = it.schema[it.opts.schemaId];
      if (schId)
        it.baseId = (0, resolve_1.resolveUrl)(it.opts.uriResolver, it.baseId, schId);
    }
    function checkAsyncSchema(it) {
      if (it.schema.$async && !it.schemaEnv.$async)
        throw new Error("async schema in sync schema");
    }
    function commentKeyword({ gen, schemaEnv, schema, errSchemaPath, opts }) {
      const msg = schema.$comment;
      if (opts.$comment === true) {
        gen.code((0, codegen_1._)`${names_1.default.self}.logger.log(${msg})`);
      } else if (typeof opts.$comment == "function") {
        const schemaPath = (0, codegen_1.str)`${errSchemaPath}/$comment`;
        const rootName = gen.scopeValue("root", { ref: schemaEnv.root });
        gen.code((0, codegen_1._)`${names_1.default.self}.opts.$comment(${msg}, ${schemaPath}, ${rootName}.schema)`);
      }
    }
    function returnResults(it) {
      const { gen, schemaEnv, validateName, ValidationError, opts } = it;
      if (schemaEnv.$async) {
        gen.if((0, codegen_1._)`${names_1.default.errors} === 0`, () => gen.return(names_1.default.data), () => gen.throw((0, codegen_1._)`new ${ValidationError}(${names_1.default.vErrors})`));
      } else {
        gen.assign((0, codegen_1._)`${validateName}.errors`, names_1.default.vErrors);
        if (opts.unevaluated)
          assignEvaluated(it);
        gen.return((0, codegen_1._)`${names_1.default.errors} === 0`);
      }
    }
    function assignEvaluated({ gen, evaluated, props, items }) {
      if (props instanceof codegen_1.Name)
        gen.assign((0, codegen_1._)`${evaluated}.props`, props);
      if (items instanceof codegen_1.Name)
        gen.assign((0, codegen_1._)`${evaluated}.items`, items);
    }
    function schemaKeywords(it, types, typeErrors, errsCount) {
      const { gen, schema, data, allErrors, opts, self } = it;
      const { RULES } = self;
      if (schema.$ref && (opts.ignoreKeywordsWithRef || !(0, util_1.schemaHasRulesButRef)(schema, RULES))) {
        gen.block(() => keywordCode(it, "$ref", RULES.all.$ref.definition));
        return;
      }
      if (!opts.jtd)
        checkStrictTypes(it, types);
      gen.block(() => {
        for (const group of RULES.rules)
          groupKeywords(group);
        groupKeywords(RULES.post);
      });
      function groupKeywords(group) {
        if (!(0, applicability_1.shouldUseGroup)(schema, group))
          return;
        if (group.type) {
          gen.if((0, dataType_2.checkDataType)(group.type, data, opts.strictNumbers));
          iterateKeywords(it, group);
          if (types.length === 1 && types[0] === group.type && typeErrors) {
            gen.else();
            (0, dataType_2.reportTypeError)(it);
          }
          gen.endIf();
        } else {
          iterateKeywords(it, group);
        }
        if (!allErrors)
          gen.if((0, codegen_1._)`${names_1.default.errors} === ${errsCount || 0}`);
      }
    }
    function iterateKeywords(it, group) {
      const { gen, schema, opts: { useDefaults } } = it;
      if (useDefaults)
        (0, defaults_1.assignDefaults)(it, group.type);
      gen.block(() => {
        for (const rule of group.rules) {
          if ((0, applicability_1.shouldUseRule)(schema, rule)) {
            keywordCode(it, rule.keyword, rule.definition, group.type);
          }
        }
      });
    }
    function checkStrictTypes(it, types) {
      if (it.schemaEnv.meta || !it.opts.strictTypes)
        return;
      checkContextTypes(it, types);
      if (!it.opts.allowUnionTypes)
        checkMultipleTypes(it, types);
      checkKeywordTypes(it, it.dataTypes);
    }
    function checkContextTypes(it, types) {
      if (!types.length)
        return;
      if (!it.dataTypes.length) {
        it.dataTypes = types;
        return;
      }
      types.forEach((t) => {
        if (!includesType(it.dataTypes, t)) {
          strictTypesError(it, `type "${t}" not allowed by context "${it.dataTypes.join(",")}"`);
        }
      });
      narrowSchemaTypes(it, types);
    }
    function checkMultipleTypes(it, ts) {
      if (ts.length > 1 && !(ts.length === 2 && ts.includes("null"))) {
        strictTypesError(it, "use allowUnionTypes to allow union type keyword");
      }
    }
    function checkKeywordTypes(it, ts) {
      const rules = it.self.RULES.all;
      for (const keyword in rules) {
        const rule = rules[keyword];
        if (typeof rule == "object" && (0, applicability_1.shouldUseRule)(it.schema, rule)) {
          const { type } = rule.definition;
          if (type.length && !type.some((t) => hasApplicableType(ts, t))) {
            strictTypesError(it, `missing type "${type.join(",")}" for keyword "${keyword}"`);
          }
        }
      }
    }
    function hasApplicableType(schTs, kwdT) {
      return schTs.includes(kwdT) || kwdT === "number" && schTs.includes("integer");
    }
    function includesType(ts, t) {
      return ts.includes(t) || t === "integer" && ts.includes("number");
    }
    function narrowSchemaTypes(it, withTypes) {
      const ts = [];
      for (const t of it.dataTypes) {
        if (includesType(withTypes, t))
          ts.push(t);
        else if (withTypes.includes("integer") && t === "number")
          ts.push("integer");
      }
      it.dataTypes = ts;
    }
    function strictTypesError(it, msg) {
      const schemaPath = it.schemaEnv.baseId + it.errSchemaPath;
      msg += ` at "${schemaPath}" (strictTypes)`;
      (0, util_1.checkStrictMode)(it, msg, it.opts.strictTypes);
    }
    var KeywordCxt = class {
      constructor(it, def, keyword) {
        (0, keyword_1.validateKeywordUsage)(it, def, keyword);
        this.gen = it.gen;
        this.allErrors = it.allErrors;
        this.keyword = keyword;
        this.data = it.data;
        this.schema = it.schema[keyword];
        this.$data = def.$data && it.opts.$data && this.schema && this.schema.$data;
        this.schemaValue = (0, util_1.schemaRefOrVal)(it, this.schema, keyword, this.$data);
        this.schemaType = def.schemaType;
        this.parentSchema = it.schema;
        this.params = {};
        this.it = it;
        this.def = def;
        if (this.$data) {
          this.schemaCode = it.gen.const("vSchema", getData(this.$data, it));
        } else {
          this.schemaCode = this.schemaValue;
          if (!(0, keyword_1.validSchemaType)(this.schema, def.schemaType, def.allowUndefined)) {
            throw new Error(`${keyword} value must be ${JSON.stringify(def.schemaType)}`);
          }
        }
        if ("code" in def ? def.trackErrors : def.errors !== false) {
          this.errsCount = it.gen.const("_errs", names_1.default.errors);
        }
      }
      result(condition, successAction, failAction) {
        this.failResult((0, codegen_1.not)(condition), successAction, failAction);
      }
      failResult(condition, successAction, failAction) {
        this.gen.if(condition);
        if (failAction)
          failAction();
        else
          this.error();
        if (successAction) {
          this.gen.else();
          successAction();
          if (this.allErrors)
            this.gen.endIf();
        } else {
          if (this.allErrors)
            this.gen.endIf();
          else
            this.gen.else();
        }
      }
      pass(condition, failAction) {
        this.failResult((0, codegen_1.not)(condition), void 0, failAction);
      }
      fail(condition) {
        if (condition === void 0) {
          this.error();
          if (!this.allErrors)
            this.gen.if(false);
          return;
        }
        this.gen.if(condition);
        this.error();
        if (this.allErrors)
          this.gen.endIf();
        else
          this.gen.else();
      }
      fail$data(condition) {
        if (!this.$data)
          return this.fail(condition);
        const { schemaCode } = this;
        this.fail((0, codegen_1._)`${schemaCode} !== undefined && (${(0, codegen_1.or)(this.invalid$data(), condition)})`);
      }
      error(append, errorParams, errorPaths) {
        if (errorParams) {
          this.setParams(errorParams);
          this._error(append, errorPaths);
          this.setParams({});
          return;
        }
        this._error(append, errorPaths);
      }
      _error(append, errorPaths) {
        ;
        (append ? errors_1.reportExtraError : errors_1.reportError)(this, this.def.error, errorPaths);
      }
      $dataError() {
        (0, errors_1.reportError)(this, this.def.$dataError || errors_1.keyword$DataError);
      }
      reset() {
        if (this.errsCount === void 0)
          throw new Error('add "trackErrors" to keyword definition');
        (0, errors_1.resetErrorsCount)(this.gen, this.errsCount);
      }
      ok(cond) {
        if (!this.allErrors)
          this.gen.if(cond);
      }
      setParams(obj, assign) {
        if (assign)
          Object.assign(this.params, obj);
        else
          this.params = obj;
      }
      block$data(valid, codeBlock, $dataValid = codegen_1.nil) {
        this.gen.block(() => {
          this.check$data(valid, $dataValid);
          codeBlock();
        });
      }
      check$data(valid = codegen_1.nil, $dataValid = codegen_1.nil) {
        if (!this.$data)
          return;
        const { gen, schemaCode, schemaType, def } = this;
        gen.if((0, codegen_1.or)((0, codegen_1._)`${schemaCode} === undefined`, $dataValid));
        if (valid !== codegen_1.nil)
          gen.assign(valid, true);
        if (schemaType.length || def.validateSchema) {
          gen.elseIf(this.invalid$data());
          this.$dataError();
          if (valid !== codegen_1.nil)
            gen.assign(valid, false);
        }
        gen.else();
      }
      invalid$data() {
        const { gen, schemaCode, schemaType, def, it } = this;
        return (0, codegen_1.or)(wrong$DataType(), invalid$DataSchema());
        function wrong$DataType() {
          if (schemaType.length) {
            if (!(schemaCode instanceof codegen_1.Name))
              throw new Error("ajv implementation error");
            const st = Array.isArray(schemaType) ? schemaType : [schemaType];
            return (0, codegen_1._)`${(0, dataType_2.checkDataTypes)(st, schemaCode, it.opts.strictNumbers, dataType_2.DataType.Wrong)}`;
          }
          return codegen_1.nil;
        }
        function invalid$DataSchema() {
          if (def.validateSchema) {
            const validateSchemaRef = gen.scopeValue("validate$data", { ref: def.validateSchema });
            return (0, codegen_1._)`!${validateSchemaRef}(${schemaCode})`;
          }
          return codegen_1.nil;
        }
      }
      subschema(appl, valid) {
        const subschema = (0, subschema_1.getSubschema)(this.it, appl);
        (0, subschema_1.extendSubschemaData)(subschema, this.it, appl);
        (0, subschema_1.extendSubschemaMode)(subschema, appl);
        const nextContext = { ...this.it, ...subschema, items: void 0, props: void 0 };
        subschemaCode(nextContext, valid);
        return nextContext;
      }
      mergeEvaluated(schemaCxt, toName) {
        const { it, gen } = this;
        if (!it.opts.unevaluated)
          return;
        if (it.props !== true && schemaCxt.props !== void 0) {
          it.props = util_1.mergeEvaluated.props(gen, schemaCxt.props, it.props, toName);
        }
        if (it.items !== true && schemaCxt.items !== void 0) {
          it.items = util_1.mergeEvaluated.items(gen, schemaCxt.items, it.items, toName);
        }
      }
      mergeValidEvaluated(schemaCxt, valid) {
        const { it, gen } = this;
        if (it.opts.unevaluated && (it.props !== true || it.items !== true)) {
          gen.if(valid, () => this.mergeEvaluated(schemaCxt, codegen_1.Name));
          return true;
        }
      }
    };
    exports.KeywordCxt = KeywordCxt;
    function keywordCode(it, keyword, def, ruleType) {
      const cxt = new KeywordCxt(it, def, keyword);
      if ("code" in def) {
        def.code(cxt, ruleType);
      } else if (cxt.$data && def.validate) {
        (0, keyword_1.funcKeywordCode)(cxt, def);
      } else if ("macro" in def) {
        (0, keyword_1.macroKeywordCode)(cxt, def);
      } else if (def.compile || def.validate) {
        (0, keyword_1.funcKeywordCode)(cxt, def);
      }
    }
    var JSON_POINTER = /^\/(?:[^~]|~0|~1)*$/;
    var RELATIVE_JSON_POINTER = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
    function getData($data, { dataLevel, dataNames, dataPathArr }) {
      let jsonPointer;
      let data;
      if ($data === "")
        return names_1.default.rootData;
      if ($data[0] === "/") {
        if (!JSON_POINTER.test($data))
          throw new Error(`Invalid JSON-pointer: ${$data}`);
        jsonPointer = $data;
        data = names_1.default.rootData;
      } else {
        const matches = RELATIVE_JSON_POINTER.exec($data);
        if (!matches)
          throw new Error(`Invalid JSON-pointer: ${$data}`);
        const up = +matches[1];
        jsonPointer = matches[2];
        if (jsonPointer === "#") {
          if (up >= dataLevel)
            throw new Error(errorMsg("property/index", up));
          return dataPathArr[dataLevel - up];
        }
        if (up > dataLevel)
          throw new Error(errorMsg("data", up));
        data = dataNames[dataLevel - up];
        if (!jsonPointer)
          return data;
      }
      let expr = data;
      const segments = jsonPointer.split("/");
      for (const segment of segments) {
        if (segment) {
          data = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)((0, util_1.unescapeJsonPointer)(segment))}`;
          expr = (0, codegen_1._)`${expr} && ${data}`;
        }
      }
      return expr;
      function errorMsg(pointerType, up) {
        return `Cannot access ${pointerType} ${up} levels up, current level is ${dataLevel}`;
      }
    }
    exports.getData = getData;
  }
});

// node_modules/ajv/dist/runtime/validation_error.js
var require_validation_error = __commonJS({
  "node_modules/ajv/dist/runtime/validation_error.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ValidationError = class extends Error {
      constructor(errors) {
        super("validation failed");
        this.errors = errors;
        this.ajv = this.validation = true;
      }
    };
    exports.default = ValidationError;
  }
});

// node_modules/ajv/dist/compile/ref_error.js
var require_ref_error = __commonJS({
  "node_modules/ajv/dist/compile/ref_error.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var resolve_1 = require_resolve();
    var MissingRefError = class extends Error {
      constructor(resolver, baseId, ref, msg) {
        super(msg || `can't resolve reference ${ref} from id ${baseId}`);
        this.missingRef = (0, resolve_1.resolveUrl)(resolver, baseId, ref);
        this.missingSchema = (0, resolve_1.normalizeId)((0, resolve_1.getFullPath)(resolver, this.missingRef));
      }
    };
    exports.default = MissingRefError;
  }
});

// node_modules/ajv/dist/compile/index.js
var require_compile = __commonJS({
  "node_modules/ajv/dist/compile/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.resolveSchema = exports.getCompilingSchema = exports.resolveRef = exports.compileSchema = exports.SchemaEnv = void 0;
    var codegen_1 = require_codegen();
    var validation_error_1 = require_validation_error();
    var names_1 = require_names();
    var resolve_1 = require_resolve();
    var util_1 = require_util();
    var validate_1 = require_validate();
    var SchemaEnv = class {
      constructor(env) {
        var _a;
        this.refs = {};
        this.dynamicAnchors = {};
        let schema;
        if (typeof env.schema == "object")
          schema = env.schema;
        this.schema = env.schema;
        this.schemaId = env.schemaId;
        this.root = env.root || this;
        this.baseId = (_a = env.baseId) !== null && _a !== void 0 ? _a : (0, resolve_1.normalizeId)(schema === null || schema === void 0 ? void 0 : schema[env.schemaId || "$id"]);
        this.schemaPath = env.schemaPath;
        this.localRefs = env.localRefs;
        this.meta = env.meta;
        this.$async = schema === null || schema === void 0 ? void 0 : schema.$async;
        this.refs = {};
      }
    };
    exports.SchemaEnv = SchemaEnv;
    function compileSchema(sch) {
      const _sch = getCompilingSchema.call(this, sch);
      if (_sch)
        return _sch;
      const rootId = (0, resolve_1.getFullPath)(this.opts.uriResolver, sch.root.baseId);
      const { es5, lines } = this.opts.code;
      const { ownProperties } = this.opts;
      const gen = new codegen_1.CodeGen(this.scope, { es5, lines, ownProperties });
      let _ValidationError;
      if (sch.$async) {
        _ValidationError = gen.scopeValue("Error", {
          ref: validation_error_1.default,
          code: (0, codegen_1._)`require("ajv/dist/runtime/validation_error").default`
        });
      }
      const validateName = gen.scopeName("validate");
      sch.validateName = validateName;
      const schemaCxt = {
        gen,
        allErrors: this.opts.allErrors,
        data: names_1.default.data,
        parentData: names_1.default.parentData,
        parentDataProperty: names_1.default.parentDataProperty,
        dataNames: [names_1.default.data],
        dataPathArr: [codegen_1.nil],
        // TODO can its length be used as dataLevel if nil is removed?
        dataLevel: 0,
        dataTypes: [],
        definedProperties: /* @__PURE__ */ new Set(),
        topSchemaRef: gen.scopeValue("schema", this.opts.code.source === true ? { ref: sch.schema, code: (0, codegen_1.stringify)(sch.schema) } : { ref: sch.schema }),
        validateName,
        ValidationError: _ValidationError,
        schema: sch.schema,
        schemaEnv: sch,
        rootId,
        baseId: sch.baseId || rootId,
        schemaPath: codegen_1.nil,
        errSchemaPath: sch.schemaPath || (this.opts.jtd ? "" : "#"),
        errorPath: (0, codegen_1._)`""`,
        opts: this.opts,
        self: this
      };
      let sourceCode;
      try {
        this._compilations.add(sch);
        (0, validate_1.validateFunctionCode)(schemaCxt);
        gen.optimize(this.opts.code.optimize);
        const validateCode = gen.toString();
        sourceCode = `${gen.scopeRefs(names_1.default.scope)}return ${validateCode}`;
        if (this.opts.code.process)
          sourceCode = this.opts.code.process(sourceCode, sch);
        const makeValidate = new Function(`${names_1.default.self}`, `${names_1.default.scope}`, sourceCode);
        const validate = makeValidate(this, this.scope.get());
        this.scope.value(validateName, { ref: validate });
        validate.errors = null;
        validate.schema = sch.schema;
        validate.schemaEnv = sch;
        if (sch.$async)
          validate.$async = true;
        if (this.opts.code.source === true) {
          validate.source = { validateName, validateCode, scopeValues: gen._values };
        }
        if (this.opts.unevaluated) {
          const { props, items } = schemaCxt;
          validate.evaluated = {
            props: props instanceof codegen_1.Name ? void 0 : props,
            items: items instanceof codegen_1.Name ? void 0 : items,
            dynamicProps: props instanceof codegen_1.Name,
            dynamicItems: items instanceof codegen_1.Name
          };
          if (validate.source)
            validate.source.evaluated = (0, codegen_1.stringify)(validate.evaluated);
        }
        sch.validate = validate;
        return sch;
      } catch (e) {
        delete sch.validate;
        delete sch.validateName;
        if (sourceCode)
          this.logger.error("Error compiling schema, function code:", sourceCode);
        throw e;
      } finally {
        this._compilations.delete(sch);
      }
    }
    exports.compileSchema = compileSchema;
    function resolveRef(root, baseId, ref) {
      var _a;
      ref = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, ref);
      const schOrFunc = root.refs[ref];
      if (schOrFunc)
        return schOrFunc;
      let _sch = resolve.call(this, root, ref);
      if (_sch === void 0) {
        const schema = (_a = root.localRefs) === null || _a === void 0 ? void 0 : _a[ref];
        const { schemaId } = this.opts;
        if (schema)
          _sch = new SchemaEnv({ schema, schemaId, root, baseId });
      }
      if (_sch === void 0)
        return;
      return root.refs[ref] = inlineOrCompile.call(this, _sch);
    }
    exports.resolveRef = resolveRef;
    function inlineOrCompile(sch) {
      if ((0, resolve_1.inlineRef)(sch.schema, this.opts.inlineRefs))
        return sch.schema;
      return sch.validate ? sch : compileSchema.call(this, sch);
    }
    function getCompilingSchema(schEnv) {
      for (const sch of this._compilations) {
        if (sameSchemaEnv(sch, schEnv))
          return sch;
      }
    }
    exports.getCompilingSchema = getCompilingSchema;
    function sameSchemaEnv(s1, s2) {
      return s1.schema === s2.schema && s1.root === s2.root && s1.baseId === s2.baseId;
    }
    function resolve(root, ref) {
      let sch;
      while (typeof (sch = this.refs[ref]) == "string")
        ref = sch;
      return sch || this.schemas[ref] || resolveSchema.call(this, root, ref);
    }
    function resolveSchema(root, ref) {
      const p = this.opts.uriResolver.parse(ref);
      const refPath = (0, resolve_1._getFullPath)(this.opts.uriResolver, p);
      let baseId = (0, resolve_1.getFullPath)(this.opts.uriResolver, root.baseId, void 0);
      if (Object.keys(root.schema).length > 0 && refPath === baseId) {
        return getJsonPointer.call(this, p, root);
      }
      const id = (0, resolve_1.normalizeId)(refPath);
      const schOrRef = this.refs[id] || this.schemas[id];
      if (typeof schOrRef == "string") {
        const sch = resolveSchema.call(this, root, schOrRef);
        if (typeof (sch === null || sch === void 0 ? void 0 : sch.schema) !== "object")
          return;
        return getJsonPointer.call(this, p, sch);
      }
      if (typeof (schOrRef === null || schOrRef === void 0 ? void 0 : schOrRef.schema) !== "object")
        return;
      if (!schOrRef.validate)
        compileSchema.call(this, schOrRef);
      if (id === (0, resolve_1.normalizeId)(ref)) {
        const { schema } = schOrRef;
        const { schemaId } = this.opts;
        const schId = schema[schemaId];
        if (schId)
          baseId = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schId);
        return new SchemaEnv({ schema, schemaId, root, baseId });
      }
      return getJsonPointer.call(this, p, schOrRef);
    }
    exports.resolveSchema = resolveSchema;
    var PREVENT_SCOPE_CHANGE = /* @__PURE__ */ new Set([
      "properties",
      "patternProperties",
      "enum",
      "dependencies",
      "definitions"
    ]);
    function getJsonPointer(parsedRef, { baseId, schema, root }) {
      var _a;
      if (((_a = parsedRef.fragment) === null || _a === void 0 ? void 0 : _a[0]) !== "/")
        return;
      for (const part of parsedRef.fragment.slice(1).split("/")) {
        if (typeof schema === "boolean")
          return;
        const partSchema = schema[(0, util_1.unescapeFragment)(part)];
        if (partSchema === void 0)
          return;
        schema = partSchema;
        const schId = typeof schema === "object" && schema[this.opts.schemaId];
        if (!PREVENT_SCOPE_CHANGE.has(part) && schId) {
          baseId = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schId);
        }
      }
      let env;
      if (typeof schema != "boolean" && schema.$ref && !(0, util_1.schemaHasRulesButRef)(schema, this.RULES)) {
        const $ref = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schema.$ref);
        env = resolveSchema.call(this, root, $ref);
      }
      const { schemaId } = this.opts;
      env = env || new SchemaEnv({ schema, schemaId, root, baseId });
      if (env.schema !== env.root.schema)
        return env;
      return void 0;
    }
  }
});

// node_modules/ajv/dist/refs/data.json
var require_data = __commonJS({
  "node_modules/ajv/dist/refs/data.json"(exports, module) {
    module.exports = {
      $id: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#",
      description: "Meta-schema for $data reference (JSON AnySchema extension proposal)",
      type: "object",
      required: ["$data"],
      properties: {
        $data: {
          type: "string",
          anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }]
        }
      },
      additionalProperties: false
    };
  }
});

// node_modules/fast-uri/lib/utils.js
var require_utils = __commonJS({
  "node_modules/fast-uri/lib/utils.js"(exports, module) {
    "use strict";
    var isUUID = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu);
    var isIPv4 = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u);
    var isPort = RegExp.prototype.test.bind(/^\d*$/u);
    var isHexPair = RegExp.prototype.test.bind(/^[\da-f]{2}$/iu);
    var isUnreserved = RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu);
    var isPathCharacter = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u);
    var isQueryFragmentCharacter = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u);
    var isUserinfoCharacter = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u);
    var BYTE_HEX = new Array(256);
    {
      const HEX_DIGITS = "0123456789ABCDEF";
      for (let i = 0; i < 256; i++) {
        BYTE_HEX[i] = "%" + HEX_DIGITS[i >> 4] + HEX_DIGITS[i & 15];
      }
    }
    function percentEncodeNonAscii(cp) {
      if (cp < 2048) {
        return BYTE_HEX[192 | cp >> 6] + BYTE_HEX[128 | cp & 63];
      }
      if (cp < 65536) {
        return BYTE_HEX[224 | cp >> 12] + BYTE_HEX[128 | cp >> 6 & 63] + BYTE_HEX[128 | cp & 63];
      }
      return BYTE_HEX[240 | cp >> 18] + BYTE_HEX[128 | cp >> 12 & 63] + BYTE_HEX[128 | cp >> 6 & 63] + BYTE_HEX[128 | cp & 63];
    }
    function stringArrayToHexStripped(input) {
      let acc = "";
      let code = 0;
      let i = 0;
      for (i = 0; i < input.length; i++) {
        code = input[i].charCodeAt(0);
        if (code === 48) {
          continue;
        }
        if (!(code >= 48 && code <= 57 || code >= 65 && code <= 70 || code >= 97 && code <= 102)) {
          return "";
        }
        acc += input[i];
        break;
      }
      for (i += 1; i < input.length; i++) {
        code = input[i].charCodeAt(0);
        if (!(code >= 48 && code <= 57 || code >= 65 && code <= 70 || code >= 97 && code <= 102)) {
          return "";
        }
        acc += input[i];
      }
      return acc;
    }
    var isHextet = RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/);
    var isIPvFuture = RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/);
    var isZoneCharacter = RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/);
    var nonSimpleDomain = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
    function isZoneIdentifier(zone) {
      if (zone.length === 0) return false;
      for (let i = 0; i < zone.length; i++) {
        if (isZoneCharacter(zone[i])) continue;
        if (zone[i] === "%" && i + 2 < zone.length && isHexPair(zone.slice(i + 1, i + 3))) {
          i += 2;
          continue;
        }
        return false;
      }
      return true;
    }
    function compressIPv6ZeroRun(hextets) {
      let bestStart = -1;
      let bestLength = 0;
      let runStart = -1;
      let runLength = 0;
      for (let i = 0; i < hextets.length; i++) {
        if (hextets[i] === "0") {
          if (runStart === -1) runStart = i;
          runLength++;
          if (runLength > bestLength) {
            bestLength = runLength;
            bestStart = runStart;
          }
        } else {
          runStart = -1;
          runLength = 0;
        }
      }
      if (bestLength < 2) return hextets.join(":");
      const head = hextets.slice(0, bestStart).join(":");
      const tail = hextets.slice(bestStart + bestLength).join(":");
      return head + "::" + tail;
    }
    function normalizeIPv6Address(input) {
      const compression = input.indexOf("::");
      if (compression !== -1 && input.indexOf("::", compression + 1) !== -1) return void 0;
      const left = compression === -1 ? input.split(":") : input.slice(0, compression).split(":");
      const right = compression === -1 ? [] : input.slice(compression + 2).split(":");
      if (compression !== -1) {
        if (left.length === 1 && left[0] === "") left.length = 0;
        if (right.length === 1 && right[0] === "") right.length = 0;
      }
      const parts = left.concat(right);
      let hextetCount = 0;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (part === "") return void 0;
        if (part.indexOf(".") !== -1) {
          if (i !== parts.length - 1 || compression !== -1 && right.length === 0 || !isIPv4(part)) return void 0;
          hextetCount += 2;
          continue;
        }
        if (!isHextet(part)) return void 0;
        parts[i] = parseInt(part, 16).toString(16);
        hextetCount++;
      }
      if (compression === -1) {
        if (hextetCount !== 8) return void 0;
        return compressIPv6ZeroRun(parts);
      }
      if (hextetCount >= 8) return void 0;
      const expanded = parts.slice(0, left.length);
      for (let i = hextetCount; i < 8; i++) expanded.push("0");
      for (let i = left.length; i < parts.length; i++) expanded.push(parts[i]);
      return compressIPv6ZeroRun(expanded);
    }
    function normalizeIPv6(host) {
      const bracketed = host[0] === "[" && host[host.length - 1] === "]";
      const hasBracket = host[0] === "[" || host[host.length - 1] === "]";
      if (hasBracket && !bracketed) return { host, isIPV6: false, error: true };
      let input = bracketed ? host.slice(1, -1) : host;
      if (bracketed && isIPvFuture(input)) {
        input = input.toLowerCase();
        return { host: `[${input}]`, escapedHost: input, isIPV6: false, isIPVFuture: true };
      }
      if (findToken(input, ":") < 2) {
        return { host, isIPV6: false, error: bracketed };
      }
      let zoneIdentifier = "";
      const zoneSeparator = input.indexOf("%");
      if (zoneSeparator !== -1) {
        const separatorLength = input.slice(zoneSeparator, zoneSeparator + 3).toLowerCase() === "%25" ? 3 : 1;
        zoneIdentifier = input.slice(zoneSeparator + separatorLength);
        if (!isZoneIdentifier(zoneIdentifier)) return { host, isIPV6: false, error: true };
        input = input.slice(0, zoneSeparator);
      }
      const address = normalizeIPv6Address(input);
      if (address === void 0) return { host, isIPV6: false, error: true };
      return {
        host: address + (zoneIdentifier ? "%" + zoneIdentifier : ""),
        escapedHost: address + (zoneIdentifier ? "%25" + zoneIdentifier : ""),
        isIPV6: true
      };
    }
    function findToken(str, token) {
      let ind = 0;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === token) ind++;
      }
      return ind;
    }
    function removeDotSegments(path29) {
      let input = path29;
      const output = [];
      let nextSlash = -1;
      let len = 0;
      while (len = input.length) {
        if (len === 1) {
          if (input === ".") {
            break;
          } else if (input === "/") {
            output.push("/");
            break;
          } else {
            output.push(input);
            break;
          }
        } else if (len === 2) {
          if (input[0] === ".") {
            if (input[1] === ".") {
              break;
            } else if (input[1] === "/") {
              input = input.slice(2);
              continue;
            }
          } else if (input[0] === "/") {
            if (input[1] === "." || input[1] === "/") {
              output.push("/");
              break;
            }
          }
        } else if (len === 3) {
          if (input === "/..") {
            if (output.length !== 0) {
              output.pop();
            }
            output.push("/");
            break;
          }
        }
        if (input[0] === ".") {
          if (input[1] === ".") {
            if (input[2] === "/") {
              input = input.slice(3);
              continue;
            }
          } else if (input[1] === "/") {
            input = input.slice(2);
            continue;
          }
        } else if (input[0] === "/") {
          if (input[1] === ".") {
            if (input[2] === "/") {
              input = input.slice(2);
              continue;
            } else if (input[2] === ".") {
              if (input[3] === "/") {
                input = input.slice(3);
                if (output.length !== 0) {
                  output.pop();
                }
                continue;
              }
            }
          }
        }
        if ((nextSlash = input.indexOf("/", 1)) === -1) {
          output.push(input);
          break;
        } else {
          output.push(input.slice(0, nextSlash));
          input = input.slice(nextSlash);
        }
      }
      return output.join("");
    }
    function removeDotSegmentsRelative(path29) {
      if (path29 === "" || path29[0] === "/") {
        return removeDotSegments(path29);
      }
      const segments = path29.split("/");
      const last = segments.length - 1;
      const output = [];
      let trailingDirectory = false;
      for (let i = 0; i <= last; i++) {
        const segment = segments[i];
        if (segment === "." || segment === "..") {
          if (segment === "..") {
            if (output.length !== 0 && output[output.length - 1] !== "..") {
              output.pop();
            } else {
              output.push("..");
            }
          }
          trailingDirectory = i === last;
        } else {
          output.push(segment);
        }
      }
      if (trailingDirectory && output[output.length - 1] !== "..") {
        output.push("");
      }
      if (output.length === 0 || output[0] === "" || output[0].includes(":")) {
        output.unshift(".");
      }
      return output.join("/");
    }
    var HOST_DELIMS = { "@": "%40", "/": "%2F", "?": "%3F", "#": "%23", ":": "%3A" };
    var HOST_DELIM_RE = /[@/?#:]/g;
    var HOST_DELIM_NO_COLON_RE = /[@/?#]/g;
    function reescapeHostDelimiters(host, isIP) {
      const re = isIP ? HOST_DELIM_NO_COLON_RE : HOST_DELIM_RE;
      re.lastIndex = 0;
      return host.replace(re, (ch) => HOST_DELIMS[ch]);
    }
    function normalizePercentEncoding(input, decodeUnreserved = false) {
      if (input.indexOf("%") === -1) {
        return input;
      }
      let output = "";
      for (let i = 0; i < input.length; i++) {
        if (input[i] === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            const normalizedHex = hex.toUpperCase();
            const decoded = String.fromCharCode(parseInt(normalizedHex, 16));
            if (decodeUnreserved && isUnreserved(decoded)) {
              output += decoded;
            } else {
              output += "%" + normalizedHex;
            }
            i += 2;
            continue;
          }
        }
        output += input[i];
      }
      return output;
    }
    function normalizePathEncoding(input) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            const normalizedHex = hex.toUpperCase();
            const decoded = String.fromCharCode(parseInt(normalizedHex, 16));
            if (decoded !== "." && isUnreserved(decoded)) {
              output += decoded;
            } else {
              output += "%" + normalizedHex;
            }
            i += 2;
            continue;
          }
        }
        if (isPathCharacter(ch)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += isEscapeSafe(code) ? ch : BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function serializePathEncoding(input, pathNoScheme = false) {
      let output = "";
      let firstSegment = pathNoScheme && input[0] !== "/";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            output += "%" + hex.toUpperCase();
            i += 2;
            continue;
          }
        }
        if (ch === "/") {
          firstSegment = false;
        }
        if (isPathCharacter(ch) && (ch !== ":" || !firstSegment)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function encodeComponent(input, isAllowed) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            output += "%" + hex.toUpperCase();
            i += 2;
            continue;
          }
        }
        if (isAllowed(ch)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function encodeUserinfo(input) {
      return encodeComponent(input, isUserinfoCharacter);
    }
    function encodeQuery(input) {
      return encodeComponent(input, isQueryFragmentCharacter);
    }
    function encodeFragment(input) {
      return encodeComponent(input, isQueryFragmentCharacter);
    }
    function isEscapeSafe(cp) {
      return cp >= 48 && cp <= 57 || cp >= 65 && cp <= 90 || cp >= 97 && cp <= 122 || cp === 42 || cp === 43 || cp === 45 || cp === 46 || cp === 47 || cp === 64 || cp === 95;
    }
    function normalizeQueryFragmentEncoding(input) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            const normalizedHex = hex.toUpperCase();
            const decoded = String.fromCharCode(parseInt(normalizedHex, 16));
            if (isUnreserved(decoded)) {
              output += decoded;
            } else {
              output += "%" + normalizedHex;
            }
            i += 2;
            continue;
          }
        }
        if (isQueryFragmentCharacter(ch)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += isEscapeSafe(code) ? ch : BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function escapePreservingEscapes(input) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        if (input[i] === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            output += "%" + hex.toUpperCase();
            i += 2;
            continue;
          }
        }
        output += escape(input[i]);
      }
      return output;
    }
    function recomposeAuthority(component) {
      const uriTokens = [];
      if (component.userinfo !== void 0) {
        uriTokens.push(encodeUserinfo(component.userinfo));
        uriTokens.push("@");
      }
      if (component.host !== void 0) {
        let host = component.host;
        if (!isIPv4(host)) {
          let ipV6res = normalizeIPv6(host);
          if (ipV6res.isIPV6 !== true && ipV6res.isIPVFuture !== true) {
            host = normalizePercentEncoding(host, true);
            ipV6res = normalizeIPv6(host);
          }
          if (ipV6res.isIPV6 === true || ipV6res.isIPVFuture === true) {
            host = `[${ipV6res.escapedHost}]`;
          } else {
            host = reescapeHostDelimiters(host, false);
          }
        }
        uriTokens.push(host);
      }
      if (typeof component.port === "number" || typeof component.port === "string") {
        const port = String(component.port);
        if (!isPort(port)) {
          throw new TypeError("URI port is malformed.");
        }
        uriTokens.push(":");
        uriTokens.push(port);
      }
      return uriTokens.length ? uriTokens.join("") : void 0;
    }
    module.exports = {
      nonSimpleDomain,
      recomposeAuthority,
      reescapeHostDelimiters,
      normalizePercentEncoding,
      normalizePathEncoding,
      serializePathEncoding,
      normalizeQueryFragmentEncoding,
      encodeUserinfo,
      encodeQuery,
      encodeFragment,
      escapePreservingEscapes,
      removeDotSegments,
      removeDotSegmentsRelative,
      isIPv4,
      isUUID,
      normalizeIPv6,
      stringArrayToHexStripped
    };
  }
});

// node_modules/fast-uri/lib/schemes.js
var require_schemes = __commonJS({
  "node_modules/fast-uri/lib/schemes.js"(exports, module) {
    "use strict";
    var { isUUID } = require_utils();
    var URN_REG = /^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu;
    var supportedSchemeNames = (
      /** @type {const} */
      [
        "http",
        "https",
        "ws",
        "wss",
        "urn",
        "urn:uuid"
      ]
    );
    function isValidSchemeName(name) {
      return supportedSchemeNames.indexOf(
        /** @type {*} */
        name
      ) !== -1;
    }
    function wsIsSecure(wsComponent) {
      if (wsComponent.secure === true) {
        return true;
      } else if (wsComponent.secure === false) {
        return false;
      } else if (wsComponent.scheme) {
        return wsComponent.scheme.length === 3 && (wsComponent.scheme[0] === "w" || wsComponent.scheme[0] === "W") && (wsComponent.scheme[1] === "s" || wsComponent.scheme[1] === "S") && (wsComponent.scheme[2] === "s" || wsComponent.scheme[2] === "S");
      } else {
        return false;
      }
    }
    function httpParse(component) {
      if (!component.host) {
        component.error = component.error || "HTTP URIs must have a host.";
      }
      return component;
    }
    function httpSerialize(component) {
      const secure = String(component.scheme).toLowerCase() === "https";
      if (component.port === (secure ? 443 : 80) || component.port === "") {
        component.port = void 0;
      }
      if (!component.path) {
        component.path = "/";
      }
      return component;
    }
    function wsParse(wsComponent) {
      wsComponent.secure = wsIsSecure(wsComponent);
      wsComponent.resourceName = (wsComponent.path || "/") + (wsComponent.query ? "?" + wsComponent.query : "");
      wsComponent.path = void 0;
      wsComponent.query = void 0;
      return wsComponent;
    }
    function wsSerialize(wsComponent) {
      if (wsComponent.port === (wsIsSecure(wsComponent) ? 443 : 80) || wsComponent.port === "") {
        wsComponent.port = void 0;
      }
      if (typeof wsComponent.secure === "boolean") {
        wsComponent.scheme = wsComponent.secure ? "wss" : "ws";
        wsComponent.secure = void 0;
      }
      if (wsComponent.resourceName) {
        const queryIndex = wsComponent.resourceName.indexOf("?");
        const path29 = queryIndex === -1 ? wsComponent.resourceName : wsComponent.resourceName.slice(0, queryIndex);
        wsComponent.path = path29 && path29 !== "/" ? path29 : void 0;
        wsComponent.query = queryIndex === -1 ? void 0 : wsComponent.resourceName.slice(queryIndex + 1);
        wsComponent.resourceName = void 0;
      }
      wsComponent.fragment = void 0;
      return wsComponent;
    }
    function urnParse(urnComponent, options) {
      if (!urnComponent.path) {
        urnComponent.error = "URN can not be parsed";
        return urnComponent;
      }
      const matches = urnComponent.path.match(URN_REG);
      if (matches && matches[0] === urnComponent.path) {
        const scheme = options.scheme || urnComponent.scheme || "urn";
        urnComponent.nid = matches[1].toLowerCase();
        urnComponent.nss = matches[2];
        const urnScheme = `${scheme}:${options.nid || urnComponent.nid}`;
        const schemeHandler = getSchemeHandler(urnScheme);
        urnComponent.path = void 0;
        if (schemeHandler) {
          urnComponent = schemeHandler.parse(urnComponent, options);
        }
      } else {
        urnComponent.error = urnComponent.error || "URN can not be parsed.";
      }
      return urnComponent;
    }
    function urnSerialize(urnComponent, options) {
      if (urnComponent.nid === void 0) {
        throw new Error("URN without nid cannot be serialized");
      }
      const scheme = options.scheme || urnComponent.scheme || "urn";
      const nid = urnComponent.nid.toLowerCase();
      const urnScheme = `${scheme}:${options.nid || nid}`;
      const schemeHandler = getSchemeHandler(urnScheme);
      if (schemeHandler) {
        urnComponent = schemeHandler.serialize(urnComponent, options);
      }
      const uriComponent = urnComponent;
      const nss = urnComponent.nss;
      uriComponent.path = `${nid || options.nid}:${nss}`;
      options.skipEscape = true;
      return uriComponent;
    }
    function urnuuidParse(urnComponent, options) {
      const uuidComponent = urnComponent;
      uuidComponent.uuid = uuidComponent.nss;
      uuidComponent.nss = void 0;
      if (!options.tolerant && (!uuidComponent.uuid || !isUUID(uuidComponent.uuid))) {
        uuidComponent.error = uuidComponent.error || "UUID is not valid.";
      }
      return uuidComponent;
    }
    function urnuuidSerialize(uuidComponent) {
      const urnComponent = uuidComponent;
      urnComponent.nss = (uuidComponent.uuid || "").toLowerCase();
      return urnComponent;
    }
    var http2 = (
      /** @type {SchemeHandler} */
      {
        scheme: "http",
        domainHost: true,
        parse: httpParse,
        serialize: httpSerialize
      }
    );
    var https = (
      /** @type {SchemeHandler} */
      {
        scheme: "https",
        domainHost: http2.domainHost,
        parse: httpParse,
        serialize: httpSerialize
      }
    );
    var ws = (
      /** @type {SchemeHandler} */
      {
        scheme: "ws",
        domainHost: true,
        parse: wsParse,
        serialize: wsSerialize
      }
    );
    var wss = (
      /** @type {SchemeHandler} */
      {
        scheme: "wss",
        domainHost: ws.domainHost,
        parse: ws.parse,
        serialize: ws.serialize
      }
    );
    var urn = (
      /** @type {SchemeHandler} */
      {
        scheme: "urn",
        parse: urnParse,
        serialize: urnSerialize,
        skipNormalize: true
      }
    );
    var urnuuid = (
      /** @type {SchemeHandler} */
      {
        scheme: "urn:uuid",
        parse: urnuuidParse,
        serialize: urnuuidSerialize,
        skipNormalize: true
      }
    );
    var SCHEMES = (
      /** @type {Record<SchemeName, SchemeHandler>} */
      {
        http: http2,
        https,
        ws,
        wss,
        urn,
        "urn:uuid": urnuuid
      }
    );
    Object.setPrototypeOf(SCHEMES, null);
    function getSchemeHandler(scheme) {
      return scheme && (SCHEMES[
        /** @type {SchemeName} */
        scheme
      ] || SCHEMES[
        /** @type {SchemeName} */
        scheme.toLowerCase()
      ]) || void 0;
    }
    module.exports = {
      wsIsSecure,
      SCHEMES,
      isValidSchemeName,
      getSchemeHandler
    };
  }
});

// node_modules/fast-uri/index.js
var require_fast_uri = __commonJS({
  "node_modules/fast-uri/index.js"(exports, module) {
    "use strict";
    var { normalizeIPv6, removeDotSegments, removeDotSegmentsRelative, recomposeAuthority, normalizePercentEncoding, normalizePathEncoding, serializePathEncoding, normalizeQueryFragmentEncoding, encodeQuery, encodeFragment, reescapeHostDelimiters, isIPv4, nonSimpleDomain } = require_utils();
    var { SCHEMES, getSchemeHandler } = require_schemes();
    var VALID_SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*$/u;
    var MALFORMED_SCHEME_ERROR = "URI scheme is malformed.";
    var MALFORMED_HOST_ERROR = "URI host is malformed.";
    var FORBIDDEN_DOMAIN_HOST_CHARACTER = /[\0-\x20"#/:<>?@[\\\]^`{|}\x7F]/u;
    function validateScheme(scheme) {
      const stringScheme = String(scheme);
      if (!VALID_SCHEME.test(stringScheme)) {
        throw new TypeError(MALFORMED_SCHEME_ERROR);
      }
      return stringScheme;
    }
    function normalize(uri, options) {
      if (typeof uri === "string") {
        uri = /** @type {T} */
        normalizeString(uri, options);
      } else if (typeof uri === "object") {
        uri = /** @type {T} */
        parse2(serialize(uri, options), options);
      }
      return uri;
    }
    function resolve(baseURI, relativeURI, options) {
      const schemelessOptions = options ? Object.assign({ scheme: "null" }, options) : { scheme: "null" };
      const {
        parsed: baseParsed,
        malformedAuthorityOrPort: baseMalformed,
        malformedPercentEncoding: baseMalformedPercentEncoding,
        malformedSchemeSpecific: baseMalformedSchemeSpecific,
        malformedHost: baseMalformedHost,
        malformedScheme: baseMalformedScheme
      } = parseWithStatus(baseURI, schemelessOptions);
      const {
        parsed: relativeParsed,
        malformedAuthorityOrPort: relativeMalformed,
        malformedPercentEncoding: relativeMalformedPercentEncoding,
        malformedSchemeSpecific: relativeMalformedSchemeSpecific,
        malformedHost: relativeMalformedHost,
        malformedScheme: relativeMalformedScheme
      } = parseWithStatus(relativeURI, schemelessOptions);
      if (baseMalformed || relativeMalformed || baseMalformedPercentEncoding || relativeMalformedPercentEncoding || baseMalformedSchemeSpecific || relativeMalformedSchemeSpecific || baseMalformedHost || relativeMalformedHost || baseMalformedScheme || relativeMalformedScheme) {
        throw new Error(baseParsed.error || relativeParsed.error || "URI is malformed.");
      }
      const resolved = resolveComponent(baseParsed, relativeParsed, schemelessOptions, true);
      const resolvedSchemeHandler = getSchemeHandler(options && options.scheme || resolved.scheme);
      const resolvedHost = resolved.host;
      const resolvedHostIsIP = resolvedHost !== void 0 && resolvedHost !== "" && (isIPv4(resolvedHost) || normalizeIPv6(resolvedHost).isIPV6);
      if (hasForbiddenDomainHost(resolved, options || {}, resolvedSchemeHandler, resolvedHostIsIP)) {
        throw new Error(MALFORMED_HOST_ERROR);
      }
      canonicalizeHost(resolved, options || {}, resolvedSchemeHandler, resolvedHostIsIP);
      const encodedASCIIHost = resolvedHost && resolvedHost.indexOf("%") !== -1 && !new RegExp("\\P{ASCII}", "u").test(resolvedHost);
      if (resolved.error && !encodedASCIIHost) {
        throw new Error(resolved.error);
      }
      schemelessOptions.skipEscape = true;
      return serialize(resolved, schemelessOptions);
    }
    function resolveComponent(base, relative, options, skipNormalization) {
      const target = {};
      if (!skipNormalization) {
        base = parse2(serialize(base, options), options);
        relative = parse2(serialize(relative, options), options);
      }
      options = options || {};
      if (!options.tolerant && relative.scheme) {
        target.scheme = relative.scheme;
        target.userinfo = relative.userinfo;
        target.host = relative.host;
        target.port = relative.port;
        target.path = removeDotSegments(relative.path || "");
        target.query = relative.query;
      } else {
        if (relative.userinfo !== void 0 || relative.host !== void 0 || relative.port !== void 0) {
          target.userinfo = relative.userinfo;
          target.host = relative.host;
          target.port = relative.port;
          target.path = removeDotSegments(relative.path || "");
          target.query = relative.query;
        } else {
          if (!relative.path) {
            target.path = base.path;
            if (relative.query !== void 0) {
              target.query = relative.query;
            } else {
              target.query = base.query;
            }
          } else {
            if (relative.path[0] === "/") {
              target.path = removeDotSegments(relative.path);
            } else {
              const baseHasAuthority = base.userinfo !== void 0 || base.host !== void 0 || base.port !== void 0;
              if (baseHasAuthority && !base.path) {
                target.path = "/" + relative.path;
              } else if (!base.path) {
                target.path = relative.path;
              } else {
                target.path = base.path.slice(0, base.path.lastIndexOf("/") + 1) + relative.path;
              }
              target.path = base.scheme === void 0 && !baseHasAuthority && target.path[0] !== "/" ? removeDotSegmentsRelative(target.path) : removeDotSegments(target.path);
            }
            target.query = relative.query;
          }
          target.userinfo = base.userinfo;
          target.host = base.host;
          target.port = base.port;
        }
        target.scheme = base.scheme;
      }
      target.fragment = relative.fragment;
      return target;
    }
    function equal(uriA, uriB, options) {
      const normalizedA = normalizeComparableURI(uriA, options);
      const normalizedB = normalizeComparableURI(uriB, options);
      return normalizedA !== void 0 && normalizedB !== void 0 && normalizedA === normalizedB;
    }
    function serialize(cmpts, opts) {
      const component = {
        host: cmpts.host,
        scheme: cmpts.scheme,
        userinfo: cmpts.userinfo,
        port: cmpts.port,
        path: cmpts.path,
        query: cmpts.query,
        nid: cmpts.nid,
        nss: cmpts.nss,
        uuid: cmpts.uuid,
        fragment: cmpts.fragment,
        reference: cmpts.reference,
        resourceName: cmpts.resourceName,
        secure: cmpts.secure,
        error: ""
      };
      const options = Object.assign({}, opts);
      const uriTokens = [];
      if (component.scheme) {
        component.scheme = validateScheme(component.scheme);
      }
      const schemeHandler = getSchemeHandler(options.scheme || component.scheme);
      if (schemeHandler && schemeHandler.serialize) schemeHandler.serialize(component, options);
      const hasAuthority = component.userinfo !== void 0 || component.host !== void 0 || component.port !== void 0;
      const schemelessReference = (component.scheme === void 0 || options.reference === "suffix") && !hasAuthority;
      const pathNoScheme = !options.skipEscape && schemelessReference;
      if (component.path !== void 0) {
        if (!options.skipEscape) {
          component.path = serializePathEncoding(component.path, pathNoScheme);
        } else {
          component.path = normalizePercentEncoding(component.path);
        }
      }
      if (options.reference !== "suffix" && component.scheme) {
        component.scheme = validateScheme(component.scheme);
        uriTokens.push(component.scheme, ":");
      }
      const authority = recomposeAuthority(component);
      if (authority !== void 0) {
        if (options.reference !== "suffix") {
          uriTokens.push("//");
        }
        uriTokens.push(authority);
        if (component.path && component.path[0] !== "/") {
          uriTokens.push("/");
        }
      }
      if (component.path !== void 0) {
        let s = component.path;
        if (!options.absolutePath && (!schemeHandler || !schemeHandler.absolutePath)) {
          s = schemelessReference && s[0] !== "/" ? removeDotSegmentsRelative(s) : removeDotSegments(s);
        }
        if (schemelessReference) {
          s = serializePathEncoding(s, true);
        }
        if (authority === void 0 && s[0] === "/" && s[1] === "/") {
          s = "/%2F" + s.slice(2);
        }
        uriTokens.push(s);
      }
      if (component.query !== void 0) {
        uriTokens.push("?", encodeQuery(component.query));
      }
      if (component.fragment !== void 0) {
        uriTokens.push("#", encodeFragment(component.fragment));
      }
      return uriTokens.join("");
    }
    var URI_PARSE = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;
    var AUTHORITY_PREFIX = /^(?:[^#/:?]+:)?\/\/([^/?#]*)/;
    var AUTHORITY_INTRODUCER_REGION = /^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;
    function getParseError(parsed, matches) {
      if (matches[2] !== void 0 && parsed.path && parsed.path[0] !== "/") {
        return 'URI path must start with "/" when authority is present.';
      }
      if (typeof parsed.port === "number" && (parsed.port < 0 || parsed.port > 65535)) {
        return "URI port is malformed.";
      }
      return void 0;
    }
    function hasMalformedPercentEncoding(component) {
      if (component === void 0) return false;
      let percent = component.indexOf("%");
      while (percent !== -1) {
        if (percent + 2 >= component.length || !/^[\da-f]{2}$/iu.test(component.slice(percent + 1, percent + 3))) {
          return true;
        }
        percent = component.indexOf("%", percent + 3);
      }
      return false;
    }
    function isIPLiteral(host) {
      return host[0] === "[" && host[host.length - 1] === "]";
    }
    function hasMalformedComponentPercentEncoding(matches) {
      const host = matches[4];
      return hasMalformedPercentEncoding(matches[3]) || host !== void 0 && !isIPLiteral(host) && hasMalformedPercentEncoding(host) || hasMalformedPercentEncoding(matches[6]) || hasMalformedPercentEncoding(matches[7]) || hasMalformedPercentEncoding(matches[8]);
    }
    function canonicalizeHost(parsed, options, schemeHandler, isIP) {
      if (hasForbiddenDomainHost(parsed, options, schemeHandler, isIP)) {
        parsed.error = parsed.error || MALFORMED_HOST_ERROR;
        return true;
      }
      if (!options.unicodeSupport && (!schemeHandler || !schemeHandler.unicodeSupport) && parsed.host && !isIPLiteral(parsed.host) && (options.domainHost || schemeHandler && schemeHandler.domainHost) && isIP === false && nonSimpleDomain(parsed.host)) {
        let url;
        try {
          url = new URL("http://" + parsed.host);
        } catch (e) {
          parsed.error = parsed.error || "Host's domain name can not be converted to ASCII: " + e;
          return true;
        }
        if (!isHostOnlyURL(url)) {
          parsed.error = parsed.error || MALFORMED_HOST_ERROR;
          return true;
        }
        parsed.host = url.hostname;
      }
      return false;
    }
    function hasForbiddenDomainHost(parsed, options, schemeHandler, isIP) {
      return Boolean(
        parsed.host && isIP === false && !isIPLiteral(parsed.host) && (options.domainHost || schemeHandler && schemeHandler.domainHost) && FORBIDDEN_DOMAIN_HOST_CHARACTER.test(parsed.host)
      );
    }
    function isHostOnlyURL(url) {
      return url.username === "" && url.password === "" && url.port === "" && url.pathname === "/" && url.search === "" && url.hash === "" && url.hostname !== "";
    }
    function parseWithStatus(uri, opts) {
      const options = Object.assign({}, opts);
      const parsed = {
        scheme: void 0,
        userinfo: void 0,
        host: "",
        port: void 0,
        path: "",
        query: void 0,
        fragment: void 0
      };
      let malformedAuthorityOrPort = false;
      let malformedPercentEncoding = false;
      let malformedSchemeSpecific = false;
      let malformedHost = false;
      let malformedIPLiteral = false;
      let malformedScheme = false;
      let isIP = false;
      if (options.reference === "suffix") {
        if (options.scheme) {
          uri = options.scheme + ":" + uri;
        } else {
          uri = "//" + uri;
        }
      }
      const authorityMatch = uri.match(AUTHORITY_PREFIX);
      if (authorityMatch !== null && authorityMatch[1].indexOf("\\") !== -1) {
        parsed.error = "URI authority must not contain a literal backslash.";
        malformedAuthorityOrPort = true;
      }
      const introducerMatch = uri.match(AUTHORITY_INTRODUCER_REGION);
      if (introducerMatch !== null) {
        const region = introducerMatch[1];
        const normalizedRegion = region.replace(/[\t\n\r]/g, "");
        if (normalizedRegion.length >= 2) {
          if (normalizedRegion.slice(0, 2) !== "//") {
            parsed.error = parsed.error || "URI authority must not contain a literal backslash.";
            malformedAuthorityOrPort = true;
          } else if (region.length !== normalizedRegion.length) {
            parsed.error = parsed.error || "URI authority introducer must not contain whitespace.";
            malformedAuthorityOrPort = true;
          }
        }
      }
      const matches = uri.match(URI_PARSE);
      if (matches) {
        parsed.scheme = matches[1];
        parsed.userinfo = matches[3];
        parsed.host = matches[4];
        parsed.port = parseInt(matches[5], 10);
        parsed.path = matches[6] || "";
        parsed.query = matches[7];
        parsed.fragment = matches[8];
        if (parsed.scheme !== void 0) {
          if (VALID_SCHEME.test(parsed.scheme)) {
            parsed.scheme = parsed.scheme.toLowerCase();
          } else {
            parsed.error = parsed.error || MALFORMED_SCHEME_ERROR;
            malformedScheme = true;
          }
        }
        malformedPercentEncoding = hasMalformedComponentPercentEncoding(matches);
        if (malformedPercentEncoding) {
          parsed.error = parsed.error || "URI contains malformed percent-encoding.";
        }
        if (isNaN(parsed.port)) {
          parsed.port = matches[5];
        }
        const parseError = getParseError(parsed, matches);
        if (parseError !== void 0) {
          parsed.error = parsed.error || parseError;
          malformedAuthorityOrPort = true;
        }
        if (parsed.host) {
          const ipv4result = isIPv4(parsed.host);
          if (ipv4result === false) {
            const bracketedIPLiteral = isIPLiteral(parsed.host);
            const hasIPLiteralBracket = parsed.host.indexOf("[") !== -1 || parsed.host.indexOf("]") !== -1;
            const ipv6result = normalizeIPv6(parsed.host);
            isIP = ipv6result.isIPV6 || ipv6result.isIPVFuture === true;
            malformedIPLiteral = hasIPLiteralBracket && (!bracketedIPLiteral || ipv6result.error === true);
            parsed.host = isIP ? ipv6result.host : ipv6result.host.toLowerCase();
            if (malformedIPLiteral) {
              parsed.error = parsed.error || MALFORMED_HOST_ERROR;
              malformedAuthorityOrPort = true;
            }
          } else {
            isIP = true;
          }
        }
        if (parsed.scheme === void 0 && parsed.userinfo === void 0 && parsed.host === void 0 && parsed.port === void 0 && parsed.query === void 0 && !parsed.path) {
          parsed.reference = "same-document";
        } else if (parsed.scheme === void 0) {
          parsed.reference = "relative";
        } else if (parsed.fragment === void 0) {
          parsed.reference = "absolute";
        } else {
          parsed.reference = "uri";
        }
        if (options.reference && options.reference !== "suffix" && options.reference !== parsed.reference) {
          parsed.error = parsed.error || "URI is not a " + options.reference + " reference.";
        }
        const schemeHandler = getSchemeHandler(options.scheme || parsed.scheme);
        if (!malformedIPLiteral) {
          malformedHost = canonicalizeHost(parsed, options, schemeHandler, isIP);
        }
        if (uri.indexOf("%") !== -1 && parsed.host !== void 0 && !malformedIPLiteral) {
          let host = isIP ? parsed.host : normalizePercentEncoding(parsed.host, true);
          if (!isIP) {
            host = normalizePercentEncoding(host.toLowerCase());
          }
          parsed.host = isIP || options.scheme !== "null" ? reescapeHostDelimiters(host, isIP) : host;
        }
        if (!schemeHandler || schemeHandler && !schemeHandler.skipNormalize) {
          if (parsed.path) {
            parsed.path = normalizePathEncoding(parsed.path);
          }
          if (parsed.query) {
            parsed.query = normalizeQueryFragmentEncoding(parsed.query);
          }
          if (parsed.fragment) {
            parsed.fragment = normalizeQueryFragmentEncoding(parsed.fragment);
          }
        }
        if (schemeHandler && schemeHandler.parse) {
          schemeHandler.parse(parsed, options);
          if (schemeHandler === SCHEMES.urn && parsed.nid === void 0) {
            malformedSchemeSpecific = true;
          }
        }
      } else {
        parsed.error = parsed.error || "URI can not be parsed.";
      }
      return { parsed, malformedAuthorityOrPort, malformedPercentEncoding, malformedSchemeSpecific, malformedHost, malformedScheme };
    }
    function parse2(uri, opts) {
      return parseWithStatus(uri, opts).parsed;
    }
    function normalizeString(uri, opts) {
      return normalizeStringWithStatus(uri, opts).normalized;
    }
    function normalizeStringWithStatus(uri, opts) {
      const { parsed, malformedAuthorityOrPort, malformedPercentEncoding, malformedSchemeSpecific, malformedHost, malformedScheme } = parseWithStatus(uri, opts);
      return {
        normalized: malformedAuthorityOrPort || malformedPercentEncoding || malformedSchemeSpecific || malformedHost || malformedScheme ? uri : serialize(parsed, opts),
        malformedAuthorityOrPort,
        malformedPercentEncoding,
        malformedSchemeSpecific,
        malformedHost,
        malformedScheme
      };
    }
    function normalizeComparableURI(uri, opts) {
      if (typeof uri !== "string" && typeof uri !== "object") {
        return void 0;
      }
      let value;
      try {
        value = typeof uri === "string" ? uri : serialize(uri, opts);
      } catch {
        return void 0;
      }
      const { normalized, malformedAuthorityOrPort, malformedPercentEncoding, malformedSchemeSpecific, malformedHost, malformedScheme } = normalizeStringWithStatus(value, opts);
      return malformedAuthorityOrPort || malformedPercentEncoding || malformedSchemeSpecific || malformedHost || malformedScheme ? void 0 : normalized;
    }
    var fastUri = {
      SCHEMES,
      normalize,
      resolve,
      resolveComponent,
      equal,
      serialize,
      parse: parse2
    };
    module.exports = fastUri;
    module.exports.default = fastUri;
    module.exports.fastUri = fastUri;
  }
});

// node_modules/ajv/dist/runtime/uri.js
var require_uri = __commonJS({
  "node_modules/ajv/dist/runtime/uri.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var uri = require_fast_uri();
    uri.code = 'require("ajv/dist/runtime/uri").default';
    exports.default = uri;
  }
});

// node_modules/ajv/dist/core.js
var require_core = __commonJS({
  "node_modules/ajv/dist/core.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CodeGen = exports.Name = exports.nil = exports.stringify = exports.str = exports._ = exports.KeywordCxt = void 0;
    var validate_1 = require_validate();
    Object.defineProperty(exports, "KeywordCxt", { enumerable: true, get: function() {
      return validate_1.KeywordCxt;
    } });
    var codegen_1 = require_codegen();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return codegen_1._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return codegen_1.str;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return codegen_1.stringify;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return codegen_1.nil;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return codegen_1.Name;
    } });
    Object.defineProperty(exports, "CodeGen", { enumerable: true, get: function() {
      return codegen_1.CodeGen;
    } });
    var validation_error_1 = require_validation_error();
    var ref_error_1 = require_ref_error();
    var rules_1 = require_rules();
    var compile_1 = require_compile();
    var codegen_2 = require_codegen();
    var resolve_1 = require_resolve();
    var dataType_1 = require_dataType();
    var util_1 = require_util();
    var $dataRefSchema = require_data();
    var uri_1 = require_uri();
    var defaultRegExp = (str, flags) => new RegExp(str, flags);
    defaultRegExp.code = "new RegExp";
    var META_IGNORE_OPTIONS = ["removeAdditional", "useDefaults", "coerceTypes"];
    var EXT_SCOPE_NAMES = /* @__PURE__ */ new Set([
      "validate",
      "serialize",
      "parse",
      "wrapper",
      "root",
      "schema",
      "keyword",
      "pattern",
      "formats",
      "validate$data",
      "func",
      "obj",
      "Error"
    ]);
    var removedOptions = {
      errorDataPath: "",
      format: "`validateFormats: false` can be used instead.",
      nullable: '"nullable" keyword is supported by default.',
      jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
      extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
      missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
      processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
      sourceCode: "Use option `code: {source: true}`",
      strictDefaults: "It is default now, see option `strict`.",
      strictKeywords: "It is default now, see option `strict`.",
      uniqueItems: '"uniqueItems" keyword is always validated.',
      unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
      cache: "Map is used as cache, schema object as key.",
      serialize: "Map is used as cache, schema object as key.",
      ajvErrors: "It is default now."
    };
    var deprecatedOptions = {
      ignoreKeywordsWithRef: "",
      jsPropertySyntax: "",
      unicode: '"minLength"/"maxLength" account for unicode characters by default.'
    };
    var MAX_EXPRESSION = 200;
    function requiredOptions(o) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0;
      const s = o.strict;
      const _optz = (_a = o.code) === null || _a === void 0 ? void 0 : _a.optimize;
      const optimize = _optz === true || _optz === void 0 ? 1 : _optz || 0;
      const regExp = (_c = (_b = o.code) === null || _b === void 0 ? void 0 : _b.regExp) !== null && _c !== void 0 ? _c : defaultRegExp;
      const uriResolver = (_d = o.uriResolver) !== null && _d !== void 0 ? _d : uri_1.default;
      return {
        strictSchema: (_f = (_e = o.strictSchema) !== null && _e !== void 0 ? _e : s) !== null && _f !== void 0 ? _f : true,
        strictNumbers: (_h = (_g = o.strictNumbers) !== null && _g !== void 0 ? _g : s) !== null && _h !== void 0 ? _h : true,
        strictTypes: (_k = (_j = o.strictTypes) !== null && _j !== void 0 ? _j : s) !== null && _k !== void 0 ? _k : "log",
        strictTuples: (_m = (_l = o.strictTuples) !== null && _l !== void 0 ? _l : s) !== null && _m !== void 0 ? _m : "log",
        strictRequired: (_p = (_o = o.strictRequired) !== null && _o !== void 0 ? _o : s) !== null && _p !== void 0 ? _p : false,
        code: o.code ? { ...o.code, optimize, regExp } : { optimize, regExp },
        loopRequired: (_q = o.loopRequired) !== null && _q !== void 0 ? _q : MAX_EXPRESSION,
        loopEnum: (_r = o.loopEnum) !== null && _r !== void 0 ? _r : MAX_EXPRESSION,
        meta: (_s = o.meta) !== null && _s !== void 0 ? _s : true,
        messages: (_t = o.messages) !== null && _t !== void 0 ? _t : true,
        inlineRefs: (_u = o.inlineRefs) !== null && _u !== void 0 ? _u : true,
        schemaId: (_v = o.schemaId) !== null && _v !== void 0 ? _v : "$id",
        addUsedSchema: (_w = o.addUsedSchema) !== null && _w !== void 0 ? _w : true,
        validateSchema: (_x = o.validateSchema) !== null && _x !== void 0 ? _x : true,
        validateFormats: (_y = o.validateFormats) !== null && _y !== void 0 ? _y : true,
        unicodeRegExp: (_z = o.unicodeRegExp) !== null && _z !== void 0 ? _z : true,
        int32range: (_0 = o.int32range) !== null && _0 !== void 0 ? _0 : true,
        uriResolver
      };
    }
    var Ajv = class {
      constructor(opts = {}) {
        this.schemas = {};
        this.refs = {};
        this.formats = /* @__PURE__ */ Object.create(null);
        this._compilations = /* @__PURE__ */ new Set();
        this._loading = {};
        this._cache = /* @__PURE__ */ new Map();
        opts = this.opts = { ...opts, ...requiredOptions(opts) };
        const { es5, lines } = this.opts.code;
        this.scope = new codegen_2.ValueScope({ scope: {}, prefixes: EXT_SCOPE_NAMES, es5, lines });
        this.logger = getLogger(opts.logger);
        const formatOpt = opts.validateFormats;
        opts.validateFormats = false;
        this.RULES = (0, rules_1.getRules)();
        checkOptions.call(this, removedOptions, opts, "NOT SUPPORTED");
        checkOptions.call(this, deprecatedOptions, opts, "DEPRECATED", "warn");
        this._metaOpts = getMetaSchemaOptions.call(this);
        if (opts.formats)
          addInitialFormats.call(this);
        this._addVocabularies();
        this._addDefaultMetaSchema();
        if (opts.keywords)
          addInitialKeywords.call(this, opts.keywords);
        if (typeof opts.meta == "object")
          this.addMetaSchema(opts.meta);
        addInitialSchemas.call(this);
        opts.validateFormats = formatOpt;
      }
      _addVocabularies() {
        this.addKeyword("$async");
      }
      _addDefaultMetaSchema() {
        const { $data, meta, schemaId } = this.opts;
        let _dataRefSchema = $dataRefSchema;
        if (schemaId === "id") {
          _dataRefSchema = { ...$dataRefSchema };
          _dataRefSchema.id = _dataRefSchema.$id;
          delete _dataRefSchema.$id;
        }
        if (meta && $data)
          this.addMetaSchema(_dataRefSchema, _dataRefSchema[schemaId], false);
      }
      defaultMeta() {
        const { meta, schemaId } = this.opts;
        return this.opts.defaultMeta = typeof meta == "object" ? meta[schemaId] || meta : void 0;
      }
      validate(schemaKeyRef, data) {
        let v;
        if (typeof schemaKeyRef == "string") {
          v = this.getSchema(schemaKeyRef);
          if (!v)
            throw new Error(`no schema with key or ref "${schemaKeyRef}"`);
        } else {
          v = this.compile(schemaKeyRef);
        }
        const valid = v(data);
        if (!("$async" in v))
          this.errors = v.errors;
        return valid;
      }
      compile(schema, _meta) {
        const sch = this._addSchema(schema, _meta);
        return sch.validate || this._compileSchemaEnv(sch);
      }
      compileAsync(schema, meta) {
        if (typeof this.opts.loadSchema != "function") {
          throw new Error("options.loadSchema should be a function");
        }
        const { loadSchema } = this.opts;
        return runCompileAsync.call(this, schema, meta);
        async function runCompileAsync(_schema, _meta) {
          await loadMetaSchema.call(this, _schema.$schema);
          const sch = this._addSchema(_schema, _meta);
          return sch.validate || _compileAsync.call(this, sch);
        }
        async function loadMetaSchema($ref) {
          if ($ref && !this.getSchema($ref)) {
            await runCompileAsync.call(this, { $ref }, true);
          }
        }
        async function _compileAsync(sch) {
          try {
            return this._compileSchemaEnv(sch);
          } catch (e) {
            if (!(e instanceof ref_error_1.default))
              throw e;
            checkLoaded.call(this, e);
            await loadMissingSchema.call(this, e.missingSchema);
            return _compileAsync.call(this, sch);
          }
        }
        function checkLoaded({ missingSchema: ref, missingRef }) {
          if (this.refs[ref]) {
            throw new Error(`AnySchema ${ref} is loaded but ${missingRef} cannot be resolved`);
          }
        }
        async function loadMissingSchema(ref) {
          const _schema = await _loadSchema.call(this, ref);
          if (!this.refs[ref])
            await loadMetaSchema.call(this, _schema.$schema);
          if (!this.refs[ref])
            this.addSchema(_schema, ref, meta);
        }
        async function _loadSchema(ref) {
          const p = this._loading[ref];
          if (p)
            return p;
          try {
            return await (this._loading[ref] = loadSchema(ref));
          } finally {
            delete this._loading[ref];
          }
        }
      }
      // Adds schema to the instance
      addSchema(schema, key, _meta, _validateSchema = this.opts.validateSchema) {
        if (Array.isArray(schema)) {
          for (const sch of schema)
            this.addSchema(sch, void 0, _meta, _validateSchema);
          return this;
        }
        let id;
        if (typeof schema === "object") {
          const { schemaId } = this.opts;
          id = schema[schemaId];
          if (id !== void 0 && typeof id != "string") {
            throw new Error(`schema ${schemaId} must be string`);
          }
        }
        key = (0, resolve_1.normalizeId)(key || id);
        this._checkUnique(key);
        this.schemas[key] = this._addSchema(schema, _meta, key, _validateSchema, true);
        return this;
      }
      // Add schema that will be used to validate other schemas
      // options in META_IGNORE_OPTIONS are alway set to false
      addMetaSchema(schema, key, _validateSchema = this.opts.validateSchema) {
        this.addSchema(schema, key, true, _validateSchema);
        return this;
      }
      //  Validate schema against its meta-schema
      validateSchema(schema, throwOrLogError) {
        if (typeof schema == "boolean")
          return true;
        let $schema;
        $schema = schema.$schema;
        if ($schema !== void 0 && typeof $schema != "string") {
          throw new Error("$schema must be a string");
        }
        $schema = $schema || this.opts.defaultMeta || this.defaultMeta();
        if (!$schema) {
          this.logger.warn("meta-schema not available");
          this.errors = null;
          return true;
        }
        const valid = this.validate($schema, schema);
        if (!valid && throwOrLogError) {
          const message = "schema is invalid: " + this.errorsText();
          if (this.opts.validateSchema === "log")
            this.logger.error(message);
          else
            throw new Error(message);
        }
        return valid;
      }
      // Get compiled schema by `key` or `ref`.
      // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
      getSchema(keyRef) {
        let sch;
        while (typeof (sch = getSchEnv.call(this, keyRef)) == "string")
          keyRef = sch;
        if (sch === void 0) {
          const { schemaId } = this.opts;
          const root = new compile_1.SchemaEnv({ schema: {}, schemaId });
          sch = compile_1.resolveSchema.call(this, root, keyRef);
          if (!sch)
            return;
          this.refs[keyRef] = sch;
        }
        return sch.validate || this._compileSchemaEnv(sch);
      }
      // Remove cached schema(s).
      // If no parameter is passed all schemas but meta-schemas are removed.
      // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
      // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
      removeSchema(schemaKeyRef) {
        if (schemaKeyRef instanceof RegExp) {
          this._removeAllSchemas(this.schemas, schemaKeyRef);
          this._removeAllSchemas(this.refs, schemaKeyRef);
          return this;
        }
        switch (typeof schemaKeyRef) {
          case "undefined":
            this._removeAllSchemas(this.schemas);
            this._removeAllSchemas(this.refs);
            this._cache.clear();
            return this;
          case "string": {
            const sch = getSchEnv.call(this, schemaKeyRef);
            if (typeof sch == "object")
              this._cache.delete(sch.schema);
            delete this.schemas[schemaKeyRef];
            delete this.refs[schemaKeyRef];
            return this;
          }
          case "object": {
            const cacheKey2 = schemaKeyRef;
            this._cache.delete(cacheKey2);
            let id = schemaKeyRef[this.opts.schemaId];
            if (id) {
              id = (0, resolve_1.normalizeId)(id);
              delete this.schemas[id];
              delete this.refs[id];
            }
            return this;
          }
          default:
            throw new Error("ajv.removeSchema: invalid parameter");
        }
      }
      // add "vocabulary" - a collection of keywords
      addVocabulary(definitions) {
        for (const def of definitions)
          this.addKeyword(def);
        return this;
      }
      addKeyword(kwdOrDef, def) {
        let keyword;
        if (typeof kwdOrDef == "string") {
          keyword = kwdOrDef;
          if (typeof def == "object") {
            this.logger.warn("these parameters are deprecated, see docs for addKeyword");
            def.keyword = keyword;
          }
        } else if (typeof kwdOrDef == "object" && def === void 0) {
          def = kwdOrDef;
          keyword = def.keyword;
          if (Array.isArray(keyword) && !keyword.length) {
            throw new Error("addKeywords: keyword must be string or non-empty array");
          }
        } else {
          throw new Error("invalid addKeywords parameters");
        }
        checkKeyword.call(this, keyword, def);
        if (!def) {
          (0, util_1.eachItem)(keyword, (kwd) => addRule.call(this, kwd));
          return this;
        }
        keywordMetaschema.call(this, def);
        const definition = {
          ...def,
          type: (0, dataType_1.getJSONTypes)(def.type),
          schemaType: (0, dataType_1.getJSONTypes)(def.schemaType)
        };
        (0, util_1.eachItem)(keyword, definition.type.length === 0 ? (k) => addRule.call(this, k, definition) : (k) => definition.type.forEach((t) => addRule.call(this, k, definition, t)));
        return this;
      }
      getKeyword(keyword) {
        const rule = this.RULES.all[keyword];
        return typeof rule == "object" ? rule.definition : !!rule;
      }
      // Remove keyword
      removeKeyword(keyword) {
        const { RULES } = this;
        delete RULES.keywords[keyword];
        delete RULES.all[keyword];
        for (const group of RULES.rules) {
          const i = group.rules.findIndex((rule) => rule.keyword === keyword);
          if (i >= 0)
            group.rules.splice(i, 1);
        }
        return this;
      }
      // Add format
      addFormat(name, format) {
        if (typeof format == "string")
          format = new RegExp(format);
        this.formats[name] = format;
        return this;
      }
      errorsText(errors = this.errors, { separator = ", ", dataVar = "data" } = {}) {
        if (!errors || errors.length === 0)
          return "No errors";
        return errors.map((e) => `${dataVar}${e.instancePath} ${e.message}`).reduce((text, msg) => text + separator + msg);
      }
      $dataMetaSchema(metaSchema, keywordsJsonPointers) {
        const rules = this.RULES.all;
        metaSchema = JSON.parse(JSON.stringify(metaSchema));
        for (const jsonPointer of keywordsJsonPointers) {
          const segments = jsonPointer.split("/").slice(1);
          let keywords = metaSchema;
          for (const seg of segments)
            keywords = keywords[seg];
          for (const key in rules) {
            const rule = rules[key];
            if (typeof rule != "object")
              continue;
            const { $data } = rule.definition;
            const schema = keywords[key];
            if ($data && schema)
              keywords[key] = schemaOrData(schema);
          }
        }
        return metaSchema;
      }
      _removeAllSchemas(schemas, regex) {
        for (const keyRef in schemas) {
          const sch = schemas[keyRef];
          if (!regex || regex.test(keyRef)) {
            if (typeof sch == "string") {
              delete schemas[keyRef];
            } else if (sch && !sch.meta) {
              this._cache.delete(sch.schema);
              delete schemas[keyRef];
            }
          }
        }
      }
      _addSchema(schema, meta, baseId, validateSchema = this.opts.validateSchema, addSchema = this.opts.addUsedSchema) {
        let id;
        const { schemaId } = this.opts;
        if (typeof schema == "object") {
          id = schema[schemaId];
        } else {
          if (this.opts.jtd)
            throw new Error("schema must be object");
          else if (typeof schema != "boolean")
            throw new Error("schema must be object or boolean");
        }
        let sch = this._cache.get(schema);
        if (sch !== void 0)
          return sch;
        baseId = (0, resolve_1.normalizeId)(id || baseId);
        const localRefs = resolve_1.getSchemaRefs.call(this, schema, baseId);
        sch = new compile_1.SchemaEnv({ schema, schemaId, meta, baseId, localRefs });
        this._cache.set(sch.schema, sch);
        if (addSchema && !baseId.startsWith("#")) {
          if (baseId)
            this._checkUnique(baseId);
          this.refs[baseId] = sch;
        }
        if (validateSchema)
          this.validateSchema(schema, true);
        return sch;
      }
      _checkUnique(id) {
        if (this.schemas[id] || this.refs[id]) {
          throw new Error(`schema with key or id "${id}" already exists`);
        }
      }
      _compileSchemaEnv(sch) {
        if (sch.meta)
          this._compileMetaSchema(sch);
        else
          compile_1.compileSchema.call(this, sch);
        if (!sch.validate)
          throw new Error("ajv implementation error");
        return sch.validate;
      }
      _compileMetaSchema(sch) {
        const currentOpts = this.opts;
        this.opts = this._metaOpts;
        try {
          compile_1.compileSchema.call(this, sch);
        } finally {
          this.opts = currentOpts;
        }
      }
    };
    Ajv.ValidationError = validation_error_1.default;
    Ajv.MissingRefError = ref_error_1.default;
    exports.default = Ajv;
    function checkOptions(checkOpts, options, msg, log = "error") {
      for (const key in checkOpts) {
        const opt = key;
        if (opt in options)
          this.logger[log](`${msg}: option ${key}. ${checkOpts[opt]}`);
      }
    }
    function getSchEnv(keyRef) {
      keyRef = (0, resolve_1.normalizeId)(keyRef);
      return this.schemas[keyRef] || this.refs[keyRef];
    }
    function addInitialSchemas() {
      const optsSchemas = this.opts.schemas;
      if (!optsSchemas)
        return;
      if (Array.isArray(optsSchemas))
        this.addSchema(optsSchemas);
      else
        for (const key in optsSchemas)
          this.addSchema(optsSchemas[key], key);
    }
    function addInitialFormats() {
      for (const name in this.opts.formats) {
        const format = this.opts.formats[name];
        if (format)
          this.addFormat(name, format);
      }
    }
    function addInitialKeywords(defs) {
      if (Array.isArray(defs)) {
        this.addVocabulary(defs);
        return;
      }
      this.logger.warn("keywords option as map is deprecated, pass array");
      for (const keyword in defs) {
        const def = defs[keyword];
        if (!def.keyword)
          def.keyword = keyword;
        this.addKeyword(def);
      }
    }
    function getMetaSchemaOptions() {
      const metaOpts = { ...this.opts };
      for (const opt of META_IGNORE_OPTIONS)
        delete metaOpts[opt];
      return metaOpts;
    }
    var noLogs = { log() {
    }, warn() {
    }, error() {
    } };
    function getLogger(logger) {
      if (logger === false)
        return noLogs;
      if (logger === void 0)
        return console;
      if (logger.log && logger.warn && logger.error)
        return logger;
      throw new Error("logger must implement log, warn and error methods");
    }
    var KEYWORD_NAME = /^[a-z_$][a-z0-9_$:-]*$/i;
    function checkKeyword(keyword, def) {
      const { RULES } = this;
      (0, util_1.eachItem)(keyword, (kwd) => {
        if (RULES.keywords[kwd])
          throw new Error(`Keyword ${kwd} is already defined`);
        if (!KEYWORD_NAME.test(kwd))
          throw new Error(`Keyword ${kwd} has invalid name`);
      });
      if (!def)
        return;
      if (def.$data && !("code" in def || "validate" in def)) {
        throw new Error('$data keyword must have "code" or "validate" function');
      }
    }
    function addRule(keyword, definition, dataType) {
      var _a;
      const post = definition === null || definition === void 0 ? void 0 : definition.post;
      if (dataType && post)
        throw new Error('keyword with "post" flag cannot have "type"');
      const { RULES } = this;
      let ruleGroup = post ? RULES.post : RULES.rules.find(({ type: t }) => t === dataType);
      if (!ruleGroup) {
        ruleGroup = { type: dataType, rules: [] };
        RULES.rules.push(ruleGroup);
      }
      RULES.keywords[keyword] = true;
      if (!definition)
        return;
      const rule = {
        keyword,
        definition: {
          ...definition,
          type: (0, dataType_1.getJSONTypes)(definition.type),
          schemaType: (0, dataType_1.getJSONTypes)(definition.schemaType)
        }
      };
      if (definition.before)
        addBeforeRule.call(this, ruleGroup, rule, definition.before);
      else
        ruleGroup.rules.push(rule);
      RULES.all[keyword] = rule;
      (_a = definition.implements) === null || _a === void 0 ? void 0 : _a.forEach((kwd) => this.addKeyword(kwd));
    }
    function addBeforeRule(ruleGroup, rule, before) {
      const i = ruleGroup.rules.findIndex((_rule) => _rule.keyword === before);
      if (i >= 0) {
        ruleGroup.rules.splice(i, 0, rule);
      } else {
        ruleGroup.rules.push(rule);
        this.logger.warn(`rule ${before} is not defined`);
      }
    }
    function keywordMetaschema(def) {
      let { metaSchema } = def;
      if (metaSchema === void 0)
        return;
      if (def.$data && this.opts.$data)
        metaSchema = schemaOrData(metaSchema);
      def.validateSchema = this.compile(metaSchema, true);
    }
    var $dataRef = {
      $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
    };
    function schemaOrData(schema) {
      return { anyOf: [schema, $dataRef] };
    }
  }
});

// node_modules/ajv/dist/vocabularies/core/id.js
var require_id = __commonJS({
  "node_modules/ajv/dist/vocabularies/core/id.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var def = {
      keyword: "id",
      code() {
        throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/core/ref.js
var require_ref = __commonJS({
  "node_modules/ajv/dist/vocabularies/core/ref.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.callRef = exports.getValidate = void 0;
    var ref_error_1 = require_ref_error();
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var compile_1 = require_compile();
    var util_1 = require_util();
    var def = {
      keyword: "$ref",
      schemaType: "string",
      code(cxt) {
        const { gen, schema: $ref, it } = cxt;
        const { baseId, schemaEnv: env, validateName, opts, self } = it;
        const { root } = env;
        if (($ref === "#" || $ref === "#/") && baseId === root.baseId)
          return callRootRef();
        const schOrEnv = compile_1.resolveRef.call(self, root, baseId, $ref);
        if (schOrEnv === void 0)
          throw new ref_error_1.default(it.opts.uriResolver, baseId, $ref);
        if (schOrEnv instanceof compile_1.SchemaEnv)
          return callValidate(schOrEnv);
        return inlineRefSchema(schOrEnv);
        function callRootRef() {
          if (env === root)
            return callRef(cxt, validateName, env, env.$async);
          const rootName = gen.scopeValue("root", { ref: root });
          return callRef(cxt, (0, codegen_1._)`${rootName}.validate`, root, root.$async);
        }
        function callValidate(sch) {
          const v = getValidate(cxt, sch);
          callRef(cxt, v, sch, sch.$async);
        }
        function inlineRefSchema(sch) {
          const schName = gen.scopeValue("schema", opts.code.source === true ? { ref: sch, code: (0, codegen_1.stringify)(sch) } : { ref: sch });
          const valid = gen.name("valid");
          const schCxt = cxt.subschema({
            schema: sch,
            dataTypes: [],
            schemaPath: codegen_1.nil,
            topSchemaRef: schName,
            errSchemaPath: $ref
          }, valid);
          cxt.mergeEvaluated(schCxt);
          cxt.ok(valid);
        }
      }
    };
    function getValidate(cxt, sch) {
      const { gen } = cxt;
      return sch.validate ? gen.scopeValue("validate", { ref: sch.validate }) : (0, codegen_1._)`${gen.scopeValue("wrapper", { ref: sch })}.validate`;
    }
    exports.getValidate = getValidate;
    function callRef(cxt, v, sch, $async) {
      const { gen, it } = cxt;
      const { allErrors, schemaEnv: env, opts } = it;
      const passCxt = opts.passContext ? names_1.default.this : codegen_1.nil;
      if ($async)
        callAsyncRef();
      else
        callSyncRef();
      function callAsyncRef() {
        if (!env.$async)
          throw new Error("async schema referenced by sync schema");
        const valid = gen.let("valid");
        gen.try(() => {
          gen.code((0, codegen_1._)`await ${(0, code_1.callValidateCode)(cxt, v, passCxt)}`);
          addEvaluatedFrom(v);
          if (!allErrors)
            gen.assign(valid, true);
        }, (e) => {
          gen.if((0, codegen_1._)`!(${e} instanceof ${it.ValidationError})`, () => gen.throw(e));
          addErrorsFrom(e);
          if (!allErrors)
            gen.assign(valid, false);
        });
        cxt.ok(valid);
      }
      function callSyncRef() {
        cxt.result((0, code_1.callValidateCode)(cxt, v, passCxt), () => addEvaluatedFrom(v), () => addErrorsFrom(v));
      }
      function addErrorsFrom(source) {
        const errs = (0, codegen_1._)`${source}.errors`;
        gen.assign(names_1.default.vErrors, (0, codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`);
        gen.assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
      }
      function addEvaluatedFrom(source) {
        var _a;
        if (!it.opts.unevaluated)
          return;
        const schEvaluated = (_a = sch === null || sch === void 0 ? void 0 : sch.validate) === null || _a === void 0 ? void 0 : _a.evaluated;
        if (it.props !== true) {
          if (schEvaluated && !schEvaluated.dynamicProps) {
            if (schEvaluated.props !== void 0) {
              it.props = util_1.mergeEvaluated.props(gen, schEvaluated.props, it.props);
            }
          } else {
            const props = gen.var("props", (0, codegen_1._)`${source}.evaluated.props`);
            it.props = util_1.mergeEvaluated.props(gen, props, it.props, codegen_1.Name);
          }
        }
        if (it.items !== true) {
          if (schEvaluated && !schEvaluated.dynamicItems) {
            if (schEvaluated.items !== void 0) {
              it.items = util_1.mergeEvaluated.items(gen, schEvaluated.items, it.items);
            }
          } else {
            const items = gen.var("items", (0, codegen_1._)`${source}.evaluated.items`);
            it.items = util_1.mergeEvaluated.items(gen, items, it.items, codegen_1.Name);
          }
        }
      }
    }
    exports.callRef = callRef;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/core/index.js
var require_core2 = __commonJS({
  "node_modules/ajv/dist/vocabularies/core/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var id_1 = require_id();
    var ref_1 = require_ref();
    var core = [
      "$schema",
      "$id",
      "$defs",
      "$vocabulary",
      { keyword: "$comment" },
      "definitions",
      id_1.default,
      ref_1.default
    ];
    exports.default = core;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitNumber.js
var require_limitNumber = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitNumber.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var ops = codegen_1.operators;
    var KWDs = {
      maximum: { okStr: "<=", ok: ops.LTE, fail: ops.GT },
      minimum: { okStr: ">=", ok: ops.GTE, fail: ops.LT },
      exclusiveMaximum: { okStr: "<", ok: ops.LT, fail: ops.GTE },
      exclusiveMinimum: { okStr: ">", ok: ops.GT, fail: ops.LTE }
    };
    var error2 = {
      message: ({ keyword, schemaCode }) => (0, codegen_1.str)`must be ${KWDs[keyword].okStr} ${schemaCode}`,
      params: ({ keyword, schemaCode }) => (0, codegen_1._)`{comparison: ${KWDs[keyword].okStr}, limit: ${schemaCode}}`
    };
    var def = {
      keyword: Object.keys(KWDs),
      type: "number",
      schemaType: "number",
      $data: true,
      error: error2,
      code(cxt) {
        const { keyword, data, schemaCode } = cxt;
        cxt.fail$data((0, codegen_1._)`${data} ${KWDs[keyword].fail} ${schemaCode} || isNaN(${data})`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/multipleOf.js
var require_multipleOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/multipleOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error2 = {
      message: ({ schemaCode }) => (0, codegen_1.str)`must be multiple of ${schemaCode}`,
      params: ({ schemaCode }) => (0, codegen_1._)`{multipleOf: ${schemaCode}}`
    };
    var def = {
      keyword: "multipleOf",
      type: "number",
      schemaType: "number",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, data, schemaCode, it } = cxt;
        const prec = it.opts.multipleOfPrecision;
        const res = gen.let("res");
        const invalid = prec ? (0, codegen_1._)`Math.abs(Math.round(${res}) - ${res}) > 1e-${prec}` : (0, codegen_1._)`${res} !== parseInt(${res})`;
        cxt.fail$data((0, codegen_1._)`(${schemaCode} === 0 || (${res} = ${data}/${schemaCode}, ${invalid}))`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function ucs2length(str) {
      const len = str.length;
      let length = 0;
      let pos = 0;
      let value;
      while (pos < len) {
        length++;
        value = str.charCodeAt(pos++);
        if (value >= 55296 && value <= 56319 && pos < len) {
          value = str.charCodeAt(pos);
          if ((value & 64512) === 56320)
            pos++;
        }
      }
      return length;
    }
    exports.default = ucs2length;
    ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitLength.js
var require_limitLength = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitLength.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var ucs2length_1 = require_ucs2length();
    var error2 = {
      message({ keyword, schemaCode }) {
        const comp = keyword === "maxLength" ? "more" : "fewer";
        return (0, codegen_1.str)`must NOT have ${comp} than ${schemaCode} characters`;
      },
      params: ({ schemaCode }) => (0, codegen_1._)`{limit: ${schemaCode}}`
    };
    var def = {
      keyword: ["maxLength", "minLength"],
      type: "string",
      schemaType: "number",
      $data: true,
      error: error2,
      code(cxt) {
        const { keyword, data, schemaCode, it } = cxt;
        const op = keyword === "maxLength" ? codegen_1.operators.GT : codegen_1.operators.LT;
        const len = it.opts.unicode === false ? (0, codegen_1._)`${data}.length` : (0, codegen_1._)`${(0, util_1.useFunc)(cxt.gen, ucs2length_1.default)}(${data})`;
        cxt.fail$data((0, codegen_1._)`${len} ${op} ${schemaCode}`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/pattern.js
var require_pattern = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/pattern.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var util_1 = require_util();
    var codegen_1 = require_codegen();
    var error2 = {
      message: ({ schemaCode }) => (0, codegen_1.str)`must match pattern "${schemaCode}"`,
      params: ({ schemaCode }) => (0, codegen_1._)`{pattern: ${schemaCode}}`
    };
    var def = {
      keyword: "pattern",
      type: "string",
      schemaType: "string",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, data, $data, schema, schemaCode, it } = cxt;
        const u = it.opts.unicodeRegExp ? "u" : "";
        if ($data) {
          const { regExp } = it.opts.code;
          const regExpCode = regExp.code === "new RegExp" ? (0, codegen_1._)`new RegExp` : (0, util_1.useFunc)(gen, regExp);
          const valid = gen.let("valid");
          gen.try(() => gen.assign(valid, (0, codegen_1._)`${regExpCode}(${schemaCode}, ${u}).test(${data})`), () => gen.assign(valid, false));
          cxt.fail$data((0, codegen_1._)`!${valid}`);
        } else {
          const regExp = (0, code_1.usePattern)(cxt, schema);
          cxt.fail$data((0, codegen_1._)`!${regExp}.test(${data})`);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitProperties.js
var require_limitProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error2 = {
      message({ keyword, schemaCode }) {
        const comp = keyword === "maxProperties" ? "more" : "fewer";
        return (0, codegen_1.str)`must NOT have ${comp} than ${schemaCode} properties`;
      },
      params: ({ schemaCode }) => (0, codegen_1._)`{limit: ${schemaCode}}`
    };
    var def = {
      keyword: ["maxProperties", "minProperties"],
      type: "object",
      schemaType: "number",
      $data: true,
      error: error2,
      code(cxt) {
        const { keyword, data, schemaCode } = cxt;
        const op = keyword === "maxProperties" ? codegen_1.operators.GT : codegen_1.operators.LT;
        cxt.fail$data((0, codegen_1._)`Object.keys(${data}).length ${op} ${schemaCode}`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/required.js
var require_required = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/required.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error2 = {
      message: ({ params: { missingProperty } }) => (0, codegen_1.str)`must have required property '${missingProperty}'`,
      params: ({ params: { missingProperty } }) => (0, codegen_1._)`{missingProperty: ${missingProperty}}`
    };
    var def = {
      keyword: "required",
      type: "object",
      schemaType: "array",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, schema, schemaCode, data, $data, it } = cxt;
        const { opts } = it;
        if (!$data && schema.length === 0)
          return;
        const useLoop = schema.length >= opts.loopRequired;
        if (it.allErrors)
          allErrorsMode();
        else
          exitOnErrorMode();
        if (opts.strictRequired) {
          const props = cxt.parentSchema.properties;
          const { definedProperties } = cxt.it;
          for (const requiredKey of schema) {
            if ((props === null || props === void 0 ? void 0 : props[requiredKey]) === void 0 && !definedProperties.has(requiredKey)) {
              const schemaPath = it.schemaEnv.baseId + it.errSchemaPath;
              const msg = `required property "${requiredKey}" is not defined at "${schemaPath}" (strictRequired)`;
              (0, util_1.checkStrictMode)(it, msg, it.opts.strictRequired);
            }
          }
        }
        function allErrorsMode() {
          if (useLoop || $data) {
            cxt.block$data(codegen_1.nil, loopAllRequired);
          } else {
            for (const prop of schema) {
              (0, code_1.checkReportMissingProp)(cxt, prop);
            }
          }
        }
        function exitOnErrorMode() {
          const missing = gen.let("missing");
          if (useLoop || $data) {
            const valid = gen.let("valid", true);
            cxt.block$data(valid, () => loopUntilMissing(missing, valid));
            cxt.ok(valid);
          } else {
            gen.if((0, code_1.checkMissingProp)(cxt, schema, missing));
            (0, code_1.reportMissingProp)(cxt, missing);
            gen.else();
          }
        }
        function loopAllRequired() {
          gen.forOf("prop", schemaCode, (prop) => {
            cxt.setParams({ missingProperty: prop });
            gen.if((0, code_1.noPropertyInData)(gen, data, prop, opts.ownProperties), () => cxt.error());
          });
        }
        function loopUntilMissing(missing, valid) {
          cxt.setParams({ missingProperty: missing });
          gen.forOf(missing, schemaCode, () => {
            gen.assign(valid, (0, code_1.propertyInData)(gen, data, missing, opts.ownProperties));
            gen.if((0, codegen_1.not)(valid), () => {
              cxt.error();
              gen.break();
            });
          }, codegen_1.nil);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitItems.js
var require_limitItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error2 = {
      message({ keyword, schemaCode }) {
        const comp = keyword === "maxItems" ? "more" : "fewer";
        return (0, codegen_1.str)`must NOT have ${comp} than ${schemaCode} items`;
      },
      params: ({ schemaCode }) => (0, codegen_1._)`{limit: ${schemaCode}}`
    };
    var def = {
      keyword: ["maxItems", "minItems"],
      type: "array",
      schemaType: "number",
      $data: true,
      error: error2,
      code(cxt) {
        const { keyword, data, schemaCode } = cxt;
        const op = keyword === "maxItems" ? codegen_1.operators.GT : codegen_1.operators.LT;
        cxt.fail$data((0, codegen_1._)`${data}.length ${op} ${schemaCode}`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/runtime/equal.js
var require_equal = __commonJS({
  "node_modules/ajv/dist/runtime/equal.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var equal = require_fast_deep_equal();
    equal.code = 'require("ajv/dist/runtime/equal").default';
    exports.default = equal;
  }
});

// node_modules/ajv/dist/vocabularies/validation/uniqueItems.js
var require_uniqueItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/uniqueItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dataType_1 = require_dataType();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var equal_1 = require_equal();
    var error2 = {
      message: ({ params: { i, j } }) => (0, codegen_1.str)`must NOT have duplicate items (items ## ${j} and ${i} are identical)`,
      params: ({ params: { i, j } }) => (0, codegen_1._)`{i: ${i}, j: ${j}}`
    };
    var def = {
      keyword: "uniqueItems",
      type: "array",
      schemaType: "boolean",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, data, $data, schema, parentSchema, schemaCode, it } = cxt;
        if (!$data && !schema)
          return;
        const valid = gen.let("valid");
        const itemTypes = parentSchema.items ? (0, dataType_1.getSchemaTypes)(parentSchema.items) : [];
        cxt.block$data(valid, validateUniqueItems, (0, codegen_1._)`${schemaCode} === false`);
        cxt.ok(valid);
        function validateUniqueItems() {
          const i = gen.let("i", (0, codegen_1._)`${data}.length`);
          const j = gen.let("j");
          cxt.setParams({ i, j });
          gen.assign(valid, true);
          gen.if((0, codegen_1._)`${i} > 1`, () => (canOptimize() ? loopN : loopN2)(i, j));
        }
        function canOptimize() {
          return itemTypes.length > 0 && !itemTypes.some((t) => t === "object" || t === "array");
        }
        function loopN(i, j) {
          const item = gen.name("item");
          const wrongType = (0, dataType_1.checkDataTypes)(itemTypes, item, it.opts.strictNumbers, dataType_1.DataType.Wrong);
          const indices = gen.const("indices", (0, codegen_1._)`{}`);
          gen.for((0, codegen_1._)`;${i}--;`, () => {
            gen.let(item, (0, codegen_1._)`${data}[${i}]`);
            gen.if(wrongType, (0, codegen_1._)`continue`);
            if (itemTypes.length > 1)
              gen.if((0, codegen_1._)`typeof ${item} == "string"`, (0, codegen_1._)`${item} += "_"`);
            gen.if((0, codegen_1._)`typeof ${indices}[${item}] == "number"`, () => {
              gen.assign(j, (0, codegen_1._)`${indices}[${item}]`);
              cxt.error();
              gen.assign(valid, false).break();
            }).code((0, codegen_1._)`${indices}[${item}] = ${i}`);
          });
        }
        function loopN2(i, j) {
          const eql = (0, util_1.useFunc)(gen, equal_1.default);
          const outer = gen.name("outer");
          gen.label(outer).for((0, codegen_1._)`;${i}--;`, () => gen.for((0, codegen_1._)`${j} = ${i}; ${j}--;`, () => gen.if((0, codegen_1._)`${eql}(${data}[${i}], ${data}[${j}])`, () => {
            cxt.error();
            gen.assign(valid, false).break(outer);
          })));
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/const.js
var require_const = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/const.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var equal_1 = require_equal();
    var error2 = {
      message: "must be equal to constant",
      params: ({ schemaCode }) => (0, codegen_1._)`{allowedValue: ${schemaCode}}`
    };
    var def = {
      keyword: "const",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, data, $data, schemaCode, schema } = cxt;
        if ($data || schema && typeof schema == "object") {
          cxt.fail$data((0, codegen_1._)`!${(0, util_1.useFunc)(gen, equal_1.default)}(${data}, ${schemaCode})`);
        } else {
          cxt.fail((0, codegen_1._)`${schema} !== ${data}`);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/enum.js
var require_enum = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/enum.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var equal_1 = require_equal();
    var error2 = {
      message: "must be equal to one of the allowed values",
      params: ({ schemaCode }) => (0, codegen_1._)`{allowedValues: ${schemaCode}}`
    };
    var def = {
      keyword: "enum",
      schemaType: "array",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, data, $data, schema, schemaCode, it } = cxt;
        if (!$data && schema.length === 0)
          throw new Error("enum must have non-empty array");
        const useLoop = schema.length >= it.opts.loopEnum;
        let eql;
        const getEql = () => eql !== null && eql !== void 0 ? eql : eql = (0, util_1.useFunc)(gen, equal_1.default);
        let valid;
        if (useLoop || $data) {
          valid = gen.let("valid");
          cxt.block$data(valid, loopEnum);
        } else {
          if (!Array.isArray(schema))
            throw new Error("ajv implementation error");
          const vSchema = gen.const("vSchema", schemaCode);
          valid = (0, codegen_1.or)(...schema.map((_x, i) => equalCode(vSchema, i)));
        }
        cxt.pass(valid);
        function loopEnum() {
          gen.assign(valid, false);
          gen.forOf("v", schemaCode, (v) => gen.if((0, codegen_1._)`${getEql()}(${data}, ${v})`, () => gen.assign(valid, true).break()));
        }
        function equalCode(vSchema, i) {
          const sch = schema[i];
          return typeof sch === "object" && sch !== null ? (0, codegen_1._)`${getEql()}(${data}, ${vSchema}[${i}])` : (0, codegen_1._)`${data} === ${sch}`;
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/index.js
var require_validation = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var limitNumber_1 = require_limitNumber();
    var multipleOf_1 = require_multipleOf();
    var limitLength_1 = require_limitLength();
    var pattern_1 = require_pattern();
    var limitProperties_1 = require_limitProperties();
    var required_1 = require_required();
    var limitItems_1 = require_limitItems();
    var uniqueItems_1 = require_uniqueItems();
    var const_1 = require_const();
    var enum_1 = require_enum();
    var validation = [
      // number
      limitNumber_1.default,
      multipleOf_1.default,
      // string
      limitLength_1.default,
      pattern_1.default,
      // object
      limitProperties_1.default,
      required_1.default,
      // array
      limitItems_1.default,
      uniqueItems_1.default,
      // any
      { keyword: "type", schemaType: ["string", "array"] },
      { keyword: "nullable", schemaType: "boolean" },
      const_1.default,
      enum_1.default
    ];
    exports.default = validation;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/additionalItems.js
var require_additionalItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/additionalItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateAdditionalItems = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error2 = {
      message: ({ params: { len } }) => (0, codegen_1.str)`must NOT have more than ${len} items`,
      params: ({ params: { len } }) => (0, codegen_1._)`{limit: ${len}}`
    };
    var def = {
      keyword: "additionalItems",
      type: "array",
      schemaType: ["boolean", "object"],
      before: "uniqueItems",
      error: error2,
      code(cxt) {
        const { parentSchema, it } = cxt;
        const { items } = parentSchema;
        if (!Array.isArray(items)) {
          (0, util_1.checkStrictMode)(it, '"additionalItems" is ignored when "items" is not an array of schemas');
          return;
        }
        validateAdditionalItems(cxt, items);
      }
    };
    function validateAdditionalItems(cxt, items) {
      const { gen, schema, data, keyword, it } = cxt;
      it.items = true;
      const len = gen.const("len", (0, codegen_1._)`${data}.length`);
      if (schema === false) {
        cxt.setParams({ len: items.length });
        cxt.pass((0, codegen_1._)`${len} <= ${items.length}`);
      } else if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
        const valid = gen.var("valid", (0, codegen_1._)`${len} <= ${items.length}`);
        gen.if((0, codegen_1.not)(valid), () => validateItems(valid));
        cxt.ok(valid);
      }
      function validateItems(valid) {
        gen.forRange("i", items.length, len, (i) => {
          cxt.subschema({ keyword, dataProp: i, dataPropType: util_1.Type.Num }, valid);
          if (!it.allErrors)
            gen.if((0, codegen_1.not)(valid), () => gen.break());
        });
      }
    }
    exports.validateAdditionalItems = validateAdditionalItems;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/items.js
var require_items = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/items.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateTuple = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var code_1 = require_code2();
    var def = {
      keyword: "items",
      type: "array",
      schemaType: ["object", "array", "boolean"],
      before: "uniqueItems",
      code(cxt) {
        const { schema, it } = cxt;
        if (Array.isArray(schema))
          return validateTuple(cxt, "additionalItems", schema);
        it.items = true;
        if ((0, util_1.alwaysValidSchema)(it, schema))
          return;
        cxt.ok((0, code_1.validateArray)(cxt));
      }
    };
    function validateTuple(cxt, extraItems, schArr = cxt.schema) {
      const { gen, parentSchema, data, keyword, it } = cxt;
      checkStrictTuple(parentSchema);
      if (it.opts.unevaluated && schArr.length && it.items !== true) {
        it.items = util_1.mergeEvaluated.items(gen, schArr.length, it.items);
      }
      const valid = gen.name("valid");
      const len = gen.const("len", (0, codegen_1._)`${data}.length`);
      schArr.forEach((sch, i) => {
        if ((0, util_1.alwaysValidSchema)(it, sch))
          return;
        gen.if((0, codegen_1._)`${len} > ${i}`, () => cxt.subschema({
          keyword,
          schemaProp: i,
          dataProp: i
        }, valid));
        cxt.ok(valid);
      });
      function checkStrictTuple(sch) {
        const { opts, errSchemaPath } = it;
        const l = schArr.length;
        const fullTuple = l === sch.minItems && (l === sch.maxItems || sch[extraItems] === false);
        if (opts.strictTuples && !fullTuple) {
          const msg = `"${keyword}" is ${l}-tuple, but minItems or maxItems/${extraItems} are not specified or different at path "${errSchemaPath}"`;
          (0, util_1.checkStrictMode)(it, msg, opts.strictTuples);
        }
      }
    }
    exports.validateTuple = validateTuple;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/prefixItems.js
var require_prefixItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/prefixItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var items_1 = require_items();
    var def = {
      keyword: "prefixItems",
      type: "array",
      schemaType: ["array"],
      before: "uniqueItems",
      code: (cxt) => (0, items_1.validateTuple)(cxt, "items")
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/items2020.js
var require_items2020 = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/items2020.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var code_1 = require_code2();
    var additionalItems_1 = require_additionalItems();
    var error2 = {
      message: ({ params: { len } }) => (0, codegen_1.str)`must NOT have more than ${len} items`,
      params: ({ params: { len } }) => (0, codegen_1._)`{limit: ${len}}`
    };
    var def = {
      keyword: "items",
      type: "array",
      schemaType: ["object", "boolean"],
      before: "uniqueItems",
      error: error2,
      code(cxt) {
        const { schema, parentSchema, it } = cxt;
        const { prefixItems } = parentSchema;
        it.items = true;
        if ((0, util_1.alwaysValidSchema)(it, schema))
          return;
        if (prefixItems)
          (0, additionalItems_1.validateAdditionalItems)(cxt, prefixItems);
        else
          cxt.ok((0, code_1.validateArray)(cxt));
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/contains.js
var require_contains = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/contains.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error2 = {
      message: ({ params: { min, max } }) => max === void 0 ? (0, codegen_1.str)`must contain at least ${min} valid item(s)` : (0, codegen_1.str)`must contain at least ${min} and no more than ${max} valid item(s)`,
      params: ({ params: { min, max } }) => max === void 0 ? (0, codegen_1._)`{minContains: ${min}}` : (0, codegen_1._)`{minContains: ${min}, maxContains: ${max}}`
    };
    var def = {
      keyword: "contains",
      type: "array",
      schemaType: ["object", "boolean"],
      before: "uniqueItems",
      trackErrors: true,
      error: error2,
      code(cxt) {
        const { gen, schema, parentSchema, data, it } = cxt;
        let min;
        let max;
        const { minContains, maxContains } = parentSchema;
        if (it.opts.next) {
          min = minContains === void 0 ? 1 : minContains;
          max = maxContains;
        } else {
          min = 1;
        }
        const len = gen.const("len", (0, codegen_1._)`${data}.length`);
        cxt.setParams({ min, max });
        if (max === void 0 && min === 0) {
          (0, util_1.checkStrictMode)(it, `"minContains" == 0 without "maxContains": "contains" keyword ignored`);
          return;
        }
        if (max !== void 0 && min > max) {
          (0, util_1.checkStrictMode)(it, `"minContains" > "maxContains" is always invalid`);
          cxt.fail();
          return;
        }
        if ((0, util_1.alwaysValidSchema)(it, schema)) {
          let cond = (0, codegen_1._)`${len} >= ${min}`;
          if (max !== void 0)
            cond = (0, codegen_1._)`${cond} && ${len} <= ${max}`;
          cxt.pass(cond);
          return;
        }
        it.items = true;
        const valid = gen.name("valid");
        if (max === void 0 && min === 1) {
          validateItems(valid, () => gen.if(valid, () => gen.break()));
        } else if (min === 0) {
          gen.let(valid, true);
          if (max !== void 0)
            gen.if((0, codegen_1._)`${data}.length > 0`, validateItemsWithCount);
        } else {
          gen.let(valid, false);
          validateItemsWithCount();
        }
        cxt.result(valid, () => cxt.reset());
        function validateItemsWithCount() {
          const schValid = gen.name("_valid");
          const count = gen.let("count", 0);
          validateItems(schValid, () => gen.if(schValid, () => checkLimits(count)));
        }
        function validateItems(_valid, block) {
          gen.forRange("i", 0, len, (i) => {
            cxt.subschema({
              keyword: "contains",
              dataProp: i,
              dataPropType: util_1.Type.Num,
              compositeRule: true
            }, _valid);
            block();
          });
        }
        function checkLimits(count) {
          gen.code((0, codegen_1._)`${count}++`);
          if (max === void 0) {
            gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true).break());
          } else {
            gen.if((0, codegen_1._)`${count} > ${max}`, () => gen.assign(valid, false).break());
            if (min === 1)
              gen.assign(valid, true);
            else
              gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true));
          }
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/dependencies.js
var require_dependencies = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/dependencies.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateSchemaDeps = exports.validatePropertyDeps = exports.error = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var code_1 = require_code2();
    exports.error = {
      message: ({ params: { property, depsCount, deps } }) => {
        const property_ies = depsCount === 1 ? "property" : "properties";
        return (0, codegen_1.str)`must have ${property_ies} ${deps} when property ${property} is present`;
      },
      params: ({ params: { property, depsCount, deps, missingProperty } }) => (0, codegen_1._)`{property: ${property},
    missingProperty: ${missingProperty},
    depsCount: ${depsCount},
    deps: ${deps}}`
      // TODO change to reference
    };
    var def = {
      keyword: "dependencies",
      type: "object",
      schemaType: "object",
      error: exports.error,
      code(cxt) {
        const [propDeps, schDeps] = splitDependencies(cxt);
        validatePropertyDeps(cxt, propDeps);
        validateSchemaDeps(cxt, schDeps);
      }
    };
    function splitDependencies({ schema }) {
      const propertyDeps = {};
      const schemaDeps = {};
      for (const key in schema) {
        if (key === "__proto__")
          continue;
        const deps = Array.isArray(schema[key]) ? propertyDeps : schemaDeps;
        deps[key] = schema[key];
      }
      return [propertyDeps, schemaDeps];
    }
    function validatePropertyDeps(cxt, propertyDeps = cxt.schema) {
      const { gen, data, it } = cxt;
      if (Object.keys(propertyDeps).length === 0)
        return;
      const missing = gen.let("missing");
      for (const prop in propertyDeps) {
        const deps = propertyDeps[prop];
        if (deps.length === 0)
          continue;
        const hasProperty = (0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties);
        cxt.setParams({
          property: prop,
          depsCount: deps.length,
          deps: deps.join(", ")
        });
        if (it.allErrors) {
          gen.if(hasProperty, () => {
            for (const depProp of deps) {
              (0, code_1.checkReportMissingProp)(cxt, depProp);
            }
          });
        } else {
          gen.if((0, codegen_1._)`${hasProperty} && (${(0, code_1.checkMissingProp)(cxt, deps, missing)})`);
          (0, code_1.reportMissingProp)(cxt, missing);
          gen.else();
        }
      }
    }
    exports.validatePropertyDeps = validatePropertyDeps;
    function validateSchemaDeps(cxt, schemaDeps = cxt.schema) {
      const { gen, data, keyword, it } = cxt;
      const valid = gen.name("valid");
      for (const prop in schemaDeps) {
        if ((0, util_1.alwaysValidSchema)(it, schemaDeps[prop]))
          continue;
        gen.if(
          (0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties),
          () => {
            const schCxt = cxt.subschema({ keyword, schemaProp: prop }, valid);
            cxt.mergeValidEvaluated(schCxt, valid);
          },
          () => gen.var(valid, true)
          // TODO var
        );
        cxt.ok(valid);
      }
    }
    exports.validateSchemaDeps = validateSchemaDeps;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/propertyNames.js
var require_propertyNames = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/propertyNames.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error2 = {
      message: "property name must be valid",
      params: ({ params }) => (0, codegen_1._)`{propertyName: ${params.propertyName}}`
    };
    var def = {
      keyword: "propertyNames",
      type: "object",
      schemaType: ["object", "boolean"],
      error: error2,
      code(cxt) {
        const { gen, schema, data, it } = cxt;
        if ((0, util_1.alwaysValidSchema)(it, schema))
          return;
        const valid = gen.name("valid");
        gen.forIn("key", data, (key) => {
          cxt.setParams({ propertyName: key });
          cxt.subschema({
            keyword: "propertyNames",
            data: key,
            dataTypes: ["string"],
            propertyName: key,
            compositeRule: true
          }, valid);
          gen.if((0, codegen_1.not)(valid), () => {
            cxt.error(true);
            if (!it.allErrors)
              gen.break();
          });
        });
        cxt.ok(valid);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/additionalProperties.js
var require_additionalProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/additionalProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var util_1 = require_util();
    var error2 = {
      message: "must NOT have additional properties",
      params: ({ params }) => (0, codegen_1._)`{additionalProperty: ${params.additionalProperty}}`
    };
    var def = {
      keyword: "additionalProperties",
      type: ["object"],
      schemaType: ["boolean", "object"],
      allowUndefined: true,
      trackErrors: true,
      error: error2,
      code(cxt) {
        const { gen, schema, parentSchema, data, errsCount, it } = cxt;
        if (!errsCount)
          throw new Error("ajv implementation error");
        const { allErrors, opts } = it;
        it.props = true;
        if (opts.removeAdditional !== "all" && (0, util_1.alwaysValidSchema)(it, schema))
          return;
        const props = (0, code_1.allSchemaProperties)(parentSchema.properties);
        const patProps = (0, code_1.allSchemaProperties)(parentSchema.patternProperties);
        checkAdditionalProperties();
        cxt.ok((0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
        function checkAdditionalProperties() {
          gen.forIn("key", data, (key) => {
            if (!props.length && !patProps.length)
              additionalPropertyCode(key);
            else
              gen.if(isAdditional(key), () => additionalPropertyCode(key));
          });
        }
        function isAdditional(key) {
          let definedProp;
          if (props.length > 8) {
            const propsSchema = (0, util_1.schemaRefOrVal)(it, parentSchema.properties, "properties");
            definedProp = (0, code_1.isOwnProperty)(gen, propsSchema, key);
          } else if (props.length) {
            definedProp = (0, codegen_1.or)(...props.map((p) => (0, codegen_1._)`${key} === ${p}`));
          } else {
            definedProp = codegen_1.nil;
          }
          if (patProps.length) {
            definedProp = (0, codegen_1.or)(definedProp, ...patProps.map((p) => (0, codegen_1._)`${(0, code_1.usePattern)(cxt, p)}.test(${key})`));
          }
          return (0, codegen_1.not)(definedProp);
        }
        function deleteAdditional(key) {
          gen.code((0, codegen_1._)`delete ${data}[${key}]`);
        }
        function additionalPropertyCode(key) {
          if (opts.removeAdditional === "all" || opts.removeAdditional && schema === false) {
            deleteAdditional(key);
            return;
          }
          if (schema === false) {
            cxt.setParams({ additionalProperty: key });
            cxt.error();
            if (!allErrors)
              gen.break();
            return;
          }
          if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
            const valid = gen.name("valid");
            if (opts.removeAdditional === "failing") {
              applyAdditionalSchema(key, valid, false);
              gen.if((0, codegen_1.not)(valid), () => {
                cxt.reset();
                deleteAdditional(key);
              });
            } else {
              applyAdditionalSchema(key, valid);
              if (!allErrors)
                gen.if((0, codegen_1.not)(valid), () => gen.break());
            }
          }
        }
        function applyAdditionalSchema(key, valid, errors) {
          const subschema = {
            keyword: "additionalProperties",
            dataProp: key,
            dataPropType: util_1.Type.Str
          };
          if (errors === false) {
            Object.assign(subschema, {
              compositeRule: true,
              createErrors: false,
              allErrors: false
            });
          }
          cxt.subschema(subschema, valid);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/properties.js
var require_properties = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/properties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var validate_1 = require_validate();
    var code_1 = require_code2();
    var util_1 = require_util();
    var additionalProperties_1 = require_additionalProperties();
    var def = {
      keyword: "properties",
      type: "object",
      schemaType: "object",
      code(cxt) {
        const { gen, schema, parentSchema, data, it } = cxt;
        if (it.opts.removeAdditional === "all" && parentSchema.additionalProperties === void 0) {
          additionalProperties_1.default.code(new validate_1.KeywordCxt(it, additionalProperties_1.default, "additionalProperties"));
        }
        const allProps = (0, code_1.allSchemaProperties)(schema);
        for (const prop of allProps) {
          it.definedProperties.add(prop);
        }
        if (it.opts.unevaluated && allProps.length && it.props !== true) {
          it.props = util_1.mergeEvaluated.props(gen, (0, util_1.toHash)(allProps), it.props);
        }
        const properties = allProps.filter((p) => !(0, util_1.alwaysValidSchema)(it, schema[p]));
        if (properties.length === 0)
          return;
        const valid = gen.name("valid");
        for (const prop of properties) {
          if (hasDefault(prop)) {
            applyPropertySchema(prop);
          } else {
            gen.if((0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties));
            applyPropertySchema(prop);
            if (!it.allErrors)
              gen.else().var(valid, true);
            gen.endIf();
          }
          cxt.it.definedProperties.add(prop);
          cxt.ok(valid);
        }
        function hasDefault(prop) {
          return it.opts.useDefaults && !it.compositeRule && schema[prop].default !== void 0;
        }
        function applyPropertySchema(prop) {
          cxt.subschema({
            keyword: "properties",
            schemaProp: prop,
            dataProp: prop
          }, valid);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/patternProperties.js
var require_patternProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/patternProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var util_2 = require_util();
    var def = {
      keyword: "patternProperties",
      type: "object",
      schemaType: "object",
      code(cxt) {
        const { gen, schema, data, parentSchema, it } = cxt;
        const { opts } = it;
        const patterns = (0, code_1.allSchemaProperties)(schema);
        const alwaysValidPatterns = patterns.filter((p) => (0, util_1.alwaysValidSchema)(it, schema[p]));
        if (patterns.length === 0 || alwaysValidPatterns.length === patterns.length && (!it.opts.unevaluated || it.props === true)) {
          return;
        }
        const checkProperties = opts.strictSchema && !opts.allowMatchingProperties && parentSchema.properties;
        const valid = gen.name("valid");
        if (it.props !== true && !(it.props instanceof codegen_1.Name)) {
          it.props = (0, util_2.evaluatedPropsToName)(gen, it.props);
        }
        const { props } = it;
        validatePatternProperties();
        function validatePatternProperties() {
          for (const pat of patterns) {
            if (checkProperties)
              checkMatchingProperties(pat);
            if (it.allErrors) {
              validateProperties(pat);
            } else {
              gen.var(valid, true);
              validateProperties(pat);
              gen.if(valid);
            }
          }
        }
        function checkMatchingProperties(pat) {
          for (const prop in checkProperties) {
            if (new RegExp(pat).test(prop)) {
              (0, util_1.checkStrictMode)(it, `property ${prop} matches pattern ${pat} (use allowMatchingProperties)`);
            }
          }
        }
        function validateProperties(pat) {
          gen.forIn("key", data, (key) => {
            gen.if((0, codegen_1._)`${(0, code_1.usePattern)(cxt, pat)}.test(${key})`, () => {
              const alwaysValid = alwaysValidPatterns.includes(pat);
              if (!alwaysValid) {
                cxt.subschema({
                  keyword: "patternProperties",
                  schemaProp: pat,
                  dataProp: key,
                  dataPropType: util_2.Type.Str
                }, valid);
              }
              if (it.opts.unevaluated && props !== true) {
                gen.assign((0, codegen_1._)`${props}[${key}]`, true);
              } else if (!alwaysValid && !it.allErrors) {
                gen.if((0, codegen_1.not)(valid), () => gen.break());
              }
            });
          });
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/not.js
var require_not = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/not.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: "not",
      schemaType: ["object", "boolean"],
      trackErrors: true,
      code(cxt) {
        const { gen, schema, it } = cxt;
        if ((0, util_1.alwaysValidSchema)(it, schema)) {
          cxt.fail();
          return;
        }
        const valid = gen.name("valid");
        cxt.subschema({
          keyword: "not",
          compositeRule: true,
          createErrors: false,
          allErrors: false
        }, valid);
        cxt.failResult(valid, () => cxt.reset(), () => cxt.error());
      },
      error: { message: "must NOT be valid" }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/anyOf.js
var require_anyOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/anyOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var def = {
      keyword: "anyOf",
      schemaType: "array",
      trackErrors: true,
      code: code_1.validateUnion,
      error: { message: "must match a schema in anyOf" }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/oneOf.js
var require_oneOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/oneOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error2 = {
      message: "must match exactly one schema in oneOf",
      params: ({ params }) => (0, codegen_1._)`{passingSchemas: ${params.passing}}`
    };
    var def = {
      keyword: "oneOf",
      schemaType: "array",
      trackErrors: true,
      error: error2,
      code(cxt) {
        const { gen, schema, parentSchema, it } = cxt;
        if (!Array.isArray(schema))
          throw new Error("ajv implementation error");
        if (it.opts.discriminator && parentSchema.discriminator)
          return;
        const schArr = schema;
        const valid = gen.let("valid", false);
        const passing = gen.let("passing", null);
        const schValid = gen.name("_valid");
        cxt.setParams({ passing });
        gen.block(validateOneOf);
        cxt.result(valid, () => cxt.reset(), () => cxt.error(true));
        function validateOneOf() {
          schArr.forEach((sch, i) => {
            let schCxt;
            if ((0, util_1.alwaysValidSchema)(it, sch)) {
              gen.var(schValid, true);
            } else {
              schCxt = cxt.subschema({
                keyword: "oneOf",
                schemaProp: i,
                compositeRule: true
              }, schValid);
            }
            if (i > 0) {
              gen.if((0, codegen_1._)`${schValid} && ${valid}`).assign(valid, false).assign(passing, (0, codegen_1._)`[${passing}, ${i}]`).else();
            }
            gen.if(schValid, () => {
              gen.assign(valid, true);
              gen.assign(passing, i);
              if (schCxt)
                cxt.mergeEvaluated(schCxt, codegen_1.Name);
            });
          });
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/allOf.js
var require_allOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/allOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: "allOf",
      schemaType: "array",
      code(cxt) {
        const { gen, schema, it } = cxt;
        if (!Array.isArray(schema))
          throw new Error("ajv implementation error");
        const valid = gen.name("valid");
        schema.forEach((sch, i) => {
          if ((0, util_1.alwaysValidSchema)(it, sch))
            return;
          const schCxt = cxt.subschema({ keyword: "allOf", schemaProp: i }, valid);
          cxt.ok(valid);
          cxt.mergeEvaluated(schCxt);
        });
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/if.js
var require_if = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/if.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error2 = {
      message: ({ params }) => (0, codegen_1.str)`must match "${params.ifClause}" schema`,
      params: ({ params }) => (0, codegen_1._)`{failingKeyword: ${params.ifClause}}`
    };
    var def = {
      keyword: "if",
      schemaType: ["object", "boolean"],
      trackErrors: true,
      error: error2,
      code(cxt) {
        const { gen, parentSchema, it } = cxt;
        if (parentSchema.then === void 0 && parentSchema.else === void 0) {
          (0, util_1.checkStrictMode)(it, '"if" without "then" and "else" is ignored');
        }
        const hasThen = hasSchema(it, "then");
        const hasElse = hasSchema(it, "else");
        if (!hasThen && !hasElse)
          return;
        const valid = gen.let("valid", true);
        const schValid = gen.name("_valid");
        validateIf();
        cxt.reset();
        if (hasThen && hasElse) {
          const ifClause = gen.let("ifClause");
          cxt.setParams({ ifClause });
          gen.if(schValid, validateClause("then", ifClause), validateClause("else", ifClause));
        } else if (hasThen) {
          gen.if(schValid, validateClause("then"));
        } else {
          gen.if((0, codegen_1.not)(schValid), validateClause("else"));
        }
        cxt.pass(valid, () => cxt.error(true));
        function validateIf() {
          const schCxt = cxt.subschema({
            keyword: "if",
            compositeRule: true,
            createErrors: false,
            allErrors: false
          }, schValid);
          cxt.mergeEvaluated(schCxt);
        }
        function validateClause(keyword, ifClause) {
          return () => {
            const schCxt = cxt.subschema({ keyword }, schValid);
            gen.assign(valid, schValid);
            cxt.mergeValidEvaluated(schCxt, valid);
            if (ifClause)
              gen.assign(ifClause, (0, codegen_1._)`${keyword}`);
            else
              cxt.setParams({ ifClause: keyword });
          };
        }
      }
    };
    function hasSchema(it, keyword) {
      const schema = it.schema[keyword];
      return schema !== void 0 && !(0, util_1.alwaysValidSchema)(it, schema);
    }
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/thenElse.js
var require_thenElse = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/thenElse.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: ["then", "else"],
      schemaType: ["object", "boolean"],
      code({ keyword, parentSchema, it }) {
        if (parentSchema.if === void 0)
          (0, util_1.checkStrictMode)(it, `"${keyword}" without "if" is ignored`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/index.js
var require_applicator = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var additionalItems_1 = require_additionalItems();
    var prefixItems_1 = require_prefixItems();
    var items_1 = require_items();
    var items2020_1 = require_items2020();
    var contains_1 = require_contains();
    var dependencies_1 = require_dependencies();
    var propertyNames_1 = require_propertyNames();
    var additionalProperties_1 = require_additionalProperties();
    var properties_1 = require_properties();
    var patternProperties_1 = require_patternProperties();
    var not_1 = require_not();
    var anyOf_1 = require_anyOf();
    var oneOf_1 = require_oneOf();
    var allOf_1 = require_allOf();
    var if_1 = require_if();
    var thenElse_1 = require_thenElse();
    function getApplicator(draft2020 = false) {
      const applicator = [
        // any
        not_1.default,
        anyOf_1.default,
        oneOf_1.default,
        allOf_1.default,
        if_1.default,
        thenElse_1.default,
        // object
        propertyNames_1.default,
        additionalProperties_1.default,
        dependencies_1.default,
        properties_1.default,
        patternProperties_1.default
      ];
      if (draft2020)
        applicator.push(prefixItems_1.default, items2020_1.default);
      else
        applicator.push(additionalItems_1.default, items_1.default);
      applicator.push(contains_1.default);
      return applicator;
    }
    exports.default = getApplicator;
  }
});

// node_modules/ajv/dist/vocabularies/format/format.js
var require_format = __commonJS({
  "node_modules/ajv/dist/vocabularies/format/format.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error2 = {
      message: ({ schemaCode }) => (0, codegen_1.str)`must match format "${schemaCode}"`,
      params: ({ schemaCode }) => (0, codegen_1._)`{format: ${schemaCode}}`
    };
    var def = {
      keyword: "format",
      type: ["number", "string"],
      schemaType: "string",
      $data: true,
      error: error2,
      code(cxt, ruleType) {
        const { gen, data, $data, schema, schemaCode, it } = cxt;
        const { opts, errSchemaPath, schemaEnv, self } = it;
        if (!opts.validateFormats)
          return;
        if ($data)
          validate$DataFormat();
        else
          validateFormat();
        function validate$DataFormat() {
          const fmts = gen.scopeValue("formats", {
            ref: self.formats,
            code: opts.code.formats
          });
          const fDef = gen.const("fDef", (0, codegen_1._)`${fmts}[${schemaCode}]`);
          const fType = gen.let("fType");
          const format = gen.let("format");
          gen.if((0, codegen_1._)`typeof ${fDef} == "object" && !(${fDef} instanceof RegExp)`, () => gen.assign(fType, (0, codegen_1._)`${fDef}.type || "string"`).assign(format, (0, codegen_1._)`${fDef}.validate`), () => gen.assign(fType, (0, codegen_1._)`"string"`).assign(format, fDef));
          cxt.fail$data((0, codegen_1.or)(unknownFmt(), invalidFmt()));
          function unknownFmt() {
            if (opts.strictSchema === false)
              return codegen_1.nil;
            return (0, codegen_1._)`${schemaCode} && !${format}`;
          }
          function invalidFmt() {
            const callFormat = schemaEnv.$async ? (0, codegen_1._)`(${fDef}.async ? await ${format}(${data}) : ${format}(${data}))` : (0, codegen_1._)`${format}(${data})`;
            const validData = (0, codegen_1._)`(typeof ${format} == "function" ? ${callFormat} : ${format}.test(${data}))`;
            return (0, codegen_1._)`${format} && ${format} !== true && ${fType} === ${ruleType} && !${validData}`;
          }
        }
        function validateFormat() {
          const formatDef = self.formats[schema];
          if (!formatDef) {
            unknownFormat();
            return;
          }
          if (formatDef === true)
            return;
          const [fmtType, format, fmtRef] = getFormat(formatDef);
          if (fmtType === ruleType)
            cxt.pass(validCondition());
          function unknownFormat() {
            if (opts.strictSchema === false) {
              self.logger.warn(unknownMsg());
              return;
            }
            throw new Error(unknownMsg());
            function unknownMsg() {
              return `unknown format "${schema}" ignored in schema at path "${errSchemaPath}"`;
            }
          }
          function getFormat(fmtDef) {
            const code = fmtDef instanceof RegExp ? (0, codegen_1.regexpCode)(fmtDef) : opts.code.formats ? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(schema)}` : void 0;
            const fmt = gen.scopeValue("formats", { key: schema, ref: fmtDef, code });
            if (typeof fmtDef == "object" && !(fmtDef instanceof RegExp)) {
              return [fmtDef.type || "string", fmtDef.validate, (0, codegen_1._)`${fmt}.validate`];
            }
            return ["string", fmtDef, fmt];
          }
          function validCondition() {
            if (typeof formatDef == "object" && !(formatDef instanceof RegExp) && formatDef.async) {
              if (!schemaEnv.$async)
                throw new Error("async format in sync schema");
              return (0, codegen_1._)`await ${fmtRef}(${data})`;
            }
            return typeof format == "function" ? (0, codegen_1._)`${fmtRef}(${data})` : (0, codegen_1._)`${fmtRef}.test(${data})`;
          }
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/format/index.js
var require_format2 = __commonJS({
  "node_modules/ajv/dist/vocabularies/format/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var format_1 = require_format();
    var format = [format_1.default];
    exports.default = format;
  }
});

// node_modules/ajv/dist/vocabularies/metadata.js
var require_metadata = __commonJS({
  "node_modules/ajv/dist/vocabularies/metadata.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.contentVocabulary = exports.metadataVocabulary = void 0;
    exports.metadataVocabulary = [
      "title",
      "description",
      "default",
      "deprecated",
      "readOnly",
      "writeOnly",
      "examples"
    ];
    exports.contentVocabulary = [
      "contentMediaType",
      "contentEncoding",
      "contentSchema"
    ];
  }
});

// node_modules/ajv/dist/vocabularies/draft7.js
var require_draft7 = __commonJS({
  "node_modules/ajv/dist/vocabularies/draft7.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var core_1 = require_core2();
    var validation_1 = require_validation();
    var applicator_1 = require_applicator();
    var format_1 = require_format2();
    var metadata_1 = require_metadata();
    var draft7Vocabularies = [
      core_1.default,
      validation_1.default,
      (0, applicator_1.default)(),
      format_1.default,
      metadata_1.metadataVocabulary,
      metadata_1.contentVocabulary
    ];
    exports.default = draft7Vocabularies;
  }
});

// node_modules/ajv/dist/vocabularies/discriminator/types.js
var require_types = __commonJS({
  "node_modules/ajv/dist/vocabularies/discriminator/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DiscrError = void 0;
    var DiscrError;
    (function(DiscrError2) {
      DiscrError2["Tag"] = "tag";
      DiscrError2["Mapping"] = "mapping";
    })(DiscrError || (exports.DiscrError = DiscrError = {}));
  }
});

// node_modules/ajv/dist/vocabularies/discriminator/index.js
var require_discriminator = __commonJS({
  "node_modules/ajv/dist/vocabularies/discriminator/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var types_1 = require_types();
    var compile_1 = require_compile();
    var ref_error_1 = require_ref_error();
    var util_1 = require_util();
    var error2 = {
      message: ({ params: { discrError, tagName } }) => discrError === types_1.DiscrError.Tag ? `tag "${tagName}" must be string` : `value of tag "${tagName}" must be in oneOf`,
      params: ({ params: { discrError, tag, tagName } }) => (0, codegen_1._)`{error: ${discrError}, tag: ${tagName}, tagValue: ${tag}}`
    };
    var def = {
      keyword: "discriminator",
      type: "object",
      schemaType: "object",
      error: error2,
      code(cxt) {
        const { gen, data, schema, parentSchema, it } = cxt;
        const { oneOf } = parentSchema;
        if (!it.opts.discriminator) {
          throw new Error("discriminator: requires discriminator option");
        }
        const tagName = schema.propertyName;
        if (typeof tagName != "string")
          throw new Error("discriminator: requires propertyName");
        if (schema.mapping)
          throw new Error("discriminator: mapping is not supported");
        if (!oneOf)
          throw new Error("discriminator: requires oneOf keyword");
        const valid = gen.let("valid", false);
        const tag = gen.const("tag", (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(tagName)}`);
        gen.if((0, codegen_1._)`typeof ${tag} == "string"`, () => validateMapping(), () => cxt.error(false, { discrError: types_1.DiscrError.Tag, tag, tagName }));
        cxt.ok(valid);
        function validateMapping() {
          const mapping = getMapping();
          gen.if(false);
          for (const tagValue in mapping) {
            gen.elseIf((0, codegen_1._)`${tag} === ${tagValue}`);
            gen.assign(valid, applyTagSchema(mapping[tagValue]));
          }
          gen.else();
          cxt.error(false, { discrError: types_1.DiscrError.Mapping, tag, tagName });
          gen.endIf();
        }
        function applyTagSchema(schemaProp) {
          const _valid = gen.name("valid");
          const schCxt = cxt.subschema({ keyword: "oneOf", schemaProp }, _valid);
          cxt.mergeEvaluated(schCxt, codegen_1.Name);
          return _valid;
        }
        function getMapping() {
          var _a;
          const oneOfMapping = {};
          const topRequired = hasRequired(parentSchema);
          let tagRequired = true;
          for (let i = 0; i < oneOf.length; i++) {
            let sch = oneOf[i];
            if ((sch === null || sch === void 0 ? void 0 : sch.$ref) && !(0, util_1.schemaHasRulesButRef)(sch, it.self.RULES)) {
              const ref = sch.$ref;
              sch = compile_1.resolveRef.call(it.self, it.schemaEnv.root, it.baseId, ref);
              if (sch instanceof compile_1.SchemaEnv)
                sch = sch.schema;
              if (sch === void 0)
                throw new ref_error_1.default(it.opts.uriResolver, it.baseId, ref);
            }
            const propSch = (_a = sch === null || sch === void 0 ? void 0 : sch.properties) === null || _a === void 0 ? void 0 : _a[tagName];
            if (typeof propSch != "object") {
              throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${tagName}"`);
            }
            tagRequired = tagRequired && (topRequired || hasRequired(sch));
            addMappings(propSch, i);
          }
          if (!tagRequired)
            throw new Error(`discriminator: "${tagName}" must be required`);
          return oneOfMapping;
          function hasRequired({ required: required2 }) {
            return Array.isArray(required2) && required2.includes(tagName);
          }
          function addMappings(sch, i) {
            if (sch.const) {
              addMapping(sch.const, i);
            } else if (sch.enum) {
              for (const tagValue of sch.enum) {
                addMapping(tagValue, i);
              }
            } else {
              throw new Error(`discriminator: "properties/${tagName}" must have "const" or "enum"`);
            }
          }
          function addMapping(tagValue, i) {
            if (typeof tagValue != "string" || tagValue in oneOfMapping) {
              throw new Error(`discriminator: "${tagName}" values must be unique strings`);
            }
            oneOfMapping[tagValue] = i;
          }
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/refs/json-schema-draft-07.json
var require_json_schema_draft_07 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-draft-07.json"(exports, module) {
    module.exports = {
      $schema: "http://json-schema.org/draft-07/schema#",
      $id: "http://json-schema.org/draft-07/schema#",
      title: "Core schema meta-schema",
      definitions: {
        schemaArray: {
          type: "array",
          minItems: 1,
          items: { $ref: "#" }
        },
        nonNegativeInteger: {
          type: "integer",
          minimum: 0
        },
        nonNegativeIntegerDefault0: {
          allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }]
        },
        simpleTypes: {
          enum: ["array", "boolean", "integer", "null", "number", "object", "string"]
        },
        stringArray: {
          type: "array",
          items: { type: "string" },
          uniqueItems: true,
          default: []
        }
      },
      type: ["object", "boolean"],
      properties: {
        $id: {
          type: "string",
          format: "uri-reference"
        },
        $schema: {
          type: "string",
          format: "uri"
        },
        $ref: {
          type: "string",
          format: "uri-reference"
        },
        $comment: {
          type: "string"
        },
        title: {
          type: "string"
        },
        description: {
          type: "string"
        },
        default: true,
        readOnly: {
          type: "boolean",
          default: false
        },
        examples: {
          type: "array",
          items: true
        },
        multipleOf: {
          type: "number",
          exclusiveMinimum: 0
        },
        maximum: {
          type: "number"
        },
        exclusiveMaximum: {
          type: "number"
        },
        minimum: {
          type: "number"
        },
        exclusiveMinimum: {
          type: "number"
        },
        maxLength: { $ref: "#/definitions/nonNegativeInteger" },
        minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
        pattern: {
          type: "string",
          format: "regex"
        },
        additionalItems: { $ref: "#" },
        items: {
          anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }],
          default: true
        },
        maxItems: { $ref: "#/definitions/nonNegativeInteger" },
        minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
        uniqueItems: {
          type: "boolean",
          default: false
        },
        contains: { $ref: "#" },
        maxProperties: { $ref: "#/definitions/nonNegativeInteger" },
        minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
        required: { $ref: "#/definitions/stringArray" },
        additionalProperties: { $ref: "#" },
        definitions: {
          type: "object",
          additionalProperties: { $ref: "#" },
          default: {}
        },
        properties: {
          type: "object",
          additionalProperties: { $ref: "#" },
          default: {}
        },
        patternProperties: {
          type: "object",
          additionalProperties: { $ref: "#" },
          propertyNames: { format: "regex" },
          default: {}
        },
        dependencies: {
          type: "object",
          additionalProperties: {
            anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }]
          }
        },
        propertyNames: { $ref: "#" },
        const: true,
        enum: {
          type: "array",
          items: true,
          minItems: 1,
          uniqueItems: true
        },
        type: {
          anyOf: [
            { $ref: "#/definitions/simpleTypes" },
            {
              type: "array",
              items: { $ref: "#/definitions/simpleTypes" },
              minItems: 1,
              uniqueItems: true
            }
          ]
        },
        format: { type: "string" },
        contentMediaType: { type: "string" },
        contentEncoding: { type: "string" },
        if: { $ref: "#" },
        then: { $ref: "#" },
        else: { $ref: "#" },
        allOf: { $ref: "#/definitions/schemaArray" },
        anyOf: { $ref: "#/definitions/schemaArray" },
        oneOf: { $ref: "#/definitions/schemaArray" },
        not: { $ref: "#" }
      },
      default: true
    };
  }
});

// node_modules/ajv/dist/ajv.js
var require_ajv = __commonJS({
  "node_modules/ajv/dist/ajv.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MissingRefError = exports.ValidationError = exports.CodeGen = exports.Name = exports.nil = exports.stringify = exports.str = exports._ = exports.KeywordCxt = exports.Ajv = void 0;
    var core_1 = require_core();
    var draft7_1 = require_draft7();
    var discriminator_1 = require_discriminator();
    var draft7MetaSchema = require_json_schema_draft_07();
    var META_SUPPORT_DATA = ["/properties"];
    var META_SCHEMA_ID = "http://json-schema.org/draft-07/schema";
    var Ajv = class extends core_1.default {
      _addVocabularies() {
        super._addVocabularies();
        draft7_1.default.forEach((v) => this.addVocabulary(v));
        if (this.opts.discriminator)
          this.addKeyword(discriminator_1.default);
      }
      _addDefaultMetaSchema() {
        super._addDefaultMetaSchema();
        if (!this.opts.meta)
          return;
        const metaSchema = this.opts.$data ? this.$dataMetaSchema(draft7MetaSchema, META_SUPPORT_DATA) : draft7MetaSchema;
        this.addMetaSchema(metaSchema, META_SCHEMA_ID, false);
        this.refs["http://json-schema.org/schema"] = META_SCHEMA_ID;
      }
      defaultMeta() {
        return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(META_SCHEMA_ID) ? META_SCHEMA_ID : void 0);
      }
    };
    exports.Ajv = Ajv;
    module.exports = exports = Ajv;
    module.exports.Ajv = Ajv;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Ajv;
    var validate_1 = require_validate();
    Object.defineProperty(exports, "KeywordCxt", { enumerable: true, get: function() {
      return validate_1.KeywordCxt;
    } });
    var codegen_1 = require_codegen();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return codegen_1._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return codegen_1.str;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return codegen_1.stringify;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return codegen_1.nil;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return codegen_1.Name;
    } });
    Object.defineProperty(exports, "CodeGen", { enumerable: true, get: function() {
      return codegen_1.CodeGen;
    } });
    var validation_error_1 = require_validation_error();
    Object.defineProperty(exports, "ValidationError", { enumerable: true, get: function() {
      return validation_error_1.default;
    } });
    var ref_error_1 = require_ref_error();
    Object.defineProperty(exports, "MissingRefError", { enumerable: true, get: function() {
      return ref_error_1.default;
    } });
  }
});

// node_modules/ajv-formats/dist/formats.js
var require_formats = __commonJS({
  "node_modules/ajv-formats/dist/formats.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatNames = exports.fastFormats = exports.fullFormats = void 0;
    function fmtDef(validate, compare) {
      return { validate, compare };
    }
    exports.fullFormats = {
      // date: http://tools.ietf.org/html/rfc3339#section-5.6
      date: fmtDef(date3, compareDate),
      // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
      time: fmtDef(getTime(true), compareTime),
      "date-time": fmtDef(getDateTime(true), compareDateTime),
      "iso-time": fmtDef(getTime(), compareIsoTime),
      "iso-date-time": fmtDef(getDateTime(), compareIsoDateTime),
      // duration: https://tools.ietf.org/html/rfc3339#appendix-A
      duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
      uri,
      "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
      // uri-template: https://tools.ietf.org/html/rfc6570
      "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
      // For the source: https://gist.github.com/dperini/729294
      // For test cases: https://mathiasbynens.be/demo/url-regex
      url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
      email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
      hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
      // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
      ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
      ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
      regex,
      // uuid: http://tools.ietf.org/html/rfc4122
      uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
      // JSON-pointer: https://tools.ietf.org/html/rfc6901
      // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
      "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
      "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
      // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
      "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
      // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
      // byte: https://github.com/miguelmota/is-base64
      byte,
      // signed 32 bit integer
      int32: { type: "number", validate: validateInt32 },
      // signed 64 bit integer
      int64: { type: "number", validate: validateInt64 },
      // C-type float
      float: { type: "number", validate: validateNumber },
      // C-type double
      double: { type: "number", validate: validateNumber },
      // hint to the UI to hide input strings
      password: true,
      // unchecked string payload
      binary: true
    };
    exports.fastFormats = {
      ...exports.fullFormats,
      date: fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, compareDate),
      time: fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareTime),
      "date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareDateTime),
      "iso-time": fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoTime),
      "iso-date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoDateTime),
      // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
      uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
      "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
      // email (sources from jsen validator):
      // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
      // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
      email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
    };
    exports.formatNames = Object.keys(exports.fullFormats);
    function isLeapYear(year) {
      return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }
    var DATE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
    var DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function date3(str) {
      const matches = DATE.exec(str);
      if (!matches)
        return false;
      const year = +matches[1];
      const month = +matches[2];
      const day = +matches[3];
      return month >= 1 && month <= 12 && day >= 1 && day <= (month === 2 && isLeapYear(year) ? 29 : DAYS[month]);
    }
    function compareDate(d1, d2) {
      if (!(d1 && d2))
        return void 0;
      if (d1 > d2)
        return 1;
      if (d1 < d2)
        return -1;
      return 0;
    }
    var TIME = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
    function getTime(strictTimeZone) {
      return function time3(str) {
        const matches = TIME.exec(str);
        if (!matches)
          return false;
        const hr = +matches[1];
        const min = +matches[2];
        const sec = +matches[3];
        const tz = matches[4];
        const tzSign = matches[5] === "-" ? -1 : 1;
        const tzH = +(matches[6] || 0);
        const tzM = +(matches[7] || 0);
        if (tzH > 23 || tzM > 59 || strictTimeZone && !tz)
          return false;
        if (hr <= 23 && min <= 59 && sec < 60)
          return true;
        const utcMin = min - tzM * tzSign;
        const utcHr = hr - tzH * tzSign - (utcMin < 0 ? 1 : 0);
        return (utcHr === 23 || utcHr === -1) && (utcMin === 59 || utcMin === -1) && sec < 61;
      };
    }
    function compareTime(s1, s2) {
      if (!(s1 && s2))
        return void 0;
      const t1 = (/* @__PURE__ */ new Date("2020-01-01T" + s1)).valueOf();
      const t2 = (/* @__PURE__ */ new Date("2020-01-01T" + s2)).valueOf();
      if (!(t1 && t2))
        return void 0;
      return t1 - t2;
    }
    function compareIsoTime(t1, t2) {
      if (!(t1 && t2))
        return void 0;
      const a1 = TIME.exec(t1);
      const a2 = TIME.exec(t2);
      if (!(a1 && a2))
        return void 0;
      t1 = a1[1] + a1[2] + a1[3];
      t2 = a2[1] + a2[2] + a2[3];
      if (t1 > t2)
        return 1;
      if (t1 < t2)
        return -1;
      return 0;
    }
    var DATE_TIME_SEPARATOR = /t|\s/i;
    function getDateTime(strictTimeZone) {
      const time3 = getTime(strictTimeZone);
      return function date_time(str) {
        const dateTime = str.split(DATE_TIME_SEPARATOR);
        return dateTime.length === 2 && date3(dateTime[0]) && time3(dateTime[1]);
      };
    }
    function compareDateTime(dt1, dt2) {
      if (!(dt1 && dt2))
        return void 0;
      const d1 = new Date(dt1).valueOf();
      const d2 = new Date(dt2).valueOf();
      if (!(d1 && d2))
        return void 0;
      return d1 - d2;
    }
    function compareIsoDateTime(dt1, dt2) {
      if (!(dt1 && dt2))
        return void 0;
      const [d1, t1] = dt1.split(DATE_TIME_SEPARATOR);
      const [d2, t2] = dt2.split(DATE_TIME_SEPARATOR);
      const res = compareDate(d1, d2);
      if (res === void 0)
        return void 0;
      return res || compareTime(t1, t2);
    }
    var NOT_URI_FRAGMENT = /\/|:/;
    var URI = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
    function uri(str) {
      return NOT_URI_FRAGMENT.test(str) && URI.test(str);
    }
    var BYTE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
    function byte(str) {
      BYTE.lastIndex = 0;
      return BYTE.test(str);
    }
    var MIN_INT32 = -(2 ** 31);
    var MAX_INT32 = 2 ** 31 - 1;
    function validateInt32(value) {
      return Number.isInteger(value) && value <= MAX_INT32 && value >= MIN_INT32;
    }
    function validateInt64(value) {
      return Number.isInteger(value);
    }
    function validateNumber() {
      return true;
    }
    var Z_ANCHOR = /[^\\]\\Z/;
    function regex(str) {
      if (Z_ANCHOR.test(str))
        return false;
      try {
        new RegExp(str);
        return true;
      } catch (e) {
        return false;
      }
    }
  }
});

// node_modules/ajv-formats/dist/limit.js
var require_limit = __commonJS({
  "node_modules/ajv-formats/dist/limit.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatLimitDefinition = void 0;
    var ajv_1 = require_ajv();
    var codegen_1 = require_codegen();
    var ops = codegen_1.operators;
    var KWDs = {
      formatMaximum: { okStr: "<=", ok: ops.LTE, fail: ops.GT },
      formatMinimum: { okStr: ">=", ok: ops.GTE, fail: ops.LT },
      formatExclusiveMaximum: { okStr: "<", ok: ops.LT, fail: ops.GTE },
      formatExclusiveMinimum: { okStr: ">", ok: ops.GT, fail: ops.LTE }
    };
    var error2 = {
      message: ({ keyword, schemaCode }) => (0, codegen_1.str)`should be ${KWDs[keyword].okStr} ${schemaCode}`,
      params: ({ keyword, schemaCode }) => (0, codegen_1._)`{comparison: ${KWDs[keyword].okStr}, limit: ${schemaCode}}`
    };
    exports.formatLimitDefinition = {
      keyword: Object.keys(KWDs),
      type: "string",
      schemaType: "string",
      $data: true,
      error: error2,
      code(cxt) {
        const { gen, data, schemaCode, keyword, it } = cxt;
        const { opts, self } = it;
        if (!opts.validateFormats)
          return;
        const fCxt = new ajv_1.KeywordCxt(it, self.RULES.all.format.definition, "format");
        if (fCxt.$data)
          validate$DataFormat();
        else
          validateFormat();
        function validate$DataFormat() {
          const fmts = gen.scopeValue("formats", {
            ref: self.formats,
            code: opts.code.formats
          });
          const fmt = gen.const("fmt", (0, codegen_1._)`${fmts}[${fCxt.schemaCode}]`);
          cxt.fail$data((0, codegen_1.or)((0, codegen_1._)`typeof ${fmt} != "object"`, (0, codegen_1._)`${fmt} instanceof RegExp`, (0, codegen_1._)`typeof ${fmt}.compare != "function"`, compareCode(fmt)));
        }
        function validateFormat() {
          const format = fCxt.schema;
          const fmtDef = self.formats[format];
          if (!fmtDef || fmtDef === true)
            return;
          if (typeof fmtDef != "object" || fmtDef instanceof RegExp || typeof fmtDef.compare != "function") {
            throw new Error(`"${keyword}": format "${format}" does not define "compare" function`);
          }
          const fmt = gen.scopeValue("formats", {
            key: format,
            ref: fmtDef,
            code: opts.code.formats ? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(format)}` : void 0
          });
          cxt.fail$data(compareCode(fmt));
        }
        function compareCode(fmt) {
          return (0, codegen_1._)`${fmt}.compare(${data}, ${schemaCode}) ${KWDs[keyword].fail} 0`;
        }
      },
      dependencies: ["format"]
    };
    var formatLimitPlugin = (ajv) => {
      ajv.addKeyword(exports.formatLimitDefinition);
      return ajv;
    };
    exports.default = formatLimitPlugin;
  }
});

// node_modules/ajv-formats/dist/index.js
var require_dist = __commonJS({
  "node_modules/ajv-formats/dist/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var formats_1 = require_formats();
    var limit_1 = require_limit();
    var codegen_1 = require_codegen();
    var fullName = new codegen_1.Name("fullFormats");
    var fastName = new codegen_1.Name("fastFormats");
    var formatsPlugin = (ajv, opts = { keywords: true }) => {
      if (Array.isArray(opts)) {
        addFormats(ajv, opts, formats_1.fullFormats, fullName);
        return ajv;
      }
      const [formats, exportName] = opts.mode === "fast" ? [formats_1.fastFormats, fastName] : [formats_1.fullFormats, fullName];
      const list = opts.formats || formats_1.formatNames;
      addFormats(ajv, list, formats, exportName);
      if (opts.keywords)
        (0, limit_1.default)(ajv);
      return ajv;
    };
    formatsPlugin.get = (name, mode = "full") => {
      const formats = mode === "fast" ? formats_1.fastFormats : formats_1.fullFormats;
      const f = formats[name];
      if (!f)
        throw new Error(`Unknown format "${name}"`);
      return f;
    };
    function addFormats(ajv, list, fs22, exportName) {
      var _a;
      var _b;
      (_a = (_b = ajv.opts.code).formats) !== null && _a !== void 0 ? _a : _b.formats = (0, codegen_1._)`require("ajv-formats/dist/formats").${exportName}`;
      for (const f of list)
        ajv.addFormat(f, fs22[f]);
    }
    module.exports = exports = formatsPlugin;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = formatsPlugin;
  }
});

// adapters/codex/hook-dispatch.mjs
import fs21 from "node:fs";
import path28 from "node:path";
import { fileURLToPath as fileURLToPath4 } from "node:url";

// packages/core/src/protocol.js
import fs from "node:fs";
import path from "node:path";
var MANIFEST_FILE_V4 = ".ledger-memory.json";
var MANIFEST_FILE_LEGACY = ".dsh-ledger.json";
var MANIFEST_CANDIDATES = [MANIFEST_FILE_V4, MANIFEST_FILE_LEGACY];
var PROTOCOL_V5 = 5;
var PROTOCOL_V4 = 4;
var PROTOCOL_V3 = 3;
var PROTOCOL_V2 = 2;
var CORE_VERSION = "3.2.0";
function findManifestFile(projectRoot) {
  if (!projectRoot || typeof projectRoot !== "string") return null;
  for (const fileName of MANIFEST_CANDIDATES) {
    const absPath = path.join(projectRoot, fileName);
    if (fs.existsSync(absPath)) {
      return { fileName, absPath, isV4File: fileName === MANIFEST_FILE_V4 };
    }
  }
  return null;
}
function hasAnyManifest(projectRoot) {
  return Boolean(findManifestFile(projectRoot));
}
function protocolVersionOf(manifest, manifestFileName = null) {
  if (!manifest || typeof manifest !== "object") return 0;
  if (Number(manifest.protocolVersion) >= PROTOCOL_V4) return Number(manifest.protocolVersion);
  if (manifestFileName === MANIFEST_FILE_V4 || manifest._manifestFile === MANIFEST_FILE_V4) {
    return PROTOCOL_V4;
  }
  if (Number(manifest.protocolVersion) === PROTOCOL_V3 || manifest.memoryRoot) {
    return PROTOCOL_V3;
  }
  return PROTOCOL_V2;
}
function manifestFileNameOf(manifest, projectRoot = null) {
  if (MANIFEST_CANDIDATES.includes(manifest?._manifestFile)) return manifest._manifestFile;
  if (projectRoot) {
    const found = findManifestFile(projectRoot);
    if (found) return found.fileName;
  }
  return MANIFEST_FILE_V4;
}
function fingerprintBrandOf(manifest, projectRoot = null) {
  const fn = manifest?._manifestFile || (projectRoot ? findManifestFile(projectRoot)?.fileName : null);
  if (fn === MANIFEST_FILE_LEGACY) return "v3";
  return protocolVersionOf(manifest, fn) >= PROTOCOL_V4 ? "v4" : "v3";
}

// packages/core/src/utils.js
import fs2 from "node:fs";
import path2 from "node:path";
import os from "node:os";
import crypto2 from "node:crypto";
function formatLocalTime(date3 = /* @__PURE__ */ new Date(), withSeconds = false) {
  const d = date3 instanceof Date ? date3 : new Date(date3);
  const pad = (n) => String(n).padStart(2, "0");
  const base = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return withSeconds ? `${base}:${pad(d.getSeconds())}` : base;
}
function formatTimeAgo(tsMs, nowMs = Date.now()) {
  const diff = Math.max(0, Math.floor((nowMs - tsMs) / 1e3));
  if (diff < 60) return `${diff} \u79D2\u524D`;
  const mins = Math.floor(diff / 60);
  if (mins < 60) return `${mins} \u5206\u949F\u524D`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} \u5C0F\u65F6\u524D`;
  const days = Math.floor(hours / 24);
  return `${days} \u5929\u524D`;
}
function shaHex(text, len = 16) {
  return crypto2.createHash("sha256").update(String(text ?? ""), "utf8").digest("hex").slice(0, len);
}
function computeEtag(text) {
  return `W/"${shaHex(text, 16)}"`;
}
function fnv1a(str) {
  let h = 2166136261;
  const s = String(str ?? "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
function isAbsoluteAnywhere(p) {
  if (typeof p !== "string" || !p) return false;
  return path2.isAbsolute(p) || /^[A-Za-z]:[\\/]/.test(p) || p.startsWith("\\\\") || p.startsWith("/");
}
function resolveRealSafe(targetPath) {
  const abs = path2.resolve(targetPath);
  try {
    return fs2.realpathSync(abs);
  } catch {
    const parts = [];
    let cur = abs;
    while (true) {
      const parent = path2.dirname(cur);
      if (parent === cur) return abs;
      parts.unshift(path2.basename(cur));
      cur = parent;
      try {
        const realBase = fs2.realpathSync(cur);
        return path2.join(realBase, ...parts);
      } catch {
      }
    }
  }
}
function isUnderReal(baseDir, targetPath) {
  const realBase = resolveRealSafe(baseDir);
  const realTarget = resolveRealSafe(targetPath);
  const rel = path2.relative(realBase, realTarget);
  if (rel === "") return true;
  return !rel.startsWith("..") && !path2.isAbsolute(rel);
}
function ensureDir(dirPath, { mode } = {}) {
  fs2.mkdirSync(dirPath, mode !== void 0 ? { recursive: true, mode } : { recursive: true });
}
function writeFileAtomic(filePath, content, { mode } = {}) {
  ensureDir(path2.dirname(filePath));
  const tmpPath = `${filePath}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  try {
    fs2.writeFileSync(tmpPath, content, mode !== void 0 ? { encoding: "utf8", mode } : "utf8");
    try {
      fs2.renameSync(tmpPath, filePath);
    } catch {
      fs2.writeFileSync(filePath, content, mode !== void 0 ? { encoding: "utf8", mode } : "utf8");
      try {
        fs2.unlinkSync(tmpPath);
      } catch {
      }
    }
    if (mode !== void 0 && process.platform !== "win32") {
      try {
        fs2.chmodSync(filePath, mode);
      } catch {
      }
    }
  } catch (err) {
    try {
      if (fs2.existsSync(tmpPath)) fs2.unlinkSync(tmpPath);
    } catch {
    }
    throw err;
  }
}
function readJsonSafe(filePath, fallback = null) {
  try {
    const raw = fs2.readFileSync(filePath, "utf8");
    return JSON.parse(raw.replace(/^\uFEFF/, ""));
  } catch {
    return fallback;
  }
}
function writeJsonAtomic(filePath, data, opts = {}) {
  writeFileAtomic(filePath, JSON.stringify(data, null, 2) + "\n", opts);
}
function readTextSafe(filePath) {
  try {
    return fs2.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}
function getLedgerMemoryHome() {
  const fromEnv = process.env.LEDGER_MEMORY_HOME || process.env.AGY_LEDGER_DATA_DIR || process.env.PLUGIN_DATA;
  const dir = fromEnv && fromEnv.trim() ? path2.resolve(fromEnv.trim()) : path2.join(os.homedir(), ".ledger-memory");
  ensureDir(dir);
  return dir;
}
function getPluginDataDir() {
  return getLedgerMemoryHome();
}
function normalizeSessionKey(conversationId, platform = null) {
  const cid = String(conversationId || "default").trim() || "default";
  if (!platform) return cid;
  const p = String(platform).trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return p && !cid.startsWith(`${p}:`) ? `${p}:${cid}` : cid;
}
var SLEEP_BUF = typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
function sleepSyncSafe(ms) {
  const clamped = Math.max(1, Math.min(200, Math.floor(ms)));
  if (SLEEP_BUF && typeof Atomics?.wait === "function") {
    Atomics.wait(SLEEP_BUF, 0, 0, clamped);
    return;
  }
  const waitUntil = Date.now() + clamped;
  while (Date.now() < waitUntil) {
  }
}
function tryAcquireLockFile(lockPath, staleMs) {
  try {
    const fd = fs2.openSync(lockPath, "wx");
    try {
      fs2.writeSync(fd, JSON.stringify({ pid: process.pid, ts: Date.now() }));
    } finally {
      fs2.closeSync(fd);
    }
    return { acquired: true, fatal: null };
  } catch (err) {
    if (err?.code !== "EEXIST") {
      return { acquired: false, fatal: err };
    }
    try {
      const stat = fs2.statSync(lockPath);
      if (Date.now() - stat.mtimeMs > staleMs) {
        fs2.unlinkSync(lockPath);
      }
    } catch {
    }
    return { acquired: false, fatal: null };
  }
}
function releaseLockFile(lockPath) {
  try {
    fs2.unlinkSync(lockPath);
  } catch {
  }
}
function withFileLock(lockName, fn, { timeoutMs = 1500, staleMs = 15e3, failOpen = false } = {}) {
  const safeName = String(lockName || "global").replace(/[^a-zA-Z0-9_.-]/g, "_");
  const lockDir = path2.join(getLedgerMemoryHome(), ".locks");
  ensureDir(lockDir);
  const lockPath = path2.join(lockDir, `${safeName}.lock`);
  const deadline = Date.now() + timeoutMs;
  let acquired = false;
  let fatalErr = null;
  while (Date.now() <= deadline) {
    const attempt = tryAcquireLockFile(lockPath, staleMs);
    if (attempt.acquired) {
      acquired = true;
      break;
    }
    if (attempt.fatal) {
      fatalErr = attempt.fatal;
      break;
    }
    const jitter = 8 + Math.floor(Math.random() * 14);
    sleepSyncSafe(jitter);
  }
  if (!acquired && !failOpen) {
    const err = new Error(
      fatalErr ? `\u6587\u4EF6\u9501 [${safeName}] \u83B7\u53D6\u5F02\u5E38\uFF1A${fatalErr.message}` : `\u6587\u4EF6\u9501 [${safeName}] \u83B7\u53D6\u8D85\u65F6\uFF08>${timeoutMs}ms\uFF09\uFF0C\u4E3A\u9632\u591A\u7AEF\u7ADE\u6001\u8986\u76D6\u5DF2\u4E2D\u6B62\u5199\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002`
    );
    err.code = "LOCK_TIMEOUT";
    throw err;
  }
  try {
    return fn();
  } finally {
    if (acquired) releaseLockFile(lockPath);
  }
}
function normalizePathKey(p) {
  const resolved = resolveRealSafe(p).replace(/\\/g, "/").replace(/\/+$/, "");
  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
}
function countLines(text) {
  if (!text) return 0;
  return text.split(/\r?\n/).length;
}
function getArchiveSubdir(date3 = /* @__PURE__ */ new Date(), mode = "month") {
  const y = date3.getFullYear();
  const m = String(date3.getMonth() + 1).padStart(2, "0");
  if (mode === "iso") {
    const tmp = new Date(Date.UTC(date3.getFullYear(), date3.getMonth(), date3.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((tmp - yearStart) / 864e5 + 1) / 7);
    return `${y}-${m}/week${weekNo}`;
  }
  const weekOfMonth = Math.ceil(date3.getDate() / 7);
  return `${y}-${m}/week${weekOfMonth}`;
}

// packages/core/src/fingerprint.js
import fs4 from "node:fs";
import path4 from "node:path";
import crypto4 from "node:crypto";

// packages/core/src/v5-io.js
import fs3 from "node:fs";
import path3 from "node:path";

// packages/core/src/v5-codec.js
import crypto3 from "node:crypto";
var FP_VERSION = 1;
var FP_MARK = "<!-- dsh-ledger-fp:";
var FP_RE = /<!--\s*(?:dsh-ledger-fp|ledger-memory-fp):\s*v=(\d+)\s+kind=([a-z][a-z0-9_-]*)\s+project=([0-9a-f]{16})\s+key=(\S+?)\s+check=([0-9a-f]{8})\s+seal=([0-9a-f]{8})\s*-->/;
var FP_RE_LEGACY = /<!--\s*(?:dsh-ledger-fp|ledger-memory-fp):\s*v=(\d+)\s+kind=([a-z][a-z0-9_-]*)\s+project=([0-9a-f]{16})\s+key=(\S+?)\s+sha8=([0-9a-f]{8})\s*-->/;
function sha8Of(text) {
  return crypto3.createHash("sha256").update(text, "utf8").digest("hex").slice(0, 8);
}
function identityCheck(v, kind, project, key) {
  return sha8Of(`${v}|${kind}|${project}|${key}`);
}
var KIND_RE = /^[a-z][a-z0-9_-]*$/;
var PROJ_RE = /^[0-9a-f]{16}$/;
var SHA8_RE = /^[0-9a-f]{8}$/;
function decodeKey(enc) {
  return String(enc ?? "").replace(/%([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}
function keyIsSafe(key) {
  return typeof key === "string" && key !== "" && !/[\s<>]|-->|[\u0000-\u001f\u007f]/.test(key);
}
function renderFingerprintLine(f) {
  const v = Number.isFinite(f?.v) ? f.v : FP_VERSION;
  const kind = String(f?.kind ?? "");
  const project = String(f?.project ?? "");
  const key = String(f?.key ?? "-") || "-";
  if (!KIND_RE.test(kind)) throw new Error(`\u6307\u7EB9 kind \u975E\u6CD5: ${kind}`);
  if (!PROJ_RE.test(project)) throw new Error(`\u6307\u7EB9 project \u975E\u6CD5: ${project}`);
  if (!keyIsSafe(key)) throw new Error(`\u6307\u7EB9 key \u975E\u6CD5\uFF08\u542B\u7A7A\u767D/\u5C16\u62EC\u53F7/\u63A7\u5236\u5B57\u7B26\uFF09: ${key}`);
  const check2 = identityCheck(v, kind, project, key);
  const seal = SHA8_RE.test(String(f?.seal ?? "")) ? String(f.seal) : sha8Of("");
  const tag = f?.brand === "v4" ? "ledger-memory-fp" : "dsh-ledger-fp";
  return `<!-- ${tag}: v=${v} kind=${kind} project=${project} key=${key} check=${check2} seal=${seal} -->`;
}
function isFingerprintLine(line) {
  return typeof line === "string" && (line.includes(FP_MARK) || line.includes("<!-- ledger-memory-fp:"));
}
var INLINE_KEY = "([^\\s<>]+?)";
var INLINE_RE = new RegExp(`<!--(?:dsh-id|ledger-id):([0-9a-f]{16}):${INLINE_KEY}-->`);
var INLINE_MARK = "<!--dsh-id:";
function parseFingerprint(text, headLines = 8) {
  if (typeof text !== "string" || text === "") return { ok: false, reason: "\u7A7A\u6587\u672C" };
  const lines = text.split("\n", headLines);
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(FP_RE);
    if (m !== null) {
      const fp = {
        v: Number(m[1]),
        kind: m[2],
        project: m[3],
        key: m[4],
        check: m[5],
        seal: m[6],
        legacy: false
      };
      const want = identityCheck(fp.v, fp.kind, fp.project, fp.key);
      const checkOk = want === fp.check;
      return {
        ok: true,
        fp,
        checkOk,
        line: i,
        raw: m[0],
        ...checkOk ? {} : { warning: `\u8EAB\u4EFD\u81EA\u8BC1\u4F4D\u4E0D\u7B26\uFF08\u5B58 ${fp.check}\uFF0C\u5B9E\u7B97 ${want}\uFF09\u21D2 \u6307\u7EB9\u88AB\u6539\u574F\u8FC7` }
      };
    }
    const lm = lines[i].match(FP_RE_LEGACY);
    if (lm !== null) {
      const fp = {
        v: Number(lm[1]),
        kind: lm[2],
        project: lm[3],
        key: lm[4],
        check: null,
        seal: lm[5],
        legacy: true
      };
      return {
        ok: true,
        fp,
        checkOk: true,
        line: i,
        raw: lm[0],
        warning: "\u65E7\u683C\u5F0F\u6307\u7EB9\uFF08\u65E0 check \u4F4D\uFF09\uFF0C\u5EFA\u8BAE\u91CD\u5199\u5347\u7EA7"
      };
    }
  }
  return { ok: false, reason: "\u5934\u90E8\u65E0\u6307\u7EB9" };
}
function applyFingerprint(text, id, opts = {}) {
  const src = typeof text === "string" ? text : "";
  const strip = opts.strip === true;
  const hasBom = src.startsWith("\uFEFF");
  const bodyIn = hasBom ? src.slice(1) : src;
  const lines = bodyIn.split("\n");
  const kept = [];
  let removed = 0;
  for (const line2 of lines) {
    if (isFingerprintLine(line2)) {
      removed += 1;
      continue;
    }
    kept.push(line2);
  }
  const body = kept.join("\n");
  if (strip) return { text: hasBom ? `\uFEFF${body}` : body, removed, added: false };
  const seal = sha8Of(body);
  const line = renderFingerprintLine({
    kind: id?.kind,
    project: id?.project,
    key: id?.key,
    seal
  });
  const out = `${line}
${body}`;
  return { text: hasBom ? `\uFEFF${out}` : out, removed, added: true };
}
function verifySeal(text, parsed) {
  const p = parsed !== void 0 ? parsed : (() => {
    const r3 = readFingerprint3(text);
    return r3.ok === true ? r3 : parseFingerprint(text);
  })();
  if (p?.ok !== true) return { ok: false, reason: "\u65E0\u6307\u7EB9\u53EF\u6821\u9A8C" };
  const wantSeal = p?.fp?.seal ?? p?.seal;
  if (typeof wantSeal !== "string" || wantSeal === "") {
    return { ok: false, reason: "\u65E0\u5185\u5BB9\u6821\u9A8C\u4F4D\uFF08\u53EF\u80FD\u662F\u65E7\u683C\u5F0F\u6216\u4EC5\u5269\u884C\u5185\u4FE1\u6807\uFF09" };
  }
  const isLegacySingle = p?.fp !== void 0 && !Array.isArray(p?.sources) || Array.isArray(p?.sources) && p.sources.length === 1 && p.sources[0] === "legacy";
  if (Array.isArray(p?.seals) && p.seals.length >= 2) {
    for (const sItem of p.seals) {
      if (sItem.seal !== wantSeal) {
        return {
          ok: false,
          reason: `\u591A\u8F7D\u4F53\u5185\u5BB9\u6821\u9A8C\u4F4D\u4E0D\u4E00\u81F4\uFF08${p.seals.map((x) => `${x.src}:${x.seal}`).join(" vs ")}\uFF09\u21D2 \u6B63\u6587\u6216\u8F7D\u4F53\u88AB\u90E8\u5206\u6539\u8FC7`
        };
      }
    }
  }
  let stripped;
  if (isLegacySingle) {
    stripped = applyFingerprint(text, void 0, { strip: true }).text;
  } else {
    stripped = applyFingerprint3(text, void 0, { strip: true, forSeal: true }).text;
  }
  const body = stripped.startsWith("\uFEFF") ? stripped.slice(1) : stripped;
  const want = sha8Of(body);
  if (want !== wantSeal) {
    return { ok: false, reason: `\u5185\u5BB9\u6821\u9A8C\u4F4D\u4E0D\u7B26\uFF08\u5B58 ${wantSeal}\uFF0C\u5B9E ${want}\uFF09\u21D2 \u6B63\u6587\u88AB\u6539\u8FC7` };
  }
  return { ok: true };
}
function fpPayload(v, kind, project, key, check2, seal) {
  return `v=${v} kind=${kind} project=${project} key=${key} check=${check2} seal=${seal}`;
}
var PAYLOAD_RE = /v=(\d+)\s+kind=([a-z][a-z0-9_-]*)\s+project=([0-9a-f]{16})\s+key=(\S+?)\s+check=([0-9a-f]{8})\s+seal=([0-9a-f]{8})/;
function parsePayload(s) {
  const m = PAYLOAD_RE.exec(s ?? "");
  if (m === null) return null;
  return { v: Number(m[1]), kind: m[2], project: m[3], key: m[4], check: m[5], seal: m[6] };
}
function applyFingerprint3(text, id, opts = {}) {
  const src = typeof text === "string" ? text : "";
  const strip = opts.strip === true;
  const hasBom = src.startsWith("\uFEFF");
  let s = (hasBom ? src.slice(1) : src).replace(/\r\n/g, "\n");
  let removed = 0;
  const fmM = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(s);
  let fmInner = "";
  if (fmM !== null && fmM[1].split("\n").some((l) => {
    const t = l.trimStart();
    return t.startsWith("dsh-fp-front:") || t.startsWith("ledger-fp-front:");
  })) {
    fmInner = fmM[1];
    s = s.slice(fmM[0].length);
    removed += 1;
  }
  {
    const rawLines = s.split("\n");
    const fencedSet = computeFencedLineSetForFp(rawLines);
    const keptLines = [];
    const inlineWithSp = new RegExp(`[ \\t]?${INLINE_RE.source}`, "g");
    for (let idx = 0; idx < rawLines.length; idx += 1) {
      const l = rawLines[idx];
      if (fencedSet.has(idx)) {
        if (/^\s*(`{3,}|~{3,})/.test(l)) {
          keptLines.push(
            l.replace(inlineWithSp, () => {
              removed += 1;
              return "";
            })
          );
        } else {
          keptLines.push(l);
        }
        continue;
      }
      if (/^\[(?:dsh-fp-link|ledger-fp-link)\]:.*$/.test(l)) {
        removed += 1;
        continue;
      }
      if (/^\s*<!--\s*(?:dsh-ledger-fp|ledger-memory-fp):[\s\S]*?-->\s*$/.test(l)) {
        removed += 1;
        continue;
      }
      let nextL = l.replace(inlineWithSp, () => {
        removed += 1;
        return "";
      });
      keptLines.push(nextL);
    }
    s = keptLines.join("\n");
  }
  s = s.replace(/^\n+/, "").replace(/\s+$/, "");
  if (strip) {
    if (opts.forSeal === true) return { text: s, removed, added: false };
    const keep2 = fmInner.split("\n").filter((l) => {
      const t = l.trimStart();
      return l.trim() !== "" && !t.startsWith("dsh-fp-front:") && !t.startsWith("ledger-fp-front:");
    });
    const head = keep2.length > 0 ? `---
${keep2.join("\n")}
---
` : "";
    const out2 = `${head}${s}`;
    return { text: hasBom ? `\uFEFF${out2}` : out2, removed, added: false };
  }
  const v = Number.isFinite(id?.v) ? id.v : FP_VERSION;
  const kind = String(id?.kind ?? "");
  const project = String(id?.project ?? "");
  const key = String(id?.key ?? "-") || "-";
  if (!KIND_RE.test(kind)) throw new Error(`\u6307\u7EB9 kind \u975E\u6CD5: ${kind}`);
  if (!PROJ_RE.test(project)) throw new Error(`\u6307\u7EB9 project \u975E\u6CD5: ${project}`);
  if (!keyIsSafe(key)) throw new Error(`\u6307\u7EB9 key \u975E\u6CD5\uFF08\u542B\u7A7A\u767D/\u5C16\u62EC\u53F7/\u63A7\u5236\u5B57\u7B26\uFF09: ${key}`);
  const check2 = identityCheck(v, kind, project, key);
  const seal = sha8Of(s);
  const isV4Brand = opts.brand === "v4";
  const inlineTag = isV4Brand ? "ledger-id" : "dsh-id";
  const frontKey = isV4Brand ? "ledger-fp-front" : "dsh-fp-front";
  const linkKey = isV4Brand ? "ledger-fp-link" : "dsh-fp-link";
  const linkTag = isV4Brand ? "ledger-memory-fp" : "dsh-ledger-fp";
  const payload = fpPayload(v, kind, project, key, check2, seal);
  const lines = s.split("\n");
  const bodyFencedSet = computeFencedLineSetForFp(lines);
  let placed = false;
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].trim() === "" || bodyFencedSet.has(i)) continue;
    const mTrail = /[ \t]*$/.exec(lines[i]);
    const trail = mTrail === null ? "" : mTrail[0];
    const content = lines[i].slice(0, lines[i].length - trail.length);
    lines[i] = `${content} <!--${inlineTag}:${project}:${key}-->${trail}`;
    placed = true;
    break;
  }
  if (!placed) {
    for (let i = 0; i < lines.length; i += 1) {
      if (lines[i].trim() === "") continue;
      const mTrail = /[ \t]*$/.exec(lines[i]);
      const trail = mTrail === null ? "" : mTrail[0];
      const content = lines[i].slice(0, lines[i].length - trail.length);
      lines[i] = `${content} <!--${inlineTag}:${project}:${key}-->${trail}`;
      placed = true;
      break;
    }
  }
  let body = lines.join("\n");
  if (!placed) body = `<!--${inlineTag}:${project}:${key}-->`;
  const keep = fmInner.split("\n").filter((l) => {
    const t = l.trimStart();
    return l.trim() !== "" && !t.startsWith("dsh-fp-front:") && !t.startsWith("ledger-fp-front:");
  });
  const fmLines = [...keep, `${frontKey}: ${payload}`];
  const out = `---
${fmLines.join("\n")}
---
${body}

[${linkKey}]: ${linkTag} ${payload}
`;
  return { text: hasBom ? `\uFEFF${out}` : out, removed, added: true };
}
function computeFencedLineSetForFp(lines) {
  let bodyEnd = lines.length;
  while (bodyEnd > 0) {
    const tail = lines[bodyEnd - 1];
    if (tail.trim() === "" || /^\[(?:dsh-fp-link|ledger-fp-link)\]:\s*(?:dsh-ledger-fp|ledger-memory-fp)\b/.test(tail)) {
      bodyEnd -= 1;
    } else {
      break;
    }
  }
  const fenced = /* @__PURE__ */ new Set();
  let openFence = null;
  for (let i = 0; i < bodyEnd; i += 1) {
    const l = lines[i];
    if (openFence === null) {
      const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(l);
      if (m !== null && (m[1][0] !== "`" || !m[2].includes("`"))) {
        openFence = { ch: m[1][0], len: m[1].length };
        fenced.add(i);
      }
    } else {
      fenced.add(i);
      const closeRe = new RegExp(`^\\s*${openFence.ch}{${openFence.len},}\\s*$`);
      if (closeRe.test(l)) {
        openFence = null;
      }
    }
  }
  return fenced;
}
function stripFencedCodeForFp(s) {
  const lines = s.split("\n");
  const fencedSet = computeFencedLineSetForFp(lines);
  const inlineOnlyRe = new RegExp(INLINE_RE.source);
  const out = [];
  for (let i = 0; i < lines.length; i += 1) {
    const l = lines[i];
    if (fencedSet.has(i)) {
      const mInl = /^\s*(`{3,}|~{3,})/.test(l) ? inlineOnlyRe.exec(l) : null;
      out.push(mInl !== null ? mInl[0] : "");
      continue;
    }
    const stripped = l.replace(/`[^`\n]*`/g, (m) => " ".repeat(m.length));
    out.push(stripped);
  }
  return out.join("\n");
}
function readFingerprint3(text, opts = {}) {
  const t = (typeof text === "string" ? text : "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const found = [];
  const corrupt = [];
  const fmM = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(t);
  let afterFm = t;
  if (fmM !== null) {
    const line = fmM[1].split("\n").find((l) => {
      const s = l.trimStart();
      return s.startsWith("dsh-fp-front:") || s.startsWith("ledger-fp-front:");
    });
    if (line !== void 0) {
      const p = parsePayload(line.slice(line.indexOf(":") + 1));
      if (p !== null) found.push({ src: "frontmatter", id: p });
      else corrupt.push("frontmatter");
      afterFm = t.slice(fmM[0].length);
    }
  }
  const unfenced = stripFencedCodeForFp(afterFm);
  const lm = /^\[(?:dsh-fp-link|ledger-fp-link)\]:\s*(?:dsh-ledger-fp|ledger-memory-fp)(?:\s+(.*))?$/m.exec(unfenced);
  if (lm !== null) {
    const p = parsePayload(lm[1]);
    if (p !== null) found.push({ src: "link", id: p });
    else corrupt.push("link");
  }
  const im = INLINE_RE.exec(unfenced);
  if (im !== null) found.push({ src: "inline", id: { project: im[1], key: im[2] } });
  else if (unfenced.split("\n", 8).some((l) => (l.includes(INLINE_MARK) || l.includes("<!--ledger-id:")) && l.includes("-->"))) corrupt.push("inline");
  const om = FP_RE.exec(unfenced);
  if (om !== null) {
    found.push({ src: "legacy", id: { v: Number(om[1]), kind: om[2], project: om[3], key: om[4], check: om[5], seal: om[6] } });
  } else {
    const oml = FP_RE_LEGACY.exec(unfenced);
    if (oml !== null) {
      found.push({ src: "legacy", id: { v: Number(oml[1]), kind: oml[2], project: oml[3], key: oml[4], check: void 0, seal: oml[5] } });
    } else if (/<!--\s*(?:dsh-ledger-fp|ledger-memory-fp):[\s\S]*?-->/.test(unfenced)) {
      corrupt.push("legacy");
    }
  }
  if (corrupt.length > 0) {
    return {
      ok: false,
      reason: `\u8F7D\u4F53\u683C\u5F0F\u635F\u574F\u6216\u8EAB\u4EFD\u81EA\u8BC1\u4F4D\u4E0D\u7B26\uFF08${corrupt.join(" / ")}\uFF09\u21D2 \u6307\u7EB9\u88AB\u5916\u90E8\u6539\u574F\uFF0C\u62D2\u7EDD\u636E\u6B64\u8BA4\u8EAB\u4EFD`,
      corrupt,
      all: found
    };
  }
  if (found.length === 0) return { ok: false, reason: "\u4E09\u5904\u8F7D\u4F53\u90FD\u6CA1\u6709" };
  const full = found.filter((x) => x.id.kind !== void 0);
  if (full.length >= 2) {
    const ref2 = full[0].id;
    for (const x of full.slice(1)) {
      if (x.id.kind !== ref2.kind || x.id.project !== ref2.project || x.id.key !== ref2.key) {
        return {
          ok: false,
          reason: `\u591A\u8F7D\u4F53\u8EAB\u4EFD\u4E0D\u4E00\u81F4\uFF08${full.map((y) => `${y.src}:${y.id.kind}/${y.id.key}`).join(" vs ")}\uFF09`,
          all: found
        };
      }
    }
  }
  const inl = found.find((x) => x.src === "inline");
  const ref = full[0]?.id;
  if (inl !== void 0 && ref !== void 0 && (inl.id.project !== ref.project || inl.id.key !== ref.key)) {
    return {
      ok: false,
      reason: `\u884C\u5185\u4FE1\u6807\u4E0E\u5176\u5B83\u8F7D\u4F53\u4E0D\u4E00\u81F4\uFF08inline:${inl.id.key} vs ${ref.kind}/${ref.key}\uFF09`,
      all: found
    };
  }
  if (opts?.verifyCheck !== false) for (const x of found) {
    if (typeof x.id.check !== "string") continue;
    const want = identityCheck(x.id.v, x.id.kind, x.id.project, x.id.key);
    if (want !== x.id.check) {
      return {
        ok: false,
        reason: `\u8EAB\u4EFD\u81EA\u8BC1\u4F4D\u4E0D\u7B26\uFF08${x.src} \u5B58 ${x.id.check}\uFF0C\u5B9E\u7B97 ${want}\uFF09\u21D2 \u6307\u7EB9\u88AB\u5916\u90E8\u6539\u8FC7\uFF0C\u62D2\u7EDD\u636E\u6B64\u8BA4\u8EAB\u4EFD`,
        all: found
      };
    }
  }
  return {
    ok: true,
    id: ref ?? inl.id,
    sources: found.map((x) => x.src),
    seal: ref?.seal,
    seals: full.map((x) => ({ src: x.src, seal: x.id.seal })).filter((x) => typeof x.seal === "string")
  };
}

// packages/core/src/v5-io.js
var toGitRel = (root, file) => path3.relative(root, file).split(path3.sep).join("/");
var isUnderReal2 = (base, file) => ({ ok: isUnderReal(base, file) });
var readTextSafe2 = (file) => readTextSafe(file) ?? void 0;
function readLocalCard(file, info, kind) {
  try {
    if (!fs3.lstatSync(file).isFile()) return;
    const text = readTextSafe2(file);
    if (!text) return;
    const fp = readFingerprint3(text);
    if (!fp.ok) return fp.corrupt || fp.all ? void 0 : text;
    if (info?.manifest?.projectId && fp.id.project !== info.manifest.projectId) return;
    if (fp.id.kind && fp.id.kind !== kind) return;
    if (decodeKey(fp.id.key) !== path3.basename(file, ".md")) return;
    if (fp.seal && !verifySeal2(text, fp).ok) return;
    return text;
  } catch {
    return void 0;
  }
}
function verifySeal2(text, parsed = readFingerprint3(text)) {
  const result = verifySeal(text, parsed);
  if (result.ok || !parsed.ok || !parsed.seal || parsed.seals?.some((s) => s.seal !== parsed.seal)) return result;
  const body = applyFingerprint3(text, void 0, { strip: true }).text;
  return sha8Of(body + "\n") === parsed.seal ? { ok: true, legacyNewline: true } : result;
}
function writeFileAtomic2(file, text) {
  try {
    try {
      if (!fs3.lstatSync(file).isFile()) throw Error("Not a regular memory file");
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
    writeFileAtomic(file, text);
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: e.message };
  }
}

// packages/core/src/fingerprint.js
var FP_VERSION2 = 1;
var FP_MARK_V4 = "<!-- ledger-memory-fp:";
var FP_MARK_V3 = "<!-- dsh-ledger-fp:";
var KIND_RE2 = /^[a-z][a-z0-9_-]*$/;
var PROJ_RE2 = /^[0-9a-f]{16}$/;
var FP_FIELDS_PATTERN = "v=(\\d+)\\s+kind=([a-z][a-z0-9_-]*)\\s+project=([0-9a-f]{16})\\s+key=(\\S+?)\\s+check=([0-9a-f]{8})\\s+seal=([0-9a-f]{8})";
var FP_COMMENT_RE = new RegExp(`<!--\\s*(ledger-memory-fp|dsh-ledger-fp):\\s*${FP_FIELDS_PATTERN}\\s*-->`);
var FP_FRONT_RE = new RegExp(`^(ledger-fp-front|dsh-fp-front):\\s*${FP_FIELDS_PATTERN}\\s*$`, "m");
var FP_LINK_RE = new RegExp(
  `^\\s*\\[(ledger-fp-link|dsh-fp-link)\\]:\\s*(ledger-memory-fp|dsh-ledger-fp)\\s+${FP_FIELDS_PATTERN}\\s*$`,
  "m"
);
var FP_LEGACY_RE = /<!--\s*(?:ledger-memory-fp|dsh-ledger-fp):\s*v=(\d+)\s+kind=([a-z][a-z0-9_-]*)\s+project=([0-9a-f]{16})\s+key=(\S+?)\s+sha8=([0-9a-f]{8})\s*-->/;
var INLINE_RE2 = /<!--(ledger-id|dsh-id):([0-9a-f]{16}):([^\s<>]+?)-->/;
function sha8Of2(text) {
  return crypto4.createHash("sha256").update(String(text ?? ""), "utf8").digest("hex").slice(0, 8);
}
function identityCheck2(v, kind, project, key) {
  return sha8Of2(`${v}|${kind}|${project}|${key}`);
}
function encodeKey(raw) {
  let s = String(raw ?? "");
  s = s.replace(/%/g, "%25");
  s = s.replace(/ /g, "%20").replace(/</g, "%3C").replace(/>/g, "%3E");
  s = s.replace(/[\u0000-\u001f\u007f]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
  return s;
}
function decodeKey2(enc) {
  return String(enc ?? "").replace(/%([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}
function keyIsSafe2(key) {
  return typeof key === "string" && key !== "" && !/[\s<>]|-->|[\u0000-\u001f\u007f]/.test(key);
}
function resolveBrand(brand) {
  return brand === "v3" || brand === "dsh" ? "v3" : "v4";
}
function isFingerprintLine2(line) {
  if (typeof line !== "string") return false;
  return line.includes(FP_MARK_V4) || line.includes(FP_MARK_V3) || /^\s*(?:ledger-fp-front|dsh-fp-front):\s*v=\d+/.test(line) || /^\s*\[(?:ledger-fp-link|dsh-fp-link)\]:\s*(?:ledger-memory-fp|dsh-ledger-fp)\s/.test(line);
}
function stripFingerprints(rawText) {
  const src = String(rawText ?? "").replace(/^\uFEFF/, "");
  const body = applyFingerprint3(src, void 0, { strip: true }).text;
  return body && src.endsWith("\n") ? body + "\n" : body;
}
function stampFingerprint(rawText, meta) {
  const v = Number.isFinite(meta?.v) ? meta.v : FP_VERSION2;
  const kind = String(meta?.kind ?? "");
  const project = String(meta?.project ?? "");
  const encodedKey = encodeKey(meta?.key ?? "-");
  const brand = resolveBrand(meta?.brand);
  if (!KIND_RE2.test(kind)) throw new Error(`\u6307\u7EB9 kind \u975E\u6CD5: ${kind}`);
  if (!PROJ_RE2.test(project)) throw new Error(`\u6307\u7EB9 project \u975E\u6CD5: ${project}`);
  if (!keyIsSafe2(encodedKey)) throw new Error(`\u6307\u7EB9 key \u975E\u6CD5: ${encodedKey}`);
  const clean = stripFingerprints(rawText);
  const yaml = clean.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  const body = yaml ? clean.slice(yaml[0].length) : clean;
  const sealed = applyFingerprint3(body, { v, kind, project, key: encodedKey }, { brand }).text;
  return yaml ? `---
${yaml[1]}
${sealed.slice(4)}` : sealed;
}
function parseMatchedFields(m, offset, source, brandToken) {
  const v = Number(m[offset]);
  const kind = m[offset + 1];
  const project = m[offset + 2];
  const encodedKey = m[offset + 3];
  const check2 = m[offset + 4];
  const seal = m[offset + 5];
  const expectedCheck = identityCheck2(v, kind, project, encodedKey);
  const brand = String(brandToken || "").startsWith("dsh") ? "v3" : "v4";
  return {
    v,
    kind,
    project,
    key: decodeKey2(encodedKey),
    encodedKey,
    check: check2,
    seal,
    brand,
    valid: check2 === expectedCheck,
    source
  };
}
function extractFingerprint(rawText) {
  const text = String(rawText ?? "");
  const body = stripFingerprints(text);
  const actualSeal = sha8Of2(body);
  const candidates = [];
  const fmMatch = text.match(FP_FRONT_RE);
  if (fmMatch) candidates.push(parseMatchedFields(fmMatch, 2, "frontmatter", fmMatch[1]));
  const linkMatch = text.match(FP_LINK_RE);
  if (linkMatch) candidates.push(parseMatchedFields(linkMatch, 3, "link", linkMatch[1]));
  const commentMatch = text.match(FP_COMMENT_RE);
  if (commentMatch) candidates.push(parseMatchedFields(commentMatch, 2, "comment", commentMatch[1]));
  const validFull = candidates.find((c) => c.valid);
  if (validFull) {
    const parsed = readFingerprint3(text);
    if (!parsed.ok) return { ...validFull, valid: false, tampered: true, sealMatches: false, carriersFound: candidates.length };
    return {
      ...validFull,
      sealMatches: verifySeal2(text, parsed).ok,
      carriersFound: candidates.length + (INLINE_RE2.test(text) ? 1 : 0)
    };
  }
  if (candidates.length > 0) {
    return {
      ...candidates[0],
      valid: false,
      tampered: true,
      sealMatches: false,
      carriersFound: candidates.length
    };
  }
  const legacyMatch = text.match(FP_LEGACY_RE);
  if (legacyMatch) {
    return {
      v: Number(legacyMatch[1]),
      kind: legacyMatch[2],
      project: legacyMatch[3],
      key: decodeKey2(legacyMatch[4]),
      encodedKey: legacyMatch[4],
      check: null,
      seal: legacyMatch[5],
      brand: text.includes("ledger-memory-fp") ? "v4" : "v3",
      valid: true,
      legacy: true,
      sealMatches: legacyMatch[5] === actualSeal,
      source: "legacy-comment",
      carriersFound: 1
    };
  }
  const inlineMatch = text.match(INLINE_RE2);
  if (inlineMatch) {
    return {
      v: FP_VERSION2,
      kind: "unknown",
      project: inlineMatch[2],
      key: decodeKey2(inlineMatch[3]),
      encodedKey: inlineMatch[3],
      check: null,
      seal: null,
      brand: inlineMatch[1] === "dsh-id" ? "v3" : "v4",
      valid: true,
      partial: true,
      sealMatches: null,
      source: "inline-beacon",
      carriersFound: 1
    };
  }
  return null;
}
function scanFingerprints(scanRoot, expectedProjectId = null) {
  const results = [];
  const rejected = [];
  function walk(dir) {
    let entries;
    try {
      entries = fs4.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (ent.name === ".git" || ent.name === "node_modules") continue;
      const full = path4.join(dir, ent.name);
      if (!isUnderReal(scanRoot, full)) continue;
      if (ent.isDirectory()) {
        walk(full);
      } else if (ent.isFile()) {
        try {
          const stat = fs4.statSync(full);
          if (stat.size > 2 * 1024 * 1024) continue;
          const text = fs4.readFileSync(full, "utf8");
          const fp = extractFingerprint(text);
          if (!fp) continue;
          const rel = path4.relative(scanRoot, full).replace(/\\/g, "/");
          if (!fp.valid) {
            rejected.push({ path: rel, reason: "check_mismatch", fp });
            continue;
          }
          if (expectedProjectId && fp.project !== expectedProjectId) {
            rejected.push({ path: rel, reason: "project_mismatch", fp });
            continue;
          }
          results.push({ path: rel, absPath: full, fp });
        } catch {
        }
      }
    }
  }
  walk(scanRoot);
  return { found: results, rejected };
}

// packages/core/src/memory-role-guard.js
import fs5 from "node:fs";
import path5 from "node:path";
var CORE_ROLES = ["active", "decisions", "journal", "goals", "lessons", "principles"];
function roleTargetsOf(memoryRoot, manifest) {
  return {
    active: { file: manifest?.active || "LEDGER.md", dir: null },
    journal: { file: manifest?.journal || "JOURNAL.md", dir: null },
    principles: { file: manifest?.principles || "PRINCIPLES.md", dir: null },
    decisions: { file: manifest?.decisions || null, dir: manifest?.decisionsDir || "decisions" },
    goals: { file: manifest?.goals || null, dir: manifest?.goalsDir || "goals" },
    lessons: { file: manifest?.lessons || null, dir: manifest?.lessonsDir || "lessons" }
  };
}
function refuseMemoryRoleCollision(memoryRoot, manifest, targetKind, targetAbs, { writing = false } = {}) {
  if (!isUnderReal(memoryRoot, targetAbs)) {
    return { ok: false, status: 403, reason: "\u5B89\u5168\u62D2\u7EDD\uFF1A\u76EE\u6807\u8D85\u51FA\u8BB0\u5FC6\u76EE\u5F55\u8FB9\u754C\u3002" };
  }
  try {
    if (fs5.lstatSync(targetAbs).isSymbolicLink()) {
      return { ok: false, status: 403, reason: "\u5B89\u5168\u62D2\u7EDD\uFF1A\u4E0D\u5141\u8BB8\u901A\u8FC7\u7B26\u53F7\u94FE\u63A5\u8BFB\u5199\u8BB0\u5FC6\u6587\u4EF6\u3002" };
    }
  } catch (err) {
    if (err?.code !== "ENOENT") {
      return { ok: false, status: 403, reason: `\u5B89\u5168\u62D2\u7EDD\uFF1A\u65E0\u6CD5\u6821\u9A8C\u76EE\u6807\u8DEF\u5F84\u7C7B\u578B\uFF08${err?.code || "ERR"}\uFF09\u3002` };
    }
  }
  const targetKey = normalizePathKey(targetAbs);
  const targets = roleTargetsOf(memoryRoot, manifest);
  for (const role of CORE_ROLES) {
    if (role === targetKind) continue;
    const spec = targets[role];
    if (spec.dir) {
      const otherDirAbs = resolveRealSafe(path5.join(memoryRoot, spec.dir));
      if (isUnderReal(otherDirAbs, targetAbs) && normalizePathKey(otherDirAbs) !== normalizePathKey(memoryRoot)) {
        return {
          ok: false,
          status: 409,
          reason: `\u89D2\u8272\u9632\u6DF7\u7528\u62D2\u7EDD\uFF1A\u76EE\u6807\u843D\u5165\u53E6\u4E00\u8BB0\u5FC6\u7C7B\u522B ${role} \u7684\u5361\u7247\u76EE\u5F55 (${spec.dir})\u3002`
        };
      }
    }
    if (spec.file) {
      const otherFileAbs = resolveRealSafe(path5.join(memoryRoot, spec.file));
      if (normalizePathKey(otherFileAbs) === targetKey) {
        return {
          ok: false,
          status: 409,
          reason: `\u89D2\u8272\u9632\u6DF7\u7528\u62D2\u7EDD\uFF1A\u76EE\u6807\u6587\u4EF6\u540C\u65F6\u767B\u8BB0\u4E3A ${targetKind} \u4E0E ${role}\u3002`
        };
      }
    }
  }
  const conventionalPrinciples = path5.join(memoryRoot, "PRINCIPLES.md");
  let principlesPresent = false;
  try {
    fs5.lstatSync(conventionalPrinciples);
    principlesPresent = true;
  } catch {
    principlesPresent = false;
  }
  if (targetKind !== "principles" && (principlesPresent || writing) && normalizePathKey(conventionalPrinciples) === targetKey) {
    return { ok: false, status: 403, reason: "\u5B89\u5168\u62D2\u7EDD\uFF1A\u6839\u672C\u539F\u5219\u6587\u4EF6 PRINCIPLES.md \u4E0D\u80FD\u4F5C\u4E3A\u666E\u901A\u8BB0\u5FC6\u7F16\u8F91\u3002" };
  }
  if (writing && targetKind === "principles") {
    return { ok: false, status: 403, reason: "\u4FDD\u62A4\u8FB9\u754C\uFF1A\u6839\u672C\u539F\u5219\u5728\u901A\u7528\u7F16\u8F91\u8DEF\u5F84\u4E2D\u53EA\u8BFB\uFF0C\u8BF7\u8D70\u63D0\u6848\u5BA1\u6279\u6216\u9650\u65F6\u6388\u6743\u6D41\u7A0B\u3002" };
  }
  return { ok: true };
}

// packages/core/src/principle-guard.js
import path9 from "node:path";

// packages/core/src/project.js
import fs7 from "node:fs";
import path8 from "node:path";
import os3 from "node:os";

// packages/core/src/settings.js
import path6 from "node:path";
var PRECEDENCE_PANEL = "panel";
var PRECEDENCE_PROJECT = "project";
var MODE_SURGICAL = "surgical";
var LEGACY_KEY_ALIASES = {
  compactThresholdRatio: "highFidelityCompactRatio",
  capsuleMaxUserQuotes: "capsuleUserMsgMax",
  capsuleMaxErrors: "capsuleErrorMax",
  triageKeepCumulativeMax: "triageKeepTotalMax",
  enableDeltaCompact: "incrementalCompact"
};
var PROJECT_SCOPED_KEYS = /* @__PURE__ */ new Set([
  "mode",
  "blockInjection",
  "fileAnchor",
  "maxActiveLines",
  "changeRegisterMax",
  "logLevels"
]);
var ALL_AGENT_PLATFORMS = ["dsh", "antigravity", "codex", "pi", "opencode"];
var PLATFORM_DEFAULT_OVERRIDES = {
  antigravity: {
    highFidelityCompactRatio: 0.9,
    pressureTiers: [0.3, 0.5, 0.9]
  }
};
var SETTING_SPECS = [
  // ══════════════════════════════════════════════════════════════════════
  // 一、跨平台通用核心项（默认值 100% 对齐 DSH settingDefaults()）
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "settingPrecedence",
    page: "general",
    group: "priority",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "choice",
    label: "\u914D\u7F6E\u6765\u6E90\u7684\u4F18\u5148\u7EA7",
    default: PRECEDENCE_PANEL,
    options: [
      { value: PRECEDENCE_PANEL, label: "\u4EE5\u8BBE\u7F6E\u9762\u677F\u4E3A\u51C6\uFF08\u9ED8\u8BA4\uFF09" },
      { value: PRECEDENCE_PROJECT, label: "\u4EE5\u9879\u76EE\u6E05\u5355\u4E3A\u51C6" }
    ],
    hint: "\u4EC5\u5F71\u54CD 6 \u9879\uFF08\u538B\u7F29\u65B9\u5F0F\u3001\u533A\u5757\u7EA7\u6CE8\u5165\u3001\u6587\u4EF6\u951A\u5B9A\u3001\u6D3B\u8DC3\u53F0\u8D26\u884C\u6570\u4E0A\u9650\u3001\u53D8\u66F4\u767B\u8BB0\u6761\u6570\u3001\u65E5\u5FD7\u5404\u6863\uFF09\uFF1B\u5176\u4F59\u9879\u6052\u4EE5\u9762\u677F\u4E3A\u51C6\u3002"
  },
  {
    key: "mode",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "choice",
    label: "\u538B\u7F29\u65B9\u5F0F",
    default: MODE_SURGICAL,
    options: [
      { value: MODE_SURGICAL, label: "\u5206\u6D41\u540E\u538B\u7F29\uFF08\u552F\u4E00\u65B9\u5F0F\uFF09" },
      { value: "steady", label: "\u7A33\u6001\u517C\u5BB9\u503C (steady)" }
    ],
    hint: "\u5206\u6D41\u4E3A\u6BCF\u6B21\u538B\u7F29\u7684\u6807\u51C6\u6B65\u9AA4\uFF1B\u4FDD\u7559 steady \u517C\u5BB9\u65E2\u6709 DSH \u9879\u76EE\u6E05\u5355\u3002"
  },
  {
    key: "highFidelityCompact",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u9AD8\u4FDD\u771F\u538B\u7F29\u4E0E\u9010\u5B57\u80F6\u56CA",
    default: true,
    hint: "DSH \u9ED8\u8BA4\u5F00\u542F\uFF1A\u5728\u538B\u7F29\u524D\u56FA\u5316\u9010\u5B57\u80F6\u56CA\u6210\u54C1\uFF08\u7528\u6237\u539F\u8BDD/\u62A5\u9519/\u53D8\u66F4\u6587\u4EF6\uFF09\uFF0C\u538B\u7F29\u6216\u65B0\u4F1A\u8BDD\u65F6\u6CE8\u56DE\u3002"
  },
  {
    key: "requireFlushBeforeCompact",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u538B\u7F29\u524D\u5FC5\u987B\u5148\u8BB0\u53F0\u8D26",
    default: true,
    hint: "DSH \u9ED8\u8BA4\u5F00\u542F\uFF1A\u94C1\u5F8B\u300C\u5148\u8BB0\u53F0\u8D26\u518D\u538B\u7F29\u300D\uFF0C\u9632\u6B62\u672A\u843D\u76D8\u8FDB\u5C55\u4E22\u5931\u3002"
  },
  {
    key: "hardMaintenanceGate",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u6536\u5C3E\u7EF4\u62A4\u786C\u95E8\uFF08\u4E0D\u843D\u76D8\u5219\u4E0D\u538B\u7F29\uFF09",
    default: true,
    hint: "DSH \u9ED8\u8BA4\u5F00\u542F\uFF1A\u672A\u5B8C\u6210\u53F0\u8D26\u843D\u76D8\u4E0E\u5206\u6D41\u65F6\u62D2\u7EDD\u6267\u884C\u9AD8\u4FDD\u771F\u538B\u7F29\u3002"
  },
  {
    key: "autoCompact",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u5141\u8BB8\u63D2\u4EF6\u81EA\u52A8\u538B\u7F29 / \u6C34\u4F4D\u8FBE\u6807\u9884\u56FA\u5316",
    default: true,
    hint: "DSH \u9ED8\u8BA4\u5F00\u542F\uFF1ADSH \u4E0B\u81EA\u52A8\u6392\u961F\u9AD8\u4FDD\u771F\u538B\u7F29\uFF1BHook \u5E73\u53F0\u4E0B\u5728\u8FBE\u8B66\u6212\u6C34\u4F4D\u65F6\u63D0\u9192\u843D\u76D8\u5E76\u9884\u56FA\u5316\u4FDD\u9669\u80F6\u56CA\u3002"
  },
  {
    key: "highFidelityCompactRatio",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5168\u91CF\u538B\u7F29\u89E6\u53D1 / \u8B66\u6212\u6C34\u4F4D",
    default: 0.7,
    min: 0.2,
    max: 0.98,
    step: 0.05,
    hint: "DSH \u9ED8\u8BA4 0.70\uFF0870%\uFF09\u3002\u5404\u5E73\u53F0\u53EF\u6309\u81EA\u8EAB\u6A21\u578B\u7A97\u53E3\u72EC\u7ACB\u8C03\u6574\uFF08\u5982 Antigravity \u53EF\u6309\u9700\u8C03\u9AD8\u5230 0.90\uFF09\u3002"
  },
  {
    key: "nudgeMinRatio",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u6C34\u4F4D\u8F7B\u63A8\u63D0\u9192\u6700\u4F4E\u95E8\u69DB",
    default: 0.7,
    min: 0.05,
    max: 0.9,
    step: 0.05,
    hint: "\u5F53\u524D\u73B0\u884C\u9ED8\u8BA4 0.70\uFF0870%\uFF09\uFF1A\u4E0A\u4E0B\u6587\u6C34\u4F4D\u4F4E\u4E8E\u8BE5\u6BD4\u4F8B\u65F6\u4E0D\u89E6\u53D1\u4EFB\u4F55\u6C34\u4F4D\u8F7B\u63A8\u63D0\u9192\u3002"
  },
  {
    key: "pressureTiers",
    page: "general",
    group: "compact",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "tiers",
    label: "\u6C34\u4F4D\u63D0\u9192\u6863\u4F4D",
    default: [0.3, 0.5, 0.7],
    hint: "DSH \u9ED8\u8BA4 0.3, 0.5, 0.7\uFF0830% / 50% / 70%\uFF09\u3002\u9017\u53F7\u5206\u9694\u5C0F\u6570\u6216\u767E\u5206\u6570\u3002"
  },
  {
    key: "triageKeepMax",
    page: "general",
    group: "triage",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5355\u6B21\u5206\u6D41\u4FDD\u7559\u4E0A\u9650",
    default: 12,
    min: 1,
    max: 100,
    step: 1,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 12 \u6761\uFF1A\u5355\u6B21 ledger_triage \u7684 keep \u6E05\u5355\u6761\u76EE\u4E0A\u9650\uFF0C\u8D85\u51FA\u5F3A\u5236\u622A\u65AD\u3002"
  },
  {
    key: "triageKeepTotalMax",
    page: "general",
    group: "triage",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5206\u6D41\u4FDD\u7559\u7D2F\u79EF\u4E0A\u9650",
    default: 40,
    min: 5,
    max: 200,
    step: 5,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 40 \u6761\uFF1A\u8DE8\u591A\u8F6E\u7D2F\u79EF\u4FDD\u7559\u5728\u5185\u5B58\u91CC\u7684\u5206\u6D41\u6761\u76EE\u603B\u4E0A\u9650\u3002"
  },
  {
    key: "triageOwedMaxAgeMs",
    page: "general",
    group: "triage",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5206\u6D41\u4E49\u52A1\u6709\u6548\u671F",
    default: 12e5,
    min: 6e4,
    max: 864e5,
    step: 6e4,
    unit: "\u6BEB\u79D2",
    hint: "DSH \u9ED8\u8BA4 1200000ms\uFF0820 \u5206\u949F\uFF09\uFF1A\u8D85\u51FA\u6709\u6548\u671F\u540E\u9648\u65E7\u6536\u5C3E\u63D0\u9192\u81EA\u52A8\u8FC7\u671F\u3002"
  },
  {
    key: "maxActiveLines",
    page: "general",
    group: "ledger",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u6D3B\u8DC3\u53F0\u8D26\u884C\u6570\u4E0A\u9650",
    default: 400,
    min: 80,
    max: 1500,
    step: 10,
    unit: "\u884C",
    hint: "\u5F53\u524D\u73B0\u884C\u9ED8\u8BA4 400 \u884C\uFF1A\u8D85\u8FC7\u8BE5\u884C\u6570\u65F6\u63D0\u9192\u5F52\u6863\u65E7\u6761\u76EE\u4EE5\u4FDD\u6301\u6D3B\u8DC3\u53F0\u8D26\u7CBE\u70BC\u3002"
  },
  {
    key: "changeRegisterMax",
    page: "general",
    group: "ledger",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u53D8\u66F4\u767B\u8BB0\u4FDD\u7559\u6761\u6570",
    default: 12,
    min: 3,
    max: 100,
    step: 1,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 12 \u6761\uFF1A\u6D3B\u8DC3\u53F0\u8D26\u5C3E\u90E8\u53D8\u66F4\u767B\u8BB0\u533A\u4FDD\u7559\u7684\u6700\u8FD1\u6761\u76EE\u6570\u3002"
  },
  {
    key: "maxArchiveList",
    page: "general",
    group: "ledger",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5F52\u6863\u5217\u8868\u6761\u76EE\u4E0A\u9650",
    default: 200,
    min: 10,
    max: 2e3,
    step: 10,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 200 \u6761\uFF1A\u5F52\u6863\u6D4F\u89C8\u5217\u8868\u8FD4\u56DE\u7684\u6700\u5927\u6761\u76EE\u6570\u3002"
  },
  {
    key: "autoGitAdd",
    page: "general",
    group: "ledger",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u81EA\u52A8 git add \u8BB0\u5FC6\u53D8\u66F4",
    default: false,
    hint: "\u9ED8\u8BA4\u5173\u95ED\uFF08V3/V4 \u8BB0\u5FC6\u76EE\u5F55\u9694\u79BB\u4E0D\u5165\u516C\u5F00\u4EE3\u7801\u5E93\uFF09\u3002"
  },
  {
    key: "autoStampFingerprint",
    page: "general",
    group: "ledger",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u81EA\u52A8\u5199\u5165\u4E09\u5904\u6587\u4EF6\u6307\u7EB9",
    default: true,
    hint: "\u5F00\u542F\u540E\u5199\u5165\u8BB0\u5FC6\u76EE\u5F55\u6587\u4EF6\u65F6\u81EA\u52A8\u7B7E\u540D\u4E09\u5904\u9632\u4E22\u5931\u6307\u7EB9\uFF08V4 ledger-fp-* / V3 dsh-fp-*\uFF09\u3002"
  },
  {
    key: "principleAuthWindowMinutes",
    page: "general",
    group: "security",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u539F\u5219\u4FEE\u6539\u9650\u65F6\u6388\u6743\u7A97\u53E3",
    default: 10,
    min: 1,
    max: 60,
    step: 1,
    unit: "\u5206\u949F",
    hint: "\u4F7F\u7528\u8005\u4EB2\u81EA\u5F00\u542F\u539F\u5219\u6388\u6743\u7A97\u53E3\u540E\u7684\u9ED8\u8BA4\u6709\u6548\u65F6\u957F\u3002"
  },
  // ── 注入与权重（默认值 100% 对齐 DSH） ─────────────────────────────
  {
    key: "blockInjection",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u533A\u5757\u7EA7\u6CE8\u5165\uFF08\u5FC5\u6CE8\u6B63\u6587 + \u76EE\u5F55\uFF09",
    default: true,
    hint: "\u5F53\u524D\u73B0\u884C\u9ED8\u8BA4\u5F00\u542F\uFF1A\u6309 0\u2013100 \u533A\u5757\u7EDD\u5BF9\u5206\u6570\u6A21\u578B\u8F93\u51FA\u9AD8\u5206\u6B63\u6587\u4E0E\u6298\u53E0 TOC\u3002"
  },
  {
    key: "fileAnchor",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u6587\u4EF6\u951A\u5B9A\uFF08\u8BB0\u5FC6\u9762\u6750\u6599\u5730\u56FE\u4E0E\u9605\u8BFB\u987A\u5E8F\uFF09",
    default: true,
    hint: "\u5F53\u524D\u73B0\u884C\u9ED8\u8BA4\u5F00\u542F\uFF1A\u4EE5\u516D\u7EF4\u76F8\u5BF9\u79E9\u8F93\u51FA\u8BB0\u5FC6\u9762\u6750\u6599\u5730\u56FE\u4E0E\u63A8\u8350\u9605\u8BFB\u987A\u5E8F\u3002"
  },
  {
    key: "epilogueHook",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u5C3E\u7F6E\u81EA\u68C0\u94A9\u5B50\uFF08\u4EC5\u547D\u4E2D\u9AD8\u5371\u56DE\u5408\u51FA\u73B0\uFF09",
    default: true,
    hint: "DSH \u9ED8\u8BA4\u5F00\u542F\uFF1A\u76D1\u542C\u8D28\u7591/\u67E5\u5386\u53F2/\u6539\u67B6\u6784/\u6536\u5C3E\u4FE1\u53F7\uFF0C\u672C\u56DE\u5408\u672A\u67E5\u8FC7\u8BB0\u5FC6\u624D\u5C3E\u7F6E <=420 \u5B57\u63D0\u9192\u3002"
  },
  {
    key: "weightMustInject",
    page: "injection",
    group: "weight",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5FC5\u6CE8\u5206\u9608\u503C",
    default: 50,
    min: 0,
    max: 100,
    step: 5,
    unit: "\u5206",
    hint: "DSH \u9ED8\u8BA4 50 \u5206\uFF1A\u533A\u5757\u5F97\u5206\u8FBE\u5230\u8BE5\u9608\u503C\u65F6\u76F4\u63A5\u6CE8\u5165\u6B63\u6587\uFF0C\u4F4E\u4E8E\u5219\u6298\u53E0\u8FDB\u76EE\u5F55\u3002"
  },
  {
    key: "weightPrincipleScore",
    page: "injection",
    group: "weight",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u539F\u5219\u4E0E\u5E95\u7EBF\u7684\u4FDD\u5E95\u5206",
    default: 95,
    min: 50,
    max: 100,
    step: 5,
    unit: "\u5206",
    hint: "DSH \u9ED8\u8BA4 95 \u5206\uFF1A\u603B\u7EB2/\u7EA2\u7EBF/\u539F\u5219\u533A\u5757\u7684\u6700\u4F4E\u4FDD\u5E95\u6743\u91CD\u3002"
  },
  {
    key: "weightDoneCap",
    page: "injection",
    group: "weight",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5DF2\u5B8C\u6210\u6761\u76EE\u7684\u5C01\u9876\u5206",
    default: 20,
    min: 0,
    max: 80,
    step: 5,
    unit: "\u5206",
    hint: "DSH \u9ED8\u8BA4 20 \u5206\uFF1A\u5DF2\u52FE\u9009\u5B8C\u6210\u533A\u5757\u7684\u5F97\u5206\u4E0A\u9650\uFF0C\u9632\u6B62\u6324\u5360\u5F53\u524D\u8FDB\u884C\u4E2D\u5DE5\u4F5C\u3002"
  },
  {
    key: "shadowedIndexMax",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u88AB\u538B\u7F29\u6BB5\u7D22\u5F15\u6761\u76EE\u4E0A\u9650",
    default: 60,
    min: 3,
    max: 200,
    step: 5,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 60 \u6761\uFF1A\u5B58\u50A8\u4FA7\u6C38\u4E45\u53EA\u8FFD\u52A0\uFF0C\u6CE8\u5165\u4FA7\u6709\u754C\u6E32\u67D3\u5E76\u5982\u5B9E\u62A5\u544A\u6298\u53E0\u6BB5\u6570\u3002"
  },
  {
    key: "maxReadChars",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u5355\u6B21\u6CE8\u5165\u53F0\u8D26\u5B57\u7B26\u4E0A\u9650",
    default: 6e4,
    min: 4e3,
    max: 2e5,
    step: 2e3,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 60000 \u5B57\u7B26\uFF1A\u9632\u6B62\u6781\u7AEF\u8D85\u5927\u53F0\u8D26\u6491\u7206\u5355\u6B21\u4E0A\u4E0B\u6587\u6CE8\u5165\u3002"
  },
  {
    key: "blockHistoryMax",
    page: "injection",
    group: "weight",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u533A\u5757\u53D8\u66F4\u53F2\u6761\u76EE\u4E0A\u9650",
    default: 2e3,
    min: 50,
    max: 1e4,
    step: 50,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 2000 \u6761\uFF1A\u7528\u4E8E\u533A\u5757\u6D3B\u8DC3\u5EA6\u4E0E\u9891\u6B21\u6253\u5206\u7684\u5386\u53F2\u53D8\u66F4\u7A97\u53E3\u3002"
  },
  {
    key: "injectRecentWorkOnCompact",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u538B\u7F29/\u5F00\u5C40\u81EA\u52A8\u6CE8\u5165\u300C\u6700\u8FD1\u7684\u5DE5\u4F5C\u300D",
    default: true,
    hint: "\u4ECE L1 \u56DE\u5408\u5C0F\u7ED3\u62BD\u53D6\u6700\u8FD1\u5DE5\u4F5C\u8FDB\u5C55\u968F\u5F00\u5C40\u4E0E\u538B\u540E\u91CD\u6CE8\u63A8\u884C\u7ED9\u6A21\u578B\u3002"
  },
  {
    key: "recentWorkMaxItems",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u300C\u6700\u8FD1\u7684\u5DE5\u4F5C\u300D\u6CE8\u5165\u6761\u6570",
    default: 6,
    min: 1,
    max: 30,
    step: 1,
    unit: "\u6761",
    hint: "\u5F00\u5C40\u6216\u538B\u540E\u91CD\u6CE8\u65F6\u62BD\u53D6\u7684\u6700\u8FD1 L1 \u6761\u6570\u3002"
  },
  {
    key: "injectSettingsSnapshot",
    page: "injection",
    group: "inject",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u6CE8\u5165\u5F53\u524D\u751F\u6548\u8BBE\u7F6E\u5FEB\u7167\uFF08D208\uFF09",
    default: true,
    hint: "\u5728\u5F00\u5C40\u548C\u538B\u540E\u91CD\u6CE8\u5C3E\u90E8\u9644\u5E26\u4E00\u884C\u751F\u6548\u8BBE\u7F6E\u6458\u8981\uFF0C\u907F\u514D\u6A21\u578B\u6309\u8FC7\u65F6\u9ED8\u8BA4\u503C\u8BEF\u5224\u3002"
  },
  // ── 日志与胶囊（默认值 100% 对齐 DSH） ─────────────────────────────
  {
    key: "enableExtensions",
    page: "extensions",
    group: "extensions",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u542F\u7528\u81EA\u5B9A\u4E49\u6269\u5C55\u8BB0\u5FC6\uFF086 \u79CD\u6A21\u5F0F\uFF09",
    default: true,
    hint: "\u5F00\u542F\u540E\u652F\u6301 ledger_extension \u6302\u8F7D\u81EA\u5B9A\u4E49\u9879\u76EE\u8BB0\u5FC6\u5E76\u7EB3\u5165\u5168\u8BB0\u5FC6\u9762\u68C0\u7D22\u3002"
  },
  {
    key: "logLevels",
    page: "extensions",
    group: "logs",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "logLevels",
    label: "\u6D3B\u52A8\u65E5\u5FD7\u5404\u6863\u5F00\u5173\uFF08L0\u2013L4\uFF09",
    default: { L0: true, L1: true, L2: true, L3: false, L4: true },
    hint: "DSH \u9ED8\u8BA4 L0/L1/L2/L4 \u5F00\u3001L3 \u5173\u3002\u65E5\u5FD7\u53EA\u8FFD\u52A0\u6C38\u4E0D\u81EA\u52A8\u6CE8\u5165\u4E0A\u4E0B\u6587\u3002"
  },
  {
    key: "logDefaultLimit",
    page: "extensions",
    group: "logs",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u65E5\u5FD7\u67E5\u8BE2\u9ED8\u8BA4\u6761\u6570",
    default: 200,
    min: 10,
    max: 500,
    step: 10,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 200 \u6761\uFF1Aledger_log \u672A\u663E\u5F0F\u4F20 limit \u65F6\u7684\u9ED8\u8BA4\u8FD4\u56DE\u6761\u6570\u3002"
  },
  {
    key: "logBriefChars",
    page: "extensions",
    group: "logs",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u65E5\u5FD7\u6458\u8981\u5355\u884C\u622A\u65AD\u957F\u5EA6",
    default: 50,
    min: 30,
    max: 500,
    step: 10,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 50 \u5B57\u7B26\uFF1A\u65E5\u5FD7\u5355\u884C\u6458\u8981\u7684\u622A\u65AD\u9608\u503C\u3002"
  },
  {
    key: "userMsgMaxChars",
    page: "extensions",
    group: "logs",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "L4 \u5355\u6761\u7528\u6237\u539F\u8BDD\u4E0A\u9650",
    default: 2e4,
    min: 200,
    max: 5e4,
    step: 500,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 20000 \u5B57\u7B26\uFF1AL4 \u9010\u5B57\u539F\u8BDD\u5B58\u6863\u7684\u5355\u6761\u6700\u5927\u957F\u5EA6\u3002"
  },
  {
    key: "capsuleMaxChars",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u9010\u5B57\u80F6\u56CA\u957F\u5EA6\u4E0A\u9650",
    default: 16e3,
    min: 2e3,
    max: 6e4,
    step: 1e3,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 16000 \u5B57\u7B26\uFF1A\u538B\u540E\u6CE8\u56DE\u7684\u9AD8\u4FDD\u771F\u80F6\u56CA\u6E32\u67D3\u5B57\u7B26\u4E0A\u9650\u3002"
  },
  {
    key: "recallMaxChars",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u56DE\u8BFB\u539F\u6587\u5355\u6B21\u4E0A\u9650",
    default: 24e3,
    min: 2e3,
    max: 8e4,
    step: 1e3,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 24000 \u5B57\u7B26\uFF1Aledger_recall \u4E24\u6BB5\u5F0F\u56DE\u8BFB\u539F\u6587\u7684\u6700\u5927\u8FD4\u56DE\u5B57\u7B26\u6570\u3002"
  },
  {
    key: "capsuleUserMsgMax",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u80F6\u56CA\uFF1A\u7528\u6237\u539F\u8BDD\u6761\u6570",
    default: 40,
    min: 5,
    max: 120,
    step: 5,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 40 \u6761\u3002"
  },
  {
    key: "capsuleUserMsgChars",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u80F6\u56CA\uFF1A\u5355\u6761\u539F\u8BDD\u622A\u65AD\u957F\u5EA6",
    default: 1200,
    min: 120,
    max: 4e3,
    step: 100,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 1200 \u5B57\u7B26\u3002"
  },
  {
    key: "capsuleErrorMax",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u80F6\u56CA\uFF1A\u62A5\u9519\u6761\u6570",
    default: 20,
    min: 3,
    max: 80,
    step: 2,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 20 \u6761\u3002"
  },
  {
    key: "capsuleErrorChars",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u80F6\u56CA\uFF1A\u5355\u6761\u62A5\u9519\u622A\u65AD\u957F\u5EA6",
    default: 300,
    min: 100,
    max: 2e3,
    step: 50,
    unit: "\u5B57\u7B26",
    hint: "DSH \u9ED8\u8BA4 300 \u5B57\u7B26\u3002"
  },
  {
    key: "capsuleArtifactMax",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u80F6\u56CA\uFF1A\u5668\u7269/\u53D8\u66F4\u6587\u4EF6\u6761\u6570",
    default: 60,
    min: 5,
    max: 200,
    step: 5,
    unit: "\u6761",
    hint: "DSH \u9ED8\u8BA4 60 \u6761\u3002"
  },
  {
    key: "capsuleStoreSessions",
    page: "extensions",
    group: "capsule",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "number",
    label: "\u80F6\u56CA\u843D\u76D8\u4FDD\u7559\u4F1A\u8BDD\u6570",
    default: 60,
    min: 5,
    max: 200,
    step: 5,
    unit: "\u4E2A",
    hint: "DSH \u9ED8\u8BA4 60 \u4E2A\u4F1A\u8BDD\u3002"
  },
  {
    key: "diagFile",
    page: "advanced",
    group: "diag",
    platforms: ALL_AGENT_PLATFORMS,
    kind: "boolean",
    label: "\u8F93\u51FA\u8BCA\u65AD\u65E5\u5FD7\uFF08\u6392\u67E5\u7528\uFF09",
    default: true,
    hint: "\u5F53\u524D\u73B0\u884C\u9ED8\u8BA4\u5F00\u542F\uFF1A\u8BB0\u5F55\u538B\u7F29/\u94A9\u5B50\u5224\u5B9A\u8FC7\u7A0B\u4F9B\u6392\u67E5\u3002"
  },
  // ══════════════════════════════════════════════════════════════════════
  // 二、DSH 深度 Cordis 改造专属项（仅 DSH 平台可见并生效）
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "incrementalCompact",
    page: "exclusive",
    group: "dsh-compact",
    platforms: ["dsh"],
    exclusive: true,
    kind: "boolean",
    label: "\u589E\u91CF\uFF08\u5206\u6BB5\uFF09\u538B\u7F29",
    default: false,
    hint: "\u3010DSH \u4E13\u5C5E\u3011Cordis \u8FDB\u7A0B\u5185\u5206\u6BB5\u589E\u91CF\u538B\u7F29\uFF0C\u6BCF\u4E0A\u6DA8\u82E5\u5E72\u70B9\u5206\u5C42\u7B5B\u9664\u65E7\u6D88\u606F\uFF081M \u7528\u51FA 2M\uFF09\u3002"
  },
  {
    key: "deltaTriggerPoints",
    page: "exclusive",
    group: "dsh-compact",
    platforms: ["dsh"],
    exclusive: true,
    kind: "number",
    label: "\u8F7B\u63A8\uFF1A\u4E0A\u6DA8\u591A\u5C11\u70B9\u63D0\u9192\u4E00\u6B21",
    default: 20,
    min: 5,
    max: 50,
    step: 1,
    unit: "\u70B9",
    hint: "\u3010DSH \u4E13\u5C5E\u3011DSH \u9ED8\u8BA4 20 \u70B9\u3002"
  },
  {
    key: "deltaRemovePoints",
    page: "exclusive",
    group: "dsh-compact",
    platforms: ["dsh"],
    exclusive: true,
    kind: "number",
    label: "\u5355\u6B21\u53EF\u538B\u7F29\u7684\u70B9\u6570\u4E0A\u9650",
    default: 30,
    min: 5,
    max: 60,
    step: 1,
    unit: "\u70B9",
    hint: "\u3010DSH \u4E13\u5C5E\u3011DSH \u9ED8\u8BA4 30 \u70B9\u3002"
  },
  {
    key: "minCompressPoints",
    page: "exclusive",
    group: "dsh-compact",
    platforms: ["dsh"],
    exclusive: true,
    kind: "number",
    label: "\u538B\u7F29\u7684\u6700\u5C0F\u4F53\u91CF\u95E8\u69DB",
    default: 1,
    min: 1,
    max: 30,
    step: 1,
    unit: "\u70B9",
    hint: "\u3010DSH \u4E13\u5C5E\u3011DSH \u9ED8\u8BA4 1 \u70B9\u3002"
  },
  {
    key: "midTurnCompact",
    page: "exclusive",
    group: "dsh-compact",
    platforms: ["dsh"],
    exclusive: true,
    kind: "boolean",
    label: "\u957F\u56DE\u5408\u4E2D\u9014\u81EA\u52A8\u538B\u7F29\uFF08\u56DE\u5408\u5185\uFF09",
    default: true,
    hint: "\u3010DSH \u4E13\u5C5E\u3011\u5F53\u524D\u73B0\u884C\u9ED8\u8BA4\u5F00\u542F\uFF1A\u957F\u56DE\u5408\u4E2D\u9014\u65E0\u9700\u7B49\u5F85\u56DE\u5408\u7ED3\u675F\u5373\u53EF\u539F\u5730\u89E6\u53D1 Cordis \u538B\u7F29\u3002"
  },
  {
    key: "turnEndOffer",
    page: "exclusive",
    group: "dsh-ui",
    platforms: ["dsh"],
    exclusive: true,
    kind: "boolean",
    label: "\u56DE\u5408\u672B\u5F39\u51FA\u56DB\u9009\u4E00\u4EA4\u4E92\u5361\u7247",
    default: false,
    hint: "\u3010DSH \u4E13\u5C5E\u3011DSH \u9ED8\u8BA4\u5173\u95ED\uFF1A\u901A\u8FC7 Cordis \u4EA4\u4E92\u5361\u7247\u5728\u56DE\u5408\u672B\u5F39\u51FA\u8BB0\u53F0\u8D26/\u538B\u7F29/\u4EA4\u63A5\u9009\u9879\u3002"
  },
  {
    key: "turnEndPull",
    page: "exclusive",
    group: "dsh-ui",
    platforms: ["dsh"],
    exclusive: true,
    kind: "number",
    label: "\u56DE\u5408\u672B\u4E49\u52A1\u68C0\u67E5\u5524\u9192\u6B21\u6570 (steer)",
    default: 1,
    min: 0,
    max: 5,
    step: 1,
    unit: "\u6B21",
    hint: "\u3010DSH \u4E13\u5C5E\u3011DSH \u9ED8\u8BA4 1 \u6B21\uFF080 = \u4E0D\u5524\u9192\uFF09\uFF1A\u901A\u8FC7 Cordis steer \u5728\u56DE\u5408\u672B\u8FFD\u56DE\u6F0F\u843D\u76D8\u53F0\u8D26\u3002"
  },
  {
    key: "dshDaemonBridgeSync",
    page: "exclusive",
    group: "dsh-daemon",
    platforms: ["dsh"],
    exclusive: true,
    kind: "boolean",
    label: "\u5F02\u6B65\u540C\u6B65\u6D3B\u8DC3\u9879\u76EE\u81F3\u672C\u5730 Daemon",
    default: true,
    hint: "\u3010DSH \u4E13\u5C5E\u3011\u8282\u6D41\uFF08>=3s\uFF09\u5F02\u6B65\u540C\u6B65\u9879\u76EE\u6CE8\u518C\u8868\u7ED9\u8BB0\u5FC6\u67A2\u7EBD\uFF0C\u79BB\u7EBF\u9759\u9ED8\u964D\u7EA7\u3001\u96F6\u963B\u585E\u3002"
  },
  // ══════════════════════════════════════════════════════════════════════
  // 三、Antigravity（Hook 注入 + 外部压缩器）专属项
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "compactionLimitTokens",
    page: "exclusive",
    group: "agy-hook",
    platforms: ["antigravity"],
    exclusive: true,
    kind: "number",
    label: "\u5BA2\u6237\u7AEF\u5B98\u65B9\u538B\u7F29\u7EBF Token \u4E0A\u9650\uFF080 = \u81EA\u52A8\u63A2\u6D4B\uFF09",
    default: 0,
    min: 0,
    max: 2e6,
    step: 1e4,
    unit: "tok",
    hint: "\u3010Antigravity \u4E13\u5C5E\u30110 \u8868\u793A\u81EA\u52A8\u4ECE transcript \u5B9E\u6D4B\u538B\u7F29\u7EBF\u4E0E\u8865\u4E01\u6E05\u5355\u52A8\u6001\u63A2\u6D4B\uFF1B\u4E5F\u53EF\u624B\u52A8\u586B\u56FA\u5B9A\u503C\u3002"
  },
  {
    key: "estimatedContextChars",
    page: "exclusive",
    group: "agy-hook",
    platforms: ["antigravity"],
    exclusive: true,
    kind: "number",
    label: "\u515C\u5E95\u4E0A\u4E0B\u6587\u4F30\u7B97\u5B57\u7B26\u57FA\u7EBF",
    default: 4e5,
    min: 5e4,
    max: 4e6,
    step: 5e4,
    unit: "\u5B57\u7B26",
    hint: "\u3010Antigravity \u4E13\u5C5E\u3011\u5F53\u4F1A\u8BDD\u65E5\u5FD7\u5C1A\u65E0\u7CBE\u786E Token \u7528\u91CF\u65F6\uFF0C\u7528\u4E8E\u4F30\u7B97\u6C34\u4F4D\u7684\u5B57\u7B26\u57FA\u7EBF\u3002"
  },
  {
    key: "reinjectMaxChars",
    page: "exclusive",
    group: "agy-hook",
    platforms: ["antigravity"],
    exclusive: true,
    kind: "number",
    label: "\u538B\u7F29\u540E\u91CD\u6CE8\u603B\u5B57\u7B26\u4E0A\u9650\uFF080 = \u6309\u7A97\u53E3\u81EA\u9002\u5E94\uFF09",
    default: 0,
    min: 0,
    max: 6e4,
    step: 1e3,
    unit: "\u5B57\u7B26",
    hint: "\u3010Antigravity \u4E13\u5C5E\u30110 \u65F6\u6309\u538B\u7F29\u7EBF\u81EA\u9002\u5E94\uFF08256k \u9650 6k\u3001512k \u9650 10k\u3001734k \u9650 14k\uFF09\u3002"
  },
  {
    key: "stopRecoveryGate",
    page: "exclusive",
    group: "agy-hook",
    platforms: ["antigravity", "codex", "pi"],
    exclusive: true,
    kind: "boolean",
    label: "\u56DE\u5408\u6536\u5C3E\u9632\u6F0F\u8FFD\u56DE",
    default: true,
    hint: "\u672C\u56DE\u5408\u6539\u8FC7\u4EE3\u7801\u6587\u4EF6\u5374\u672A\u843D\u76D8\u53F0\u8D26\u65F6\uFF0C\u4F7F\u7528\u5BBF\u4E3B\u7684 Stop \u6216 Pi \u6536\u5C3E\u4E8B\u4EF6\u63D0\u9192\u8865\u8BB0\u3002"
  },
  {
    key: "enableTailFocus",
    page: "exclusive",
    group: "tail-focus",
    platforms: ["antigravity", "codex", "pi", "opencode"],
    exclusive: true,
    kind: "choice",
    label: "\u538B\u540E\u672B\u5C3E\u7126\u70B9\u9632\u5931\u5FC6\u5DE5\u5177\u7BB1\uFF08tail-focus\uFF09",
    default: "on",
    options: [
      { value: "on", label: "\u5F00\u542F\uFF08\u672B\u5C3E 16% / 48% \u9EC4\u91D1\u9884\u7559 + \u56DB\u95EE\u4E0D\u6253\u65AD\uFF09" },
      { value: "auto", label: "\u6309\u5E73\u53F0\u81EA\u52A8" },
      { value: "off", label: "\u5173\u95ED" }
    ],
    hint: "\u3010\u9ED1\u76D2\u538B\u7F29\u5BBF\u4E3B\u4E13\u5C5E\u3011\u4E13\u6CBB\u5BBF\u4E3B\u9ED1\u76D2\u6458\u8981\u5BFC\u81F4\u7684\u538B\u540E\u7126\u70B9\u504F\u79FB\u4E0E\u5931\u5FC6\uFF1BDSH \u539F\u751F\u4E0D\u9700\u8981\u6B64\u9879\u3002"
  },
  {
    key: "agyExternalCompactor",
    page: "exclusive",
    group: "agy-hook",
    platforms: ["antigravity"],
    exclusive: true,
    kind: "boolean",
    label: "\u542F\u7528\u5916\u90E8\u9AD8\u4FDD\u771F\u63A5\u529B\u538B\u7F29\u5668",
    default: true,
    hint: "\u3010Antigravity \u4E13\u5C5E\u3011\u652F\u6301\u901A\u8FC7\u5B98\u65B9 ConversationService \u8DE8\u4F1A\u8BDD\u65E0\u635F\u63A5\u529B\u6216 /compact \u4F34\u751F\u805A\u7126\u3002"
  },
  // ══════════════════════════════════════════════════════════════════════
  // 四、Codex CLI 专属项
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "codexBlockPrinciplesExit2",
    page: "exclusive",
    group: "codex-hook",
    platforms: ["codex"],
    exclusive: true,
    kind: "boolean",
    label: "PreToolUse \u7269\u7406\u963B\u65AD\u5199 PRINCIPLES.md (exit code 2)",
    default: true,
    hint: "\u3010Codex \u4E13\u5C5E\u3011\u68C0\u6D4B\u5230\u6539\u5199 PRINCIPLES.md \u65F6\u8F93\u51FA stderr \u5E76\u4EE5\u9000\u51FA\u7801 2 \u5F3A\u5236\u963B\u65AD\u3002"
  },
  {
    key: "codexPreCompactSolidify",
    page: "exclusive",
    group: "codex-hook",
    platforms: ["codex"],
    exclusive: true,
    kind: "boolean",
    label: "PreCompact \u538B\u7F29\u524D\u81EA\u52A8\u56FA\u5316\u9010\u5B57\u80F6\u56CA",
    default: true,
    hint: "\u3010Codex \u4E13\u5C5E\u3011\u5728 Codex \u89E6\u53D1\u538B\u7F29\u524D\u9884\u5B58\u9010\u5B57\u80F6\u56CA\uFF1B\u53EA\u6709\u786E\u8BA4\u538B\u7F29\u5B8C\u6210\u540E\u624D\u63A8\u8FDB\u5468\u671F\u3002"
  },
  {
    key: "codexPostCompactReinject",
    page: "exclusive",
    group: "codex-hook",
    platforms: ["codex"],
    exclusive: true,
    kind: "boolean",
    label: "PostCompact \u538B\u7F29\u540E\u81EA\u52A8\u9AD8\u4FDD\u771F\u91CD\u6CE8",
    default: true,
    hint: "\u3010Codex \u4E13\u5C5E\u3011PostCompact \u53EA\u767B\u8BB0\u5F85\u6062\u590D\uFF1B\u5728 SessionStart(compact) \u6216\u540E\u7EED\u53EF\u6CE8\u5165\u4E8B\u4EF6\u91CD\u6CE8\u53F0\u8D26\u4E0E\u53EF\u7528\u80F6\u56CA\u3002"
  },
  // ══════════════════════════════════════════════════════════════════════
  // 五、Pi Coding Agent 专属项
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "piBlockPrinciplesToolCall",
    page: "exclusive",
    group: "pi-ext",
    platforms: ["pi"],
    exclusive: true,
    kind: "boolean",
    label: "tool_call \u7269\u7406\u963B\u65AD\u5199 PRINCIPLES.md",
    default: true,
    hint: "\u3010Pi \u4E13\u5C5E\u3011\u5728 Pi \u8FDB\u7A0B\u5185\u6269\u5C55\u62E6\u622A write/edit/ledger_write \u7BE1\u6539\u6839\u672C\u539F\u5219\u3002"
  },
  {
    key: "piSyncSessionOnStart",
    page: "exclusive",
    group: "pi-ext",
    platforms: ["pi"],
    exclusive: true,
    kind: "boolean",
    label: "session_start \u81EA\u52A8\u540C\u6B65\u9879\u76EE\u5230\u8BB0\u5FC6\u67A2\u7EBD",
    default: true,
    hint: "\u3010Pi \u4E13\u5C5E\u3011\u5F00\u5C40\u81EA\u52A8\u540C\u6B65\u5F53\u524D\u9879\u76EE\u76EE\u5F55\u5230 ~/.ledger-memory/ \u5E76\u901A\u77E5\u672C\u5730 Daemon\u3002"
  },
  {
    key: "piRegisterSlashLedger",
    page: "exclusive",
    group: "pi-ext",
    platforms: ["pi"],
    exclusive: true,
    kind: "boolean",
    label: "\u6CE8\u518C\u539F\u751F /ledger \u659C\u6760\u547D\u4EE4",
    default: true,
    hint: "\u3010Pi \u4E13\u5C5E\u3011\u5728 Pi TUI \u4E2D\u63D0\u4F9B /ledger \u72B6\u6001\u901F\u89C8\u4E0E\u8BB0\u5FC6\u67A2\u7EBD\u5F15\u5BFC\u547D\u4EE4\u3002"
  },
  // ══════════════════════════════════════════════════════════════════════
  // 六、OpenCode 专属项（Phase 2 预留）
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "opencodeToolExecuteGuard",
    page: "exclusive",
    group: "opencode-ext",
    platforms: ["opencode"],
    exclusive: true,
    kind: "boolean",
    label: "tool.execute.before \u539F\u5219\u7269\u7406\u9632\u7EBF",
    default: true,
    hint: "\u3010OpenCode \u4E13\u5C5E\u3011\u5728 JS \u63D2\u4EF6\u94A9\u5B50\u4E2D\u62E6\u622A\u5199 PRINCIPLES.md\u3002"
  },
  // ══════════════════════════════════════════════════════════════════════
  // 七、记忆枢纽 · 本地 Daemon 公共基础设施项
  // ══════════════════════════════════════════════════════════════════════
  {
    key: "daemonPort",
    page: "exclusive",
    group: "daemon",
    platforms: ["daemon"],
    exclusive: true,
    kind: "number",
    label: "\u672C\u5730 Daemon \u4F18\u5148\u76D1\u542C\u7AEF\u53E3",
    default: 39471,
    min: 1024,
    max: 65500,
    step: 1,
    hint: "\u4EC5\u7ED1\u5B9A 127.0.0.1\uFF0C\u51B2\u7A81\u81EA\u52A8\u987A\u5EF6\u5E76\u5199\u5165 ~/.ledger-memory/daemon.json\u3002"
  },
  {
    key: "daemonIdleExitMinutes",
    page: "exclusive",
    group: "daemon",
    platforms: ["daemon"],
    exclusive: true,
    kind: "number",
    label: "Daemon \u7A7A\u95F2\u81EA\u52A8\u9000\u51FA\u65F6\u957F",
    default: 0,
    min: 0,
    max: 1440,
    step: 5,
    unit: "\u5206\u949F",
    hint: "0 \u8868\u793A\u540E\u53F0\u5E38\u9A7B\u4E0D\u81EA\u52A8\u9000\u51FA\uFF1B\u5927\u4E8E 0 \u65F6\u65E0\u8BF7\u6C42\u6EE1\u6307\u5B9A\u5206\u949F\u81EA\u52A8\u9000\u51FA\u3002"
  }
];
function settingsDirPath() {
  const dir = path6.join(getPluginDataDir(), "settings");
  ensureDir(dir);
  return dir;
}
function legacyGlobalSettingsPath() {
  return path6.join(getPluginDataDir(), "panel-settings.json");
}
function platformSettingsFilePath(platform = "antigravity") {
  const safe = String(platform || "antigravity").toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return path6.join(settingsDirPath(), `${safe || "antigravity"}.json`);
}
function getBroadcastPath(platform = null) {
  if (!platform) return path6.join(getPluginDataDir(), "settings-broadcast.json");
  const safe = String(platform).toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return path6.join(settingsDirPath(), `broadcast-${safe}.json`);
}
function getSettingSpecsForPlatform(platform = "dsh") {
  const p = String(platform || "dsh").toLowerCase();
  return SETTING_SPECS.filter((s) => Array.isArray(s.platforms) && s.platforms.includes(p));
}
function normalizePressureTiers(rawVal, fallback = [0.3, 0.5, 0.7]) {
  let list = [];
  if (Array.isArray(rawVal)) {
    list = rawVal.map((x) => Number(x));
  } else if (typeof rawVal === "string") {
    list = rawVal.split(/[,，\s/]+/).map((s) => s.trim()).filter(Boolean).map((s) => s.endsWith("%") ? Number(s.slice(0, -1)) / 100 : Number(s));
  } else {
    return [...fallback];
  }
  const clean = Array.from(
    new Set(
      list.filter((n) => Number.isFinite(n) && n > 0 && n <= 0.98).map((n) => n > 1 && n <= 98 ? Number((n / 100).toFixed(2)) : Number(n.toFixed(2)))
    )
  ).sort((a, b) => a - b);
  return clean.length > 0 ? clean.slice(0, 6) : [...fallback];
}
function defaultValueOf(spec, platform = null) {
  const p = platform ? String(platform).toLowerCase() : null;
  const ov = p && PLATFORM_DEFAULT_OVERRIDES[p] && spec.key in PLATFORM_DEFAULT_OVERRIDES[p] ? PLATFORM_DEFAULT_OVERRIDES[p][spec.key] : spec.default;
  if (Array.isArray(ov)) return [...ov];
  if (typeof ov === "object" && ov !== null) return { ...ov };
  return ov;
}
function migrateLegacySettingsInput(raw = {}) {
  const src = raw && typeof raw === "object" ? { ...raw } : {};
  for (const [oldKey, newKey] of Object.entries(LEGACY_KEY_ALIASES)) {
    if (oldKey in src && !(newKey in src)) {
      src[newKey] = src[oldKey];
    }
  }
  if (!("pressureTiers" in src) && ("pressureTier1" in src || "pressureTier2" in src || "pressureTier3" in src)) {
    const arr = [src.pressureTier1, src.pressureTier2, src.pressureTier3].filter((v) => v !== void 0 && v !== null);
    if (arr.length > 0) src.pressureTiers = arr;
  }
  if (typeof src.turnEndPull === "boolean") {
    src.turnEndPull = src.turnEndPull ? 1 : 0;
  }
  return src;
}
function normalizeSettings(raw = {}, platform = null) {
  const specs = platform ? getSettingSpecsForPlatform(platform) : SETTING_SPECS;
  const src = migrateLegacySettingsInput(raw);
  const out = {};
  for (const spec of specs) {
    const val = src[spec.key];
    const defVal = defaultValueOf(spec, platform);
    if (val === void 0 || val === null) {
      out[spec.key] = defVal;
      continue;
    }
    if (spec.kind === "boolean") {
      out[spec.key] = Boolean(val);
    } else if (spec.kind === "number") {
      const n = Number(val);
      if (!Number.isFinite(n)) {
        out[spec.key] = defVal;
      } else {
        const min = Number.isFinite(spec.min) ? spec.min : -Infinity;
        const max = Number.isFinite(spec.max) ? spec.max : Infinity;
        out[spec.key] = Math.min(max, Math.max(min, n));
      }
    } else if (spec.kind === "choice") {
      const allowed = (spec.options || []).map((o) => o.value);
      out[spec.key] = allowed.includes(val) ? val : defVal;
    } else if (spec.kind === "tiers") {
      out[spec.key] = normalizePressureTiers(val, defVal);
    } else if (spec.kind === "logLevels") {
      const base = { ...defVal };
      if (val && typeof val === "object") {
        for (const lv of ["L0", "L1", "L2", "L3", "L4"]) {
          if (lv in val) base[lv] = Boolean(val[lv]);
        }
      }
      out[spec.key] = base;
    } else {
      out[spec.key] = val;
    }
  }
  return out;
}
function getSettingsBroadcast(platform = null) {
  return readJsonSafe(getBroadcastPath(platform), {
    seq: 0,
    platform: platform || "global",
    updatedAt: null,
    changes: [],
    forced: false
  });
}
function loadPlatformSettings(platform = "antigravity") {
  const p = String(platform || "antigravity").toLowerCase();
  const perFile = platformSettingsFilePath(p);
  const saved = readJsonSafe(perFile, null);
  if (saved) return normalizeSettings(saved, p);
  const legacy = readJsonSafe(legacyGlobalSettingsPath(), {});
  return normalizeSettings(legacy, p);
}
function loadPanelSettings(platform = null) {
  if (platform) return loadPlatformSettings(platform);
  const daemonSaved = readJsonSafe(platformSettingsFilePath("daemon"), {});
  const agySaved = readJsonSafe(platformSettingsFilePath("antigravity"), null);
  const legacy = readJsonSafe(legacyGlobalSettingsPath(), {});
  return normalizeSettings({ ...legacy, ...agySaved || {}, ...daemonSaved });
}
function resolveEffectiveSettings(manifest = null, panelSettings = null, platform = null) {
  const panel = panelSettings ? normalizeSettings(panelSettings, platform) : platform ? loadPlatformSettings(platform) : loadPanelSettings();
  if (!manifest || panel.settingPrecedence === PRECEDENCE_PANEL) {
    return panel;
  }
  const effective = { ...panel };
  for (const key of PROJECT_SCOPED_KEYS) {
    if (key in manifest && manifest[key] !== void 0) {
      effective[key] = manifest[key];
    }
  }
  return normalizeSettings(effective, platform);
}

// packages/core/src/logs-capsule.js
import fs6 from "node:fs";
import os2 from "node:os";
import path7 from "node:path";
var LOG_LEVELS = ["L0", "L1", "L2", "L3", "L4"];
var LOG_LEVEL_FILES = {
  L0: "L0-milestones.md",
  L0_AUDIT: "L0-ledger-changes.md",
  L1: "L1-turns.md",
  L2: "L2-files.md",
  L3: "L3-tools.md",
  L4: "L4-user-messages.md"
};
var LOG_VIEWS = {
  audit: { level: "L0", filePrefix: "L0-ledger-changes" },
  milestones: { level: "L0", filePrefix: "L0-milestones" },
  turns: { level: "L1", filePrefix: "L1-turns" },
  files: { level: "L2", filePrefix: "L2-files" },
  tools: { level: "L3", filePrefix: "L3-tools" },
  users: { level: "L4", filePrefix: "L4-user-messages" }
};
var LOG_HEADERS = {
  L0: "# L0 \u91CC\u7A0B\u7891\u4E0E\u80F6\u56CA\u4E8B\u4EF6 \xB7 _ledger-log\n",
  L0_AUDIT: "# L0 \u53F0\u8D26\u53D8\u66F4\u5BA1\u8BA1 \xB7 _ledger-log\n",
  L1: "# L1 \u56DE\u5408\u6458\u8981 \xB7 _ledger-log\n",
  L2: "# L2 \u6587\u4EF6\u6D41\u5411 \xB7 _ledger-log\n",
  L3: "# L3 \u5DE5\u5177\u8C03\u7528\u6D41\u6C34 \xB7 _ledger-log\n",
  L4: "# L4 \u4F7F\u7528\u8005\u539F\u8BDD \xB7 _ledger-log\n"
};
var LOG_SHARD_MAX_BYTES = 128 * 1024;
var LOG_SHARD_MAX_COUNT = 99;
var LOG_ENTRY_RE = /^-\s+(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\s+(?:\(([^)]*)\)\s*)?(.*)$/;
function shardFileName(base, n) {
  if (n <= 1) return base;
  const idx = base.lastIndexOf(".");
  const pad = String(n).padStart(3, "0");
  return idx === -1 ? `${base}-${pad}` : `${base.slice(0, idx)}-${pad}${base.slice(idx)}`;
}
function flattenOneLine(text, maxChars = 0) {
  const flat = String(text ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n/g, "\\n").trim();
  if (maxChars > 0 && flat.length > maxChars) {
    return flat.slice(0, maxChars - 1) + "\u2026";
  }
  return flat;
}
function resolveLogTargetFile(logDir, fileKey, now, weekMode = "month") {
  const period = getArchiveSubdir(now, weekMode);
  const periodDir = path7.join(logDir, period);
  ensureDir(periodDir);
  const base = LOG_LEVEL_FILES[fileKey] || LOG_LEVEL_FILES.L0;
  for (let n = 1; n <= LOG_SHARD_MAX_COUNT; n++) {
    const abs = path7.join(periodDir, shardFileName(base, n));
    let size = 0;
    try {
      size = fs6.statSync(abs).size;
    } catch {
      size = 0;
    }
    if (size < LOG_SHARD_MAX_BYTES) return abs;
  }
  return path7.join(periodDir, shardFileName(base, LOG_SHARD_MAX_COUNT));
}
function formatDshLogLine(level, timeStr, record2 = {}, settings = {}) {
  const shortSid = String(record2.conversationId || "").replace(/^(antigravity|codex|pi|opencode|dsh):/, "").slice(0, 8);
  const platform = String(record2.platform || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
  const eventTag = (kind) => [kind, platform, shortSid].filter(Boolean).join(":");
  const briefMax = Number(settings?.logBriefChars) || 160;
  const userMax = Number(settings?.userMsgMaxChars) || 2e3;
  if (level === "L1") {
    const parts = [flattenOneLine(record2.summary || "")];
    if (Array.isArray(record2.files) && record2.files.length > 0) {
      parts.push(`\u6539\u4E86\uFF1A${record2.files.map((f) => flattenOneLine(f)).join(" \xB7 ")}`);
    }
    if (record2.nextStep) parts.push(`\u4E0B\u4E00\u6B65\uFF1A${flattenOneLine(record2.nextStep)}`);
    const kindTag = shortSid ? `L1:${shortSid}` : "L1";
    return `- ${timeStr} (${kindTag}) ${parts.filter(Boolean).join(" \uFF5C ")}`;
  }
  if (level === "L4") {
    const tag2 = eventTag("user");
    return `- ${timeStr} (${tag2}) ${flattenOneLine(record2.userInput || record2.text || "", userMax)}`;
  }
  if (level === "L2") {
    const op = record2.op || "access";
    const tag2 = eventTag(op);
    return `- ${timeStr} (${tag2}) ${flattenOneLine(`${record2.file || ""} [${record2.tool || ""}]`, briefMax)}`;
  }
  if (level === "L3") {
    const tag2 = eventTag("tool");
    const errPart = record2.error ? ` [ERR: ${record2.error}]` : "";
    return `- ${timeStr} (${tag2}) ${flattenOneLine(`${record2.tool || ""}${errPart}`, briefMax)}`;
  }
  const act = record2.action || "L0";
  const tag = shortSid ? `${act}:${shortSid}` : act;
  const body = record2.summary ? `${flattenOneLine(record2.summary)}${record2.revision ? ` (rev ${record2.revision})` : ""}` : flattenOneLine(JSON.stringify(record2));
  return `- ${timeStr} (${tag}) ${body}`;
}
function parseDshLogLine(level, rawLine, sourceFile = "") {
  const m = LOG_ENTRY_RE.exec(rawLine);
  if (!m) return null;
  const time3 = m[1];
  const kind = (m[2] || "").trim();
  const text = (m[3] || "").trim();
  const ts = Date.parse(time3.replace(" ", "T")) || 0;
  const sidMatch = kind.match(/:([A-Za-z0-9_-]+)$/);
  const conversationId = sidMatch ? sidMatch[1] : void 0;
  const platform = kind.match(/:(antigravity|codex|pi|opencode|dsh):[^:]+$/)?.[1];
  let summary = text;
  let nextStep = "";
  if (level === "L1") {
    const nextMatch = text.match(/[｜|]\s*下一步[：:]\s*([^｜|]+)$/);
    if (nextMatch) {
      nextStep = nextMatch[1].trim();
      summary = text.slice(0, nextMatch.index).trim();
    }
  }
  const subKind = sourceFile.toLowerCase().includes("ledger-changes") ? "audit" : level === "L0" ? "milestone" : void 0;
  return { ts, time: time3, level, subKind, kind, conversationId, platform, text, summary, nextStep, raw: rawLine };
}
function isAuditL0Action(record2 = {}) {
  if (record2.audit === true) return true;
  const act = String(record2.action || "").toLowerCase();
  return act.startsWith("ledger_write") || act.startsWith("ledger_archive") || act.startsWith("ledger_handoff") || act.startsWith("ledger_triage") || act.startsWith("principles_") || act.startsWith("card_");
}
function appendActivityLog(projectRoot, level, record2 = {}) {
  try {
    if (!LOG_LEVELS.includes(level)) return { ok: false, skipped: "invalid_level" };
    const manifest = readManifest(projectRoot);
    if (!manifest) return { ok: false, skipped: "no_manifest" };
    const settings = resolveEffectiveSettings(manifest, null, record2.platform);
    if (!settings.logLevels?.[level]) return { ok: true, skipped: "level_disabled" };
    const paths = resolveProjectPaths(projectRoot, manifest);
    ensureDir(paths.logDir);
    const now = /* @__PURE__ */ new Date();
    const timeStr = formatLocalTime(now, true);
    const fileKey = level === "L0" && isAuditL0Action(record2) ? "L0_AUDIT" : level;
    const filePath = resolveLogTargetFile(paths.logDir, fileKey, now, manifest.archiveWeekMode || "month");
    const line = formatDshLogLine(level, timeStr, record2, settings);
    const needsHeader = !fs6.existsSync(filePath) || fs6.statSync(filePath).size === 0;
    const prefix = needsHeader ? LOG_HEADERS[fileKey] || "" : "";
    fs6.appendFileSync(filePath, `${prefix}${line}
`, "utf8");
    const entry = {
      ts: now.getTime(),
      time: timeStr,
      level,
      subKind: fileKey === "L0_AUDIT" ? "audit" : void 0,
      ...record2,
      line
    };
    return { ok: true, filePath, entry };
  } catch (err) {
    return { ok: false, error: String(err?.message || err) };
  }
}
function collectLogFilesRecursive(dir, targetLevels, filePrefixFilter = null) {
  const out = [];
  function walk(d) {
    let entries;
    try {
      entries = fs6.readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      const full = path7.join(d, ent.name);
      if (ent.isDirectory()) {
        if (ent.name === "capsules") continue;
        walk(full);
      } else if (ent.isFile()) {
        const m = /^(L[0-4])-.*\.(md|jsonl)$/i.exec(ent.name);
        if (m && targetLevels.includes(m[1].toUpperCase())) {
          if (filePrefixFilter && !ent.name.toLowerCase().startsWith(filePrefixFilter.toLowerCase())) {
            continue;
          }
          out.push({ abs: full, name: ent.name, level: m[1].toUpperCase(), ext: m[2].toLowerCase() });
        }
      }
    }
  }
  walk(dir);
  out.sort((a, b) => b.abs.localeCompare(a.abs));
  return out;
}
function queryActivityLogs(projectRoot, { level = "all", view = null, limit = null, cursor = 0, query = "", conversationId = null } = {}) {
  const manifest = readManifest(projectRoot);
  if (!manifest) return { ok: false, items: [], error: "\u9879\u76EE\u5C1A\u672A\u521D\u59CB\u5316\u53F0\u8D26\u3002" };
  const paths = resolveProjectPaths(projectRoot, manifest);
  const settings = resolveEffectiveSettings(manifest);
  if (!fs6.existsSync(paths.logDir)) {
    return { ok: true, count: 0, totalMatched: 0, items: [], nextCursor: null, hasMore: false };
  }
  let targetLevels = level === "all" ? LOG_LEVELS : [String(level).toUpperCase()];
  let filePrefixFilter = null;
  if (view && LOG_VIEWS[view]) {
    targetLevels = [LOG_VIEWS[view].level];
    filePrefixFilter = LOG_VIEWS[view].filePrefix;
  }
  const files = collectLogFilesRecursive(paths.logDir, targetLevels, filePrefixFilter);
  const items = [];
  const q = String(query || "").trim().toLowerCase();
  const platform = String(conversationId || "").match(/^(antigravity|codex|pi|opencode|dsh):/)?.[1];
  const shortCid = conversationId ? String(conversationId).slice(platform ? platform.length + 1 : 0).slice(0, 8) : null;
  const defaultLimit = Number(settings.logDefaultLimit) || 30;
  const pageSize = Math.max(1, Math.min(200, Number(limit) || defaultLimit));
  const offset = Math.max(0, Number(cursor) || 0);
  const scanCap = Math.min(4e3, offset + pageSize * 3 + 200);
  for (const file of files) {
    const lines = fs6.readFileSync(file.abs, "utf8").split(/\r?\n/).filter(Boolean).reverse();
    for (const line of lines) {
      let obj = null;
      if (file.ext === "jsonl") {
        try {
          obj = JSON.parse(line);
        } catch {
          continue;
        }
      } else {
        if (!line.startsWith("- ")) continue;
        obj = parseDshLogLine(file.level, line, file.name);
      }
      if (!obj) continue;
      if (platform && obj.platform && platform !== obj.platform) continue;
      if (conversationId && obj.conversationId) {
        if (obj.conversationId !== conversationId && obj.conversationId !== shortCid) continue;
      }
      if (q && !JSON.stringify(obj).toLowerCase().includes(q)) continue;
      items.push(obj);
      if (items.length >= scanCap) break;
    }
    if (items.length >= scanCap) break;
  }
  items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
  const sliced = items.slice(offset, offset + pageSize);
  const hasMore = offset + sliced.length < items.length;
  const nextCursor = hasMore ? offset + sliced.length : null;
  return {
    ok: true,
    view: view || null,
    level: view ? LOG_VIEWS[view]?.level : level,
    count: sliced.length,
    totalMatched: items.length,
    cursor: offset,
    nextCursor,
    hasMore,
    items: sliced
  };
}
function renderRecentWorkSection(projectRoot, maxItems = 6) {
  const res = queryActivityLogs(projectRoot, { level: "L1", limit: maxItems });
  if (!res.ok || res.items.length === 0) return "";
  const now = Date.now();
  const lines = [
    "### \u6700\u8FD1\u7684\u5DE5\u4F5C\uFF08\u5DF2\u7ECF\u505A\u8FC7\u4E86\uFF0C\u4E0D\u8981\u91CD\u505A\uFF09",
    '> \u53D6\u81EA L1 \u56DE\u5408\u5C0F\u7ED3\uFF08\u5012\u5E8F\uFF0C\u6700\u8FD1\u5728\u6700\u4E0A\uFF09\uFF1B\u5982\u9700\u66F4\u65E9\u8BB0\u5F55\u8BF7\u8C03\u7528 `ledger_log({view:"turns"})`\u3002'
  ];
  for (const item of res.items.slice(0, maxItems)) {
    const ago = item.ts ? formatTimeAgo(item.ts, now) : "";
    const nextPart = item.nextStep ? ` \u2192 \u4E0B\u4E00\u6B65\uFF1A${item.nextStep}` : "";
    lines.push(`- **${item.time || ""}\uFF08${ago}\uFF09**\uFF1A${item.summary || ""}${nextPart}`);
  }
  return lines.join("\n");
}
function getLatestActivityTimestampMs(projectRoot) {
  try {
    const res = queryActivityLogs(projectRoot, { level: "L1", limit: 1 });
    return res?.ok && res.items?.[0]?.ts ? Number(res.items[0].ts) || 0 : 0;
  } catch {
    return 0;
  }
}
function capsuleDir() {
  const dir = path7.join(getPluginDataDir(), "capsules");
  ensureDir(dir);
  return dir;
}
function capsuleFilePath(conversationId) {
  const safeId = String(conversationId || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
  return path7.join(capsuleDir(), `${safeId}.json`);
}
function pruneCapsuleStoreSessions(maxSessions = 40) {
  const limit = Math.max(1, Number(maxSessions) || 40);
  try {
    const dir = capsuleDir();
    const files = fs6.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith(".json")).map((e) => {
      const abs = path7.join(dir, e.name);
      return { abs, mtimeMs: fs6.statSync(abs).mtimeMs };
    }).sort((a, b) => b.mtimeMs - a.mtimeMs);
    if (files.length > limit) {
      for (const stale of files.slice(limit)) {
        try {
          fs6.unlinkSync(stale.abs);
        } catch {
        }
      }
    }
  } catch {
  }
}
function loadCapsule(conversationId) {
  return readJsonSafe(capsuleFilePath(conversationId), {
    conversationId,
    userQuotes: [],
    errors: [],
    changedFiles: [],
    transcriptPath: null,
    lastSeq: 0,
    updatedAt: null
  });
}
function recordCapsuleMatter(conversationId, { userQuote, errorText, changedFile, transcriptPath, seq } = {}, settings = null) {
  if (!conversationId) return null;
  const cap = loadCapsule(conversationId);
  const now = formatLocalTime(/* @__PURE__ */ new Date(), true);
  const maxUserChars = Number(settings?.capsuleUserMsgChars) || 1200;
  const maxErrChars = Number(settings?.capsuleErrorChars) || 1200;
  const maxArtifacts = Math.max(20, Number(settings?.capsuleArtifactMax) || 100);
  const maxQuotesStore = Math.max(60, (Number(settings?.capsuleUserMsgMax) || 12) * 3);
  const maxErrorsStore = Math.max(40, (Number(settings?.capsuleErrorMax) || 8) * 3);
  if (transcriptPath) cap.transcriptPath = transcriptPath;
  if (Number.isFinite(seq) && seq > (cap.lastSeq || 0)) cap.lastSeq = seq;
  if (userQuote && String(userQuote).trim()) {
    const text = String(userQuote).trim();
    const last = cap.userQuotes[cap.userQuotes.length - 1];
    if (!last || last.text !== text.slice(0, maxUserChars)) {
      cap.userQuotes.push({ time: now, seq: seq ?? cap.lastSeq, text: text.slice(0, maxUserChars) });
      if (cap.userQuotes.length > maxQuotesStore) cap.userQuotes = cap.userQuotes.slice(-maxQuotesStore);
    }
  }
  if (errorText && String(errorText).trim()) {
    const text = String(errorText).trim();
    cap.errors.push({ time: now, seq: seq ?? cap.lastSeq, text: text.slice(0, maxErrChars) });
    if (cap.errors.length > maxErrorsStore) cap.errors = cap.errors.slice(-maxErrorsStore);
  }
  if (changedFile && String(changedFile).trim()) {
    const fp = String(changedFile).trim();
    if (!cap.changedFiles.includes(fp)) {
      cap.changedFiles.push(fp);
      if (cap.changedFiles.length > maxArtifacts) cap.changedFiles = cap.changedFiles.slice(-maxArtifacts);
    }
  }
  cap.updatedAt = now;
  writeJsonAtomic(capsuleFilePath(conversationId), cap);
  if (settings?.capsuleStoreSessions) {
    pruneCapsuleStoreSessions(settings.capsuleStoreSessions);
  }
  return cap;
}
function renderCapsuleText(conversationId, settings, { nowMs = Date.now(), cycleCutoffMs = 0 } = {}) {
  const cap = loadCapsule(conversationId);
  const maxQuotes = Number(settings?.capsuleUserMsgMax ?? settings?.capsuleMaxUserQuotes) || 12;
  const maxUserChars = Number(settings?.capsuleUserMsgChars) || 600;
  const maxErrors = Number(settings?.capsuleErrorMax ?? settings?.capsuleMaxErrors) || 8;
  const maxErrChars = Number(settings?.capsuleErrorChars) || 600;
  const maxArtifacts = Number(settings?.capsuleArtifactMax) || 20;
  const maxChars = Number(settings?.capsuleMaxChars) || 12e3;
  const parseTs = (t) => {
    const ms = Date.parse(String(t || "").replace(" ", "T"));
    return Number.isFinite(ms) ? ms : 0;
  };
  const lines = ["### \u9AD8\u4FDD\u771F\u9010\u5B57\u80F6\u56CA\uFF08\u538B\u7F29/\u63A5\u529B\u4FDD\u5E95\u6307\u9488 \xB7 \u5168\u5E26\u771F\u5B9E\u65F6\u95F4\u6233\uFF09"];
  if (cap.transcriptPath) {
    lines.push(`- \u539F\u59CB\u8F68\u8FF9\u91CD\u8BFB\u5165\u53E3\uFF1A\`ledger_recall\`\uFF08\u5DF2\u8BB0\u5F55\u81F3 seq ${cap.lastSeq || 0}\uFF1B\u5168\u91CF\u539F\u8BDD\u89C1 L4 \u4E0E\u672C\u4F1A\u8BDD\u78C1\u76D8\u80F6\u56CA\u539F\u4EF6\uFF09`);
  }
  if (cap.changedFiles.length > 0) {
    lines.push(`- \u672C\u4F1A\u8BDD\u53D8\u66F4\u6587\u4EF6\uFF08${cap.changedFiles.length}\uFF09\uFF1A${cap.changedFiles.slice(-maxArtifacts).join(" \xB7 ")}`);
  }
  const quotes = cap.userQuotes.slice(-maxQuotes);
  if (quotes.length > 0) {
    lines.push("- **\u7528\u6237\u539F\u8BDD\u6458\u5F55**\uFF08\u4FDD\u7559\u8DE8\u5929\u4E0A\u4E0B\u6587\uFF1B\u65F6\u95F4\u8D8A\u8FD1\u6743\u91CD\u8D8A\u9AD8\uFF0C\u5386\u53F2\u8BDD\u8BED\u4E0D\u8986\u76D6\u5F53\u524D\u6307\u4EE4\uFF09\uFF1A");
    for (const q of [...quotes].reverse()) {
      const txt = String(q.text || "").replace(/\r?\n/g, " ");
      const clipped = txt.length > maxUserChars ? txt.slice(0, maxUserChars - 1) + "\u2026" : txt;
      const qTs = parseTs(q.time);
      const age = qTs ? formatTimeAgo(qTs, nowMs) : "";
      const isOlder = cycleCutoffMs > 0 && qTs > 0 && qTs < cycleCutoffMs;
      const prefix = isOlder ? "\u{1F570}\uFE0F \u8F83\u65E9" : "\u{1F525} \u8FD1\u671F";
      lines.push(`  - [${prefix} \xB7 ${q.time}${age ? `\uFF08${age}\uFF09` : ""} #${q.seq}] ${clipped}`);
    }
  }
  const errs = cap.errors.slice(-maxErrors);
  if (errs.length > 0) {
    lines.push("- **\u62A5\u9519\u539F\u6587\u6458\u5F55**\uFF08\u5E26\u65F6\u95F4\u6233\uFF1B\u8F83\u65E9\u62A5\u9519\u8BF7\u5148\u6838\u5B9E\u662F\u5426\u5DF2\u4FEE\u901A\uFF0C\u52FF\u8BEF\u5F53\u73B0\u884C\u963B\u585E\uFF09\uFF1A");
    for (const e of [...errs].reverse()) {
      const txt = String(e.text || "").replace(/\r?\n/g, " ");
      const clipped = txt.length > maxErrChars ? txt.slice(0, maxErrChars - 1) + "\u2026" : txt;
      const eTs = parseTs(e.time);
      const age = eTs ? formatTimeAgo(eTs, nowMs) : "";
      const isOldErr = cycleCutoffMs > 0 && eTs > 0 && eTs < cycleCutoffMs;
      const errTag = isOldErr ? "\u26A0\uFE0F \u4E0A\u5468\u671F\u8F83\u65E9\u62A5\u9519 \xB7 \u8BF7\u5148\u6838\u5B9E" : "\u672C\u5468\u671F\u62A5\u9519";
      lines.push(`  - [${errTag} \xB7 ${e.time}${age ? `\uFF08${age}\uFF09` : ""} #${e.seq}] ${clipped}`);
    }
  }
  let out = lines.join("\n");
  if (out.length > maxChars) {
    out = out.slice(0, maxChars - 36) + "\n\u2026\uFF08\u5DF2\u6309\u9884\u7B97\u622A\u65AD\uFF1B\u5B8C\u6574\u539F\u4EF6\u5728 L4/\u80F6\u56CA\u6587\u4EF6\uFF09";
  }
  return out;
}
function isPrecededByManualCompact(parsedEvents, idx) {
  const start = Math.max(0, idx - 5);
  for (let j = idx - 1; j >= start; j--) {
    const ev = parsedEvents[j];
    if (!ev) continue;
    const src = String(ev.source || "").toUpperCase();
    const t = String(ev.type || "").toUpperCase();
    if (t === "CHECKPOINT" || t === "PLANNER_RESPONSE") return false;
    if (src === "USER_EXPLICIT" || t === "USER_INPUT") {
      const body = String(ev.content || "");
      const m = body.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i);
      const userLine = (m ? m[1] : body).trim();
      return /^\/compact\b/i.test(userLine);
    }
  }
  return false;
}
function resolveTranscriptPath(conversationId = null, explicitPath = null) {
  if (explicitPath) return fs6.existsSync(explicitPath) ? explicitPath : null;
  if (conversationId) {
    const cap = loadCapsule(conversationId);
    if (cap?.transcriptPath && fs6.existsSync(cap.transcriptPath)) {
      return cap.transcriptPath;
    }
    const rawId = String(conversationId).replace(/^antigravity:/, "");
    if (!/^[a-z0-9_-]+$/i.test(rawId) || process.env.LEDGER_MEMORY_ISOLATE_LEGACY === "1") return null;
    const candidate = path7.join(
      os2.homedir(),
      ".gemini",
      "antigravity",
      "brain",
      rawId,
      ".system_generated",
      "logs",
      "transcript.jsonl"
    );
    if (fs6.existsSync(candidate)) return candidate;
  }
  return null;
}
function detectActualCompactionLimit({ modelWindowTokens = 1e6 } = {}) {
  if (process.env.LEDGER_MEMORY_ISOLATE_LEGACY === "1") {
    return { limitTokens: modelWindowTokens, source: "model-window-default", maxObservedTokens: 0 };
  }
  const brainDir = path7.join(os2.homedir(), ".gemini", "antigravity", "brain");
  let binaryMtime = 0;
  let binarySize = 0;
  try {
    const lsPath = path7.join(
      process.env.LOCALAPPDATA || path7.join(os2.homedir(), "AppData", "Local"),
      "Programs",
      "antigravity",
      "resources",
      "bin",
      "language_server.exe"
    );
    if (fs6.existsSync(lsPath)) {
      const st = fs6.statSync(lsPath);
      binaryMtime = st.mtimeMs;
      binarySize = st.size;
    }
  } catch {
  }
  let patchManifestLimit = 0;
  try {
    const patchesDir = path7.join(os2.homedir(), ".gemini", "agy-patches");
    if (binarySize > 0 && fs6.existsSync(patchesDir)) {
      const files = fs6.readdirSync(patchesDir, { withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith(".json") && e.name.toLowerCase().includes("language_server")).map((e) => {
        const full = path7.join(patchesDir, e.name);
        return { full, mtime: fs6.statSync(full).mtimeMs };
      }).sort((a, b) => b.mtime - a.mtime);
      for (const f of files) {
        const m = readJsonSafe(f.full, null);
        const lim = Number(m?.context_limit);
        const pSize = Number(m?.patched_size);
        if (Number.isFinite(lim) && lim > 0 && pSize === binarySize) {
          patchManifestLimit = lim;
          break;
        }
      }
    }
  } catch {
  }
  let observedAutoCheckpointLimit = 0;
  let maxObservedTokens = 0;
  if (fs6.existsSync(brainDir)) {
    try {
      for (const ent of fs6.readdirSync(brainDir, { withFileTypes: true })) {
        if (!ent.isDirectory()) continue;
        const p = path7.join(brainDir, ent.name, ".system_generated", "logs", "transcript.jsonl");
        if (!fs6.existsSync(p)) continue;
        const stat = fs6.statSync(p);
        if (binaryMtime > 0 && stat.mtimeMs < binaryMtime) continue;
        const parsed = [];
        for (const line of fs6.readFileSync(p, "utf8").split(/\r?\n/)) {
          if (!line) continue;
          try {
            parsed.push(JSON.parse(line));
          } catch {
          }
        }
        let lastCtx = 0;
        for (let i = 0; i < parsed.length; i++) {
          const obj = parsed[i];
          const inTok = Number(obj.input_tokens) || 0;
          const cacheTok = Number(obj.cache_read_tokens) || 0;
          const typeStr = String(obj.type || "").toLowerCase();
          const isCp = typeStr.includes("compact") || typeStr === "checkpoint" || obj.source === "SYSTEM" && String(obj.content || "").includes("Conversation compacted");
          if (!isCp && (inTok > 0 || cacheTok > 0)) {
            lastCtx = inTok + cacheTok;
            if (lastCtx > maxObservedTokens) maxObservedTokens = lastCtx;
          }
          if (isCp) {
            const isManual = isPrecededByManualCompact(parsed, i);
            const isBrowserSubagentCp = String(obj.content || "").startsWith("# Browser Session Checkpoint");
            const cpTok = inTok + cacheTok || lastCtx;
            if (!isManual && !isBrowserSubagentCp && cpTok > 0) {
              observedAutoCheckpointLimit = Math.max(observedAutoCheckpointLimit, cpTok);
            }
          }
        }
      }
    } catch {
    }
  }
  if (patchManifestLimit > 0) {
    return {
      limitTokens: patchManifestLimit,
      source: "patch-manifest",
      maxObservedTokens
    };
  }
  if (observedAutoCheckpointLimit > 0) {
    return {
      limitTokens: observedAutoCheckpointLimit,
      source: "measured-checkpoint",
      maxObservedTokens
    };
  }
  return {
    limitTokens: Math.max(modelWindowTokens, maxObservedTokens),
    source: maxObservedTokens > 0 ? "model-window-unclamped" : "model-window-default",
    maxObservedTokens
  };
}
function estimateTranscriptPressure(transcriptPath, estimatedContextChars = 4e5, { compactionLimitTokens = null, modelWindowTokens = 1e6 } = {}) {
  if (!transcriptPath || !fs6.existsSync(transcriptPath)) {
    return { available: false, totalChars: 0, stepCount: 0, ratio: 0 };
  }
  try {
    const stat = fs6.statSync(transcriptPath);
    const raw = fs6.readFileSync(transcriptPath, "utf8");
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = [];
    for (const line of lines) {
      try {
        parsed.push(JSON.parse(line));
      } catch {
      }
    }
    let compactDetected = false;
    let compactCount = 0;
    let manualCompactCount = 0;
    let autoCompactCount = 0;
    let lastCompactKind = null;
    let lastCompactStepIndex = null;
    let lastStepIdx = 0;
    let lastModel = null;
    let lastInputTokens = 0;
    let lastCacheReadTokens = 0;
    let lastOutputTokens = 0;
    let lastTurnStepIndex = null;
    let cumulativeInputTokens = 0;
    let cumulativeOutputTokens = 0;
    let hasOutputUsage = false;
    let cumulativeCacheReadTokens = 0;
    let hasTokenMetrics = false;
    for (let i = 0; i < parsed.length; i++) {
      const obj = parsed[i];
      if (!obj || typeof obj !== "object") continue;
      lastStepIdx = Math.max(lastStepIdx, Number.isFinite(obj.step_index) ? obj.step_index : i);
      const typeStr = String(obj.type || "").toLowerCase();
      const isCp = !String(obj.content || "").startsWith("# Browser Session Checkpoint") && (/^(?:compact|compacted|compaction|checkpoint|context_compacted)$/.test(typeStr) || obj.source === "SYSTEM" && String(obj.content || "").includes("Conversation compacted"));
      if (isCp) {
        compactDetected = true;
        compactCount += 1;
        const isManual = isPrecededByManualCompact(parsed, i);
        if (isManual) {
          manualCompactCount += 1;
          lastCompactKind = "manual";
        } else {
          autoCompactCount += 1;
          lastCompactKind = "auto";
        }
        lastCompactStepIndex = Number.isFinite(obj.step_index) ? obj.step_index : lastStepIdx;
      }
      const inTok = Number(obj.input_tokens);
      const cacheTok = Number(obj.cache_read_tokens);
      const outTok = Number.isSafeInteger(obj.output_tokens) && obj.output_tokens >= 0 ? obj.output_tokens : NaN;
      if (Number.isFinite(outTok)) hasOutputUsage = true;
      if (Number.isFinite(inTok) || Number.isFinite(cacheTok) || Number.isFinite(outTok)) {
        hasTokenMetrics = true;
        const validIn = Number.isFinite(inTok) ? inTok : 0;
        const validCache = Number.isFinite(cacheTok) ? cacheTok : 0;
        const validOut = Number.isFinite(outTok) ? outTok : 0;
        cumulativeInputTokens += validIn;
        cumulativeOutputTokens += validOut;
        cumulativeCacheReadTokens += validCache;
        if (!isCp && (validIn > 0 || validCache > 0)) {
          lastInputTokens = validIn;
          lastCacheReadTokens = validCache;
          lastOutputTokens = validOut;
          lastTurnStepIndex = Number.isFinite(obj.step_index) ? obj.step_index : lastStepIdx;
          if (obj.model) lastModel = String(obj.model);
        }
      }
    }
    const totalChars = stat.size;
    const activeContextTokens = lastCacheReadTokens + lastInputTokens;
    const nextTurnEstimatedTokens = activeContextTokens + lastOutputTokens;
    if (hasTokenMetrics && activeContextTokens > 0) {
      const win = Math.max(5e4, Number(modelWindowTokens) || 1e6);
      const detected = Number.isFinite(Number(compactionLimitTokens)) && Number(compactionLimitTokens) > 0 ? { limitTokens: Number(compactionLimitTokens), source: "configured", maxObservedTokens: activeContextTokens } : detectActualCompactionLimit({ modelWindowTokens: win });
      const limit = Math.max(activeContextTokens, Math.max(5e4, detected.limitTokens));
      const ratio2 = Math.min(1, activeContextTokens / limit);
      const cacheHitRate = Number((lastCacheReadTokens / activeContextTokens).toFixed(4));
      return {
        available: true,
        mode: "tokens",
        transcriptPath,
        model: lastModel,
        totalChars,
        stepCount: lines.length,
        lastStepIdx,
        lastTurnStepIndex,
        activeContextTokens,
        nextTurnEstimatedTokens,
        inputTokens: lastInputTokens,
        cacheReadTokens: lastCacheReadTokens,
        outputTokens: lastOutputTokens,
        cacheHitRate,
        cacheHitPercent: Math.round(cacheHitRate * 100),
        compactionLimitTokens: limit,
        compactionLimitSource: detected.source,
        maxObservedTokens: detected.maxObservedTokens || activeContextTokens,
        remainingToCompactionTokens: Math.max(0, limit - activeContextTokens),
        modelWindowTokens: win,
        modelWindowPercent: Number((activeContextTokens / win * 100).toFixed(1)),
        cumulativeInputTokens,
        cumulativeOutputTokens: hasOutputUsage ? cumulativeOutputTokens : null,
        cumulativeCacheReadTokens,
        ratio: Number(ratio2.toFixed(4)),
        percent: Math.round(ratio2 * 100),
        compactDetected,
        compactCount,
        manualCompactCount,
        autoCompactCount,
        lastCompactKind,
        lastCompactStepIndex
      };
    }
    const ratio = Math.min(1, totalChars / Math.max(5e4, estimatedContextChars));
    return {
      available: true,
      mode: "chars",
      cumulativeOutputTokens: hasOutputUsage ? cumulativeOutputTokens : null,
      transcriptPath,
      model: lastModel,
      totalChars,
      stepCount: lines.length,
      lastStepIdx,
      ratio: Number(ratio.toFixed(4)),
      percent: Math.round(ratio * 100),
      compactDetected,
      compactCount,
      manualCompactCount,
      autoCompactCount,
      lastCompactKind,
      lastCompactStepIndex
    };
  } catch {
    return { available: false, totalChars: 0, stepCount: 0, ratio: 0 };
  }
}

// packages/core/src/project.js
function locksFilePath() {
  return path8.join(getPluginDataDir(), "locks.json");
}
function registryFilePath() {
  return path8.join(getPluginDataDir(), "projects.json");
}
function sessionContextFilePath() {
  return path8.join(getPluginDataDir(), "session-context.json");
}
function isPluginInstallDir(dirPath) {
  if (!dirPath) return false;
  try {
    const norm = normalizePathKey(dirPath);
    const defaultInstall = normalizePathKey(
      path8.join(os3.homedir(), ".gemini", "config", "plugins", "agy-ledger-memory")
    );
    if (norm === defaultInstall) return true;
    const pj = path8.join(dirPath, "plugin.json");
    if (fs7.existsSync(pj)) {
      const m = readJsonSafe(pj, null);
      if (m?.name === "agy-ledger-memory") return true;
    }
  } catch {
  }
  return false;
}
function recordSessionContext(conversationId, { cwd = null, workspacePaths = [], transcriptPath = null, platform = null } = {}) {
  try {
    return withFileLock("session-context", () => {
      const store = readJsonSafe(sessionContextFilePath(), { sessions: {}, lastActive: null });
      const cleanWs = (Array.isArray(workspacePaths) ? workspacePaths : []).filter((p) => typeof p === "string" && p.trim() && !isPluginInstallDir(p) && fs7.existsSync(p)).map((p) => resolveRealSafe(p));
      const cleanCwd = cwd && !isPluginInstallDir(cwd) && fs7.existsSync(cwd) ? resolveRealSafe(cwd) : cleanWs[0] || null;
      const now = Date.now();
      const rawCid = conversationId || "default";
      const key = normalizeSessionKey(rawCid, platform);
      const prev = store.sessions?.[key] || {};
      const entry = {
        conversationId: rawCid,
        sessionKey: key,
        platform: platform || prev.platform || null,
        cwd: cleanCwd || prev.cwd || null,
        workspacePaths: cleanWs.length > 0 ? cleanWs : prev.workspacePaths || [],
        transcriptPath: transcriptPath || prev.transcriptPath || null,
        updatedAt: now
      };
      store.sessions = store.sessions || {};
      store.sessions[key] = entry;
      const entries = Object.entries(store.sessions).sort((a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0)).slice(0, 80);
      store.sessions = Object.fromEntries(entries);
      if (entry.cwd || entry.workspacePaths.length > 0) {
        store.lastActive = entry;
      }
      writeJsonAtomic(sessionContextFilePath(), store);
      return entry;
    });
  } catch {
    return null;
  }
}
function getSessionContext(conversationId = null, platform = null) {
  const store = readJsonSafe(sessionContextFilePath(), { sessions: {}, lastActive: null });
  if (conversationId) {
    const key = normalizeSessionKey(conversationId, platform);
    return store.sessions?.[key] || null;
  }
  return store.lastActive || null;
}
function loadLocks() {
  return readJsonSafe(locksFilePath(), {});
}
function getSessionLock(conversationId) {
  if (!conversationId) return null;
  const locks = loadLocks();
  const entry = locks[conversationId];
  if (!entry || !entry.projectRoot) return null;
  if (!fs7.existsSync(entry.projectRoot)) {
    delete locks[conversationId];
    writeJsonAtomic(locksFilePath(), locks);
    return null;
  }
  return entry;
}
function registerKnownProject(projectRoot) {
  if (!projectRoot || !fs7.existsSync(projectRoot)) return;
  const realRoot = resolveRealSafe(projectRoot);
  const found = findManifestFile(realRoot);
  if (!found) return;
  const manifest = readJsonSafe(found.absPath, null);
  withFileLock("projects", () => {
    const list = readJsonSafe(registryFilePath(), []);
    const key = normalizePathKey(realRoot);
    const now = formatLocalTime(/* @__PURE__ */ new Date(), true);
    const item = {
      projectRoot: realRoot,
      name: path8.basename(realRoot),
      projectId: manifest?.projectId || null,
      protocolVersion: protocolVersionOf(manifest, found.fileName),
      manifestFile: found.fileName,
      lastSeenAt: now
    };
    const next = list.filter((p) => normalizePathKey(p.projectRoot) !== key);
    next.unshift(item);
    writeJsonAtomic(registryFilePath(), next.slice(0, 120));
  });
}
function resolveProjectRoot({ projectRoot, cwd, conversationId, platform } = {}) {
  const ctx = getSessionContext(conversationId, platform);
  const rawCwd = cwd || process.cwd();
  const effectiveCwd = isPluginInstallDir(rawCwd) ? ctx?.cwd || ctx?.workspacePaths?.[0] || rawCwd : rawCwd;
  if (projectRoot) {
    const abs = isAbsoluteAnywhere(projectRoot) ? resolveRealSafe(projectRoot) : resolveRealSafe(path8.join(effectiveCwd, projectRoot));
    return { projectRoot: abs, source: "explicit" };
  }
  const baseCwd = resolveRealSafe(effectiveCwd);
  if (!isPluginInstallDir(baseCwd) && hasAnyManifest(baseCwd)) {
    return { projectRoot: baseCwd, source: "cwd" };
  }
  const targetCid = conversationId || ctx?.conversationId;
  if (targetCid) {
    const lock = getSessionLock(normalizeSessionKey(targetCid, platform));
    if (lock?.projectRoot) {
      return { projectRoot: resolveRealSafe(lock.projectRoot), source: "lock" };
    }
  }
  if (ctx?.cwd && !isPluginInstallDir(ctx.cwd)) {
    const ctxRoot = resolveRealSafe(ctx.cwd);
    if (hasAnyManifest(ctxRoot)) {
      return { projectRoot: ctxRoot, source: "hook-context" };
    }
    return { projectRoot: ctxRoot, source: "hook-context-uninitialized" };
  }
  return { projectRoot: baseCwd, source: "cwd-uninitialized" };
}
function readManifest(projectRoot) {
  const found = findManifestFile(projectRoot);
  if (!found) return null;
  const manifest = readJsonSafe(found.absPath, null);
  if (!manifest) return null;
  Object.defineProperty(manifest, "_manifestFile", {
    value: found.fileName,
    enumerable: false,
    configurable: true,
    writable: true
  });
  registerKnownProject(projectRoot);
  return manifest;
}
function resolveProjectPaths(projectRoot, manifest) {
  const root = resolveRealSafe(projectRoot);
  const isV3 = Boolean(manifest?.memoryRoot);
  const memoryRoot = isV3 ? path8.join(root, manifest.memoryRoot) : root;
  if (!isUnderReal(root, memoryRoot)) {
    throw new Error(`\u5B89\u5168\u62D2\u7EDD\uFF1AmemoryRoot \u8D8A\u754C (${manifest.memoryRoot})`);
  }
  const safeJoin = (rel) => {
    if (!rel) return null;
    if (isAbsoluteAnywhere(rel)) {
      throw new Error(`\u5B89\u5168\u62D2\u7EDD\uFF1A\u6E05\u5355\u4E2D\u4E0D\u5141\u8BB8\u7EDD\u5BF9\u8DEF\u5F84 (${rel})`);
    }
    const target = path8.join(memoryRoot, rel);
    if (!isUnderReal(memoryRoot, target)) {
      throw new Error(`\u5B89\u5168\u62D2\u7EDD\uFF1A\u8BB0\u5FC6\u8DEF\u5F84\u8D8A\u754C (${rel})`);
    }
    return target;
  };
  const manifestFile = manifestFileNameOf(manifest, root);
  const protoVer = protocolVersionOf(manifest, manifestFile);
  return {
    projectRoot: root,
    manifestFile,
    manifestPath: path8.join(root, manifestFile),
    memoryRoot,
    isV3,
    isV4: protoVer >= PROTOCOL_V4,
    protocolVersion: protoVer,
    activePath: safeJoin(manifest?.active || "LEDGER.md"),
    journalPath: safeJoin(manifest?.journal || "JOURNAL.md"),
    principlesPath: safeJoin(manifest?.principles || "PRINCIPLES.md"),
    decisionsDir: manifest?.decisionsDir ? safeJoin(manifest.decisionsDir) : null,
    decisionsFile: manifest?.decisions ? safeJoin(manifest.decisions) : null,
    goalsDir: manifest?.goalsDir ? safeJoin(manifest.goalsDir) : null,
    lessonsDir: manifest?.lessonsDir ? safeJoin(manifest.lessonsDir) : null,
    archiveDir: safeJoin(manifest?.archiveDir || "_ledger-archive"),
    logDir: manifest?.logDir ? safeJoin(manifest.logDir) : safeJoin("_ledger-log"),
    stashDir: safeJoin(manifest?.stashDir || "_stash"),
    handoffDir: safeJoin(manifest?.handoffDir || "_handoff"),
    extensionsDir: safeJoin("extensions"),
    backupDir: safeJoin("_backup"),
    securityPath: safeJoin("SECURITY.md")
  };
}
function discoverSubprojects(workspaceRoot) {
  const found = [];
  try {
    for (const ent of fs7.readdirSync(workspaceRoot, { withFileTypes: true })) {
      if (!ent.isDirectory() || ent.name.startsWith(".") || ent.name === "node_modules") continue;
      const full = path8.join(workspaceRoot, ent.name);
      if (hasAnyManifest(full)) {
        found.push({ name: ent.name, path: full });
      }
    }
  } catch {
  }
  return found;
}
function getProjectStatus(projectRoot, conversationId = null) {
  const root = resolveRealSafe(projectRoot);
  const manifest = readManifest(root);
  const lock = conversationId ? getSessionLock(conversationId) : null;
  if (!manifest) {
    const subprojects = discoverSubprojects(root);
    return {
      initialized: false,
      projectRoot: root,
      lock,
      subprojects,
      message: subprojects.length > 0 ? `\u5F53\u524D\u76EE\u5F55\u672A\u5EFA\u7ACB\u53F0\u8D26\uFF0C\u4F46\u68C0\u6D4B\u5230 ${subprojects.length} \u4E2A\u5DF2\u5EFA\u53F0\u8D26\u7684\u5B50\u9879\u76EE\uFF0C\u53EF\u7528 ledger_lock \u9501\u5B9A\u3002` : "\u5F53\u524D\u76EE\u5F55\u5C1A\u672A\u521D\u59CB\u5316\u9879\u76EE\u53F0\u8D26\uFF0C\u8BF7\u5F81\u5F97\u4F7F\u7528\u8005\u540C\u610F\u540E\u8C03\u7528 ledger_init\u3002"
    };
  }
  const paths = resolveProjectPaths(root, manifest);
  const settings = resolveEffectiveSettings(manifest);
  const activeText = readTextSafe(paths.activePath) || "";
  const activeLines = countLines(activeText);
  const countFiles = (dir) => {
    if (!dir || !fs7.existsSync(dir)) return 0;
    try {
      return fs7.readdirSync(dir).filter((f) => f.endsWith(".md")).length;
    } catch {
      return 0;
    }
  };
  const transcriptPath = resolveTranscriptPath(conversationId);
  const contextPressure = estimateTranscriptPressure(transcriptPath, settings.estimatedContextChars, {
    compactionLimitTokens: settings.compactionLimitTokens || null
  });
  return {
    initialized: true,
    projectRoot: root,
    protocolVersion: protocolVersionOf(manifest, paths.manifestFile),
    manifestFile: paths.manifestFile,
    projectId: manifest.projectId || null,
    memoryRoot: paths.memoryRoot,
    revision: manifest.revision || 1,
    activeFile: path8.relative(root, paths.activePath).replace(/\\/g, "/"),
    activeLines,
    maxActiveLines: settings.maxActiveLines,
    overLineLimit: activeLines > settings.maxActiveLines,
    counts: {
      decisions: countFiles(paths.decisionsDir),
      goals: countFiles(paths.goalsDir),
      lessons: countFiles(paths.lessonsDir),
      handoffs: countFiles(paths.handoffDir)
    },
    logLevels: settings.logLevels,
    settingPrecedence: settings.settingPrecedence,
    blockInjection: settings.blockInjection,
    contextPressure,
    lock,
    manifest
  };
}
function locateRelocatedMemoryFile(memoryRoot, projectId, kind, key) {
  if (!memoryRoot || !fs7.existsSync(memoryRoot)) return null;
  const scanned = scanFingerprints(memoryRoot, projectId || null);
  const hit = scanned.found.find(
    (item) => item.fp?.kind === kind && (item.fp?.key === key || !key && item.fp?.key)
  );
  if (!hit) return null;
  return {
    relocated: true,
    absPath: hit.absPath,
    relPath: hit.path,
    fp: hit.fp,
    warning: `\u6587\u4EF6\u5DF2\u88AB\u6539\u540D\u6216\u642C\u5BB6\uFF1A\u9884\u671F\u4F4D\u7F6E\u672A\u627E\u5230 ${kind}/${key}\uFF0C\u4F46\u901A\u8FC7\u6307\u7EB9\u673A\u68B0\u5BFB\u56DE\u4E8E \`${hit.path}\`\u3002`
  };
}

// packages/core/src/principle-guard.js
var FILE_MUTATION_TOOL_RE = /(write|edit|replace|create|modify|save|delete|remove|rename|move|append|prepend|insert|upsert|patch_file)/i;
var PATCH_TOOL_RE = /(apply_patch|apply_diff|patch)/i;
var SHELL_TOOL_RE = /(^|_)(bash|sh|zsh|shell|run_command|exec|execute_command|terminal|powershell|pwsh|cmd)($|_)/i;
var SHELL_MUTATION_OP_RE = /(>>?|<<|\btee\b|\bsed\s+-i\b|\bawk\b.*-i|\brm\b|\bdel\b|\berase\b|\bRemove-Item\b|\bSet-Content\b|\bAdd-Content\b|\bOut-File\b|\bmv\b|\bMove-Item\b|\bcp\b|\bCopy-Item\b|\btruncate\b|\bpython3?\b|\bnode\b|\bperl\b|\bruby\b)/i;
function resolveProtectedTargets(projectRoot, cwd = "") {
  const baseNames = /* @__PURE__ */ new Set(["PRINCIPLES.MD"]);
  const absKeys = /* @__PURE__ */ new Set();
  const root = projectRoot || cwd || "";
  if (root) {
    try {
      const manifest = readManifest(root);
      if (manifest) {
        const paths = resolveProjectPaths(root, manifest);
        if (paths?.principlesPath) {
          absKeys.add(normalizePathKey(paths.principlesPath));
          const bn = path9.basename(paths.principlesPath).toUpperCase();
          if (bn) baseNames.add(bn);
        }
        if (manifest.principles) {
          const bn = path9.basename(String(manifest.principles)).toUpperCase();
          if (bn) baseNames.add(bn);
        }
      }
    } catch {
    }
  }
  return { baseNames, absKeys, root };
}
function matchesTargetPath(rawPath, targets) {
  if (!rawPath || typeof rawPath !== "string") return null;
  const cleaned = rawPath.trim().replace(/^["']|["']$/g, "");
  if (!cleaned) return null;
  const bn = path9.basename(cleaned.replace(/\\/g, "/")).toUpperCase();
  if (targets.baseNames.has(bn)) return bn;
  if (targets.root && targets.absKeys.size > 0) {
    const resolved = path9.isAbsolute(cleaned) ? cleaned : path9.resolve(targets.root, cleaned);
    if (targets.absKeys.has(normalizePathKey(resolved))) return bn || "PRINCIPLES.MD";
  }
  return null;
}
function collectCandidatePaths(args = {}) {
  const list = [];
  if (!args || typeof args !== "object") return list;
  const singleKeys = [
    "path",
    "Path",
    "filePath",
    "file_path",
    "TargetFile",
    "targetFile",
    "target_file",
    "file",
    "filename",
    "destination",
    "dest",
    "target",
    "old_path",
    "new_path",
    "from",
    "to"
  ];
  for (const k of singleKeys) {
    if (typeof args[k] === "string" && args[k].trim()) list.push(args[k]);
  }
  if (Array.isArray(args.paths)) {
    for (const p of args.paths) {
      if (typeof p === "string" && p.trim()) list.push(p);
    }
  }
  if (Array.isArray(args.files)) {
    for (const f of args.files) {
      if (typeof f === "string" && f.trim()) list.push(f);
      else if (f && typeof f === "object" && typeof (f.path || f.filePath) === "string") {
        list.push(f.path || f.filePath);
      }
    }
  }
  return list;
}
function extractPatchTargets(args = {}) {
  const texts = [];
  for (const k of ["patch", "input", "diff", "content", "Patch", "patchText"]) {
    if (typeof args?.[k] === "string" && args[k].trim()) texts.push(args[k]);
  }
  const found = [];
  const headerRe = /^(?:\*{3}\s+(?:Update|Add|Delete)\s+File:\s*|\*{3}\s+Move\s+to:\s*|\+\+\+\s+(?:b\/)?|---\s+(?:a\/)?)(.+)$/gm;
  for (const text of texts) {
    let m;
    while ((m = headerRe.exec(text)) !== null) {
      const candidate = String(m[1] || "").trim().split(/\t/)[0];
      if (candidate && candidate !== "/dev/null") found.push(candidate);
    }
  }
  return found;
}
function extractShellCommand(args = {}) {
  if (typeof args === "string") return args;
  if (!args || typeof args !== "object") return "";
  for (const k of ["command", "CommandLine", "cmd", "script", "input"]) {
    if (typeof args[k] === "string" && args[k].trim()) return args[k];
  }
  if (Array.isArray(args.argv)) return args.argv.join(" ");
  if (Array.isArray(args.args)) return args.args.join(" ");
  return "";
}
function detectPrincipleMutation(projectRoot, toolName, args = {}, { cwd = "" } = {}) {
  const tName = String(toolName || "").trim();
  if (!tName) return { matched: false };
  if (/^ledger_(propose_principle|principles_access|status|read|search|index|recall|log)$/i.test(tName)) {
    return { matched: false };
  }
  const targets = resolveProtectedTargets(projectRoot, cwd);
  if (PATCH_TOOL_RE.test(tName)) {
    const patchPaths = [...collectCandidatePaths(args), ...extractPatchTargets(args)];
    for (const p of patchPaths) {
      const hit = matchesTargetPath(p, targets);
      if (hit) {
        return {
          matched: true,
          channel: "patch",
          targetName: hit,
          reason: `\u68C0\u6D4B\u5230\u901A\u8FC7\u8865\u4E01\u5DE5\u5177\uFF08${tName}\uFF09\u5C1D\u8BD5\u4FEE\u6539\u6839\u672C\u539F\u5219\u6587\u4EF6\uFF08${hit}\uFF09\uFF0C\u8BF7\u6539\u7528 ledger_propose_principle \u63D0\u8BAE\u6216\u5148\u901A\u8FC7 ledger_principles_access \u7533\u8BF7\u6388\u6743\u3002`
        };
      }
    }
  }
  if (SHELL_TOOL_RE.test(tName)) {
    const cmdText = extractShellCommand(args);
    if (cmdText && SHELL_MUTATION_OP_RE.test(cmdText)) {
      const upperCmd = cmdText.toUpperCase();
      for (const bn of targets.baseNames) {
        if (upperCmd.includes(bn)) {
          return {
            matched: true,
            channel: "shell",
            targetName: bn,
            reason: `\u68C0\u6D4B\u5230\u901A\u8FC7\u7EC8\u7AEF\u547D\u4EE4\uFF08${tName}\uFF09\u5C1D\u8BD5\u6539\u5199\u6839\u672C\u539F\u5219\u6587\u4EF6\uFF08${bn}\uFF09\uFF0C\u8BF7\u6539\u7528 ledger_propose_principle \u63D0\u8BAE\u6216\u5148\u901A\u8FC7 ledger_principles_access \u7533\u8BF7\u6388\u6743\u3002`
          };
        }
      }
    }
    return { matched: false };
  }
  if (FILE_MUTATION_TOOL_RE.test(tName)) {
    for (const p of collectCandidatePaths(args)) {
      const hit = matchesTargetPath(p, targets);
      if (hit) {
        return {
          matched: true,
          channel: "file",
          targetName: hit,
          reason: `\u68C0\u6D4B\u5230\u5C1D\u8BD5\u76F4\u63A5\u4FEE\u6539\u6839\u672C\u539F\u5219\u6587\u4EF6\uFF08${hit}\uFF09\uFF0C\u8BF7\u6539\u7528 ledger_propose_principle \u63D0\u8BAE\u6216\u5148\u901A\u8FC7 ledger_principles_access \u7533\u8BF7\u9650\u65F6\u6388\u6743\u3002`
        };
      }
    }
  }
  return { matched: false };
}

// packages/core/src/cards.js
import fs9 from "node:fs";
import path11 from "node:path";

// packages/core/src/v5-protocol.js
import fs8 from "node:fs";
import path10 from "node:path";
var V5_STATUS_SPECS = Object.freeze({
  active: Object.freeze({
    code: "active",
    label: "\u751F\u6548\u4E2D",
    group: "active",
    inRegularMap: true,
    inWarningPool: false,
    weightMultiplier: 1,
    hint: "\u5F53\u524D\u6B63\u5728\u6267\u884C\u7684\u89C4\u5219\u3001\u6709\u6548\u8BBE\u8BA1\u6216\u73B0\u884C\u771F\u503C"
  }),
  in_progress: Object.freeze({
    code: "in_progress",
    label: "\u63A8\u8FDB\u4E2D",
    group: "active",
    inRegularMap: true,
    inWarningPool: false,
    weightMultiplier: 1.25,
    hint: "\u6B63\u5728\u63A8\u8FDB\u7684\u4EFB\u52A1\u6216\u65B9\u6848\uFF08\u987B\u5199\u660E\u505A\u5230\u54EA\uFF09"
  }),
  blocked: Object.freeze({
    code: "blocked",
    label: "\u53D7\u963B\u5361\u4F4F",
    group: "active",
    inRegularMap: true,
    inWarningPool: false,
    weightMultiplier: 1.2,
    hint: "\u660E\u786E\u5361\u5728\u5916\u90E8/\u5185\u90E8\u4F9D\u8D56\uFF08\u987B\u5199\u660E\u7F3A\u4EC0\u4E48\u624D\u80FD\u89E3\uFF09"
  }),
  unverified: Object.freeze({
    code: "unverified",
    label: "\u5F85\u9A8C\u8BC1",
    group: "active",
    inRegularMap: true,
    inWarningPool: false,
    weightMultiplier: 0.85,
    hint: "\u5199\u4E0B\u4E86\u4F46\u5C1A\u672A\u5B9E\u6D4B\u6838\u9A8C\uFF08\u5524\u9192\u65F6\u5F3A\u5236\u6302 \u26A0\uFE0F\u672A\u9A8C\u8BC1 \u6807\u8BB0\uFF09"
  }),
  failed: Object.freeze({
    code: "failed",
    label: "\u8BD5\u9519\u5931\u8D25",
    group: "warning",
    inRegularMap: false,
    inWarningPool: true,
    weightMultiplier: 0,
    hint: "\u8BD5\u8FC7\u5E76\u8BC1\u5B9E\u8DD1\u4E0D\u901A\uFF08\u5E73\u65F6\u9000\u51FA\u5E38\u89C4\u699C\uFF0C\u8E29\u4E2D\u540C\u65B9\u6848\u9AD8\u4F18\u5F39\u9632\u91CD\u8E29\u8B66\u793A\uFF09"
  }),
  rejected: Object.freeze({
    code: "rejected",
    label: "\u4E3B\u52A8\u5426\u51B3",
    group: "warning",
    inRegularMap: false,
    inWarningPool: true,
    weightMultiplier: 0,
    hint: "\u660E\u786E\u62CD\u677F\u4E0D\u505A\uFF08\u5E73\u65F6\u9759\u9ED8\uFF0C\u518D\u6B21\u63D0\u8BAE\u540C\u65B9\u5411\u65F6\u5F39\u56DE\u7406\u7531\uFF09"
  }),
  done: Object.freeze({
    code: "done",
    label: "\u5DF2\u5B8C\u6210",
    group: "retired",
    inRegularMap: false,
    inWarningPool: false,
    weightMultiplier: 0.25,
    hint: "\u5DF2\u4EA4\u4ED8\u5E76\u9A8C\u8BC1\u901A\u8FC7\u7684\u5386\u53F2\u4E8B\u5B9E\uFF08\u964D\u6743\u9000\u51FA\u524D\u6392\uFF0C\u53EF\u968F\u65F6\u67E5\u9605\uFF09"
  }),
  superseded: Object.freeze({
    code: "superseded",
    label: "\u5DF2\u88AB\u66FF\u4EE3",
    group: "retired",
    inRegularMap: false,
    inWarningPool: false,
    weightMultiplier: 0,
    hint: "\u65E7\u7ED3\u8BBA\u5DF2\u88AB\u65B0\u5361\u63A8\u7FFB\uFF08\u786C\u5254\u9664\u5E38\u89C4\u699C\uFF0C\u68C0\u7D22\u547D\u4E2D\u65F6\u81EA\u52A8\u91CD\u5B9A\u5411\u5230 replaced_by\uFF09"
  }),
  deferred: Object.freeze({
    code: "deferred",
    label: "\u6682\u7F13\u6401\u7F6E",
    group: "retired",
    inRegularMap: false,
    inWarningPool: false,
    weightMultiplier: 0.2,
    hint: "\u4EE5\u540E\u53EF\u80FD\u505A\u3001\u5F53\u524D\u6682\u7F13\uFF08\u6CE8\u660E\u91CD\u542F\u6761\u4EF6\uFF09"
  }),
  deprecated: Object.freeze({
    code: "deprecated",
    label: "\u5DF2\u5E9F\u5F03",
    group: "retired",
    inRegularMap: false,
    inWarningPool: false,
    weightMultiplier: 0,
    hint: "\u4F9D\u8D56\u524D\u63D0\u5DF2\u6D88\u5931\u3001\u4E0D\u518D\u9002\u7528\uFF08\u786C\u5254\u9664\u5E38\u89C4\u699C\uFF0C\u4EC5\u7559\u78C1\u76D8\u4F9B\u8003\u53E4\uFF09"
  }),
  custom: Object.freeze({
    code: "custom",
    label: "\u81EA\u5B9A\u4E49",
    group: "active",
    inRegularMap: true,
    inWarningPool: false,
    weightMultiplier: 1,
    hint: "\u5F00\u53D1\u8005\u4E3B\u52A8\u8981\u6C42\u65F6\u7684\u7279\u522B\u6807\u8BB0\uFF08\u9700\u914D customLabel\uFF0C\u9ED8\u8BA4\u6309 active \u6743\u91CD\u6B63\u5E38\u5C55\u793A\uFF09"
  })
});
var V5_STATUS_LIST = Object.freeze(Object.keys(V5_STATUS_SPECS));
var V5_CONFIDENCE_LIST = Object.freeze(["verified", "inferred", "unverified"]);
function v5NormalizeStatus(raw) {
  if (typeof raw !== "string") return void 0;
  const k = raw.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(V5_STATUS_SPECS, k) ? k : void 0;
}
function v5StatusSpecOf(status) {
  const norm = v5NormalizeStatus(status);
  if (norm !== void 0) return V5_STATUS_SPECS[norm];
  return {
    code: "legacy",
    label: "\u672A\u6807\u6CE8",
    group: "legacy",
    inRegularMap: true,
    inWarningPool: false,
    weightMultiplier: 0.6,
    hint: "\u5C1A\u672A\u8865\u5145 V5 \u62AC\u5934\u7684\u5B58\u91CF\u65E7\u5361\uFF08\u53D6\u6D88\u7F3A\u503C\u7EA2\u5229\uFF0C\u4E0D\u518D\u538B\u8FC7\u73B0\u884C\u5361\uFF09"
  };
}
function v5NormalizeList(val, maxItems = 16) {
  if (typeof val === "string" && val.trimStart().startsWith("[")) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) val = parsed;
    } catch {
      val = (val.slice(val.indexOf("[") + 1).replace(/\]\s*$/, "").match(/"(?:\\.|[^"\\])*"|[^",，、;；|]+/g) ?? []).map((item) => {
        try {
          return item.startsWith('"') ? JSON.parse(item) : item;
        } catch {
          return item;
        }
      });
    }
  }
  const arr = Array.isArray(val) ? val : typeof val === "string" ? val.replace(/^\[/, "").replace(/\]$/, "").split(/[,，、;；|]/) : [];
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const item of arr) {
    const s = String(item ?? "").trim().replace(/^["'`]+|["'`]+$/g, "").trim();
    if (s === "" || seen.has(s)) continue;
    seen.add(s);
    out.push(s);
    if (out.length >= maxItems) break;
  }
  return out;
}
function v5ExtractLineField(headText, patterns) {
  for (const re of patterns) {
    const m = headText.match(re);
    if (m && typeof m[1] === "string" && m[1].trim() !== "") {
      return m[1].trim();
    }
  }
  return "";
}
function parseV5Header(text) {
  const src = String(text ?? "").replace(/^\uFEFF/, "");
  const head = src.slice(0, 3200);
  const fmMatch = head.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const fmRaw = fmMatch ? fmMatch[1] : "";
  const afterFm = fmMatch ? head.slice(fmMatch[0].length) : head;
  const kv = /* @__PURE__ */ Object.create(null);
  if (fmRaw !== "") {
    for (const line of fmRaw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/);
      if (!m) continue;
      const k = m[1].trim();
      if (k === "dsh-fp-front" || k === "ledger-fp-front") continue;
      kv[k] = m[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  const v5MetaLine = v5ExtractLineField(afterFm, [/^>\s*\*\*V5抬头\*\*\s*[:：]\s*(.+)$/m]);
  const v5ScopeLine = v5ExtractLineField(afterFm, [/^>\s*\*\*范围与触发\*\*\s*[:：]\s*(.+)$/m]);
  const v5RelLine = v5ExtractLineField(afterFm, [/^>\s*\*\*替代关系\*\*\s*[:：]\s*(.+)$/m]);
  const extractInlineField = (line, keyName) => {
    if (!line) return "";
    const m = line.match(new RegExp("`" + keyName + ":\\s*([^`]+)`"));
    return m ? m[1].trim() : "";
  };
  kv.status = extractInlineField(v5MetaLine, "status") || kv.status;
  for (const [line, keys] of [
    [v5MetaLine, ["confidence", "created", "updated"]],
    [v5ScopeLine, ["scope", "triggers", "files"]],
    [v5RelLine, ["supersedes", "replaced_by"]]
  ]) {
    for (const key of keys) kv[key] = extractInlineField(line, key) || kv[key];
  }
  if (!kv.customLabel) {
    const clm = v5MetaLine.match(/`status:\s*custom`（([^）]+)）/);
    if (clm) kv.customLabel = clm[1].trim();
    else kv.customLabel = extractInlineField(v5MetaLine, "customLabel");
  }
  const parsedStatus = v5NormalizeStatus(kv.status);
  const isV5 = parsedStatus !== void 0;
  const status = parsedStatus ?? "legacy";
  const customLabel = kv.customLabel || kv.custom_label || "";
  const confidence = V5_CONFIDENCE_LIST.includes(kv.confidence) ? kv.confidence : isV5 ? "verified" : "unverified";
  const created = kv.created || v5ExtractLineField(afterFm, [/^-\s*(?:日期|时间)\s*[:：]\s*(.+)$/m]);
  const updated = kv.updated || created;
  const scope = v5NormalizeList(
    kv.scope || [v5ExtractLineField(afterFm, [/^-\s*适用范围\s*[:：]\s*(.+)$/m])],
    12
  );
  const triggers = v5NormalizeList(kv.triggers, 16);
  const files = v5NormalizeList(
    kv.files || v5ExtractLineField(afterFm, [/^-\s*(?:相关文件|关联锚点|出处)\s*[:：]\s*(.+)$/m]),
    12
  );
  const supersedes = v5NormalizeList(kv.supersedes, 8);
  const replacedBy = (kv.replaced_by || kv.replacedBy || "").trim();
  const summary = v5ExtractLineField(afterFm, [
    /^>\s*\*\*结论与边界\*\*\s*[:：]\s*(.+)$/m,
    /^-\s*正解\s*[:：]\s*(.+)$/m,
    /^-\s*标题\s*[:：]\s*(.+)$/m
  ]) || "";
  const progress = v5ExtractLineField(afterFm, [/^>\s*\*\*进度与去向\*\*\s*[:：]\s*(.+)$/m]);
  const rationale = v5ExtractLineField(afterFm, [
    /^>\s*\*\*为何如此[^*]*\*\*\s*[:：]\s*(.+)$/m,
    /^-\s*根因\s*[:：]\s*(.+)$/m
  ]) || "";
  const headingLine = afterFm.split(/\r?\n/).map((l) => l.trim()).find((l) => /^#{1,3}\s+/.test(l));
  const title = kv.title || (headingLine ? headingLine.replace(/^#+\s*/, "").replace(/\s*<!--\s*(?:dsh-id|ledger-id):[^>]*-->\s*$/, "").trim() : "");
  return {
    isV5,
    legacy: !isV5,
    status,
    statusLabel: status === "custom" && customLabel ? `\u81EA\u5B9A\u4E49:${customLabel}` : v5StatusSpecOf(status).label,
    customLabel,
    confidence,
    title,
    created,
    updated,
    scope,
    triggers,
    files,
    supersedes,
    replacedBy,
    summary,
    progress,
    rationale
  };
}
function renderV5MicroCapsule(refLabel, header, opts = {}) {
  const h = header ?? {};
  const spec = v5StatusSpecOf(h.status);
  const tag = h.status === "failed" || h.status === "rejected" ? `\u26A0\uFE0F${spec.label}` : h.status === "unverified" ? `\u26A0\uFE0F${spec.label}` : h.statusLabel || spec.label;
  const main = (h.summary || h.title || "\uFF08\u65E0\u6458\u8981\uFF09").replace(/\s+/g, " ").trim();
  const extra = (h.rationale || h.progress || "").replace(/\s+/g, " ").trim();
  const maxMain = opts.maxLen ?? 72;
  let body = main;
  if (extra !== "" && body.length < maxMain - 14 && !body.includes(extra.slice(0, 10))) {
    body = `${body}\uFF5C${extra}`;
  }
  if (body.length > maxMain) body = `${body.slice(0, maxMain - 1)}\u2026`;
  const why = opts.why ? `\uFF08\u547D\u4E2D\uFF1A${opts.why}\uFF09` : "";
  return `- **[${refLabel} \xB7 ${tag}]** ${body}${why}`;
}
function v5SafeKey(key) {
  return typeof key === "string" && /^[A-Za-z0-9._-]+$/.test(key) && !/^(?:INDEX|README|SECURITY|\.)$|^\.\.|\.md$/i.test(key);
}
function v5SafeDir(memBase, dirRel) {
  if (typeof dirRel !== "string" || path10.isAbsolute(dirRel) || /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(dirRel)) return false;
  const dir = path10.resolve(memBase, dirRel);
  if (dir === path10.resolve(memBase) || !isUnderReal2(memBase, dir).ok) return false;
  try {
    for (let p = dir; p !== path10.resolve(memBase); p = path10.dirname(p)) {
      if (p === path10.dirname(p) || !fs8.lstatSync(p).isDirectory()) return false;
    }
    return true;
  } catch {
    return false;
  }
}
function v5RegularFile(memBase, file) {
  try {
    return fs8.lstatSync(file).isFile() && isUnderReal2(memBase, file).ok;
  } catch {
    return false;
  }
}
function scanV5LegacyBacklog(memBase, info, errors = []) {
  const items = [];
  const specs = [
    { kind: "decisions", dirRel: info?.decisionsDir },
    { kind: "lessons", dirRel: info?.lessonsDir },
    { kind: "goals", dirRel: info?.goalsDir }
  ];
  const dirs = /* @__PURE__ */ new Set();
  for (const s of specs) {
    if (typeof s.dirRel !== "string" || s.dirRel === "") continue;
    const dirAbs = path10.resolve(memBase, s.dirRel);
    const id = process.platform === "win32" ? dirAbs.toLowerCase() : dirAbs;
    if (!v5SafeDir(memBase, s.dirRel) || dirs.has(id)) {
      errors.push(`\u5361\u7247\u76EE\u5F55\u7F3A\u5931\u3001\u91CD\u590D\u6216\u4E0D\u5B89\u5168\uFF1A${s.dirRel}`);
      continue;
    }
    dirs.add(id);
    let names = [];
    try {
      names = fs8.readdirSync(dirAbs).filter((f) => f.endsWith(".md") && v5SafeKey(f.slice(0, -3))).sort();
    } catch (err) {
      errors.push(`\u626B\u63CF ${s.dirRel} \u5931\u8D25\uFF1A${err}`);
      continue;
    }
    for (const fileName of names) {
      const abs = path10.join(dirAbs, fileName);
      const text = v5RegularFile(memBase, abs) ? readTextSafe2(abs) : void 0;
      if (text === void 0) {
        errors.push(`\u5361\u7247\u4E0D\u53EF\u8BFB\u6216\u4E0D\u5B89\u5168\uFF1A${s.dirRel}/${fileName}`);
        continue;
      }
      const hdr = parseV5Header(text);
      if (hdr.isV5) continue;
      items.push({
        kind: s.kind,
        dirRel: s.dirRel,
        key: fileName.replace(/\.md$/i, ""),
        relPath: toGitRel(memBase, abs),
        title: hdr.title || fileName.replace(/\.md$/i, "")
      });
    }
  }
  return items;
}

// packages/core/src/cards.js
var REPEATED_FIELDS = /* @__PURE__ */ new Set(["\u76F8\u5173\u6587\u4EF6", "\u5173\u952E\u7ED3\u679C", "\u6559\u8BAD"]);
function parseMarkdownSections(text) {
  const src = String(text ?? "");
  const lines = [...src.matchAll(/[^\n]*(?:\n|$)/g)].filter((m) => m[0] !== "");
  const heads = [];
  let fence = null;
  for (const m of lines) {
    const line = m[0].replace(/\r?\n$/, "");
    const f = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (f) {
      if (!fence) fence = { char: f[1][0], length: f[1].length };
      else if (f[1][0] === fence.char && f[1].length >= fence.length && f[2].trim() === "") fence = null;
      continue;
    }
    const h = /^(#{1,6})\s+(.+)$/.exec(line);
    if (!fence && h) {
      heads.push({ start: m.index, level: h[1].length, title: h[2].trim(), line });
    }
  }
  return heads.map((h, i) => {
    const nextSameOrHigher = heads.slice(i + 1).find((n) => n.level <= h.level);
    const end = nextSameOrHigher ? nextSameOrHigher.start : src.length;
    return {
      ...h,
      key: `section:${i + 1}`,
      end,
      text: src.slice(h.start, end)
    };
  });
}
function getCardDir(projectRoot, manifest, kind) {
  const paths = resolveProjectPaths(projectRoot, manifest);
  if (kind === "decisions") return paths.decisionsDir || path11.join(paths.memoryRoot, "decisions");
  if (kind === "goals") return paths.goalsDir || path11.join(paths.memoryRoot, "goals");
  if (kind === "lessons") return paths.lessonsDir || path11.join(paths.memoryRoot, "lessons");
  throw new Error(`\u4E0D\u652F\u6301\u7684\u5361\u7247\u7C7B\u578B: ${kind}`);
}
function splitCardHeader(clean) {
  const front = clean.match(/^---\n[\s\S]*?\n---(?:\n|$)/)?.[0] || "";
  const text = clean.slice(front.length).trimStart();
  const heading = text.match(/^#{1,3}[ \t]+[^\n]*(?:\n|$)/)?.[0] || "";
  const tail = text.slice(heading.length);
  const callout = tail.match(/^(?:[ \t]*\n)*(?=>[ \t]*\*\*V5抬头\*\*)(?:>[ \t]*\*\*(?:V5抬头|范围与触发|替代关系|结论与边界|进度与去向|为何如此[^*\n]*)\*\*[ \t]*[:：][^\n]*(?:\n|$))+(?:[ \t]*---[ \t]*(?:\n|$))?/)?.[0] || "";
  return { front, heading, callout, rest: tail.slice(callout.length) };
}
function parseCardContent(rawText, fallbackKey = "") {
  const clean = stripFingerprints(rawText || "").trim();
  const v5 = parseV5Header(rawText);
  const { heading, rest } = splitCardHeader(clean);
  const lines = (heading + rest).split("\n");
  let title = fallbackKey;
  let startIdx = 0;
  const fields = {};
  let matchedHeading = false;
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const gm = ln.match(/^##\s*目标\s+([A-Za-z0-9._-]+)\s*(?:[·|]\s*(.*))?$/);
    if (gm) {
      title = gm[1];
      if (gm[2] && gm[2].trim()) fields["\u72B6\u6001"] = gm[2].trim();
      startIdx = i + 1;
      matchedHeading = true;
      break;
    }
    const lm = ln.match(/^##\s*(经验|教训)\s+(\S+)\s*(?:[·|]\s*(.*))?$/);
    if (lm) {
      fields["\u7C7B\u578B"] = lm[1];
      if (lm[3] && lm[3].trim()) fields["\u5206\u7C7B"] = lm[3].trim();
      title = lm[3]?.trim() || lm[2];
      startIdx = i + 1;
      matchedHeading = true;
      break;
    }
    if (fallbackKey && new RegExp(`^##\\s+${fallbackKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![0-9A-Za-z])`).test(ln)) {
      title = ln.replace(/^##\s+/, "").trim();
      startIdx = i + 1;
      matchedHeading = true;
      break;
    }
  }
  if (!matchedHeading) {
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^#{1,2}\s+(.+)$/);
      if (m) {
        title = m[1].trim();
        startIdx = i + 1;
        break;
      }
    }
  }
  let bodyStart = startIdx;
  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === "") {
      bodyStart = i + 1;
      continue;
    }
    const fmBold = line.match(/^-\s*\*\*([^*]+)\*\*[：:]\s*(.*)$/);
    const fmPlain = !fmBold ? line.match(/^-\s*([^:：\n]{1,24})\s*[:：]\s*(.*)$/) : null;
    const fm = fmBold || fmPlain;
    if (fm) {
      const k = fm[1].trim();
      const v = fm[2].trim();
      fields[k] = REPEATED_FIELDS.has(k) && fields[k] ? `${fields[k]}
${v}` : v;
      if (k === "title" && v) title = v;
      if (k === "\u6807\u9898" && v) title = v;
      if (k === "parent") fields["\u7236\u76EE\u6807"] = v === "-" || v === "\u65E0" ? "" : v;
      bodyStart = i + 1;
    } else {
      break;
    }
  }
  const body = lines.slice(bodyStart).join("\n").trim();
  const statusText = `${title} ${fields["\u72B6\u6001"] || ""} ${fields["status"] || ""}`;
  const isRetired = v5.status === "superseded" || v5.status === "deprecated";
  const isDeprecated = v5.isV5 ? isRetired : /作废|deprecated|已废弃|已放弃|已取消/i.test(statusText);
  const starFromField = typeof fields["\u661F\u7EA7"] === "string" ? (fields["\u661F\u7EA7"].match(/★/g) || []).length || Number(fields["\u661F\u7EA7"]) || 0 : Number(fields["\u661F\u7EA7"] || fields["stars"] || 0);
  const starCount = (title.match(/★/g) || []).length || starFromField;
  return {
    key: fallbackKey,
    title,
    fields,
    body,
    v5,
    v5Status: v5.status,
    replacedBy: v5.replacedBy,
    isRetired,
    isDeprecated,
    stars: Math.min(5, Math.max(0, starCount)),
    rawClean: clean
  };
}
function listCards(projectRoot, kind, { includeRetired = false } = {}) {
  const manifest = readManifest(projectRoot);
  if (!manifest) return [];
  const dir = getCardDir(projectRoot, manifest, kind);
  if (!fs9.existsSync(dir)) return [];
  const entries = fs9.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith(".md") && !e.name.startsWith("_") && e.name.toUpperCase() !== "INDEX.MD").sort((a, b) => a.name.localeCompare(b.name, "zh-CN", { numeric: true }));
  const cards = [];
  for (const ent of entries) {
    const key = ent.name.replace(/\.md$/i, "");
    const absPath = path11.join(dir, ent.name);
    const raw = readLocalCard(absPath, { manifest }, kind);
    if (raw === void 0) continue;
    const stat = fs9.statSync(absPath);
    const parsed = parseCardContent(raw, key);
    if (!includeRetired && parsed.isRetired) continue;
    cards.push({
      kind,
      key,
      fileName: ent.name,
      absPath,
      etag: computeEtag(raw),
      mtimeMs: stat.mtimeMs,
      updatedAt: formatLocalTime(stat.mtimeMs, true),
      ...parsed
    });
  }
  return cards;
}
function renderGoalTree(projectRoot, { includeRetired = false } = {}) {
  const goals = listCards(projectRoot, "goals", { includeRetired }).filter((g) => includeRetired || v5StatusSpecOf(g.v5.status).inRegularMap);
  if (goals.length === 0) return { goals: [], markdown: "\uFF08\u5F53\u524D\u65E0\u76EE\u6807\u6811\u5361\u7247\uFF09" };
  const byKey = new Map(goals.map((g) => [g.key, { ...g, children: [] }]));
  const roots = [];
  for (const node of byKey.values()) {
    const parentKey = node.fields["\u7236\u76EE\u6807"] || node.fields["parent"] || "";
    if (parentKey && byKey.has(parentKey)) {
      byKey.get(parentKey).children.push(node);
    } else {
      roots.push(node);
    }
  }
  const lines = [];
  function walk(node, depth) {
    const indent = "  ".repeat(depth);
    const status = node.v5.isV5 && node.v5.status !== "active" ? node.v5.statusLabel : node.fields["\u72B6\u6001"] || node.fields["status"] || "\u8FDB\u884C\u4E2D";
    const icon = /完成|done/i.test(status) ? "\u2705" : /作废|取消/i.test(status) ? "\u{1F6AB}" : /阻塞|blocked/i.test(status) ? "\u26D4" : "\u{1F3AF}";
    lines.push(`${indent}- ${icon} **${node.key}** \xB7 ${node.title.replace(new RegExp(`^${node.key}\\s*[\xB7\\-:]\\s*`), "")}\uFF08${status}\uFF09`);
    for (const child of node.children) walk(child, depth + 1);
  }
  for (const r of roots) walk(r, 0);
  return { goals, markdown: lines.join("\n") };
}

// packages/core/src/ledger.js
import fs11 from "node:fs";
import path13 from "node:path";

// packages/core/src/v5-cooling.js
import fs10 from "node:fs";
import path12 from "node:path";
var V5_WORK_METER_REL = "_v5-work-meter.json";
var V5_POINTER_SECTION_HEADING = "## \u5DF2\u4E0B\u6C89\u6781\u7B80\u6307\u9488\uFF08\u53EF\u968F\u65F6\u6309\u6307\u7EB9/\u68C0\u7D22\u627E\u56DE\uFF09";
var V5_COOLING_TIERS = Object.freeze({
  0: { tier: 0, code: "L0", label: "\u6D3B\u8DC3\u5168\u6587" },
  1: { tier: 1, code: "L1", label: "\u6298\u53E0\u7CBE\u7B80\u6458\u8981" },
  2: { tier: 2, code: "L2", label: "\u5E95\u90E8\u6781\u7B80\u5355\u884C\u6307\u9488" },
  3: { tier: 3, code: "L3", label: "\u7EAF\u5F52\u6863/\u5361\u7247\u6C60" }
});
var V5_DEFAULT_DONE_COOL_OUTPUT_TOKENS = 5e4;
var V5_DEFAULT_IDLE_COOL_OUTPUT_TOKENS = 2e5;
function v5CoolingTokensOf(text) {
  const out = /* @__PURE__ */ new Set();
  const s = String(text ?? "").toLowerCase();
  for (const m of s.matchAll(/[a-z0-9_][a-z0-9_.$-]{1,}/g)) {
    if (m[0].length >= 2) out.add(m[0]);
  }
  for (const seg of s.matchAll(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g)) {
    const cs = [...seg[0]];
    if (cs.length === 1) out.add(cs[0]);
    for (let i = 0; i + 1 < cs.length; i++) out.add(cs[i] + cs[i + 1]);
  }
  return out;
}
function v5TaskRelevanceOf(blockText, taskContextText) {
  const taskToks = v5CoolingTokensOf(taskContextText);
  if (taskToks.size === 0) return 0;
  const blkToks = v5CoolingTokensOf(blockText);
  if (blkToks.size === 0) return 0;
  let overlap = 0;
  for (const t of taskToks) {
    if (blkToks.has(t)) overlap++;
  }
  const denom = Math.min(taskToks.size, Math.max(6, blkToks.size));
  return Math.min(1, overlap / Math.max(1, denom));
}
function readV5WorkMeter(memBase) {
  const fallback = {
    version: 5,
    cumOutputTokens: 0,
    updatedAt: formatLocalTime(/* @__PURE__ */ new Date()),
    blocks: {}
  };
  if (typeof memBase !== "string" || memBase === "") return fallback;
  const abs = path12.join(memBase, V5_WORK_METER_REL);
  const failed = { ...fallback, ok: false, reason: "\u5DE5\u4F5C\u91CF\u8868\u65E0\u6CD5\u5B89\u5168\u8BFB\u53D6\uFF0C\u5DF2\u4FDD\u7559\u539F\u6587\u4EF6" };
  if (!isUnderReal2(memBase, abs).ok) return failed;
  try {
    const j = JSON.parse(fs10.readFileSync(abs, "utf8"));
    if (!Number.isSafeInteger(j?.cumOutputTokens) || j.cumOutputTokens < 0 || !j.blocks || typeof j.blocks !== "object" || Array.isArray(j.blocks) || Object.values(j.blocks).some((b) => !b || typeof b !== "object" || Array.isArray(b))) return failed;
    return {
      version: 5,
      cumOutputTokens: Number.isFinite(j.cumOutputTokens) && j.cumOutputTokens >= 0 ? Math.floor(j.cumOutputTokens) : 0,
      updatedAt: typeof j.updatedAt === "string" ? j.updatedAt : fallback.updatedAt,
      blocks: j.blocks && typeof j.blocks === "object" ? j.blocks : {}
    };
  } catch (err) {
    return err.code === "ENOENT" ? fallback : failed;
  }
}
function writeV5WorkMeter(memBase, meter) {
  if (typeof memBase !== "string" || memBase === "") return { ok: false };
  try {
    ensureDir(memBase);
    const abs = path12.join(memBase, V5_WORK_METER_REL);
    const next = {
      version: 5,
      cumOutputTokens: Math.max(0, Math.floor(Number(meter?.cumOutputTokens ?? 0))),
      updatedAt: formatLocalTime(/* @__PURE__ */ new Date()),
      blocks: meter?.blocks && typeof meter.blocks === "object" ? meter.blocks : {}
    };
    return writeFileAtomic2(abs, `${JSON.stringify(next, null, 2)}
`);
  } catch (e) {
    return { ok: false, reason: String(e?.message ?? e) };
  }
}
function recordV5WorkOutput(memBase, deltaOutputTokens, opts = {}) {
  let delta = Number.isFinite(deltaOutputTokens) && deltaOutputTokens > 0 ? Math.floor(deltaOutputTokens) : 0;
  if (!Number.isFinite(deltaOutputTokens) && Number.isFinite(opts.fallbackChars) && opts.fallbackChars > 0) {
    delta = Math.ceil(opts.fallbackChars / 2);
  }
  if (delta <= 0) return readV5WorkMeter(memBase);
  const meter = readV5WorkMeter(memBase);
  if (meter.ok === false) return meter;
  meter.cumOutputTokens += delta;
  const saved = writeV5WorkMeter(memBase, meter);
  return saved.ok ? meter : { ...readV5WorkMeter(memBase), ...saved };
}
function touchV5BlockUsage(memBase, blockTitles, reason = "hit") {
  if (!Array.isArray(blockTitles) || blockTitles.length === 0) return void 0;
  const meter = readV5WorkMeter(memBase);
  if (meter.ok === false) return meter;
  const now = formatLocalTime(/* @__PURE__ */ new Date());
  for (const rawTitle of blockTitles) {
    const key = v5NormalizeBlockKey(rawTitle);
    if (key === "") continue;
    const prev = Object.hasOwn(meter.blocks, key) ? meter.blocks[key] : {
      firstSeenAt: now,
      lastTouchOutputTokens: meter.cumOutputTokens,
      readHits: 0,
      refHits: 0,
      editHits: 0,
      tier: 0
    };
    prev.lastTouchOutputTokens = meter.cumOutputTokens;
    prev.lastTouchedAt = now;
    if (reason === "edit") prev.editHits = (prev.editHits ?? 0) + 1;
    else if (reason === "ref") prev.refHits = (prev.refHits ?? 0) + 1;
    else prev.readHits = (prev.readHits ?? 0) + 1;
    Object.defineProperty(meter.blocks, key, { value: prev, enumerable: true, configurable: true, writable: true });
  }
  const saved = writeV5WorkMeter(memBase, meter);
  return saved.ok ? meter : { ...readV5WorkMeter(memBase), ...saved };
}
function v5NormalizeBlockKey(heading) {
  return String(heading ?? "").replace(/^#+\s*/, "").replace(/[★☆⚠️⛔✅⬜🔴]/gu, "").replace(/\s+/g, " ").trim().slice(0, 80);
}
function extractV5ActiveBlocks(activeText) {
  const lines = String(activeText ?? "").split(/\r?\n/);
  const blocks = [];
  let fence = null;
  let current = null;
  let seq = 0;
  const flush = (endIdx) => {
    if (!current) return;
    const sliceLines = lines.slice(current.startIdx, endIdx);
    const text = sliceLines.join("\n").replace(/\n+$/, "");
    const heading = current.heading;
    const key = v5NormalizeBlockKey(heading);
    const isChangeRegister = /^##\s+变更登记（插件自动维护）/.test(heading);
    const isPointerSection = heading.replace(/^##\s+/, "## ") === V5_POINTER_SECTION_HEADING;
    const isPinned = /<!--\s*v5:pinned\s*-->/i.test(text) || /总纲|硬规矩|红线|根本原则|发布前\*\*必做\*\*/.test(heading);
    const isDone = /<!--\s*v5:done\s*-->/i.test(text) || /(?:已完成|已交付|已归档|已作废|\[done\])/i.test(heading);
    const isFoldedSummary = /<!--\s*v5:tier=1\s*-->/.test(text);
    blocks.push({
      id: `B${++seq}`,
      heading,
      key,
      startIdx: current.startIdx,
      endIdx,
      lines: sliceLines.length,
      text,
      isChangeRegister,
      isPointerSection,
      isPinned,
      isDone,
      isFoldedSummary
    });
    current = null;
  };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (fence) {
      if (fence.test(l)) fence = null;
      continue;
    }
    const open = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(l);
    if (open && !(open[1][0] === "`" && open[2].includes("`"))) {
      fence = new RegExp(`^ {0,3}${open[1][0]}{${open[1].length},}\\s*$`);
      continue;
    }
    if (/^ {0,3}##\s+/.test(l)) {
      flush(i);
      current = { startIdx: i, heading: l.trim() };
    }
  }
  flush(lines.length);
  return blocks;
}
function evaluateV5CoolingCandidates(activeText, meter, opts = {}) {
  const blocks = extractV5ActiveBlocks(activeText);
  const doneThreshold = Number.isFinite(opts.doneThreshold) && opts.doneThreshold > 0 ? opts.doneThreshold : V5_DEFAULT_DONE_COOL_OUTPUT_TOKENS;
  const idleThreshold = Number.isFinite(opts.idleThreshold) && opts.idleThreshold > 0 ? opts.idleThreshold : V5_DEFAULT_IDLE_COOL_OUTPUT_TOKENS;
  const taskContext = typeof opts.taskContext === "string" ? opts.taskContext : "";
  const cum = Math.max(0, Number(meter?.cumOutputTokens ?? 0));
  const candidates = [];
  const protectedBlocks = [];
  for (const b of blocks) {
    if (b.isChangeRegister || b.isPointerSection) continue;
    if (b.isPinned) {
      protectedBlocks.push({ id: b.id, key: b.key, reason: "pinned \u94C1\u5F8B\u6C38\u4E0D\u4E0B\u6C89" });
      continue;
    }
    const rec = meter?.blocks?.[b.key];
    const lastTouch = Number.isFinite(rec?.lastTouchOutputTokens) ? rec.lastTouchOutputTokens : 0;
    const idleDelta = Math.max(0, cum - lastTouch);
    const relevance = v5TaskRelevanceOf(b.text, taskContext);
    const currentTier = b.isFoldedSummary ? 1 : Number.isFinite(rec?.tier) ? rec.tier : 0;
    if (relevance >= 0.25) {
      protectedBlocks.push({
        id: b.id,
        key: b.key,
        relevance: Number(relevance.toFixed(2)),
        reason: "\u4E0E\u5F53\u524D\u4EFB\u52A1\u9AD8\u76F8\u5173\uFF08\u9632\u8BEF\u6C89\u4FDD\u62A4\uFF09",
        suggestPromote: currentTier > 0
      });
      continue;
    }
    const usageBonus = Math.min(2.5, 1 + ((rec?.readHits ?? 0) + (rec?.refHits ?? 0)) * 0.25);
    const relBonus = 1 + relevance * 2;
    const effDoneThreshold = Math.round(doneThreshold * usageBonus * relBonus);
    const effIdleThreshold = Math.round(idleThreshold * usageBonus * relBonus);
    if (b.isDone && idleDelta >= effDoneThreshold) {
      const nextTier = currentTier === 0 ? 2 : Math.min(3, currentTier + 1);
      candidates.push({
        id: b.id,
        heading: b.heading,
        key: b.key,
        lines: b.lines,
        currentTier,
        suggestedTier: nextTier,
        suggestedLabel: V5_COOLING_TIERS[nextTier].label,
        idleOutputTokens: idleDelta,
        relevance: Number(relevance.toFixed(2)),
        reason: `\u5DF2\u6807\u5B8C\u6210\u4E14\u7D2F\u8BA1\u63A8\u8FDB ${idleDelta} \u51C0\u4EA7\u51FA token \u672A\u518D\u89E6\u53CA`
      });
    } else if (!b.isDone && idleDelta >= effIdleThreshold) {
      const nextTier = Math.min(2, currentTier + 1);
      candidates.push({
        id: b.id,
        heading: b.heading,
        key: b.key,
        lines: b.lines,
        currentTier,
        suggestedTier: nextTier,
        suggestedLabel: V5_COOLING_TIERS[nextTier].label,
        idleOutputTokens: idleDelta,
        relevance: Number(relevance.toFixed(2)),
        reason: `\u8FDE\u7EED\u63A8\u8FDB ${idleDelta} \u51C0\u4EA7\u51FA token \u672A\u88AB\u5F15\u7528/\u9605\u8BFB\u4E14\u4E0E\u5F53\u524D\u4EFB\u52A1\u4F4E\u76F8\u5173\uFF08\u5EFA\u8BAE\u5148\u6E10\u8FDB\u964D\u7EA7\u81F3 ${V5_COOLING_TIERS[nextTier].code}\uFF09`
      });
    }
  }
  return {
    cumOutputTokens: cum,
    totalBlocks: blocks.filter((b) => !b.isChangeRegister && !b.isPointerSection).length,
    candidates,
    protectedBlocks
  };
}

// packages/core/src/ledger.js
function principleStatePath() {
  return path13.join(getPluginDataDir(), "principles-auth.json");
}
function triageStatePath() {
  return path13.join(getPluginDataDir(), "triage-state.json");
}
function assertRoleSafe(memoryRoot, manifest, role, absPath, { writing = false } = {}) {
  const check2 = refuseMemoryRoleCollision(memoryRoot, manifest, role, absPath, { writing });
  if (!check2.ok) {
    throw new Error(check2.reason || `\u89D2\u8272\u9632\u6DF7\u7528\u62D2\u7EDD: ${role}`);
  }
}
function readCoreDocument(projectRoot, target = "active") {
  const manifest = readManifest(projectRoot);
  if (!manifest) throw new Error("\u9879\u76EE\u5C1A\u672A\u521D\u59CB\u5316\u53F0\u8D26\u3002");
  const paths = resolveProjectPaths(projectRoot, manifest);
  let filePath;
  let canonicalKind;
  let canonicalKey;
  if (target === "active" || target === "ledger") {
    filePath = paths.activePath;
    canonicalKind = "active";
    canonicalKey = "LEDGER.md";
  } else if (target === "journal") {
    filePath = paths.journalPath;
    canonicalKind = "journal";
    canonicalKey = "JOURNAL.md";
  } else if (target === "principles") {
    filePath = paths.principlesPath;
    canonicalKind = "principles";
    canonicalKey = "PRINCIPLES.md";
  } else {
    throw new Error(`\u4E0D\u652F\u6301\u7684\u8BFB\u53D6\u76EE\u6807: ${target}`);
  }
  let relocated = false;
  let actualRelPath = null;
  let warning = null;
  if (!fs11.existsSync(filePath)) {
    const hit = locateRelocatedMemoryFile(paths.memoryRoot, manifest.projectId, canonicalKind, canonicalKey);
    if (hit) {
      filePath = hit.absPath;
      relocated = true;
      actualRelPath = hit.relPath;
      warning = hit.warning;
    }
  }
  assertRoleSafe(paths.memoryRoot, manifest, canonicalKind, filePath, { writing: false });
  const raw = readTextSafe(filePath) || "";
  const clean = stripFingerprints(raw);
  return {
    target,
    absPath: filePath,
    revision: manifest.revision || 1,
    etag: computeEtag(raw),
    lines: countLines(clean),
    content: clean,
    raw,
    relocated,
    actualRelPath,
    warning,
    sections: parseMarkdownSections(clean)
  };
}
function getLatestHandoff(projectRoot) {
  const manifest = readManifest(projectRoot);
  if (!manifest) return null;
  const paths = resolveProjectPaths(projectRoot, manifest);
  if (!fs11.existsSync(paths.handoffDir)) return null;
  const files = fs11.readdirSync(paths.handoffDir).filter((f) => f.endsWith(".md")).sort().reverse();
  if (files.length === 0) return null;
  const fileName = files[0];
  const absPath = path13.join(paths.handoffDir, fileName);
  return {
    fileName,
    relPath: path13.relative(projectRoot, absPath).replace(/\\/g, "/"),
    absPath,
    preview: stripFingerprints(readTextSafe(absPath) || "").slice(0, 400)
  };
}
var LONG_KEEP_RE = /^\[(?:长期|约束|底线|铁律|长期约束|长期底线|invariant|long)\]/i;
var SHORT_KEEP_MAX_CYCLES = 2;
var SHORT_KEEP_MAX_AGE_MS = 6 * 3600 * 1e3;
function normalizeKeepEntry(raw, { defaultTier = "short", nowMs = Date.now(), cycleBorn = 0 } = {}) {
  if (typeof raw === "string") {
    const text = raw.trim();
    if (!text) return null;
    const detectedTier = LONG_KEEP_RE.test(text) ? "long" : defaultTier;
    return {
      text,
      tier: detectedTier,
      createdAt: nowMs,
      lastRefreshedAt: nowMs,
      cycleBorn,
      status: "active"
    };
  }
  if (raw && typeof raw === "object" && String(raw.text || "").trim()) {
    const text = String(raw.text).trim();
    const tier = raw.tier === "long" || LONG_KEEP_RE.test(text) ? "long" : "short";
    return {
      text,
      tier,
      createdAt: Number(raw.createdAt) || nowMs,
      lastRefreshedAt: Number(raw.lastRefreshedAt) || Number(raw.createdAt) || nowMs,
      cycleBorn: Number.isFinite(Number(raw.cycleBorn)) ? Number(raw.cycleBorn) : cycleBorn,
      status: raw.status === "done" ? "done" : "active"
    };
  }
  return null;
}
function archiveRemovedKeepsToStash(projectRoot, manifest, paths, settings, conversationId, removedItems, reasonLabel) {
  if (!projectRoot || !manifest || !Array.isArray(removedItems) || removedItems.length === 0) {
    return null;
  }
  try {
    const subdir = getArchiveSubdir(/* @__PURE__ */ new Date(), manifest.archiveWeekMode || "month");
    const targetDir = path13.join(paths.stashDir, subdir);
    ensureDir(targetDir);
    const now = formatLocalTime(/* @__PURE__ */ new Date(), true);
    const fileName = `${now.slice(0, 10)}-expired-keep-stash.md`;
    const filePath = path13.join(targetDir, fileName);
    const prev = stripFingerprints(readTextSafe(filePath) || `# \u9000\u573A/\u8870\u51CF\u5206\u6D41\u7559\u5B58\uFF08\u53EF\u968F\u65F6\u6062\u590D\uFF09
`).trimEnd();
    const block = [
      "",
      `## \u6279\u6B21 ${now}\uFF08${reasonLabel} \xB7 \u4F1A\u8BDD ${String(conversationId).slice(0, 8)}\uFF09`,
      ...removedItems.map(
        (it) => `- [${it.tier === "long" ? "\u957F\u671F" : "\u77ED\u671F"}] ${it.text}\uFF08\u521B\u5EFA\uFF1A${formatLocalTime(it.createdAt || Date.now(), true)}\uFF09`
      ),
      ""
    ].join("\n");
    const nextClean = prev + block;
    const finalRaw = settings.autoStampFingerprint && manifest.projectId ? stampFingerprint(nextClean, { kind: "stash", project: manifest.projectId, key: `${subdir}/${fileName}`, brand: fingerprintBrandOf(manifest) }) : nextClean;
    writeFileAtomic(filePath, finalRaw);
    appendActivityLog(projectRoot, "L0", {
      conversationId,
      audit: true,
      action: "triage_keep_archived",
      summary: `${reasonLabel}\uFF1A\u5C06 ${removedItems.length} \u6761 keep \u5F52\u6863\u81F3 _stash/${subdir}/${fileName}\uFF08\u53EF\u5B8C\u6574\u6062\u590D\uFF09`
    });
    return path13.relative(projectRoot, filePath).replace(/\\/g, "/");
  } catch {
    return null;
  }
}
function decayExpiredTriageKeep(projectRoot, conversationId, { currentCycleCount = 0, nowMs = Date.now(), maxCycles = SHORT_KEEP_MAX_CYCLES, maxAgeMs = SHORT_KEEP_MAX_AGE_MS } = {}) {
  if (!conversationId) return { archivedCount: 0, activeCount: 0 };
  const state = readJsonSafe(triageStatePath(), {});
  const sess = state[conversationId];
  if (!sess || !Array.isArray(sess.keep) || sess.keep.length === 0) {
    return { archivedCount: 0, activeCount: 0 };
  }
  const normalized = sess.keep.map((item) => normalizeKeepEntry(item, { defaultTier: "short", nowMs: Number(sess.lastTriageAt) || nowMs, cycleBorn: 0 })).filter(Boolean);
  const active = [];
  const expired = [];
  for (const item of normalized) {
    if (item.tier === "long") {
      active.push(item);
      continue;
    }
    const ageExceeded = nowMs - (item.lastRefreshedAt || item.createdAt || nowMs) > maxAgeMs;
    const cycleExceeded = currentCycleCount - (item.cycleBorn || 0) >= maxCycles;
    if (ageExceeded || cycleExceeded) {
      expired.push(item);
    } else {
      active.push(item);
    }
  }
  if (expired.length === 0) {
    return { archivedCount: 0, activeCount: active.length };
  }
  let stashRel = null;
  if (projectRoot) {
    const manifest = readManifest(projectRoot);
    if (manifest) {
      const paths = resolveProjectPaths(projectRoot, manifest);
      const settings = resolveEffectiveSettings(manifest);
      stashRel = archiveRemovedKeepsToStash(
        projectRoot,
        manifest,
        paths,
        settings,
        conversationId,
        expired,
        `\u5468\u671F\u8870\u51CF\u6DD8\u6C70\uFF08>${maxCycles}\u5468\u671F\u6216>${Math.round(maxAgeMs / 36e5)}h\uFF09`
      );
    }
  }
  state[conversationId] = {
    ...sess,
    keep: active
  };
  writeJsonAtomic(triageStatePath(), state);
  return { archivedCount: expired.length, activeCount: active.length, stashRel };
}
function getTriageKeep(conversationId) {
  if (!conversationId) return [];
  const state = readJsonSafe(triageStatePath(), {});
  const arr = state[conversationId]?.keep || [];
  return arr.map((x) => typeof x === "string" ? x : String(x?.text || "")).filter(Boolean);
}
function getTriageKeepDetailed(conversationId, { nowMs = Date.now() } = {}) {
  if (!conversationId) return { shortItems: [], longItems: [], all: [] };
  const state = readJsonSafe(triageStatePath(), {});
  const sess = state[conversationId];
  const arr = Array.isArray(sess?.keep) ? sess.keep : [];
  const fallbackTs = Number(sess?.lastTriageAt) || nowMs;
  const entries = arr.map((x) => normalizeKeepEntry(x, { defaultTier: "short", nowMs: fallbackTs, cycleBorn: 0 })).filter(Boolean).map((e) => ({
    ...e,
    time: formatLocalTime(e.lastRefreshedAt || e.createdAt, true),
    age: formatTimeAgo(e.lastRefreshedAt || e.createdAt, nowMs)
  }));
  return {
    shortItems: entries.filter((e) => e.tier !== "long"),
    longItems: entries.filter((e) => e.tier === "long"),
    all: entries
  };
}
function loadPrincipleState() {
  return readJsonSafe(principleStatePath(), { proposals: [], authWindows: {} });
}
function getPrincipleAuthStatus(projectRoot) {
  projectRoot = resolveRealSafe(projectRoot);
  const state = loadPrincipleState();
  const win = state.authWindows[projectRoot];
  if (!win || win.remainingUses <= 0 || Date.now() > win.expiresAt) {
    return { active: false };
  }
  return {
    active: true,
    grantedAt: win.grantedAt,
    expiresAt: formatLocalTime(win.expiresAt, true),
    remainingSeconds: Math.max(0, Math.floor((win.expiresAt - Date.now()) / 1e3)),
    remainingUses: win.remainingUses
  };
}

// packages/core/src/extensions.js
import path14 from "node:path";
var EXTENSION_MODES = /* @__PURE__ */ new Set([
  "decisions",
  "active",
  "journal",
  "goals",
  "lessons",
  "plain"
]);
var CARD_MODES = /* @__PURE__ */ new Set(["decisions", "goals", "lessons"]);
function registryPath(projectRoot, manifest) {
  const paths = resolveProjectPaths(projectRoot, manifest);
  return path14.join(paths.extensionsDir, "registry.json");
}
function normalizeExtEntry(raw) {
  if (!raw || typeof raw !== "object" || !raw.id) return null;
  const mode = EXTENSION_MODES.has(raw.mode) ? raw.mode : "plain";
  const inject = Boolean(raw.inject ?? raw.injectSummary ?? false);
  return {
    id: String(raw.id),
    name: String(raw.name || raw.id),
    description: String(raw.description || ""),
    mode,
    inject,
    injectSummary: inject,
    // 兼容内部前端读取
    isCard: CARD_MODES.has(mode),
    createdAt: String(raw.createdAt || ""),
    updatedAt: String(raw.updatedAt || "")
  };
}
function readRegistryRaw(regPath) {
  const raw = readJsonSafe(regPath, null);
  const arr = Array.isArray(raw?.extensions) ? raw.extensions : Array.isArray(raw?.items) ? raw.items : [];
  return arr.map(normalizeExtEntry).filter(Boolean);
}
function listExtensions(projectRoot) {
  const manifest = readManifest(projectRoot);
  if (!manifest) return [];
  return readRegistryRaw(registryPath(projectRoot, manifest));
}

// packages/core/src/file-anchor.js
import fs12 from "node:fs";
import path15 from "node:path";
var FILE_ANCHOR_WEIGHTS = {
  firsthand: 3,
  recency: 2,
  cited: 1.5,
  generation: 2.5,
  size: 0.5,
  star: 1
};
var SIZE_BUDGET_BYTES = 125 * 1024;
var MAX_SCAN_FILES = 300;
var SCAN_BUDGET_BY_AREA = Object.freeze({
  decisions: 800,
  lessons: 400,
  goals: 200,
  handoff: 100,
  extensions: 100,
  archive: 800,
  stash: 400,
  docs: 400
});
var DEFAULT_AREA_BUDGET = MAX_SCAN_FILES;
function scanBudgetOfArea(area) {
  const n = SCAN_BUDGET_BY_AREA[area];
  return typeof n === "number" && n > 0 ? n : DEFAULT_AREA_BUDGET;
}
function evidenceLevelOf(text) {
  const src = String(text || "");
  if (/\[(?:本地一手|官方一手|实测一手)\]/.test(src)) return 1;
  if (/\[(?:二手|转述|待核实|未证实)\]/.test(src)) return 0.2;
  return null;
}
function declaredDateMs(text, fallbackMtimeMs = 0) {
  const src = String(text || "").slice(0, 4e3);
  const matches = [...src.matchAll(/\b(20\d{2}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2})?))?\b/g)];
  let best = 0;
  for (const m of matches) {
    const iso = m[2] ? `${m[1]}T${m[2].length === 5 ? `${m[2]}:00` : m[2]}` : `${m[1]}T00:00:00`;
    const ts = Date.parse(iso);
    if (Number.isFinite(ts) && ts > best) best = ts;
  }
  return best > 0 ? best : fallbackMtimeMs || 0;
}
function maxDecisionRefOf(text) {
  const src = String(text || "");
  let maxD = 0;
  for (const m of src.matchAll(/(?:^|[^A-Za-z0-9])D(\d+)(?![A-Za-z0-9])/g)) {
    const n = Number(m[1]);
    if (Number.isFinite(n) && n > maxD) maxD = n;
  }
  return maxD > 0 ? maxD : null;
}
function starCountOf(text) {
  const matches = String(text || "").match(/★/g);
  return matches ? Math.min(5, matches.length) : 0;
}
function ranksOf(values) {
  const indexed = [];
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    if (v !== null && v !== void 0 && Number.isFinite(Number(v))) {
      indexed.push({ i, v: Number(v) });
    }
  }
  const out = new Array(values.length).fill(null);
  if (indexed.length === 0) return out;
  if (indexed.length === 1) {
    out[indexed[0].i] = 1;
    return out;
  }
  indexed.sort((a, b) => a.v - b.v);
  const denom = indexed.length - 1;
  let k = 0;
  while (k < indexed.length) {
    let end = k;
    while (end + 1 < indexed.length && indexed[end + 1].v === indexed[k].v) end++;
    const avgRank = (k + end) / 2 / denom;
    for (let j = k; j <= end; j++) {
      out[indexed[j].i] = Number(avgRank.toFixed(4));
    }
    k = end + 1;
  }
  return out;
}
function scanMemorySurface(projectRoot) {
  const manifest = readManifest(projectRoot);
  if (!manifest) return [];
  const paths = resolveProjectPaths(projectRoot, manifest);
  const roots = [
    { area: "decisions", dir: paths.decisionsDir },
    { area: "goals", dir: paths.goalsDir },
    { area: "lessons", dir: paths.lessonsDir },
    { area: "handoff", dir: paths.handoffDir },
    { area: "extensions", dir: paths.extensionsDir },
    { area: "stash", dir: paths.stashDir },
    { area: "archive", dir: paths.archiveDir },
    { area: "docs", dir: path15.join(paths.projectRoot, "docs") }
  ].filter((r) => r.dir && fs12.existsSync(r.dir));
  const files = [];
  const areaCount = /* @__PURE__ */ new Map();
  function walk(dir, area, depth = 0) {
    const budget = scanBudgetOfArea(area);
    if ((areaCount.get(area) || 0) >= budget || depth > 5) return;
    let entries;
    try {
      entries = fs12.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    for (const ent of entries) {
      if ((areaCount.get(area) || 0) >= budget) break;
      if (ent.name.startsWith(".") || ent.name === "node_modules") continue;
      const full = path15.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full, area, depth + 1);
      } else if (ent.isFile() && /\.(md|txt)$/i.test(ent.name) && !ent.name.startsWith("_INDEX") && ent.name.toUpperCase() !== "INDEX.MD") {
        try {
          const stat = fs12.statSync(full);
          if (stat.size > 2 * 1024 * 1024) continue;
          const isCard = area === "decisions" || area === "lessons" || area === "goals";
          const text = isCard ? readLocalCard(full, { manifest }, area) : readTextSafe(full);
          if (text == null) continue;
          const v5 = isCard ? parseV5Header(text) : null;
          if (v5 && !v5StatusSpecOf(v5.status).inRegularMap) continue;
          const relPath = path15.relative(paths.projectRoot, full).replace(/\\/g, "/");
          files.push({
            area,
            name: ent.name,
            relPath,
            absPath: full,
            bytes: stat.size,
            mtimeMs: stat.mtimeMs,
            text,
            ...v5?.isV5 ? { v5 } : {}
          });
          areaCount.set(area, (areaCount.get(area) || 0) + 1);
        } catch {
        }
      }
    }
  }
  for (const r of roots) walk(r.dir, r.area, 0);
  return files;
}
function fileAnchorDims(file, allTextsJoined = "") {
  const baseNoExt = file.name.replace(/\.[^.]+$/, "");
  let cited = 0;
  if (allTextsJoined && baseNoExt.length >= 2) {
    const escaped = baseNoExt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = allTextsJoined.match(new RegExp(`(?:^|[^A-Za-z0-9_])${escaped}(?![A-Za-z0-9_])`, "g"));
    cited = Math.max(0, (m ? m.length : 0) - 1);
  }
  const sizeScore = file.bytes <= SIZE_BUDGET_BYTES ? 1 - file.bytes / (SIZE_BUDGET_BYTES * 2) : 0.1;
  return {
    firsthand: evidenceLevelOf(file.text),
    recency: declaredDateMs(file.text, file.mtimeMs),
    cited,
    generation: maxDecisionRefOf(file.text),
    size: Number(sizeScore.toFixed(4)),
    star: starCountOf(file.text)
  };
}
function anchorFiles(projectRoot, { focusFiles = [], limit = 12, items: preScanned = null } = {}) {
  const items = Array.isArray(preScanned) ? preScanned : scanMemorySurface(projectRoot);
  if (items.length === 0) return [];
  const corpus = items.map((f) => f.text.slice(0, 6e3)).join("\n");
  const rawDims = items.map((f) => fileAnchorDims(f, corpus));
  const dimKeys = Object.keys(FILE_ANCHOR_WEIGHTS);
  const rankMap = {};
  for (const dk of dimKeys) {
    rankMap[dk] = ranksOf(rawDims.map((d) => d[dk]));
  }
  const focusNames = (focusFiles || []).map((f) => path15.basename(String(f || "")).toLowerCase()).filter(Boolean);
  const ranked = items.map((f, idx) => {
    let weightedSum = 0;
    let weightTotal = 0;
    const dimRanks = {};
    for (const dk of dimKeys) {
      const r = rankMap[dk][idx];
      dimRanks[dk] = r;
      if (r !== null) {
        weightedSum += r * FILE_ANCHOR_WEIGHTS[dk];
        weightTotal += FILE_ANCHOR_WEIGHTS[dk];
      }
    }
    let score = weightTotal > 0 ? weightedSum / weightTotal : 0;
    const lowPath = f.relPath.toLowerCase();
    const lowText = f.text.slice(0, 4e3).toLowerCase();
    const focusHit = focusNames.some((n) => lowPath.includes(n) || lowText.includes(n));
    if (focusHit) score = Math.min(1, score + 0.15);
    if (f.v5) score *= v5StatusSpecOf(f.v5.status).weightMultiplier;
    const firstHeading = (f.text.match(/^#{1,2}\s+(.+)$/m)?.[1] || f.name).replace(/\s*<!--(?:ledger|dsh)-id:[^>]+-->/g, "").trim().slice(0, 60);
    return {
      area: f.area,
      relPath: f.relPath,
      name: f.name,
      title: firstHeading,
      ...f.v5 ? { v5Status: f.v5.status, statusLabel: f.v5.statusLabel } : {},
      bytes: f.bytes,
      score: Number((score * 100).toFixed(1)),
      focusHit,
      dims: rawDims[idx],
      dimRanks
    };
  });
  ranked.sort((a, b) => b.score - a.score || (a.relPath < b.relPath ? -1 : a.relPath > b.relPath ? 1 : 0));
  return ranked.slice(0, Math.max(1, limit));
}
function areaInventoryOf(items) {
  const map = /* @__PURE__ */ new Map();
  for (const f of items || []) map.set(f.area, (map.get(f.area) || 0) + 1);
  return Array.from(map.entries()).map(([area, count]) => ({ area, count }));
}
function renderSurfaceMap(projectRoot, { focusFiles = [], limit = 8 } = {}) {
  const items = scanMemorySurface(projectRoot);
  const anchored = anchorFiles(projectRoot, { focusFiles, limit, items });
  if (anchored.length === 0) return "";
  const lines = [
    "### \u6587\u4EF6\u951A\u5B9A \xB7 \u8BB0\u5FC6\u9762\u6750\u6599\u5730\u56FE\u4E0E\u5EFA\u8BAE\u9605\u8BFB\u987A\u5E8F\uFF08\u516D\u7EF4\u76F8\u5BF9\u79E9\uFF09",
    "> \u6309\u4E00\u624B\u5EA6(3.0) \xB7 \u4EE3\u6B21(2.5) \xB7 \u65B0\u8FD1\u5EA6(2.0) \xB7 \u88AB\u5F15\u7528(1.5) \xB7 \u661F\u7EA7(1.0) \xB7 \u4F53\u91CF(0.5) \u878D\u5408\u6392\u5E8F\uFF08\u7F3A\u503C\u4E0D\u60E9\u7F5A\uFF09\uFF1A"
  ];
  for (let i = 0; i < anchored.length; i++) {
    const a = anchored[i];
    const tags = [];
    if (a.statusLabel) tags.push((a.v5Status === "unverified" ? "\u26A0\uFE0F" : "") + a.statusLabel);
    if (a.dims.firsthand === 1) tags.push("\u4E00\u624B");
    if (a.dims.generation) tags.push(`D${a.dims.generation}`);
    if (a.dims.star > 0) tags.push("\u2605".repeat(a.dims.star));
    if (a.focusHit) tags.push("\u5F53\u524D\u805A\u7126");
    const tagPart = tags.length > 0 ? ` [${tags.join(" \xB7 ")}]` : "";
    lines.push(`${i + 1}. \`${a.relPath}\`\uFF08${a.score} \u5206 \xB7 ${a.area}${tagPart}\uFF09\u2014 ${a.title}`);
  }
  const inv = areaInventoryOf(items);
  if (inv.length > 0) {
    lines.push(
      `\u2605 \u5019\u9009\u9762\u8986\u76D6\uFF08\u5171 ${items.length} \u4EFD\uFF09\uFF1A${inv.map((x) => `${x.area} ${x.count}`).join(" \xB7 ")}\u3002\u4E0A\u9762\u53EA\u6309\u516D\u7EF4\u76F8\u5BF9\u79E9\u5217\u51FA\u524D ${anchored.length} \u6761 \u2014\u2014 **\u5206\u6570\u53EA\u51B3\u5B9A\u987A\u5E8F\uFF0C\u4E0D\u51B3\u5B9A\u54EA\u4E9B\u9762\u503C\u5F97\u770B**\uFF1B\u5176\u4F59\u9762\u8BF7\u7528 \`ledger_search\` \u641C\u3001\`ledger_read\` \u8BFB\u539F\u6587\u3002`
    );
  }
  return lines.join("\n");
}

// packages/core/src/epilogue.js
var EPILOGUE_MAX_CHARS = 420;
var MEMORY_QUERY_TOOLS = /* @__PURE__ */ new Set([
  "ledger_search",
  "ledger_read",
  "ledger_recall",
  "ledger_log",
  "ledger_extension",
  "ledger_goals",
  "ledger_lessons",
  "ledger_status"
]);
var EPILOGUE_TRIGGERS = {
  correction: {
    id: "correction",
    label: "\u8D28\u7591/\u7EA0\u6B63",
    re: /(?:不对|错了|搞错了|说错了|不是这样|你确定|核实|查证|再查一下|有误|偏差|改口|前后矛盾|凭印象|瞎猜|编造)/i,
    hint: "\u7528\u6237\u8D28\u7591\u6216\u8981\u6C42\u6838\u5B9E\uFF1A\u5148\u7528 `ledger_search` / `ledger_read` \u8BFB\u539F\u4EF6\uFF0C\u4E0D\u8981\u51ED\u5370\u8C61\u8FA9\u89E3\u3002"
  },
  threshold: {
    id: "threshold",
    label: "\u9608\u503C/\u53E3\u5F84",
    re: /(?:阈值|上限|下限|比例|水位|默认(?:值|配置)?|多少|几[个条次步页段]|限制|配额|预算|硬顶|封顶|保底|\d+(?:\.\d+)?%(?![A-Za-z0-9])|(?:^|[^A-Za-z0-9])(?:limit|ratio|threshold|max|cap|budget|timeout)(?![A-Za-z0-9]))/i,
    hint: "\u6D89\u53CA\u6570\u5B57/\u9608\u503C\u53E3\u5F84\uFF1A\u5148\u67E5\u53F0\u8D26\u6216\u6E90\u7801\u539F\u4EF6\u6838\u5BF9\uFF0C\u672A\u6838\u5B9E\u6807\u6CE8\u300C\u672A\u77E5/\u9700\u590D\u6838\u300D\u3002"
  },
  precedent: {
    id: "precedent",
    label: "\u5386\u53F2\u51B3\u7B56/\u6539\u67B6\u6784",
    re: /(?:为什么(?:当初|之前|原来|这么|这样)|当初|之前(?:怎么|决定|定过|改过|修过|讨论)|历史|决策(?:卡|记录)?|(?:^|[^A-Za-z0-9])D\d+(?![A-Za-z0-9])|之前.*(?:说过|做过|提过|拍板)|老版本|原版|改架构|重构)/i,
    hint: "\u6D89\u53CA\u5386\u53F2\u51B3\u7B56\u6216\u67B6\u6784\u6F14\u8FDB\uFF1A\u5148\u67E5 `decisions/`\uFF08`ledger_search`\uFF09\u518D\u51B3\u5B9A\u662F\u5426\u6CBF\u7528\u6216\u63A8\u7FFB\u3002"
  },
  compaction: {
    id: "compaction",
    label: "\u538B\u540E\u9996\u62CD",
    re: null,
    hint: "\u521A\u7ECF\u5386\u538B\u7F29\uFF1A\u9047\u5230\u7EC6\u8282\u62FF\u4E0D\u51C6\u8BF7\u8C03 `ledger_recall` \u8BFB\u9010\u5B57\u539F\u4EF6\uFF0C\u7981\u6B62\u51ED\u6458\u8981\u8111\u8865\u3002"
  }
};
function isMemoryQueryTool(toolName = "") {
  const n = String(toolName || "").trim();
  if (!n) return false;
  if (MEMORY_QUERY_TOOLS.has(n)) return true;
  for (const base of MEMORY_QUERY_TOOLS) {
    if (n.endsWith(`_${base}`) || n.endsWith(`/${base}`) || n === base) {
      return true;
    }
  }
  return false;
}
function detectEpilogueTriggers(userText = "", { justCompacted = false } = {}) {
  const hits = [];
  const text = String(userText || "").trim();
  if (text) {
    for (const key of ["correction", "threshold", "precedent"]) {
      const spec = EPILOGUE_TRIGGERS[key];
      if (spec.re && spec.re.test(text)) {
        hits.push(spec);
      }
    }
  }
  if (justCompacted) {
    hits.push(EPILOGUE_TRIGGERS.compaction);
  }
  return hits;
}
function renderEpilogueHook({
  userText = "",
  enabled = true,
  queriedMemoryThisTurn = false,
  alreadySentThisTurn = false,
  justCompacted = false
} = {}) {
  if (!enabled || queriedMemoryThisTurn || alreadySentThisTurn) return null;
  const hits = detectEpilogueTriggers(userText, { justCompacted });
  if (hits.length === 0) return null;
  const labels = hits.map((h) => h.label).join(" \xB7 ");
  const tips = hits.map((h) => `- ${h.hint}`).join("\n");
  let out = `> \u{1F50D} **\u5C3E\u7F6E\u56DE\u67E5\u81EA\u68C0\uFF08\u547D\u4E2D\uFF1A${labels}\uFF09**
${tips}`;
  if (out.length > EPILOGUE_MAX_CHARS) {
    out = out.slice(0, EPILOGUE_MAX_CHARS - 1) + "\u2026";
  }
  return {
    text: out,
    triggers: hits.map((h) => h.id)
  };
}

// packages/core/src/tail-focus.js
import fs13 from "node:fs";
var TAIL_RATIO = 0.16;
var TAIL_BUDGET_RATIO = 0.48;
var SHORT_CONTINUE_RE = /^(?:继续(?:工作|推进|干活|吧|修|开发)?|开工(?:吧|了)?|开始(?:吧)?|好的?|可以|行|没问题|照办|按你说的(?:做|修|改|推进)?|下一步|接着(?:做|干|推进)?|go|ok|yes|continue|proceed|done)[。！!,.，\s]*$/i;
function unwrapUserRequest(rawContent = "") {
  const s = String(rawContent || "").trim();
  const m = s.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i);
  const inner = (m ? m[1] : s).trim();
  return inner.replace(/\s+/g, " ").trim();
}
function parseEventTimeMs(ev) {
  const raw = ev?.created_at;
  if (raw) {
    const ms = Date.parse(raw);
    if (Number.isFinite(ms)) return ms;
  }
  return 0;
}
function isRealUserEvent(ev) {
  if (!ev) return false;
  const src = String(ev.source || "").toUpperCase();
  const tp = String(ev.type || "").toUpperCase();
  if (src === "USER_EXPLICIT" || tp === "USER_INPUT") {
    const txt = unwrapUserRequest(ev.content);
    if (!txt || /^\/compact\b/i.test(txt)) return false;
    return true;
  }
  return false;
}
function isCheckpointEvent(ev) {
  if (!ev) return false;
  const tp = String(ev.type || "").toUpperCase();
  return tp === "CHECKPOINT" || tp.includes("COMPACT") || ev.source === "SYSTEM" && String(ev.content || "").includes("Conversation compacted");
}
function extractCycleTailFocus(transcriptPath, { justCompacted = false, nowMs = Date.now(), tailRatio = TAIL_RATIO, touchedFiles = [] } = {}) {
  if (!transcriptPath || !fs13.existsSync(transcriptPath)) {
    return { available: false, substantiveRequests: [], tailUserRequests: [], recentFiles: touchedFiles.slice(-8) };
  }
  let raw = "";
  try {
    raw = fs13.readFileSync(transcriptPath, "utf8");
  } catch {
    return { available: false, substantiveRequests: [], tailUserRequests: [], recentFiles: touchedFiles.slice(-8) };
  }
  const events2 = [];
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try {
      const obj = JSON.parse(line);
      events2.push(obj);
    } catch {
    }
  }
  if (events2.length === 0) {
    return { available: false, substantiveRequests: [], tailUserRequests: [], recentFiles: touchedFiles.slice(-8) };
  }
  const cpIndices = [];
  for (let i = 0; i < events2.length; i++) {
    if (isCheckpointEvent(events2[i]) && !String(events2[i].content || "").startsWith("# Browser Session Checkpoint")) {
      cpIndices.push(i);
    }
  }
  let cycleStartIdx = 0;
  let cycleEndIdx = events2.length - 1;
  let postCpStartIdx = events2.length;
  if (cpIndices.length > 0) {
    const lastCp = cpIndices[cpIndices.length - 1];
    if (justCompacted && events2.length - 1 - lastCp <= 12) {
      cycleStartIdx = cpIndices.length >= 2 ? cpIndices[cpIndices.length - 2] + 1 : 0;
      cycleEndIdx = Math.max(cycleStartIdx, lastCp - 1);
      postCpStartIdx = lastCp + 1;
    } else {
      cycleStartIdx = lastCp + 1;
      cycleEndIdx = events2.length - 1;
    }
  }
  const cycleEvents = events2.slice(cycleStartIdx, cycleEndIdx + 1);
  const postCpEvents = postCpStartIdx < events2.length ? events2.slice(postCpStartIdx) : [];
  const totalCycleLen = cycleEvents.length;
  const tailCount = Math.max(8, Math.ceil(totalCycleLen * Math.max(0.05, Math.min(0.5, tailRatio))));
  const tailStartLocal = Math.max(0, totalCycleLen - tailCount);
  const cycleStartSeq = events2[cycleStartIdx]?.step_index ?? cycleStartIdx;
  const cycleEndSeq = events2[cycleEndIdx]?.step_index ?? cycleEndIdx;
  const tailStartSeq = cycleEvents[tailStartLocal]?.step_index ?? cycleStartSeq;
  const allUserRequests = [];
  const collectUser = (ev, inTail, postCp = false) => {
    if (!isRealUserEvent(ev)) return;
    const text = unwrapUserRequest(ev.content);
    const ts = parseEventTimeMs(ev);
    const seq = ev.step_index ?? 0;
    allUserRequests.push({
      seq,
      ts,
      time: ts ? formatLocalTime(ts, true) : "",
      age: ts ? formatTimeAgo(ts, nowMs) : "",
      text,
      isShortContinue: SHORT_CONTINUE_RE.test(text),
      inTail16: inTail || postCp,
      postCheckpoint: postCp
    });
  };
  for (let i = 0; i < cycleEvents.length; i++) {
    collectUser(cycleEvents[i], i >= tailStartLocal, false);
  }
  for (const ev of postCpEvents) {
    collectUser(ev, true, true);
  }
  const tailUserRequests = allUserRequests.filter((u) => u.inTail16);
  const substantiveAll = allUserRequests.filter((u) => !u.isShortContinue);
  const tailSubstantive = tailUserRequests.filter((u) => !u.isShortContinue);
  let selectedRequests = [];
  let penetratedFrom84 = false;
  if (tailSubstantive.length > 0) {
    selectedRequests = tailSubstantive.slice(-3);
  } else if (substantiveAll.length > 0) {
    selectedRequests = substantiveAll.slice(-2);
    penetratedFrom84 = true;
  } else if (allUserRequests.length > 0) {
    selectedRequests = allUserRequests.slice(-2);
  }
  const latestRawUser = allUserRequests.length > 0 ? allUserRequests[allUserRequests.length - 1] : null;
  let lastModelReply = null;
  const tailSlice = [...cycleEvents.slice(tailStartLocal), ...postCpEvents];
  for (let i = tailSlice.length - 1; i >= 0; i--) {
    const ev = tailSlice[i];
    if (String(ev.type || "").toUpperCase() === "PLANNER_RESPONSE" && String(ev.content || "").trim()) {
      const ts = parseEventTimeMs(ev);
      lastModelReply = {
        seq: ev.step_index ?? 0,
        ts,
        time: ts ? formatLocalTime(ts, true) : "",
        age: ts ? formatTimeAgo(ts, nowMs) : "",
        snippet: String(ev.content).replace(/\s+/g, " ").trim().slice(0, 320)
      };
      break;
    }
  }
  const latestTs = Math.max(
    latestRawUser?.ts || 0,
    lastModelReply?.ts || 0,
    ...tailSlice.map(parseEventTimeMs)
  );
  return {
    available: true,
    cycleStartSeq,
    cycleEndSeq,
    tailStartSeq,
    totalCycleSteps: totalCycleLen,
    tailSteps: tailSlice.length,
    tailUserRequests,
    substantiveRequests: selectedRequests,
    latestRawUser,
    penetratedFrom84,
    lastModelReply,
    recentFiles: Array.isArray(touchedFiles) ? touchedFiles.slice(-8) : [],
    latestActivityMs: latestTs,
    prefix84Range: tailStartSeq > cycleStartSeq ? { fromSeq: cycleStartSeq, toSeq: tailStartSeq - 1 } : null
  };
}
function renderTailFocusSection(focus, { maxChars = 4200, maxItemChars = 480 } = {}) {
  if (!focus?.available) return "";
  const lines = [
    `### \u{1F3AF} \u538B\u524D\u672B\u5C3E 16% \u5C3E\u6BB5\u552F\u4E00\u6D3B\u8DC3\u7126\u70B9\uFF08\u9AD8\u6743\u91CD\u7F6E\u9876 \xB7 seq ${focus.tailStartSeq}\u2013${focus.cycleEndSeq}\uFF0C\u5171 ${focus.tailSteps}/${focus.totalCycleSteps} \u6B65\uFF09`,
    "> **\u65F6\u95F4\u6743\u91CD\u89C4\u5219**\uFF1A\u4E0B\u65B9\u8BB0\u5F55\u5DF2\u6309\u771F\u5B9E\u53D1\u751F\u65F6\u95F4\u4ECE\u8FD1\u5230\u8FDC/\u5E26\u300C\u8DDD\u4ECA\u591A\u4E45\u300D\u6807\u660E\uFF1B\u6D89\u53CA\u591A\u4EFB\u52A1\u51B2\u7A81\u65F6\uFF0C**\u5C3E\u6BB5\u6700\u65B0\u5B9E\u8D28\u6307\u4EE4\u6743\u91CD\u6700\u9AD8**\u3002"
  ];
  const clip2 = (s, n) => s.length > n ? s.slice(0, n - 1) + "\u2026" : s;
  if (focus.latestRawUser && focus.latestRawUser.isShortContinue) {
    lines.push(
      `- **\u7528\u6237\u6700\u540E\u53D1\u8A00**\uFF08\`${focus.latestRawUser.time || "?"}\`${focus.latestRawUser.age ? ` \xB7 ${focus.latestRawUser.age}` : ""} \xB7 seq ${focus.latestRawUser.seq}\uFF09\uFF1A\`${focus.latestRawUser.text}\`\uFF08\u77ED\u6307\u4EE4 \u2192 \u5DF2\u81EA\u52A8\u5411\u4E0A\u7A7F\u900F\u5B9A\u4F4D\u539F\u9700\u6C42\uFF09`
    );
  }
  if (focus.substantiveRequests.length > 0) {
    lines.push("- **\u672C\u8F6E\u6B63\u5728\u63A8\u8FDB\u7684\u6838\u5FC3\u9700\u6C42\uFF08\u5012\u5E8F\uFF0C\u6700\u65B0\u5728\u6700\u4E0A\uFF09**\uFF1A");
    const rev = [...focus.substantiveRequests].reverse();
    for (let i = 0; i < rev.length; i++) {
      const req = rev[i];
      const tag = i === 0 ? "\u2605 \u5F53\u524D\u7126\u70B9" : focus.penetratedFrom84 ? "\u7A7F\u900F\u539F\u9700\u6C42" : "\u5C3E\u6BB5\u524D\u7EED";
      const timePart = req.time ? `\`${req.time}\`\uFF08${req.age}\uFF09` : `seq ${req.seq}`;
      lines.push(`  - [${tag} \xB7 ${timePart}] ${clip2(req.text, maxItemChars)}`);
    }
  }
  if (focus.lastModelReply) {
    const r = focus.lastModelReply;
    lines.push(
      `- **\u538B\u524D\u6A21\u578B\u6700\u540E\u8FDB\u5EA6\u5B9E\u5F55\uFF08L1 \u6EDE\u540E\u81EA\u52A8\u8865\u4F4D \xB7 ${r.time || `seq ${r.seq}`}${r.age ? ` \xB7 ${r.age}` : ""}\uFF09**\uFF1A${clip2(r.snippet, 260)}`
    );
  }
  if (focus.recentFiles && focus.recentFiles.length > 0) {
    lines.push(`- **\u538B\u524D\u672B\u5C3E\u6B63\u5728\u6539\u52A8\u7684\u6587\u4EF6\uFF08${focus.recentFiles.length}\uFF09**\uFF1A${focus.recentFiles.map((f) => `\`${f}\``).join(" \xB7 ")}`);
  }
  if (focus.prefix84Range) {
    lines.push(
      `- **\u524D 84% \u5DF2\u6298\u53E0\u533A\u95F4\uFF08\u4E25\u683C\u53EF\u6062\u590D\uFF09**\uFF1A\`seq ${focus.prefix84Range.fromSeq}\u2013${focus.prefix84Range.toSeq}\`\uFF08\u6309 \`ledger_recall({mode:"index", fromSeq:${focus.prefix84Range.fromSeq}, toSeq:${focus.prefix84Range.toSeq}})\` \u6216 \`ledger_log({view:"users"})\` \u968F\u65F6\u8BFB\u56DE\u539F\u6587\uFF09\u3002`
    );
  }
  let out = lines.join("\n");
  if (out.length > maxChars) {
    out = out.slice(0, maxChars - 36) + "\n\u2026\uFF08\u5C3E\u6BB5\u7126\u70B9\u6309\u9884\u7B97\u6536\u7D27\uFF1B\u539F\u6587\u5728 L4\uFF09";
  }
  return out;
}
function renderPostCompactionFourQuestions({ isSessionStart = false, gapDesc = "" } = {}) {
  if (isSessionStart) {
    return [
      "### \u2605 \u5F00\u5C40\u7126\u70B9\u5FEB\u901F\u6821\u51C6\uFF08\u4E0D\u6C47\u62A5 \xB7 \u4E0D\u6253\u65AD\u5DE5\u4F5C\uFF09",
      `\u5F53\u524D\u4F1A\u8BDD\u6062\u590D\u81EA\u65E2\u6709\u9879\u76EE\u4E0A\u4E0B\u6587${gapDesc ? `\uFF08${gapDesc}\uFF09` : ""}\u3002\u8BF7\u5728\u5F00\u59CB\u54CD\u5E94\u65F6\u5FC3\u91CC\u8FC7\u4E00\u904D\u8FD9\u56DB\u95EE\uFF08**\u4E0D\u5FC5\u5199\u6210\u6C47\u62A5\uFF0C\u4E5F\u4E0D\u8981\u505C\u4E0B\u6765\u95EE\u7528\u6237\uFF0C\u76F4\u63A5\u5E72\u6D3B**\uFF09\uFF1A`,
      "1. **\u773C\u4E0B\u8FD9\u4E00\u8F6E\u76EE\u6807**\u662F\u4EC0\u4E48\uFF1F\uFF08\u4F18\u5148\u6838\u5BF9\u7528\u6237\u5F53\u524D\u8FD9\u53E5\u8BDD\u4E0E\u6700\u65B0\u6D3B\u8DC3\u7126\u70B9\uFF0C\u52FF\u8BEF\u91CD\u542F\u5DF2\u5B8C\u6210\u65E7\u4E8B\uFF09",
      "2. **\u4E0A\u6B21\u505A\u5230\u54EA\u4E00\u6B65**\uFF1F\uFF08\u5BF9\u5E94\u54EA\u4E2A\u6587\u4EF6/\u54EA\u4E2A\u72B6\u6001\uFF09",
      "3. **\u6709\u54EA\u4E9B\u7EA2\u7EBF/\u7EA6\u675F**\u4E0D\u53EF\u8FDD\u53CD\uFF1F",
      "4. **\u4E0B\u4E00\u6B65\u52A8\u4F5C**\u662F\u4EC0\u4E48\uFF1F\uFF08\u7B54\u4E0D\u4E0A\u6765\u8BF7\u7ACB\u523B `ledger_read` / `ledger_search` / `ledger_recall` \u67E5\u539F\u4EF6\uFF0C\u7981\u51ED\u5370\u8C61\u731C\uFF09"
    ].join("\n");
  }
  return [
    "### \u2605 \u5148\u505A\u4E00\u6B21\u300C\u4E3B\u52A8\u56DE\u60F3\u300D\uFF08\u5BF9\u9F50\u56DB\u95EE \u2014\u2014 \u4E0D\u6C47\u62A5\u3001\u4E0D\u6253\u65AD\u5DE5\u4F5C\uFF09",
    "\u4F60\u521A\u624D\u7ECF\u5386\u4E86\u4E00\u6B21\u4E0A\u4E0B\u6587\u538B\u7F29\u3002**\u8FD9\u4E0D\u662F\u8BA9\u4F60\u5411\u7528\u6237\u6C47\u62A5\uFF0C\u800C\u662F\u8BA9\u4F60\u5148\u628A\u7126\u70B9\u5BF9\u9F50**\u3002\u8BF7\u76F4\u63A5\u6309\u4E0B\u9762\u56DB\u95EE\u5728\u5FC3\u91CC\u8FC7\u4E00\u904D\uFF08\u53EF\u7528 1\u20132 \u884C\u6781\u7B80\u5185\u5316\uFF0C**\u4E25\u7981\u505C\u4E0B\u6765\u7B49\u7528\u6237\u786E\u8BA4\u3001\u4E25\u7981\u628A\u65E7\u5DF2\u89E3\u51B3\u7684\u95EE\u9898\u5F53\u6210\u65B0\u4EFB\u52A1\u91CD\u4FEE**\uFF09\uFF1A",
    "1. **\u6211\u73B0\u5728\u7684\u76EE\u6807**\u662F\u4EC0\u4E48\uFF1F\uFF08\u4E0D\u662F\u9879\u76EE\u5386\u53F2\uFF0C\u662F**\u538B\u524D\u672B\u5C3E 16% \u5C3E\u6BB5\u4E0E\u7528\u6237\u6700\u65B0\u6307\u4EE4**\u8FD9\u4E00\u8F6E\u8981\u63A8\u8FDB\u4EC0\u4E48\uFF09",
    "2. **\u6211\u624B\u4E0A\u6B63\u505A\u5230\u54EA\u4E00\u6B65**\uFF1F\uFF08\u6539\u5230\u54EA\u4E2A\u6587\u4EF6\u3001\u54EA\u4E2A\u51FD\u6570\u3001\u9A8C\u8BC1\u5230\u54EA\u4E86\uFF09",
    "3. **\u6709\u54EA\u4E9B\u7EA6\u675F / \u5E95\u7EBF**\u662F\u4E0D\u80FD\u8FDD\u53CD\u7684\uFF1F",
    "4. **\u4E0B\u4E00\u6B65\u5177\u4F53\u52A8\u4F5C**\u662F\u4EC0\u4E48\uFF1F",
    "- \u2605 \u82E5\u56DB\u95EE\u91CC\u6709\u4EFB\u4F55\u4E00\u6761\u7B54\u4E0D\u4E0A\u6765\uFF1A\u7ACB\u5373\u7528 `ledger_read` / `ledger_search` / `ledger_recall` \u8BFB\u56DE\u539F\u4EF6\uFF08\u5B8C\u6574\u5386\u53F2\u5728\u65E5\u5FD7\u4E0E\u5F52\u6863\u91CC\uFF09\uFF0C**\u7EDD\u4E0D\u51ED\u5370\u8C61\u8111\u8865**\u3002",
    "- \u26A0\uFE0F **\u9632\u5B98\u65B9\u6458\u8981\u8BEF\u5BFC\u58F0\u660E\uFF08D35\uFF09**\uFF1A\u5B98\u65B9 `# Resuming from a compaction` \u4E2D\u7684\u65E9\u671F `# User Requests` \u4E0E\u65E7\u95EE\u9898\u63CF\u8FF0\u53EF\u80FD**\u65E9\u5DF2\u5B8C\u6210\u6216\u88AB\u540E\u7EED\u6307\u4EE4\u53D6\u4EE3**\uFF1B\u4E00\u5207\u5DE5\u4F5C\u91CD\u5FC3\u5FC5\u987B\u4EE5\u672C\u91CD\u6CE8\u9876\u90E8\u7684 **\u300C\u672B\u5C3E 16% \u5C3E\u6BB5\u7126\u70B9\u300D** \u4E0E\u7528\u6237\u6B64\u523B\u771F\u5B9E\u6307\u4EE4\u4E3A\u51C6\uFF0C\u7981\u6B62\u56DE\u9000\u91CD\u505A\u300C\u6700\u8FD1\u7684\u5DE5\u4F5C\uFF08L1\uFF09\u300D\u4E0E `[x]` \u4E2D\u5DF2\u7ECF\u5B8C\u7ED3\u7684\u5DE5\u4F5C\u3002"
  ].join("\n");
}
function detectStaleLedgerBanners(activeContent, { latestActivityMs = 0, nowMs = Date.now() } = {}) {
  const src = String(activeContent || "");
  if (!src.trim()) return { hasConflict: false, warnings: [] };
  const topLines = src.split(/\r?\n/).slice(0, 40);
  const warnings = [];
  const staleStatusRe = /(维护期|暂停(?:大改|开发|功能)?|冻结|停止更新|不再新增|仅小修|只做发布)/;
  const allDates = [...src.matchAll(/\b(20\d{2}-\d{2}-\d{2})\b/g)].map((m) => Date.parse(`${m[1]}T23:59:59`)).filter(Number.isFinite);
  const refLatestMs = Math.max(latestActivityMs || 0, ...allDates, 0);
  for (let i = 0; i < topLines.length; i++) {
    const line = topLines[i].trim();
    if (!line || /^-\s*\[x\]/i.test(line)) continue;
    if (!staleStatusRe.test(line)) continue;
    const nearby = topLines.slice(Math.max(0, i - 1), Math.min(topLines.length, i + 2)).join(" ");
    const dm = nearby.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if (!dm) continue;
    const bannerDateMs = Date.parse(`${dm[1]}T00:00:00`);
    if (!Number.isFinite(bannerDateMs)) continue;
    if (refLatestMs > bannerDateMs + 18 * 3600 * 1e3) {
      const refStr = formatLocalTime(refLatestMs, false).slice(0, 10);
      const age = formatTimeAgo(bannerDateMs, nowMs);
      warnings.push({
        lineNumber: i + 1,
        bannerDate: dm[1],
        bannerAge: age,
        latestActivityDate: refStr,
        snippet: line.slice(0, 100),
        message: `\u53F0\u8D26\u7B2C ${i + 1} \u884C\u9876\u90E8\u5B58\u5728\u65E5\u671F\u4E3A \`${dm[1]}\`\uFF08${age}\uFF09\u7684\u72B6\u6001\u6A2A\u5E45\u300C${line.slice(0, 60)}${line.length > 60 ? "\u2026" : ""}\u300D\uFF0C\u4F46\u6700\u65B0\u8FDB\u5C55/\u6D3B\u52A8\u5DF2\u63A8\u8FDB\u81F3 \`${refStr}\`\u3002\u82E5\u65B0\u9636\u6BB5\u5DF2\u91CD\u542F\u5F00\u53D1\uFF0C\u8BF7\u52FF\u88AB\u8BE5\u9648\u65E7\u6A2A\u5E45\u8BEF\u5BFC\u505C\u5DE5\uFF1B\u63D2\u4EF6\u575A\u6301\u53EA\u8BFB\u544A\u8B66\uFF0C\u7EDD\u4E0D\u64C5\u81EA\u6539\u52A8 LEDGER.md \u539F\u6587\u3002`
      });
    }
  }
  return {
    hasConflict: warnings.length > 0,
    warnings
  };
}

// packages/core/src/compactor.js
import fs14 from "node:fs";
import path16 from "node:path";
import { randomUUID } from "node:crypto";
var CAPSULE_DIR_NAME = "capsules";
function shadowedStorePath() {
  return path16.join(getPluginDataDir(), "shadowed.json");
}
function cycleStorePath() {
  return path16.join(getPluginDataDir(), "compaction-cycles.json");
}
function capsuleDirRel(manifest, now = /* @__PURE__ */ new Date()) {
  if (!manifest) return null;
  const logRel = String(manifest.logDir || "_ledger-log").replace(/\\/g, "/").replace(/\/+$/, "");
  const period = getArchiveSubdir(now, manifest.archiveWeekMode || "month");
  return `${logRel}/${period}/${CAPSULE_DIR_NAME}`;
}
function loadCycleState(conversationId) {
  const store = readJsonSafe(cycleStorePath(), { bySession: {} });
  const key = String(conversationId || "default");
  return store.bySession?.[key] || {
    conversationId: key,
    lastCompactCycleAt: 0,
    lastPreSolidifyAt: 0,
    flushedAt: 0,
    triagedAt: 0,
    fileModifiedAt: 0,
    lastShadowedEndSeq: 0,
    postCompactAnchorTokens: 0,
    cycleCount: 0
  };
}
function saveCycleState(conversationId, patch) {
  const store = readJsonSafe(cycleStorePath(), { bySession: {} });
  const key = String(conversationId || "default");
  const cur = loadCycleState(key);
  const next = { ...cur, ...patch, conversationId: key };
  store.bySession = store.bySession || {};
  store.bySession[key] = next;
  writeJsonAtomic(cycleStorePath(), store);
  return next;
}
function markCycleEvent(conversationId, kind, atMs = Date.now()) {
  if (!conversationId) return null;
  if (kind === "flush") return saveCycleState(conversationId, { flushedAt: atMs });
  if (kind === "triage") return saveCycleState(conversationId, { triagedAt: atMs });
  if (kind === "modify") return saveCycleState(conversationId, { fileModifiedAt: atMs, flushedAt: 0, triagedAt: 0 });
  return loadCycleState(conversationId);
}
function evaluateCompactionGate(conversationId, settings, { nowMs = Date.now(), force = false } = {}) {
  const cycle = loadCycleState(conversationId);
  if (force) {
    return { allowed: true, bypassed: true, missing: [], reason: "\u5DF2\u663E\u5F0F force=true \u5F3A\u5236\u653E\u884C", cycle };
  }
  const requireFlush = settings?.requireFlushBeforeCompact !== false;
  const hardGate = settings?.hardMaintenanceGate !== false;
  const maxAgeMs = Number(settings?.triageOwedMaxAgeMs) || 20 * 60 * 1e3;
  if (!requireFlush) {
    return { allowed: true, bypassed: false, missing: [], reason: "\u5DF2\u5173\u95ED\u538B\u7F29\u524D\u5FC5\u987B\u843D\u76D8\u7EA6\u675F", cycle };
  }
  const missing = [];
  const flushedThisCycle = cycle.flushedAt > cycle.lastCompactCycleAt && cycle.flushedAt >= cycle.fileModifiedAt;
  const triagedThisCycle = cycle.triagedAt > cycle.lastCompactCycleAt && cycle.triagedAt >= cycle.fileModifiedAt;
  if (!flushedThisCycle) {
    missing.push("ledger_write / ledger_log_write\uFF08\u672C\u5468\u671F\u8FDB\u5C55\u5C1A\u672A\u843D\u76D8\u53F0\u8D26\u6216 L1 \u5C0F\u7ED3\uFF09");
  }
  if (!triagedThisCycle) {
    missing.push("ledger_triage\uFF08\u672C\u5468\u671F\u5C1A\u672A\u6267\u884C\u7559/\u843D/\u4E22\u5206\u6D41\uFF09");
  }
  if (missing.length === 0) {
    return { allowed: true, bypassed: false, missing: [], reason: "\u5DF2\u6EE1\u8DB3\u5468\u671F\u5224\u636E\uFF08\u843D\u76D8 + \u5206\u6D41\u5B8C\u6210\uFF09", cycle };
  }
  const refTs = Math.max(cycle.fileModifiedAt || 0, cycle.lastCompactCycleAt || 0);
  const elapsed = refTs > 0 ? nowMs - refTs : 0;
  if (!hardGate && elapsed >= maxAgeMs) {
    return {
      allowed: true,
      bypassed: true,
      missing,
      reason: `\u6536\u5C3E\u786C\u95E8\u5DF2\u5173\u95ED\u4E14\u8D85\u671F\uFF08${Math.round(elapsed / 6e4)} \u5206\u949F\uFF09\uFF0C\u5BBD\u5BB9\u653E\u884C\u538B\u7F29\u3002`,
      cycle
    };
  }
  return {
    allowed: false,
    bypassed: false,
    missing,
    reason: `\u6536\u5C3E\u786C\u95E8\u62E6\u622A\uFF08\u94C1\u5F8B\uFF1A\u5148\u8BB0\u53F0\u8D26\uFF0C\u518D\u538B\u7F29\uFF09\uFF1A\u8BF7\u5148\u5B8C\u6210 ${missing.join("\uFF1B")}\uFF0C\u518D\u6267\u884C\u9AD8\u4FDD\u771F\u538B\u7F29\u3002`,
    cycle
  };
}
function persistCapsuleArtifact(projectRoot, conversationId, {
  source = "manual",
  now = /* @__PURE__ */ new Date(),
  startSeq = 0,
  endSeq = 0,
  transcriptPath = null,
  platform = null
} = {}) {
  const manifest = readManifest(projectRoot);
  if (!manifest) return { ok: false, skipped: "no_manifest" };
  const paths = resolveProjectPaths(projectRoot, manifest);
  const settings = resolveEffectiveSettings(manifest, null, platform);
  const dirRel = capsuleDirRel(manifest, now);
  if (!dirRel) return { ok: false, skipped: "no_log_dir" };
  const absDir = path16.join(paths.memoryRoot, dirRel);
  if (!isUnderReal(paths.memoryRoot, absDir)) {
    throw new Error(`\u5B89\u5168\u62D2\u7EDD\uFF1A\u80F6\u56CA\u843D\u76D8\u76EE\u5F55\u8D8A\u754C (${dirRel})`);
  }
  ensureDir(absDir);
  const timeStr = formatLocalTime(now, true);
  const stampFile = timeStr.replace(/[: ]/g, "-").replace(/-(\d{2})-(\d{2})-(\d{2})$/, "-$1$2$3");
  const shortSid = String(conversationId || "local").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 8) || "local";
  const fileName = `${stampFile}-${shortSid}-${randomUUID()}.md`;
  const absPath = path16.join(absDir, fileName);
  const capRelInMem = `${dirRel}/${fileName}`;
  const capRelFromProj = path16.relative(paths.projectRoot, absPath).replace(/\\/g, "/");
  const cap = loadCapsule(conversationId);
  const keeps = getTriageKeep(conversationId);
  const handoff = getLatestHandoff(projectRoot);
  const recentL1 = renderRecentWorkSection(projectRoot, settings.recentWorkMaxItems || 6);
  const maxQuotes = Number(settings.capsuleUserMsgMax) || 12;
  const maxQuoteChars = Number(settings.capsuleUserMsgChars) || 600;
  const maxErrors = Number(settings.capsuleErrorMax) || 8;
  const maxErrorChars = Number(settings.capsuleErrorChars) || 600;
  const maxArtifacts = Number(settings.capsuleArtifactMax) || 20;
  const lines = [
    `# \u9010\u5B57\u80F6\u56CA \xB7 ${timeStr} \xB7 [${shortSid}]`,
    "",
    `> **\u6765\u6E90**\uFF1A${formatSourceLabel(source)}`,
    `> **\u4F1A\u8BDD**\uFF1A\`${conversationId}\``,
    `> **\u8986\u76D6\u533A\u95F4**\uFF1A${transcriptPath && endSeq > 0 ? `seq ${startSeq}\u2013${endSeq}` : "\u5BBF\u4E3B\u672A\u63D0\u4F9B\u53EF\u5B9A\u4F4D\u533A\u95F4"}`,
    `> **\u8FD9\u662F\u4EC0\u4E48**\uFF1A\u9650\u91CF\u91C7\u96C6\u7684\u7528\u6237\u539F\u8BDD / \u62A5\u9519\u539F\u6587 / \u53D8\u66F4\u6587\u4EF6 / \u5206\u6D41\u4FDD\u7559 / \u78C1\u76D8\u771F\u6E90\u5165\u53E3\uFF0C\u4E0D\u7B49\u4E8E\u5B8C\u6574\u4F1A\u8BDD\u3002`,
    ""
  ];
  if (keeps.length > 0) {
    lines.push("### \u5206\u6D41\u4FDD\u7559\u6E05\u5355\uFF08keep \xB7 \u4E0B\u4E00\u8F6E\u5FC5\u987B\u77E5\u9053\uFF09", "");
    for (const k of keeps) lines.push(`- ${k}`);
    lines.push("");
  }
  lines.push("### \u7528\u6237\u539F\u8BDD\uFF08\u9010\u5B57\uFF0C\u6309\u65F6\u95F4\u6B63\u5E8F \u2014\u2014 \u542B\u7EA6\u675F\u4E0E\u7EA0\u6B63\uFF09", "");
  const sliceQuotes = cap.userQuotes.slice(-maxQuotes);
  if (sliceQuotes.length === 0) {
    lines.push("- \uFF08\u672C\u4F1A\u8BDD\u6682\u65E0\u91C7\u96C6\u5230\u7684\u7528\u6237\u539F\u8BDD\uFF09");
  } else {
    for (const q of sliceQuotes) {
      const txt = String(q.text || "").replace(/\r?\n/g, "\\n");
      const clipped = txt.length > maxQuoteChars ? txt.slice(0, maxQuoteChars - 1) + "\u2026" : txt;
      lines.push(`- \`${q.time}\` [seq ${q.seq ?? "?"}] ${clipped}`);
    }
  }
  lines.push("");
  lines.push("### \u62A5\u9519\u539F\u6587\uFF08\u9010\u5B57\uFF09", "");
  const sliceErrors = cap.errors.slice(-maxErrors);
  if (sliceErrors.length === 0) {
    lines.push("- \uFF08\u672C\u4F1A\u8BDD\u65E0\u5DE5\u5177/\u8FD0\u884C\u62A5\u9519\u8BB0\u5F55\uFF09");
  } else {
    for (const e of sliceErrors) {
      const txt = String(e.text || "").replace(/\r?\n/g, "\\n");
      const clipped = txt.length > maxErrorChars ? txt.slice(0, maxErrorChars - 1) + "\u2026" : txt;
      lines.push(`- \`${e.time}\` [seq ${e.seq ?? "?"}] ${clipped}`);
    }
  }
  lines.push("");
  lines.push("### \u672C\u4F1A\u8BDD\u53D8\u66F4\u6587\u4EF6\uFF08\u5668\u7269\u7D22\u5F15\uFF09", "");
  const sliceFiles = cap.changedFiles.slice(-maxArtifacts);
  if (sliceFiles.length === 0) {
    lines.push("- \uFF08\u6682\u65E0\u6587\u4EF6\u4FEE\u6539\u8BB0\u5F55\uFF09");
  } else {
    for (const f of sliceFiles) lines.push(`- \`${f}\``);
  }
  lines.push("");
  if (recentL1) {
    lines.push(recentL1, "");
  }
  lines.push("### \u53EF\u786E\u5B9A\u6027\u91CD\u8BFB\u7684\u526F\u672C\uFF08\u78C1\u76D8\u771F\u6E90 \u2014\u2014 \u6BD4\u6458\u8981\u53EF\u9760\uFF09", "");
  lines.push(`- \u6D3B\u8DC3\u53F0\u8D26\uFF1A\`${paths.activePath}\``);
  if (paths.decisionsDir) lines.push(`- \u5173\u952E\u51B3\u7B56\u5361\uFF1A\`${paths.decisionsDir}\``);
  lines.push(`- \u5F52\u6863\u76EE\u5F55\uFF1A\`${paths.archiveDir}\``);
  lines.push(`- \u6D3B\u52A8\u65E5\u5FD7\uFF08\u6309\u5E73\u53F0\u4E0E\u65E5\u5FD7\u914D\u7F6E\u91C7\u96C6\uFF09\uFF1A\`${paths.logDir}\``);
  lines.push(`- \u5386\u6B21\u9010\u5B57\u80F6\u56CA\u76EE\u5F55\uFF1A\`${absDir}\``);
  if (handoff) lines.push(`- \u6700\u65B0\u4EA4\u63A5\u5355\uFF1A\`${handoff.absPath}\``);
  const officialPath = transcriptPath || cap.transcriptPath || resolveTranscriptPath(conversationId);
  if (officialPath && fs14.existsSync(officialPath)) lines.push(`- \u5BBF\u4E3B\u4F1A\u8BDD\u539F\u4EF6\uFF1A\`${officialPath}\``);
  lines.push("");
  const body = lines.join("\n");
  const finalRaw = settings.autoStampFingerprint && manifest.projectId ? stampFingerprint(body, { kind: "capsule", project: manifest.projectId, key: capRelInMem, brand: fingerprintBrandOf(manifest) }) : body;
  writeFileAtomic(absPath, finalRaw);
  appendActivityLog(projectRoot, "L0", {
    conversationId,
    action: "capsule_persisted",
    summary: `\u843D\u76D8\u9010\u5B57\u80F6\u56CA\u6210\u54C1 ${capRelInMem}\uFF08${formatSourceLabel(source)}\uFF0Cseq ${startSeq}\u2013${endSeq}\uFF09`
  });
  return {
    ok: true,
    absPath,
    capRelInMem,
    capRelFromProj,
    dirRel,
    chars: finalRaw.length,
    quotesCount: cap.userQuotes.length,
    errorsCount: cap.errors.length,
    changedFilesCount: cap.changedFiles.length
  };
}
function formatSourceLabel(source) {
  const warning = /^auto:(\d+%)$/.exec(source);
  if (warning) return `\u81EA\u52A8\uFF08${warning[1]} \u8B66\u6212\u7EBF\u9884\u56FA\u5316\uFF09`;
  const map = {
    manual: "\u624B\u52A8\uFF08ledger_compact\uFF09",
    "manual:slash-compact": "\u624B\u52A8\uFF08/compact \u89E6\u53D1\u6355\u83B7\uFF09",
    "auto:official-captured": "\u81EA\u52A8\uFF08\u6355\u83B7\u5BBF\u4E3B\u538B\u7F29\uFF09",
    "auto:token-drop": "\u81EA\u52A8\uFF08Token \u9AA4\u964D\u6355\u83B7\u5B98\u65B9\u538B\u7F29\uFF09"
  };
  return map[source] || String(source || "unknown");
}
function readShadowedStore() {
  return readJsonSafe(shadowedStorePath(), { version: 1, bySession: {} });
}
function getShadowedSegments(conversationId) {
  if (!conversationId) return [];
  const store = readShadowedStore();
  const arr = store.bySession?.[String(conversationId)];
  return Array.isArray(arr) ? arr : [];
}
function recordShadowedSegment({
  conversationId,
  startSeq = 0,
  endSeq = 0,
  summarySeq = null,
  nodes = 0,
  shadowedTokens = 0,
  source = "auto:official-captured",
  capRel = null,
  at = Date.now()
}) {
  if (!conversationId) return null;
  const key = String(conversationId);
  const store = readShadowedStore();
  store.bySession = store.bySession || {};
  const list = Array.isArray(store.bySession[key]) ? [...store.bySession[key]] : [];
  const lo = Math.min(Number(startSeq) || 0, Number(endSeq) || 0);
  const hi = Math.max(Number(startSeq) || 0, Number(endSeq) || 0);
  const sumSeq = summarySeq != null && Number.isFinite(Number(summarySeq)) ? Number(summarySeq) : hi;
  const existing = list.find((x) => x.summarySeq === sumSeq && x.source === source);
  if (existing) return existing;
  const rec = {
    at,
    summarySeq: sumSeq,
    start: lo,
    end: hi,
    nodes: Number(nodes) || Math.max(1, hi - lo + 1),
    shadowedTokens: Math.round(Number(shadowedTokens) || 0),
    source,
    ...capRel ? { capRel } : {}
  };
  list.push(rec);
  store.bySession[key] = list;
  writeJsonAtomic(shadowedStorePath(), store);
  return rec;
}
function renderShadowedIndex(conversationId, { transcriptPath = null, maxShown = 12, compact = false } = {}) {
  const list = getShadowedSegments(conversationId);
  if (list.length === 0) return "";
  const idxMax = Math.max(1, Number(maxShown) || 12);
  const folded = list.length > idxMax ? list.length - idxMax : 0;
  const shown = folded > 0 ? list.slice(list.length - idxMax) : list;
  if (compact) {
    const latest = list[list.length - 1];
    return `> \u{1F9ED} **\u88AB\u538B\u6BB5\u8DEF\u6807\uFF08\u5171 ${list.length} \u6BB5\uFF0C\u6700\u8FD1\uFF1Aseq ${latest.start}\u2013${latest.end}\uFF09**\uFF1A\u8F68\u8FF9\u53EF\u7528\u65F6\u6309\u9700\u7528 \`ledger_recall({mode:"index", fromSeq:${latest.start}, toSeq:${latest.end}})\`` + (latest.capRel ? ` \u6216\u8BFB\u80F6\u56CA \`${latest.capRel}\`` : "") + "\u3002";
  }
  const lines = [
    "### \u2605 \u88AB\u538B\u6389\u7684\u5386\u53F2\uFF1A\u53EF\u4EE5\u6309\u9700\u8BFB\u56DE\u539F\u6587\uFF08\u4E0D\u53EA\u662F\u6458\u8981\uFF09",
    "\u4EE5\u4E0B\u4E3A\u6355\u83B7\u5230\u7684\u5386\u53F2\u533A\u95F4\u3002\u8F68\u8FF9\u4FDD\u7559\u60C5\u51B5\u7531\u5BBF\u4E3B\u51B3\u5B9A\uFF1B\u7F3A\u5931\u65F6\u53EF\u8BFB\u80F6\u56CA\u6458\u5F55\u3002"
  ];
  for (const x of shown) {
    const hm = formatLocalTime(x.at || Date.now(), false).slice(5);
    const tokPart = x.shadowedTokens > 0 ? `\uFF0C\u7EA6 ${x.shadowedTokens.toLocaleString()} tok \u6362\u4E0B` : "";
    const capPart = x.capRel ? ` \uFF5C \u80F6\u56CA\u539F\u4EF6\uFF1A\`${x.capRel}\`` : "";
    lines.push(
      `- **seq ${x.start}\u2013${x.end}**\uFF08${x.nodes} \u6B65\uFF0C${hm}\uFF0C${formatSourceLabel(x.source)}${tokPart}\uFF09\u2192 \`ledger_recall({mode:"index", fromSeq:${x.start}, toSeq:${x.end}})\`${capPart}`
    );
  }
  if (folded > 0) {
    lines.push(
      `> \u2605 \u4E0A\u9762\u4EC5\u5C55\u5F00\u6700\u8FD1 **${idxMax}** \u6BB5\uFF1B\u66F4\u65E9\u7684 **${folded}** \u6BB5\u672A\u5C55\u5F00\u4F46**\u4ECE\u672A\u5220\u9664**\uFF08\u5B8C\u6574\u8BB0\u5F55\u4FDD\u5B58\u5728 \`${shadowedStorePath()}\`\uFF09\uFF0C\u53EF\u76F4\u63A5\u8C03 \`ledger_recall\` \u6309\u66F4\u5C0F seq \u67E5\u56DE\u3002`
    );
  }
  const officialPath = transcriptPath || resolveTranscriptPath(conversationId);
  if (officialPath && fs14.existsSync(officialPath)) {
    lines.push(`> \u2605 **\u5B98\u65B9\u4F1A\u8BDD\u539F\u4EF6**\uFF08\u6700\u540E\u56DE\u6EAF\u5E95\u724C\uFF09\uFF1A\`${officialPath}\``);
  }
  return lines.join("\n");
}
function runHighFidelityCompaction({
  projectRoot,
  conversationId,
  source = "manual",
  transcriptPath = null,
  note = "",
  force = false,
  previousTokens = 0,
  tokensBefore = 0,
  platform = null
} = {}) {
  const cid = conversationId || "default";
  if (projectRoot) projectRoot = resolveRealSafe(projectRoot);
  const manifest = projectRoot ? readManifest(projectRoot) : null;
  const settings = resolveEffectiveSettings(manifest, null, platform);
  const now = /* @__PURE__ */ new Date();
  const nowMs = now.getTime();
  const isPostOfficial = source === "auto:official-captured" || source === "auto:token-drop" || source === "manual:slash-compact" || source.endsWith(":post-compact");
  const preOnly = /^auto:\d+%$/.test(source) || source.endsWith(":pre-compact");
  const gate = evaluateCompactionGate(cid, settings, {
    nowMs,
    force: force || isPostOfficial || preOnly
  });
  if (!gate.allowed) {
    return {
      ok: false,
      blockedByGate: true,
      gate,
      error: gate.reason,
      missing: gate.missing
    };
  }
  const resolvedTranscript = resolveTranscriptPath(cid, transcriptPath);
  const pressure = estimateTranscriptPressure(resolvedTranscript, settings.estimatedContextChars, {
    compactionLimitTokens: settings.compactionLimitTokens || null
  });
  if (note && String(note).trim()) {
    recordCapsuleMatter(cid, {
      userQuote: `[\u538B\u7F29\u5907\u6CE8/${source}] ${String(note).trim()}`,
      transcriptPath: resolvedTranscript,
      seq: pressure.lastStepIdx || 0
    });
  }
  const cycle = loadCycleState(cid);
  const endSeq = isPostOfficial && pressure.lastCompactStepIndex > (cycle.lastShadowedEndSeq || 0) ? pressure.lastCompactStepIndex : pressure.lastStepIdx || 0;
  const startSeq = cycle.lastShadowedEndSeq > 0 ? cycle.lastShadowedEndSeq + 1 : 0;
  const nodes = Math.max(1, endSeq - startSeq + 1);
  const curTokens = pressure.mode === "tokens" ? pressure.activeContextTokens || 0 : 0;
  const shadowedTokens = isPostOfficial ? curTokens > 0 ? Math.max(0, (previousTokens || cycle.tokensBefore || 0) - curTokens) : 0 : curTokens;
  let capsuleArtifact = { ok: false, skipped: "no_project" };
  if (projectRoot && manifest && settings.highFidelityCompact !== false) {
    capsuleArtifact = persistCapsuleArtifact(projectRoot, cid, {
      source,
      platform,
      now,
      startSeq: Math.min(startSeq, endSeq),
      endSeq,
      transcriptPath: resolvedTranscript
    });
  }
  let shadowedRecord = null;
  if ((isPostOfficial || source === "manual") && pressure.available && endSeq > 0 && endSeq >= startSeq) {
    shadowedRecord = recordShadowedSegment({
      conversationId: cid,
      startSeq,
      endSeq,
      summarySeq: endSeq,
      nodes,
      shadowedTokens,
      source,
      capRel: capsuleArtifact.ok ? capsuleArtifact.capRelFromProj : null,
      at: nowMs
    });
  }
  const nextCycleCount = (cycle.cycleCount || 0) + (preOnly ? 0 : 1);
  let decayResult = { archivedCount: 0 };
  if ((isPostOfficial || source === "manual") && projectRoot && manifest) {
    decayResult = decayExpiredTriageKeep(projectRoot, cid, {
      currentCycleCount: nextCycleCount,
      nowMs
    });
  }
  const updatedCycle = saveCycleState(cid, {
    ...preOnly ? {
      lastPreSolidifyAt: nowMs,
      tokensBefore: tokensBefore || curTokens,
      preCapsule: capsuleArtifact.ok ? capsuleArtifact.capRelFromProj : null,
      preProject: projectRoot
    } : {
      lastCompactCycleAt: nowMs,
      lastShadowedEndSeq: Math.max(endSeq, cycle.lastShadowedEndSeq || 0),
      tokensBefore: 0,
      preCapsule: null,
      preProject: null,
      postCompactAnchorTokens: curTokens,
      cycleCount: nextCycleCount
    }
  });
  const keeps = getTriageKeep(cid);
  const shadowedMarkdown = renderShadowedIndex(cid, {
    transcriptPath: resolvedTranscript,
    maxShown: settings.shadowedIndexMax || 12
  });
  const capsulePreview = renderCapsuleText(cid, settings);
  const compactFocusBrief = [
    `\u8BF7\u4FDD\u7559\u5F53\u524D\u9879\u76EE\uFF08${projectRoot ? path16.basename(projectRoot) : "\u672A\u9501\u5B9A"}\uFF09\u7684\u6838\u5FC3\u72B6\u6001\u4E0E\u4EE5\u4E0B\u7EA6\u675F\uFF1A`,
    ...keeps.length > 0 ? keeps.slice(0, 8).map((k) => `- ${k}`) : ["- \u4FDD\u7559\u672A\u5B8C\u6210\u7684\u4EFB\u52A1\u5217\u8868\u3001\u5173\u952E\u6587\u4EF6\u8DEF\u5F84\u4E0E\u7528\u6237\u65E2\u5B9A\u7EA6\u675F"],
    capsuleArtifact.ok ? `- \u538B\u7F29\u524D\u9010\u5B57\u539F\u4EF6\u5DF2\u843D\u76D8\uFF1A${capsuleArtifact.capRelFromProj}` : ""
  ].filter(Boolean).join("\n");
  return {
    ok: true,
    source,
    gate,
    cycle: updatedCycle,
    keepDecay: decayResult,
    pressure,
    capsuleArtifact,
    preCapsule: isPostOfficial && cycle.preProject === projectRoot ? cycle.preCapsule : null,
    shadowedRecord,
    shadowedMarkdown,
    capsulePreview,
    compactFocusBrief,
    nextAction: [
      preOnly ? "\u538B\u524D\u4FDD\u62A4\uFF0C\u4E0D\u63A8\u8FDB\u538B\u7F29\u5468\u671F\u3002" : isPostOfficial ? "\u5DF2\u51C6\u5907\u538B\u540E\u6062\u590D\u3002" : "\u5DF2\u5B8C\u6210\u624B\u52A8\u56FA\u5316\uFF0C\u53EF\u9644\u5E26 compactFocusBrief \u6267\u884C\u5BBF\u4E3B\u538B\u7F29\u3002",
      capsuleArtifact.ok ? "\u80F6\u56CA\u5DF2\u843D\u76D8\u3002" : "\u672A\u751F\u6210\u80F6\u56CA\u3002",
      shadowedRecord ? "\u5DF2\u767B\u8BB0\u5386\u53F2\u533A\u95F4\u3002" : "\u672A\u65B0\u589E\u5386\u53F2\u533A\u95F4\u3002"
    ].join("")
  };
}

// packages/core/src/injection.js
import path21 from "node:path";

// packages/core/src/capabilities.js
import fs15 from "node:fs";
import path17 from "node:path";
function renderUnenabledCapabilitiesAndUpgrade(projectRoot, manifest) {
  if (!manifest) return "";
  if (manifest.protocolDeclined === true || manifest.upgradeDeclined === true) {
    return "";
  }
  const paths = resolveProjectPaths(projectRoot, manifest);
  const protoVer = protocolVersionOf(manifest, paths.manifestFile);
  const tips = [];
  if (!paths.isV3) {
    tips.push(
      `\u5F53\u524D\u9879\u76EE\u4E3A V${protoVer} \u6241\u5E73\u5E03\u5C40\uFF1B\u5982\u9700\u6E90\u7801\u4E0E\u8BB0\u5FC6\u5B8C\u5168\u9694\u79BB\uFF0C\u53EF\u5411\u4F7F\u7528\u8005\u786E\u8BA4\u540E\u5E72\u8DD1 \`ledger_migrate({op:"v3", dryRun:true})\`\u3002`
    );
  } else if (protoVer < PROTOCOL_V4) {
    tips.push(
      '\u5F53\u524D\u9879\u76EE\u4F7F\u7528\u65E7\u7248 V3 \u534F\u8BAE\uFF08`.dsh-ledger.json` + `dsh-fp-*`\uFF09\uFF1B\u5982\u9700\u5347\u7EA7\u4E3A\u8DE8\u5E73\u53F0\u4E2D\u7ACB\u7684 **V4 \u534F\u8BAE**\uFF08`.ledger-memory.json` + `ledger-fp-*`\uFF0C\u8BB0\u5FC6\u76EE\u5F55\u96F6\u642C\u5BB6\uFF09\uFF0C\u53EF\u5411\u4F7F\u7528\u8005\u786E\u8BA4\u540E\u5E72\u8DD1 `ledger_migrate({op:"v4", dryRun:true})`\u3002'
    );
  }
  if (paths.isV3 && protoVer < PROTOCOL_V5) {
    tips.push(`V${protoVer} \u53EF\u7EE7\u7EED\u539F\u5730\u4F7F\u7528\uFF0C\u4E0D\u81EA\u52A8\u8FC1\u79FB\u3002\u4EC5\u7ECF\u4F7F\u7528\u8005\u786E\u8BA4\u5347\u7EA7\u540E\uFF0C\u518D\u7528 \`ledger_migrate({op:"v5"})\` \u5206\u6279\u8865\u9F50 11 \u6001\u62AC\u5934\uFF08\u65E0\u5F85\u8865\u5361\u65F6\u76F4\u63A5\u5347\u7EA7\uFF09\u3002`);
  }
  const unenabled = [];
  if (!paths.goalsDir || !fs15.existsSync(paths.goalsDir)) {
    unenabled.push("\u76EE\u6807\u6811\uFF08`goals/`\uFF0C\u53EF\u8C03 `ledger_goals` \u542F\u7528\uFF09");
  }
  if (!paths.lessonsDir || !fs15.existsSync(paths.lessonsDir)) {
    unenabled.push("\u7ECF\u9A8C\u6559\u8BAD\u5E93\uFF08`lessons/`\uFF0C\u53EF\u8C03 `ledger_lessons` \u542F\u7528\uFF09");
  }
  const extReg = path17.join(paths.extensionsDir, "registry.json");
  if (!fs15.existsSync(extReg)) {
    unenabled.push("\u81EA\u5B9A\u4E49\u6269\u5C55\u8BB0\u5FC6\uFF08`extensions/`\uFF0C\u53EF\u8C03 `ledger_extension` \u6302\u8F7D 6 \u79CD\u6A21\u5F0F\uFF09");
  }
  if (unenabled.length > 0) {
    tips.push(`\u5F53\u524D\u9879\u76EE\u5C1A\u672A\u542F\u7528\u7684\u53EF\u9009\u80FD\u529B\uFF1A${unenabled.join(" \xB7 ")}\u3002`);
  }
  if (tips.length === 0) return "";
  return [
    "### \u53EF\u9009\u80FD\u529B\u4E0E\u534F\u8BAE\u63D0\u793A\uFF08\u9996\u8F6E\u6E29\u548C\u63D0\u9192\uFF09",
    ...tips.map((t) => `- ${t}`),
    `- \u5982\u65E0\u9700\u6B64\u7C7B\u63D0\u793A\uFF0C\u53EF\u5728 \`${paths.manifestFile}\` \u5199\u5165 \`"protocolDeclined": true\` \u6C38\u4E45\u9759\u9ED8\u3002`
  ].join("\n");
}

// packages/core/src/v5-bridge.js
import path19 from "node:path";

// packages/core/src/v5-state.js
import fs16 from "node:fs";
import path18 from "node:path";
import { execFileSync } from "node:child_process";
var V5_STATE_MD_REL = "STATE.md";
var V5_STATE_JSON_REL = "_v5-state-sessions.json";
var V5_MAX_HOT_SESSIONS = 3;
function v5GitSnapshot(projectRoot) {
  if (typeof projectRoot !== "string" || projectRoot === "") return { branch: "", dirtyFiles: [] };
  const opts = { cwd: projectRoot, encoding: "utf8", timeout: 1500, stdio: ["ignore", "pipe", "ignore"] };
  let branch = "";
  let dirtyFiles = [];
  try {
    branch = execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], opts).trim();
  } catch {
    branch = "";
  }
  try {
    const raw = execFileSync("git", ["status", "--porcelain"], opts).trim();
    if (raw !== "") {
      dirtyFiles = raw.split(/\r?\n/).slice(0, 8).map((l) => l.trim());
    }
  } catch {
    dirtyFiles = [];
  }
  return { branch, dirtyFiles };
}
function v5ActiveWorkCards(memBase, info) {
  const out = [];
  const dirs = [
    { kind: "decision", dirRel: info?.decisionsDir },
    { kind: "goal", dirRel: info?.goalsDir },
    { kind: "lesson", dirRel: info?.lessonsDir }
  ];
  for (const d of dirs) {
    if (typeof d.dirRel !== "string" || d.dirRel === "") continue;
    const dirAbs = path18.resolve(memBase, d.dirRel);
    if (!isUnderReal2(memBase, dirAbs).ok || !fs16.existsSync(dirAbs)) continue;
    let names = [];
    try {
      names = fs16.readdirSync(dirAbs).filter((f) => f.endsWith(".md") && !/^(?:INDEX|README|SECURITY)\.md$/i.test(f)).sort().reverse().slice(0, 200);
    } catch {
      continue;
    }
    for (const fileName of names) {
      const abs = path18.join(dirAbs, fileName);
      if (!isUnderReal2(memBase, abs).ok) continue;
      const txt = readLocalCard(abs, info, d.kind + "s");
      if (txt === void 0) continue;
      const h = parseV5Header(txt);
      if (h.status !== "in_progress" && h.status !== "blocked") continue;
      out.push({
        key: fileName.replace(/\.md$/i, ""),
        status: h.status,
        statusLabel: h.statusLabel,
        title: h.title || fileName.replace(/\.md$/i, ""),
        progress: h.progress || h.summary || ""
      });
      if (out.length >= 8) return out;
    }
  }
  return out;
}
function v5LatestL1Line(memBase, info) {
  const logRel = info?.logRel || "_ledger-log";
  const logAbs = path18.resolve(memBase, logRel);
  if (!isUnderReal2(memBase, logAbs).ok || !fs16.existsSync(logAbs)) return "";
  try {
    const months = fs16.readdirSync(logAbs).filter((d) => /^\d{4}-\d{2}$/.test(d)).sort().reverse();
    for (const m of months) {
      const mAbs = path18.join(logAbs, m);
      if (!isUnderReal2(memBase, mAbs).ok) continue;
      const weeks = fs16.readdirSync(mAbs).filter((d) => /^week\d+$/i.test(d)).sort((a, b) => Number(b.slice(4)) - Number(a.slice(4)));
      for (const w of weeks) {
        const fAbs = path18.join(mAbs, w, "L1-turns.md");
        if (!fs16.existsSync(fAbs) || !isUnderReal2(memBase, fAbs).ok) continue;
        const txt = readTextSafe2(fAbs) ?? "";
        const lines = txt.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.startsWith("- "));
        if (lines.length > 0) return lines[lines.length - 1].slice(0, 200);
      }
    }
  } catch {
  }
  return "";
}
function readV5HotSessions(memBase, strict = false) {
  const abs = path18.join(memBase, V5_STATE_JSON_REL);
  const invalid = strict ? void 0 : [];
  if (!isUnderReal2(memBase, abs).ok) return invalid;
  try {
    const j = JSON.parse(fs16.readFileSync(abs, "utf8"));
    if (!Array.isArray(j?.sessions)) return invalid;
    const rows = j.sessions.filter((s) => typeof s?.sessionId === "string" && s.sessionId);
    if (strict && rows.length !== j.sessions.length) return invalid;
    return rows.slice(0, V5_MAX_HOT_SESSIONS);
  } catch (err) {
    return err.code === "ENOENT" ? [] : invalid;
  }
}
function sessionLabel(id, sessions) {
  let n = id.startsWith("session-") ? 16 : 8;
  while (n < id.length && sessions.some((s) => s.sessionId !== id && s.sessionId.startsWith(id.slice(0, n)))) n++;
  return id.slice(0, n);
}
function refreshV5StateFile(projectRoot, memBase, info, opts = {}) {
  if (typeof memBase !== "string" || memBase === "") return { ok: false };
  const gitSnap = v5GitSnapshot(projectRoot);
  const activeCards = v5ActiveWorkCards(memBase, info);
  const latestL1 = v5LatestL1Line(memBase, info);
  const meter = readV5WorkMeter(memBase);
  const sessions = Array.isArray(opts.sessions) ? opts.sessions : readV5HotSessions(memBase);
  const now = formatLocalTime(/* @__PURE__ */ new Date());
  const pv = Number.isFinite(info?.manifest?.protocolVersion) ? Math.floor(info.manifest.protocolVersion) : 1;
  const legacyBacklogCount = scanV5LegacyBacklog(memBase, info).length;
  const coolingEval = typeof info?.activeText === "string" && info.activeText !== "" ? evaluateV5CoolingCandidates(info.activeText, meter) : { candidates: [] };
  const lines = [
    `# \u5F53\u524D\u72B6\u6001\uFF08STATE \xB7 \u81EA\u52A8\u5237\u65B0\u4E8E ${now}\uFF09`,
    "",
    "## \u4E00\u3001\u9879\u76EE\u6B64\u523B\u5168\u8C8C\uFF08\u63D2\u4EF6 0 AI \u81EA\u52A8\u805A\u5408\uFF09",
    `- **\u534F\u8BAE\u4E0E\u523B\u5EA6**\uFF1AV${pv}${legacyBacklogCount > 0 ? `\uFF08\u5F85\u8865 V5 \u62AC\u5934 ${legacyBacklogCount} \u5F20\uFF0C\u53EF\u7528 \`ledger_migrate({op:"v5"})\`\uFF09` : "\uFF08V5 \u62AC\u5934\u5DF2\u9F50\uFF09"} \xB7 **\u5206\u652F**\uFF1A${gitSnap.branch || "\uFF08\u975E Git \u6216\u672A\u68C0\u51FA\uFF09"} \xB7 **\u7D2F\u8BA1\u51C0\u4EA7\u51FA**\uFF1A${meter.ok === false ? meter.reason : meter.cumOutputTokens.toLocaleString("en-US") + " outputTokens"}`
  ];
  if (coolingEval.candidates.length > 0) {
    lines.push(
      `- **\u51B7\u5374\u5019\u9009\uFF08\u53EF\u7528 \`ledger_archive({blocks:[...]})\` \u4F4E\u95E8\u69DB\u4E0B\u6C89\uFF09**\uFF1A${coolingEval.candidates.slice(0, 4).map((c) => `${c.id}\u300C${c.key}\u300D\u2192${c.suggestedLabel}`).join(" \xB7 ")}`
    );
  }
  if (gitSnap.dirtyFiles.length > 0) {
    lines.push(`- **\u5DE5\u4F5C\u533A\u8FD1\u671F\u53D8\u52A8**\uFF1A${gitSnap.dirtyFiles.join(" \xB7 ")}`);
  }
  if (latestL1 !== "") {
    lines.push(`- **\u6700\u8FD1 L1 \u7126\u70B9**\uFF1A${latestL1.replace(/^-\s*/, "")}`);
  }
  if (activeCards.length > 0) {
    lines.push("- **\u63A8\u8FDB\u4E2D / \u53D7\u963B\u5361\u7247**\uFF1A");
    for (const c of activeCards) {
      lines.push(`  - \`${c.key}\` [${c.statusLabel}] ${c.title}${c.progress ? ` \u2014\u2014 ${c.progress.slice(0, 80)}` : ""}`);
    }
  } else {
    lines.push("- **\u63A8\u8FDB\u4E2D / \u53D7\u963B\u5361\u7247**\uFF1A\uFF08\u6682\u65E0\u663E\u5F0F\u6807\u8BB0 `in_progress` / `blocked` \u7684 V5 \u5361\u7247\uFF09");
  }
  const overview = lines.join("\n");
  lines.push("");
  lines.push("## \u4E8C\u3001\u6700\u8FD1\u4F1A\u8BDD\u70ED\u73B0\u573A\uFF08\u6309\u4F1A\u8BDD\u9694\u79BB \xB7 \u4FDD\u7559\u6700\u8FD1 3 \u573A\uFF09");
  if (sessions.length === 0) {
    lines.push("- \uFF08\u5C1A\u65E0\u4F1A\u8BDD\u70ED\u73B0\u573A\u8BB0\u5F55\uFF1B\u53EF\u5728 `ledger_write` / `ledger_log_write` \u4F20 `hotState` \u987A\u5E26\u5237\u65B0\uFF09");
  } else {
    for (const s of sessions) {
      const shortId = sessionLabel(s.sessionId, sessions);
      lines.push(`### \u4F1A\u8BDD \`${shortId}\`\uFF08${s.updatedAt || ""}\uFF09`);
      if (s.cursor) lines.push(`- **\u5F53\u524D\u6E38\u6807**\uFF1A${s.cursor}`);
      if (s.nextAction) lines.push(`- **\u7D27\u63A5\u7740\u505A**\uFF1A${s.nextAction}`);
      if (Array.isArray(s.deadEnds) && s.deadEnds.length > 0) {
        lines.push(`- **\u521A\u6392\u9664\u7684\u6B7B\u8DEF\uFF08\u522B\u91CD\u8E29\uFF09**\uFF1A${s.deadEnds.join("\uFF1B")}`);
      }
      if (Array.isArray(s.tempRules) && s.tempRules.length > 0) {
        lines.push(`- **\u672C\u8F6E\u4E34\u65F6\u7EA6\u675F**\uFF1A${s.tempRules.join("\uFF1B")}`);
      }
    }
  }
  const md = `${lines.join("\n")}
`;
  ensureDir(memBase);
  const abs = path18.join(memBase, V5_STATE_MD_REL);
  const wr = writeFileAtomic2(abs, md);
  return { ok: wr.ok === true, relPath: V5_STATE_MD_REL, text: md, overview, sessions };
}
function renderV5StateInjectionBlock(projectRoot, memBase, info, currentSid) {
  const res = refreshV5StateFile(projectRoot, memBase, info);
  if (res.ok !== true || typeof res.text !== "string") return "";
  const clip2 = (s, n) => s.length > n ? `${s.slice(0, n - 1)}\u2026` : s;
  const sessions = [...res.sessions].sort((a, b) => Number(b.sessionId === currentSid) - Number(a.sessionId === currentSid));
  const hot = sessions.map((s) => {
    const own = s.sessionId === currentSid;
    const fields = [`- ${own ? "\u5F53\u524D\u4F1A\u8BDD" : "\u4EA4\u63A5\u53C2\u8003"} \`${sessionLabel(s.sessionId, sessions)}\``];
    if (s.cursor) fields.push(`\u6E38\u6807\uFF1A${s.cursor}`);
    if (s.nextAction) fields.push(`\u4E0B\u4E00\u6B65\uFF1A${s.nextAction}`);
    if (s.deadEnds?.length && Array.isArray(s.deadEnds)) fields.push(`\u6B7B\u8DEF\uFF1A${s.deadEnds.join("\uFF1B")}`);
    if (own && Array.isArray(s.tempRules) && s.tempRules.length) fields.push(`\u672C\u8F6E\u4E34\u65F6\u7EA6\u675F\uFF1A${s.tempRules.join("\uFF1B")}`);
    return clip2(fields.join(" \xB7 ").replace(/[\r\n]+/g, " "), own ? 340 : 160);
  });
  const title = "\n\n### \u6B64\u523B\u72B6\u6001\u951A\u70B9\n";
  const tail = hot.length ? `
## \u4E8C\u3001\u6700\u8FD1\u4F1A\u8BDD\u70ED\u73B0\u573A
${hot.join("\n")}` : "";
  return title + clip2(res.overview, 1200 - title.length - tail.length) + tail;
}

// packages/core/src/v5-bridge.js
function v5Context(projectRoot) {
  if (!projectRoot) return null;
  const manifest = readManifest(projectRoot);
  if (!manifest?.memoryRoot) return null;
  const paths = resolveProjectPaths(projectRoot, manifest);
  const memBase = paths.memoryRoot;
  if (resolveRealSafe(memBase) === paths.projectRoot || !isUnderReal(paths.projectRoot, memBase)) return null;
  for (const name of ["STATE.md", "_v5-state-sessions.json", "_v5-work-meter.json", "_v5-upgrade-progress.json"]) {
    const check2 = refuseMemoryRoleCollision(memBase, manifest, "v5-sidecar", path19.join(memBase, name), { writing: true });
    if (!check2.ok) return null;
  }
  const active = readCoreDocument(projectRoot);
  return { memBase, info: {
    manifest,
    projectRoot: paths.projectRoot,
    activeText: active.content,
    activeRel: manifest.active,
    activeEtag: active.etag,
    relocated: active.relocated,
    logRel: manifest.logDir,
    decisionsDir: manifest.decisionsDir,
    goalsDir: manifest.goalsDir,
    lessonsDir: manifest.lessonsDir
  } };
}

// packages/core/src/v5-recall.js
import fs17 from "node:fs";
import path20 from "node:path";

// packages/core/src/v5-tokens.js
function tokenize(text) {
  const out = [];
  const s = String(text ?? "").toLowerCase();
  for (const m of s.matchAll(/[a-z0-9_][a-z0-9_.$-]{1,}/g)) {
    if (m[0].length >= 2) out.push(m[0]);
  }
  for (const seg of s.matchAll(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g)) {
    const cs = [...seg[0]];
    if (cs.length === 1) out.push(cs[0]);
    for (let i = 0; i + 1 < cs.length; i += 1) out.push(cs[i] + cs[i + 1]);
  }
  return out;
}
function anchorsOf(text) {
  const s = String(text ?? "");
  const set = /* @__PURE__ */ new Set();
  for (const m of s.matchAll(/\bD\d{1,3}\b/g)) set.add(m[0].toLowerCase());
  for (const m of s.matchAll(/[A-Za-z_][A-Za-z0-9_.$-]{2,}/g)) set.add(m[0].toLowerCase());
  for (const m of s.matchAll(/\d+(?:\.\d+)?\s*(?:%|k|K|token|tok)(?![a-z])/g)) {
    set.add(m[0].replace(/\s+/g, "").toLowerCase());
    const n = m[0].match(/^(\d+(?:\.\d+)?)/);
    if (n) set.add(`${n[1]}%`);
  }
  return [...set].filter((x) => x.length >= 2 && x.length <= 64);
}

// packages/core/src/v5-recall.js
var V5_RECALL_MAX_DECISIONS = 3;
var V5_RECALL_MAX_LESSONS = 2;
var V5_MAX_CARDS_PER_AREA = 600;
var _v5ZhSegmenter;
function v5SegmentWords(text) {
  const out = new Set(tokenize(text));
  try {
    if (_v5ZhSegmenter === void 0 && typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
      _v5ZhSegmenter = new Intl.Segmenter("zh-CN", { granularity: "word" });
    }
    if (_v5ZhSegmenter) {
      for (const seg of _v5ZhSegmenter.segment(String(text ?? ""))) {
        if (!seg.isWordLike) continue;
        const w = seg.segment.trim().toLowerCase();
        if (w.length >= 2) out.add(w);
      }
    }
  } catch {
  }
  return out;
}
function scanV5CardsForRecall(memBase, info) {
  const cards = [];
  if (typeof memBase !== "string" || memBase === "") return cards;
  const areas = [
    { kind: "decisions", dirRel: info?.decisionsDir },
    { kind: "lessons", dirRel: info?.lessonsDir },
    { kind: "goals", dirRel: info?.goalsDir }
  ];
  for (const a of areas) {
    if (typeof a.dirRel !== "string" || a.dirRel === "") continue;
    const dirAbs = path20.resolve(memBase, a.dirRel);
    if (!isUnderReal2(memBase, dirAbs).ok || !fs17.existsSync(dirAbs)) continue;
    let names = [];
    try {
      names = fs17.readdirSync(dirAbs).filter((f) => f.endsWith(".md") && !/^(?:INDEX|README|SECURITY)\.md$/i.test(f)).sort().slice(-V5_MAX_CARDS_PER_AREA);
    } catch {
      continue;
    }
    for (const fileName of names) {
      const abs = path20.join(dirAbs, fileName);
      if (!isUnderReal2(memBase, abs).ok) continue;
      const raw = readLocalCard(abs, info, a.kind);
      if (raw === void 0) continue;
      const key = fileName.replace(/\.md$/i, "");
      const header = parseV5Header(raw);
      cards.push({
        kind: a.kind,
        key,
        relPath: toGitRel(memBase, abs),
        header,
        headSnippet: raw.slice(0, 2400)
      });
    }
  }
  return cards;
}
function v5ResolveRedirect(card, byKey) {
  let cur = card;
  const seen = /* @__PURE__ */ new Set([cur.key]);
  for (let hop = 0; hop < 5; hop++) {
    if (cur.header.status !== "superseded" || !cur.header.replacedBy) break;
    const nextKey = cur.header.replacedBy;
    if (seen.has(nextKey)) break;
    const target = byKey.get(nextKey);
    if (!target) break;
    seen.add(nextKey);
    cur = target;
  }
  return cur;
}
function renderV5MemoryMap2(memBase, info, opts = {}) {
  const cards = scanV5CardsForRecall(memBase, info);
  if (cards.length === 0) return "";
  const activeRegular = [];
  const warnings = [];
  const retiredCounts = { done: 0, superseded: 0, deferred: 0, deprecated: 0 };
  const scopeStats = /* @__PURE__ */ new Map();
  for (const c of cards) {
    const st = c.header.status;
    const spec = v5StatusSpecOf(st);
    if (st === "done" || st === "superseded" || st === "deferred" || st === "deprecated") {
      retiredCounts[st]++;
    }
    if (spec.inWarningPool) {
      warnings.push(c);
    } else if (spec.inRegularMap) {
      activeRegular.push(c);
    }
    if (st !== "superseded" && st !== "deprecated") {
      const scopes = c.header.scope.length > 0 ? c.header.scope : [c.kind === "lessons" ? "\u7ECF\u9A8C\u4E0E\u6559\u8BAD" : c.kind === "goals" ? "\u76EE\u6807\u6811" : "\u672A\u5F52\u7C7B\u4E13\u9898"];
      for (const sc of scopes) {
        const prev = scopeStats.get(sc) ?? { active: 0, done: 0, warning: 0 };
        if (spec.inWarningPool) prev.warning++;
        else if (st === "done" || st === "deferred") prev.done++;
        else prev.active++;
        scopeStats.set(sc, prev);
      }
    }
  }
  activeRegular.sort((a, b) => {
    const wa = v5StatusSpecOf(a.header.status).weightMultiplier;
    const wb = v5StatusSpecOf(b.header.status).weightMultiplier;
    if (wb !== wa) return wb - wa;
    const da = a.header.updated || a.header.created || "";
    const db = b.header.updated || b.header.created || "";
    if (db !== da) return db.localeCompare(da);
    return b.key.localeCompare(a.key);
  });
  const topK = Number.isFinite(opts.limit) && opts.limit > 0 ? opts.limit : 6;
  const lines = [
    "### \u8BB0\u5FC6\u5730\u56FE 2.0\uFF0811 \u6001\u786C\u8FC7\u6EE4 \xB7 \u53BB\u6C34\u5206\u5E72\u8D27\u7248\uFF09",
    `> \u5171\u626B ${cards.length} \u5F20\u5361\uFF1A\u73B0\u884C\u6D3B\u8DC3 ${activeRegular.length} \xB7 \u8D1F\u5411\u9632\u91CD\u8E29 ${warnings.length} \xB7 \u5386\u53F2\u7EC8\u7ED3\uFF08\u5B8C\u6210 ${retiredCounts.done} / \u5DF2\u66FF\u4EE3 ${retiredCounts.superseded} / \u6401\u7F6E ${retiredCounts.deferred} / \u5E9F\u5F03 ${retiredCounts.deprecated}\uFF0C\u5DF2\u81EA\u52A8\u9000\u51FA\u5E38\u89C4\u699C\uFF09`
  ];
  const topScopes = [...scopeStats.entries()].sort((a, b) => b[1].active + b[1].warning - (a[1].active + a[1].warning)).slice(0, 10);
  if (topScopes.length > 0) {
    lines.push(
      `- **\u4E13\u9898\u5206\u5E03**\uFF1A${topScopes.map(([k, v]) => `${k}(\u6D3B${v.active}${v.warning ? `/\u8B66${v.warning}` : ""}${v.done ? `/\u5B8C${v.done}` : ""})`).join(" \xB7 ")}`
    );
  }
  const featured = activeRegular.slice(0, topK);
  for (const c of featured) {
    lines.push(renderV5MicroCapsule(c.key, c.header, { maxLen: 68 }));
  }
  return `

${lines.join("\n")}`;
}
function runV5DynamicRecall(memBase, info, signal = {}) {
  const userText = String(signal.userText ?? "").trim();
  const recentFiles = Array.isArray(signal.recentFiles) ? signal.recentFiles.filter(Boolean) : [];
  const recentErrors = Array.isArray(signal.recentErrors) ? signal.recentErrors.filter(Boolean) : [];
  const taskHint = String(signal.taskHint ?? "").trim();
  if (userText === "" && recentFiles.length === 0 && recentErrors.length === 0 && taskHint === "") {
    return void 0;
  }
  const cards = scanV5CardsForRecall(memBase, info);
  if (cards.length === 0) return void 0;
  const byKey = new Map(cards.map((c) => [c.key, c]));
  const combinedQuery = [userText, taskHint, ...recentErrors.slice(0, 2)].filter(Boolean).join("\n");
  const queryLower = combinedQuery.toLowerCase();
  const queryPaths = queryLower.replace(/\\/g, "/");
  const explicitKeys = new Set(queryLower.match(/\b[delg]\d+\b/g) ?? []);
  const queryWords = v5SegmentWords(combinedQuery);
  const queryAnchors = new Set(anchorsOf(combinedQuery));
  const normRecentFiles = recentFiles.map((f) => String(f).replace(/\\/g, "/").toLowerCase());
  const alreadyPushed = signal.alreadyPushed instanceof Set ? signal.alreadyPushed : /* @__PURE__ */ new Set();
  const triggerDocFreq = /* @__PURE__ */ new Map();
  for (const c of cards) {
    for (const tr of c.header.triggers) {
      const k = tr.toLowerCase();
      triggerDocFreq.set(k, (triggerDocFreq.get(k) ?? 0) + 1);
    }
  }
  const maxTriggerDf = Math.max(3, Math.ceil(cards.length * 0.2));
  const scoredDecisions = [];
  const scoredLessons = [];
  for (const rawCard of cards) {
    const st = rawCard.header.status;
    if (st === "deprecated") continue;
    const targetCard = st === "superseded" ? v5ResolveRedirect(rawCard, byKey) : rawCard;
    if (targetCard.header.status === "deprecated" || targetCard.header.status === "superseded") continue;
    if (alreadyPushed.has(targetCard.key)) continue;
    let score = 0;
    const reasons = [];
    for (const cf of rawCard.header.files) {
      const cfl = cf.replace(/\\/g, "/").toLowerCase();
      const base = path20.basename(cfl);
      if (normRecentFiles.some(
        (rf) => rf === cfl || rf.endsWith(`/${cfl}`)
      )) {
        score += 12;
        reasons.push(`\u6587\u4EF6 ${path20.basename(cf)}`);
        break;
      }
      if (base.length >= 5 && (queryPaths.includes(cfl) || queryAnchors.has(base) && !queryPaths.includes(`/${base}`))) {
        score += 7;
        reasons.push(`\u63D0\u53CA ${path20.basename(cf)}`);
        break;
      }
    }
    for (const tr of rawCard.header.triggers) {
      const tl = tr.toLowerCase();
      if (tl.length < 2) continue;
      if (queryLower.includes(tl)) {
        const df = triggerDocFreq.get(tl) ?? 1;
        const w = df > maxTriggerDf ? 2 : 9;
        score += w;
        reasons.push(`\u62CC\u96F7\u300C${tr}\u300D`);
        if (reasons.length >= 2) break;
      }
    }
    if (explicitKeys.has(rawCard.key.toLowerCase())) {
      score += 16;
      reasons.unshift(`\u5361\u53F7 ${rawCard.key}`);
    }
    const body = rawCard.headSnippet.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "").replace(/^>\s*\*\*(?:V5抬头|范围与触发|替代关系)\*\*.*$/gm, "");
    const cardAnchors = anchorsOf(`${rawCard.header.title} ${rawCard.header.summary} ${body.slice(0, 800)}`);
    let anchorHits = 0;
    for (const a of cardAnchors) {
      if (queryAnchors.has(a)) {
        anchorHits++;
        if (reasons.length < 2) reasons.push(`\u951A\u70B9 ${a}`);
      }
    }
    if (anchorHits > 0) score += Math.min(14, anchorHits * 6);
    const cardText = `${rawCard.header.title} ${rawCard.header.scope.join(" ")} ${rawCard.header.summary} ${rawCard.header.rationale}`;
    const cardWords = v5SegmentWords(cardText);
    let wordOverlap = 0;
    for (const w of queryWords) {
      if (cardWords.has(w)) wordOverlap++;
    }
    if (wordOverlap >= 2) {
      score += Math.min(10, wordOverlap * 2.2);
      if (reasons.length === 0) reasons.push(`\u8BCD\u6CD5\u91CD\u53E0\xD7${wordOverlap}`);
    }
    const spec = v5StatusSpecOf(targetCard.header.status);
    if (spec.inWarningPool) {
      score *= 1.25;
    } else if (targetCard.header.status === "done" || targetCard.header.status === "deferred") {
      score *= 0.65;
    } else if (targetCard.header.legacy) {
      score *= 0.85;
    } else {
      score *= Math.max(0.85, spec.weightMultiplier);
    }
    const minScore = targetCard.kind === "lessons" ? 7.5 : 8.5;
    if (score < minScore) continue;
    const item = {
      card: targetCard,
      score,
      why: reasons.slice(0, 2).join(" + ") || "\u4E3B\u9898\u5339\u914D",
      redirectedFrom: targetCard.key !== rawCard.key ? rawCard.key : void 0
    };
    if (targetCard.kind === "lessons") scoredLessons.push(item);
    else scoredDecisions.push(item);
  }
  const dedupTop = (arr, limit) => {
    const best = /* @__PURE__ */ new Map();
    for (const it of arr) {
      const prev = best.get(it.card.key);
      if (!prev || it.score > prev.score) best.set(it.card.key, it);
    }
    return [...best.values()].sort((a, b) => b.score - a.score || a.card.key.localeCompare(b.card.key)).slice(0, limit);
  };
  const quota = (n, cap) => Number.isFinite(n) ? Math.max(0, Math.min(Math.floor(n), cap)) : cap;
  const maxDec = quota(signal.maxDecisions, V5_RECALL_MAX_DECISIONS);
  const maxLes = quota(signal.maxLessons, V5_RECALL_MAX_LESSONS);
  const topDecisions = dedupTop(scoredDecisions, maxDec);
  const topLessons = dedupTop(scoredLessons, maxLes);
  if (topDecisions.length === 0 && topLessons.length === 0) return void 0;
  const lines = ["\n\n> \u{1F3AF} **V5 \u52A8\u6001\u8BB0\u5FC6\u5524\u9192\uFF08\u96F6 AI \xB7 \u4EC5\u547D\u4E2D\u63A8\u9001\uFF0C\u514D\u91CD\u590D\u67E5\u76D8\uFF09**"];
  if (topDecisions.length > 0) {
    for (const it of topDecisions) {
      const redirNote = it.redirectedFrom ? `\u7531\u65E7\u5361 ${it.redirectedFrom} \u81EA\u52A8\u91CD\u5B9A\u5411 \xB7 ` : "";
      lines.push(renderV5MicroCapsule(it.card.key, it.card.header, { maxLen: 74, why: `${redirNote}${it.why}` }));
    }
  }
  if (topLessons.length > 0) {
    for (const it of topLessons) {
      const redirNote = it.redirectedFrom ? `\u7531\u65E7\u5361 ${it.redirectedFrom} \u91CD\u5B9A\u5411 \xB7 ` : "";
      lines.push(renderV5MicroCapsule(it.card.key, it.card.header, { maxLen: 74, why: `${redirNote}${it.why}` }));
    }
  }
  return {
    text: lines.join("\n"),
    pushedKeys: [...topDecisions.map((x) => x.card.key), ...topLessons.map((x) => x.card.key)],
    decisions: topDecisions.map((x) => ({ key: x.card.key, score: Number(x.score.toFixed(1)), why: x.why })),
    lessons: topLessons.map((x) => ({ key: x.card.key, score: Number(x.score.toFixed(1)), why: x.why }))
  };
}

// packages/core/src/injection.js
function sessionStatePath(conversationId) {
  const safeId = String(conversationId || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
  return path21.join(getPluginDataDir(), `session-state-${safeId}.json`);
}
function blockHistoryPath(projectRoot) {
  const safe = fnv1a(String(projectRoot || "default"));
  return path21.join(getPluginDataDir(), `block-history-${safe}.json`);
}
function loadSessionState(conversationId) {
  return readJsonSafe(sessionStatePath(conversationId), {
    conversationId,
    lastInjectedHash: null,
    lastRevision: null,
    lastBroadcastSeq: 0,
    firedPressureTiers: [],
    lastCompactDetected: false,
    lastCompactCount: 0,
    lastObservedTokens: 0,
    touchedFilesThisTurn: [],
    ledgerWrittenAt: 0,
    triageDoneAt: 0,
    fileModifiedAt: 0,
    pendingReceipts: [],
    turnOwed: false,
    lastUserTurnSig: null,
    queriedMemoryThisTurn: false,
    epilogueSentThisTurn: false
  });
}
function saveSessionState(conversationId, state) {
  writeJsonAtomic(sessionStatePath(conversationId), state);
}
function markMemoryQueried(conversationId) {
  if (!conversationId) return;
  const st = loadSessionState(conversationId);
  if (!st.queriedMemoryThisTurn) {
    st.queriedMemoryThisTurn = true;
    saveSessionState(conversationId, st);
  }
}
function markFileModified(conversationId, filePath) {
  if (!conversationId) return;
  const st = loadSessionState(conversationId);
  st.fileModifiedAt = Date.now();
  st.owedReminderAt = null;
  if (filePath && !st.touchedFilesThisTurn.includes(filePath)) {
    st.touchedFilesThisTurn.push(filePath);
    if (st.touchedFilesThisTurn.length > 50) st.touchedFilesThisTurn = st.touchedFilesThisTurn.slice(-50);
  }
  st.turnOwed = true;
  st.needsLedgerWrite = true;
  st.needsTriage = true;
  saveSessionState(conversationId, st);
  markCycleEvent(conversationId, "modify", st.fileModifiedAt);
}
function markLedgerProgress(conversationId, { kind = "write", receipt = null } = {}) {
  if (!conversationId) return;
  const st = loadSessionState(conversationId);
  const now = Date.now();
  if (kind === "write") {
    st.ledgerWrittenAt = now;
    st.needsLedgerWrite = false;
  }
  if (kind === "write" || kind === "log") {
    markCycleEvent(conversationId, "flush", now);
  }
  if (kind === "triage") {
    st.triageDoneAt = now;
    st.needsTriage = false;
    markCycleEvent(conversationId, "triage", now);
  }
  if (kind === "write" || kind === "triage") {
    st.turnOwed = Boolean((st.needsLedgerWrite ?? st.ledgerWrittenAt < st.fileModifiedAt) || st.needsTriage);
    st.owedReminderAt = null;
  }
  if (receipt) {
    st.pendingReceipts.push(`${formatLocalTime(now, true)} ${receipt}`);
    if (st.pendingReceipts.length > 10) st.pendingReceipts = st.pendingReceipts.slice(-10);
  }
  saveSessionState(conversationId, st);
}
function splitMarkdownBlocks(rawText) {
  const clean = stripFingerprints(rawText || "");
  const lines = clean.split(/\r?\n/).filter((l) => !isFingerprintLine2(l));
  const blocks = [];
  let current = { heading: "\u5934\u90E8\u603B\u7EB2", lines: [] };
  for (const line of lines) {
    const m = line.match(/^##\s+(.+)$/);
    if (m) {
      if (current.lines.length > 0) blocks.push({ ...current, text: current.lines.join("\n").trim() });
      current = { heading: m[1].trim(), lines: [line] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.length > 0) {
    blocks.push({ ...current, text: current.lines.join("\n").trim() });
  }
  return blocks;
}
function updateAndLoadBlockHistory(projectRoot, blocks, maxHistory = 30) {
  if (!projectRoot) return {};
  const p = blockHistoryPath(projectRoot);
  const hist = readJsonSafe(p, {});
  const now = Date.now();
  let changed = false;
  for (const b of blocks) {
    const hash = fnv1a(b.text);
    const prev = hist[b.heading];
    if (!prev || prev.hash !== hash) {
      hist[b.heading] = { hash, updatedAt: now, hits: (prev?.hits || 0) + 1 };
      changed = true;
    }
  }
  const keys = Object.keys(hist);
  const limit = Math.max(5, Number(maxHistory) || 30);
  if (keys.length > limit) {
    const sorted = keys.sort((a, b) => (hist[b]?.updatedAt || 0) - (hist[a]?.updatedAt || 0)).slice(0, limit);
    const trimmed = {};
    for (const k of sorted) trimmed[k] = hist[k];
    writeJsonAtomic(p, trimmed);
    return trimmed;
  }
  if (changed) writeJsonAtomic(p, hist);
  return hist;
}
function scoreLedgerBlock(block, idx, { anchorNames = [], blockHistory = {}, settings = {} } = {}) {
  const principleFloor = Number(settings.weightPrincipleScore ?? 85);
  const doneCap = Number(settings.weightDoneCap ?? 25);
  const heading = String(block.heading || "");
  const text = String(block.text || "");
  const reasons = [];
  let score = idx === 0 ? 75 : 45;
  if (idx === 0) reasons.push("\u5934\u90E8\u603B\u7EB2");
  const isPrinciple = /(?:总纲|原则|底线|红线|铁律|约束|规范|严禁|禁止)/.test(heading) || /(?:严禁|铁律|红线|根本原则)/.test(text.slice(0, 300));
  const isActiveWork = /(?:当前|进展|进度|下一步|待办|进行中|阻塞|风险|必做|TODO|FIXME)/i.test(heading) || /-\s*\[\s\]/.test(text);
  const isDoneOnly = /(?:已完成|已归档|已处理|已过期|历史归档|作废|废弃)/.test(heading) || /变更登记/.test(heading) || text.includes("- [x]") && !/-\s*\[\s\]/.test(text) && !isPrinciple && idx > 0;
  if (isActiveWork) {
    score += 25;
    reasons.push("\u6D3B\u8DC3\u8FDB\u5C55");
  }
  if (settings.fileAnchor !== false && anchorNames.length > 0) {
    const low = text.toLowerCase();
    if (anchorNames.some((n) => n && low.includes(n))) {
      score += 18;
      reasons.push("\u805A\u7126\u6587\u4EF6\u547D\u4E2D");
    }
  }
  const hRec = blockHistory[heading];
  if (hRec && Date.now() - (hRec.updatedAt || 0) < 6 * 3600 * 1e3) {
    score += 10;
    reasons.push("\u8FD1\u671F\u70ED\u6539");
  }
  if (isPrinciple) {
    score = Math.max(score, principleFloor);
    reasons.push(`\u539F\u5219\u4FDD\u5E95\u2265${principleFloor}`);
  }
  if (isDoneOnly && !isPrinciple) {
    score = Math.min(score, doneCap);
    reasons.push(`\u5B8C\u6210\u5C01\u9876\u2264${doneCap}`);
  }
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  return {
    ...block,
    idx,
    score: clamped,
    reasons
  };
}
function renderActiveForInjection(activeContent, settings, anchoredFiles = [], { projectRoot = null, foldDoneOnCompaction = false, maxCharsOverride = 0 } = {}) {
  const baseMax = maxCharsOverride > 0 ? maxCharsOverride : Number(settings?.maxReadChars) || 32e3;
  const maxReadChars = Math.max(800, baseMax);
  const clipMax = (txt) => txt.length > maxReadChars ? `${txt.slice(0, maxReadChars - 48)}

> \u2026\uFF08\u5DF2\u6309 maxReadChars=${maxReadChars} \u622A\u65AD\uFF0C\u5168\u6587\u8BF7\u8C03 \`ledger_read\`\uFF09` : txt;
  if (!settings.blockInjection && !foldDoneOnCompaction) {
    return { mode: "full", body: clipMax(activeContent), omittedHeadings: [], scoredBlocks: [] };
  }
  const blocks = splitMarkdownBlocks(activeContent);
  const mustScore = Number(settings.weightMustInject ?? 70);
  const doneCap = Number(settings.weightDoneCap ?? 25);
  const anchorNames = (anchoredFiles || []).map((f) => path21.basename(String(f || "")).toLowerCase()).filter(Boolean);
  const blockHistory = updateAndLoadBlockHistory(projectRoot, blocks, settings.blockHistoryMax || 30);
  const scored = blocks.map((b, idx) => scoreLedgerBlock(b, idx, { anchorNames, blockHistory, settings }));
  let mustBlocks;
  if (settings.blockInjection) {
    mustBlocks = scored.filter((b) => b.score >= mustScore);
  } else {
    mustBlocks = scored.filter((b) => !(b.idx > 0 && b.score <= doneCap));
  }
  if (mustBlocks.length === 0 && scored.length > 0) {
    const top = [...scored].sort((a, b) => b.score - a.score)[0];
    mustBlocks.push(top);
  }
  const mustIdx = new Set(mustBlocks.map((b) => b.idx));
  const kept = scored.filter((b) => mustIdx.has(b.idx));
  const omitted = scored.filter((b) => !mustIdx.has(b.idx));
  let toc = "";
  if (omitted.length > 0) {
    const label = settings.blockInjection ? `\u5171 ${omitted.length} \u5757\u4F4E\u4E8E\u5FC5\u6CE8\u9608\u503C ${mustScore} \u5206` : `\u5171 ${omitted.length} \u5757\u5DF2\u5B8C\u6210/\u5386\u53F2\u7AE0\u8282\u5DF2\u6298\u53E0`;
    const tocLines = [
      `### \u6298\u53E0\u533A\u5757\u76EE\u5F55\uFF08${label} \xB7 \u78C1\u76D8 LEDGER.md \u539F\u6587\u672A\u5220\uFF0C\u6309\u9700 \`ledger_read({target:"active"})\` \u6216\u67E5\u5F52\u6863\u6062\u590D\uFF09`,
      ...omitted.map(
        (b) => `- **${b.heading}**\uFF08${b.score} \u5206${b.reasons.length ? ` \xB7 ${b.reasons.join("/")}` : ""}\uFF09`
      )
    ];
    toc = `

${tocLines.join("\n")}`;
  }
  return {
    mode: "blocks",
    body: clipMax(kept.map((b) => b.text).join("\n\n") + toc),
    omittedHeadings: omitted.map((b) => b.heading),
    scoredBlocks: scored.map((b) => ({ heading: b.heading, score: b.score, included: mustIdx.has(b.idx), reasons: b.reasons }))
  };
}
function renderDualKeepSection(conversationId, nowMs = Date.now()) {
  const detailed = getTriageKeepDetailed(conversationId, { nowMs });
  if (detailed.all.length === 0) return "";
  const lines = ["### \u5206\u6D41\u4FDD\u7559\u6E05\u5355\uFF08keep \xB7 \u77ED\u671F\u7126\u70B9 2 \u5468\u671F/6h \u81EA\u52A8\u5F52\u5165 _stash \u53EF\u6062\u590D\uFF1B\u957F\u671F\u7EA6\u675F\u6C38\u4E45\u751F\u6548\uFF09"];
  if (detailed.shortItems.length > 0) {
    lines.push("- **\u77ED\u671F\u7126\u70B9**\uFF1A");
    for (const k of detailed.shortItems) {
      lines.push(`  - [${k.time}${k.age ? ` \xB7 ${k.age}` : ""}] ${k.text}`);
    }
  }
  if (detailed.longItems.length > 0) {
    lines.push("- **\u957F\u671F\u7EA6\u675F / \u5E95\u7EBF**\uFF1A");
    for (const k of detailed.longItems) {
      lines.push(`  - [\u957F\u671F \xB7 ${k.time}] ${k.text}`);
    }
  }
  return lines.join("\n");
}
function shouldUseTailFocus(settings, platform = null) {
  const mode = settings?.enableTailFocus ?? "auto";
  if (mode === true || mode === "on") return true;
  if (mode === false || mode === "off") return false;
  const p = String(platform || "").trim().toLowerCase();
  if (p === "dsh") return false;
  return true;
}
function optional(render, fallback = "") {
  try {
    return render();
  } catch {
    return fallback;
  }
}
function clip(text, budget) {
  if (!text || budget <= 0) return "";
  if (text.length <= budget) return text;
  return text.slice(0, budget - 1).replace(/[\uD800-\uDBFF]$/, "") + "\u2026";
}
function packSections(parts, budget) {
  const entries = parts.filter(([text]) => text);
  const available = Math.max(0, budget - Math.max(0, entries.length - 1) * 2);
  const weight = entries.reduce((sum, [, w]) => sum + w, 0);
  const sizes = entries.map(([text, w]) => Math.min(text.length, Math.floor(available * w / weight)));
  let left = available - sizes.reduce((sum, n) => sum + n, 0);
  return entries.map(([text], i) => {
    const extra = Math.min(left, text.length - sizes[i]);
    left -= extra;
    return clip(text, sizes[i] + extra);
  }).filter(Boolean).join("\n\n");
}
function renderMemoryViews(projectRoot, conversationId, status, settings, ctx) {
  const { memBase, info } = ctx || {};
  const map = ctx && settings.injectMemoryMap !== false ? optional(() => renderV5MemoryMap2(memBase, info, { limit: 6 }).trim()) : "";
  const goals = settings.injectGoalsSummary !== false && status.counts.goals > 0 ? optional(() => `### \u76EE\u6807\u6811\u6458\u8981
${renderGoalTree(projectRoot).markdown}`) : "";
  const directory = settings.injectMemoryMap !== false ? optional(() => renderMemoryMap(projectRoot, status, settings)) : "";
  return {
    state: renderState(projectRoot, conversationId, ctx),
    map: clip(map, 1400),
    goals: clip(goals, 1200),
    directory: clip(directory, 900)
  };
}
function renderState(projectRoot, sid, ctx) {
  if (!ctx) return "";
  return optional(() => withFileLock(`v5-${shaHex(projectRoot)}`, () => {
    let text = renderV5StateInjectionBlock(projectRoot, ctx.memBase, ctx.info, sid).trim().replace(/自动刷新于 [^）]+）/, "\u81EA\u52A8\u6C47\u603B\uFF09");
    if (ctx.info.manifest.protocolDeclined || ctx.info.manifest.upgradeDeclined) {
      text = text.replace(/（待补 V5 抬头[^\n]*?`）/, "");
    }
    return text;
  }));
}
function sessionMemory(st, projectRoot, ctx) {
  if (st.memoryProject && st.memoryProject !== projectRoot) {
    st.lastInjectedHash = st.lastRevision = null;
    st.touchedFilesThisTurn = [];
    st.recentReadFiles = [];
    st.needsLedgerWrite = st.needsTriage = false;
    st.pendingReceipts = [];
    st.turnOwed = false;
    st.v5Pushed = [];
    st.v5Signal = null;
    st.v5HotHash = null;
  }
  st.memoryProject = projectRoot;
  return ctx ? optional(() => fnv1a(JSON.stringify(readV5HotSessions(ctx.memBase))), null) : null;
}
function updateWorkMeter(ctx, st, pressure, platform) {
  const total = pressure.cumulativeOutputTokens;
  if (!ctx || platform !== "antigravity" || !Number.isSafeInteger(total) || total <= 0) return;
  const delta = total - (st.v5TranscriptOutput || 0);
  if (delta > 0) withFileLock(`v5-${shaHex(ctx.info.projectRoot)}`, () => {
    if (recordV5WorkOutput(ctx.memBase, delta)?.ok !== false) st.v5TranscriptOutput = total;
  });
}
function dynamicTail(ctx, st, userMessage, activeContent, revision) {
  if (!ctx) return "";
  const userText = typeof userMessage === "string" ? userMessage.trim().slice(0, 1200) : "";
  const cap = loadCapsule(st.conversationId);
  const recentFiles = [.../* @__PURE__ */ new Set([...st.recentReadFiles || [], ...st.touchedFilesThisTurn.slice().reverse(), ...cap.changedFiles.slice().reverse()])].slice(0, 10);
  const recentErrors = cap.errors.slice(-2).reverse().map((e) => String(e.text || "").slice(0, 300));
  if (!userText && !recentFiles.length && !recentErrors.length) return "";
  const sig = fnv1a(JSON.stringify([userText, recentFiles, recentErrors, revision]));
  if (sig === st.v5Signal) return "";
  if (userText) optional(() => {
    const headings = extractV5ActiveBlocks(activeContent).filter((b) => !b.isChangeRegister && v5TaskRelevanceOf(b.text, userText) >= 0.25).map((b) => b.heading);
    if (headings.length) withFileLock(`v5-${shaHex(ctx.info.projectRoot)}`, () => touchV5BlockUsage(ctx.memBase, headings, "hit"));
  });
  const alreadyPushed = new Set(st.v5Pushed || []);
  const result = runV5DynamicRecall(ctx.memBase, ctx.info, { userText, recentFiles, recentErrors, alreadyPushed });
  st.v5Signal = sig;
  if (!result) return "";
  st.v5Pushed = [...alreadyPushed, ...result.pushedKeys].slice(-1800);
  return clip(result.text.trim(), 1200);
}
function assemblePostCompactionContext({
  projectRoot,
  conversationId,
  revision = 1,
  settings,
  platform = null,
  budgetChars = 14e3,
  transcriptPath = null,
  activeContent = "",
  shadowedText = "",
  touchedFiles = [],
  justCompacted = true,
  headerText = null,
  extraZoneASection = "",
  extraZoneBSection = "",
  nowMs = Date.now()
} = {}) {
  const totalBudget = Math.max(1, Math.floor(Number(budgetChars) || 14e3));
  const useTailFocus = shouldUseTailFocus(settings, platform);
  const tailReserveBudget = useTailFocus ? Math.floor(totalBudget * TAIL_BUDGET_RATIO) : Math.floor(totalBudget * 0.25);
  const cycle = loadCycleState(conversationId);
  const tailFocus = useTailFocus ? extractCycleTailFocus(transcriptPath, {
    justCompacted,
    nowMs,
    touchedFiles
  }) : { latestActivityMs: 0, items: [], hasTail: false };
  const header = headerText || `\u3010\u9879\u76EE\u53F0\u8D26 \xB7 \u538B\u7F29\u540E\u9AD8\u4FDD\u771F\u91CD\u6CE8\uFF08rev ${revision} \xB7 \u9884\u7B97\u4E0A\u9650 ${totalBudget} \u5B57\u7B26\uFF09\u3011`;
  const fourQ = useTailFocus ? renderPostCompactionFourQuestions({ isSessionStart: false }) : "";
  const keepText = renderDualKeepSection(conversationId, nowMs);
  const tailFocusText = useTailFocus ? renderTailFocusSection(tailFocus, { maxChars: Math.max(200, tailReserveBudget) }) : "";
  const zoneAText = packSections([
    [header, 12],
    [extraZoneASection, 12],
    [tailFocusText, 38],
    [keepText, 24],
    [fourQ, 14]
  ], tailReserveBudget);
  const footerText = settings?.injectSettingsSnapshot ? `> \u2699\uFE0F \u5F53\u524D\u751F\u6548\u8BBE\u7F6E\uFF08\u4F18\u5148\u7EA7\uFF1A${settings.settingPrecedence}\uFF09\uFF1A\u884C\u6570\u4E0A\u9650 ${settings.maxActiveLines} \xB7 \u533A\u5757\u6CE8\u5165 ${settings.blockInjection ? "\u5F00" : "\u5173"} \xB7 \u8B66\u6212\u6C34\u4F4D ${Math.round((settings.highFidelityCompactRatio || 0.9) * 100)}% \xB7 Stop\u5F3A\u8FFD\u56DE ${settings.stopRecoveryGate ? "\u5F00" : "\u5173"}` : "";
  const l1LatestMs = getLatestActivityTimestampMs(projectRoot);
  const latestActivityMs = Math.max(tailFocus.latestActivityMs || 0, l1LatestMs || 0);
  const staleCheck = detectStaleLedgerBanners(activeContent, { latestActivityMs, nowMs });
  const staleAlertSection = staleCheck.hasConflict ? `> \u26A0\uFE0F **\u53F0\u8D26\u9648\u65E7\u6A2A\u5E45\u51B2\u7A81\u544A\u8B66\uFF08\u53EA\u8BFB\u63D0\u9192\uFF0C\u4E25\u7981\u64C5\u6539\u6B63\u6587\uFF09**\uFF1A
${staleCheck.warnings.map((w) => `> - ${w.message}`).join("\n")}` : "";
  const recentWork = settings?.injectRecentWorkOnCompact ? renderRecentWorkSection(projectRoot, settings.recentWorkMaxItems) : "";
  const remaining = totalBudget - zoneAText.length - footerText.length - 4;
  const ctx = optional(() => v5Context(projectRoot), null);
  const views = optional(() => renderMemoryViews(projectRoot, conversationId, getProjectStatus(projectRoot), settings, ctx), {});
  const active = activeContent && renderActiveForInjection(activeContent, settings, touchedFiles, {
    projectRoot,
    foldDoneOnCompaction: true,
    maxCharsOverride: Math.max(1, remaining)
  }).body;
  const capsule = settings?.highFidelityCompact && optional(() => renderCapsuleText(
    conversationId,
    settings,
    { nowMs, cycleCutoffMs: cycle.lastCompactCycleAt || 0 }
  ));
  const zoneBText = packSections([
    [staleAlertSection, 5],
    [views.state, 20],
    [active, 24],
    [capsule, 15],
    [views.map, 13],
    [views.goals, 8],
    [shadowedText, 8],
    [recentWork, 6],
    [views.directory, 5],
    [extraZoneBSection, 6]
  ], remaining);
  const merged = clip([zoneAText, zoneBText, footerText].filter(Boolean).join("\n\n"), totalBudget);
  return {
    text: merged,
    tailFocus,
    staleCheck,
    zoneAChars: zoneAText.length,
    tailReserveBudget
  };
}
function renderMemoryMap(projectRoot, status, settings) {
  const exts = settings.enableExtensions !== false ? optional(() => listExtensions(projectRoot), []) : [];
  const lines = [
    "### \u8BB0\u5FC6\u9762\u5730\u56FE\u4E0E\u9605\u8BFB\u987A\u5E8F",
    `- **\u9879\u76EE**\uFF1A\`${path21.basename(projectRoot)}\`\uFF08V${status.protocolVersion} \xB7 rev ${status.revision} \xB7 \u6D3B\u8DC3\u53F0\u8D26 ${status.activeLines}/${status.maxActiveLines} \u884C\uFF09`,
    `- **\u5361\u7247\u5E93**\uFF1A\u51B3\u7B56\u5361 \`decisions/\`\uFF08${status.counts.decisions}\uFF09\xB7 \u76EE\u6807\u6811 \`goals/\`\uFF08${status.counts.goals}\uFF09\xB7 \u7ECF\u9A8C\u6559\u8BAD \`lessons/\`\uFF08${status.counts.lessons}\uFF09\xB7 \u4EA4\u63A5\u5355 \`_handoff/\`\uFF08${status.counts.handoffs}\uFF09`,
    `- **\u68C0\u7D22\u5165\u53E3**\uFF1A\u5148 \`ledger_search\` \u641C\u5168\u8BB0\u5FC6\u9762\uFF0C\u518D \`ledger_read\` \u8BFB\u539F\u6587\uFF1B\u56DE\u67E5\u88AB\u538B\u6389\u7684\u9010\u5B57\u5386\u53F2\u7528 \`ledger_recall\`\uFF08\u5148 \`mode:"index"\` \u518D \`mode:"events"\`\uFF09\u3002`
  ];
  if (exts.length > 0) {
    lines.push(`- **\u5DF2\u6302\u8F7D\u6269\u5C55\u8BB0\u5FC6**\uFF08\`ledger_extension\` \u8BFB\u53D6\uFF09\uFF1A${exts.slice(0, 10).map((e) => `\`${e.id}\`(${e.mode}) ${clip(e.description, 60)}`).join(" \xB7 ")}`);
  }
  return lines.join("\n");
}
function buildSessionStartInjection({ conversationId, cwd, workspacePaths = [], platform = null }) {
  const resolved = resolveProjectRoot({ cwd: cwd || workspacePaths[0], conversationId, platform });
  const manifest = readManifest(resolved.projectRoot);
  if (!manifest) {
    const subs = discoverSubprojects(resolved.projectRoot);
    if (subs.length > 0) {
      return [
        "\u3010\u9879\u76EE\u53F0\u8D26 \xB7 \u603B\u5DE5\u4F5C\u533A\u672A\u9501\u5B9A\u3011",
        `\u5F53\u524D\u5DE5\u4F5C\u76EE\u5F55 \`${resolved.projectRoot}\` \u672C\u8EAB\u672A\u5EFA\u7ACB\u53F0\u8D26\uFF0C\u4F46\u68C0\u6D4B\u5230\u4EE5\u4E0B\u5DF2\u5EFA\u53F0\u8D26\u7684\u5B50\u9879\u76EE\uFF1A`,
        ...subs.map((s) => `- \`${s.name}\`\uFF08\`${s.path}\`\uFF09`),
        "\u8BF7\u5728\u9996\u8F6E\u56DE\u590D\u524D\u5148\u5411\u4F7F\u7528\u8005\u786E\u8BA4\uFF1A\u8981\u9501\u5B9A\u5230\u54EA\u4E2A\u5B50\u9879\u76EE\uFF08\u8C03\u7528 `ledger_lock`\uFF09\u3001\u521D\u59CB\u5316\u5F53\u524D\u76EE\u5F55\uFF08`ledger_init`\uFF09\uFF0C\u8FD8\u662F\u4EC5\u4E3A\u4E00\u6B21\u6027\u6392\u67E5\uFF08`ledger_note`\uFF09\u3002"
      ].join("\n");
    }
    return [
      "\u3010\u9879\u76EE\u53F0\u8D26 \xB7 \u5C1A\u672A\u521D\u59CB\u5316\u3011",
      `\u5F53\u524D\u76EE\u5F55 \`${resolved.projectRoot}\` \u5C1A\u672A\u5EFA\u7ACB\u9879\u76EE\u53F0\u8D26\u3002`,
      "\u82E5\u4F7F\u7528\u8005\u51C6\u5907\u5728\u6B64\u957F\u671F\u63A8\u8FDB\u9879\u76EE\uFF0C\u8BF7\u5148\u5411\u4F7F\u7528\u8005\u786E\u8BA4\u662F\u5426\u8C03\u7528 `ledger_init` \u5EFA\u7ACB\u53F0\u8D26\uFF08\u63D2\u4EF6\u4E0D\u4F1A\u64C5\u81EA\u521B\u5EFA\uFF09\uFF1B\u82E5\u4EC5\u4E3A\u4E00\u6B21\u6027\u6392\u67E5\uFF0C\u53EF\u7528 `ledger_note`\u3002"
    ].join("\n");
  }
  const status = getProjectStatus(resolved.projectRoot);
  const settings = resolveEffectiveSettings(manifest, null, platform);
  const activeDoc = readCoreDocument(resolved.projectRoot, "active");
  const ctx = optional(() => v5Context(resolved.projectRoot), null);
  const st = loadSessionState(conversationId);
  st.v5HotHash = sessionMemory(st, resolved.projectRoot, ctx);
  const views = renderMemoryViews(resolved.projectRoot, conversationId, status, settings, ctx);
  const injectedActive = renderActiveForInjection(activeDoc.content, settings, [], { projectRoot: resolved.projectRoot });
  const sections = [
    `\u3010\u9879\u76EE\u53F0\u8D26 \xB7 \u5F00\u5C40\u6CE8\u5165\uFF08${path21.basename(resolved.projectRoot)} \xB7 rev ${status.revision}\uFF09\u3011`,
    views.state,
    injectedActive.body,
    views.map,
    views.goals,
    views.directory
  ];
  if (settings.fileAnchor) {
    const surfaceMap = optional(() => renderSurfaceMap(resolved.projectRoot, { limit: 8 }));
    if (surfaceMap) sections.push(surfaceMap);
  }
  const handoff = getLatestHandoff(resolved.projectRoot);
  if (handoff) {
    sections.push(`### \u6700\u65B0\u4EA4\u63A5\u5355\u6307\u9488
- \u6587\u4EF6\uFF1A\`${handoff.relPath}\`\uFF08\u5982\u9700\u5168\u6587\u8BF7\u7528 \`ledger_read\`\uFF09`);
  }
  if (settings.injectRecentWorkOnCompact) {
    const recent = renderRecentWorkSection(resolved.projectRoot, settings.recentWorkMaxItems);
    if (recent) sections.push(recent);
  }
  const shadowedOnStart = renderShadowedIndex(conversationId, {
    maxShown: settings.shadowedIndexMax || 12
  });
  if (shadowedOnStart) sections.push(shadowedOnStart);
  const capPrompt = renderUnenabledCapabilitiesAndUpgrade(resolved.projectRoot, manifest);
  if (capPrompt) sections.push(capPrompt);
  const nowMs = Date.now();
  const l1LatestMs = getLatestActivityTimestampMs(resolved.projectRoot);
  const capTsMs = (() => {
    const u = loadCapsule(conversationId)?.updatedAt;
    const ms = u ? Date.parse(String(u).replace(" ", "T")) : 0;
    return Number.isFinite(ms) ? ms : 0;
  })();
  const latestRefMs = Math.max(l1LatestMs, capTsMs);
  const staleCheck = detectStaleLedgerBanners(activeDoc.content, { latestActivityMs: latestRefMs, nowMs });
  if (staleCheck.hasConflict) {
    sections.push(
      `> \u26A0\uFE0F **\u53F0\u8D26\u9648\u65E7\u6A2A\u5E45\u51B2\u7A81\u544A\u8B66\uFF08\u53EA\u8BFB\u63D0\u9192\uFF0C\u4E25\u7981\u64C5\u6539\u6B63\u6587\uFF09**\uFF1A
${staleCheck.warnings.map((w) => `> - ${w.message}`).join("\n")}`
    );
  }
  const hasGap = latestRefMs > 0 && nowMs - latestRefMs > 2 * 3600 * 1e3;
  if (handoff || shadowedOnStart || hasGap) {
    const gapDesc = handoff ? `\u6700\u65B0\u4EA4\u63A5\u5355 ${handoff.fileName}` : hasGap ? `\u8DDD\u4E0A\u6B21\u6D3B\u8DC3\u5DF2\u8FC7\u53BB ${formatTimeAgo(latestRefMs, nowMs)}` : "\u5DF2\u6709\u5386\u53F2\u88AB\u538B\u6BB5\u8BB0\u5F55";
    sections.push(renderPostCompactionFourQuestions({ isSessionStart: true, gapDesc }));
  }
  if (settings.injectSettingsSnapshot) {
    sections.push(
      `> \u2699\uFE0F \u5F53\u524D\u751F\u6548\u8BBE\u7F6E\uFF08\u4F18\u5148\u7EA7\uFF1A${settings.settingPrecedence}\uFF09\uFF1A\u884C\u6570\u4E0A\u9650 ${settings.maxActiveLines} \xB7 \u533A\u5757\u6CE8\u5165 ${settings.blockInjection ? `\u5F00\uFF08\u9608\u503C ${settings.weightMustInject}\uFF09` : "\u5173"} \xB7 \u8B66\u6212\u6C34\u4F4D ${Math.round((settings.highFidelityCompactRatio || 0.9) * 100)}% \xB7 \u5C3E\u7F6E\u56DE\u67E5 ${settings.epilogueHook ? "\u5F00" : "\u5173"} \xB7 Stop\u5F3A\u8FFD\u56DE ${settings.stopRecoveryGate ? "\u5F00" : "\u5173"}`
    );
  }
  const fullText = packSections(sections.map((s, i) => [s, i === 2 ? 18 : 1]), Number(settings.maxReadChars || 32e3) + 8e3);
  st.lastInjectedHash = fnv1a(activeDoc.content);
  st.lastRevision = status.revision;
  st.lastBroadcastSeq = getSettingsBroadcast(platform).seq || 0;
  saveSessionState(conversationId, st);
  return fullText;
}
function buildPreInvocationInjection({
  conversationId,
  cwd,
  workspacePaths = [],
  transcriptPath = null,
  platform = null,
  userMessage = "",
  forcePostCompact = false,
  outMeta = null
}) {
  const resolved = resolveProjectRoot({ cwd: cwd || workspacePaths[0], conversationId, platform });
  const manifest = readManifest(resolved.projectRoot);
  if (!manifest) return null;
  const status = getProjectStatus(resolved.projectRoot);
  const settings = resolveEffectiveSettings(manifest, null, platform);
  const st = loadSessionState(conversationId);
  const activeDoc = readCoreDocument(resolved.projectRoot, "active");
  const curHash = fnv1a(activeDoc.content);
  const ctx = optional(() => v5Context(resolved.projectRoot), null);
  const hotHash = sessionMemory(st, resolved.projectRoot, ctx);
  const changed = st.lastInjectedHash !== curHash || st.lastRevision !== status.revision;
  const pieces = [];
  let postBudget = 0;
  const pressure = estimateTranscriptPressure(transcriptPath, settings.estimatedContextChars, {
    compactionLimitTokens: settings.compactionLimitTokens || null
  });
  optional(() => updateWorkMeter(ctx, st, pressure, platform));
  const curCompactCount = pressure.compactCount || 0;
  const prevCompactCount = st.lastCompactCount || 0;
  const curTokens = pressure.mode === "tokens" ? pressure.activeContextTokens || 0 : 0;
  const prevTokens = st.lastObservedTokens || 0;
  const tokenDropDetected = prevTokens >= 1e5 && curTokens > 0 && curTokens <= prevTokens * 0.55;
  const observedCompact = pressure.available && (curCompactCount > prevCompactCount || tokenDropDetected);
  const justCompacted = (forcePostCompact === true || observedCompact) && !(platform === "codex" && settings.codexPostCompactReinject === false);
  if (outMeta && typeof outMeta === "object") {
    outMeta.justCompacted = Boolean(justCompacted);
  }
  if (pressure.available) st.lastCompactCount = curCompactCount;
  if (justCompacted && (!curTokens || pressure.lastTurnStepIndex <= pressure.lastCompactStepIndex)) {
    st.lastObservedTokens = 0;
    st.ignoreTokensThrough = pressure.lastCompactStepIndex ?? -1;
  } else if (curTokens > 0 && pressure.lastTurnStepIndex > (st.ignoreTokensThrough ?? -1)) {
    st.lastObservedTokens = curTokens;
  }
  if (justCompacted) {
    st.lastCompactDetected = true;
    st.firedPressureTiers = [];
    st.v5Pushed = [];
    st.v5Signal = null;
    const compactSource = forcePostCompact ? `${platform || "host"}:post-compact` : curCompactCount > prevCompactCount && pressure.lastCompactKind === "manual" ? "manual:slash-compact" : tokenDropDetected ? "auto:token-drop" : "auto:official-captured";
    const compactOutcome = optional(() => runHighFidelityCompaction({
      projectRoot: resolved.projectRoot,
      conversationId,
      platform,
      source: compactSource,
      transcriptPath,
      previousTokens: prevTokens
    }), null);
    const limitTok = pressure.compactionLimitTokens || 256e3;
    const budgetChars = settings.reinjectMaxChars > 0 ? settings.reinjectMaxChars : limitTok <= 3e5 ? 6e3 : limitTok <= 6e5 ? 1e4 : 14e3;
    const shadowedText = [
      compactOutcome?.preCapsule && `\u538B\u524D\u80F6\u56CA\uFF1A\`${compactOutcome.preCapsule}\``,
      compactOutcome?.capsuleArtifact?.ok && `\u6062\u590D\u80F6\u56CA\uFF1A\`${compactOutcome.capsuleArtifact.capRelFromProj}\``,
      compactOutcome?.shadowedMarkdown || renderShadowedIndex(conversationId, { transcriptPath, maxShown: settings.shadowedIndexMax || 12 })
    ].filter(Boolean).join("\n");
    const effectiveSettings = limitTok <= 3e5 ? { ...settings, blockInjection: true } : settings;
    const assembled = assemblePostCompactionContext({
      projectRoot: resolved.projectRoot,
      conversationId,
      revision: status.revision,
      settings: effectiveSettings,
      platform,
      budgetChars,
      transcriptPath,
      activeContent: activeDoc.content,
      shadowedText,
      touchedFiles: st.touchedFilesThisTurn,
      justCompacted: true
    });
    pieces.push(assembled.text);
    postBudget = budgetChars;
    st.lastInjectedHash = curHash;
    st.lastRevision = status.revision;
  } else if (changed) {
    const selfWritten = Boolean(conversationId) && manifest.lastWriterConversationId && manifest.lastWriterConversationId === conversationId && st.lastRevision !== null;
    if (selfWritten) {
      const compactShadow = renderShadowedIndex(conversationId, { compact: true });
      pieces.push(
        `\u3010\u9879\u76EE\u53F0\u8D26 \xB7 \u77ED\u7248\u540C\u6B65\uFF08rev ${st.lastRevision} \u2192 ${status.revision}\uFF09\u3011\u672C\u8F6E\u53D8\u66F4\u7531\u5F53\u524D\u4F1A\u8BDD\u521A\u5199\u5165\uFF0C\u6B63\u6587\u5DF2\u7565\u53BB\u4EE5\u8282\u7701\u4E0A\u4E0B\u6587\uFF08\u590D\u6838\u8BF7\u7528 \`ledger_read\`\uFF09\u3002` + (compactShadow ? `
${compactShadow}` : "")
      );
    } else {
      pieces.push(`\u3010\u9879\u76EE\u53F0\u8D26 \xB7 \u53D8\u66F4\u540C\u6B65\uFF08rev ${st.lastRevision ?? "?"} \u2192 ${status.revision}\uFF09\u3011`);
      pieces.push(
        renderActiveForInjection(activeDoc.content, settings, st.touchedFilesThisTurn, {
          projectRoot: resolved.projectRoot
        }).body
      );
      const views = renderMemoryViews(resolved.projectRoot, conversationId, status, settings, ctx);
      pieces.push(...[views.state, views.map, views.goals, views.directory].filter(Boolean));
    }
    if (selfWritten && hotHash !== st.v5HotHash) pieces.push(renderState(resolved.projectRoot, conversationId, ctx));
    st.lastInjectedHash = curHash;
    st.lastRevision = status.revision;
  } else if (hotHash && hotHash !== st.v5HotHash) {
    pieces.push(renderState(resolved.projectRoot, conversationId, ctx));
  }
  st.v5HotHash = hotHash;
  const broadcast = getSettingsBroadcast(platform);
  if ((broadcast.seq || 0) > (st.lastBroadcastSeq || 0)) {
    const diffSummary = Array.isArray(broadcast.changes) && broadcast.changes.length > 0 ? broadcast.changes.map((c) => `${c.label}: ${c.from} \u2192 ${c.to}`).join("\uFF1B") : "\u4F7F\u7528\u8005\u4E3B\u52A8\u63A8\u9001\u4E86\u6700\u65B0\u9762\u677F\u914D\u7F6E";
    pieces.push(
      `> \u2699\uFE0F **\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF08\u5E7F\u64AD #${broadcast.seq}\uFF09**\uFF1A${diffSummary}\u3002\u5F53\u524D\u751F\u6548\uFF1A\u884C\u6570\u4E0A\u9650 ${settings.maxActiveLines} \xB7 \u533A\u5757\u6CE8\u5165 ${settings.blockInjection ? "\u5F00" : "\u5173"} \xB7 \u538B\u7F29\u7EBF ${settings.compactionLimitTokens || "\u81EA\u52A8"} \xB7 Stop\u5F3A\u8FFD\u56DE ${settings.stopRecoveryGate ? "\u5F00" : "\u5173"}\u3002`
    );
    st.lastBroadcastSeq = broadcast.seq;
  }
  const nudgeMin = Number(settings.nudgeMinRatio ?? 0.15);
  if (!justCompacted && pressure.available && settings.autoCompact && pressure.ratio >= nudgeMin && (!pressure.compactDetected || pressure.lastTurnStepIndex > pressure.lastCompactStepIndex)) {
    const srcLabel = pressure.compactionLimitSource === "configured" ? "\u9762\u677F\u914D\u7F6E" : pressure.compactionLimitSource === "patch-manifest" ? "\u8865\u4E01\u6E05\u5355" : pressure.compactionLimitSource === "measured-checkpoint" ? "\u5B9E\u6D4B\u538B\u7F29\u7EBF" : "\u7A97\u53E3\u57FA\u7EBF";
    const detail = pressure.mode === "tokens" ? `\u4E0A\u4E0B\u6587\u6C34\u4F4D\u5DF2\u8FBE **${pressure.percent}%**\uFF08${pressure.activeContextTokens.toLocaleString()} / ${pressure.compactionLimitTokens.toLocaleString()} tokens [${srcLabel}]\uFF0C\u6A21\u578B \`${pressure.model || "unknown"}\`\uFF0C\u7F13\u5B58\u547D\u4E2D ${pressure.cacheHitPercent}%\uFF09` : `\u4E0A\u4E0B\u6587\u4F30\u7B97\u6C34\u4F4D\u5DF2\u8FBE **${pressure.percent}%**`;
    const highRatio = Number(settings.highFidelityCompactRatio || 0.9);
    const tierValues = normalizePressureTiers(settings.pressureTiers, [0.3, 0.5, highRatio]);
    const highTierVal = Math.max(highRatio, tierValues[tierValues.length - 1] || highRatio);
    const gateCheck = evaluateCompactionGate(conversationId, settings);
    let preSolidifyNote = "";
    const highTierId = `tier-${Math.round(highTierVal * 100)}`;
    if (pressure.ratio >= highTierVal && !st.firedPressureTiers.includes(highTierId) && settings.highFidelityCompact) {
      const preRes = runHighFidelityCompaction({
        projectRoot: resolved.projectRoot,
        conversationId,
        platform,
        source: `auto:${Math.round(highTierVal * 100)}%`,
        transcriptPath
      });
      if (preRes?.capsuleArtifact?.ok) {
        preSolidifyNote = `\uFF08\u4FDD\u9669\u9010\u5B57\u80F6\u56CA\u5DF2\u63D0\u524D\u843D\u76D8\uFF1A\`${preRes.capsuleArtifact.capRelFromProj}\`\uFF09`;
      }
    }
    const missingHint = gateCheck.missing.length > 0 ? `\u672C\u5468\u671F\u5C1A\u7F3A\uFF1A${gateCheck.missing.join(" + ")}\u3002` : "\u672C\u5468\u671F\u843D\u76D8\u4E0E\u5206\u6D41\u5DF2\u9F50\u5907\u3002";
    const descValues = Array.from(/* @__PURE__ */ new Set([...tierValues, highTierVal])).sort((a, b) => b - a);
    const tiers = descValues.map((val, idx) => {
      const pct = Math.round(val * 100);
      const id = `tier-${pct}`;
      const isHighest = idx === 0;
      const msg = isHighest ? `${detail}\uFF08\u2265 ${pct}%\uFF09\uFF1A\u4E34\u8FD1\u5B98\u65B9\u538B\u7F29\u7EBF\uFF0C${missingHint}\u8BF7\u4F18\u5148\u5B8C\u6210 \`ledger_write\` + \`ledger_log_write\` + \`ledger_triage\` \u843D\u76D8${preSolidifyNote}\uFF1B\u65E0\u9700\u63D0\u524D\u624B\u52A8\u538B\u7F29\uFF0C\u5B98\u65B9\u81EA\u52A8\u538B\u7F29\u540E\u63D2\u4EF6\u5C06\u6309\u5F53\u524D\u7A97\u53E3\u9884\u7B97\u81EA\u52A8\u91CD\u6CE8\u6838\u5FC3\u8BB0\u5FC6\u4E0E\u88AB\u538B\u6BB5\u8DEF\u6807\u3002` : val >= 0.5 ? `${detail}\uFF08\u2265 ${pct}%\uFF09\uFF1A\u5EFA\u8BAE\u672C\u56DE\u5408\u987A\u624B\u6574\u7406\u53F0\u8D26\u8FDB\u5C55\u5E76\u6267\u884C\u4E00\u6B21 \`ledger_triage\` \u5206\u6D41\u3002` : `${detail}\uFF08\u2265 ${pct}%\uFF09\uFF1A\u53EF\u987A\u624B\u5C06\u9636\u6BB5\u7ED3\u8BBA\u56FA\u5316\u8FDB\u53F0\u8D26\u6216\u51B3\u7B56\u5361\u3002`;
      return { id, ratio: val, msg };
    });
    for (let i = 0; i < tiers.length; i++) {
      const t = tiers[i];
      if (pressure.ratio >= t.ratio && !st.firedPressureTiers.includes(t.id)) {
        for (let j = i; j < tiers.length; j++) {
          if (!st.firedPressureTiers.includes(tiers[j].id)) {
            st.firedPressureTiers.push(tiers[j].id);
          }
        }
        pieces.push(`> \u26A0\uFE0F **\u6C34\u4F4D\u63D0\u9192**\uFF1A${t.msg}`);
        break;
      }
    }
  }
  if (Number(settings.turnEndPull) > 0 && st.turnOwed && st.touchedFilesThisTurn.length > 0 && st.owedReminderAt !== st.fileModifiedAt) {
    const missing = [st.needsLedgerWrite !== false && "`ledger_write`", st.needsTriage && "`ledger_triage`"].filter(Boolean);
    pieces.push(
      `> \u{1F4DD} **\u53F0\u8D26\u6B20\u8D26\u63D0\u9192**\uFF1A\u4FEE\u6539\u4E86 ${st.touchedFilesThisTurn.length} \u4E2A\u6587\u4EF6\uFF0C\u5C1A\u9700\u5B8C\u6210 ${missing.join(" \u4E0E ")}\u3002`
    );
    st.owedReminderAt = st.fileModifiedAt;
  }
  if (st.pendingReceipts.length > 0) {
    pieces.push(`> \u2705 **\u53F0\u8D26\u53D8\u66F4\u56DE\u6267**\uFF1A
${st.pendingReceipts.map((r) => `> - ${r}`).join("\n")}`);
    st.pendingReceipts = [];
  }
  const tail = optional(() => dynamicTail(ctx, st, userMessage, activeDoc.content, status.revision));
  if (tail) pieces.push(tail);
  saveSessionState(conversationId, st);
  const text = pieces.filter(Boolean).join("\n\n");
  if (postBudget && text.length > postBudget) {
    const [body, ...extra] = pieces;
    const footerAt = body.lastIndexOf("\n\n> \u2699\uFE0F \u5F53\u524D\u751F\u6548\u8BBE\u7F6E");
    const footer = footerAt >= 0 ? body.slice(footerAt) : "";
    const main = footer ? body.slice(0, footerAt) : body;
    return clip(packSections([main, ...extra].map((s, i) => [s, i === 0 ? 8 : 1]), postBudget - footer.length) + footer, postBudget);
  }
  return text || null;
}

// packages/core/src/board-service.js
var BOARD_MAX_FILE_BYTES = 8 * 1024 * 1024;

// packages/core/src/hook-lifecycle.js
import fs18 from "node:fs";
import path22 from "node:path";
import os4 from "node:os";
var aliases = new Map(Object.entries({
  PreInvocation: "BeforeTurn",
  UserPromptSubmit: "BeforeTurn",
  PreModelRequest: "BeforeTurn",
  PreToolUse: "BeforeTool",
  "tool.execute.before": "BeforeTool",
  PostToolUse: "AfterTool",
  "tool.execute.after": "AfterTool",
  PreCompact: "BeforeCompact",
  PostCompact: "AfterCompact",
  Stop: "TurnStop"
}));
var events = /* @__PURE__ */ new Set(["SessionStart", "BeforeTurn", "BeforeTool", "AfterTool", "BeforeCompact", "AfterCompact", "TurnStop", "PostModelRequest"]);
function diag(enabled, line) {
  if (!enabled) return;
  try {
    fs18.appendFileSync(path22.join(getLedgerMemoryHome(), "diag.log"), `[${formatLocalTime(/* @__PURE__ */ new Date(), true)}] ${line}
`);
  } catch {
  }
}
function decode(value) {
  if (typeof value === "string" && value.trimStart().startsWith("{")) {
    try {
      return JSON.parse(value);
    } catch {
    }
  }
  return value;
}
function* resultObjects(payload) {
  for (const item of [payload, payload.toolResult, payload.toolResponse, payload.tool_response, payload.result, payload.response]) {
    const result = decode(item);
    if (!result || typeof result !== "object") continue;
    yield result;
    if (result.structuredContent) yield result.structuredContent;
    if (result.details) yield result.details;
    if (Array.isArray(result.content)) for (const part of result.content) {
      const data = decode(part?.text);
      if (data && typeof data === "object") yield data;
    }
  }
}
function hookToolSkipped(payload = {}) {
  for (const v of resultObjects(payload)) if (v.preview || v.dryRun || v.skipped) return true;
  return false;
}
function hookToolFailure(payload = {}) {
  for (const v of resultObjects(payload)) {
    const code = v.exitCode ?? v.exit_code;
    if (v.error || v.isError || v.is_error || v.ok === false || v.success === false || v.failed === true || /^(?:failed|failure|error|cancelled|canceled|denied|blocked)$/i.test(v.status) || Number(code)) {
      const detail = v.error?.message || v.error || v.message || v.content?.[0]?.text || v.status || "tool failed";
      return typeof detail === "string" ? detail : JSON.stringify(detail);
    }
  }
  return null;
}
function toolFiles(name, args, changed) {
  const files = new Set(Array.isArray(changed) ? changed : []);
  for (const k of ["Path", "path", "filePath", "file_path", "TargetFile", "targetFile", "target_file", "AbsolutePath", "FilePath", "file"]) {
    if (args[k]) files.add(args[k]);
  }
  if (/patch|apply_diff/i.test(name)) {
    const patch = typeof args === "string" ? args : args.input || args.patch || args.diff || "";
    for (const m of String(patch).matchAll(/^\*\*\* (?:Update File|Add File|Delete File|Move to):\s*(.+)$/gm)) files.add(m[1].trim());
  }
  return [...files].filter((f) => typeof f === "string" && f.trim());
}
function isMemoryFile(root, manifest, cwd, file) {
  if (!manifest) return false;
  const target = path22.resolve(cwd, file);
  const paths = resolveProjectPaths(root, manifest);
  if (target === paths.manifestPath) return true;
  if (manifest.memoryRoot) return isUnderReal(paths.memoryRoot, target);
  return Object.entries(paths).some(([k, v]) => typeof v === "string" && (k.endsWith("Dir") ? isUnderReal(v, target) : /(?:Path|File)$/.test(k) && v === target));
}
function identity(payload, platform) {
  const ws = Array.isArray(payload.workspacePaths) ? payload.workspacePaths.filter((p) => typeof p === "string" && p.trim()) : [];
  const explicit = payload.cwd && !isPluginInstallDir(payload.cwd) ? payload.cwd : ws[0];
  const id = [payload.conversationId, payload.sessionId, payload.session_id].find((x) => typeof x === "string" && x.trim());
  const prefix = `${platform}:`;
  const cid = id?.trim() || `anonymous-${shaHex(payload.transcriptPath || explicit || process.cwd())}`;
  const rawCid = cid.startsWith(prefix) ? cid.slice(prefix.length) : cid;
  const sessionKey = normalizeSessionKey(prefix + rawCid, platform);
  const prev = getSessionContext(sessionKey, platform);
  const own = prev?.sessionKey === sessionKey ? prev : null;
  const cwd = explicit || own?.cwd || payload.cwd || process.cwd();
  const workspacePaths = ws.length ? ws : own?.workspacePaths || [];
  let transcriptPath = payload.transcriptPath || payload.transcript_path || own?.transcriptPath || null;
  if (typeof transcriptPath === "string" && /^~[\\/]/.test(transcriptPath)) transcriptPath = path22.join(os4.homedir(), transcriptPath.slice(2));
  return { rawCid, sessionKey, cwd, workspacePaths, transcriptPath, platform };
}
function injection(event, text) {
  return { ok: true, event, injectText: text || null, injectSteps: text ? [{ systemMessage: { systemMessage: text } }] : [] };
}
function beforeTurn(event, payload, context, projectRoot, settings, manifest) {
  const { rawCid, sessionKey, platform, transcriptPath } = context;
  const userMessage = [payload.lastUserInput, payload.userMessage, payload.prompt, payload.userText].find((x) => typeof x === "string" && x.trim()) || "";
  const afterCompact = event === "AfterCompact";
  if (!afterCompact && userMessage) {
    const state = loadSessionState(sessionKey);
    const sig = shaHex(JSON.stringify([payload.turnId ?? payload.turn_id ?? payload.userMessageId, userMessage]));
    if (state.lastUserTurnSig !== sig || state.hookTurnFinished) {
      state.lastUserTurnSig = sig;
      state.hookTurnFinished = false;
      state.queriedMemoryThisTurn = false;
      state.epilogueSentThisTurn = false;
      state.stopRecoverySent = false;
      if (!state.turnOwed) state.touchedFilesThisTurn = [];
      saveSessionState(sessionKey, state);
      recordCapsuleMatter(sessionKey, { userQuote: userMessage, transcriptPath, seq: payload.initialNumSteps }, settings);
      if (manifest && settings.logLevels?.L4) appendActivityLog(projectRoot, "L4", { platform, conversationId: rawCid, invocationNum: payload.invocationNum, userInput: userMessage });
    }
  }
  const outMeta = {};
  const main = buildPreInvocationInjection({ ...context, conversationId: sessionKey, userMessage, forcePostCompact: afterCompact, outMeta });
  const st = loadSessionState(sessionKey);
  const tail = manifest && renderEpilogueHook({
    userText: userMessage,
    enabled: settings.epilogueHook !== false,
    queriedMemoryThisTurn: !!st.queriedMemoryThisTurn,
    alreadySentThisTurn: !!st.epilogueSentThisTurn,
    justCompacted: !!outMeta.justCompacted
  });
  if (tail) {
    st.epilogueSentThisTurn = true;
    saveSessionState(sessionKey, st);
  }
  diag(settings.diagFile, `[${platform}] ${event} cid=${rawCid.slice(0, 8)} mainLen=${main?.length || 0} epilogue=${tail?.triggers?.join(",") || "none"} compacted=${!!outMeta.justCompacted}`);
  return injection(event, [main, tail?.text].filter(Boolean).join("\n\n"));
}
function dispatch(event, payload, context, audit) {
  const { sessionKey, rawCid, cwd, transcriptPath, platform } = context;
  recordSessionContext(rawCid, context);
  const input = { ...context, conversationId: sessionKey };
  if (event === "SessionStart") return injection(event, buildSessionStartInjection(input));
  const { projectRoot } = resolveProjectRoot(input);
  const manifest = readManifest(projectRoot);
  const settings = resolveEffectiveSettings(manifest, null, platform);
  const report = (entry) => audit?.({ platform, source: `hook:${event}`, conversationId: rawCid, projectRoot, ...entry });
  if (event === "PostModelRequest") {
    const delta = payload.outputTokens ?? payload.token_usage?.output_tokens;
    if (!manifest || !Number.isFinite(delta) || delta <= 0 || hookToolFailure(payload)) return { ok: true, event, skipped: true };
    const ctx = v5Context(projectRoot);
    if (!ctx) return { ok: true, event, skipped: true };
    const meter = withFileLock(`v5-${shaHex(projectRoot)}`, () => recordV5WorkOutput(ctx.memBase, delta));
    return { ok: meter?.ok !== false, event, cumOutputTokens: meter?.cumOutputTokens };
  }
  if (event === "BeforeTurn" || event === "AfterCompact") {
    if (event === "AfterCompact" && platform === "codex" && settings.codexPostCompactReinject === false) return { ...injection(event, null), skipped: true };
    return beforeTurn(event, payload, context, projectRoot, settings, manifest);
  }
  if (event === "BeforeCompact") {
    if (!manifest || settings.highFidelityCompact === false || platform === "codex" && settings.codexPreCompactSolidify === false) return { ok: true, event, skipped: true };
    const gate = evaluateCompactionGate(sessionKey, settings);
    const outcome = runHighFidelityCompaction({ projectRoot, conversationId: sessionKey, platform, source: `${platform}:pre-compact`, transcriptPath, tokensBefore: payload.tokensBefore, force: true });
    return { ok: true, event, gate, outcome };
  }
  if (event === "TurnStop") {
    if (!manifest) return { ok: true, event, decision: "stop" };
    const state = loadSessionState(sessionKey);
    const idle = payload.fullyIdle !== false;
    const normal = !payload.error && (payload.terminationReason === "NO_TOOL_CALL" || platform !== "antigravity" && !payload.terminationReason);
    const count = state.touchedFilesThisTurn?.length || 0;
    const recover = !!(idle && normal && settings.stopRecoveryGate && !payload.continuationActive && !payload.stop_hook_active && !(payload.executionNum > 0) && !state.stopRecoverySent && state.turnOwed && count);
    if (recover) state.stopRecoverySent = true;
    state.hookTurnFinished = idle && !recover;
    saveSessionState(sessionKey, state);
    diag(settings.diagFile, `[${platform}] TurnStop cid=${rawCid.slice(0, 8)} recover=${recover} owed=${state.turnOwed} files=${count}`);
    if (!recover) return { ok: true, event, decision: "stop" };
    const missing = [];
    if (state.needsLedgerWrite !== false) missing.push("ledger_write(target=active) \u66F4\u65B0\u53F0\u8D26\u6B63\u6587");
    if (state.needsTriage !== false) missing.push("ledger_triage \u5206\u6D41");
    const reason = `\u3010\u9879\u76EE\u53F0\u8D26 \xB7 Stop \u5F3A\u8FFD\u56DE\u3011\u672C\u56DE\u5408\u4FEE\u6539\u4E86 ${count} \u4E2A\u5DE5\u4F5C\u533A\u6587\u4EF6\uFF0C\u5C1A\u7F3A\uFF1A${missing.join("\u3001")}\u3002\u8BF7\u53EA\u8865\u7F3A\u9879\u540E\u7ED3\u675F\uFF0CL1 \u65E5\u5FD7\u4E0D\u66FF\u4EE3\u53F0\u8D26\u6B63\u6587\u3002`;
    report({ tool: "StopRecoveryGate", ok: true, blocked: true, summary: reason });
    return { ok: true, event, decision: "continue", reason };
  }
  const name = String(payload.toolCall?.name || payload.toolName || payload.tool_name || "");
  const args = decode(payload.toolCall?.args ?? payload.toolArgs ?? payload.tool_input ?? {}) || {};
  const ledgerWrite = /(?:^|[_/.:])ledger_write$/i.test(name);
  if (event === "BeforeTool") {
    const key = { codex: "codexBlockPrinciplesExit2", opencode: "opencodeToolExecuteGuard", pi: "piBlockPrinciplesToolCall" }[platform];
    if ((!key || settings[key] !== false) && !getPrincipleAuthStatus(projectRoot)?.active) {
      const hit = ledgerWrite && String(args.target).toLowerCase() === "principles" ? { matched: true, reason: "\u4FEE\u6539\u6839\u672C\u539F\u5219\u8BF7\u5148\u8C03\u7528 ledger_principles_access \u7533\u8BF7\u9650\u65F6\u6388\u6743\u6216\u7528 ledger_propose_principle \u63D0\u4EA4\u63D0\u6848\u3002" } : detectPrincipleMutation(projectRoot, name, args, { cwd });
      if (hit.matched) {
        report({ tool: name, ok: true, blocked: true, summary: `\u539F\u5219\u9632\u624B\u6ED1\u62E6\u622A\uFF1A${hit.targetName || "PRINCIPLES.md"}` });
        return { ok: true, event, decision: "force_ask", blocked: true, reason: `\u3010\u9879\u76EE\u53F0\u8D26\u5B89\u5168\u9632\u7EBF\u3011${hit.reason}` };
      }
    }
    return { ok: true, event, decision: "allow", blocked: false };
  }
  const error2 = hookToolFailure(payload);
  const success = !error2 && !args.preview && !args.dryRun && !hookToolSkipped(payload);
  const seq = payload.stepIdx;
  const files = toolFiles(name, args, payload.changedFiles);
  const mutates = /(?:^|[_/.:-])(?:write|edit|write_to_file|write_file|edit_file|replace_file_content|multi_replace_file_content|replace_file|multi_replace|apply_patch|apply_diff|patch|create_file|delete_file)$/i.test(name);
  if (error2) recordCapsuleMatter(sessionKey, { errorText: `[${name}] ${error2}`, transcriptPath, seq }, settings);
  if (success && isMemoryQueryTool(name)) markMemoryQueried(sessionKey);
  for (const file of files) {
    const write = mutates || Array.isArray(payload.changedFiles) && payload.changedFiles.includes(file);
    if (manifest && settings.logLevels?.L2) appendActivityLog(projectRoot, "L2", { platform, conversationId: rawCid, stepIdx: seq, tool: name, op: error2 ? "failed" : !success ? "preview" : write ? "write" : "read", file });
    if (write && success && !ledgerWrite && !isMemoryFile(projectRoot, manifest, cwd, file)) {
      markFileModified(sessionKey, file);
      recordCapsuleMatter(sessionKey, { changedFile: file, transcriptPath, seq }, settings);
    }
  }
  if (manifest && settings.logLevels?.L3) appendActivityLog(projectRoot, "L3", { platform, conversationId: rawCid, stepIdx: seq, tool: name, error: error2 || void 0 });
  if (success && !mutates && !payload.changedFiles?.length && files.length && /(?:^|[_/.:])(?:view_file|read|read_file)$/i.test(name)) {
    const st = loadSessionState(sessionKey);
    st.recentReadFiles = [.../* @__PURE__ */ new Set([...st.recentReadFiles || [], ...files])].slice(-10);
    saveSessionState(sessionKey, st);
  }
  const writesActive = ledgerWrite && ["active", "ledger"].includes(args.target ?? "active");
  const triages = /(?:^|[_/.:])ledger_triage$/i.test(name);
  const logs = /(?:^|[_/.:])ledger_log_write$/i.test(name);
  if (success && (ledgerWrite || logs || triages)) {
    const targetId = args.conversationId || args.sessionId;
    const targetRoot = args.projectRoot || args.root;
    if ((!targetId || targetId === sessionKey || targetId === rawCid) && (!targetRoot || normalizePathKey(projectRoot) === normalizePathKey(path22.resolve(cwd, targetRoot)))) {
      markLedgerProgress(sessionKey, { kind: writesActive ? "write" : triages ? "triage" : "log" });
    }
  }
  report({ tool: name || "unknown", ok: !error2, blocked: false, error: error2, summary: files.length ? `\u64CD\u4F5C\u6587\u4EF6 ${path22.basename(files[0])}` : "" });
  return { ok: true, event };
}
function dispatchHookLifecycle(rawEvent, payload = {}, { audit } = {}) {
  const raw = rawEvent || payload.hookEventName || payload.event;
  const event = aliases.get(raw) || raw;
  if (!events.has(event)) return { ok: true, event, unhandled: true };
  const platform = String(payload.platform || "generic").toLowerCase();
  const enabled = readJsonSafe(path22.join(getLedgerMemoryHome(), "platform-state.json"), null)?.enabled;
  if (enabled?.[platform] === false) {
    const decision = event === "BeforeTool" ? "allow" : event === "TurnStop" ? "stop" : void 0;
    return { ...injection(event, null), bypassed: true, blocked: false, decision };
  }
  const context = identity(payload, platform);
  return withFileLock(`hook-${shaHex(context.sessionKey)}`, () => dispatch(event, payload, context, audit));
}

// packages/daemon/src/server.js
import path27 from "node:path";
import { fileURLToPath as fileURLToPath3 } from "node:url";

// node_modules/@hono/node-server/dist/index.mjs
import { Http2ServerRequest, constants } from "node:http2";
import { Readable } from "node:stream";

// node_modules/hono/dist/helper/websocket/index.js
var defineWebSocketHelper = (handler) => {
  return ((...args) => {
    if (typeof args[0] === "function") {
      const [createEvents, options] = args;
      return async function upgradeWebSocket2(c, next) {
        const result = await handler(c, await createEvents(c), options);
        if (result) return result;
        await next();
      };
    } else {
      const [c, events2, options] = args;
      return (async () => {
        const upgraded = await handler(c, events2, options);
        if (!upgraded) throw new Error("Failed to upgrade WebSocket");
        return upgraded;
      })();
    }
  });
};

// node_modules/@hono/node-server/dist/index.mjs
var nonJoinedHeaders = /* @__PURE__ */ new Set([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "server",
  "user-agent"
]);
var validHeaderName = /^[!#$%&'*+\-.^_`|~\dA-Za-z]+$/;
var isHttpWhitespace = (code) => code === 9 || code === 10 || code === 13 || code === 32;
var normalizeHeaderValue = (value) => {
  if (!isHttpWhitespace(value.charCodeAt(0)) && !isHttpWhitespace(value.charCodeAt(value.length - 1))) return value;
  let start = 0;
  let end = value.length;
  while (start < end && isHttpWhitespace(value.charCodeAt(start))) start++;
  while (end > start && isHttpWhitespace(value.charCodeAt(end - 1))) end--;
  return value.slice(start, end);
};
var forbiddenHeaderValue = /[\0\r\n]/;
var GlobalHeaders = globalThis.Headers;
var materializeHeaders = (rawHeaders, HeadersCtor = GlobalHeaders) => {
  const headers = new HeadersCtor();
  for (let i = 0; i < rawHeaders.length; i += 2) {
    const name = rawHeaders[i];
    if (!name.startsWith(":")) headers.append(name, rawHeaders[i + 1]);
  }
  return headers;
};
var RequestHeaders = class {
  #incoming;
  #rawHeaders;
  #headers;
  #invalidValue;
  constructor(incoming) {
    this.#incoming = incoming;
    if (incoming instanceof Http2ServerRequest) this.#rawHeaders = incoming.rawHeaders.slice();
  }
  get #lazyRawHeaders() {
    return this.#rawHeaders ??= this.#incoming.rawHeaders.slice();
  }
  get #native() {
    if (!this.#headers) {
      this.#headers = materializeHeaders(this.#lazyRawHeaders);
      this.#rawHeaders = void 0;
    }
    return this.#headers;
  }
  #normalizedName(name) {
    if (typeof name !== "string") return;
    if (!validHeaderName.test(name)) throw new TypeError(`Invalid header name: ${name}`);
    return name.toLowerCase();
  }
  #lookupHttp1(lowerName) {
    const headers = this.#incoming instanceof Http2ServerRequest ? void 0 : this.#incoming.headers;
    if (!headers || nonJoinedHeaders.has(lowerName) || lowerName === "set-cookie" || lowerName === "__proto__") return;
    if (!Object.hasOwn(headers, lowerName)) return null;
    const rawValue = headers[lowerName];
    if (typeof rawValue === "string") {
      const value = normalizeHeaderValue(rawValue);
      return forbiddenHeaderValue.test(value) ? void 0 : value;
    }
  }
  #lookup(rawHeaders, lowerName) {
    const separator = lowerName === "cookie" ? "; " : ", ";
    let value = null;
    for (let i = 0; i < rawHeaders.length; i += 2) {
      const rawName = rawHeaders[i];
      if (rawName.length === lowerName.length && rawName.toLowerCase() === lowerName) {
        const rawValue = normalizeHeaderValue(rawHeaders[i + 1]);
        if (forbiddenHeaderValue.test(rawValue)) {
          this.#invalidValue = true;
          return;
        }
        value = value === null ? rawValue : value + separator + rawValue;
      }
    }
    return value;
  }
  append(name, value) {
    this.#native.append(name, value);
  }
  delete(name) {
    this.#native.delete(name);
  }
  get(name) {
    const lowerName = this.#normalizedName(name);
    if (lowerName && !this.#headers && !this.#invalidValue) {
      const http1Value = this.#lookupHttp1(lowerName);
      if (http1Value !== void 0) return http1Value;
      const value = this.#lookup(this.#lazyRawHeaders, lowerName);
      if (value !== void 0) return value;
    }
    return this.#native.get(name);
  }
  has(name) {
    const lowerName = this.#normalizedName(name);
    if (lowerName && !this.#headers && !this.#invalidValue) {
      const http1Value = this.#lookupHttp1(lowerName);
      if (http1Value !== void 0) return http1Value !== null;
      const value = this.#lookup(this.#lazyRawHeaders, lowerName);
      if (value !== void 0) return value !== null;
    }
    return this.#native.has(name);
  }
  set(name, value) {
    this.#native.set(name, value);
  }
  getSetCookie() {
    return this.#native.getSetCookie();
  }
  keys() {
    return this.#native.keys();
  }
  values() {
    return this.#native.values();
  }
  entries() {
    return this.#native.entries();
  }
  forEach(callback, thisArg) {
    this.#native.forEach((value, key) => {
      callback.call(thisArg, value, key, this);
    });
  }
  [Symbol.iterator]() {
    return this.entries();
  }
};
Object.defineProperty(RequestHeaders.prototype, Symbol.for("nodejs.util.inspect.custom"), { value: function(depth, options, inspectFn) {
  return `Headers (lightweight) ${inspectFn(Object.fromEntries(this), {
    ...options,
    depth: depth == null ? null : depth - 1
  })}`;
} });
Object.setPrototypeOf(RequestHeaders.prototype, GlobalHeaders.prototype);
var newHeadersFromIncoming = (incoming) => globalThis.Headers === GlobalHeaders ? new RequestHeaders(incoming) : materializeHeaders(incoming.rawHeaders, globalThis.Headers);
var GlobalRequest = global.Request;
var Request$1 = class Request$12 extends GlobalRequest {
  static [Symbol.hasInstance](instance) {
    if (this === Request$12) return instance instanceof GlobalRequest || Function.prototype[Symbol.hasInstance].call(this, instance);
    return Function.prototype[Symbol.hasInstance].call(this, instance);
  }
  constructor(input, options) {
    if (typeof input === "object" && getRequestCache in input) {
      const hasReplacementBody = options !== void 0 && "body" in options && options.body != null;
      if (input[bodyConsumedDirectlyKey] && !hasReplacementBody) throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
      input = input[getRequestCache]();
    }
    if (typeof options?.body?.getReader !== "undefined") options.duplex ??= "half";
    super(input, options);
  }
};
var wrapBodyStream = Symbol("wrapBodyStream");
var byteExactEncodings = /* @__PURE__ */ new Set([
  "latin1",
  "binary",
  "hex",
  "base64",
  "base64url"
]);
var isByteExactEncoding = (encoding) => encoding === null || byteExactEncodings.has(encoding);
var bodyBufferedBeforeDisconnectKey = Symbol("bodyBufferedBeforeDisconnect");
var bodyBufferedLengthBeforeDisconnectKey = Symbol("bodyBufferedLengthBeforeDisconnect");
var toBufferChunk = (chunk, encoding) => Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding ?? "utf8");
var isRecoverableDisconnectedIncoming = (incoming) => !(incoming instanceof Http2ServerRequest) && !!incoming.complete && !!incoming.readableAborted && typeof incoming.read === "function" && isByteExactEncoding(incoming.readableEncoding);
var readBodyBufferedBeforeDisconnect = (incoming, chunks) => {
  if (incoming.readableDidRead && !chunks || !isRecoverableDisconnectedIncoming(incoming)) return;
  const incomingWithRecovery = incoming;
  if (incomingWithRecovery[bodyBufferedBeforeDisconnectKey] !== void 0) return incomingWithRecovery[bodyBufferedBeforeDisconnectKey];
  let result;
  const errored = incoming.errored;
  if (errored && errored.code !== "ECONNRESET") result = errored;
  else if (incomingWithRecovery[bodyBufferedLengthBeforeDisconnectKey] !== void 0 && incoming.readableLength !== incomingWithRecovery[bodyBufferedLengthBeforeDisconnectKey]) result = newBodyUnusableError();
  else {
    const bodyChunks = chunks ?? [];
    let chunk;
    while ((chunk = incoming.read()) !== null) bodyChunks.push(toBufferChunk(chunk, incoming.readableEncoding));
    const buffer = bodyChunks.length === 1 ? bodyChunks[0] : Buffer.concat(bodyChunks);
    result = buffer;
    const contentLength = incoming.headers["content-length"];
    if (typeof contentLength === "string" && /^\d+$/.test(contentLength)) {
      const expectedLength = Number(contentLength);
      if (Number.isSafeInteger(expectedLength) && buffer.length !== expectedLength) result = newBodyUnusableError();
    }
  }
  incomingWithRecovery[bodyBufferedBeforeDisconnectKey] = result;
  return result;
};
var enqueueBufferedBody = (controller, buffered) => {
  if (buffered instanceof Error) {
    controller.error(buffered);
    return;
  }
  if (buffered.length > 0) controller.enqueue(buffered);
  controller.close();
};
var newRequestFromIncoming = (method, url, headers, incoming, abortController) => {
  const init = {
    method,
    headers,
    signal: abortController.signal
  };
  if (method === "TRACE") {
    init.method = "GET";
    const req = new Request$1(url, init);
    Object.defineProperty(req, "method", { get() {
      return "TRACE";
    } });
    return req;
  }
  if (!(method === "GET" || method === "HEAD")) if ("rawBody" in incoming && incoming.rawBody instanceof Buffer) init.body = new ReadableStream({ start(controller) {
    controller.enqueue(incoming.rawBody);
    controller.close();
  } });
  else if (incoming[wrapBodyStream]) {
    let reader;
    init.body = new ReadableStream({ async pull(controller) {
      try {
        if (!reader) {
          const buffered = readBodyBufferedBeforeDisconnect(incoming);
          if (buffered !== void 0) {
            enqueueBufferedBody(controller, buffered);
            return;
          }
        }
        reader ||= Readable.toWeb(incoming).getReader();
        const { done, value } = await reader.read();
        if (done) controller.close();
        else controller.enqueue(value);
      } catch (error2) {
        controller.error(error2);
      }
    } });
  } else {
    const buffered = readBodyBufferedBeforeDisconnect(incoming);
    if (buffered !== void 0) init.body = new ReadableStream({ start(controller) {
      enqueueBufferedBody(controller, buffered);
    } });
    else init.body = Readable.toWeb(incoming);
  }
  return new Request$1(url, init);
};
var getRequestCache = Symbol("getRequestCache");
var requestCache = Symbol("requestCache");
var incomingKey = Symbol("incomingKey");
var urlKey = Symbol("urlKey");
var methodKey = Symbol("methodKey");
var headersKey = Symbol("headersKey");
var abortControllerKey = Symbol("abortControllerKey");
var getAbortController = Symbol("getAbortController");
var abortRequest = Symbol("abortRequest");
var bodyBufferKey = Symbol("bodyBuffer");
var bodyReadPromiseKey = Symbol("bodyReadPromise");
var bodyConsumedDirectlyKey = Symbol("bodyConsumedDirectly");
var bodyLockReaderKey = Symbol("bodyLockReader");
var abortReasonKey = Symbol("abortReason");
var newBodyUnusableError = () => {
  return /* @__PURE__ */ new TypeError("Body is unusable");
};
var rejectBodyUnusable = () => {
  return Promise.reject(newBodyUnusableError());
};
var textDecoder = new TextDecoder();
var consumeBodyDirectOnce = (request) => {
  if (request[bodyConsumedDirectlyKey]) return rejectBodyUnusable();
  request[bodyConsumedDirectlyKey] = true;
};
var toArrayBuffer = (buf) => {
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
};
var contentType = (request) => {
  return (request[headersKey] ||= newHeadersFromIncoming(request[incomingKey])).get("content-type") || "";
};
var methodTokenRegExp = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var validateDirectReadMethod = (method) => {
  if (!methodTokenRegExp.test(method)) return /* @__PURE__ */ new TypeError(`'${method}' is not a valid HTTP method.`);
  const normalized = method.toUpperCase();
  if (normalized === "CONNECT" || normalized === "TRACK" || normalized === "TRACE" && method !== "TRACE") return /* @__PURE__ */ new TypeError(`'${method}' HTTP method is unsupported.`);
};
var readBodyWithFastPath = (request, method, fromBuffer) => {
  if (request[bodyConsumedDirectlyKey]) return rejectBodyUnusable();
  const methodName = request.method;
  if (methodName === "GET" || methodName === "HEAD") return request[getRequestCache]()[method]();
  const methodValidationError = validateDirectReadMethod(methodName);
  if (methodValidationError) return Promise.reject(methodValidationError);
  if (request[requestCache]) {
    if (methodName !== "TRACE") return request[requestCache][method]();
  }
  const alreadyUsedError = consumeBodyDirectOnce(request);
  if (alreadyUsedError) return alreadyUsedError;
  const raw = readRawBodyIfAvailable(request);
  if (raw) {
    const result = Promise.resolve(fromBuffer(raw, request));
    request[bodyBufferKey] = void 0;
    return result;
  }
  return readBodyDirect(request).then((buf) => {
    const result = fromBuffer(buf, request);
    request[bodyBufferKey] = void 0;
    return result;
  });
};
var readRawBodyIfAvailable = (request) => {
  const incoming = request[incomingKey];
  if ("rawBody" in incoming && incoming.rawBody instanceof Buffer) return incoming.rawBody;
};
var normalizeAbortError = (request, incoming) => {
  if (incoming.errored) return incoming.errored;
  const reason = request[abortReasonKey];
  if (reason !== void 0) return reason instanceof Error ? reason : new Error(String(reason));
  return /* @__PURE__ */ new Error("Client connection prematurely closed.");
};
var readBodyDirect = (request) => {
  if (request[bodyBufferKey]) return Promise.resolve(request[bodyBufferKey]);
  if (request[bodyReadPromiseKey]) return request[bodyReadPromiseKey];
  const incoming = request[incomingKey];
  if (incoming.readableDidRead) return rejectBodyUnusable();
  const buffered = readBodyBufferedBeforeDisconnect(incoming);
  if (buffered !== void 0) {
    if (buffered instanceof Error) return Promise.reject(buffered);
    request[bodyBufferKey] = buffered;
    return Promise.resolve(buffered);
  }
  const promise = new Promise((resolve, reject) => {
    const chunks = [];
    let settled = false;
    const finish = (callback) => {
      if (settled) return;
      settled = true;
      cleanup();
      callback();
    };
    const recoverCompleteBodyAfterDisconnect = (error2) => {
      const streamError = incoming.errored ?? error2;
      if (!isRecoverableDisconnectedIncoming(incoming) || streamError && streamError.code !== "ECONNRESET") return false;
      finish(() => {
        const recovered = readBodyBufferedBeforeDisconnect(incoming, chunks);
        if (recovered instanceof Error) reject(recovered);
        else if (recovered === void 0) reject(error2 ?? normalizeAbortError(request, incoming));
        else {
          request[bodyBufferKey] = recovered;
          resolve(recovered);
        }
      });
      return true;
    };
    const onData = (chunk) => {
      chunks.push(toBufferChunk(chunk, incoming.readableEncoding));
    };
    const onEnd = () => {
      finish(() => {
        const buffer = chunks.length === 1 ? chunks[0] : Buffer.concat(chunks);
        request[bodyBufferKey] = buffer;
        resolve(buffer);
      });
    };
    const onError = (error2) => {
      if (recoverCompleteBodyAfterDisconnect(error2)) return;
      finish(() => {
        reject(error2);
      });
    };
    const onClose = () => {
      if (incoming.readableEnded) {
        onEnd();
        return;
      }
      if (recoverCompleteBodyAfterDisconnect()) return;
      finish(() => {
        reject(normalizeAbortError(request, incoming));
      });
    };
    const cleanup = () => {
      incoming.off("data", onData);
      incoming.off("end", onEnd);
      incoming.off("error", onError);
      incoming.off("close", onClose);
      request[bodyReadPromiseKey] = void 0;
    };
    incoming.on("data", onData);
    incoming.on("end", onEnd);
    incoming.on("error", onError);
    incoming.on("close", onClose);
    queueMicrotask(() => {
      if (settled) return;
      if (incoming.readableEnded) onEnd();
      else if (incoming.errored) onError(incoming.errored);
      else if (incoming.destroyed) onClose();
    });
  });
  request[bodyReadPromiseKey] = promise;
  return promise;
};
var requestPrototype = {
  get method() {
    return this[methodKey];
  },
  get url() {
    return this[urlKey];
  },
  get headers() {
    return this[headersKey] ||= newHeadersFromIncoming(this[incomingKey]);
  },
  [abortRequest](reason) {
    if (this[abortReasonKey] === void 0) this[abortReasonKey] = reason;
    const abortController = this[abortControllerKey];
    if (abortController && !abortController.signal.aborted) abortController.abort(reason);
  },
  [getAbortController]() {
    this[abortControllerKey] ||= new AbortController();
    if (this[abortReasonKey] !== void 0 && !this[abortControllerKey].signal.aborted) this[abortControllerKey].abort(this[abortReasonKey]);
    return this[abortControllerKey];
  },
  [getRequestCache]() {
    const abortController = this[getAbortController]();
    if (this[requestCache]) return this[requestCache];
    const method = this.method;
    if (this[bodyConsumedDirectlyKey] && !(method === "GET" || method === "HEAD")) {
      this[bodyBufferKey] = void 0;
      const init = {
        method: method === "TRACE" ? "GET" : method,
        headers: this.headers,
        signal: abortController.signal
      };
      if (method !== "TRACE") {
        init.body = new ReadableStream({ start(c) {
          c.close();
        } });
        init.duplex = "half";
      }
      const req = new Request$1(this[urlKey], init);
      if (method === "TRACE") Object.defineProperty(req, "method", { get() {
        return "TRACE";
      } });
      return this[requestCache] = req;
    }
    return this[requestCache] = newRequestFromIncoming(this.method, this[urlKey], this.headers, this[incomingKey], abortController);
  },
  get body() {
    if (!this[bodyConsumedDirectlyKey]) return this[getRequestCache]().body;
    const request = this[getRequestCache]();
    if (!this[bodyLockReaderKey] && request.body) this[bodyLockReaderKey] = request.body.getReader();
    return request.body;
  },
  get bodyUsed() {
    if (this[bodyConsumedDirectlyKey]) return true;
    if (this[requestCache]) return this[requestCache].bodyUsed;
    return false;
  }
};
Object.defineProperty(requestPrototype, "signal", { get() {
  return this[getAbortController]().signal;
} });
[
  "cache",
  "credentials",
  "destination",
  "duplex",
  "integrity",
  "mode",
  "redirect",
  "referrer",
  "referrerPolicy",
  "keepalive"
].forEach((k) => {
  Object.defineProperty(requestPrototype, k, { get() {
    return this[getRequestCache]()[k];
  } });
});
["clone", "formData"].forEach((k) => {
  Object.defineProperty(requestPrototype, k, { value: function() {
    if (this[bodyConsumedDirectlyKey]) {
      if (k === "clone") throw newBodyUnusableError();
      return rejectBodyUnusable();
    }
    return this[getRequestCache]()[k]();
  } });
});
Object.defineProperty(requestPrototype, "text", { value: function() {
  return readBodyWithFastPath(this, "text", (buf) => textDecoder.decode(buf));
} });
Object.defineProperty(requestPrototype, "arrayBuffer", { value: function() {
  return readBodyWithFastPath(this, "arrayBuffer", (buf) => toArrayBuffer(buf));
} });
Object.defineProperty(requestPrototype, "blob", { value: function() {
  return readBodyWithFastPath(this, "blob", (buf, request) => {
    const type = contentType(request);
    const init = type ? { headers: { "content-type": type } } : void 0;
    return new Response(buf, init).blob();
  });
} });
Object.defineProperty(requestPrototype, "bytes", { value: function() {
  return this.arrayBuffer().then((buf) => new Uint8Array(buf));
} });
Object.defineProperty(requestPrototype, "json", { value: function() {
  if (this[bodyConsumedDirectlyKey]) return rejectBodyUnusable();
  return this.text().then(JSON.parse);
} });
Object.defineProperty(requestPrototype, Symbol.for("nodejs.util.inspect.custom"), { value: function(depth, options, inspectFn) {
  return `Request (lightweight) ${inspectFn({
    method: this.method,
    url: this.url,
    headers: this.headers,
    nativeRequest: this[requestCache]
  }, {
    ...options,
    depth: depth == null ? null : depth - 1
  })}`;
} });
Object.setPrototypeOf(requestPrototype, Request$1.prototype);
var defaultContentType = "text/plain; charset=UTF-8";
var responseCache = Symbol("responseCache");
var getResponseCache = Symbol("getResponseCache");
var cacheKey = Symbol("cache");
var GlobalResponse = global.Response;
var Response$1 = class Response$12 {
  #body;
  #init;
  static [Symbol.hasInstance](instance) {
    if (this === Response$12) return instance instanceof GlobalResponse || Function.prototype[Symbol.hasInstance].call(this, instance);
    return Function.prototype[Symbol.hasInstance].call(this, instance);
  }
  [getResponseCache]() {
    const cache = this[cacheKey];
    const liveHeaders = cache && cache[2] instanceof Headers ? cache[2] : void 0;
    delete this[cacheKey];
    return this[responseCache] ||= new GlobalResponse(this.#body, liveHeaders ? {
      status: this.#init?.status,
      statusText: this.#init?.statusText,
      headers: liveHeaders
    } : this.#init);
  }
  constructor(body, init) {
    let headers;
    this.#body = body;
    if (init instanceof GlobalResponse) {
      const cachedGlobalResponse = init[responseCache];
      if (cachedGlobalResponse) {
        this.#init = cachedGlobalResponse;
        this[getResponseCache]();
        return;
      }
      this.#init = #init in init ? init.#init : init;
      headers = new Headers(init.headers);
    } else this.#init = init;
    if (body == null || typeof body === "string" || typeof body?.getReader !== "undefined" || body instanceof Blob || body instanceof Uint8Array) this[cacheKey] = [
      init?.status || 200,
      body ?? null,
      headers || init?.headers
    ];
  }
  get headers() {
    const cache = this[cacheKey];
    if (cache) {
      if (!(cache[2] instanceof Headers)) cache[2] = new Headers(cache[2] || (cache[1] === null ? void 0 : { "content-type": defaultContentType }));
      return cache[2];
    }
    return this[getResponseCache]().headers;
  }
  get status() {
    return this[cacheKey]?.[0] ?? this[getResponseCache]().status;
  }
  get ok() {
    const status = this.status;
    return status >= 200 && status < 300;
  }
};
[
  "body",
  "bodyUsed",
  "redirected",
  "statusText",
  "trailers",
  "type",
  "url"
].forEach((k) => {
  Object.defineProperty(Response$1.prototype, k, { get() {
    return this[getResponseCache]()[k];
  } });
});
[
  "arrayBuffer",
  "blob",
  "bytes",
  "clone",
  "formData",
  "json",
  "text"
].forEach((k) => {
  Object.defineProperty(Response$1.prototype, k, { value: function() {
    return this[getResponseCache]()[k]();
  } });
});
Object.defineProperty(Response$1.prototype, Symbol.for("nodejs.util.inspect.custom"), { value: function(depth, options, inspectFn) {
  return `Response (lightweight) ${inspectFn({
    status: this.status,
    headers: this.headers,
    ok: this.ok,
    nativeResponse: this[responseCache]
  }, {
    ...options,
    depth: depth == null ? null : depth - 1
  })}`;
} });
Object.setPrototypeOf(Response$1, GlobalResponse);
Object.setPrototypeOf(Response$1.prototype, GlobalResponse.prototype);
var validRedirectUrl = /^https?:\/\/[!#-;=?-[\]_a-z~A-Z]+$/;
var parseRedirectUrl = (url) => {
  if (url instanceof URL) return url.href;
  if (validRedirectUrl.test(url)) return url;
  return new URL(url).href;
};
var validRedirectStatuses = /* @__PURE__ */ new Set([
  301,
  302,
  303,
  307,
  308
]);
Object.defineProperty(Response$1, "redirect", {
  value: function redirect(url, status = 302) {
    if (!validRedirectStatuses.has(status)) throw new RangeError("Invalid status code");
    return new Response$1(null, {
      status,
      headers: { location: parseRedirectUrl(url) }
    });
  },
  writable: true,
  configurable: true
});
Object.defineProperty(Response$1, "json", {
  value: function json(data, init) {
    const body = JSON.stringify(data);
    if (body === void 0) throw new TypeError("The data is not JSON serializable");
    const initHeaders = init?.headers;
    let headers;
    if (initHeaders) {
      headers = new Headers(initHeaders);
      if (!headers.has("content-type")) headers.set("content-type", "application/json");
    } else headers = { "content-type": "application/json" };
    return new Response$1(body, {
      status: init?.status ?? 200,
      statusText: init?.statusText,
      headers
    });
  },
  writable: true,
  configurable: true
});
var outgoingEnded = Symbol("outgoingEnded");
var incomingDraining = Symbol("incomingDraining");
var MAX_DRAIN_BYTES = 64 * 1024 * 1024;
var CloseEvent = globalThis.CloseEvent ?? class extends Event {
  #eventInitDict;
  constructor(type, eventInitDict = {}) {
    super(type, eventInitDict);
    this.#eventInitDict = eventInitDict;
  }
  get wasClean() {
    return this.#eventInitDict.wasClean ?? false;
  }
  get code() {
    return this.#eventInitDict.code ?? 0;
  }
  get reason() {
    return this.#eventInitDict.reason ?? "";
  }
};
var ErrorEvent = globalThis.ErrorEvent ?? class extends Event {
  #eventInitDict;
  constructor(type, eventInitDict = {}) {
    super(type, eventInitDict);
    this.#eventInitDict = eventInitDict;
  }
  get message() {
    return this.#eventInitDict.message ?? "";
  }
  get filename() {
    return this.#eventInitDict.filename ?? "";
  }
  get lineno() {
    return this.#eventInitDict.lineno ?? 0;
  }
  get colno() {
    return this.#eventInitDict.colno ?? 0;
  }
  get error() {
    return this.#eventInitDict.error ?? null;
  }
};
var generateConnectionSymbol = () => Symbol("connection");
var CONNECTION_SYMBOL_KEY = Symbol("CONNECTION_SYMBOL_KEY");
var WAIT_FOR_WEBSOCKET_SYMBOL = Symbol("WAIT_FOR_WEBSOCKET_SYMBOL");
var upgradeWebSocket = defineWebSocketHelper(async (c, events2, options) => {
  if (c.req.header("upgrade")?.toLowerCase() !== "websocket") return;
  const env = c.env;
  const waitForWebSocket = env[WAIT_FOR_WEBSOCKET_SYMBOL];
  if (!waitForWebSocket || !env.incoming) return new Response(null, { status: 500 });
  const connectionSymbol = generateConnectionSymbol();
  env[CONNECTION_SYMBOL_KEY] = connectionSymbol;
  (async () => {
    let ws;
    try {
      ws = await waitForWebSocket(env.incoming, connectionSymbol);
    } catch {
      return;
    }
    const messagesReceivedInStarting = [];
    const bufferMessage = (data, isBinary) => {
      messagesReceivedInStarting.push([data, isBinary]);
    };
    ws.on("message", bufferMessage);
    const ctx = {
      binaryType: "arraybuffer",
      close(code, reason) {
        ws.close(code, reason);
      },
      protocol: ws.protocol,
      raw: ws,
      get readyState() {
        return ws.readyState;
      },
      send(source, opts) {
        ws.send(source, { compress: opts?.compress });
      },
      url: new URL(c.req.url)
    };
    try {
      events2?.onOpen?.(new Event("open"), ctx);
    } catch (e) {
      (options?.onError ?? console.error)(e);
    }
    const handleMessage = (data, isBinary) => {
      const datas = Array.isArray(data) ? data : [data];
      for (const data2 of datas) try {
        events2?.onMessage?.(new MessageEvent("message", { data: isBinary ? data2 instanceof ArrayBuffer ? data2 : data2.buffer.slice(data2.byteOffset, data2.byteOffset + data2.byteLength) : typeof data2 === "string" ? data2 : Buffer.from(data2).toString("utf-8") }), ctx);
      } catch (e) {
        (options?.onError ?? console.error)(e);
      }
    };
    ws.off("message", bufferMessage);
    for (const message of messagesReceivedInStarting) handleMessage(...message);
    ws.on("message", (data, isBinary) => {
      handleMessage(data, isBinary);
    });
    ws.on("close", (code, reason) => {
      try {
        events2?.onClose?.(new CloseEvent("close", {
          code,
          reason: reason.toString()
        }), ctx);
      } catch (e) {
        (options?.onError ?? console.error)(e);
      }
    });
    ws.on("error", (error2) => {
      try {
        events2?.onError?.(new ErrorEvent("error", { error: error2 }), ctx);
      } catch (e) {
        (options?.onError ?? console.error)(e);
      }
    });
  })();
  return new Response();
});

// node_modules/@modelcontextprotocol/sdk/dist/esm/shared/mediaType.js
var import_content_type = __toESM(require_content_type(), 1);

// node_modules/@modelcontextprotocol/sdk/dist/esm/server/requestBody.js
var DEFAULT_MAX_REQUEST_BODY_SIZE = 4 * 1024 * 1024;

// node_modules/@modelcontextprotocol/sdk/dist/esm/server/sseKeepAlive.js
var MAX_TIMER_DELAY_MS = 2 ** 31 - 1;

// node_modules/zod/v4/core/core.js
var NEVER = Object.freeze({
  status: "aborted"
});
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer3, params) {
  function init(inst, def) {
    var _a;
    Object.defineProperty(inst, "_zod", {
      value: inst._zod ?? {},
      enumerable: false
    });
    (_a = inst._zod).traits ?? (_a.traits = /* @__PURE__ */ new Set());
    inst._zod.traits.add(name);
    initializer3(inst, def);
    for (const k in _.prototype) {
      if (!(k in inst))
        Object.defineProperty(inst, k, { value: _.prototype[k].bind(inst) });
    }
    inst._zod.constr = _;
    inst._zod.def = def;
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition() : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
var globalConfig = {};
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  merge: () => merge,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  required: () => required,
  stringifyPrimitive: () => stringifyPrimitive,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error();
}
function assert(_) {
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
function defineLazy(object2, key, getter) {
  const set = false;
  Object.defineProperty(object2, key, {
    get() {
      if (!set) {
        const value = getter();
        object2[key] = value;
        return value;
      }
      throw new Error("cached value already set");
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function getElementAtPath(obj, path29) {
  if (!path29)
    return obj;
  return path29.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[Math.floor(Math.random() * chars.length)];
  }
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
var captureStackTrace = Error.captureStackTrace ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = cached(() => {
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const newShape = {};
  const currDef = schema._zod.def;
  for (const key in mask) {
    if (!(key in currDef.shape)) {
      throw new Error(`Unrecognized key: "${key}"`);
    }
    if (!mask[key])
      continue;
    newShape[key] = currDef.shape[key];
  }
  return clone(schema, {
    ...schema._zod.def,
    shape: newShape,
    checks: []
  });
}
function omit(schema, mask) {
  const newShape = { ...schema._zod.def.shape };
  const currDef = schema._zod.def;
  for (const key in mask) {
    if (!(key in currDef.shape)) {
      throw new Error(`Unrecognized key: "${key}"`);
    }
    if (!mask[key])
      continue;
    delete newShape[key];
  }
  return clone(schema, {
    ...schema._zod.def,
    shape: newShape,
    checks: []
  });
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const def = {
    ...schema._zod.def,
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    checks: []
    // delete existing checks
  };
  return clone(schema, def);
}
function merge(a, b) {
  return clone(a, {
    ...a._zod.def,
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    catchall: b._zod.def.catchall,
    checks: []
    // delete existing checks
  });
}
function partial(Class2, schema, mask) {
  const oldShape = schema._zod.def.shape;
  const shape = { ...oldShape };
  if (mask) {
    for (const key in mask) {
      if (!(key in oldShape)) {
        throw new Error(`Unrecognized key: "${key}"`);
      }
      if (!mask[key])
        continue;
      shape[key] = Class2 ? new Class2({
        type: "optional",
        innerType: oldShape[key]
      }) : oldShape[key];
    }
  } else {
    for (const key in oldShape) {
      shape[key] = Class2 ? new Class2({
        type: "optional",
        innerType: oldShape[key]
      }) : oldShape[key];
    }
  }
  return clone(schema, {
    ...schema._zod.def,
    shape,
    checks: []
  });
}
function required(Class2, schema, mask) {
  const oldShape = schema._zod.def.shape;
  const shape = { ...oldShape };
  if (mask) {
    for (const key in mask) {
      if (!(key in shape)) {
        throw new Error(`Unrecognized key: "${key}"`);
      }
      if (!mask[key])
        continue;
      shape[key] = new Class2({
        type: "nonoptional",
        innerType: oldShape[key]
      });
    }
  } else {
    for (const key in oldShape) {
      shape[key] = new Class2({
        type: "nonoptional",
        innerType: oldShape[key]
      });
    }
  }
  return clone(schema, {
    ...schema._zod.def,
    shape,
    // optional: [],
    checks: []
  });
}
function aborted(x, startIndex = 0) {
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true)
      return true;
  }
  return false;
}
function prefixIssues(path29, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path29);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config2) {
  const full = { ...iss, path: iss.path ?? [] };
  if (!iss.message) {
    const message = unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
    full.message = message;
  }
  delete full.inst;
  delete full.continue;
  if (!ctx?.reportInput) {
    delete full.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    return Number.isNaN(Number.parseInt(k, 10));
  }).map((el) => el[1]);
}
var Class = class {
  constructor(..._args) {
  }
};

// node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  Object.defineProperty(inst, "message", {
    get() {
      return JSON.stringify(def, jsonStringifyReplacer, 2);
    },
    enumerable: true
    // configurable: false,
  });
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error2.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error2, _mapper) {
  const mapper = _mapper || function(issue2) {
    return issue2.message;
  };
  const fieldErrors = { _errors: [] };
  const processError = (error3) => {
    for (const issue2 of error3.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues });
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues });
      } else if (issue2.path.length === 0) {
        fieldErrors._errors.push(mapper(issue2));
      } else {
        let curr = fieldErrors;
        let i = 0;
        while (i < issue2.path.length) {
          const el = issue2.path[i];
          const terminal = i === issue2.path.length - 1;
          if (!terminal) {
            curr[el] = curr[el] || { _errors: [] };
          } else {
            curr[el] = curr[el] || { _errors: [] };
            curr[el]._errors.push(mapper(issue2));
          }
          curr = curr[el];
          i++;
        }
      }
    }
  };
  processError(error2);
  return fieldErrors;
}

// node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? Object.assign(_ctx, { async: false }) : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);

// node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][^\s-]{8,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var hostname = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;
var e164 = /^\+(?:[0-9]){6,14}[0-9]$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time3 = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-]\\d{2}:\\d{2})`);
  const timeRegex2 = `${time3}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex2})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^\d+$/;
var number = /^-?\d+(?:\.\d+)?/i;
var boolean = /true|false/i;
var _null = /null/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    var _a;
    (_a = inst2._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inst
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const curr = inst2._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst2._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const curr = inst2._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst2._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join("\n"));
  }
};

// node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 0,
  patch: 0
};

// node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      let isAborted2 = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted2) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted2)
              isAborted2 = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted2)
            isAborted2 = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    inst._zod.run = (payload, ctx) => {
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  inst["~standard"] = {
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  };
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const orig = payload.value;
      const url = new URL(orig);
      const href = url.href;
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (!orig.endsWith("/") && href.endsWith("/")) {
        payload.value = href.slice(0, -1);
      } else {
        payload.value = href;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = `ipv4`;
  });
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = `ipv6`;
  });
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const [address, prefix] = payload.value.split("/");
    try {
      if (!prefix)
        throw new Error();
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error();
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error();
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    inst2._zod.bag.contentEncoding = "base64";
  });
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base642 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base642.padEnd(Math.ceil(base642.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    inst2._zod.bag.contentEncoding = "base64url";
  });
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handleObjectResult(result, final, key) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(key, result.issues));
  }
  final.value[key] = result.value;
}
function handleOptionalObjectResult(result, final, key, input) {
  if (result.issues.length) {
    if (input[key] === void 0) {
      if (key in input) {
        final.value[key] = void 0;
      } else {
        final.value[key] = result.value;
      }
    } else {
      final.issues.push(...prefixIssues(key, result.issues));
    }
  } else if (result.value === void 0) {
    if (key in input)
      final.value[key] = void 0;
  } else {
    final.value[key] = result.value;
  }
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const _normalized = cached(() => {
    const keys = Object.keys(def.shape);
    for (const k of keys) {
      if (!(def.shape[k] instanceof $ZodType)) {
        throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
      }
    }
    const okeys = optionalKeys(def.shape);
    return {
      shape: def.shape,
      keys,
      keySet: new Set(keys),
      numKeys: keys.length,
      optionalKeys: new Set(okeys)
    };
  });
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = /* @__PURE__ */ new Set());
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {}`);
    for (const key of normalized.keys) {
      if (normalized.optionalKeys.has(key)) {
        const id = ids[key];
        doc.write(`const ${id} = ${parseStr(key)};`);
        const k = esc(key);
        doc.write(`
        if (${id}.issues.length) {
          if (input[${k}] === undefined) {
            if (${k} in input) {
              newResult[${k}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${id}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${k}, ...iss.path] : [${k}],
              }))
            );
          }
        } else if (${id}.value === undefined) {
          if (${k} in input) newResult[${k}] = undefined;
        } else {
          newResult[${k}] = ${id}.value;
        }
        `);
      } else {
        const id = ids[key];
        doc.write(`const ${id} = ${parseStr(key)};`);
        doc.write(`
          if (${id}.issues.length) payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${esc(key)}, ...iss.path] : [${esc(key)}]
          })));`);
        doc.write(`newResult[${esc(key)}] = ${id}.value`);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
    } else {
      payload.value = {};
      const shape = value.shape;
      for (const key of value.keys) {
        const el = shape[key];
        const r = el._zod.run({ value: input[key], issues: [] }, ctx);
        const isOptional = el._zod.optin === "optional" && el._zod.optout === "optional";
        if (r instanceof Promise) {
          proms.push(r.then((r2) => isOptional ? handleOptionalObjectResult(r2, payload, key, input) : handleObjectResult(r2, payload, key)));
        } else if (isOptional) {
          handleOptionalObjectResult(r, payload, key, input);
        } else {
          handleObjectResult(r, payload, key);
        }
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    const unrecognized = [];
    const keySet = value.keySet;
    const _catchall = catchall._zod;
    const t = _catchall.def.type;
    for (const key of Object.keys(input)) {
      if (keySet.has(key))
        continue;
      if (t === "never") {
        unrecognized.push(key);
        continue;
      }
      const r = _catchall.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handleObjectResult(r2, payload, key)));
      } else {
        handleObjectResult(r, payload, key);
      }
    }
    if (unrecognized.length) {
      payload.issues.push({
        code: "unrecognized_keys",
        keys: unrecognized,
        input,
        inst
      });
    }
    if (!proms.length)
      return payload;
    return Promise.all(proms).then(() => {
      return payload;
    });
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return void 0;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazy(inst._zod, "propValues", () => {
    const propValues = {};
    for (const option of def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
      for (const [k, v] of Object.entries(pv)) {
        if (!propValues[k])
          propValues[k] = /* @__PURE__ */ new Set();
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    return propValues;
  });
  const disc = cached(() => {
    const opts = def.options;
    const map = /* @__PURE__ */ new Map();
    for (const o of opts) {
      const values = o._zod.propValues[def.discriminator];
      if (!values || values.size === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(o)}"`);
      for (const v of values) {
        if (map.has(v)) {
          throw new Error(`Duplicate discriminator value "${String(v)}"`);
        }
        map.set(v, o);
      }
    }
    return map;
  });
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const opt = disc.value.get(input?.[def.discriminator]);
    if (opt) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback) {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  if (left.issues.length) {
    result.issues.push(...left.issues);
  }
  if (right.issues.length) {
    result.issues.push(...right.issues);
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    if (def.keyType._zod.values) {
      const values = def.keyType._zod.values;
      payload.value = {};
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[key] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[key] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!values.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        if (keyResult.issues.length) {
          payload.issues.push({
            origin: "record",
            code: "invalid_key",
            issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
            input: key,
            path: [key],
            inst
          });
          payload.value[keyResult.value] = keyResult.value;
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[keyResult.value] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  inst._zod.values = new Set(values);
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (inst._zod.values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.values = new Set(def.values);
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? o.toString() : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (inst._zod.values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const _out = def.transform(payload.value, payload);
    if (_ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, void 0]) : void 0;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => {
        payload.value = result2.value;
        if (result2.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result2.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  inst._zod.parse = (payload, ctx) => {
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def, ctx));
    }
    return handlePipeResult(left, def, ctx);
  };
});
function handlePipeResult(left, def, ctx) {
  if (aborted(left)) {
    return left;
  }
  return def.out._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}

// node_modules/zod/v4/locales/en.js
var parsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "NaN" : "number";
    }
    case "object": {
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
        return data.constructor.name;
      }
    }
  }
  return t;
};
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const Nouns = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Invalid input: expected ${issue2.expected}, received ${parsedType(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}

// node_modules/zod/v4/core/registries.js
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new Map();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      if (this._idmap.has(meta.id)) {
        throw new Error(`ID ${meta.id} already exists in the registry`);
      }
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new Map();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      return { ...pm, ...this._map.get(schema) };
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
var globalRegistry = /* @__PURE__ */ registry();

// node_modules/zod/v4/core/api.js
function _string(Class2, params) {
  return new Class2({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class2, params) {
  return new Class2({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
function _custom(Class2, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
function _refine(Class2, fn, _params) {
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}

// node_modules/zod/v4/classic/iso.js
var iso_exports = {};
__export(iso_exports, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date2,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
      // enumerable: false,
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
      // enumerable: false,
    },
    addIssue: {
      value: (issue2) => inst.issues.push(issue2)
      // enumerable: false,
    },
    addIssues: {
      value: (issues2) => inst.issues.push(...issues2)
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
      // enumerable: false,
    }
  });
};
var ZodError = $constructor("ZodError", initializer2);
var ZodRealError = $constructor("ZodError", initializer2, {
  Parent: Error
});

// node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);

// node_modules/zod/v4/classic/schemas.js
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  inst.def = def;
  Object.defineProperty(inst, "_def", { value: def });
  inst.check = (...checks) => {
    return inst.clone(
      {
        ...def,
        checks: [
          ...def.checks ?? [],
          ...checks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }
      // { parent: true }
    );
  };
  inst.clone = (def2, params) => clone(inst, def2, params);
  inst.brand = () => inst;
  inst.register = ((reg, meta) => {
    reg.add(inst, meta);
    return inst;
  });
  inst.parse = (data, params) => parse(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.refine = (check2, params) => inst.check(refine(check2, params));
  inst.superRefine = (refinement) => inst.check(superRefine(refinement));
  inst.overwrite = (fn) => inst.check(_overwrite(fn));
  inst.optional = () => optional2(inst);
  inst.nullable = () => nullable(inst);
  inst.nullish = () => optional2(nullable(inst));
  inst.nonoptional = (params) => nonoptional(inst, params);
  inst.array = () => array(inst);
  inst.or = (arg) => union([inst, arg]);
  inst.and = (arg) => intersection(inst, arg);
  inst.transform = (tx) => pipe(inst, transform(tx));
  inst.default = (def2) => _default(inst, def2);
  inst.prefault = (def2) => prefault(inst, def2);
  inst.catch = (params) => _catch(inst, params);
  inst.pipe = (target) => pipe(inst, target);
  inst.readonly = () => readonly(inst);
  inst.describe = (description) => {
    const cl = inst.clone();
    globalRegistry.add(cl, { description });
    return cl;
  };
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  inst.meta = (...args) => {
    if (args.length === 0) {
      return globalRegistry.get(inst);
    }
    const cl = inst.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  };
  inst.isOptional = () => inst.safeParse(void 0).success;
  inst.isNullable = () => inst.safeParse(null).success;
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  inst.regex = (...args) => inst.check(_regex(...args));
  inst.includes = (...args) => inst.check(_includes(...args));
  inst.startsWith = (...args) => inst.check(_startsWith(...args));
  inst.endsWith = (...args) => inst.check(_endsWith(...args));
  inst.min = (...args) => inst.check(_minLength(...args));
  inst.max = (...args) => inst.check(_maxLength(...args));
  inst.length = (...args) => inst.check(_length(...args));
  inst.nonempty = (...args) => inst.check(_minLength(1, ...args));
  inst.lowercase = (params) => inst.check(_lowercase(params));
  inst.uppercase = (params) => inst.check(_uppercase(params));
  inst.trim = () => inst.check(_trim());
  inst.normalize = (...args) => inst.check(_normalize(...args));
  inst.toLowerCase = () => inst.check(_toLowerCase());
  inst.toUpperCase = () => inst.check(_toUpperCase());
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst.gt = (value, params) => inst.check(_gt(value, params));
  inst.gte = (value, params) => inst.check(_gte(value, params));
  inst.min = (value, params) => inst.check(_gte(value, params));
  inst.lt = (value, params) => inst.check(_lt(value, params));
  inst.lte = (value, params) => inst.check(_lte(value, params));
  inst.max = (value, params) => inst.check(_lte(value, params));
  inst.int = (params) => inst.check(int(params));
  inst.safe = (params) => inst.check(int(params));
  inst.positive = (params) => inst.check(_gt(0, params));
  inst.nonnegative = (params) => inst.check(_gte(0, params));
  inst.negative = (params) => inst.check(_lt(0, params));
  inst.nonpositive = (params) => inst.check(_lte(0, params));
  inst.multipleOf = (value, params) => inst.check(_multipleOf(value, params));
  inst.step = (value, params) => inst.check(_multipleOf(value, params));
  inst.finite = () => inst;
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst.element = def.element;
  inst.min = (minLength, params) => inst.check(_minLength(minLength, params));
  inst.nonempty = (params) => inst.check(_minLength(1, params));
  inst.max = (maxLength, params) => inst.check(_maxLength(maxLength, params));
  inst.length = (len, params) => inst.check(_length(len, params));
  inst.unwrap = () => inst.element;
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObject.init(inst, def);
  ZodType.init(inst, def);
  util_exports.defineLazy(inst, "shape", () => def.shape);
  inst.keyof = () => _enum(Object.keys(inst._zod.def.shape));
  inst.catchall = (catchall) => inst.clone({ ...inst._zod.def, catchall });
  inst.passthrough = () => inst.clone({ ...inst._zod.def, catchall: unknown() });
  inst.loose = () => inst.clone({ ...inst._zod.def, catchall: unknown() });
  inst.strict = () => inst.clone({ ...inst._zod.def, catchall: never() });
  inst.strip = () => inst.clone({ ...inst._zod.def, catchall: void 0 });
  inst.extend = (incoming) => {
    return util_exports.extend(inst, incoming);
  };
  inst.merge = (other) => util_exports.merge(inst, other);
  inst.pick = (mask) => util_exports.pick(inst, mask);
  inst.omit = (mask) => util_exports.omit(inst, mask);
  inst.partial = (...args) => util_exports.partial(ZodOptional, inst, args[0]);
  inst.required = (...args) => util_exports.required(ZodNonOptional, inst, args[0]);
});
function object(shape, params) {
  const def = {
    type: "object",
    get shape() {
      util_exports.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    ...util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    get shape() {
      util_exports.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    catchall: unknown(),
    ...util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(util_exports.issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        _issue.continue ?? (_issue.continue = true);
        payload.issues.push(util_exports.issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional2(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
});
function check(fn) {
  const ch = new $ZodCheck({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn) {
  const ch = check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(util_exports.issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(util_exports.issue(_issue));
      }
    };
    return fn(payload.value, payload);
  });
  return ch;
}
function preprocess(fn, schema) {
  return pipe(transform(fn), schema);
}

// node_modules/zod/v4/classic/external.js
config(en_default());

// node_modules/@modelcontextprotocol/sdk/dist/esm/types.js
var RELATED_TASK_META_KEY = "io.modelcontextprotocol/related-task";
var JSONRPC_VERSION = "2.0";
var AssertObjectSchema = custom((v) => v !== null && (typeof v === "object" || typeof v === "function"));
var ProgressTokenSchema = union([string2(), number2().int()]);
var CursorSchema = string2();
var TaskCreationParamsSchema = looseObject({
  /**
   * Requested duration in milliseconds to retain task from creation.
   */
  ttl: number2().optional(),
  /**
   * Time in milliseconds to wait between task status requests.
   */
  pollInterval: number2().optional()
});
var TaskMetadataSchema = object({
  ttl: number2().optional()
});
var RelatedTaskMetadataSchema = object({
  taskId: string2()
});
var RequestMetaSchema = looseObject({
  /**
   * If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.
   */
  progressToken: ProgressTokenSchema.optional(),
  /**
   * If specified, this request is related to the provided task.
   */
  [RELATED_TASK_META_KEY]: RelatedTaskMetadataSchema.optional()
});
var BaseRequestParamsSchema = object({
  /**
   * See [General fields: `_meta`](/specification/draft/basic/index#meta) for notes on `_meta` usage.
   */
  _meta: RequestMetaSchema.optional()
});
var TaskAugmentedRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * If specified, the caller is requesting task-augmented execution for this request.
   * The request will return a CreateTaskResult immediately, and the actual result can be
   * retrieved later via tasks/result.
   *
   * Task augmentation is subject to capability negotiation - receivers MUST declare support
   * for task augmentation of specific request types in their capabilities.
   */
  task: TaskMetadataSchema.optional()
});
var RequestSchema = object({
  method: string2(),
  params: BaseRequestParamsSchema.loose().optional()
});
var NotificationsParamsSchema = object({
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: RequestMetaSchema.optional()
});
var NotificationSchema = object({
  method: string2(),
  params: NotificationsParamsSchema.loose().optional()
});
var ResultSchema = looseObject({
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: RequestMetaSchema.optional()
});
var RequestIdSchema = union([string2(), number2().int()]);
var JSONRPCRequestSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  id: RequestIdSchema,
  ...RequestSchema.shape
}).strict();
var JSONRPCNotificationSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  ...NotificationSchema.shape
}).strict();
var JSONRPCResultResponseSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  id: RequestIdSchema,
  result: ResultSchema
}).strict();
var ErrorCode;
(function(ErrorCode2) {
  ErrorCode2[ErrorCode2["ConnectionClosed"] = -32e3] = "ConnectionClosed";
  ErrorCode2[ErrorCode2["RequestTimeout"] = -32001] = "RequestTimeout";
  ErrorCode2[ErrorCode2["ParseError"] = -32700] = "ParseError";
  ErrorCode2[ErrorCode2["InvalidRequest"] = -32600] = "InvalidRequest";
  ErrorCode2[ErrorCode2["MethodNotFound"] = -32601] = "MethodNotFound";
  ErrorCode2[ErrorCode2["InvalidParams"] = -32602] = "InvalidParams";
  ErrorCode2[ErrorCode2["InternalError"] = -32603] = "InternalError";
  ErrorCode2[ErrorCode2["UrlElicitationRequired"] = -32042] = "UrlElicitationRequired";
})(ErrorCode || (ErrorCode = {}));
var JSONRPCErrorResponseSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  id: RequestIdSchema.optional(),
  error: object({
    /**
     * The error type that occurred.
     */
    code: number2().int(),
    /**
     * A short description of the error. The message SHOULD be limited to a concise single sentence.
     */
    message: string2(),
    /**
     * Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).
     */
    data: unknown().optional()
  })
}).strict();
var JSONRPCMessageSchema = union([
  JSONRPCRequestSchema,
  JSONRPCNotificationSchema,
  JSONRPCResultResponseSchema,
  JSONRPCErrorResponseSchema
]);
var JSONRPCResponseSchema = union([JSONRPCResultResponseSchema, JSONRPCErrorResponseSchema]);
var EmptyResultSchema = ResultSchema.strict();
var CancelledNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The ID of the request to cancel.
   *
   * This MUST correspond to the ID of a request previously issued in the same direction.
   */
  requestId: RequestIdSchema.optional(),
  /**
   * An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.
   */
  reason: string2().optional()
});
var CancelledNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/cancelled"),
  params: CancelledNotificationParamsSchema
});
var IconSchema = object({
  /**
   * URL or data URI for the icon.
   */
  src: string2(),
  /**
   * Optional MIME type for the icon.
   */
  mimeType: string2().optional(),
  /**
   * Optional array of strings that specify sizes at which the icon can be used.
   * Each string should be in WxH format (e.g., `"48x48"`, `"96x96"`) or `"any"` for scalable formats like SVG.
   *
   * If not provided, the client should assume that the icon can be used at any size.
   */
  sizes: array(string2()).optional(),
  /**
   * Optional specifier for the theme this icon is designed for. `light` indicates
   * the icon is designed to be used with a light background, and `dark` indicates
   * the icon is designed to be used with a dark background.
   *
   * If not provided, the client should assume the icon can be used with any theme.
   */
  theme: _enum(["light", "dark"]).optional()
});
var IconsSchema = object({
  /**
   * Optional set of sized icons that the client can display in a user interface.
   *
   * Clients that support rendering icons MUST support at least the following MIME types:
   * - `image/png` - PNG images (safe, universal compatibility)
   * - `image/jpeg` (and `image/jpg`) - JPEG images (safe, universal compatibility)
   *
   * Clients that support rendering icons SHOULD also support:
   * - `image/svg+xml` - SVG images (scalable but requires security precautions)
   * - `image/webp` - WebP images (modern, efficient format)
   */
  icons: array(IconSchema).optional()
});
var BaseMetadataSchema = object({
  /** Intended for programmatic or logical use, but used as a display name in past specs or fallback */
  name: string2(),
  /**
   * Intended for UI and end-user contexts — optimized to be human-readable and easily understood,
   * even by those unfamiliar with domain-specific terminology.
   *
   * If not provided, the name should be used for display (except for Tool,
   * where `annotations.title` should be given precedence over using `name`,
   * if present).
   */
  title: string2().optional()
});
var ImplementationSchema = BaseMetadataSchema.extend({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  version: string2(),
  /**
   * An optional URL of the website for this implementation.
   */
  websiteUrl: string2().optional(),
  /**
   * An optional human-readable description of what this implementation does.
   *
   * This can be used by clients or servers to provide context about their purpose
   * and capabilities. For example, a server might describe the types of resources
   * or tools it provides, while a client might describe its intended use case.
   */
  description: string2().optional()
});
var FormElicitationCapabilitySchema = intersection(object({
  applyDefaults: boolean2().optional()
}), record(string2(), unknown()));
var ElicitationCapabilitySchema = preprocess((value) => {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    if (Object.keys(value).length === 0) {
      return { form: {} };
    }
  }
  return value;
}, intersection(object({
  form: FormElicitationCapabilitySchema.optional(),
  url: AssertObjectSchema.optional()
}), record(string2(), unknown()).optional()));
var ClientTasksCapabilitySchema = looseObject({
  /**
   * Present if the client supports listing tasks.
   */
  list: AssertObjectSchema.optional(),
  /**
   * Present if the client supports cancelling tasks.
   */
  cancel: AssertObjectSchema.optional(),
  /**
   * Capabilities for task creation on specific request types.
   */
  requests: looseObject({
    /**
     * Task support for sampling requests.
     */
    sampling: looseObject({
      createMessage: AssertObjectSchema.optional()
    }).optional(),
    /**
     * Task support for elicitation requests.
     */
    elicitation: looseObject({
      create: AssertObjectSchema.optional()
    }).optional()
  }).optional()
});
var ServerTasksCapabilitySchema = looseObject({
  /**
   * Present if the server supports listing tasks.
   */
  list: AssertObjectSchema.optional(),
  /**
   * Present if the server supports cancelling tasks.
   */
  cancel: AssertObjectSchema.optional(),
  /**
   * Capabilities for task creation on specific request types.
   */
  requests: looseObject({
    /**
     * Task support for tool requests.
     */
    tools: looseObject({
      call: AssertObjectSchema.optional()
    }).optional()
  }).optional()
});
var ClientCapabilitiesSchema = object({
  /**
   * Experimental, non-standard capabilities that the client supports.
   */
  experimental: record(string2(), AssertObjectSchema).optional(),
  /**
   * Present if the client supports sampling from an LLM.
   */
  sampling: object({
    /**
     * Present if the client supports context inclusion via includeContext parameter.
     * If not declared, servers SHOULD only use `includeContext: "none"` (or omit it).
     */
    context: AssertObjectSchema.optional(),
    /**
     * Present if the client supports tool use via tools and toolChoice parameters.
     */
    tools: AssertObjectSchema.optional()
  }).optional(),
  /**
   * Present if the client supports eliciting user input.
   */
  elicitation: ElicitationCapabilitySchema.optional(),
  /**
   * Present if the client supports listing roots.
   */
  roots: object({
    /**
     * Whether the client supports issuing notifications for changes to the roots list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the client supports task creation.
   */
  tasks: ClientTasksCapabilitySchema.optional(),
  /**
   * Extensions that the client supports. Keys are extension identifiers (vendor-prefix/extension-name).
   */
  extensions: record(string2(), AssertObjectSchema).optional()
});
var InitializeRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The latest version of the Model Context Protocol that the client supports. The client MAY decide to support older versions as well.
   */
  protocolVersion: string2(),
  capabilities: ClientCapabilitiesSchema,
  clientInfo: ImplementationSchema
});
var InitializeRequestSchema = RequestSchema.extend({
  method: literal("initialize"),
  params: InitializeRequestParamsSchema
});
var ServerCapabilitiesSchema = object({
  /**
   * Experimental, non-standard capabilities that the server supports.
   */
  experimental: record(string2(), AssertObjectSchema).optional(),
  /**
   * Present if the server supports sending log messages to the client.
   */
  logging: AssertObjectSchema.optional(),
  /**
   * Present if the server supports sending completions to the client.
   */
  completions: AssertObjectSchema.optional(),
  /**
   * Present if the server offers any prompt templates.
   */
  prompts: object({
    /**
     * Whether this server supports issuing notifications for changes to the prompt list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the server offers any resources to read.
   */
  resources: object({
    /**
     * Whether this server supports clients subscribing to resource updates.
     */
    subscribe: boolean2().optional(),
    /**
     * Whether this server supports issuing notifications for changes to the resource list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the server offers any tools to call.
   */
  tools: object({
    /**
     * Whether this server supports issuing notifications for changes to the tool list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the server supports task creation.
   */
  tasks: ServerTasksCapabilitySchema.optional(),
  /**
   * Extensions that the server supports. Keys are extension identifiers (vendor-prefix/extension-name).
   */
  extensions: record(string2(), AssertObjectSchema).optional()
});
var InitializeResultSchema = ResultSchema.extend({
  /**
   * The version of the Model Context Protocol that the server wants to use. This may not match the version that the client requested. If the client cannot support this version, it MUST disconnect.
   */
  protocolVersion: string2(),
  capabilities: ServerCapabilitiesSchema,
  serverInfo: ImplementationSchema,
  /**
   * Instructions describing how to use the server and its features.
   *
   * This can be used by clients to improve the LLM's understanding of available tools, resources, etc. It can be thought of like a "hint" to the model. For example, this information MAY be added to the system prompt.
   */
  instructions: string2().optional()
});
var InitializedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/initialized"),
  params: NotificationsParamsSchema.optional()
});
var PingRequestSchema = RequestSchema.extend({
  method: literal("ping"),
  params: BaseRequestParamsSchema.optional()
});
var ProgressSchema = object({
  /**
   * The progress thus far. This should increase every time progress is made, even if the total is unknown.
   */
  progress: number2(),
  /**
   * Total number of items to process (or total progress required), if known.
   */
  total: optional2(number2()),
  /**
   * An optional message describing the current progress.
   */
  message: optional2(string2())
});
var ProgressNotificationParamsSchema = object({
  ...NotificationsParamsSchema.shape,
  ...ProgressSchema.shape,
  /**
   * The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.
   */
  progressToken: ProgressTokenSchema
});
var ProgressNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/progress"),
  params: ProgressNotificationParamsSchema
});
var PaginatedRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * An opaque token representing the current pagination position.
   * If provided, the server should return results starting after this cursor.
   */
  cursor: CursorSchema.optional()
});
var PaginatedRequestSchema = RequestSchema.extend({
  params: PaginatedRequestParamsSchema.optional()
});
var PaginatedResultSchema = ResultSchema.extend({
  /**
   * An opaque token representing the pagination position after the last returned result.
   * If present, there may be more results available.
   */
  nextCursor: CursorSchema.optional()
});
var TaskStatusSchema = _enum(["working", "input_required", "completed", "failed", "cancelled"]);
var TaskSchema = object({
  taskId: string2(),
  status: TaskStatusSchema,
  /**
   * Time in milliseconds to keep task results available after completion.
   * If null, the task has unlimited lifetime until manually cleaned up.
   */
  ttl: union([number2(), _null3()]),
  /**
   * ISO 8601 timestamp when the task was created.
   */
  createdAt: string2(),
  /**
   * ISO 8601 timestamp when the task was last updated.
   */
  lastUpdatedAt: string2(),
  pollInterval: optional2(number2()),
  /**
   * Optional diagnostic message for failed tasks or other status information.
   */
  statusMessage: optional2(string2())
});
var CreateTaskResultSchema = ResultSchema.extend({
  task: TaskSchema
});
var TaskStatusNotificationParamsSchema = NotificationsParamsSchema.merge(TaskSchema);
var TaskStatusNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/tasks/status"),
  params: TaskStatusNotificationParamsSchema
});
var GetTaskRequestSchema = RequestSchema.extend({
  method: literal("tasks/get"),
  params: BaseRequestParamsSchema.extend({
    taskId: string2()
  })
});
var GetTaskResultSchema = ResultSchema.merge(TaskSchema);
var GetTaskPayloadRequestSchema = RequestSchema.extend({
  method: literal("tasks/result"),
  params: BaseRequestParamsSchema.extend({
    taskId: string2()
  })
});
var GetTaskPayloadResultSchema = ResultSchema.loose();
var ListTasksRequestSchema = PaginatedRequestSchema.extend({
  method: literal("tasks/list")
});
var ListTasksResultSchema = PaginatedResultSchema.extend({
  tasks: array(TaskSchema)
});
var CancelTaskRequestSchema = RequestSchema.extend({
  method: literal("tasks/cancel"),
  params: BaseRequestParamsSchema.extend({
    taskId: string2()
  })
});
var CancelTaskResultSchema = ResultSchema.merge(TaskSchema);
var ResourceContentsSchema = object({
  /**
   * The URI of this resource.
   */
  uri: string2(),
  /**
   * The MIME type of this resource, if known.
   */
  mimeType: optional2(string2()),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var TextResourceContentsSchema = ResourceContentsSchema.extend({
  /**
   * The text of the item. This must only be set if the item can actually be represented as text (not binary data).
   */
  text: string2()
});
var Base64Schema = string2().refine((val) => {
  try {
    atob(val);
    return true;
  } catch {
    return false;
  }
}, { message: "Invalid Base64 string" });
var BlobResourceContentsSchema = ResourceContentsSchema.extend({
  /**
   * A base64-encoded string representing the binary data of the item.
   */
  blob: Base64Schema
});
var RoleSchema = _enum(["user", "assistant"]);
var AnnotationsSchema = object({
  /**
   * Intended audience(s) for the resource.
   */
  audience: array(RoleSchema).optional(),
  /**
   * Importance hint for the resource, from 0 (least) to 1 (most).
   */
  priority: number2().min(0).max(1).optional(),
  /**
   * ISO 8601 timestamp for the most recent modification.
   */
  lastModified: iso_exports.datetime({ offset: true }).optional()
});
var ResourceSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * The URI of this resource.
   */
  uri: string2(),
  /**
   * A description of what this resource represents.
   *
   * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
   */
  description: optional2(string2()),
  /**
   * The MIME type of this resource, if known.
   */
  mimeType: optional2(string2()),
  /**
   * The size of the raw resource content, in bytes (i.e., before base64 encoding or any tokenization), if known.
   *
   * This can be used by Hosts to display file sizes and estimate context window usage.
   */
  size: optional2(number2()),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: optional2(looseObject({}))
});
var ResourceTemplateSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * A URI template (according to RFC 6570) that can be used to construct resource URIs.
   */
  uriTemplate: string2(),
  /**
   * A description of what this template is for.
   *
   * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
   */
  description: optional2(string2()),
  /**
   * The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.
   */
  mimeType: optional2(string2()),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: optional2(looseObject({}))
});
var ListResourcesRequestSchema = PaginatedRequestSchema.extend({
  method: literal("resources/list")
});
var ListResourcesResultSchema = PaginatedResultSchema.extend({
  resources: array(ResourceSchema)
});
var ListResourceTemplatesRequestSchema = PaginatedRequestSchema.extend({
  method: literal("resources/templates/list")
});
var ListResourceTemplatesResultSchema = PaginatedResultSchema.extend({
  resourceTemplates: array(ResourceTemplateSchema)
});
var ResourceRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The URI of the resource to read. The URI can use any protocol; it is up to the server how to interpret it.
   *
   * @format uri
   */
  uri: string2()
});
var ReadResourceRequestParamsSchema = ResourceRequestParamsSchema;
var ReadResourceRequestSchema = RequestSchema.extend({
  method: literal("resources/read"),
  params: ReadResourceRequestParamsSchema
});
var ReadResourceResultSchema = ResultSchema.extend({
  contents: array(union([TextResourceContentsSchema, BlobResourceContentsSchema]))
});
var ResourceListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/resources/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var SubscribeRequestParamsSchema = ResourceRequestParamsSchema;
var SubscribeRequestSchema = RequestSchema.extend({
  method: literal("resources/subscribe"),
  params: SubscribeRequestParamsSchema
});
var UnsubscribeRequestParamsSchema = ResourceRequestParamsSchema;
var UnsubscribeRequestSchema = RequestSchema.extend({
  method: literal("resources/unsubscribe"),
  params: UnsubscribeRequestParamsSchema
});
var ResourceUpdatedNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.
   */
  uri: string2()
});
var ResourceUpdatedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/resources/updated"),
  params: ResourceUpdatedNotificationParamsSchema
});
var PromptArgumentSchema = object({
  /**
   * The name of the argument.
   */
  name: string2(),
  /**
   * A human-readable description of the argument.
   */
  description: optional2(string2()),
  /**
   * Whether this argument must be provided.
   */
  required: optional2(boolean2())
});
var PromptSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * An optional description of what this prompt provides
   */
  description: optional2(string2()),
  /**
   * A list of arguments to use for templating the prompt.
   */
  arguments: optional2(array(PromptArgumentSchema)),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: optional2(looseObject({}))
});
var ListPromptsRequestSchema = PaginatedRequestSchema.extend({
  method: literal("prompts/list")
});
var ListPromptsResultSchema = PaginatedResultSchema.extend({
  prompts: array(PromptSchema)
});
var GetPromptRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The name of the prompt or prompt template.
   */
  name: string2(),
  /**
   * Arguments to use for templating the prompt.
   */
  arguments: record(string2(), string2()).optional()
});
var GetPromptRequestSchema = RequestSchema.extend({
  method: literal("prompts/get"),
  params: GetPromptRequestParamsSchema
});
var TextContentSchema = object({
  type: literal("text"),
  /**
   * The text content of the message.
   */
  text: string2(),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ImageContentSchema = object({
  type: literal("image"),
  /**
   * The base64-encoded image data.
   */
  data: Base64Schema,
  /**
   * The MIME type of the image. Different providers may support different image types.
   */
  mimeType: string2(),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var AudioContentSchema = object({
  type: literal("audio"),
  /**
   * The base64-encoded audio data.
   */
  data: Base64Schema,
  /**
   * The MIME type of the audio. Different providers may support different audio types.
   */
  mimeType: string2(),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ToolUseContentSchema = object({
  type: literal("tool_use"),
  /**
   * The name of the tool to invoke.
   * Must match a tool name from the request's tools array.
   */
  name: string2(),
  /**
   * Unique identifier for this tool call.
   * Used to correlate with ToolResultContent in subsequent messages.
   */
  id: string2(),
  /**
   * Arguments to pass to the tool.
   * Must conform to the tool's inputSchema.
   */
  input: record(string2(), unknown()),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var EmbeddedResourceSchema = object({
  type: literal("resource"),
  resource: union([TextResourceContentsSchema, BlobResourceContentsSchema]),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ResourceLinkSchema = ResourceSchema.extend({
  type: literal("resource_link")
});
var ContentBlockSchema = union([
  TextContentSchema,
  ImageContentSchema,
  AudioContentSchema,
  ResourceLinkSchema,
  EmbeddedResourceSchema
]);
var PromptMessageSchema = object({
  role: RoleSchema,
  content: ContentBlockSchema
});
var GetPromptResultSchema = ResultSchema.extend({
  /**
   * An optional description for the prompt.
   */
  description: string2().optional(),
  messages: array(PromptMessageSchema)
});
var PromptListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/prompts/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var ToolAnnotationsSchema = object({
  /**
   * A human-readable title for the tool.
   */
  title: string2().optional(),
  /**
   * If true, the tool does not modify its environment.
   *
   * Default: false
   */
  readOnlyHint: boolean2().optional(),
  /**
   * If true, the tool may perform destructive updates to its environment.
   * If false, the tool performs only additive updates.
   *
   * (This property is meaningful only when `readOnlyHint == false`)
   *
   * Default: true
   */
  destructiveHint: boolean2().optional(),
  /**
   * If true, calling the tool repeatedly with the same arguments
   * will have no additional effect on the its environment.
   *
   * (This property is meaningful only when `readOnlyHint == false`)
   *
   * Default: false
   */
  idempotentHint: boolean2().optional(),
  /**
   * If true, this tool may interact with an "open world" of external
   * entities. If false, the tool's domain of interaction is closed.
   * For example, the world of a web search tool is open, whereas that
   * of a memory tool is not.
   *
   * Default: true
   */
  openWorldHint: boolean2().optional()
});
var ToolExecutionSchema = object({
  /**
   * Indicates the tool's preference for task-augmented execution.
   * - "required": Clients MUST invoke the tool as a task
   * - "optional": Clients MAY invoke the tool as a task or normal request
   * - "forbidden": Clients MUST NOT attempt to invoke the tool as a task
   *
   * If not present, defaults to "forbidden".
   */
  taskSupport: _enum(["required", "optional", "forbidden"]).optional()
});
var ToolSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * A human-readable description of the tool.
   */
  description: string2().optional(),
  /**
   * A JSON Schema 2020-12 object defining the expected parameters for the tool.
   * Must have type: 'object' at the root level per MCP spec.
   */
  inputSchema: object({
    type: literal("object"),
    properties: record(string2(), AssertObjectSchema).optional(),
    required: array(string2()).optional()
  }).catchall(unknown()),
  /**
   * An optional JSON Schema 2020-12 object defining the structure of the tool's output
   * returned in the structuredContent field of a CallToolResult.
   * Must have type: 'object' at the root level per MCP spec.
   */
  outputSchema: object({
    type: literal("object"),
    properties: record(string2(), AssertObjectSchema).optional(),
    required: array(string2()).optional()
  }).catchall(unknown()).optional(),
  /**
   * Optional additional tool information.
   */
  annotations: ToolAnnotationsSchema.optional(),
  /**
   * Execution-related properties for this tool.
   */
  execution: ToolExecutionSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ListToolsRequestSchema = PaginatedRequestSchema.extend({
  method: literal("tools/list")
});
var ListToolsResultSchema = PaginatedResultSchema.extend({
  tools: array(ToolSchema)
});
var CallToolResultSchema = ResultSchema.extend({
  /**
   * A list of content objects that represent the result of the tool call.
   *
   * If the Tool does not define an outputSchema, this field MUST be present in the result.
   * For backwards compatibility, this field is always present, but it may be empty.
   */
  content: array(ContentBlockSchema).default([]),
  /**
   * An object containing structured tool output.
   *
   * If the Tool defines an outputSchema, this field MUST be present in the result, and contain a JSON object that matches the schema.
   */
  structuredContent: record(string2(), unknown()).optional(),
  /**
   * Whether the tool call ended in an error.
   *
   * If not set, this is assumed to be false (the call was successful).
   *
   * Any errors that originate from the tool SHOULD be reported inside the result
   * object, with `isError` set to true, _not_ as an MCP protocol-level error
   * response. Otherwise, the LLM would not be able to see that an error occurred
   * and self-correct.
   *
   * However, any errors in _finding_ the tool, an error indicating that the
   * server does not support tool calls, or any other exceptional conditions,
   * should be reported as an MCP error response.
   */
  isError: boolean2().optional()
});
var CompatibilityCallToolResultSchema = CallToolResultSchema.or(ResultSchema.extend({
  toolResult: unknown()
}));
var CallToolRequestParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  /**
   * The name of the tool to call.
   */
  name: string2(),
  /**
   * Arguments to pass to the tool.
   */
  arguments: record(string2(), unknown()).optional()
});
var CallToolRequestSchema = RequestSchema.extend({
  method: literal("tools/call"),
  params: CallToolRequestParamsSchema
});
var ToolListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/tools/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var ListChangedOptionsBaseSchema = object({
  /**
   * If true, the list will be refreshed automatically when a list changed notification is received.
   * The callback will be called with the updated list.
   *
   * If false, the callback will be called with null items, allowing manual refresh.
   *
   * @default true
   */
  autoRefresh: boolean2().default(true),
  /**
   * Debounce time in milliseconds for list changed notification processing.
   *
   * Multiple notifications received within this timeframe will only trigger one refresh.
   * Set to 0 to disable debouncing.
   *
   * @default 300
   */
  debounceMs: number2().int().nonnegative().default(300)
});
var LoggingLevelSchema = _enum(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]);
var SetLevelRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/logging/message.
   */
  level: LoggingLevelSchema
});
var SetLevelRequestSchema = RequestSchema.extend({
  method: literal("logging/setLevel"),
  params: SetLevelRequestParamsSchema
});
var LoggingMessageNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The severity of this log message.
   */
  level: LoggingLevelSchema,
  /**
   * An optional name of the logger issuing this message.
   */
  logger: string2().optional(),
  /**
   * The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.
   */
  data: unknown()
});
var LoggingMessageNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/message"),
  params: LoggingMessageNotificationParamsSchema
});
var ModelHintSchema = object({
  /**
   * A hint for a model name.
   */
  name: string2().optional()
});
var ModelPreferencesSchema = object({
  /**
   * Optional hints to use for model selection.
   */
  hints: array(ModelHintSchema).optional(),
  /**
   * How much to prioritize cost when selecting a model.
   */
  costPriority: number2().min(0).max(1).optional(),
  /**
   * How much to prioritize sampling speed (latency) when selecting a model.
   */
  speedPriority: number2().min(0).max(1).optional(),
  /**
   * How much to prioritize intelligence and capabilities when selecting a model.
   */
  intelligencePriority: number2().min(0).max(1).optional()
});
var ToolChoiceSchema = object({
  /**
   * Controls when tools are used:
   * - "auto": Model decides whether to use tools (default)
   * - "required": Model MUST use at least one tool before completing
   * - "none": Model MUST NOT use any tools
   */
  mode: _enum(["auto", "required", "none"]).optional()
});
var ToolResultContentSchema = object({
  type: literal("tool_result"),
  toolUseId: string2().describe("The unique identifier for the corresponding tool call."),
  content: array(ContentBlockSchema).default([]),
  structuredContent: object({}).loose().optional(),
  isError: boolean2().optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var SamplingContentSchema = discriminatedUnion("type", [TextContentSchema, ImageContentSchema, AudioContentSchema]);
var SamplingMessageContentBlockSchema = discriminatedUnion("type", [
  TextContentSchema,
  ImageContentSchema,
  AudioContentSchema,
  ToolUseContentSchema,
  ToolResultContentSchema
]);
var SamplingMessageSchema = object({
  role: RoleSchema,
  content: union([SamplingMessageContentBlockSchema, array(SamplingMessageContentBlockSchema)]),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var CreateMessageRequestParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  messages: array(SamplingMessageSchema),
  /**
   * The server's preferences for which model to select. The client MAY modify or omit this request.
   */
  modelPreferences: ModelPreferencesSchema.optional(),
  /**
   * An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.
   */
  systemPrompt: string2().optional(),
  /**
   * A request to include context from one or more MCP servers (including the caller), to be attached to the prompt.
   * The client MAY ignore this request.
   *
   * Default is "none". Values "thisServer" and "allServers" are soft-deprecated. Servers SHOULD only use these values if the client
   * declares ClientCapabilities.sampling.context. These values may be removed in future spec releases.
   */
  includeContext: _enum(["none", "thisServer", "allServers"]).optional(),
  temperature: number2().optional(),
  /**
   * The requested maximum number of tokens to sample (to prevent runaway completions).
   *
   * The client MAY choose to sample fewer tokens than the requested maximum.
   */
  maxTokens: number2().int(),
  stopSequences: array(string2()).optional(),
  /**
   * Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.
   */
  metadata: AssertObjectSchema.optional(),
  /**
   * Tools that the model may use during generation.
   * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
   */
  tools: array(ToolSchema).optional(),
  /**
   * Controls how the model uses tools.
   * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
   * Default is `{ mode: "auto" }`.
   */
  toolChoice: ToolChoiceSchema.optional()
});
var CreateMessageRequestSchema = RequestSchema.extend({
  method: literal("sampling/createMessage"),
  params: CreateMessageRequestParamsSchema
});
var CreateMessageResultSchema = ResultSchema.extend({
  /**
   * The name of the model that generated the message.
   */
  model: string2(),
  /**
   * The reason why sampling stopped, if known.
   *
   * Standard values:
   * - "endTurn": Natural end of the assistant's turn
   * - "stopSequence": A stop sequence was encountered
   * - "maxTokens": Maximum token limit was reached
   *
   * This field is an open string to allow for provider-specific stop reasons.
   */
  stopReason: optional2(_enum(["endTurn", "stopSequence", "maxTokens"]).or(string2())),
  role: RoleSchema,
  /**
   * Response content. Single content block (text, image, or audio).
   */
  content: SamplingContentSchema
});
var CreateMessageResultWithToolsSchema = ResultSchema.extend({
  /**
   * The name of the model that generated the message.
   */
  model: string2(),
  /**
   * The reason why sampling stopped, if known.
   *
   * Standard values:
   * - "endTurn": Natural end of the assistant's turn
   * - "stopSequence": A stop sequence was encountered
   * - "maxTokens": Maximum token limit was reached
   * - "toolUse": The model wants to use one or more tools
   *
   * This field is an open string to allow for provider-specific stop reasons.
   */
  stopReason: optional2(_enum(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(string2())),
  role: RoleSchema,
  /**
   * Response content. May be a single block or array. May include ToolUseContent if stopReason is "toolUse".
   */
  content: union([SamplingMessageContentBlockSchema, array(SamplingMessageContentBlockSchema)])
});
var BooleanSchemaSchema = object({
  type: literal("boolean"),
  title: string2().optional(),
  description: string2().optional(),
  default: boolean2().optional()
});
var StringSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  minLength: number2().optional(),
  maxLength: number2().optional(),
  format: _enum(["email", "uri", "date", "date-time"]).optional(),
  default: string2().optional()
});
var NumberSchemaSchema = object({
  type: _enum(["number", "integer"]),
  title: string2().optional(),
  description: string2().optional(),
  minimum: number2().optional(),
  maximum: number2().optional(),
  default: number2().optional()
});
var UntitledSingleSelectEnumSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  enum: array(string2()),
  default: string2().optional()
});
var TitledSingleSelectEnumSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  oneOf: array(object({
    const: string2(),
    title: string2()
  })),
  default: string2().optional()
});
var LegacyTitledEnumSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  enum: array(string2()),
  enumNames: array(string2()).optional(),
  default: string2().optional()
});
var SingleSelectEnumSchemaSchema = union([UntitledSingleSelectEnumSchemaSchema, TitledSingleSelectEnumSchemaSchema]);
var UntitledMultiSelectEnumSchemaSchema = object({
  type: literal("array"),
  title: string2().optional(),
  description: string2().optional(),
  minItems: number2().optional(),
  maxItems: number2().optional(),
  items: object({
    type: literal("string"),
    enum: array(string2())
  }),
  default: array(string2()).optional()
});
var TitledMultiSelectEnumSchemaSchema = object({
  type: literal("array"),
  title: string2().optional(),
  description: string2().optional(),
  minItems: number2().optional(),
  maxItems: number2().optional(),
  items: object({
    anyOf: array(object({
      const: string2(),
      title: string2()
    }))
  }),
  default: array(string2()).optional()
});
var MultiSelectEnumSchemaSchema = union([UntitledMultiSelectEnumSchemaSchema, TitledMultiSelectEnumSchemaSchema]);
var EnumSchemaSchema = union([LegacyTitledEnumSchemaSchema, SingleSelectEnumSchemaSchema, MultiSelectEnumSchemaSchema]);
var PrimitiveSchemaDefinitionSchema = union([EnumSchemaSchema, BooleanSchemaSchema, StringSchemaSchema, NumberSchemaSchema]);
var ElicitRequestFormParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  /**
   * The elicitation mode.
   *
   * Optional for backward compatibility. Clients MUST treat missing mode as "form".
   */
  mode: literal("form").optional(),
  /**
   * The message to present to the user describing what information is being requested.
   */
  message: string2(),
  /**
   * A restricted subset of JSON Schema.
   * Only top-level properties are allowed, without nesting.
   */
  requestedSchema: object({
    type: literal("object"),
    properties: record(string2(), PrimitiveSchemaDefinitionSchema),
    required: array(string2()).optional()
  })
});
var ElicitRequestURLParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  /**
   * The elicitation mode.
   */
  mode: literal("url"),
  /**
   * The message to present to the user explaining why the interaction is needed.
   */
  message: string2(),
  /**
   * The ID of the elicitation, which must be unique within the context of the server.
   * The client MUST treat this ID as an opaque value.
   */
  elicitationId: string2(),
  /**
   * The URL that the user should navigate to.
   */
  url: string2().url()
});
var ElicitRequestParamsSchema = union([ElicitRequestFormParamsSchema, ElicitRequestURLParamsSchema]);
var ElicitRequestSchema = RequestSchema.extend({
  method: literal("elicitation/create"),
  params: ElicitRequestParamsSchema
});
var ElicitationCompleteNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The ID of the elicitation that completed.
   */
  elicitationId: string2()
});
var ElicitationCompleteNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/elicitation/complete"),
  params: ElicitationCompleteNotificationParamsSchema
});
var ElicitResultSchema = ResultSchema.extend({
  /**
   * The user action in response to the elicitation.
   * - "accept": User submitted the form/confirmed the action
   * - "decline": User explicitly decline the action
   * - "cancel": User dismissed without making an explicit choice
   */
  action: _enum(["accept", "decline", "cancel"]),
  /**
   * The submitted form data, only present when action is "accept".
   * Contains values matching the requested schema.
   * Per MCP spec, content is "typically omitted" for decline/cancel actions.
   * We normalize null to undefined for leniency while maintaining type compatibility.
   */
  content: preprocess((val) => val === null ? void 0 : val, record(string2(), union([string2(), number2(), boolean2(), array(string2())])).optional())
});
var ResourceTemplateReferenceSchema = object({
  type: literal("ref/resource"),
  /**
   * The URI or URI template of the resource.
   */
  uri: string2()
});
var PromptReferenceSchema = object({
  type: literal("ref/prompt"),
  /**
   * The name of the prompt or prompt template
   */
  name: string2()
});
var CompleteRequestParamsSchema = BaseRequestParamsSchema.extend({
  ref: union([PromptReferenceSchema, ResourceTemplateReferenceSchema]),
  /**
   * The argument's information
   */
  argument: object({
    /**
     * The name of the argument
     */
    name: string2(),
    /**
     * The value of the argument to use for completion matching.
     */
    value: string2()
  }),
  context: object({
    /**
     * Previously-resolved variables in a URI template or prompt.
     */
    arguments: record(string2(), string2()).optional()
  }).optional()
});
var CompleteRequestSchema = RequestSchema.extend({
  method: literal("completion/complete"),
  params: CompleteRequestParamsSchema
});
var CompleteResultSchema = ResultSchema.extend({
  completion: looseObject({
    /**
     * An array of completion values. Must not exceed 100 items.
     */
    values: array(string2()).max(100),
    /**
     * The total number of completion options available. This can exceed the number of values actually sent in the response.
     */
    total: optional2(number2().int()),
    /**
     * Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.
     */
    hasMore: optional2(boolean2())
  })
});
var RootSchema = object({
  /**
   * The URI identifying the root. This *must* start with file:// for now.
   */
  uri: string2().startsWith("file://"),
  /**
   * An optional name for the root.
   */
  name: string2().optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ListRootsRequestSchema = RequestSchema.extend({
  method: literal("roots/list"),
  params: BaseRequestParamsSchema.optional()
});
var ListRootsResultSchema = ResultSchema.extend({
  roots: array(RootSchema)
});
var RootsListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/roots/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var ClientRequestSchema = union([
  PingRequestSchema,
  InitializeRequestSchema,
  CompleteRequestSchema,
  SetLevelRequestSchema,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListResourceTemplatesRequestSchema,
  ReadResourceRequestSchema,
  SubscribeRequestSchema,
  UnsubscribeRequestSchema,
  CallToolRequestSchema,
  ListToolsRequestSchema,
  GetTaskRequestSchema,
  GetTaskPayloadRequestSchema,
  ListTasksRequestSchema,
  CancelTaskRequestSchema
]);
var ClientNotificationSchema = union([
  CancelledNotificationSchema,
  ProgressNotificationSchema,
  InitializedNotificationSchema,
  RootsListChangedNotificationSchema,
  TaskStatusNotificationSchema
]);
var ClientResultSchema = union([
  EmptyResultSchema,
  CreateMessageResultSchema,
  CreateMessageResultWithToolsSchema,
  ElicitResultSchema,
  ListRootsResultSchema,
  GetTaskResultSchema,
  ListTasksResultSchema,
  CreateTaskResultSchema
]);
var ServerRequestSchema = union([
  PingRequestSchema,
  CreateMessageRequestSchema,
  ElicitRequestSchema,
  ListRootsRequestSchema,
  GetTaskRequestSchema,
  GetTaskPayloadRequestSchema,
  ListTasksRequestSchema,
  CancelTaskRequestSchema
]);
var ServerNotificationSchema = union([
  CancelledNotificationSchema,
  ProgressNotificationSchema,
  LoggingMessageNotificationSchema,
  ResourceUpdatedNotificationSchema,
  ResourceListChangedNotificationSchema,
  ToolListChangedNotificationSchema,
  PromptListChangedNotificationSchema,
  TaskStatusNotificationSchema,
  ElicitationCompleteNotificationSchema
]);
var ServerResultSchema = union([
  EmptyResultSchema,
  InitializeResultSchema,
  CompleteResultSchema,
  GetPromptResultSchema,
  ListPromptsResultSchema,
  ListResourcesResultSchema,
  ListResourceTemplatesResultSchema,
  ReadResourceResultSchema,
  CallToolResultSchema,
  ListToolsResultSchema,
  GetTaskResultSchema,
  ListTasksResultSchema,
  CreateTaskResultSchema
]);

// packages/daemon/src/mcp-factory.js
import path23 from "node:path";
import { fileURLToPath } from "node:url";

// node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER2,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType2,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray2,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean2,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch2,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault2,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion2,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum2,
  ZodError: () => ZodError2,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection2,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral2,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever2,
  ZodNull: () => ZodNull2,
  ZodNullable: () => ZodNullable2,
  ZodNumber: () => ZodNumber2,
  ZodObject: () => ZodObject2,
  ZodOptional: () => ZodOptional2,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly2,
  ZodRecord: () => ZodRecord2,
  ZodSchema: () => ZodType2,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString2,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType2,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion2,
  ZodUnknown: () => ZodUnknown2,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom2,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default2,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType2,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs2(_arg) {
  }
  util2.assertIs = assertIs2;
  function assertNever2(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever2;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object2) => {
    const keys = [];
    for (const key in object2) {
      if (Object.prototype.hasOwnProperty.call(object2, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues2(array2, separator = " | ") {
    return array2.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues2;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType2 = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json2 = JSON.stringify(obj, null, 2);
  return json2.replace(/"([^"]+)":/g, "$1:");
};
var ZodError2 = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue2) {
      return issue2.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error2) => {
      for (const issue2 of error2.issues) {
        if (issue2.code === "invalid_union") {
          issue2.unionErrors.map(processError);
        } else if (issue2.code === "invalid_return_type") {
          processError(issue2.returnTypeError);
        } else if (issue2.code === "invalid_arguments") {
          processError(issue2.argumentsError);
        } else if (issue2.path.length === 0) {
          fieldErrors._errors.push(mapper(issue2));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue2.path.length) {
            const el = issue2.path[i];
            const terminal = i === issue2.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue2));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue2) => issue2.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError2.create = (issues) => {
  const error2 = new ZodError2(issues);
  return error2;
};

// node_modules/zod/v3/locales/en.js
var errorMap = (issue2, _ctx) => {
  let message;
  switch (issue2.code) {
    case ZodIssueCode.invalid_type:
      if (issue2.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue2.expected}, received ${issue2.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue2.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue2.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue2.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue2.options)}, received '${issue2.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue2.validation === "object") {
        if ("includes" in issue2.validation) {
          message = `Invalid input: must include "${issue2.validation.includes}"`;
          if (typeof issue2.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue2.validation.position}`;
          }
        } else if ("startsWith" in issue2.validation) {
          message = `Invalid input: must start with "${issue2.validation.startsWith}"`;
        } else if ("endsWith" in issue2.validation) {
          message = `Invalid input: must end with "${issue2.validation.endsWith}"`;
        } else {
          util.assertNever(issue2.validation);
        }
      } else if (issue2.validation !== "regex") {
        message = `Invalid ${issue2.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue2.type === "array")
        message = `Array must contain ${issue2.exact ? "exactly" : issue2.inclusive ? `at least` : `more than`} ${issue2.minimum} element(s)`;
      else if (issue2.type === "string")
        message = `String must contain ${issue2.exact ? "exactly" : issue2.inclusive ? `at least` : `over`} ${issue2.minimum} character(s)`;
      else if (issue2.type === "number")
        message = `Number must be ${issue2.exact ? `exactly equal to ` : issue2.inclusive ? `greater than or equal to ` : `greater than `}${issue2.minimum}`;
      else if (issue2.type === "bigint")
        message = `Number must be ${issue2.exact ? `exactly equal to ` : issue2.inclusive ? `greater than or equal to ` : `greater than `}${issue2.minimum}`;
      else if (issue2.type === "date")
        message = `Date must be ${issue2.exact ? `exactly equal to ` : issue2.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue2.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue2.type === "array")
        message = `Array must contain ${issue2.exact ? `exactly` : issue2.inclusive ? `at most` : `less than`} ${issue2.maximum} element(s)`;
      else if (issue2.type === "string")
        message = `String must contain ${issue2.exact ? `exactly` : issue2.inclusive ? `at most` : `under`} ${issue2.maximum} character(s)`;
      else if (issue2.type === "number")
        message = `Number must be ${issue2.exact ? `exactly` : issue2.inclusive ? `less than or equal to` : `less than`} ${issue2.maximum}`;
      else if (issue2.type === "bigint")
        message = `BigInt must be ${issue2.exact ? `exactly` : issue2.inclusive ? `less than or equal to` : `less than`} ${issue2.maximum}`;
      else if (issue2.type === "date")
        message = `Date must be ${issue2.exact ? `exactly` : issue2.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue2.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue2.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue2);
  }
  return { message };
};
var en_default2 = errorMap;

// node_modules/zod/v3/errors.js
var overrideErrorMap = en_default2;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path: path29, errorMaps, issueData } = params;
  const fullPath = [...path29, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue2 = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default2 ? void 0 : en_default2
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue2);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path29, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path29;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error2 = new ZodError2(ctx.common.issues);
        this._error = error2;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType2 = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType2(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType2(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType2(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType2(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType2(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType2(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check2, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check2(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check2, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check2(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional2.create(this, this._def);
  }
  nullable() {
    return ZodNullable2.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray2.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion2.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection2.create(this, incoming, this._def);
  }
  transform(transform2) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform: transform2 }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault2({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch2({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly2.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version2) {
  if ((version2 === "v4" || !version2) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version2 === "v6" || !version2) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT2(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base642 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base642));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version2) {
  if ((version2 === "v4" || !version2) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version2 === "v6" || !version2) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString2 = class _ZodString2 extends ZodType2 {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check2 of this._def.checks) {
      if (check2.kind === "min") {
        if (input.data.length < check2.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check2.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "max") {
        if (input.data.length > check2.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check2.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "length") {
        const tooBig = input.data.length > check2.value;
        const tooSmall = input.data.length < check2.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check2.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check2.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check2.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check2.message
            });
          }
          status.dirty();
        }
      } else if (check2.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "regex") {
        check2.regex.lastIndex = 0;
        const testResult = check2.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "trim") {
        input.data = input.data.trim();
      } else if (check2.kind === "includes") {
        if (!input.data.includes(check2.value, check2.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check2.value, position: check2.position },
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check2.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check2.kind === "startsWith") {
        if (!input.data.startsWith(check2.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check2.value },
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "endsWith") {
        if (!input.data.endsWith(check2.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check2.value },
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "datetime") {
        const regex = datetimeRegex(check2);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "time") {
        const regex = timeRegex(check2);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "ip") {
        if (!isValidIP(input.data, check2.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "jwt") {
        if (!isValidJWT2(input.data, check2.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "cidr") {
        if (!isValidCidr(input.data, check2.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check2.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check2);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check2) {
    return new _ZodString2({
      ...this._def,
      checks: [...this._def.checks, check2]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString2({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString2({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString2({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString2.create = (params) => {
  return new ZodString2({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder2(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber2 = class _ZodNumber extends ZodType2 {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check2 of this._def.checks) {
      if (check2.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "min") {
        const tooSmall = check2.inclusive ? input.data < check2.value : input.data <= check2.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check2.value,
            type: "number",
            inclusive: check2.inclusive,
            exact: false,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "max") {
        const tooBig = check2.inclusive ? input.data > check2.value : input.data >= check2.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check2.value,
            type: "number",
            inclusive: check2.inclusive,
            exact: false,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "multipleOf") {
        if (floatSafeRemainder2(input.data, check2.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check2.value,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check2.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check2);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check2) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check2]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber2.create = (params) => {
  return new ZodNumber2({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType2 {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check2 of this._def.checks) {
      if (check2.kind === "min") {
        const tooSmall = check2.inclusive ? input.data < check2.value : input.data <= check2.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check2.value,
            inclusive: check2.inclusive,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "max") {
        const tooBig = check2.inclusive ? input.data > check2.value : input.data >= check2.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check2.value,
            inclusive: check2.inclusive,
            message: check2.message
          });
          status.dirty();
        }
      } else if (check2.kind === "multipleOf") {
        if (input.data % check2.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check2.value,
            message: check2.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check2);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check2) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check2]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean2 = class extends ZodType2 {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean2.create = (params) => {
  return new ZodBoolean2({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType2 {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check2 of this._def.checks) {
      if (check2.kind === "min") {
        if (input.data.getTime() < check2.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check2.message,
            inclusive: true,
            exact: false,
            minimum: check2.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check2.kind === "max") {
        if (input.data.getTime() > check2.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check2.message,
            inclusive: true,
            exact: false,
            maximum: check2.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check2);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check2) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check2]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull2 = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull2.create = (params) => {
  return new ZodNull2({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType2 {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown2 = class extends ZodType2 {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown2.create = (params) => {
  return new ZodUnknown2({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever2 = class extends ZodType2 {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever2.create = (params) => {
  return new ZodNever2({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray2 = class _ZodArray extends ZodType2 {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray2.create = (schema, params) => {
  return new ZodArray2({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject2) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional2.create(deepPartialify(fieldSchema));
    }
    return new ZodObject2({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray2) {
    return new ZodArray2({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional2) {
    return ZodOptional2.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable2) {
    return ZodNullable2.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject2 = class _ZodObject extends ZodType2 {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever2 && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever2) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue2, ctx) => {
          const defaultError = this._def.errorMap?.(issue2, ctx).message ?? ctx.defaultError;
          if (issue2.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional2) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject2.create = (shape, params) => {
  return new ZodObject2({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever2.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject2.strictCreate = (shape, params) => {
  return new ZodObject2({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever2.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject2.lazycreate = (shape, params) => {
  return new ZodObject2({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever2.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion2 = class extends ZodType2 {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError2(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError2(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion2.create = (types, params) => {
  return new ZodUnion2({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral2) {
    return [type.value];
  } else if (type instanceof ZodEnum2) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault2) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull2) {
    return [null];
  } else if (type instanceof ZodOptional2) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable2) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly2) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch2) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion2 = class _ZodDiscriminatedUnion extends ZodType2 {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues2(a, b) {
  const aType = getParsedType2(a);
  const bType = getParsedType2(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues2(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues2(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection2 = class extends ZodType2 {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues2(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection2.create = (left, right, params) => {
  return new ZodIntersection2({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType2 {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord2 = class _ZodRecord extends ZodType2 {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType2) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString2.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType2 {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType2 {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType2 {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error2) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default2].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error2
        }
      });
    }
    function makeReturnsIssue(returns, error2) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default2].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error2
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error2 = new ZodError2([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error2.addIssue(makeArgsIssue(args, e));
          throw error2;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error2.addIssue(makeReturnsIssue(result, e));
          throw error2;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError2([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError2([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown2.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown2.create()),
      returns: returns || ZodUnknown2.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType2 {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral2 = class extends ZodType2 {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral2.create = (value, params) => {
  return new ZodLiteral2({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum2({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum2 = class _ZodEnum extends ZodType2 {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum2.create = createZodEnum;
var ZodNativeEnum = class extends ZodType2 {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType2 {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType2 {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess2, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess2 },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional2 = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional2.create = (type, params) => {
  return new ZodOptional2({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable2 = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable2.create = (type, params) => {
  return new ZodNullable2({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault2 = class extends ZodType2 {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault2.create = (type, params) => {
  return new ZodDefault2({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch2 = class extends ZodType2 {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError2(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError2(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch2.create = (type, params) => {
  return new ZodCatch2({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType2 {
  _parse(input) {
    const parsedType2 = this._getType(input);
    if (parsedType2 !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = Symbol("zod_brand");
var ZodBranded = class extends ZodType2 {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType2 {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly2 = class extends ZodType2 {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly2.create = (type, params) => {
  return new ZodReadonly2({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom2(check2, _params = {}, fatal) {
  if (check2)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check2(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject2.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom2((data) => data instanceof cls, params);
var stringType = ZodString2.create;
var numberType = ZodNumber2.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean2.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull2.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown2.create;
var neverType = ZodNever2.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray2.create;
var objectType = ZodObject2.create;
var strictObjectType = ZodObject2.strictCreate;
var unionType = ZodUnion2.create;
var discriminatedUnionType = ZodDiscriminatedUnion2.create;
var intersectionType = ZodIntersection2.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord2.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral2.create;
var enumType = ZodEnum2.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional2.create;
var nullableType = ZodNullable2.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString2.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber2.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean2.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER2 = INVALID;

// node_modules/zod-to-json-schema/dist/esm/Options.js
var ignoreOverride = Symbol("Let zodToJsonSchema decide on which parser to use");

// node_modules/zod-to-json-schema/dist/esm/parsers/string.js
var ALPHA_NUMERIC = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");

// node_modules/@modelcontextprotocol/sdk/dist/esm/validation/ajv-provider.js
var import_ajv_formats = __toESM(require_dist(), 1);

// node_modules/@modelcontextprotocol/sdk/dist/esm/server/completable.js
var COMPLETABLE_SYMBOL = Symbol.for("mcp.completable");
var McpZodTypeKind;
(function(McpZodTypeKind2) {
  McpZodTypeKind2["Completable"] = "McpCompletable";
})(McpZodTypeKind || (McpZodTypeKind = {}));

// node_modules/@modelcontextprotocol/sdk/dist/esm/shared/stdio.js
var STDIO_DEFAULT_MAX_BUFFER_SIZE = 10 * 1024 * 1024;

// packages/daemon/src/mcp-factory.js
var __dirname = path23.dirname(fileURLToPath(import.meta.url));
var sessionInput = {
  conversationId: external_exports.string().trim().min(1).optional().describe("\u5BBF\u4E3B\u4F1A\u8BDD ID\uFF0C\u4E0E Hook \u4F7F\u7528\u540C\u4E00\u503C"),
  sessionId: external_exports.string().trim().min(1).optional().describe("conversationId \u7684\u522B\u540D"),
  platform: external_exports.string().trim().regex(/^[\w-]+$/).optional().describe("\u5BBF\u4E3B\u5E73\u53F0\uFF0C\u5982 antigravity\u3001codex\u3001pi\uFF1B\u4F1A\u8BDD\u6309\u5E73\u53F0\u9694\u79BB"),
  cwd: external_exports.string().min(1).optional().describe("\u8C03\u7528\u65B9\u5DE5\u4F5C\u76EE\u5F55\uFF0C\u4F5C\u4E3A\u76F8\u5BF9\u8DEF\u5F84\u7684\u57FA\u51C6")
};
var projectInput = {
  ...sessionInput,
  projectRoot: external_exports.string().min(1).optional().describe("\u663E\u5F0F\u9879\u76EE\u6839\uFF0C\u53EF\u76F8\u5BF9 cwd"),
  root: external_exports.string().min(1).optional().describe("DSH \u517C\u5BB9\uFF1AprojectRoot \u7684\u522B\u540D")
};
var statusSchema = external_exports.enum(V5_STATUS_LIST);
var headerFields = {
  status: statusSchema.optional(),
  customLabel: external_exports.string().optional().describe("status=custom \u65F6\u5FC5\u586B"),
  confidence: external_exports.enum(V5_CONFIDENCE_LIST).optional(),
  scope: external_exports.array(external_exports.string()).optional(),
  triggers: external_exports.array(external_exports.string()).optional(),
  files: external_exports.array(external_exports.string()).optional(),
  supersedes: external_exports.array(external_exports.string()).optional(),
  summary: external_exports.string().optional(),
  progress: external_exports.string().optional(),
  rationale: external_exports.string().optional()
};
var hotStateSchema = external_exports.object({
  cursor: external_exports.string().optional(),
  nextAction: external_exports.string().optional(),
  deadEnds: external_exports.array(external_exports.string()).optional(),
  tempRules: external_exports.array(external_exports.string()).optional()
}).strict().optional().describe("V5\uFF1A\u5199\u5165\u6210\u529F\u65F6\u540C\u6B65\u5237\u65B0 STATE.md \u5F53\u524D\u4F1A\u8BDD\u7684\u70ED\u73B0\u573A\uFF1B\u9884\u89C8\u4E0D\u5237\u65B0");
var defaultPlatform = process.env.LEDGER_PLATFORM || (path23.basename(process.argv[1] || "") === "mcp-bridge.mjs" ? "codex" : null);

// packages/daemon/src/audit-stream.js
import fs19 from "node:fs";
import path24 from "node:path";
var MAX_BYTES = 4 * 1024 * 1024;
var auditCache = { filePath: "", mtimeMs: -1, size: -1, parsed: [] };
function toolUsageLogPath() {
  return path24.join(getLedgerMemoryHome(), "tool-usage.jsonl");
}
function rotateIfNeeded(filePath) {
  try {
    if (!fs19.existsSync(filePath) || fs19.statSync(filePath).size <= MAX_BYTES) return;
    withFileLock(
      "audit-log-rotate",
      () => {
        if (fs19.existsSync(filePath) && fs19.statSync(filePath).size > MAX_BYTES) {
          const prev = filePath.replace(/\.jsonl$/, ".prev.jsonl");
          try {
            if (fs19.existsSync(prev)) fs19.unlinkSync(prev);
          } catch {
          }
          fs19.renameSync(filePath, prev);
          auditCache = { filePath: "", mtimeMs: -1, size: -1, parsed: [] };
        }
      },
      { timeoutMs: 250, failOpen: true }
    );
  } catch {
  }
}
function recordToolUsage({
  platform = "generic",
  source = "mcp",
  tool = "unknown",
  conversationId = null,
  projectRoot = null,
  durationMs = 0,
  ok = true,
  blocked = false,
  error: error2 = null,
  summary = ""
} = {}) {
  try {
    const filePath = toolUsageLogPath();
    ensureDir(path24.dirname(filePath));
    rotateIfNeeded(filePath);
    const now = Date.now();
    const record2 = {
      ts: now,
      time: formatLocalTime(now, true),
      platform: String(platform || "generic").toLowerCase(),
      source,
      tool: String(tool || "unknown"),
      conversationId: conversationId ? String(conversationId).slice(0, 48) : null,
      projectRoot: projectRoot ? String(projectRoot) : null,
      durationMs: Math.max(0, Math.round(Number(durationMs) || 0)),
      ok: Boolean(ok),
      blocked: Boolean(blocked),
      error: error2 ? String(error2).slice(0, 260) : null,
      summary: summary ? String(summary).slice(0, 240) : ""
    };
    fs19.appendFileSync(filePath, JSON.stringify(record2) + "\n", "utf8");
    return record2;
  } catch {
    return null;
  }
}

// packages/daemon/src/hook-engine.js
function dispatchUnifiedHook(rawEventName, payload = {}) {
  const event = rawEventName === "HookLifecycleV5" ? payload.hookEventName : rawEventName;
  const result = dispatchHookLifecycle(event, payload, { audit: recordToolUsage });
  return { ...result, hookProtocol: 5 };
}

// packages/daemon/src/plugin-discovery.js
import path25 from "node:path";
function platformStatePath() {
  return path25.join(getLedgerMemoryHome(), "platform-state.json");
}
function loadPlatformStates() {
  return readJsonSafe(platformStatePath(), { enabled: {} });
}
function isPlatformEnabled(platformId) {
  const st = loadPlatformStates();
  if (platformId in (st.enabled || {})) return Boolean(st.enabled[platformId]);
  return true;
}

// packages/daemon/src/ecosystem.js
var MAIN_REPO_URL = "https://github.com/18477514055/ledger-memory";
var ECOSYSTEM_PRODUCTS = [
  {
    id: "ledger-core-desktop",
    name: "\u8BB0\u5FC6\u67A2\u7EBD (Ledger Core)",
    role: "\u72EC\u7ACB\u684C\u9762\u63A7\u5236\u53F0 \xB7 \u901A\u8FC7 GitHub Releases \u66F4\u65B0",
    updateChannel: "github",
    npmPackage: null,
    localVersion: CORE_VERSION,
    githubUrl: MAIN_REPO_URL,
    releasesUrl: `${MAIN_REPO_URL}/releases`,
    description: "\u7EAF\u72EC\u7ACB\u684C\u9762\u63A7\u5236\u53F0\uFF08Fluent 2 \u6D45\u8272\u9ED8\u8BA4\uFF09\uFF0C\u805A\u5408\u672C\u673A\u6240\u6709 Coding Agent \u7684\u9879\u76EE\u53F0\u8D26\u3001\u6309\u5E73\u53F0\u72EC\u7ACB\u914D\u7F6E\u3001\u5DE5\u5177\u6D41\u6C34\u5BA1\u8BA1\u4E0E\u63D2\u4EF6\u4E2D\u5FC3\uFF1B\u5173\u95ED\u5373\u9000\u51FA\uFF0C\u7EDD\u4E0D\u5F71\u54CD\u540E\u53F0\u63D2\u4EF6\u8FD0\u884C\u3002"
  },
  {
    id: "dsh-ledger-memory",
    platform: "dsh",
    name: "DSH \u53F0\u8D26\u8BB0\u5FC6\u63D2\u4EF6",
    role: "DeepSeek Harness \u539F\u751F Cordis \u6DF1\u5EA6\u63D2\u4EF6 \xB7 \u901A\u8FC7 npm \u66F4\u65B0",
    updateChannel: "npm",
    npmPackage: "dsh-ledger-memory",
    githubUrl: "https://github.com/18477514055/dsh-ledger-memory",
    description: "DSH \u539F\u751F\u9AD8\u4FDD\u771F\u538B\u7F29\u3001/ledger 12 \u5B50\u547D\u4EE4\u3001\u4EA4\u4E92\u5361\u7247\u4E0E\u539F\u751F\u770B\u677F\uFF0C\u652F\u6301 V5 \u52A8\u6001\u5524\u9192\u3001\u72B6\u6001\u951A\u70B9\u548C\u9009\u5757\u5F52\u6863\u3002"
  },
  {
    id: "agy-ledger-memory",
    platform: "antigravity",
    name: "Antigravity \u53F0\u8D26\u8BB0\u5FC6\u63D2\u4EF6",
    role: "\u53CD\u91CD\u529B\u539F\u751F MCP + 5 Hooks + MCP App \u5DE5\u4F5C\u53F0 \xB7 \u901A\u8FC7 npm \u66F4\u65B0",
    updateChannel: "npm",
    npmPackage: "agy-ledger-memory",
    githubUrl: "https://github.com/18477514055/agy-ledger-memory",
    description: "\u63D0\u4F9B 23 \u4E2A\u53F0\u8D26\u5DE5\u5177\u548C\u72EC\u7ACB\u5DE5\u4F5C\u53F0\uFF0C5 \u4E2A\u751F\u547D\u5468\u671F\u94A9\u5B50\u652F\u6301\u52A8\u6001\u5524\u9192\u3001\u538B\u524D\u9884\u56FA\u5316\u4E0E\u538B\u540E\u7126\u70B9\u6062\u590D\u3002"
  },
  {
    id: "codex-ledger-memory",
    platform: "codex",
    name: "Codex CLI \u53F0\u8D26\u8BB0\u5FC6\u9002\u914D\u5668",
    role: "Codex MCP + hooks.json \u751F\u547D\u5468\u671F/\u538B\u7F29\u94A9\u5B50 + Skills \xB7 \u901A\u8FC7 npm \u66F4\u65B0",
    updateChannel: "npm",
    npmPackage: "codex-ledger-memory",
    githubUrl: "https://github.com/18477514055/codex-ledger-memory",
    description: "\u672C\u5730 MCP \u6865\u63A5\u5668\u63D0\u4F9B 23 \u4E2A\u5DE5\u5177\uFF1B\u901A\u8FC7\u53D7\u4FE1\u4EFB\u7684 hooks.json \u4E8B\u4EF6\u62E6\u622A\u539F\u5219\u8BEF\u6539\u3001\u91C7\u96C6\u6D3B\u52A8\u65E5\u5FD7\u5E76\u5728\u538B\u540E\u4E0B\u4E2A\u53EF\u6CE8\u5165\u4E8B\u4EF6\u6062\u590D\u3002"
  },
  {
    id: "pi-ledger-memory",
    platform: "pi",
    name: "Pi Coding Agent \u53F0\u8D26\u8BB0\u5FC6\u6269\u5C55",
    role: "Pi \u8FDB\u7A0B\u5185 TypeScript Extension + /ledger \u547D\u4EE4 \xB7 \u901A\u8FC7 npm \u66F4\u65B0",
    updateChannel: "npm",
    npmPackage: "pi-ledger-memory",
    githubUrl: "https://github.com/18477514055/pi-ledger-memory",
    description: "\u539F\u751F\u6CE8\u518C 23 \u4E2A\u53F0\u8D26\u5DE5\u5177\u4E0E /ledger \u547D\u4EE4\uFF0C\u901A\u8FC7\u6269\u5C55\u4E8B\u4EF6\u5B8C\u6210\u4E0A\u4E0B\u6587\u6CE8\u5165\u3001\u538B\u540E\u6062\u590D\u3001\u539F\u5219\u4FDD\u62A4\u548C\u6536\u5C3E\u63D0\u9192\u3002"
  }
];

// packages/daemon/src/daemon-client.js
import fs20 from "node:fs";
import path26 from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath as fileURLToPath2 } from "node:url";
var __dirname2 = path26.dirname(fileURLToPath2(import.meta.url));
var DAEMON_STATE_FILENAME = "daemon.json";
function daemonStateFilePath() {
  return path26.join(getLedgerMemoryHome(), DAEMON_STATE_FILENAME);
}
function readDaemonState() {
  const st = readJsonSafe(daemonStateFilePath(), null);
  if (!st || !st.port || !st.token) return null;
  return st;
}
function localHttpRequest({
  port,
  method = "GET",
  urlPath = "/health",
  token = null,
  body = null,
  timeoutMs = 1500
}) {
  return new Promise((resolve) => {
    const payloadStr = body !== null && body !== void 0 ? JSON.stringify(body) : null;
    const headers = {
      Host: `127.0.0.1:${port}`,
      Accept: "application/json"
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    if (payloadStr !== null) {
      headers["Content-Type"] = "application/json; charset=utf-8";
      headers["Content-Length"] = Buffer.byteLength(payloadStr);
    }
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        path: urlPath,
        method,
        headers,
        timeout: timeoutMs
      },
      (res) => {
        let chunks = "";
        res.setEncoding("utf8");
        res.on("data", (d) => {
          chunks += d;
        });
        res.on("end", () => {
          try {
            const data = chunks ? JSON.parse(chunks) : null;
            resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, data });
          } catch {
            resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, text: chunks });
          }
        });
      }
    );
    req.on("timeout", () => {
      req.destroy();
      resolve({ ok: false, error: "timeout" });
    });
    req.on("error", (err) => {
      resolve({ ok: false, error: String(err?.message || err) });
    });
    if (payloadStr !== null) req.write(payloadStr);
    req.end();
  });
}
async function checkDaemonHealth(state = null, timeoutMs = 450) {
  const st = state || readDaemonState();
  if (!st?.port) return { running: false, state: null };
  const res = await localHttpRequest({ port: st.port, urlPath: "/health", timeoutMs });
  if (res.ok && res.data?.ok) {
    return { running: true, state: st, health: res.data };
  }
  return { running: false, state: st };
}
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
async function ensureDaemonRunning({
  cliScriptPath = path26.resolve(__dirname2, "../bin/ledger-memory.mjs"),
  waitTimeoutMs = 3500,
  autoSpawn = true
} = {}) {
  const existing = await checkDaemonHealth(null, 400);
  if (existing.running) {
    return { ok: true, spawned: false, state: existing.state, health: existing.health };
  }
  if (!autoSpawn || !fs20.existsSync(cliScriptPath)) {
    return { ok: false, fallback: true, error: "daemon_not_running" };
  }
  let spawned = false;
  withFileLock("daemon-spawn", () => {
    const st = readDaemonState();
    if (st?.startedAtMs && Date.now() - st.startedAtMs < 3e3) {
      return;
    }
    try {
      const child = spawn(process.execPath, [cliScriptPath, "serve", "--background"], {
        detached: true,
        stdio: "ignore",
        windowsHide: true,
        env: { ...process.env }
      });
      child.unref();
      spawned = true;
    } catch {
      spawned = false;
    }
  });
  const deadline = Date.now() + waitTimeoutMs;
  while (Date.now() < deadline) {
    await sleep(100);
    const check2 = await checkDaemonHealth(null, 350);
    if (check2.running) {
      return { ok: true, spawned, state: check2.state, health: check2.health };
    }
  }
  return { ok: false, fallback: true, spawned, error: "daemon_start_timeout" };
}
async function dispatchHookViaDaemon(eventName, payload = {}, opts = {}) {
  const ensured = await ensureDaemonRunning({
    autoSpawn: opts.autoSpawn !== false,
    waitTimeoutMs: opts.waitTimeoutMs || 1800,
    cliScriptPath: opts.cliScriptPath
  });
  if (!ensured.ok || !ensured.state) {
    return { ok: false, fallback: true, error: ensured.error || "daemon_unavailable" };
  }
  const res = await localHttpRequest({
    port: ensured.state.port,
    method: "POST",
    urlPath: "/api/hooks/dispatch",
    token: ensured.state.token,
    body: { event: eventName, payload },
    timeoutMs: opts.requestTimeoutMs || 3500
  });
  if (!res.ok || !res.data) {
    return { ok: false, fallback: true, error: res.error || `http_${res.status}` };
  }
  return { ok: true, fallback: false, result: res.data };
}

// packages/daemon/src/server.js
var __dirname3 = path27.dirname(fileURLToPath3(import.meta.url));
var WEB_UI_DIR = path27.join(__dirname3, "web-ui");
var MAX_BODY_BYTES = 8 * 1024 * 1024;

// adapters/codex/hook-dispatch.mjs
var contextEvents = /* @__PURE__ */ new Set(["SessionStart", "SubagentStart", "UserPromptSubmit", "PostToolUse"]);
var stopEvents = /* @__PURE__ */ new Set(["Stop", "SubagentStop"]);
function normalizeCodexInput(ev, payload) {
  const cwd = payload.cwd || process.cwd();
  const transcriptPath = payload.agent_transcript_path || payload.transcript_path || payload.transcriptPath || null;
  const conversationId = payload.agent_id || payload.session_id || payload.sessionId || payload.conversationId || `anonymous-${shaHex(transcriptPath || cwd)}`;
  const userMessage = ev === "UserPromptSubmit" ? payload.prompt || payload.user_prompt || payload.userMessage || payload.lastUserInput || "" : "";
  const input = {
    platform: "codex",
    conversationId,
    cwd,
    transcriptPath,
    userMessage,
    workspacePaths: payload.workspace_roots || payload.workspacePaths || [],
    turnId: payload.turn_id ?? payload.turnId,
    invocationNum: payload.invocationNum,
    stepIdx: payload.stepIdx,
    initialNumSteps: payload.initialNumSteps,
    trigger: payload.trigger,
    tokensBefore: payload.tokensBefore,
    continuationActive: Boolean(payload.stop_hook_active || payload.continuationActive),
    terminationReason: payload.terminationReason,
    error: payload.error
  };
  if (ev === "PreToolUse" || ev === "PostToolUse") {
    const name = payload.tool_name || payload.toolName || payload.toolCall?.name || "";
    let args = payload.tool_input ?? payload.toolArgs ?? payload.toolCall?.args ?? {};
    if (name === "apply_patch") {
      const patch = typeof args === "string" ? args : args.command ?? args.patch ?? args.input;
      if (typeof patch === "string") args = { patch };
    }
    input.toolCall = { name, args };
    if (ev === "PostToolUse") {
      input.error = hookToolFailure(payload);
      input.preview = hookToolSkipped(payload);
      input.changedFiles = payload.changedFiles;
    }
  }
  if (ev === "PostModelRequest") input.outputTokens = payload.token_usage?.output_tokens;
  return input;
}
async function dispatch2(event, input) {
  if (process.env.LEDGER_NO_DAEMON_BRIDGE !== "1") {
    try {
      const via = await dispatchHookViaDaemon(
        "HookLifecycleV5",
        { ...input, hookEventName: event },
        { autoSpawn: false, requestTimeoutMs: 1500 }
      );
      if (via.ok && via.result?.hookProtocol === 5 && !via.result.unhandled) return via.result;
    } catch {
    }
  }
  return dispatchUnifiedHook(event, input);
}
function markerFor(input) {
  return path28.join(getLedgerMemoryHome(), `codex-compact-${shaHex(JSON.stringify([input.conversationId, input.cwd]))}.pending`);
}
function takeMarker(file) {
  try {
    fs21.unlinkSync(file);
    return true;
  } catch (e) {
    if (e.code === "ENOENT") return false;
    throw e;
  }
}
async function runCodexHook(eventName, payload = {}) {
  const ev = eventName || payload.hook_event_name;
  const input = normalizeCodexInput(ev, payload);
  if (ev === "PostModelRequest" && (payload.kind !== "sampling" || payload.status !== "completed" || !Number.isSafeInteger(input.outputTokens) || input.outputTokens <= 0)) return { ok: true, skipped: true };
  if (ev === "PostCompact") {
    if (!isPlatformEnabled("codex")) return { ok: true, bypassed: true };
    fs21.writeFileSync(markerFor(input), "", { mode: 384 });
    return { ok: true, event: ev, deferred: true };
  }
  if (!contextEvents.has(ev)) return dispatch2(stopEvents.has(ev) ? "Stop" : ev, input);
  const marker = markerFor(input);
  const pending = takeMarker(marker) || ev === "SessionStart" && payload.source === "compact";
  const pieces = [];
  let result;
  if (pending) {
    try {
      result = await dispatch2("PostCompact", input);
      if (result.injectText) pieces.push(result.injectText);
    } catch (error2) {
      fs21.writeFileSync(marker, "", { mode: 384 });
      throw error2;
    }
  }
  if (ev === "PostToolUse") {
    result = await dispatch2(ev, input);
    if (!pending && !result.bypassed) {
      const sync = await dispatch2("BeforeTurn", { ...input, toolCall: void 0, error: void 0 });
      if (sync.injectText) pieces.push(sync.injectText);
    }
  } else if (!pending || ev === "UserPromptSubmit") {
    result = await dispatch2(ev === "SubagentStart" ? "SessionStart" : ev, input);
    if (result.injectText) pieces.push(result.injectText);
  }
  return { ...result, injectText: pieces.join("\n\n") || null };
}
function codexOutput(ev, payload, res) {
  if (contextEvents.has(ev) && res.injectText) {
    return { hookSpecificOutput: { hookEventName: ev, additionalContext: res.injectText } };
  }
  if (stopEvents.has(ev) && !payload.stop_hook_active && res.decision === "continue" && res.reason) {
    return { decision: "block", reason: res.reason };
  }
  if (ev === "PreCompact" && res.gate?.allowed === false) {
    return payload.trigger === "manual" ? { continue: false, stopReason: res.gate.reason } : { systemMessage: `\u81EA\u52A8\u538B\u7F29\u5DF2\u9884\u56FA\u5316\uFF0C\u8BF7\u5728\u6062\u590D\u540E\u8865\u8BB0\u3002${res.gate.missing.join("\uFF1B")}` };
  }
  return null;
}
if (process.argv[1] && fs21.realpathSync(process.argv[1]) === fileURLToPath4(import.meta.url)) {
  let ev = process.argv.find((a) => a.startsWith("--event="))?.slice(8);
  try {
    const payload = JSON.parse(fs21.readFileSync(0, "utf8"));
    ev ||= payload.hook_event_name;
    if (!ev || payload.hook_event_name && payload.hook_event_name !== ev) throw new Error("event mismatch");
    const res = await runCodexHook(ev, payload);
    if (ev === "PreToolUse" && (res.blocked || res.decision === "force_ask")) {
      process.stderr.write((res.reason || "\u9879\u76EE\u53F0\u8D26\uFF1A\u7981\u6B62\u76F4\u63A5\u4FEE\u6539 PRINCIPLES.md") + "\n");
      process.exitCode = 2;
    } else {
      const out = codexOutput(ev, payload, res);
      if (out) process.stdout.write(JSON.stringify(out) + "\n");
    }
  } catch {
    process.stderr.write("Ledger Memory\uFF1ACodex \u4E8B\u4EF6\u89E3\u6790\u6216\u5206\u53D1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u94A9\u5B50\u4E0E\u672C\u5730\u8FD0\u884C\u65F6\u3002\n");
    process.exitCode = ev === "PreToolUse" ? 2 : 1;
  }
}
export {
  codexOutput,
  normalizeCodexInput,
  runCodexHook
};
/*! Bundled license information:

content-type/index.js:
  (*!
   * content-type
   * Copyright(c) 2015 Douglas Christopher Wilson
   * MIT Licensed
   *)
*/
