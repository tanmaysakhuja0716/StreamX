var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// __target__/api_core.js
var api_core_exports = {};
__export(api_core_exports, {
  delete: () => py_delete,
  head: () => head,
  options: () => options,
  patch: () => patch,
  post: () => post,
  put: () => put,
  py_get: () => py_get,
  request: () => request,
  session: () => session
});

// __target__/org.transcrypt.__runtime__.js
var slot = Symbol.for("http-port-runtime-209dbaef57398b07e3f86bd0d71f20c8fd6e4d002bab1bed16f056794c4dd6df");
var singleton = globalThis[slot] ??= (() => {
  var tcPrivate = (() => {
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export2 = (target, all2) => {
      for (var name in all2)
        __defProp2(target, name, { get: all2[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp2({}, "__esModule", { value: true }), mod);
    var org_transcrypt_runtime_exports2 = {};
    __export2(org_transcrypt_runtime_exports2, {
      AssertionError: () => AssertionError,
      AttributeError: () => AttributeError,
      BaseException: () => BaseException,
      DeprecationWarning: () => DeprecationWarning,
      Exception: () => Exception,
      IndexError: () => IndexError,
      IterableError: () => IterableError,
      KeyError: () => KeyError,
      NotImplementedError: () => NotImplementedError,
      RuntimeWarning: () => RuntimeWarning,
      StopIteration: () => StopIteration,
      UserWarning: () => UserWarning,
      ValueError: () => ValueError,
      Warning: () => Warning,
      __JsIterator__: () => __JsIterator__,
      __PyIterator__: () => __PyIterator__,
      __Terminal__: () => __Terminal__,
      __add__: () => __add__,
      __and__: () => __and__,
      __call__: () => __call__,
      __class__: () => __class__,
      __envir__: () => __envir__,
      __eq__: () => __eq__,
      __floordiv__: () => __floordiv__,
      __ge__: () => __ge__,
      __get__: () => __get__,
      __getcm__: () => __getcm__,
      __getitem__: () => __getitem__,
      __getslice__: () => __getslice__,
      __getsm__: () => __getsm__,
      __gt__: () => __gt__,
      __i__: () => __i__,
      __iadd__: () => __iadd__,
      __iand__: () => __iand__,
      __idiv__: () => __idiv__,
      __ijsmod__: () => __ijsmod__,
      __ilshift__: () => __ilshift__,
      __imatmul__: () => __imatmul__,
      __imod__: () => __imod__,
      __imul__: () => __imul__,
      __in__: () => __in__,
      __init__: () => __init__,
      __ior__: () => __ior__,
      __ipow__: () => __ipow__,
      __irshift__: () => __irshift__,
      __isub__: () => __isub__,
      __ixor__: () => __ixor__,
      __jsUsePyNext__: () => __jsUsePyNext__,
      __jsmod__: () => __jsmod__,
      __k__: () => __k__,
      __kwargtrans__: () => __kwargtrans__,
      __le__: () => __le__,
      __lshift__: () => __lshift__,
      __lt__: () => __lt__,
      __matmul__: () => __matmul__,
      __mergefields__: () => __mergefields__,
      __mergekwargtrans__: () => __mergekwargtrans__,
      __mod__: () => __mod__,
      __mul__: () => __mul__,
      __ne__: () => __ne__,
      __neg__: () => __neg__,
      __nest__: () => __nest__,
      __or__: () => __or__,
      __pow__: () => __pow__,
      __pragma__: () => __pragma__,
      __pyUseJsNext__: () => __pyUseJsNext__,
      __rshift__: () => __rshift__,
      __setitem__: () => __setitem__,
      __setproperty__: () => __setproperty__,
      __setslice__: () => __setslice__,
      __sort__: () => __sort__,
      __specialattrib__: () => __specialattrib__,
      __sub__: () => __sub__,
      __super__: () => __super__,
      __t__: () => __t__,
      __terminal__: () => __terminal__,
      __truediv__: () => __truediv__,
      __withblock__: () => __withblock__,
      __xor__: () => __xor__,
      _sort: () => _sort,
      abs: () => abs,
      all: () => all,
      any: () => any,
      assert: () => assert,
      bin: () => bin,
      bool: () => bool,
      bytearray: () => bytearray,
      bytes: () => bytes,
      callable: () => callable,
      chr: () => chr,
      delattr: () => delattr,
      dict: () => dict,
      dir: () => dir,
      divmod: () => divmod,
      filter: () => filter,
      float: () => float,
      getattr: () => getattr,
      hasattr: () => hasattr,
      hex: () => hex,
      input: () => input,
      int: () => int,
      isinstance: () => isinstance,
      issubclass: () => issubclass,
      len: () => len,
      list: () => list,
      map: () => map,
      max: () => max,
      min: () => min,
      object: () => object,
      oct: () => oct,
      ord: () => ord,
      pow: () => pow,
      print: () => print,
      property: () => property,
      py_TypeError: () => py_TypeError,
      py_enumerate: () => py_enumerate,
      py_iter: () => py_iter,
      py_metatype: () => py_metatype,
      py_next: () => py_next,
      py_reversed: () => py_reversed,
      py_typeof: () => py_typeof,
      range: () => range,
      repr: () => repr,
      round: () => round,
      set: () => set,
      setattr: () => setattr,
      sorted: () => sorted,
      str: () => str,
      sum: () => sum,
      tuple: () => tuple,
      zip: () => zip
    });
    function _copy(isDeep, obj) {
      let result;
      if (obj === null || typeof obj !== "object") return obj;
      if (obj instanceof Date) {
        result = /* @__PURE__ */ new Date();
        result.setTime(obj.getTime());
        return result;
      }
      if (obj instanceof Array) {
        result = [];
        for (let i = 0, len2 = obj.length; i < len2; i++) {
          result[i] = isDeep ? _copy(isDeep, obj[i]) : obj[i];
        }
        return result;
      }
      if (obj instanceof Object) {
        result = {};
        for (let attr in obj) {
          if (obj.hasOwnProperty(attr)) result[attr] = isDeep ? _copy(isDeep, obj[attr]) : obj[attr];
        }
        return result;
      }
      throw new Error("Copy not implemented for type ".concat(Object.prototype.toString.call(obj)));
    }
    function py_copy(obj) {
      return _copy(false, obj);
    }
    var __name__23 = "org.transcrypt.__runtime__";
    var __envir__ = {};
    __envir__.interpreter_name = "python";
    __envir__.transpiler_name = "transcrypt";
    __envir__.executor_name = __envir__.transpiler_name;
    __envir__.transpiler_version = "3.9.5";
    function __nest__(headObject, tailNames, value) {
      var current = headObject;
      if (tailNames != "") {
        var tailChain = tailNames.split(".");
        var firstNewIndex = tailChain.length;
        for (var index = 0; index < tailChain.length; index++) {
          if (!current.hasOwnProperty(tailChain[index])) {
            firstNewIndex = index;
            break;
          }
          current = current[tailChain[index]];
        }
        for (var index = firstNewIndex; index < tailChain.length; index++) {
          current[tailChain[index]] = {};
          current = current[tailChain[index]];
        }
      }
      for (let attrib of Object.getOwnPropertyNames(value)) {
        Object.defineProperty(current, attrib, {
          get() {
            return value[attrib];
          },
          enumerable: true,
          configurable: true
        });
      }
    }
    function __init__(module) {
      if (!module.__inited__) {
        module.__all__.__init__(module.__all__);
        module.__inited__ = true;
      }
      return module.__all__;
    }
    function __get__(aThis, func, quotedFuncName) {
      if (aThis) {
        if (aThis.hasOwnProperty("__class__") || typeof aThis == "string" || aThis instanceof String) {
          if (quotedFuncName) {
            Object.defineProperty(aThis, quotedFuncName, {
              value: function() {
                var args = [].slice.apply(arguments);
                return func.apply(null, [aThis].concat(args));
              },
              writable: true,
              enumerable: true,
              configurable: true
            });
          }
          return function() {
            var args = [].slice.apply(arguments);
            return func.apply(null, [aThis.__proxy__ ? aThis.__proxy__ : aThis].concat(args));
          };
        } else {
          return func;
        }
      } else {
        return func;
      }
    }
    function __getcm__(aThis, func, quotedFuncName) {
      if (aThis.hasOwnProperty("__class__")) {
        return function() {
          var args = [].slice.apply(arguments);
          return func.apply(null, [aThis.__class__].concat(args));
        };
      } else {
        return function() {
          var args = [].slice.apply(arguments);
          return func.apply(null, [aThis].concat(args));
        };
      }
    }
    function __getsm__(aThis, func, quotedFuncName) {
      return func;
    }
    var py_metatype = {
      __name__: "type",
      __bases__: [],
      __new__: function(meta, name, bases, attribs) {
        var cls = function() {
          var args = [].slice.apply(arguments);
          return cls.__new__(args);
        };
        for (var index = bases.length - 1; index >= 0; index--) {
          var base = bases[index];
          for (var attrib in base) {
            var descrip = Object.getOwnPropertyDescriptor(base, attrib);
            if (descrip == null) {
              continue;
            }
            Object.defineProperty(cls, attrib, descrip);
          }
          for (let symbol of Object.getOwnPropertySymbols(base)) {
            let descrip2 = Object.getOwnPropertyDescriptor(base, symbol);
            Object.defineProperty(cls, symbol, descrip2);
          }
        }
        cls.__metaclass__ = meta;
        cls.__name__ = name.startsWith("py_") ? name.slice(3) : name;
        cls.__bases__ = bases;
        for (var attrib in attribs) {
          var descrip = Object.getOwnPropertyDescriptor(attribs, attrib);
          Object.defineProperty(cls, attrib, descrip);
        }
        for (let symbol of Object.getOwnPropertySymbols(attribs)) {
          let descrip2 = Object.getOwnPropertyDescriptor(attribs, symbol);
          Object.defineProperty(cls, symbol, descrip2);
        }
        return cls;
      }
    };
    py_metatype.__metaclass__ = py_metatype;
    var object = {
      __init__: function(self) {
      },
      __metaclass__: py_metatype,
      __name__: "object",
      __bases__: [],
      __new__: function(args) {
        var instance = Object.create(this, { __class__: { value: this, enumerable: true } });
        if ("__getattr__" in this || "__setattr__" in this) {
          instance.__proxy__ = new Proxy(instance, {
            get: function(target, name) {
              let result = target[name];
              if (result == void 0) {
                return target.__getattr__(name);
              } else {
                return result;
              }
            },
            set: function(target, name, value) {
              try {
                target.__setattr__(name, value);
              } catch (exception) {
                target[name] = value;
              }
              return true;
            }
          });
          instance = instance.__proxy__;
        }
        this.__init__.apply(null, [instance].concat(args));
        return instance;
      }
    };
    function __class__(name, bases, attribs, meta) {
      if (meta === void 0) {
        meta = bases[0].__metaclass__;
      }
      return meta.__new__(meta, name, bases, attribs);
    }
    function __pragma__() {
    }
    function __call__() {
      var args = [].slice.apply(arguments);
      if (typeof args[0] == "object" && "__call__" in args[0]) {
        return args[0].__call__.apply(args[1], args.slice(2));
      } else {
        return args[0].apply(args[1], args.slice(2));
      }
    }
    __envir__.executor_name = __envir__.transpiler_name;
    function __kwargtrans__(anObject) {
      anObject.__kwargtrans__ = null;
      anObject.constructor = Object;
      return anObject;
    }
    function __super__(aClass, methodName) {
      for (let base of aClass.__bases__) {
        if (methodName in base) {
          return base[methodName];
        }
      }
      throw new Exception("Superclass method not found");
    }
    function property(getter, setter) {
      if (!setter) {
        setter = function() {
        };
      }
      return { get: function() {
        return getter(this);
      }, set: function(value) {
        setter(this, value);
      }, enumerable: true };
    }
    function __setproperty__(anObject, name, descriptor) {
      if (!anObject.hasOwnProperty(name)) {
        Object.defineProperty(anObject, name, descriptor);
      }
    }
    function assert(condition, message) {
      if (!condition) {
        throw AssertionError(message, new Error());
      }
    }
    function __mergekwargtrans__(object0, object1) {
      var result = {};
      for (var attrib in object0) {
        result[attrib] = object0[attrib];
      }
      for (var attrib in object1) {
        result[attrib] = object1[attrib];
      }
      return result;
    }
    function __mergefields__(targetClass, sourceClass) {
      let fieldNames = ["__reprfields__", "__comparefields__", "__initfields__"];
      if (sourceClass[fieldNames[0]]) {
        if (targetClass[fieldNames[0]]) {
          for (let fieldName of fieldNames) {
            targetClass[fieldName] = /* @__PURE__ */ new Set([...targetClass[fieldName], ...sourceClass[fieldName]]);
          }
        } else {
          for (let fieldName of fieldNames) {
            targetClass[fieldName] = new Set(sourceClass[fieldName]);
          }
        }
      }
    }
    function __withblock__(manager, statements) {
      if (hasattr(manager, "__enter__")) {
        try {
          manager.__enter__();
          statements();
          manager.__exit__();
        } catch (exception) {
          if (!manager.__exit__(exception.name, exception, exception.stack)) {
            throw exception;
          }
        }
      } else {
        statements();
        manager.close();
      }
    }
    function dir(obj) {
      var aList = [];
      for (var aKey in obj) {
        aList.push(aKey.startsWith("py_") ? aKey.slice(3) : aKey);
      }
      aList.sort();
      return aList;
    }
    function setattr(obj, name, value) {
      obj[name] = value;
    }
    function getattr(obj, name) {
      return name in obj ? obj[name] : obj["py_" + name];
    }
    function hasattr(obj, name) {
      try {
        return name in obj || "py_" + name in obj;
      } catch (exception) {
        return false;
      }
    }
    function delattr(obj, name) {
      if (name in obj) {
        delete obj[name];
      } else {
        delete obj["py_" + name];
      }
    }
    function __in__(element, container) {
      if (container === void 0 || container === null) {
        return false;
      }
      if (container.__contains__ instanceof Function) {
        return container.__contains__(element);
      } else {
        return container.indexOf ? container.indexOf(element) > -1 : container.hasOwnProperty(element);
      }
    }
    function __specialattrib__(attrib) {
      return attrib.startswith("__") && attrib.endswith("__") || attrib == "constructor" || attrib.startswith("py_");
    }
    function len(anObject) {
      if (anObject === void 0 || anObject === null) {
        return 0;
      }
      if (anObject.__len__ instanceof Function) {
        return anObject.__len__();
      }
      if (anObject.length !== void 0) {
        return anObject.length;
      }
      var length = 0;
      for (var attr in anObject) {
        if (!__specialattrib__(attr)) {
          length++;
        }
      }
      return length;
    }
    function __i__(any2) {
      return py_typeof(any2) == dict ? any2.py_keys() : any2;
    }
    function __k__(keyed, key) {
      var result = keyed[key];
      if (typeof result == "undefined") {
        if (keyed instanceof Array)
          if (key == +key && key >= 0 && keyed.length > key)
            return result;
          else
            throw IndexError(key, new Error());
        else
          throw KeyError(key, new Error());
      }
      return result;
    }
    function __t__(target) {
      return target === void 0 || target === null ? false : ["boolean", "number"].indexOf(typeof target) >= 0 ? target : target.__bool__ instanceof Function ? target.__bool__() ? target : false : target.__len__ instanceof Function ? target.__len__() !== 0 ? target : false : target instanceof Function ? target : len(target) !== 0 ? target : false;
    }
    function float(any2) {
      if (any2 == "inf") {
        return Infinity;
      } else if (any2 == "-inf") {
        return -Infinity;
      } else if (any2 == "nan") {
        return NaN;
      } else if (isNaN(parseFloat(any2))) {
        if (any2 === false) {
          return 0;
        } else if (any2 === true) {
          return 1;
        } else {
          throw ValueError("could not convert string to float: '" + str(any2) + "'", new Error());
        }
      } else {
        return +any2;
      }
    }
    float.__name__ = "float";
    float.__bases__ = [object];
    function int(any2) {
      return float(any2) | 0;
    }
    int.__name__ = "int";
    int.__bases__ = [object];
    function bool(any2) {
      return !!__t__(any2);
    }
    bool.__name__ = "bool";
    bool.__bases__ = [int];
    function py_typeof(anObject) {
      var aType = typeof anObject;
      if (aType == "object") {
        try {
          return "__class__" in anObject ? anObject.__class__ : object;
        } catch (exception) {
          return aType;
        }
      } else {
        return aType == "boolean" ? bool : aType == "string" ? str : aType == "number" ? anObject % 1 == 0 ? int : float : null;
      }
    }
    function issubclass(aClass, classinfo) {
      if (classinfo instanceof Array) {
        for (let aClass22 of classinfo) {
          if (issubclass(aClass, aClass22)) {
            return true;
          }
        }
        return false;
      }
      try {
        var aClass2 = aClass;
        if (aClass2 == classinfo) {
          return true;
        } else {
          var bases = [].slice.call(aClass2.__bases__);
          while (bases.length) {
            aClass2 = bases.shift();
            if (aClass2 == classinfo) {
              return true;
            }
            if (aClass2.__bases__.length) {
              bases = [].slice.call(aClass2.__bases__).concat(bases);
            }
          }
          return false;
        }
      } catch (exception) {
        return aClass == classinfo || classinfo == object;
      }
    }
    function isinstance(anObject, classinfo) {
      try {
        return "__class__" in anObject ? issubclass(anObject.__class__, classinfo) : issubclass(py_typeof(anObject), classinfo);
      } catch (exception) {
        return issubclass(py_typeof(anObject), classinfo);
      }
    }
    function callable(anObject) {
      return anObject && typeof anObject == "object" && "__call__" in anObject ? true : typeof anObject === "function";
    }
    function repr(anObject) {
      try {
        return anObject.__repr__();
      } catch (exception) {
        try {
          return anObject.__str__();
        } catch (exception2) {
          try {
            if (anObject == null) {
              return "None";
            } else if (anObject.constructor == Object) {
              var result = "{";
              var comma = false;
              for (var attrib in anObject) {
                if (!__specialattrib__(attrib)) {
                  if (attrib.isnumeric()) {
                    var attribRepr = attrib;
                  } else {
                    var attribRepr = "'" + attrib + "'";
                  }
                  if (comma) {
                    result += ", ";
                  } else {
                    comma = true;
                  }
                  result += attribRepr + ": " + repr(anObject[attrib]);
                }
              }
              result += "}";
              return result;
            } else {
              return typeof anObject == "boolean" ? anObject.toString().capitalize() : anObject.toString();
            }
          } catch (exception3) {
            return "<object of type: " + typeof anObject + ">";
          }
        }
      }
    }
    function chr(charCode) {
      return String.fromCharCode(charCode);
    }
    function ord(aChar) {
      return aChar.charCodeAt(0);
    }
    function min_max(f_compare, ...args) {
      let dflt = void 0;
      function key(x) {
        return x;
      }
      if (args.length > 0) {
        if (args[args.length - 1] && args[args.length - 1].hasOwnProperty("__kwargtrans__")) {
          const kwargs = args[args.length - 1];
          args = args.slice(0, -1);
          if (kwargs.hasOwnProperty("py_default")) dflt = kwargs["py_default"];
          if (kwargs.hasOwnProperty("key")) key = kwargs["key"];
          if (Object.prototype.toString.call(key) !== "[object Function]") throw TypeError("object is not callable", new Error());
        }
      }
      if (args.length === 0) throw TypeError("expected at least 1 argument, got 0", new Error());
      if (args.length > 1 && dflt !== void 0) throw TypeError("Cannot specify a default with multiple positional arguments", new Error());
      if (args.length === 1) {
        if (Object.prototype.toString.call(args[0]) !== "[object Array]") throw TypeError("object is not iterable", new Error());
        args = args[0];
      }
      if (args.length === 0) {
        if (dflt === void 0) throw ValueError("arg is an empty sequence", new Error());
        return dflt;
      }
      return args.reduce((max_val, cur_val) => f_compare(key(cur_val), key(max_val)) ? cur_val : max_val);
    }
    function max(...args) {
      return min_max(function(a, b2) {
        return a > b2;
      }, ...args);
    }
    function min(...args) {
      return min_max(function(a, b2) {
        return a < b2;
      }, ...args);
    }
    function bin(nbr) {
      const sign = nbr < 0 ? "-" : "";
      const bin_val = Math.abs(parseInt(nbr)).toString(2);
      return sign.concat("0b", bin_val);
    }
    function oct(nbr) {
      const sign = nbr < 0 ? "-" : "";
      const oct_val = Math.abs(parseInt(nbr)).toString(8);
      return sign.concat("0o", oct_val);
    }
    function hex(nbr) {
      const sign = nbr < 0 ? "-" : "";
      const hex_val = Math.abs(parseInt(nbr)).toString(16);
      return sign.concat("0x", hex_val);
    }
    var abs = Math.abs;
    function round(number, ndigits) {
      if (ndigits) {
        var scale = Math.pow(10, ndigits);
        number *= scale;
      }
      var rounded = Math.round(number);
      if (rounded - number == 0.5 && rounded % 2) {
        rounded -= 1;
      }
      if (ndigits) {
        rounded /= scale;
      }
      return rounded;
    }
    function __jsUsePyNext__() {
      try {
        var result = this.__next__();
        return { value: result, done: false };
      } catch (exception) {
        return { value: void 0, done: true };
      }
    }
    function __pyUseJsNext__() {
      var result = this.next();
      if (result.done) {
        throw StopIteration(new Error());
      } else {
        return result.value;
      }
    }
    function py_iter(iterable) {
      if (typeof iterable == "string" || "__iter__" in iterable) {
        var result = iterable.__iter__();
        result.next = __jsUsePyNext__;
      } else if ("selector" in iterable) {
        var result = list(iterable).__iter__();
        result.next = __jsUsePyNext__;
      } else if ("next" in iterable) {
        var result = iterable;
        if (!("__next__" in result)) {
          result.__next__ = __pyUseJsNext__;
        }
      } else if (Symbol.iterator in iterable) {
        var result = iterable[Symbol.iterator]();
        result.__next__ = __pyUseJsNext__;
      } else {
        throw IterableError(new Error());
      }
      result[Symbol.iterator] = function() {
        return result;
      };
      return result;
    }
    function py_next(iterator, value) {
      try {
        var result = iterator.__next__();
      } catch (exception) {
        var result = iterator.next();
        if (result.done) {
          if (!(value === void 0)) return value;
          throw StopIteration(new Error());
        } else {
          return result.value;
        }
      }
      if (result === void 0) {
        if (!(value === void 0)) return value;
        throw StopIteration(new Error());
      } else {
        return result;
      }
    }
    function __PyIterator__(iterable) {
      this.iterable = iterable;
      this.index = 0;
      this.__len__ = function() {
        return iterable.length;
      };
    }
    __PyIterator__.prototype.__next__ = function() {
      if (this.index < this.iterable.length) {
        return this.iterable[this.index++];
      } else {
        throw StopIteration(new Error());
      }
    };
    function __JsIterator__(iterable) {
      this.iterable = iterable;
      this.index = 0;
    }
    __JsIterator__.prototype.next = function() {
      if (this.index < this.iterable.py_keys.length) {
        return { value: this.index++, done: false };
      } else {
        return { value: void 0, done: true };
      }
    };
    function py_reversed(iterable) {
      iterable = iterable.slice();
      iterable.reverse();
      return iterable;
    }
    function zip() {
      var args = [].slice.call(arguments);
      for (var i = 0; i < args.length; i++) {
        if (typeof args[i] == "string") {
          args[i] = args[i].split("");
        } else if (!Array.isArray(args[i])) {
          args[i] = Array.from(args[i]);
        }
      }
      var shortest = args.length == 0 ? [] : args.reduce(
        function(array0, array1) {
          return array0.length < array1.length ? array0 : array1;
        }
      );
      return shortest.map(
        function(current, index) {
          return args.map(
            function(current2) {
              return current2[index];
            }
          );
        }
      );
    }
    function range(start, stop, step) {
      if (stop == void 0) {
        stop = start;
        start = 0;
      }
      if (step == void 0) {
        step = 1;
      }
      if (step > 0 && start >= stop || step < 0 && start <= stop) {
        return [];
      }
      var result = [];
      for (var i = start; step > 0 ? i < stop : i > stop; i += step) {
        result.push(i);
      }
      return result;
    }
    function any(iterable) {
      for (let item of iterable) {
        if (bool(item)) {
          return true;
        }
      }
      return false;
    }
    function all(iterable) {
      for (let item of iterable) {
        if (!bool(item)) {
          return false;
        }
      }
      return true;
    }
    function sum(iterable) {
      let result = 0;
      for (let item of iterable) {
        result += item;
      }
      return result;
    }
    function* __enumerate__(iterable, start = 0) {
      if (start.hasOwnProperty("__kwargtrans__")) {
        start = start["start"];
      }
      let n = start;
      for (const item of iterable) {
        yield [n, item];
        n += 1;
      }
    }
    var py_enumerate = __enumerate__;
    function list(iterable) {
      let instance = iterable ? Array.from(iterable) : [];
      return instance;
    }
    Array.prototype.__class__ = list;
    list.__name__ = "list";
    list.__bases__ = [object];
    Array.prototype.__iter__ = function() {
      return new __PyIterator__(this);
    };
    Array.prototype.__getslice__ = function(start, stop, step) {
      if (step === null) {
        step = 1;
      }
      if (start === null) {
        start = step < 0 ? -1 : 0;
      }
      if (start < 0) {
        start = Math.max(this.length + start, 0);
      } else if (start > this.length || start === this.length && step < 0) {
        start = this.length > 0 ? this.length - 1 : 0;
      }
      if (stop === null) {
        stop = step < 0 && this.length > 0 ? -1 : this.length;
      } else if (stop < 0) {
        stop = Math.max(this.length + stop, step < 0 && this.length > 0 ? -1 : 0);
      } else if (stop > this.length) {
        stop = this.length;
      }
      if (step === 1) {
        return Array.prototype.slice.call(this, start, stop);
      }
      let result = list([]);
      if (step > 0) {
        for (let index = start; index < stop; index += step) {
          result.push(this[index]);
        }
      } else if (step < 0) {
        for (let index = start; index > stop; index += step) {
          result.push(this[index]);
        }
      } else {
        throw ValueError("slice step cannot be zero", new Error());
      }
      return result;
    };
    Array.prototype.__setslice__ = function(start, stop, step, source) {
      if (step === null) {
        step = 1;
      }
      if (start === null) {
        start = step < 0 ? -1 : 0;
      }
      if (start < 0) {
        start = Math.max(this.length + start, 0);
      } else if (start > this.length || start === this.length && step < 0) {
        start = this.length > 0 ? this.length - 1 : 0;
      }
      if (stop === null) {
        stop = step < 0 && this.length > 0 ? -1 : this.length;
      } else if (stop < 0) {
        stop = Math.max(this.length + stop, step < 0 && this.length > 0 ? -1 : 0);
      } else if (stop > this.length) {
        stop = this.length;
      }
      if (step === 1) {
        Array.prototype.splice.apply(this, [start, stop - start].concat(Array.from(source)));
      } else {
        const seq_len = Math.ceil((stop - start) / step);
        if ((source.length > 0 || seq_len > 0) && seq_len !== source.length) {
          throw ValueError("attempt to assign sequence of size " + source.length + " to extended slice of size " + seq_len, new Error());
        }
        let sourceIndex = 0;
        if (step > 0) {
          for (let targetIndex = start; targetIndex < stop; targetIndex += step) {
            this[targetIndex] = source[sourceIndex++];
          }
        } else if (step < 0) {
          for (let targetIndex = start; targetIndex > stop; targetIndex += step) {
            this[targetIndex] = source[sourceIndex++];
          }
        } else {
          throw ValueError("slice step cannot be zero", new Error());
        }
      }
    };
    Array.prototype.__repr__ = function() {
      if (this.__class__ == set && !this.length) {
        return "set()";
      }
      let result = !this.__class__ || this.__class__ == list ? "[" : this.__class__ == tuple ? "(" : "{";
      for (let index = 0; index < this.length; index++) {
        if (index) {
          result += ", ";
        }
        result += repr(this[index]);
      }
      if (this.__class__ == tuple && this.length == 1) {
        result += ",";
      }
      result += !this.__class__ || this.__class__ == list ? "]" : this.__class__ == tuple ? ")" : "}";
      ;
      return result;
    };
    Array.prototype.__str__ = Array.prototype.__repr__;
    Array.prototype.append = function(element) {
      this.push(element);
    };
    Array.prototype.py_clear = function() {
      this.length = 0;
    };
    Array.prototype.py_copy = function() {
      return this.slice();
    };
    Array.prototype.extend = function(aList) {
      this.push.apply(this, aList);
    };
    Array.prototype.insert = function(index, element) {
      this.splice(index, 0, element);
    };
    Array.prototype.remove = function(element) {
      let index = this.indexOf(element);
      if (index === -1) {
        throw ValueError("list.remove(x): x not in list", new Error());
      }
      this.splice(index, 1);
    };
    Array.prototype.index = function(element) {
      return this.indexOf(element);
    };
    Array.prototype.py_pop = function(index) {
      if (this.length === 0) {
        throw IndexError("pop from empty list", new Error());
      }
      if (index === void 0) {
        return this.pop();
      } else {
        const idx = index < 0 ? this.length + index : index;
        if (this[idx] === void 0) {
          throw IndexError("pop index out of range", new Error());
        }
        return this.splice(idx, 1)[0];
      }
    };
    Array.prototype.py_sort = function() {
      __sort__.apply(null, [this].concat([].slice.apply(arguments)));
    };
    Array.prototype.__add__ = function(aList) {
      return list(this.concat(aList));
    };
    Array.prototype.__mul__ = function(scalar) {
      let result = this;
      for (let i = 1; i < scalar; i++) {
        result = result.concat(this);
      }
      return result;
    };
    Array.prototype.__rmul__ = Array.prototype.__mul__;
    function tuple(iterable) {
      let instance = iterable ? [].slice.apply(iterable) : [];
      instance.__class__ = tuple;
      return instance;
    }
    tuple.__name__ = "tuple";
    tuple.__bases__ = [object];
    function set(iterable) {
      let instance = [];
      if (iterable) {
        for (let index = 0; index < iterable.length; index++) {
          instance.add(iterable[index]);
        }
      }
      instance.__class__ = set;
      return instance;
    }
    set.__name__ = "set";
    set.__bases__ = [object];
    Array.prototype.__bindexOf__ = function(element) {
      element += "";
      let mindex = 0;
      let maxdex = this.length - 1;
      while (mindex <= maxdex) {
        let index = (mindex + maxdex) / 2 | 0;
        let middle = this[index] + "";
        if (middle < element) {
          mindex = index + 1;
        } else if (middle > element) {
          maxdex = index - 1;
        } else {
          return index;
        }
      }
      return -1;
    };
    Array.prototype.add = function(element) {
      if (this.indexOf(element) == -1) {
        this.push(element);
      }
    };
    Array.prototype.discard = function(element) {
      var index = this.indexOf(element);
      if (index != -1) {
        this.splice(index, 1);
      }
    };
    Array.prototype.isdisjoint = function(other) {
      this.sort();
      for (let i = 0; i < other.length; i++) {
        if (this.__bindexOf__(other[i]) != -1) {
          return false;
        }
      }
      return true;
    };
    Array.prototype.issuperset = function(other) {
      this.sort();
      for (let i = 0; i < other.length; i++) {
        if (this.__bindexOf__(other[i]) == -1) {
          return false;
        }
      }
      return true;
    };
    Array.prototype.issubset = function(other) {
      return set(other.slice()).issuperset(this);
    };
    Array.prototype.union = function(other) {
      let result = set(this.slice().sort());
      for (let i = 0; i < other.length; i++) {
        if (result.__bindexOf__(other[i]) == -1) {
          result.push(other[i]);
        }
      }
      return result;
    };
    Array.prototype.intersection = function(other) {
      this.sort();
      let result = set();
      for (let i = 0; i < other.length; i++) {
        if (this.__bindexOf__(other[i]) != -1) {
          result.push(other[i]);
        }
      }
      return result;
    };
    Array.prototype.difference = function(other) {
      let sother = set(other.slice().sort());
      let result = set();
      for (let i = 0; i < this.length; i++) {
        if (sother.__bindexOf__(this[i]) == -1) {
          result.push(this[i]);
        }
      }
      return result;
    };
    Array.prototype.symmetric_difference = function(other) {
      return this.union(other).difference(this.intersection(other));
    };
    Array.prototype.py_update = function() {
      let updated = [].concat.apply(this.slice(), arguments).sort();
      this.py_clear();
      for (let i = 0; i < updated.length; i++) {
        if (updated[i] != updated[i - 1]) {
          this.push(updated[i]);
        }
      }
    };
    Array.prototype.__eq__ = function(other) {
      if (this.length != other.length) {
        return false;
      }
      if (this.__class__ == set) {
        this.sort();
        other.sort();
      }
      for (let i = 0; i < this.length; i++) {
        if (this[i] != other[i]) {
          return false;
        }
      }
      return true;
    };
    Array.prototype.__ne__ = function(other) {
      return !this.__eq__(other);
    };
    Array.prototype.__le__ = function(other) {
      if (this.__class__ == set) {
        return this.issubset(other);
      } else {
        for (let i = 0; i < this.length; i++) {
          if (this[i] > other[i]) {
            return false;
          } else if (this[i] < other[i]) {
            return true;
          }
        }
        return true;
      }
    };
    Array.prototype.__ge__ = function(other) {
      if (this.__class__ == set) {
        return this.issuperset(other);
      } else {
        for (let i = 0; i < this.length; i++) {
          if (this[i] < other[i]) {
            return false;
          } else if (this[i] > other[i]) {
            return true;
          }
        }
        return true;
      }
    };
    Array.prototype.__lt__ = function(other) {
      return this.__class__ == set ? this.issubset(other) && !this.issuperset(other) : !this.__ge__(other);
    };
    Array.prototype.__gt__ = function(other) {
      return this.__class__ == set ? this.issuperset(other) && !this.issubset(other) : !this.__le__(other);
    };
    function bytearray(bytable, encoding) {
      if (bytable == void 0) {
        return new Uint8Array(0);
      } else {
        let aType = py_typeof(bytable);
        if (aType == int) {
          return new Uint8Array(bytable);
        } else if (aType == str) {
          let aBytes = new Uint8Array(len(bytable));
          for (let i = 0; i < len(bytable); i++) {
            aBytes[i] = bytable.charCodeAt(i);
          }
          return aBytes;
        } else if (aType == list || aType == tuple) {
          return new Uint8Array(bytable);
        } else {
          throw py_TypeError;
        }
      }
    }
    var bytes = bytearray;
    Uint8Array.prototype.__add__ = function(aBytes) {
      let result = new Uint8Array(this.length + aBytes.length);
      result.set(this);
      result.set(aBytes, this.length);
      return result;
    };
    Uint8Array.prototype.__mul__ = function(scalar) {
      let result = new Uint8Array(scalar * this.length);
      for (let i = 0; i < scalar; i++) {
        result.set(this, i * this.length);
      }
      return result;
    };
    Uint8Array.prototype.__rmul__ = Uint8Array.prototype.__mul__;
    function str(stringable) {
      if (typeof stringable === "number")
        return stringable.toString();
      else {
        try {
          return stringable.__str__();
        } catch (exception) {
          try {
            return repr(stringable);
          } catch (exception2) {
            return String(stringable);
          }
        }
      }
    }
    String.prototype.__class__ = str;
    str.__name__ = "str";
    str.__bases__ = [object];
    String.prototype.__iter__ = function() {
      new __PyIterator__(this);
    };
    String.prototype.__repr__ = function() {
      return (this.indexOf("'") == -1 ? "'" + this + "'" : '"' + this + '"').py_replace("	", "\\t").py_replace("\n", "\\n");
    };
    String.prototype.__str__ = function() {
      return this;
    };
    String.prototype.capitalize = function() {
      return this.charAt(0).toUpperCase() + this.slice(1);
    };
    String.prototype.endswith = function(suffix, start = 0, end) {
      if (end === void 0) {
        end = this.length;
      }
      const str2 = this.slice(start, end);
      if (suffix instanceof Array) {
        for (var i = 0; i < suffix.length; i++) {
          if (str2.slice(-suffix[i].length) === suffix[i])
            return true;
        }
      } else
        return suffix === "" || str2.slice(-suffix.length) === suffix;
      return false;
    };
    String.prototype.find = function(sub, start) {
      return this.indexOf(sub, start);
    };
    String.prototype.__getslice__ = function(start, stop, step) {
      if (step === null) {
        step = 1;
      }
      if (start === null) {
        start = step < 0 ? -1 : 0;
      }
      if (start < 0) {
        start = Math.max(this.length + start, 0);
      } else if (start > this.length) {
        start = this.length > 0 ? this.length + (step < 0 ? -1 : 0) : 0;
      }
      if (stop === null) {
        stop = step < 0 && this.length > 0 ? -1 : this.length;
      } else if (stop < 0) {
        stop = Math.max(this.length + stop, step < 0 && this.length > 0 ? -1 : 0);
      } else if (stop > this.length) {
        stop = this.length;
      }
      if (step === 1) {
        return this.substring(start, start > stop ? start : stop);
      }
      let result = "";
      if (step > 0) {
        for (var index = start; index < stop; index += step) {
          result = result.concat(this.charAt(index));
        }
      } else if (step < 0) {
        for (var index = start; index > stop; index += step) {
          result = result.concat(this.charAt(index));
        }
      } else {
        throw ValueError("slice step cannot be zero", new Error());
      }
      return result;
    };
    __setproperty__(String.prototype, "format", {
      get: function() {
        return __get__(this, function(self) {
          var args = tuple([].slice.apply(arguments).slice(1));
          var autoIndex = 0;
          return self.replace(/\{(\w*)\}/g, function(match2, key) {
            if (key == "") {
              key = autoIndex++;
            }
            if (key == +key) {
              return args[key] === void 0 ? match2 : str(args[key]);
            } else {
              for (var index = 0; index < args.length; index++) {
                if (typeof args[index] == "object" && args[index][key] !== void 0) {
                  return str(args[index][key]);
                }
              }
              return match2;
            }
          });
        });
      },
      enumerable: true
    });
    String.prototype.isalnum = function() {
      return /^[0-9a-zA-Z]{1,}$/.test(this);
    };
    String.prototype.isalpha = function() {
      return /^[a-zA-Z]{1,}$/.test(this);
    };
    String.prototype.isdecimal = function() {
      return /^[0-9]{1,}$/.test(this);
    };
    String.prototype.isdigit = function() {
      return this.isdecimal();
    };
    String.prototype.islower = function() {
      return /^[a-z]{1,}$/.test(this);
    };
    String.prototype.isupper = function() {
      return /^[A-Z]{1,}$/.test(this);
    };
    String.prototype.isspace = function() {
      return /^[\s]{1,}$/.test(this);
    };
    String.prototype.isnumeric = function() {
      return !isNaN(parseFloat(this)) && isFinite(this);
    };
    String.prototype.join = function(strings) {
      strings = Array.from(strings);
      return strings.join(this);
    };
    String.prototype.lower = function() {
      return this.toLowerCase();
    };
    String.prototype.py_replace = function(old, aNew, maxreplace) {
      if (maxreplace === void 0 || maxreplace < 0) {
        return this.split(old).join(aNew);
      } else if (maxreplace === 0) {
        return this;
      } else {
        const pre = this.split(old, maxreplace).join(aNew);
        const rest = this.slice(this.split(old, maxreplace).join(old).length + 1);
        return pre.concat(rest.length > 0 ? aNew : "", rest);
      }
    };
    String.prototype.lstrip = function() {
      return this.replace(/^\s*/g, "");
    };
    String.prototype.rfind = function(sub, start) {
      return this.lastIndexOf(sub, start);
    };
    String.prototype.rsplit = function(sep, maxsplit) {
      if (sep == void 0 || sep == null) {
        sep = /\s+/;
        var stripped = this.strip();
      } else {
        var stripped = this;
      }
      if (maxsplit == void 0 || maxsplit == -1) {
        return stripped.split(sep);
      } else {
        var result = stripped.split(sep);
        if (maxsplit < result.length) {
          var maxrsplit = result.length - maxsplit;
          return [result.slice(0, maxrsplit).join(sep)].concat(result.slice(maxrsplit));
        } else {
          return result;
        }
      }
    };
    String.prototype.rstrip = function() {
      return this.replace(/\s*$/g, "");
    };
    String.prototype.py_split = function(sep, maxsplit) {
      if (sep == void 0 || sep == null) {
        sep = /\s+/;
        var stripped = this.strip();
      } else {
        var stripped = this;
      }
      if (maxsplit == void 0 || maxsplit == -1) {
        return stripped.split(sep);
      } else {
        var result = stripped.split(sep);
        if (maxsplit < result.length) {
          return result.slice(0, maxsplit).concat([result.slice(maxsplit).join(sep)]);
        } else {
          return result;
        }
      }
    };
    String.prototype.splitlines = function(keepends) {
      if (this.length === 0) {
        return [];
      }
      if (keepends === void 0 || keepends === null || keepends === false) {
        return this.trimEnd().split(/\r?\n|\r|\n/g);
      } else {
        return this.split(/(?<=\n)(?=\n)|(?<=[\r\n])(?=[^\r\n])/g);
      }
    };
    String.prototype.startswith = function(prefix, start = 0, end) {
      if (end === void 0) {
        end = this.length;
      }
      const str2 = this.slice(start, end);
      if (prefix instanceof Array) {
        for (let i = 0; i < prefix.length; i++) {
          if (str2.indexOf(prefix[i]) === 0)
            return true;
        }
      } else {
        return str2.indexOf(prefix) === 0;
      }
      return false;
    };
    String.prototype.strip = function() {
      return this.trim();
    };
    String.prototype.upper = function() {
      return this.toUpperCase();
    };
    String.prototype.__mul__ = function(scalar) {
      var result = "";
      for (var i = 0; i < scalar; i++) {
        result = result + this;
      }
      return result;
    };
    String.prototype.__rmul__ = String.prototype.__mul__;
    function __contains__(element) {
      return this.hasOwnProperty(element);
    }
    function __keys__() {
      var keys = [];
      for (var attrib in this) {
        if (!__specialattrib__(attrib)) {
          keys.push(attrib);
        }
      }
      return keys;
    }
    function __items__() {
      var items = [];
      for (var attrib in this) {
        if (!__specialattrib__(attrib)) {
          items.push([attrib, this[attrib]]);
        }
      }
      return items;
    }
    function __del__(key) {
      delete this[key];
    }
    function __clear__() {
      for (var attrib in this) {
        delete this[attrib];
      }
    }
    function __getdefault__(aKey, aDefault) {
      var result = this[aKey];
      if (result === void 0) {
        result = this["py_" + aKey];
      }
      return result === void 0 ? aDefault === void 0 ? null : aDefault : result;
    }
    function __setdefault__(aKey, aDefault) {
      var result = this[aKey];
      if (result !== void 0) {
        return result;
      }
      var val = aDefault === void 0 ? null : aDefault;
      this[aKey] = val;
      return val;
    }
    function __pop__(aKey, aDefault) {
      var result = this[aKey];
      if (result !== void 0) {
        delete this[aKey];
        return result;
      } else {
        if (aDefault === void 0) {
          throw KeyError(aKey, new Error());
        }
      }
      return aDefault;
    }
    function __popitem__() {
      const aKeys = Object.keys(this);
      if (aKeys.length === 0) {
        throw KeyError("popitem(): dictionary is empty", new Error());
      }
      const aKey = aKeys[aKeys.length - 1];
      const result = tuple([aKey, this[aKey]]);
      delete this[aKey];
      return result;
    }
    function __update__(aDict) {
      for (var aKey in aDict) {
        this[aKey] = aDict[aKey];
      }
    }
    function __copy__() {
      let dNew = {};
      for (let attrib in this) {
        dNew[attrib] = this[attrib];
      }
      return dict(dNew);
    }
    function __fromkeys__(iterable, defVal) {
      if (iterable === void 0) {
        throw TypeError("fromkeys expected at least 1 argument, got 0");
      }
      if (!["[object Array]", "[object String]"].includes(Object.prototype.toString.call(iterable))) {
        throw TypeError("object is not iterable", new Error());
      }
      if (defVal === void 0) defVal = null;
      let dNew = {};
      for (let idx = 0; idx < iterable.length; idx++) {
        dNew[iterable[idx]] = defVal;
      }
      return dict(dNew);
    }
    function __values__() {
      var values = [];
      for (var attrib in this) {
        if (!__specialattrib__(attrib)) {
          values.push(this[attrib]);
        }
      }
      return values;
    }
    function __dgetitem__(aKey) {
      return this[aKey];
    }
    function __dsetitem__(aKey, aValue) {
      this[aKey] = aValue;
    }
    function dict(objectOrPairs) {
      let instance = {};
      if (!objectOrPairs || objectOrPairs instanceof Array) {
        if (objectOrPairs) {
          for (let index = 0; index < objectOrPairs.length; index++) {
            const pair = objectOrPairs[index];
            if (!(pair instanceof Array) || pair.length !== 2) {
              throw ValueError(
                "dict update sequence element #" + index + " has length " + pair.length + "; 2 is required",
                new Error()
              );
            }
            const key = pair[0];
            let val = pair[1];
            if (!(objectOrPairs instanceof Array) && objectOrPairs instanceof Object) {
              if (!isinstance(objectOrPairs, dict)) {
                val = dict(val);
              }
            }
            instance[key] = val;
          }
        }
      } else {
        if (isinstance(objectOrPairs, dict)) {
          const aKeys = objectOrPairs.py_keys();
          for (let index = 0; index < aKeys.length; index++) {
            const key = aKeys[index];
            instance[key] = objectOrPairs[key];
          }
        } else if (objectOrPairs instanceof Object) {
          instance = objectOrPairs;
        } else {
          throw ValueError("Invalid type of object for dict creation", new Error());
        }
      }
      __setproperty__(instance, "__class__", { value: dict, enumerable: false, writable: true });
      __setproperty__(instance, "__contains__", { value: __contains__, enumerable: false });
      __setproperty__(instance, "py_keys", { value: __keys__, enumerable: false });
      __setproperty__(instance, "__iter__", { value: function() {
        new __PyIterator__(this.py_keys());
      }, enumerable: false });
      __setproperty__(instance, Symbol.iterator, { value: function() {
        new __JsIterator__(this.py_keys());
      }, enumerable: false });
      __setproperty__(instance, "py_items", { value: __items__, enumerable: false });
      __setproperty__(instance, "py_del", { value: __del__, enumerable: false });
      __setproperty__(instance, "py_clear", { value: __clear__, enumerable: false });
      __setproperty__(instance, "py_get", { value: __getdefault__, enumerable: false });
      __setproperty__(instance, "py_setdefault", { value: __setdefault__, enumerable: false });
      __setproperty__(instance, "py_pop", { value: __pop__, enumerable: false });
      __setproperty__(instance, "py_popitem", { value: __popitem__, enumerable: false });
      __setproperty__(instance, "py_update", { value: __update__, enumerable: false });
      __setproperty__(instance, "py_copy", { value: __copy__, enumerable: false });
      __setproperty__(instance, "py_values", { value: __values__, enumerable: false });
      __setproperty__(instance, "py_fromkeys", { value: __fromkeys__, enumerable: false });
      __setproperty__(instance, "__getitem__", { value: __dgetitem__, enumerable: false });
      __setproperty__(instance, "__setitem__", { value: __dsetitem__, enumerable: false });
      return instance;
    }
    dict.__name__ = "dict";
    dict.__bases__ = [object];
    dict.py_fromkeys = __fromkeys__;
    function __setdoc__(docString) {
      this.__doc__ = docString;
      return this;
    }
    __setproperty__(Function.prototype, "__setdoc__", { value: __setdoc__, enumerable: false });
    function __jsmod__(a, b2) {
      if (typeof a == "object" && "__mod__" in a) {
        return a.__mod__(b2);
      } else if (typeof b2 == "object" && "__rmod__" in b2) {
        return b2.__rmod__(a);
      } else {
        return a % b2;
      }
    }
    function __mod__(a, b2) {
      if (typeof a == "object" && "__mod__" in a) {
        return a.__mod__(b2);
      } else if (typeof b2 == "object" && "__rmod__" in b2) {
        return b2.__rmod__(a);
      } else {
        return (a % b2 + b2) % b2;
      }
    }
    function __pow__(a, b2) {
      if (typeof a == "object" && "__pow__" in a) {
        return a.__pow__(b2);
      } else if (typeof b2 == "object" && "__rpow__" in b2) {
        return b2.__rpow__(a);
      } else {
        return Math.pow(a, b2);
      }
    }
    var pow = __pow__;
    function __neg__(a) {
      if (typeof a == "object" && "__neg__" in a) {
        return a.__neg__();
      } else {
        return -a;
      }
    }
    function __matmul__(a, b2) {
      return a.__matmul__(b2);
    }
    function __mul__(a, b2) {
      if (typeof a == "object" && "__mul__" in a) {
        return a.__mul__(b2);
      } else if (typeof b2 == "object" && "__rmul__" in b2) {
        return b2.__rmul__(a);
      } else if (typeof a == "string") {
        return a.__mul__(b2);
      } else if (typeof b2 == "string") {
        return b2.__rmul__(a);
      } else {
        return a * b2;
      }
    }
    function __truediv__(a, b2) {
      if (typeof a == "object" && "__truediv__" in a) {
        return a.__truediv__(b2);
      } else if (typeof b2 == "object" && "__rtruediv__" in b2) {
        return b2.__rtruediv__(a);
      } else if (typeof a == "object" && "__div__" in a) {
        return a.__div__(b2);
      } else if (typeof b2 == "object" && "__rdiv__" in b2) {
        return b2.__rdiv__(a);
      } else {
        return a / b2;
      }
    }
    function __floordiv__(a, b2) {
      if (typeof a == "object" && "__floordiv__" in a) {
        return a.__floordiv__(b2);
      } else if (typeof b2 == "object" && "__rfloordiv__" in b2) {
        return b2.__rfloordiv__(a);
      } else if (typeof a == "object" && "__div__" in a) {
        return a.__div__(b2);
      } else if (typeof b2 == "object" && "__rdiv__" in b2) {
        return b2.__rdiv__(a);
      } else {
        return Math.floor(a / b2);
      }
    }
    function __add__(a, b2) {
      if (typeof a == "object" && "__add__" in a) {
        return a.__add__(b2);
      } else if (typeof b2 == "object" && "__radd__" in b2) {
        return b2.__radd__(a);
      } else {
        return a + b2;
      }
    }
    function __sub__(a, b2) {
      if (typeof a == "object" && "__sub__" in a) {
        return a.__sub__(b2);
      } else if (typeof b2 == "object" && "__rsub__" in b2) {
        return b2.__rsub__(a);
      } else {
        return a - b2;
      }
    }
    function __lshift__(a, b2) {
      if (typeof a == "object" && "__lshift__" in a) {
        return a.__lshift__(b2);
      } else if (typeof b2 == "object" && "__rlshift__" in b2) {
        return b2.__rlshift__(a);
      } else {
        return a << b2;
      }
    }
    function __rshift__(a, b2) {
      if (typeof a == "object" && "__rshift__" in a) {
        return a.__rshift__(b2);
      } else if (typeof b2 == "object" && "__rrshift__" in b2) {
        return b2.__rrshift__(a);
      } else {
        return a >> b2;
      }
    }
    function __or__(a, b2) {
      if (typeof a == "object" && "__or__" in a) {
        return a.__or__(b2);
      } else if (typeof b2 == "object" && "__ror__" in b2) {
        return b2.__ror__(a);
      } else {
        return a | b2;
      }
    }
    function __xor__(a, b2) {
      if (typeof a == "object" && "__xor__" in a) {
        return a.__xor__(b2);
      } else if (typeof b2 == "object" && "__rxor__" in b2) {
        return b2.__rxor__(a);
      } else {
        return a ^ b2;
      }
    }
    function __and__(a, b2) {
      if (typeof a == "object" && "__and__" in a) {
        return a.__and__(b2);
      } else if (typeof b2 == "object" && "__rand__" in b2) {
        return b2.__rand__(a);
      } else {
        return a & b2;
      }
    }
    function __eq__(a, b2) {
      if (a !== null && typeof a == "object" && "__eq__" in a) {
        return a.__eq__(b2);
      } else {
        return a == b2;
      }
    }
    function __ne__(a, b2) {
      if (a !== null && typeof a == "object" && "__ne__" in a) {
        return a.__ne__(b2);
      } else {
        return a != b2;
      }
    }
    function __lt__(a, b2) {
      if (typeof a == "object" && "__lt__" in a) {
        return a.__lt__(b2);
      } else {
        return a < b2;
      }
    }
    function __le__(a, b2) {
      if (typeof a == "object" && "__le__" in a) {
        return a.__le__(b2);
      } else {
        return a <= b2;
      }
    }
    function __gt__(a, b2) {
      if (typeof a == "object" && "__gt__" in a) {
        return a.__gt__(b2);
      } else {
        return a > b2;
      }
    }
    function __ge__(a, b2) {
      if (typeof a == "object" && "__ge__" in a) {
        return a.__ge__(b2);
      } else {
        return a >= b2;
      }
    }
    function __imatmul__(a, b2) {
      if ("__imatmul__" in a) {
        return a.__imatmul__(b2);
      } else {
        return a.__matmul__(b2);
      }
    }
    function __ipow__(a, b2) {
      if (typeof a == "object" && "__pow__" in a) {
        return a.__ipow__(b2);
      } else if (typeof a == "object" && "__ipow__" in a) {
        return a.__pow__(b2);
      } else if (typeof b2 == "object" && "__rpow__" in b2) {
        return b2.__rpow__(a);
      } else {
        return Math.pow(a, b2);
      }
    }
    function __ijsmod__(a, b2) {
      if (typeof a == "object" && "__imod__" in a) {
        return a.__ismod__(b2);
      } else if (typeof a == "object" && "__mod__" in a) {
        return a.__mod__(b2);
      } else if (typeof b2 == "object" && "__rpow__" in b2) {
        return b2.__rmod__(a);
      } else {
        return a % b2;
      }
    }
    function __imod__(a, b2) {
      if (typeof a == "object" && "__imod__" in a) {
        return a.__imod__(b2);
      } else if (typeof a == "object" && "__mod__" in a) {
        return a.__mod__(b2);
      } else if (typeof b2 == "object" && "__rmod__" in b2) {
        return b2.__rmod__(a);
      } else {
        return (a % b2 + b2) % b2;
      }
    }
    function __imul__(a, b2) {
      if (typeof a == "object" && "__imul__" in a) {
        return a.__imul__(b2);
      } else if (typeof a == "object" && "__mul__" in a) {
        return a = a.__mul__(b2);
      } else if (typeof b2 == "object" && "__rmul__" in b2) {
        return a = b2.__rmul__(a);
      } else if (typeof a == "string") {
        return a = a.__mul__(b2);
      } else if (typeof b2 == "string") {
        return a = b2.__rmul__(a);
      } else {
        return a *= b2;
      }
    }
    function __idiv__(a, b2) {
      if (typeof a == "object" && "__idiv__" in a) {
        return a.__idiv__(b2);
      } else if (typeof a == "object" && "__div__" in a) {
        return a = a.__div__(b2);
      } else if (typeof b2 == "object" && "__rdiv__" in b2) {
        return a = b2.__rdiv__(a);
      } else {
        return a /= b2;
      }
    }
    function __iadd__(a, b2) {
      if (typeof a == "object" && "__iadd__" in a) {
        return a.__iadd__(b2);
      } else if (typeof a == "object" && "__add__" in a) {
        return a = a.__add__(b2);
      } else if (typeof b2 == "object" && "__radd__" in b2) {
        return a = b2.__radd__(a);
      } else {
        return a += b2;
      }
    }
    function __isub__(a, b2) {
      if (typeof a == "object" && "__isub__" in a) {
        return a.__isub__(b2);
      } else if (typeof a == "object" && "__sub__" in a) {
        return a = a.__sub__(b2);
      } else if (typeof b2 == "object" && "__rsub__" in b2) {
        return a = b2.__rsub__(a);
      } else {
        return a -= b2;
      }
    }
    function __ilshift__(a, b2) {
      if (typeof a == "object" && "__ilshift__" in a) {
        return a.__ilshift__(b2);
      } else if (typeof a == "object" && "__lshift__" in a) {
        return a = a.__lshift__(b2);
      } else if (typeof b2 == "object" && "__rlshift__" in b2) {
        return a = b2.__rlshift__(a);
      } else {
        return a <<= b2;
      }
    }
    function __irshift__(a, b2) {
      if (typeof a == "object" && "__irshift__" in a) {
        return a.__irshift__(b2);
      } else if (typeof a == "object" && "__rshift__" in a) {
        return a = a.__rshift__(b2);
      } else if (typeof b2 == "object" && "__rrshift__" in b2) {
        return a = b2.__rrshift__(a);
      } else {
        return a >>= b2;
      }
    }
    function __ior__(a, b2) {
      if (typeof a == "object" && "__ior__" in a) {
        return a.__ior__(b2);
      } else if (typeof a == "object" && "__or__" in a) {
        return a = a.__or__(b2);
      } else if (typeof b2 == "object" && "__ror__" in b2) {
        return a = b2.__ror__(a);
      } else {
        return a |= b2;
      }
    }
    function __ixor__(a, b2) {
      if (typeof a == "object" && "__ixor__" in a) {
        return a.__ixor__(b2);
      } else if (typeof a == "object" && "__xor__" in a) {
        return a = a.__xor__(b2);
      } else if (typeof b2 == "object" && "__rxor__" in b2) {
        return a = b2.__rxor__(a);
      } else {
        return a ^= b2;
      }
    }
    function __iand__(a, b2) {
      if (typeof a == "object" && "__iand__" in a) {
        return a.__iand__(b2);
      } else if (typeof a == "object" && "__and__" in a) {
        return a = a.__and__(b2);
      } else if (typeof b2 == "object" && "__rand__" in b2) {
        return a = b2.__rand__(a);
      } else {
        return a &= b2;
      }
    }
    function __getitem__(container, key) {
      if (typeof container == "object" && "__getitem__" in container) {
        return container.__getitem__(key);
      } else if (["[object Array]", "[object String]"].includes(Object.prototype.toString.call(container))) {
        const result = container[key < 0 ? container.length + key : key];
        if (result === void 0) {
          throw IndexError("index out of range", new Error());
        }
        return result;
      } else {
        return container[key];
      }
    }
    function __setitem__(container, key, value) {
      if (typeof container == "object" && "__setitem__" in container) {
        container.__setitem__(key, value);
      } else if ((typeof container == "string" || container instanceof Array) && key < 0) {
        container[container.length + key] = value;
      } else {
        container[key] = value;
      }
    }
    function __getslice__(container, lower, upper, step) {
      if (typeof container == "object" && "__getitem__" in container) {
        return container.__getitem__([lower, upper, step]);
      } else {
        return container.__getslice__(lower, upper, step);
      }
    }
    function __setslice__(container, lower, upper, step, value) {
      if (typeof container == "object" && "__setitem__" in container) {
        container.__setitem__([lower, upper, step], value);
      } else {
        container.__setslice__(lower, upper, step, value);
      }
    }
    var BaseException = __class__("BaseException", [object], {
      __module__: __name__23
    });
    var Exception = __class__("Exception", [BaseException], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self) {
          var kwargs = dict();
          if (arguments.length) {
            var __ilastarg0__ = arguments.length - 1;
            if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__ = arguments[__ilastarg0__--];
              for (var __attrib0__ in __allkwargs0__) {
                switch (__attrib0__) {
                  case "self":
                    var self = __allkwargs0__[__attrib0__];
                    break;
                  default:
                    kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
                }
              }
              delete kwargs.__kwargtrans__;
            }
            var args = tuple([].slice.apply(arguments).slice(1, __ilastarg0__ + 1));
          } else {
            var args = tuple();
          }
          self.__args__ = args;
          if (__ne__(kwargs.error, null)) {
            self.stack = kwargs.error.stack;
          } else if (Error) {
            self.stack = new __call__(Error, null).stack;
          } else {
            self.stack = "No stack trace available";
          }
        });
      },
      get __repr__() {
        return __get__(this, function(self) {
          if (__gt__(__call__(len, null, self.__args__), 1)) {
            return (function() {
              var __accu0__ = "{}{}";
              return __call__(__accu0__.format, __accu0__, self.__class__.__name__, __call__(repr, null, __call__(tuple, null, self.__args__)));
            })();
          } else if (__call__(len, null, self.__args__)) {
            return (function() {
              var __accu0__ = "{}({})";
              return __call__(__accu0__.format, __accu0__, self.__class__.__name__, __call__(repr, null, __getitem__(self.__args__, 0)));
            })();
          } else {
            return (function() {
              var __accu0__ = "{}()";
              return __call__(__accu0__.format, __accu0__, self.__class__.__name__);
            })();
          }
        });
      },
      get __str__() {
        return __get__(this, function(self) {
          if (__gt__(__call__(len, null, self.__args__), 1)) {
            return __call__(str, null, __call__(tuple, null, self.__args__));
          } else if (__call__(len, null, self.__args__)) {
            return __call__(str, null, __getitem__(self.__args__, 0));
          } else {
            return "";
          }
        });
      }
    });
    var IterableError = __class__("IterableError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, "Can't iterate over non-iterable", __kwargtrans__({ error }));
          })();
        });
      }
    });
    var StopIteration = __class__("StopIteration", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, "Iterator exhausted", __kwargtrans__({ error }));
          })();
        });
      }
    });
    var ValueError = __class__("ValueError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
          })();
        });
      }
    });
    var KeyError = __class__("KeyError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
          })();
        });
      }
    });
    var AssertionError = __class__("AssertionError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          if (message) {
            (function() {
              var __accu0__ = Exception;
              return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
            })();
          } else {
            (function() {
              var __accu0__ = Exception;
              return __call__(__accu0__.__init__, __accu0__, self, __kwargtrans__({ error }));
            })();
          }
        });
      }
    });
    var NotImplementedError = __class__("NotImplementedError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
          })();
        });
      }
    });
    var IndexError = __class__("IndexError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
          })();
        });
      }
    });
    var AttributeError = __class__("AttributeError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
          })();
        });
      }
    });
    var py_TypeError = __class__("py_TypeError", [Exception], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self, message, error) {
          (function() {
            var __accu0__ = Exception;
            return __call__(__accu0__.__init__, __accu0__, self, message, __kwargtrans__({ error }));
          })();
        });
      }
    });
    var Warning = __class__("Warning", [Exception], {
      __module__: __name__23
    });
    var UserWarning = __class__("UserWarning", [Warning], {
      __module__: __name__23
    });
    var DeprecationWarning = __class__("DeprecationWarning", [Warning], {
      __module__: __name__23
    });
    var RuntimeWarning = __class__("RuntimeWarning", [Warning], {
      __module__: __name__23
    });
    var _sort = function(iterable, key, reverse) {
      if (typeof key == "undefined" || key != null && key.hasOwnProperty("__kwargtrans__")) {
        ;
        var key = null;
      }
      ;
      if (typeof reverse == "undefined" || reverse != null && reverse.hasOwnProperty("__kwargtrans__")) {
        ;
        var reverse = false;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "iterable":
                var iterable = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "reverse":
                var reverse = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (key) {
        (function() {
          var __accu0__ = iterable;
          return __call__(__accu0__.sort, __accu0__, (function __lambda__(a, b2) {
            if (arguments.length) {
              var __ilastarg0__2 = arguments.length - 1;
              if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
                var __allkwargs0__2 = arguments[__ilastarg0__2--];
                for (var __attrib0__2 in __allkwargs0__2) {
                  switch (__attrib0__2) {
                    case "a":
                      var a = __allkwargs0__2[__attrib0__2];
                      break;
                    case "b":
                      var b2 = __allkwargs0__2[__attrib0__2];
                      break;
                  }
                }
              }
            } else {
            }
            return __lt__(__call__(key, null, a), __call__(key, null, b2)) ? __neg__(1) : 1;
          }));
        })();
      } else {
        (function() {
          var __accu0__ = iterable;
          return __call__(__accu0__.sort, __accu0__, (function __lambda__(a, b2) {
            if (arguments.length) {
              var __ilastarg0__2 = arguments.length - 1;
              if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
                var __allkwargs0__2 = arguments[__ilastarg0__2--];
                for (var __attrib0__2 in __allkwargs0__2) {
                  switch (__attrib0__2) {
                    case "a":
                      var a = __allkwargs0__2[__attrib0__2];
                      break;
                    case "b":
                      var b2 = __allkwargs0__2[__attrib0__2];
                      break;
                  }
                }
              }
            } else {
            }
            return __lt__(a, b2) ? __neg__(1) : 1;
          }));
        })();
      }
      if (reverse) {
        (function() {
          var __accu0__ = iterable;
          return __call__(__accu0__.reverse, __accu0__);
        })();
      }
    };
    var sorted = function(iterable) {
      var key = null;
      var reverse = false;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "iterable":
                var iterable = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "reverse":
                var reverse = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (__eq__(py_typeof(iterable), dict)) {
        var result = __call__(py_copy, null, (function() {
          var __accu0__ = iterable;
          return __call__(__accu0__.py_keys, __accu0__);
        })());
      } else {
        var result = __call__(py_copy, null, iterable);
      }
      __call__(_sort, null, result, key, reverse);
      return result;
    };
    var __sort__ = function(iterable) {
      var key = null;
      var reverse = false;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "iterable":
                var iterable = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "reverse":
                var reverse = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      __call__(_sort, null, iterable, key, reverse);
    };
    var map = function(func) {
      var iterables = tuple([].slice.apply(arguments).slice(1));
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = __call__(zip, null, ...iterables);
        for (var __index0__ = 0; __index0__ < len(__iterable0__); __index0__++) {
          var py_items = __getitem__(__iterable0__, __index0__);
          (function() {
            var __accu1__ = __accu0__;
            return __call__(__accu1__.append, __accu1__, __call__(func, null, ...py_items));
          })();
        }
        return __accu0__;
      })();
    };
    var filter = function(func, iterable) {
      if (__eq__(func, null)) {
        var func = bool;
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = iterable;
        for (var __index0__ = 0; __index0__ < len(__iterable0__); __index0__++) {
          var item = __getitem__(__iterable0__, __index0__);
          if (__call__(func, null, item)) {
            (function() {
              var __accu1__ = __accu0__;
              return __call__(__accu1__.append, __accu1__, item);
            })();
          }
        }
        return __accu0__;
      })();
    };
    var divmod = function(n, d) {
      return tuple([__floordiv__(n, d), __mod__(n, d)]);
    };
    var __Terminal__ = __class__("__Terminal__", [object], {
      __module__: __name__23,
      get __init__() {
        return __get__(this, function(self) {
          self.buffer = "";
          try {
            self.element = (function() {
              var __accu0__ = document;
              return __call__(__accu0__.getElementById, __accu0__, "__terminal__");
            })();
          } catch (__except0__) {
            self.element = null;
          }
          if (self.element) {
            self.element.style.overflowX = "auto";
            self.element.style.boxSizing = "border-box";
            self.element.style.padding = "5px";
            self.element.innerHTML = "_";
          }
        });
      },
      get print() {
        return __get__(this, function(self) {
          var sep = " ";
          var end = "\n";
          if (arguments.length) {
            var __ilastarg0__ = arguments.length - 1;
            if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__ = arguments[__ilastarg0__--];
              for (var __attrib0__ in __allkwargs0__) {
                switch (__attrib0__) {
                  case "self":
                    var self = __allkwargs0__[__attrib0__];
                    break;
                  case "sep":
                    var sep = __allkwargs0__[__attrib0__];
                    break;
                  case "end":
                    var end = __allkwargs0__[__attrib0__];
                    break;
                }
              }
            }
            var args = tuple([].slice.apply(arguments).slice(1, __ilastarg0__ + 1));
          } else {
            var args = tuple();
          }
          self.buffer = __getslice__((function() {
            var __accu0__ = "{}{}{}";
            return __call__(__accu0__.format, __accu0__, self.buffer, (function() {
              var __accu1__ = sep;
              return __call__(__accu1__.join, __accu1__, (function() {
                var __accu2__ = [];
                var __iterable0__ = args;
                for (var __index0__ = 0; __index0__ < len(__iterable0__); __index0__++) {
                  var arg = __getitem__(__iterable0__, __index0__);
                  (function() {
                    var __accu3__ = __accu2__;
                    return __call__(__accu3__.append, __accu3__, __call__(str, null, arg));
                  })();
                }
                return __accu2__;
              })());
            })(), end);
          })(), __neg__(4096), null, 1);
          if (self.element) {
            self.element.innerHTML = (function() {
              var __accu0__ = (function() {
                var __accu1__ = self.buffer;
                return __call__(__accu1__.py_replace, __accu1__, "\n", "<br>");
              })();
              return __call__(__accu0__.py_replace, __accu0__, " ", "&nbsp");
            })();
            self.element.scrollTop = self.element.scrollHeight;
          } else {
            (function() {
              var __accu0__ = console;
              return __call__(__accu0__.log, __accu0__, (function() {
                var __accu1__ = sep;
                return __call__(__accu1__.join, __accu1__, (function() {
                  var __accu2__ = [];
                  var __iterable0__ = args;
                  for (var __index0__ = 0; __index0__ < len(__iterable0__); __index0__++) {
                    var arg = __getitem__(__iterable0__, __index0__);
                    (function() {
                      var __accu3__ = __accu2__;
                      return __call__(__accu3__.append, __accu3__, __call__(str, null, arg));
                    })();
                  }
                  return __accu2__;
                })());
              })());
            })();
          }
        });
      },
      get input() {
        return __get__(this, function(self, question) {
          if (arguments.length) {
            var __ilastarg0__ = arguments.length - 1;
            if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__ = arguments[__ilastarg0__--];
              for (var __attrib0__ in __allkwargs0__) {
                switch (__attrib0__) {
                  case "self":
                    var self = __allkwargs0__[__attrib0__];
                    break;
                  case "question":
                    var question = __allkwargs0__[__attrib0__];
                    break;
                }
              }
            }
          } else {
          }
          (function() {
            var __accu0__ = self;
            return __call__(__accu0__.print, __accu0__, (function() {
              var __accu1__ = "{}";
              return __call__(__accu1__.format, __accu1__, question);
            })(), __kwargtrans__({ end: "" }));
          })();
          var answer = (function() {
            var __accu0__ = window;
            return __call__(__accu0__.prompt, __accu0__, (function() {
              var __accu1__ = "\n";
              return __call__(__accu1__.join, __accu1__, __getslice__((function() {
                var __accu2__ = self.buffer;
                return __call__(__accu2__.py_split, __accu2__, "\n");
              })(), __neg__(8), null, 1));
            })());
          })();
          (function() {
            var __accu0__ = self;
            return __call__(__accu0__.print, __accu0__, answer);
          })();
          return answer;
        });
      }
    });
    var __terminal__ = __call__(__Terminal__, null);
    var print = __terminal__.print;
    var input = __terminal__.input;
    return __toCommonJS(org_transcrypt_runtime_exports2);
  })();
  return tcPrivate;
})();
var rt0 = singleton["AssertionError"];
var rt1 = singleton["AttributeError"];
var rt2 = singleton["BaseException"];
var rt3 = singleton["DeprecationWarning"];
var rt4 = singleton["Exception"];
var rt5 = singleton["IndexError"];
var rt6 = singleton["IterableError"];
var rt7 = singleton["KeyError"];
var rt8 = singleton["NotImplementedError"];
var rt9 = singleton["RuntimeWarning"];
var rt10 = singleton["StopIteration"];
var rt11 = singleton["UserWarning"];
var rt12 = singleton["ValueError"];
var rt13 = singleton["Warning"];
var rt14 = singleton["__JsIterator__"];
var rt15 = singleton["__PyIterator__"];
var rt16 = singleton["__Terminal__"];
var rt17 = singleton["__add__"];
var rt18 = singleton["__and__"];
var rt19 = singleton["__call__"];
var rt20 = singleton["__class__"];
var rt21 = singleton["__envir__"];
var rt22 = singleton["__eq__"];
var rt23 = singleton["__floordiv__"];
var rt24 = singleton["__ge__"];
var rt25 = singleton["__get__"];
var rt26 = singleton["__getcm__"];
var rt27 = singleton["__getitem__"];
var rt28 = singleton["__getslice__"];
var rt29 = singleton["__getsm__"];
var rt30 = singleton["__gt__"];
var rt31 = singleton["__i__"];
var rt32 = singleton["__iadd__"];
var rt33 = singleton["__iand__"];
var rt34 = singleton["__idiv__"];
var rt35 = singleton["__ijsmod__"];
var rt36 = singleton["__ilshift__"];
var rt37 = singleton["__imatmul__"];
var rt38 = singleton["__imod__"];
var rt39 = singleton["__imul__"];
var rt40 = singleton["__in__"];
var rt41 = singleton["__init__"];
var rt42 = singleton["__ior__"];
var rt43 = singleton["__ipow__"];
var rt44 = singleton["__irshift__"];
var rt45 = singleton["__isub__"];
var rt46 = singleton["__ixor__"];
var rt47 = singleton["__jsUsePyNext__"];
var rt48 = singleton["__jsmod__"];
var rt49 = singleton["__k__"];
var rt50 = singleton["__kwargtrans__"];
var rt51 = singleton["__le__"];
var rt52 = singleton["__lshift__"];
var rt53 = singleton["__lt__"];
var rt54 = singleton["__matmul__"];
var rt55 = singleton["__mergefields__"];
var rt56 = singleton["__mergekwargtrans__"];
var rt57 = singleton["__mod__"];
var rt58 = singleton["__mul__"];
var rt59 = singleton["__ne__"];
var rt60 = singleton["__neg__"];
var rt61 = singleton["__nest__"];
var rt62 = singleton["__or__"];
var rt63 = singleton["__pow__"];
var rt64 = singleton["__pragma__"];
var rt65 = singleton["__pyUseJsNext__"];
var rt66 = singleton["__rshift__"];
var rt67 = singleton["__setitem__"];
var rt68 = singleton["__setproperty__"];
var rt69 = singleton["__setslice__"];
var rt70 = singleton["__sort__"];
var rt71 = singleton["__specialattrib__"];
var rt72 = singleton["__sub__"];
var rt73 = singleton["__super__"];
var rt74 = singleton["__t__"];
var rt75 = singleton["__terminal__"];
var rt76 = singleton["__truediv__"];
var rt77 = singleton["__withblock__"];
var rt78 = singleton["__xor__"];
var rt79 = singleton["_sort"];
var rt80 = singleton["abs"];
var rt81 = singleton["all"];
var rt82 = singleton["any"];
var rt83 = singleton["assert"];
var rt84 = singleton["bin"];
var rt85 = singleton["bool"];
var rt86 = singleton["bytearray"];
var rt87 = singleton["bytes"];
var rt88 = singleton["callable"];
var rt89 = singleton["chr"];
var rt90 = singleton["delattr"];
var rt91 = singleton["dict"];
var rt92 = singleton["dir"];
var rt93 = singleton["divmod"];
var rt94 = singleton["filter"];
var rt95 = singleton["float"];
var rt96 = singleton["getattr"];
var rt97 = singleton["hasattr"];
var rt98 = singleton["hex"];
var rt99 = singleton["input"];
var rt100 = singleton["int"];
var rt101 = singleton["isinstance"];
var rt102 = singleton["issubclass"];
var rt103 = singleton["len"];
var rt104 = singleton["list"];
var rt105 = singleton["map"];
var rt106 = singleton["max"];
var rt107 = singleton["min"];
var rt108 = singleton["object"];
var rt109 = singleton["oct"];
var rt110 = singleton["ord"];
var rt111 = singleton["pow"];
var rt112 = singleton["print"];
var rt113 = singleton["property"];
var rt114 = singleton["py_TypeError"];
var rt115 = singleton["py_enumerate"];
var rt116 = singleton["py_iter"];
var rt117 = singleton["py_metatype"];
var rt118 = singleton["py_next"];
var rt119 = singleton["py_reversed"];
var rt120 = singleton["py_typeof"];
var rt121 = singleton["range"];
var rt122 = singleton["repr"];
var rt123 = singleton["round"];
var rt124 = singleton["set"];
var rt125 = singleton["setattr"];
var rt126 = singleton["sorted"];
var rt127 = singleton["str"];
var rt128 = singleton["sum"];
var rt129 = singleton["tuple"];
var rt130 = singleton["zip"];

// __target__/session_core.js
var session_core_exports = {};
__export(session_core_exports, {
  Session: () => Session,
  cookie_url_parts: () => cookie_url_parts,
  is_mapping: () => is_mapping,
  merge_hooks: () => merge_hooks,
  merge_setting: () => merge_setting,
  persist_response_cookies: () => persist_response_cookies,
  persist_session_cookies: () => persist_session_cookies,
  readable_manual_redirects: () => readable_manual_redirects,
  retry_digest_auth: () => retry_digest_auth
});

// __target__/fetch_transport.js
function supportsNodeCookies() {
  return typeof process !== "undefined" && process.release?.name === "node" && typeof process.versions?.node === "string" && typeof window === "undefined";
}
function collectResponseHeaders(response, enableCookies) {
  const result = Array.from(response.headers.entries());
  if (enableCookies && typeof response.headers.getSetCookie === "function") {
    const filtered = result.filter(
      ([key]) => key.toLowerCase() !== "set-cookie"
    );
    for (const cookie of response.headers.getSetCookie()) {
      filtered.push(["set-cookie", cookie]);
    }
    return filtered;
  }
  return result;
}
var TransportError = class extends Error {
  constructor(code, message, cause = null) {
    super(message);
    this.name = "TransportError";
    this.code = code;
    this.cause = cause;
  }
};
var forbiddenHeaders = /* @__PURE__ */ new Set([
  "host",
  "content-length",
  "connection",
  "transfer-encoding",
  "accept-encoding",
  "cookie",
  "cookie2",
  "proxy-authorization",
  "origin",
  "referer",
  "upgrade",
  "keep-alive",
  "te",
  "trailer",
  "expect",
  "via",
  "date",
  "user-agent",
  "access-control-request-headers",
  "access-control-request-method"
]);
function prepareHeaders(input = [], enableCookies = false) {
  const headers = new Headers();
  const omitted = [];
  const entries = Array.isArray(input) ? input : Object.entries(input);
  for (const [key, value] of entries) {
    const lower = key.toLowerCase();
    if (forbiddenHeaders.has(lower) && !(lower === "cookie" && enableCookies && supportsNodeCookies()) || lower.startsWith("proxy-") || lower.startsWith("sec-")) {
      omitted.push(key);
      continue;
    }
    headers.append(key, value);
  }
  return { headers, omitted };
}
async function fetchRequest(options3) {
  const controller = new AbortController();
  let timer = null;
  let timedOut = false;
  let externalAbort = null;
  const started = performance.now();
  try {
    const url = new URL(options3.url);
    if (!["http:", "https:"].includes(url.protocol)) {
      throw new TransportError(
        "INVALID_URL",
        "Only HTTP and HTTPS are supported"
      );
    }
    if (url.username || url.password) {
      throw new TransportError(
        "INVALID_URL",
        "URL credentials must be processed before dispatch"
      );
    }
    const method = (options3.method || "GET").toUpperCase();
    const enableCookies = supportsNodeCookies() && options3.requests_cookie_jar === true && options3.redirect === "manual";
    const { headers, omitted } = prepareHeaders(
      options3.headers || [],
      enableCookies
    );
    const timeout = options3.timeout_ms ?? null;
    if (timeout !== null) {
      if (!Number.isFinite(timeout) || timeout < 0) {
        throw new TransportError(
          "INVALID_TIMEOUT",
          "Invalid timeout"
        );
      }
      timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeout);
    }
    if (options3.signal) {
      externalAbort = () => controller.abort();
      if (options3.signal.aborted) {
        controller.abort();
      } else {
        options3.signal.addEventListener(
          "abort",
          externalAbort,
          { once: true }
        );
      }
    }
    const init = {
      method,
      headers,
      signal: controller.signal,
      credentials: options3.sxConfig?.credentials ?? options3.credentials ?? "same-origin",
      redirect: options3.redirect ?? "follow",
      cache: "no-store"
    };
    if (method !== "GET" && method !== "HEAD") {
      if (options3.body != null) {
        init.body = options3.body;
      }
    } else if (options3.body != null) {
      throw new TransportError(
        "UNSUPPORTED_BODY",
        "Fetch does not support GET or HEAD bodies"
      );
    }
    const cfg = options3.sxConfig;
    if(cfg?.upload){
      if(method==="GET"||method==="HEAD")throw new TypeError("Upload requires a request body");
      if(cfg.used)throw new TypeError("A streamed upload cannot be replayed");
      cfg.used=true;
      let duplex=false;
      const probe=new globalThis.Request(url.href,{method:"POST",body:new ReadableStream({start(c){c.close();}}),
        get duplex(){duplex=true;return "half";}});
      if(!duplex || probe.headers.has("Content-Type"))throw new TypeError("Fetch streaming uploads unavailable in this browser");
      init.duplex="half";
      init.redirect="error";
      init.body=sxUpload(cfg.upload);
    }
    const response = await fetch(url.href, init);
    const sxHeaderMs=performance.now()-started;
    const sxBody=cfg && (cfg.live || cfg.limit!==Infinity || cfg.idle!==undefined)
      ? {response,controller,idle:cfg.idle===undefined?timeout:cfg.idle} : null;
    const content=sxBody ? new Uint8Array(0) : new Uint8Array(await response.arrayBuffer());
    return {
      sxBody,sxConfig:cfg,sxHeaderMs,
      status_code: response.status,
      reason: response.statusText,
      url: response.url,
      headers: collectResponseHeaders(response, enableCookies),
      content,
      redirected: response.redirected,
      response_type: response.type,
      elapsed_ms: performance.now() - started,
      omitted_headers: omitted,
      already_decoded: true
    };
  } catch (error) {
    if (error instanceof TransportError) {
      throw error;
    }
    if (timedOut) {
      throw new TransportError(
        "TIMEOUT",
        "Request timed out",
        error
      );
    }
    if (controller.signal.aborted) {
      throw new TransportError(
        "CANCELLED",
        "Request cancelled",
        error
      );
    }
    throw new TransportError(
      "NETWORK_ERROR",
      error.message || "Network request failed",
      error
    );
  } finally {
    if (timer !== null) {
      clearTimeout(timer);
    }
    if (options3.signal && externalAbort) {
      options3.signal.removeEventListener(
        "abort",
        externalAbort
      );
    }
  }
}

// __target__/network_compat.js
var __name__ = "network_compat";
var NetworkError = rt20("NetworkError", [rt4], {
  __module__: __name__
});
var NetworkInvalidURL = rt20("NetworkInvalidURL", [NetworkError], {
  __module__: __name__
});
var NetworkUnsupportedBody = rt20("NetworkUnsupportedBody", [NetworkError], {
  __module__: __name__
});
var NetworkTimeout = rt20("NetworkTimeout", [NetworkError], {
  __module__: __name__
});
var NetworkCancelled = rt20("NetworkCancelled", [NetworkError], {
  __module__: __name__
});
var NetworkResponse = rt20("NetworkResponse", [rt108], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, raw) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "raw":
                var raw = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.status_code = raw.status_code;
      self.reason = raw.reason;
      self.url = raw.url;
      self.headers = raw.headers;
      self.sxBody=raw.sxBody;
      self.sxConfig=raw.sxConfig;
      self.content = raw.content;
      self.elapsed_ms = raw.elapsed_ms;
      self.sxHeaderMs=raw.sxHeaderMs;
      self.redirected = raw.redirected;
      self.already_decoded = raw.already_decoded;
      self.omitted_headers = raw.omitted_headers;
    });
  }
});
var send_request = async function(method, url, headers, body, timeout, follow_redirects, credentials) {
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof body == "undefined" || body != null && body.hasOwnProperty("__kwargtrans__")) {
    ;
    var body = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = true;
  }
  ;
  if (typeof credentials == "undefined" || credentials != null && credentials.hasOwnProperty("__kwargtrans__")) {
    ;
    var credentials = "same-origin";
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "method":
            var method = __allkwargs0__[__attrib0__];
            break;
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "body":
            var body = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "credentials":
            var credentials = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  const pair=Array.isArray(timeout)?sxPair(timeout):null;
  var timeout_ms = pair?.first ?? null;
  if (!pair && timeout !== null) {
    var timeout_ms = rt58(timeout, 1e3);
  }
  var redirect = follow_redirects ? "follow" : "manual";
  var options3 = rt91({ "method": method, "url": url, "headers": headers || [], "body": body, "timeout_ms": timeout_ms, "redirect": redirect, "credentials": credentials, "requests_cookie_jar": true });
  var raw = null;
  var error_code = null;
  var error_message = "";
  try {
    options3.sxConfig = arguments[2]?.sxConfig;
    if(pair){
      const cfg=options3.sxConfig || new StreamOptions({});
      cfg.idle=cfg.idle===undefined?pair.read:cfg.idle;
      cfg.pairTimeout=true;
      options3.sxConfig=cfg;
    }
    if(options3.sxConfig?.signal) options3.signal=options3.sxConfig.signal;
    raw = await fetchRequest(options3);
  } catch (error) {
    error_code = error.code || "NETWORK_ERROR";
    error_message = error.message || "Network failed";
  }
  if (error_code !== null) {
    if (rt22(error_code, "TIMEOUT")) {
      var __except0__ = rt19(NetworkTimeout, null, error_message);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if (rt22(error_code, "CANCELLED")) {
      var __except0__ = rt19(NetworkCancelled, null, error_message);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if (rt22(error_code, "INVALID_URL")) {
      var __except0__ = rt19(NetworkInvalidURL, null, error_message);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if (rt22(error_code, "UNSUPPORTED_BODY")) {
      var __except0__ = rt19(NetworkUnsupportedBody, null, error_message);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    var __except0__ = rt19(NetworkError, null, error_message);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return rt19(NetworkResponse, null, raw);
};

// __target__/exceptions_core.js
var exceptions_core_exports = {};
__export(exceptions_core_exports, {
  JSONDecodeError: () => JSONDecodeError,
  BaseHTTPError: () => BaseHTTPError,
  ChunkedEncodingError: () => ChunkedEncodingError,
  ConnectTimeout: () => ConnectTimeout,
  ConnectionError: () => ConnectionError,
  ContentDecodingError: () => ContentDecodingError,
  FileModeWarning: () => FileModeWarning,
  HTTPError: () => HTTPError,
  InvalidHeader: () => InvalidHeader,
  InvalidJSONError: () => InvalidJSONError,
  InvalidProxyURL: () => InvalidProxyURL,
  InvalidSchema: () => InvalidSchema,
  InvalidURL: () => InvalidURL,
  MissingSchema: () => MissingSchema,
  ProxyError: () => ProxyError,
  ReadTimeout: () => ReadTimeout,
  RequestException: () => RequestException,
  RequestsDependencyWarning: () => RequestsDependencyWarning,
  RequestsWarning: () => RequestsWarning,
  RetryError: () => RetryError,
  SSLError: () => SSLError,
  StreamConsumedError: () => StreamConsumedError,
  Timeout: () => Timeout,
  TooManyRedirects: () => TooManyRedirects,
  URLRequired: () => URLRequired,
  UnrewindableBodyError: () => UnrewindableBodyError
});
var __name__2 = "exceptions_core";
var BaseHTTPError = rt20("BaseHTTPError", [rt4], {
  __module__: __name__2
});
var RequestException = rt20("RequestException", [rt4], {
  __module__: __name__2,
  get __init__() {
    return rt25(this, function(self) {
      var kwargs = rt91();
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              default:
                kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
            }
          }
          delete kwargs.__kwargtrans__;
        }
        var args = rt129([].slice.apply(arguments).slice(1, __ilastarg0__ + 1));
      } else {
        var args = rt129();
      }
      var response = (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_pop, __accu0__, "response", null);
      })();
      self.response = response;
      self.request = (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_pop, __accu0__, "request", null);
      })();
      if (response !== null && !self.request && rt19(rt97, null, response, "request")) {
        self.request = response.request;
      }
      rt19(rt19(rt73, null, RequestException, "__init__"), null, self, ...args, rt50(kwargs));
    });
  }
});
var InvalidJSONError = rt20("InvalidJSONError", [RequestException], {
  __module__: __name__2
});
var HTTPError = rt20("HTTPError", [RequestException], {
  __module__: __name__2
});
var ConnectionError = rt20("ConnectionError", [RequestException], {
  __module__: __name__2
});
var ProxyError = rt20("ProxyError", [ConnectionError], {
  __module__: __name__2
});
var SSLError = rt20("SSLError", [ConnectionError], {
  __module__: __name__2
});
var Timeout = rt20("Timeout", [RequestException], {
  __module__: __name__2
});
var ConnectTimeout = rt20("ConnectTimeout", [ConnectionError, Timeout], {
  __module__: __name__2
});
var ReadTimeout = rt20("ReadTimeout", [Timeout], {
  __module__: __name__2
});
var URLRequired = rt20("URLRequired", [RequestException], {
  __module__: __name__2
});
var TooManyRedirects = rt20("TooManyRedirects", [RequestException], {
  __module__: __name__2
});
var MissingSchema = rt20("MissingSchema", [RequestException, rt12], {
  __module__: __name__2
});
var InvalidSchema = rt20("InvalidSchema", [RequestException, rt12], {
  __module__: __name__2
});
var InvalidURL = rt20("InvalidURL", [RequestException, rt12], {
  __module__: __name__2
});
var InvalidHeader = rt20("InvalidHeader", [RequestException, rt12], {
  __module__: __name__2
});
var InvalidProxyURL = rt20("InvalidProxyURL", [InvalidURL], {
  __module__: __name__2
});
var ChunkedEncodingError = rt20("ChunkedEncodingError", [RequestException], {
  __module__: __name__2
});
var ContentDecodingError = rt20("ContentDecodingError", [RequestException, BaseHTTPError], {
  __module__: __name__2
});
var StreamConsumedError = rt20("StreamConsumedError", [RequestException, rt114], {
  __module__: __name__2
});
var RetryError = rt20("RetryError", [RequestException], {
  __module__: __name__2
});
var UnrewindableBodyError = rt20("UnrewindableBodyError", [RequestException], {
  __module__: __name__2
});
var RequestsWarning = rt20("RequestsWarning", [rt13], {
  __module__: __name__2
});
var FileModeWarning = rt20("FileModeWarning", [RequestsWarning, rt3], {
  __module__: __name__2
});
var RequestsDependencyWarning = rt20("RequestsDependencyWarning", [RequestsWarning], {
  __module__: __name__2
});

// __target__/header_encoding.js
var __name__3 = "header_encoding";
var UnicodeEncodeError = rt20("UnicodeEncodeError", [rt12], {
  __module__: __name__3
});
var UnicodeDecodeError = rt20("UnicodeDecodeError", [rt12], {
  __module__: __name__3
});
var encode_header = function(text, encoding) {
  if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
    ;
    var encoding = "ascii";
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
          case "encoding":
            var encoding = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var encoding = (function() {
    var __accu0__ = encoding;
    return rt19(__accu0__.lower, __accu0__);
  })();
  if (rt40(encoding, rt129(["ascii", "us-ascii"]))) {
    var result = [];
    var __iterable0__ = text;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var char = rt27(__iterable0__, __index0__);
      var value = rt19(rt110, null, char);
      if (rt30(value, 127)) {
        var __except0__ = rt19(UnicodeEncodeError, null, "Invalid ASCII character");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, value);
      })();
    }
    return rt19(rt87, null, result);
  }
  if (rt40(encoding, rt129(["latin-1", "iso-8859-1", "latin1"]))) {
    var result = [];
    var __iterable0__ = text;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var char = rt27(__iterable0__, __index0__);
      var value = rt19(rt110, null, char);
      if (rt30(value, 255)) {
        var __except0__ = rt19(UnicodeEncodeError, null, "Invalid Latin-1 character");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, value);
      })();
    }
    return rt19(rt87, null, result);
  }
  if (rt40(encoding, rt129(["utf-8", "utf8"]))) {
    var result = null;
    result = new TextEncoder().encode(text);
    return result;
  }
  var __except0__ = rt19(rt12, null, rt17("Unsupported encoding: ", encoding));
  __except0__.__cause__ = null;
  throw __except0__;
};
var decode_header = function(octets, encoding) {
  if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
    ;
    var encoding = "ascii";
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "octets":
            var octets = __allkwargs0__[__attrib0__];
            break;
          case "encoding":
            var encoding = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var encoding = (function() {
    var __accu0__ = encoding;
    return rt19(__accu0__.lower, __accu0__);
  })();
  if (rt40(encoding, rt129(["ascii", "us-ascii"]))) {
    var result = [];
    var __iterable0__ = octets;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var value = rt27(__iterable0__, __index0__);
      if (rt30(value, 127)) {
        var __except0__ = rt19(UnicodeDecodeError, null, "Invalid ASCII byte");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt19(rt89, null, value));
      })();
    }
    return (function() {
      var __accu0__ = "";
      return rt19(__accu0__.join, __accu0__, result);
    })();
  }
  if (rt40(encoding, rt129(["latin-1", "iso-8859-1", "latin1"]))) {
    return (function() {
      var __accu0__ = "";
      return rt19(__accu0__.join, __accu0__, (function() {
        var __accu1__ = [];
        var __iterable0__2 = octets;
        for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
          var value2 = rt27(__iterable0__2, __index0__2);
          (function() {
            var __accu2__ = __accu1__;
            return rt19(__accu2__.append, __accu2__, rt19(rt89, null, value2));
          })();
        }
        return __accu1__;
      })());
    })();
  }
  if (rt40(encoding, rt129(["utf-8", "utf8"]))) {
    var result = "";
    var valid = true;
    try {
      result = new TextDecoder(
        "utf-8",
        { fatal: true, ignoreBOM: true }
      ).decode(octets);
    } catch (error) {
      valid = false;
    }
    if (!valid) {
      var __except0__ = rt19(UnicodeDecodeError, null, "Invalid UTF-8 bytes");
      __except0__.__cause__ = null;
      throw __except0__;
    }
    return result;
  }
  var __except0__ = rt19(rt12, null, rt17("Unsupported encoding: ", encoding));
  __except0__.__cause__ = null;
  throw __except0__;
};

// __target__/bytes_compat.js
var is_bytes = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = false;
  result = value instanceof Uint8Array;
  return result;
};

// __target__/response_encoding.js
var __name__4 = "response_encoding";
var JSONDecodeError = rt20("JSONDecodeError", [rt12], {
  __module__: __name__4
});
var decode_content = function(content, encoding) {
  if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
    ;
    var encoding = "utf-8";
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "content":
            var content = __allkwargs0__[__attrib0__];
            break;
          case "encoding":
            var encoding = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = "";
  if (content === null) {
    return result;
  }
  if (rt19(rt101, null, content, rt127)) {
    return content;
  }
  const name = encoding.toLowerCase();
  if (["latin-1", "latin1", "iso-8859-1"].includes(name)) {
    result = Array.from(
      content,
      (value) => String.fromCharCode(value)
    ).join("");
  } else if (["ascii", "us-ascii"].includes(name)) {
    result = Array.from(
      content,
      (value) => value < 128 ? String.fromCharCode(value) : "\uFFFD"
    ).join("");
  } else {
    try {
      result = new globalThis.TextDecoder(
        encoding,
        { ignoreBOM: true }
      ).decode(content);
    } catch (error) {
      result = new globalThis.TextDecoder("utf-8").decode(content);
    }
  }
  return result;
};
var normalize_json = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(rt101, null, value, rt104)) {
    return (function() {
      var __accu0__ = [];
      var __iterable0__2 = value;
      for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
        var item = rt27(__iterable0__2, __index0__2);
        (function() {
          var __accu1__ = __accu0__;
          return rt19(__accu1__.append, __accu1__, rt19(normalize_json, null, item));
        })();
      }
      return __accu0__;
    })();
  }
  var result = value;
  var object_value = false;
  object_value = value !== null && typeof value === "object" && !Array.isArray(value);
  if (object_value) {
    var result = rt91({});
    var names = [];
    names = Object.keys(value);
    var __iterable0__ = names;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var py_name = rt27(__iterable0__, __index0__);
      rt67(result, py_name, rt19(normalize_json, null, rt27(value, py_name)));
    }
  }
  return result;
};
var json_loads = function(content) {
  var kwargs = rt91();
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "content":
            var content = __allkwargs0__[__attrib0__];
            break;
          default:
            kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
        }
      }
      delete kwargs.__kwargtrans__;
    }
  } else {
  }
  if (rt30(rt19(rt103, null, kwargs), 0)) {
    var __except0__ = rt19(rt114, null, "JSON decoder options not supported yet");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  if (rt19(is_bytes, null, content)) {
    var content = rt19(decode_content, null, content, "utf-8");
  }
  var result = null;
  var valid = true;
  var message = "";
  try {
    result = JSON.parse(content);
  } catch (error) {
    valid = false;
    message = error.message;
  }
  if (!valid) {
    var __except0__ = rt19(JSONDecodeError, null, message);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return rt19(normalize_json, null, result);
};
var TextDecoder2 = rt20("TextDecoder", [rt108], {
  __module__: __name__4,
  get __init__() {
    return rt25(this, function(self, encoding) {
      if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
        ;
        var encoding = "utf-8";
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "encoding":
                var encoding = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.encoding = encoding;
    });
  },
  get decode() {
    return rt25(this, function(self, content) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "content":
                var content = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(decode_content, null, content, self.encoding);
    });
  },
  get flush() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return "";
    });
  }
});

// __target__/status_core.js
var __name__5 = "status_core";
var LookupDict = rt20("LookupDict", [rt108], {
  __module__: __name__5,
  get __init__() {
    return rt25(this, function(self, py_name) {
      if (typeof py_name == "undefined" || py_name != null && py_name.hasOwnProperty("__kwargtrans__")) {
        ;
        var py_name = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.py_name = py_name;
      self._data = rt91({});
    });
  },
  get __getitem__() {
    return rt25(this, function(self, key) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self._data;
        return rt19(__accu0__.py_get, __accu0__, key, null);
      })();
    });
  },
  get py_get() {
    return rt25(this, function(self, key, py_default) {
      if (typeof py_default == "undefined" || py_default != null && py_default.hasOwnProperty("__kwargtrans__")) {
        ;
        var py_default = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "py_default":
                var py_default = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self._data;
        return rt19(__accu0__.py_get, __accu0__, key, py_default);
      })();
    });
  },
  get register() {
    return rt25(this, function(self, key, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt67(self._data, key, value);
      rt19(rt125, null, self, key, value);
    });
  },
  get __repr__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt17(rt17("<lookup '", rt19(rt127, null, self.py_name)), "'>");
    });
  }
});
var codes = rt19(LookupDict, null, "status_codes");
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "continue", 100);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "CONTINUE", 100);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "switching_protocols", 101);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "SWITCHING_PROTOCOLS", 101);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "processing", 102);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PROCESSING", 102);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "early-hints", 102);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "EARLY-HINTS", 102);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "checkpoint", 103);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "CHECKPOINT", 103);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "uri_too_long", 414);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "URI_TOO_LONG", 414);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "request_uri_too_long", 122);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "REQUEST_URI_TOO_LONG", 122);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "ok", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "OK", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "okay", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "OKAY", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "all_ok", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "ALL_OK", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "all_okay", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "ALL_OKAY", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "all_good", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "ALL_GOOD", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "\\o/", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "\u2713", 200);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "created", 201);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "CREATED", 201);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "accepted", 202);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "ACCEPTED", 202);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "non_authoritative_info", 203);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NON_AUTHORITATIVE_INFO", 203);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "non_authoritative_information", 203);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NON_AUTHORITATIVE_INFORMATION", 203);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "no_content", 204);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NO_CONTENT", 204);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "reset_content", 205);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RESET_CONTENT", 205);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "reset", 205);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RESET", 205);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "partial_content", 206);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PARTIAL_CONTENT", 206);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "partial", 206);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PARTIAL", 206);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "multi_status", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MULTI_STATUS", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "multiple_status", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MULTIPLE_STATUS", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "multi_stati", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MULTI_STATI", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "multiple_stati", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MULTIPLE_STATI", 207);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "already_reported", 208);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "ALREADY_REPORTED", 208);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "im_used", 226);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "IM_USED", 226);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "multiple_choices", 300);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MULTIPLE_CHOICES", 300);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "moved_permanently", 301);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MOVED_PERMANENTLY", 301);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "moved", 301);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MOVED", 301);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "\\o-", 301);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "found", 302);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "FOUND", 302);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "see_other", 303);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "SEE_OTHER", 303);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "other", 303);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "OTHER", 303);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "not_modified", 304);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NOT_MODIFIED", 304);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "use_proxy", 305);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "USE_PROXY", 305);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "switch_proxy", 306);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "SWITCH_PROXY", 306);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "temporary_redirect", 307);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TEMPORARY_REDIRECT", 307);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "temporary_moved", 307);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TEMPORARY_MOVED", 307);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "temporary", 307);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TEMPORARY", 307);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "permanent_redirect", 308);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PERMANENT_REDIRECT", 308);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "resume_incomplete", 308);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RESUME_INCOMPLETE", 308);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "resume", 308);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RESUME", 308);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "bad_request", 400);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "BAD_REQUEST", 400);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "bad", 400);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "BAD", 400);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unauthorized", 401);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNAUTHORIZED", 401);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "payment_required", 402);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PAYMENT_REQUIRED", 402);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "payment", 402);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PAYMENT", 402);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "forbidden", 403);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "FORBIDDEN", 403);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "not_found", 404);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NOT_FOUND", 404);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "-o-", 404);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "-O-", 404);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "method_not_allowed", 405);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "METHOD_NOT_ALLOWED", 405);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "not_allowed", 405);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NOT_ALLOWED", 405);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "not_acceptable", 406);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NOT_ACCEPTABLE", 406);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "proxy_authentication_required", 407);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PROXY_AUTHENTICATION_REQUIRED", 407);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "proxy_auth", 407);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PROXY_AUTH", 407);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "proxy_authentication", 407);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PROXY_AUTHENTICATION", 407);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "request_timeout", 408);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "REQUEST_TIMEOUT", 408);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "timeout", 408);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TIMEOUT", 408);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "conflict", 409);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "CONFLICT", 409);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "gone", 410);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "GONE", 410);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "length_required", 411);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "LENGTH_REQUIRED", 411);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "precondition_failed", 412);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PRECONDITION_FAILED", 412);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "precondition", 428);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PRECONDITION", 428);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "request_entity_too_large", 413);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "REQUEST_ENTITY_TOO_LARGE", 413);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "content_too_large", 413);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "CONTENT_TOO_LARGE", 413);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "request_uri_too_large", 414);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "REQUEST_URI_TOO_LARGE", 414);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unsupported_media_type", 415);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNSUPPORTED_MEDIA_TYPE", 415);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unsupported_media", 415);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNSUPPORTED_MEDIA", 415);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "media_type", 415);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MEDIA_TYPE", 415);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "requested_range_not_satisfiable", 416);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "REQUESTED_RANGE_NOT_SATISFIABLE", 416);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "requested_range", 416);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "REQUESTED_RANGE", 416);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "range_not_satisfiable", 416);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RANGE_NOT_SATISFIABLE", 416);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "expectation_failed", 417);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "EXPECTATION_FAILED", 417);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "im_a_teapot", 418);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "IM_A_TEAPOT", 418);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "teapot", 418);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TEAPOT", 418);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "i_am_a_teapot", 418);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "I_AM_A_TEAPOT", 418);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "misdirected_request", 421);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "MISDIRECTED_REQUEST", 421);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unprocessable_entity", 422);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNPROCESSABLE_ENTITY", 422);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unprocessable", 422);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNPROCESSABLE", 422);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unprocessable_content", 422);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNPROCESSABLE_CONTENT", 422);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "locked", 423);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "LOCKED", 423);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "failed_dependency", 424);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "FAILED_DEPENDENCY", 424);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "dependency", 424);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "DEPENDENCY", 424);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unordered_collection", 425);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNORDERED_COLLECTION", 425);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unordered", 425);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNORDERED", 425);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "too_early", 425);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TOO_EARLY", 425);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "upgrade_required", 426);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UPGRADE_REQUIRED", 426);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "upgrade", 426);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UPGRADE", 426);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "precondition_required", 428);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PRECONDITION_REQUIRED", 428);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "too_many_requests", 429);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TOO_MANY_REQUESTS", 429);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "too_many", 429);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "TOO_MANY", 429);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "header_fields_too_large", 431);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "HEADER_FIELDS_TOO_LARGE", 431);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "fields_too_large", 431);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "FIELDS_TOO_LARGE", 431);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "no_response", 444);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NO_RESPONSE", 444);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "none", 444);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NONE", 444);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "retry_with", 449);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RETRY_WITH", 449);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "retry", 449);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "RETRY", 449);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "blocked_by_windows_parental_controls", 450);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "BLOCKED_BY_WINDOWS_PARENTAL_CONTROLS", 450);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "parental_controls", 450);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "PARENTAL_CONTROLS", 450);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unavailable_for_legal_reasons", 451);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNAVAILABLE_FOR_LEGAL_REASONS", 451);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "legal_reasons", 451);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "LEGAL_REASONS", 451);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "client_closed_request", 499);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "CLIENT_CLOSED_REQUEST", 499);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "internal_server_error", 500);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "INTERNAL_SERVER_ERROR", 500);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "server_error", 500);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "SERVER_ERROR", 500);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "/o\\", 500);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "\u2717", 500);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "not_implemented", 501);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NOT_IMPLEMENTED", 501);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "bad_gateway", 502);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "BAD_GATEWAY", 502);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "service_unavailable", 503);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "SERVICE_UNAVAILABLE", 503);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "unavailable", 503);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "UNAVAILABLE", 503);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "gateway_timeout", 504);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "GATEWAY_TIMEOUT", 504);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "http_version_not_supported", 505);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "HTTP_VERSION_NOT_SUPPORTED", 505);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "http_version", 505);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "HTTP_VERSION", 505);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "variant_also_negotiates", 506);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "VARIANT_ALSO_NEGOTIATES", 506);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "insufficient_storage", 507);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "INSUFFICIENT_STORAGE", 507);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "bandwidth_limit_exceeded", 509);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "BANDWIDTH_LIMIT_EXCEEDED", 509);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "bandwidth", 509);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "BANDWIDTH", 509);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "not_extended", 510);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NOT_EXTENDED", 510);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "network_authentication_required", 511);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NETWORK_AUTHENTICATION_REQUIRED", 511);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "network_auth", 511);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NETWORK_AUTH", 511);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "network_authentication", 511);
})();
(function() {
  var __accu0__ = codes;
  return rt19(__accu0__.register, __accu0__, "NETWORK_AUTHENTICATION", 511);
})();

// __target__/mapping_compat.js
var __name__6 = "mapping_compat";
var OrderedDict = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  return rt91({});
};
var MutableMapping = rt20("MutableMapping", [rt108], {
  __module__: __name__6,
  get py_keys() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var result = [];
      var iterator = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.__iter__, __accu0__);
      })();
      while (true) {
        try {
          var key = rt19(rt118, null, iterator);
        } catch (__except0__) {
          if (rt101(__except0__, rt10)) {
            break;
          } else {
            throw __except0__;
          }
        }
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, key);
        })();
      }
      return result;
    });
  },
  get py_values() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = (function() {
          var __accu1__ = self;
          return rt19(__accu1__.py_keys, __accu1__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var key = rt27(__iterable0__, __index0__);
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, (function() {
              var __accu2__ = self;
              return rt19(__accu2__.__getitem__, __accu2__, key);
            })());
          })();
        }
        return __accu0__;
      })();
    });
  },
  get py_items() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = (function() {
          var __accu1__ = self;
          return rt19(__accu1__.py_keys, __accu1__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var key = rt27(__iterable0__, __index0__);
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([key, (function() {
              var __accu2__ = self;
              return rt19(__accu2__.__getitem__, __accu2__, key);
            })()]));
          })();
        }
        return __accu0__;
      })();
    });
  },
  get py_get() {
    return rt25(this, function(self, key, py_default) {
      if (typeof py_default == "undefined" || py_default != null && py_default.hasOwnProperty("__kwargtrans__")) {
        ;
        var py_default = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "py_default":
                var py_default = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      try {
        return (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__getitem__, __accu0__, key);
        })();
      } catch (__except0__) {
        if (rt101(__except0__, rt7)) {
          return py_default;
        } else {
          throw __except0__;
        }
      }
    });
  },
  get __contains__() {
    return rt25(this, function(self, key) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      try {
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__getitem__, __accu0__, key);
        })();
        return true;
      } catch (__except0__) {
        if (rt101(__except0__, rt7)) {
          return false;
        } else {
          throw __except0__;
        }
      }
    });
  },
  get py_update() {
    return rt25(this, function(self, data) {
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      var kwargs = rt91();
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              default:
                kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
            }
          }
          delete kwargs.__kwargtrans__;
        }
      } else {
      }
      if (data !== null) {
        if (rt19(rt101, null, data, rt91) || rt19(rt101, null, data, MutableMapping)) {
          var __iterable0__ = (function() {
            var __accu0__ = data;
            return rt19(__accu0__.py_keys, __accu0__);
          })();
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var key = rt27(__iterable0__, __index0__);
            (function() {
              var __accu0__ = self;
              return rt19(__accu0__.__setitem__, __accu0__, key, rt27(data, key));
            })();
          }
        } else {
          var __iterable0__ = data;
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var __left0__ = rt27(__iterable0__, __index0__);
            var key = __left0__[0];
            var value = __left0__[1];
            (function() {
              var __accu0__ = self;
              return rt19(__accu0__.__setitem__, __accu0__, key, value);
            })();
          }
        }
      }
      var __iterable0__ = (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__setitem__, __accu0__, key, rt27(kwargs, key));
        })();
      }
    });
  },
  get py_clear() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __iterable0__ = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__delitem__, __accu0__, key);
        })();
      }
    });
  },
  get py_setdefault() {
    return rt25(this, function(self, key, py_default) {
      if (typeof py_default == "undefined" || py_default != null && py_default.hasOwnProperty("__kwargtrans__")) {
        ;
        var py_default = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "py_default":
                var py_default = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!(function() {
        var __accu0__ = self;
        return rt19(__accu0__.__contains__, __accu0__, key);
      })()) {
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__setitem__, __accu0__, key, py_default);
        })();
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__.__getitem__, __accu0__, key);
      })();
    });
  },
  get py_pop() {
    return rt25(this, function(self, key) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
        var args = rt129([].slice.apply(arguments).slice(2, __ilastarg0__ + 1));
      } else {
        var args = rt129();
      }
      try {
        var value = (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__getitem__, __accu0__, key);
        })();
      } catch (__except0__) {
        if (rt101(__except0__, rt7)) {
          if (rt19(rt103, null, args)) {
            return rt27(args, 0);
          }
          __except0__.__cause__ = null;
          throw __except0__;
        } else {
          throw __except0__;
        }
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.__delitem__, __accu0__, key);
      })();
      return value;
    });
  }
});

// __target__/structures_core.js
var __name__7 = "structures_core";
var Mapping = rt129([rt91, MutableMapping]);
var CaseInsensitiveDict = rt20("CaseInsensitiveDict", [MutableMapping], {
  get copy(){return this.py_copy},
  __module__: __name__7,
  get __init__() {
    return rt25(this, function(self, data) {
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      var kwargs = rt91();
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              default:
                kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
            }
          }
          delete kwargs.__kwargtrans__;
        }
      } else {
      }
      self._store = rt19(OrderedDict, null);
      if (data === null) {
        var data = rt91({});
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_update, __accu0__, data, rt50(kwargs));
      })();
    });
  },
  get __setitem__() {
    return rt25(this, function(self, key, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt67(self._store, (function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })(), rt129([key, value]));
    });
  },
  get __getitem__() {
    return rt25(this, function(self, key) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!rt40((function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })(), (function() {
        var __accu0__ = self._store;
        return rt19(__accu0__.py_keys, __accu0__);
      })())) {
        var __except0__ = rt19(rt7, null, key);
        __except0__.__cause__ = null;
        throw __except0__;
      }
      return rt27(rt27(self._store, (function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })()), 1);
    });
  },
  get __delitem__() {
    return rt25(this, function(self, key) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "key":
                var key = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self._store;
        return rt19(__accu0__.py_pop, __accu0__, (function() {
          var __accu1__ = key;
          return rt19(__accu1__.lower, __accu1__);
        })());
      })();
    });
  },
  get __iter__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = (function() {
          var __accu1__ = self._store;
          return rt19(__accu1__.py_values, __accu1__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var casedkey = __left0__[0];
          var _2 = __left0__[1];
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, casedkey);
          })();
        }
        return rt116(__accu0__);
      })();
    });
  },
  [Symbol.iterator]() {
    return this.__iter__();
  },
  get __len__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt103, null, self._store);
    });
  },
  get lower_items() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = (function() {
          var __accu1__ = self._store;
          return rt19(__accu1__.py_items, __accu1__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var lowerkey = __left0__[0];
          var keyval = __left0__[1];
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([lowerkey, rt27(keyval, 1)]));
          })();
        }
        return rt116(__accu0__);
      })();
    });
  },
  get __eq__() {
    return rt25(this, function(self, other) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "other":
                var other = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(rt101, null, other, CaseInsensitiveDict)) {
        if (rt59(rt19(rt103, null, self), rt19(rt103, null, other))) {
          return false;
        }
        var __iterable0__ = (function() {
          var __accu0__ = self._store;
          return rt19(__accu0__.py_keys, __accu0__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var field_key = rt27(__iterable0__, __index0__);
          if (!rt40(field_key, other)) {
            return false;
          }
          if (rt59(rt27(self, field_key), rt27(other, field_key))) {
            return false;
          }
        }
        return true;
      }
      if (rt19(rt101, null, other, rt91)) {
        return (function() {
          var __accu0__ = self;
          return rt19(__accu0__.__eq__, __accu0__, rt19(CaseInsensitiveDict, null, other));
        })();
      }
      return false;
    });
  },
  get py_copy() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(CaseInsensitiveDict, null, (function() {
        var __accu0__ = self._store;
        return rt19(__accu0__.py_values, __accu0__);
      })());
    });
  },
  get __repr__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt127, null, rt19(rt91, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_items, __accu0__);
      })()));
    });
  }
});

// __target__/response_core.js
var __name__8 = "response_core";
var REDIRECT_STATI = rt129([codes.moved_permanently, codes.found, codes.see_other, codes.temporary_redirect, codes.permanent_redirect]);
var Response = rt20("Response", [rt108], {
  __module__: __name__8,
  get __init__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._content = false;
      self._content_consumed = false;
      self._next = null;
      self.status_code = null;
      self.headers = rt19(CaseInsensitiveDict, null);
      self.raw = null;
      self.url = null;
      self.encoding = null;
      self.history = [];
      self.reason = null;
      self.cookies = rt91({});
      self.elapsed = sxElapsed(0);
      sxManualResponse(self);
      Object.defineProperties(self,{
        links:{enumerable:true,get(){return sxParseLinks(self.headers.py_get("Link",""))}},
        apparent_encoding:{enumerable:true,get(){return sxDetect(self._content)}},
        next:{enumerable:true,get(){return self._next}}
      });
      self.request = null;
    });
  },
  get __repr__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return "<Response [{}]>".format(self.status_code);
    });
  },
  get __bool__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self.ok;
    });
  },
  get _get_ok() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      try {
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.raise_for_status, __accu0__);
        })();
      } catch (__except0__) {
        if (rt101(__except0__, HTTPError)) {
          return false;
        } else {
          throw __except0__;
        }
      }
      return true;
    });
  },
  get _get_is_redirect() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt40("location", self.headers) && rt40(self.status_code, REDIRECT_STATI);
    });
  },
  get _get_is_permanent_redirect() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt40("location", self.headers) && rt40(self.status_code, rt129([codes.moved_permanently, codes.permanent_redirect]));
    });
  },
  get _get_content() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (self._content === false) {
        self._content = null;
      }
      self._content_consumed = true;
      return self._content;
    });
  },
  get _get_text() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (self.content === null || rt22(rt19(rt103, null, self.content), 0)) {
        return "";
      }
      return rt19(decode_content, null, self.content, self.encoding || "utf-8");
    });
  },
  get json() {
    return rt25(this, function(self,options) {
      const raw=self.text;
      const opts=Object.create(null);
      if(options!==undefined){
        if(!options||typeof options!=="object"||Array.isArray(options))throw new TypeError("Expected JSON options");
        const marked=Object.hasOwn(options,"__kwargtrans__") && options.__kwargtrans__===null && options.constructor===Object;
        for(const key of Object.keys(options)){
          if(marked&&(key==="__kwargtrans__"||key==="constructor"))continue;
          opts[key]=options[key];
        }
      }
      if(!Object.keys(opts).length)return rt19(json_loads,null,raw);
      const text=rt19(is_bytes,null,raw)?rt19(decode_content,null,raw,"utf-8"):raw;
      return sxJSONOptions(text,opts);
    });
  },
  get raise_for_status() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var http_error_msg = "";
      if (rt19(is_bytes, null, self.reason)) {
        try {
          var reason = rt19(decode_header, null, self.reason, "utf-8");
        } catch (__except0__2) {
          if (rt101(__except0__2, UnicodeDecodeError)) {
            var reason = rt19(decode_header, null, self.reason, "iso-8859-1");
          } else {
            throw __except0__2;
          }
        }
      } else {
        var reason = self.reason;
      }
      if (rt51(400, self.status_code) && rt53(self.status_code, 500)) {
        var http_error_msg = "{} Client Error: {} for url: {}".format(self.status_code, reason, self.url);
      } else if (rt51(500, self.status_code) && rt53(self.status_code, 600)) {
        var http_error_msg = "{} Server Error: {} for url: {}".format(self.status_code, reason, self.url);
      }
      if (http_error_msg) {
        var __except0__ = rt19(HTTPError, null, http_error_msg, rt50({ response: self }));
        __except0__.__cause__ = null;
        throw __except0__;
      }
    });
  }
});
Object.defineProperty(Response, "text", rt113.call(Response, Response._get_text));
Object.defineProperty(Response, "content", rt113.call(Response, Response._get_content));
Object.defineProperty(Response, "is_permanent_redirect", rt113.call(Response, Response._get_is_permanent_redirect));
Object.defineProperty(Response, "is_redirect", rt113.call(Response, Response._get_is_redirect));
Object.defineProperty(Response, "ok", rt113.call(Response, Response._get_ok));

// __target__/uri_encoding.js
var utf8_octets = function(text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = [];
  result = Array.from(
    new globalThis.TextEncoder().encode(text)
  );
  return result;
};
var hex_byte = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var digits = "0123456789ABCDEF";
  return rt17(rt27(digits, rt23(value, 16)), rt27(digits, rt57(value, 16)));
};
var is_ascii = function(text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var __iterable0__ = text;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (rt30(rt19(rt110, null, char), 127)) {
      return false;
    }
  }
  return true;
};
var quote = function(text, safe) {
  if (typeof safe == "undefined" || safe != null && safe.hasOwnProperty("__kwargtrans__")) {
    ;
    var safe = "/";
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
          case "safe":
            var safe = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var allowed = rt17("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~", safe);
  var result = [];
  var __iterable0__ = rt19(utf8_octets, null, text);
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var value = rt27(__iterable0__, __index0__);
    if (rt53(value, 128) && rt40(rt19(rt89, null, value), allowed)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt19(rt89, null, value));
      })();
    } else {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt17("%", rt19(hex_byte, null, value)));
      })();
    }
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, result);
  })();
};
var uppercase_percent_escapes = function(text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = text;
  var count = 0;
  result = text.replace(
    /%[0-9a-fA-F]{2}/g,
    (match2) => {
      count++;
      return match2.toUpperCase();
    }
  );
  return rt129([result, count]);
};
var all_allowed = function(text, allowed) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
          case "allowed":
            var allowed = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var __iterable0__ = text;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (!rt40(char, allowed)) {
      return false;
    }
  }
  return true;
};
var count_percent = function(octets) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "octets":
            var octets = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var count = 0;
  var __iterable0__ = octets;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var value = rt27(__iterable0__, __index0__);
    if (rt22(value, 37)) {
      var count = rt19(rt32, null, count, 1);
    }
  }
  return count;
};
var hex_to_int = function(text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var digits = "0123456789abcdef";
  var result = 0;
  if (rt22(rt19(rt103, null, text), 0)) {
    var __except0__ = rt19(rt12, null, "Empty hexadecimal value");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var __iterable0__ = (function() {
    var __accu0__ = text;
    return rt19(__accu0__.lower, __accu0__);
  })();
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    var position = (function() {
      var __accu0__ = digits;
      return rt19(__accu0__.find, __accu0__, char);
    })();
    if (rt22(position, rt60(1))) {
      var __except0__ = rt19(rt12, null, "Invalid hexadecimal value");
      __except0__.__cause__ = null;
      throw __except0__;
    }
    var result = rt17(rt58(result, 16), position);
  }
  return result;
};

// __target__/request_url_compat.js
var url_text = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(is_bytes, null, value)) {
    return rt19(decode_header, null, value, "utf-8");
  }
  return rt19(rt127, null, value);
};
var quote_plus = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return (function() {
    var __accu0__ = rt19(quote, null, rt19(url_text, null, value), "");
    return rt19(__accu0__.py_replace, __accu0__, "%20", "+");
  })();
};
var urlencode = function(pairs, doseq) {
  if (typeof doseq == "undefined" || doseq != null && doseq.hasOwnProperty("__kwargtrans__")) {
    ;
    var doseq = false;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pairs":
            var pairs = __allkwargs0__[__attrib0__];
            break;
          case "doseq":
            var doseq = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = [];
  var __iterable0__ = pairs;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var __left0__ = rt27(__iterable0__, __index0__);
    var key = __left0__[0];
    var value = __left0__[1];
    var py_values = [value];
    if (doseq && rt19(rt101, null, value, rt129([rt104, rt129]))) {
      var py_values = value;
    }
    var __iterable1__ = py_values;
    for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
      var item = rt27(__iterable1__, __index1__);
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt17(rt17(rt19(quote_plus, null, key), "="), rt19(quote_plus, null, item)));
      })();
    }
  }
  return (function() {
    var __accu0__ = "&";
    return rt19(__accu0__.join, __accu0__, result);
  })();
};
var urlunparse = function(parts) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "parts":
            var parts = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var __left0__ = parts;
  var scheme = __left0__[0];
  var netloc = __left0__[1];
  var path = __left0__[2];
  var params = __left0__[3];
  var query = __left0__[4];
  var fragment = __left0__[5];
  var result = "";
  if (scheme) {
    var result = rt19(rt32, null, result, rt17(scheme, ":"));
  }
  if (netloc) {
    var result = rt19(rt32, null, result, rt17("//", netloc));
  }
  if (path) {
    var result = rt19(rt32, null, result, path);
  }
  if (params) {
    var result = rt19(rt32, null, result, rt17(";", params));
  }
  if (query) {
    var result = rt19(rt32, null, result, rt17("?", query));
  }
  if (fragment) {
    var result = rt19(rt32, null, result, rt17("#", fragment));
  }
  return result;
};
var to_key_val_list = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (value === null) {
    return null;
  }
  if (rt19(is_bytes, null, value) || rt19(rt101, null, value, rt129([rt127, rt85, rt100]))) {
    var __except0__ = rt19(rt12, null, "cannot encode objects that are not 2-tuples");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  if (rt19(rt101, null, value, rt91)) {
    return rt19(rt104, null, (function() {
      var __accu0__ = value;
      return rt19(__accu0__.py_items, __accu0__);
    })());
  }
  return rt19(rt104, null, value);
};
var is_sequence = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(rt101, null, value, rt129([rt104, rt129]));
};
var is_string_or_bytes = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(rt101, null, value, rt127) || rt19(is_bytes, null, value);
};

// __target__/uri_core.js
var UNRESERVED_SET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
var _encode_invalid_chars = function(component, allowed_chars) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "component":
            var component = __allkwargs0__[__attrib0__];
            break;
          case "allowed_chars":
            var allowed_chars = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (component === null) {
    return component;
  }
  var component = component;
  if (!rt40("%", component) && rt19(is_ascii, null, component) && rt19(all_allowed, null, component, allowed_chars)) {
    return component;
  }
  var __left0__ = rt19(uppercase_percent_escapes, null, component);
  var component = __left0__[0];
  var percent_encodings = __left0__[1];
  var uri_bytes = rt19(utf8_octets, null, component);
  var is_percent_encoded = rt22(percent_encodings, rt19(count_percent, null, uri_bytes));
  var encoded_component = [];
  var __iterable0__ = uri_bytes;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var byte_ord = rt27(__iterable0__, __index0__);
    if (is_percent_encoded && rt22(byte_ord, 37) || rt53(byte_ord, 128) && rt40(rt19(rt89, null, byte_ord), allowed_chars)) {
      (function() {
        var __accu0__ = encoded_component;
        return rt19(__accu0__.append, __accu0__, rt19(rt89, null, byte_ord));
      })();
    } else {
      (function() {
        var __accu0__ = encoded_component;
        return rt19(__accu0__.append, __accu0__, rt17("%", rt19(hex_byte, null, byte_ord)));
      })();
    }
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, encoded_component);
  })();
};
var unquote_unreserved = function(uri) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "uri":
            var uri = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var parts = (function() {
    var __accu0__ = uri;
    return rt19(__accu0__.py_split, __accu0__, "%");
  })();
  for (var i = 1; i < rt19(rt103, null, parts); i++) {
    var h = rt28(rt27(parts, i), 0, 2, 1);
    if (rt22(rt19(rt103, null, h), 2) && (function() {
      var __accu0__ = h;
      return rt19(__accu0__.isalnum, __accu0__);
    })()) {
      try {
        var c = rt19(rt89, null, rt19(hex_to_int, null, h));
      } catch (__except0__) {
        if (rt101(__except0__, rt12)) {
          var __except1__ = rt19(InvalidURL, null, "Invalid percent-escape sequence: '{}'".format(h));
          __except1__.__cause__ = null;
          throw __except1__;
        } else {
          throw __except0__;
        }
      }
      if (rt40(c, UNRESERVED_SET)) {
        rt67(parts, i, rt17(c, rt28(rt27(parts, i), 2, null, 1)));
      } else {
        rt67(parts, i, "%{}".format(rt27(parts, i)));
      }
    } else {
      rt67(parts, i, "%{}".format(rt27(parts, i)));
    }
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, parts);
  })();
};
var requote_uri = function(uri) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "uri":
            var uri = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var safe_with_percent = "!#$%&'()*+,/:;=?@[]~";
  var safe_without_percent = "!#$&'()*+,/:;=?@[]~";
  try {
    return rt19(quote, null, rt19(unquote_unreserved, null, uri), rt50({ safe: safe_with_percent }));
  } catch (__except0__) {
    if (rt101(__except0__, InvalidURL)) {
      return rt19(quote, null, uri, rt50({ safe: safe_without_percent }));
    } else {
      throw __except0__;
    }
  }
};

// __target__/url_core.js
var _remove_path_dot_segments = function(path) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!rt40("/.", path) && !(function() {
    var __accu0__ = path;
    return rt19(__accu0__.startswith, __accu0__, ".");
  })()) {
    return path;
  }
  var segments = (function() {
    var __accu0__ = path;
    return rt19(__accu0__.py_split, __accu0__, "/");
  })();
  var output = [];
  var __iterable0__ = segments;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var segment = rt27(__iterable0__, __index0__);
    if (rt22(segment, ".")) {
      continue;
    }
    if (rt59(segment, "..")) {
      (function() {
        var __accu0__ = output;
        return rt19(__accu0__.append, __accu0__, segment);
      })();
    } else if (rt30(rt19(rt103, null, output), 0)) {
      (function() {
        var __accu0__ = output;
        return rt19(__accu0__.py_pop, __accu0__);
      })();
    }
  }
  if ((function() {
    var __accu0__ = path;
    return rt19(__accu0__.startswith, __accu0__, "/");
  })() && (rt22(rt19(rt103, null, output), 0) || rt27(output, 0))) {
    (function() {
      var __accu0__ = output;
      return rt19(__accu0__.insert, __accu0__, 0, "");
    })();
  }
  if ((function() {
    var __accu0__ = path;
    return rt19(__accu0__.endswith, __accu0__, rt129(["/.", "/.."]));
  })()) {
    (function() {
      var __accu0__ = output;
      return rt19(__accu0__.append, __accu0__, "");
    })();
  }
  return (function() {
    var __accu0__ = "/";
    return rt19(__accu0__.join, __accu0__, output);
  })();
};

// __target__/string_compat.js
var partition = function(text, separator) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
          case "separator":
            var separator = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt22(separator, "")) {
    var __except0__ = rt19(rt12, null, "empty separator");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var position = (function() {
    var __accu0__ = text;
    return rt19(__accu0__.find, __accu0__, separator);
  })();
  if (rt22(position, rt60(1))) {
    return rt129([text, "", ""]);
  }
  return rt129([rt28(text, null, position, 1), separator, rt28(text, rt17(position, rt19(rt103, null, separator)), null, 1)]);
};
var rpartition = function(text, separator) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
          case "separator":
            var separator = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt22(separator, "")) {
    var __except0__ = rt19(rt12, null, "empty separator");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var position = rt60(1);
  var index = 0;
  while (rt51(index, rt72(rt19(rt103, null, text), rt19(rt103, null, separator)))) {
    if (rt22(rt28(text, index, rt17(index, rt19(rt103, null, separator)), 1), separator)) {
      var position = index;
    }
    var index = rt19(rt32, null, index, 1);
  }
  if (rt22(position, rt60(1))) {
    return rt129(["", "", text]);
  }
  return rt129([rt28(text, null, position, 1), separator, rt28(text, rt17(position, rt19(rt103, null, separator)), null, 1)]);
};

// __target__/regex_compat.js
var regex_compat_exports = {};
__export(regex_compat_exports, {
  DOTALL: () => DOTALL,
  IGNORECASE: () => IGNORECASE,
  MULTILINE: () => MULTILINE,
  Match: () => Match,
  Pattern: () => Pattern,
  UNICODE: () => UNICODE,
  compile: () => compile,
  fullmatch: () => fullmatch,
  match: () => match,
  search: () => search
});
var __name__9 = "regex_compat";
var Match = rt20("Match", [rt108], {
  __module__: __name__9,
  get __init__() {
    return rt25(this, function(self, captures, named, position, text) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "captures":
                var captures = __allkwargs0__[__attrib0__];
                break;
              case "named":
                var named = __allkwargs0__[__attrib0__];
                break;
              case "position":
                var position = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.captures = captures;
      self.named = named;
      self.position = position;
      self.string = text;
    });
  },
  get group() {
    return rt25(this, function(self, index) {
      if (typeof index == "undefined" || index != null && index.hasOwnProperty("__kwargtrans__")) {
        ;
        var index = 0;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "index":
                var index = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(rt101, null, index, rt127)) {
        return rt27(self.named, index);
      }
      return rt27(self.captures, index);
    });
  },
  get groups() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt129, null, rt28(self.captures, 1, null, 1));
    });
  },
  get groupdict() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt91, null, self.named);
    });
  },
  get start() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self.position;
    });
  },
  get end() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt17(self.position, rt19(rt103, null, rt27(self.captures, 0)));
    });
  },
  get span() {
    return rt25(this, function(self, index) {
      if (typeof index == "undefined" || index != null && index.hasOwnProperty("__kwargtrans__")) {
        ;
        var index = 0;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "index":
                var index = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt22(index, 0)) {
        return rt129([(function() {
          var __accu0__ = self;
          return rt19(__accu0__.start, __accu0__);
        })(), (function() {
          var __accu0__ = self;
          return rt19(__accu0__.end, __accu0__);
        })()]);
      }
      return rt27(self.positions, index);
    });
  }
});
var Pattern = rt20("Pattern", [rt108], {
  __module__: __name__9,
  get __init__() {
    return rt25(this, function(self, pattern, flags) {
      if (typeof flags == "undefined" || flags != null && flags.hasOwnProperty("__kwargtrans__")) {
        ;
        var flags = 0;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "pattern":
                var pattern = __allkwargs0__[__attrib0__];
                break;
              case "flags":
                var flags = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.pattern = pattern;
      self.flags = flags;
    });
  },
  get _execute() {
    return rt25(this, function(self, text, mode) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
              case "mode":
                var mode = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var captures = [];
      var named = rt91({});
      var position = rt60(1);
      var found = false;
      var positions = [];
      var pattern = self.pattern;
      var flags = self.flags;
      let source = pattern.replace(
        /\(\?P<([A-Za-z_][A-Za-z0-9_]*)>/g,
        "(?<$1>"
      );
      source = source.replace(/\\Z/g, "(?![\\s\\S])");
      let options3 = "d";
      if (flags & 2) options3 += "i";
      if (flags & 8) options3 += "m";
      if (flags & 16) options3 += "s";
      if (mode === "fullmatch") {
        source = "^(?:" + source + ")(?![\\s\\S])";
      }
      const regex = new RegExp(source, options3);
      const match2 = regex.exec(text);
      if (match2 !== null && (mode === "search" || match2.index === 0)) {
        found = true;
        position = match2.index;
        positions = match2.indices.map(
          (item) => item || [-1, -1]
        );
        captures = Array.from(
          match2,
          (value) => value === void 0 ? null : value
        );
        for (const key of Object.keys(match2.groups || {})) {
          named[key] = match2.groups[key] ?? null;
        }
      }
      if (!found) {
        return null;
      }
      var result = rt19(Match, null, captures, named, position, text);
      result.positions = positions;
      return result;
    });
  },
  get sub() {
    return rt25(this, function(self, replacement, text) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "replacement":
                var replacement = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var pattern = self.pattern;
      var flags = self.flags;
      var matches = [];
      let options3 = "g";
      if (flags & 2) options3 += "i";
      if (flags & 8) options3 += "m";
      if (flags & 16) options3 += "s";
      const regex = new RegExp(pattern, options3);
      for (const match3 of text.matchAll(regex)) {
        matches.push([
          match3.index,
          Array.from(match3)
        ]);
      }
      var result = [];
      var position = 0;
      var __iterable0__ = matches;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var entry = rt27(__iterable0__, __index0__);
        var start = rt27(entry, 0);
        var captures = rt27(entry, 1);
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, rt28(text, position, start, 1));
        })();
        var match2 = rt19(Match, null, captures, rt91({}), start, text);
        if (rt19(rt88, null, replacement)) {
          (function() {
            var __accu0__ = result;
            return rt19(__accu0__.append, __accu0__, rt19(replacement, null, match2));
          })();
        } else {
          (function() {
            var __accu0__ = result;
            return rt19(__accu0__.append, __accu0__, replacement);
          })();
        }
        var position = rt17(start, rt19(rt103, null, rt27(captures, 0)));
      }
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt28(text, position, null, 1));
      })();
      return (function() {
        var __accu0__ = "";
        return rt19(__accu0__.join, __accu0__, result);
      })();
    });
  },
  get match() {
    return rt25(this, function(self, text) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__._execute, __accu0__, text, "match");
      })();
    });
  },
  get search() {
    return rt25(this, function(self, text) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__._execute, __accu0__, text, "search");
      })();
    });
  },
  get fullmatch() {
    return rt25(this, function(self, text) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__._execute, __accu0__, text, "fullmatch");
      })();
    });
  }
});
var IGNORECASE = 2;
var MULTILINE = 8;
var DOTALL = 16;
var UNICODE = 32;
var compile = function(pattern, flags) {
  if (typeof flags == "undefined" || flags != null && flags.hasOwnProperty("__kwargtrans__")) {
    ;
    var flags = 0;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pattern":
            var pattern = __allkwargs0__[__attrib0__];
            break;
          case "flags":
            var flags = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(Pattern, null, pattern, flags);
};
var match = function(pattern, text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pattern":
            var pattern = __allkwargs0__[__attrib0__];
            break;
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return (function() {
    var __accu0__ = rt19(compile, null, pattern);
    return rt19(__accu0__.match, __accu0__, text);
  })();
};
var search = function(pattern, text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pattern":
            var pattern = __allkwargs0__[__attrib0__];
            break;
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return (function() {
    var __accu0__ = rt19(compile, null, pattern);
    return rt19(__accu0__.search, __accu0__, text);
  })();
};
var fullmatch = function(pattern, text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pattern":
            var pattern = __allkwargs0__[__attrib0__];
            break;
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return (function() {
    var __accu0__ = rt19(compile, null, pattern);
    return rt19(__accu0__.fullmatch, __accu0__, text);
  })();
};

// __target__/urllib_parser.js
var __name__10 = "urllib_parser";
var LocationParseError = rt20("LocationParseError", [rt12], {
  __module__: __name__10,
  get __init__() {
    return rt25(this, function(self, location) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "location":
                var location = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.location = location;
      (function() {
        var __accu0__ = rt12;
        return rt19(__accu0__.__init__, __accu0__, self, rt17("Failed to parse: ", rt19(rt127, null, location)));
      })();
    });
  }
});
var encode_idna_label = function(label_text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "label_text":
            var label_text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = null;
  var __iterable0__ = label_text;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (rt40(char, "/:?#@%[]")) {
      var __except0__ = rt19(LocationParseError, null, label_text);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if (rt22(rt19(rt110, null, char), 92)) {
      var __except0__ = rt19(LocationParseError, null, label_text);
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
  try {
    const parsed = new globalThis.URL(
      "http://" + label_text + ".example/"
    );
    const hostname = parsed.hostname;
    if (hostname.endsWith(".example")) {
      result = hostname.slice(0, -8);
    }
  } catch (error) {
    result = null;
  }
  if (result === null) {
    var __except0__ = rt19(LocationParseError, null, label_text);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return result;
};
var _NORMALIZABLE_SCHEMES = rt129(["http", "https", null]);
var _PERCENT_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "%[a-fA-F0-9]{2}", 32);
})();
var _HOST_PERCENT_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "%[a-fA-F0-9]{2}|%", 32);
})();
var _SCHEME_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^(?:[a-zA-Z][a-zA-Z0-9+-]*:|/)", 32);
})();
var _HOST_INVALID_CHAR_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "[\\x00-\\x20\\x7f]", 32);
})();
var _URI_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^(?:([a-zA-Z][a-zA-Z0-9+.-]*):)?(?://([^\\\\/?#]*))?([^?#]*)(?:\\?([^#]*))?(?:#(.*))?$", 48);
})();
var _TARGET_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^(/[^?#]*)(?:\\?([^#]*))?(?:#.*)?$", 32);
})();
var _IPV4_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^(?:0[xX][0-9a-fA-F]+|[0-9]+)(?:\\.(?:0[xX][0-9a-fA-F]+|[0-9]+)){0,3}$", 32);
})();
var _IPV6_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^(?:(?:[0-9A-Fa-f]{1,4}:){6}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|::(?:[0-9A-Fa-f]{1,4}:){5}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){4}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){3}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){2}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}:(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}|(?:(?:[0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})?::)$", 32);
})();
var _IPV6_ADDRZ_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^\\[(?:(?:[0-9A-Fa-f]{1,4}:){6}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|::(?:[0-9A-Fa-f]{1,4}:){5}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){4}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){3}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){2}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}:(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}|(?:(?:[0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})?::)(?:(?:%25|%)(?:[ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._\\-~]|%[a-fA-F0-9]{2})+)?\\]$", 32);
})();
var _BRACELESS_IPV6_ADDRZ_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^(?:(?:[0-9A-Fa-f]{1,4}:){6}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|::(?:[0-9A-Fa-f]{1,4}:){5}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){4}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){3}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){2}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}:(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}|(?:(?:[0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})?::)(?:(?:%25|%)(?:[ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._\\-~]|%[a-fA-F0-9]{2})+)?$", 32);
})();
var _ZONE_ID_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "((?:%25|%)(?:[ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._\\-~]|%[a-fA-F0-9]{2})+)\\]$", 32);
})();
var _HOST_PORT_RE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^((?:[^\\[\\]%:/?#]|%[a-fA-F0-9]{2})*|(?:[0-9]{1,3}\\.){3}[0-9]{1,3}|\\[(?:(?:[0-9A-Fa-f]{1,4}:){6}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|::(?:[0-9A-Fa-f]{1,4}:){5}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){4}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){3}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:){2}(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}:(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})?::(?:[0-9A-Fa-f]{1,4}:[0-9A-Fa-f]{1,4}|(?:[0-9]{1,3}\\.){3}[0-9]{1,3})|(?:(?:[0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})?::[0-9A-Fa-f]{1,4}|(?:(?:[0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})?::)(?:(?:%25|%)(?:[ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._\\-~]|%[a-fA-F0-9]{2})+)?\\])(?::0*?(|0|[1-9][0-9]{0,4}))?$", 48);
})();
var _UNRESERVED_CHARS = "-.0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var _USERINFO_CHARS = "!$&'()*+,-.0123456789:;=ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var _PATH_CHARS = "!$&'()*+,-./0123456789:;=@ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var _QUERY_CHARS = "!$&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var _FRAGMENT_CHARS = "!$&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var Url = rt20("Url", [rt108], {
  __module__: __name__10,
  get __init__() {
    return rt25(this, function(self, scheme, auth, host, port, path, query, fragment) {
      if (typeof scheme == "undefined" || scheme != null && scheme.hasOwnProperty("__kwargtrans__")) {
        ;
        var scheme = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof host == "undefined" || host != null && host.hasOwnProperty("__kwargtrans__")) {
        ;
        var host = null;
      }
      ;
      if (typeof port == "undefined" || port != null && port.hasOwnProperty("__kwargtrans__")) {
        ;
        var port = null;
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = null;
      }
      ;
      if (typeof query == "undefined" || query != null && query.hasOwnProperty("__kwargtrans__")) {
        ;
        var query = null;
      }
      ;
      if (typeof fragment == "undefined" || fragment != null && fragment.hasOwnProperty("__kwargtrans__")) {
        ;
        var fragment = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "scheme":
                var scheme = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "host":
                var host = __allkwargs0__[__attrib0__];
                break;
              case "port":
                var port = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
              case "query":
                var query = __allkwargs0__[__attrib0__];
                break;
              case "fragment":
                var fragment = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (path && !(function() {
        var __accu0__ = path;
        return rt19(__accu0__.startswith, __accu0__, "/");
      })()) {
        var path = rt17("/", path);
      }
      if (scheme !== null) {
        var scheme = (function() {
          var __accu0__ = scheme;
          return rt19(__accu0__.lower, __accu0__);
        })();
      }
      self.scheme = scheme;
      self.auth = auth;
      self.host = host;
      self.port = port;
      self.path = path;
      self.query = query;
      self.fragment = fragment;
    });
  },
  get _get_hostname() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self.host;
    });
  },
  get _get_request_uri() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var uri = self.path || "/";
      if (self.query !== null) {
        var uri = rt19(rt32, null, uri, rt17("?", self.query));
      }
      return uri;
    });
  },
  get _get_authority() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var userinfo = self.auth;
      var netloc = self.netloc;
      if (netloc === null || userinfo === null) {
        return netloc;
      } else {
        return "{}@{}".format(userinfo, netloc);
      }
    });
  },
  get _get_netloc() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (self.host === null) {
        return null;
      }
      if (self.port !== null) {
        return "{}:{}".format(self.host, self.port);
      }
      return self.host;
    });
  },
  get _get_url() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __left0__ = rt129([self.scheme, self.auth, self.host, self.port, self.path, self.query, self.fragment]);
      var scheme = __left0__[0];
      var auth = __left0__[1];
      var host = __left0__[2];
      var port = __left0__[3];
      var path = __left0__[4];
      var query = __left0__[5];
      var fragment = __left0__[6];
      var url = "";
      if (scheme !== null) {
        var url = rt19(rt32, null, url, rt17(scheme, "://"));
      }
      if (auth !== null) {
        var url = rt19(rt32, null, url, rt17(auth, "@"));
      }
      if (host !== null) {
        var url = rt19(rt32, null, url, host);
      }
      if (port !== null) {
        var url = rt19(rt32, null, url, rt17(":", rt19(rt127, null, port)));
      }
      if (path !== null) {
        var url = rt19(rt32, null, url, path);
      }
      if (query !== null) {
        var url = rt19(rt32, null, url, rt17("?", query));
      }
      if (fragment !== null) {
        var url = rt19(rt32, null, url, rt17("#", fragment));
      }
      return url;
    });
  },
  get __str__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self.url;
    });
  }
});
Object.defineProperty(Url, "url", rt113.call(Url, Url._get_url));
Object.defineProperty(Url, "netloc", rt113.call(Url, Url._get_netloc));
Object.defineProperty(Url, "authority", rt113.call(Url, Url._get_authority));
Object.defineProperty(Url, "request_uri", rt113.call(Url, Url._get_request_uri));
Object.defineProperty(Url, "hostname", rt113.call(Url, Url._get_hostname));
var _normalize_host = function(host, scheme) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
          case "scheme":
            var scheme = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (host) {
    var invalid_host_char = (function() {
      var __accu0__ = _HOST_INVALID_CHAR_RE;
      return rt19(__accu0__.search, __accu0__, host);
    })();
    if (invalid_host_char) {
      var __except0__ = rt19(LocationParseError, null, "Host {} contains invalid character {}".format(host, (function() {
        var __accu0__ = invalid_host_char;
        return rt19(__accu0__.group, __accu0__);
      })()));
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if (rt40(scheme, _NORMALIZABLE_SCHEMES)) {
      var is_ipv6 = (function() {
        var __accu0__ = _IPV6_ADDRZ_RE;
        return rt19(__accu0__.match, __accu0__, host);
      })();
      if (is_ipv6) {
        var match2 = (function() {
          var __accu0__ = _ZONE_ID_RE;
          return rt19(__accu0__.search, __accu0__, host);
        })();
        if (match2) {
          var __left0__ = (function() {
            var __accu0__ = match2;
            return rt19(__accu0__.span, __accu0__, 1);
          })();
          var start = __left0__[0];
          var end = __left0__[1];
          var zone_id = rt28(host, start, end, 1);
          if ((function() {
            var __accu0__ = zone_id;
            return rt19(__accu0__.startswith, __accu0__, "%25");
          })() && rt59(zone_id, "%25")) {
            var zone_id = rt28(zone_id, 3, null, 1);
          } else {
            var zone_id = rt28(zone_id, 1, null, 1);
          }
          var zone_id = (function() {
            var __accu0__ = _PERCENT_RE;
            return rt19(__accu0__.sub, __accu0__, (function __lambda__(match3) {
              if (arguments.length) {
                var __ilastarg0__2 = arguments.length - 1;
                if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
                  var __allkwargs0__2 = arguments[__ilastarg0__2--];
                  for (var __attrib0__2 in __allkwargs0__2) {
                    switch (__attrib0__2) {
                      case "match":
                        var match3 = __allkwargs0__2[__attrib0__2];
                        break;
                    }
                  }
                }
              } else {
              }
              return rt19(_normalize_zone_id_percent_encoding, null, match3, rt50({ error_host: host }));
            }), zone_id);
          })();
          var zone_id = rt19(_encode_invalid_chars, null, zone_id, _UNRESERVED_CHARS);
          return "{}%{}{}".format((function() {
            var __accu0__ = rt28(host, null, start, 1);
            return rt19(__accu0__.lower, __accu0__);
          })(), zone_id, rt28(host, end, null, 1));
        } else {
          return (function() {
            var __accu0__ = host;
            return rt19(__accu0__.lower, __accu0__);
          })();
        }
      } else if (!(function() {
        var __accu0__ = _IPV4_RE;
        return rt19(__accu0__.match, __accu0__, host);
      })()) {
        if (!rt40("%", host) && rt19(is_ascii, null, host)) {
          return (function() {
            var __accu0__ = host;
            return rt19(__accu0__.lower, __accu0__);
          })();
        }
        if (rt40("%", host)) {
          var __left0__ = rt19(partition, null, host, "%");
          var address = __left0__[0];
          var separator = __left0__[1];
          var zone = __left0__[2];
          if (rt40(":", address) && rt19(is_ascii, null, host) && (function() {
            var __accu0__ = _IPV6_RE;
            return rt19(__accu0__.match, __accu0__, address);
          })()) {
            return "{}{}{}".format((function() {
              var __accu0__ = address;
              return rt19(__accu0__.lower, __accu0__);
            })(), separator, zone);
          }
          var host = (function() {
            var __accu0__ = _HOST_PERCENT_RE;
            return rt19(__accu0__.sub, __accu0__, _normalize_host_percent_encoding, host);
          })();
        }
        return (function() {
          var __accu0__ = ".";
          return rt19(__accu0__.join, __accu0__, (function() {
            var __accu1__ = [];
            var __iterable0__ = (function() {
              var __accu2__ = host;
              return rt19(__accu2__.py_split, __accu2__, ".");
            })();
            for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
              var label = rt27(__iterable0__, __index0__);
              (function() {
                var __accu2__ = __accu1__;
                return rt19(__accu2__.append, __accu2__, rt19(_idna_encode, null, label));
              })();
            }
            return __accu1__;
          })());
        })();
      }
    }
  }
  return host;
};
var _decode_percent_encoding = function(match2) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "match":
            var match2 = __allkwargs0__[__attrib0__];
            break;
          case "error_host":
            var error_host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var percent_encoded_octet = (function() {
    var __accu0__ = match2;
    return rt19(__accu0__.group, __accu0__, 0);
  })();
  var decoded_octet = rt19(rt89, null, rt19(hex_to_int, null, rt28(percent_encoded_octet, 1, null, 1)));
  if (rt53(decoded_octet, " ") || rt22(decoded_octet, "\x7F")) {
    var __except0__ = rt19(LocationParseError, null, "Host {} contains invalid percent-encoded control character {}".format(error_host, percent_encoded_octet));
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return decoded_octet;
};
var _normalize_host_percent_encoding = function(match2) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "match":
            var match2 = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt22((function() {
    var __accu0__ = match2;
    return rt19(__accu0__.group, __accu0__, 0);
  })(), "%")) {
    var __except0__ = rt19(LocationParseError, null, "{} is not a valid host".format(match2.string));
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var decoded_octet = rt19(_decode_percent_encoding, null, match2, rt50({ error_host: match2.string }));
  if (rt40(decoded_octet, _UNRESERVED_CHARS)) {
    return decoded_octet;
  }
  return (function() {
    var __accu0__ = (function() {
      var __accu1__ = match2;
      return rt19(__accu1__.group, __accu1__, 0);
    })();
    return rt19(__accu0__.upper, __accu0__);
  })();
};
var _normalize_zone_id_percent_encoding = function(match2) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "match":
            var match2 = __allkwargs0__[__attrib0__];
            break;
          case "error_host":
            var error_host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  rt19(_decode_percent_encoding, null, match2, rt50({ error_host }));
  return (function() {
    var __accu0__ = (function() {
      var __accu1__ = match2;
      return rt19(__accu1__.group, __accu1__, 0);
    })();
    return rt19(__accu0__.upper, __accu0__);
  })();
};
var _idna_encode = function(py_name) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "py_name":
            var py_name = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!rt19(is_ascii, null, py_name)) {
    return rt19(encode_idna_label, null, py_name);
  }
  return rt27(rt19(uppercase_percent_escapes, null, (function() {
    var __accu0__ = py_name;
    return rt19(__accu0__.lower, __accu0__);
  })()), 0);
};
var parse_url = function(url) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!url) {
    return rt19(Url, null);
  }
  if (!(function() {
    var __accu0__ = _SCHEME_RE;
    return rt19(__accu0__.search, __accu0__, url);
  })()) {
    var url = rt17("//", url);
  }
  var __left0__ = (function() {
    var __accu0__ = (function() {
      var __accu1__ = _URI_RE;
      return rt19(__accu1__.match, __accu1__, url);
    })();
    return rt19(__accu0__.groups, __accu0__);
  })();
  var scheme = __left0__[0];
  var authority = __left0__[1];
  var path = __left0__[2];
  var query = __left0__[3];
  var fragment = __left0__[4];
  var normalize_uri = scheme === null || rt40((function() {
    var __accu0__ = scheme;
    return rt19(__accu0__.lower, __accu0__);
  })(), _NORMALIZABLE_SCHEMES);
  if (scheme) {
    var scheme = (function() {
      var __accu0__ = scheme;
      return rt19(__accu0__.lower, __accu0__);
    })();
  }
  if (authority) {
    var __left0__ = rt19(rpartition, null, authority, "@");
    var auth = __left0__[0];
    var _2 = __left0__[1];
    var host_port = __left0__[2];
    var auth = auth || null;
    var host_port_match = (function() {
      var __accu0__ = _HOST_PORT_RE;
      return rt19(__accu0__.fullmatch, __accu0__, host_port);
    })();
    if (!host_port_match) {
      var invalid_host_char = (function() {
        var __accu0__ = _HOST_INVALID_CHAR_RE;
        return rt19(__accu0__.search, __accu0__, host_port);
      })();
      if (invalid_host_char) {
        var __except0__ = rt19(LocationParseError, null, "Host {} contains invalid character {}".format(host_port, (function() {
          var __accu0__ = invalid_host_char;
          return rt19(__accu0__.group, __accu0__);
        })()));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var __except0__ = rt19(LocationParseError, null, "{} is not a valid host or port".format(host_port));
      __except0__.__cause__ = null;
      throw __except0__;
    }
    var __left0__ = (function() {
      var __accu0__ = host_port_match;
      return rt19(__accu0__.groups, __accu0__);
    })();
    var host = __left0__[0];
    var port = __left0__[1];
    if (auth && normalize_uri) {
      var auth = rt19(_encode_invalid_chars, null, auth, _USERINFO_CHARS);
    }
    if (rt22(port, "")) {
      var port = null;
    }
  } else {
    var __left0__ = rt129([null, null, null]);
    var auth = __left0__[0];
    var host = __left0__[1];
    var port = __left0__[2];
  }
  if (port !== null) {
    var port_int = rt19(rt100, null, port);
    if (!(rt51(0, port_int) && rt51(port_int, 65535))) {
      var __except0__ = rt19(LocationParseError, null, url);
      __except0__.__cause__ = null;
      throw __except0__;
    }
  } else {
    var port_int = null;
  }
  var host = rt19(_normalize_host, null, host, scheme);
  if (normalize_uri && path) {
    var path = rt19(_remove_path_dot_segments, null, path);
    var path = rt19(_encode_invalid_chars, null, path, _PATH_CHARS);
  }
  if (normalize_uri && query) {
    var query = rt19(_encode_invalid_chars, null, query, _QUERY_CHARS);
  }
  if (normalize_uri && fragment) {
    var fragment = rt19(_encode_invalid_chars, null, fragment, _FRAGMENT_CHARS);
  }
  if (!path) {
    if (query !== null || fragment !== null) {
      var path = "";
    } else {
      var path = null;
    }
  }
  return rt19(Url, null, rt50({ scheme, auth, host, port: port_int, path, query, fragment }));
};

// __target__/body_compat.js
var buffered_length = function(body) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "body":
            var body = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (body === null) {
    return 0;
  }
  if (rt19(rt101, null, body, rt127)) {
    return rt19(rt103, null, rt19(encode_header, null, body, "utf-8"));
  }
  if (rt19(is_bytes, null, body)) {
    return rt19(rt103, null, body);
  }
  var __except0__ = rt19(rt114, null, "Unsupported buffered body type");
  __except0__.__cause__ = null;
  throw __except0__;
};
var has_data = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (value === null) {
    return false;
  }
  if (rt19(is_bytes, null, value)) {
    return rt30(rt19(rt103, null, value), 0);
  }
  if (rt19(rt101, null, value, rt129([rt127, rt104, rt129, rt91]))) {
    return rt30(rt19(rt103, null, value), 0);
  }
  return rt19(rt85, null, value);
};
var is_buffered_data = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return value === null || rt19(is_bytes, null, value) || rt19(rt101, null, value, rt129([rt127, rt104, rt129, rt91]));
};
var strict_json_dumps = function(value, compact) {
  if (typeof compact == "undefined" || compact != null && compact.hasOwnProperty("__kwargtrans__")) {
    ;
    var compact = false;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
          case "compact":
            var compact = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = "";
  var valid = true;
  try {
    let quote2 = function(text) {
      let output = JSON.stringify(text);
      if (!compact) {
        output = output.replace(
          /[^\x00-\x7f]/g,
          (ch) => String.fromCharCode(92) + "u" + ch.charCodeAt(0).toString(16).padStart(4, "0")
        );
      }
      return output;
    }, serialize = function(item) {
      if (item === null) return "null";
      if (typeof item === "boolean") {
        return item ? "true" : "false";
      }
      if (typeof item === "number") {
        if (!Number.isFinite(item)) {
          throw new Error("Non-finite JSON number");
        }
        return JSON.stringify(item);
      }
      if (typeof item === "string") {
        return quote2(item);
      }
      if (typeof item !== "object" || ArrayBuffer.isView(item)) {
        throw new Error("Unsupported JSON type");
      }
      if (active.has(item)) {
        throw new Error("Circular JSON reference");
      }
      active.add(item);
      const comma = compact ? "," : ", ";
      const colon = compact ? ":" : ": ";
      let output;
      if (Array.isArray(item)) {
        output = "[" + item.map(serialize).join(comma) + "]";
      } else {
        const parts = [];
        for (const key of Object.keys(item)) {
          parts.push(
            quote2(key) + colon + serialize(item[key])
          );
        }
        output = "{" + parts.join(comma) + "}";
      }
      active.delete(item);
      return output;
    };
    const active = /* @__PURE__ */ new Set();
    result = serialize(value);
  } catch (error) {
    valid = false;
  }
  if (!valid) {
    var __except0__ = rt19(rt12, null, "Invalid JSON data");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return result;
};

// __target__/auth_compat.js
var b64encode = function(octets) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "octets":
            var octets = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var result = [];
  for (var index = 0; index < rt19(rt103, null, octets); index += 3) {
    var remaining = rt72(rt19(rt103, null, octets), index);
    var a = rt27(octets, index);
    var b2 = rt30(remaining, 1) ? rt27(octets, rt17(index, 1)) : 0;
    var c = rt30(remaining, 2) ? rt27(octets, rt17(index, 2)) : 0;
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.append, __accu0__, rt27(alphabet, rt23(a, 4)));
    })();
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.append, __accu0__, rt27(alphabet, rt17(rt58(rt57(a, 4), 16), rt23(b2, 16))));
    })();
    if (rt30(remaining, 1)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt27(alphabet, rt17(rt58(rt57(b2, 16), 4), rt23(c, 64))));
      })();
    } else {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, "=");
      })();
    }
    if (rt30(remaining, 2)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt27(alphabet, rt57(c, 64)));
      })();
    } else {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, "=");
      })();
    }
  }
  return rt19(encode_header, null, (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, result);
  })(), "ascii");
};
var join_bytes = function(separator, parts) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "separator":
            var separator = __allkwargs0__[__attrib0__];
            break;
          case "parts":
            var parts = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = [];
  for (var index = 0; index < rt19(rt103, null, parts); index++) {
    if (rt30(index, 0)) {
      var __iterable0__ = separator;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var value = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, value);
        })();
      }
    }
    var __iterable0__ = rt27(parts, index);
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var value = rt27(__iterable0__, __index0__);
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, value);
      })();
    }
  }
  return rt19(rt87, null, result);
};
var to_native_string = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(is_bytes, null, value)) {
    return rt19(decode_header, null, value, "ascii");
  }
  return value;
};
var is_string_or_bytes2 = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(rt101, null, value, rt127) || rt19(is_bytes, null, value);
};

// __target__/auth_core.js
var __name__11 = "auth_core";
var _basic_auth_str = function(username, password) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "username":
            var username = __allkwargs0__[__attrib0__];
            break;
          case "password":
            var password = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!rt19(is_string_or_bytes2, null, username)) {
    var username = rt19(rt127, null, username);
  }
  if (!rt19(is_string_or_bytes2, null, password)) {
    var password = rt19(rt127, null, password);
  }
  if (rt19(rt101, null, username, rt127)) {
    var username = rt19(encode_header, null, username, "latin1");
  }
  if (rt19(rt101, null, password, rt127)) {
    var password = rt19(encode_header, null, password, "latin1");
  }
  var authstr = rt17("Basic ", rt19(to_native_string, null, rt19(b64encode, null, rt19(join_bytes, null, rt19(rt87, null, [58]), rt129([username, password])))));
  return authstr;
};
var AuthBase = rt20("AuthBase", [rt108], {
  __module__: __name__11,
  get __call__() {
    return rt25(this, function(self, r) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "r":
                var r = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __except0__ = rt19(rt8, null, "Auth hooks must be callable.");
      __except0__.__cause__ = null;
      throw __except0__;
    });
  }
});
var HTTPBasicAuth = rt20("HTTPBasicAuth", [AuthBase], {
  __module__: __name__11,
  get __init__() {
    return rt25(this, function(self, username, password) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "username":
                var username = __allkwargs0__[__attrib0__];
                break;
              case "password":
                var password = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.username = username;
      self.password = password;
    });
  },
  get __eq__() {
    return rt25(this, function(self, other) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "other":
                var other = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt81, null, [rt22(self.username, rt19(rt96, null, other, "username", null)), rt22(self.password, rt19(rt96, null, other, "password", null))]);
    });
  },
  get __ne__() {
    return rt25(this, function(self, other) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "other":
                var other = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return !rt22(self, other);
    });
  },
  get __call__() {
    return rt25(this, function(self, r) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "r":
                var r = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt67(r.headers, "Authorization", rt19(_basic_auth_str, null, self.username, self.password));
      return r;
    });
  }
});
var HTTPProxyAuth = rt20("HTTPProxyAuth", [HTTPBasicAuth], {
  __module__: __name__11,
  get __call__() {
    return rt25(this, function(self, r) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "r":
                var r = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt67(r.headers, "Proxy-Authorization", rt19(_basic_auth_str, null, self.username, self.password));
      return r;
    });
  }
});

// __target__/cookie_compat.js
var __name__12 = "cookie_compat";
var Cookie = rt20("Cookie", [rt108], {
  __module__: __name__12,
  get __init__() {
    return rt25(this, function(self, py_name, value, domain, path, secure, expires, domain_specified) {
      if (typeof domain == "undefined" || domain != null && domain.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain = "";
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = "/";
      }
      ;
      if (typeof secure == "undefined" || secure != null && secure.hasOwnProperty("__kwargtrans__")) {
        ;
        var secure = false;
      }
      ;
      if (typeof expires == "undefined" || expires != null && expires.hasOwnProperty("__kwargtrans__")) {
        ;
        var expires = null;
      }
      ;
      if (typeof domain_specified == "undefined" || domain_specified != null && domain_specified.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain_specified = false;
      }
      ;
      var kwargs = rt91();
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
              case "domain":
                var domain = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
              case "secure":
                var secure = __allkwargs0__[__attrib0__];
                break;
              case "expires":
                var expires = __allkwargs0__[__attrib0__];
                break;
              case "domain_specified":
                var domain_specified = __allkwargs0__[__attrib0__];
                break;
              default:
                kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
            }
          }
          delete kwargs.__kwargtrans__;
        }
      } else {
      }
      self.py_name = py_name;
      Object.defineProperty(self,"name",{get(){return self.py_name},set(v){self.py_name=v},configurable:true});
      self.value = value;
      self.domain = (function() {
        var __accu0__ = domain;
        return rt19(__accu0__.lower, __accu0__);
      })();
      self.path = path || "/";
      self.secure = secure;
      self.expires = expires;
      self.domain_specified = domain_specified;
    });
  }
});
var current_timestamp = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  var result = 0;
  result = Date.now() / 1e3;
  return result;
};
var domain_matches = function(host, domain, domain_specified) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
          case "domain":
            var domain = __allkwargs0__[__attrib0__];
            break;
          case "domain_specified":
            var domain_specified = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var host = (function() {
    var __accu0__ = host;
    return rt19(__accu0__.lower, __accu0__);
  })();
  var domain = (function() {
    var __accu0__ = domain;
    return rt19(__accu0__.lower, __accu0__);
  })();
  if (rt22(domain, "")) {
    return false;
  }
  if ((function() {
    var __accu0__ = domain;
    return rt19(__accu0__.startswith, __accu0__, ".");
  })()) {
    var domain = rt28(domain, 1, null, 1);
  }
  if (rt22(host, domain)) {
    return true;
  }
  return domain_specified && (function() {
    var __accu0__ = host;
    return rt19(__accu0__.endswith, __accu0__, rt17(".", domain));
  })();
};
var path_matches = function(request_path, cookie_path) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "request_path":
            var request_path = __allkwargs0__[__attrib0__];
            break;
          case "cookie_path":
            var cookie_path = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt22(request_path, cookie_path)) {
    return true;
  }
  if (!(function() {
    var __accu0__ = request_path;
    return rt19(__accu0__.startswith, __accu0__, cookie_path);
  })()) {
    return false;
  }
  if ((function() {
    var __accu0__ = cookie_path;
    return rt19(__accu0__.endswith, __accu0__, "/");
  })()) {
    return true;
  }
  return (function() {
    var __accu0__ = request_path;
    return rt19(__accu0__.startswith, __accu0__, rt17(cookie_path, "/"));
  })();
};
var CookieJar = rt20("CookieJar", [rt108], {
  __module__: __name__12,
  get __init__() {
    return rt25(this, function(self, policy) {
      if (typeof policy == "undefined" || policy != null && policy.hasOwnProperty("__kwargtrans__")) {
        ;
        var policy = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "policy":
                var policy = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._entries = [];
      self._policy = policy;
    });
  },
  get set_cookie() {
    return rt25(this, function(self, cookie) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "cookie":
                var cookie = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      for (var index = 0; index < rt19(rt103, null, self._entries); index++) {
        var existing = rt27(self._entries, index);
        if (rt22(existing.py_name, cookie.py_name) && rt22(existing.domain, cookie.domain) && rt22(existing.path, cookie.path)) {
          rt67(self._entries, index, cookie);
          return;
        }
      }
      (function() {
        var __accu0__ = self._entries;
        return rt19(__accu0__.append, __accu0__, cookie);
      })();
    });
  },
  get __iter__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt116, null, self._entries);
    });
  },
  [Symbol.iterator]() {
    return this.__iter__();
  },
  get __len__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(rt103, null, self._entries);
    });
  },
  get py_clear() {
    return rt25(this, function(self, domain, path, py_name) {
      if (typeof domain == "undefined" || domain != null && domain.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain = null;
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = null;
      }
      ;
      if (typeof py_name == "undefined" || py_name != null && py_name.hasOwnProperty("__kwargtrans__")) {
        ;
        var py_name = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "domain":
                var domain = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var remaining = [];
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        var matches = (domain === null || rt22(cookie.domain, domain)) && (path === null || rt22(cookie.path, path)) && (py_name === null || rt22(cookie.py_name, py_name));
        if (!matches) {
          (function() {
            var __accu0__ = remaining;
            return rt19(__accu0__.append, __accu0__, cookie);
          })();
        }
      }
      self._entries = remaining;
    });
  },
  get clear_expired_cookies() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var now = rt19(current_timestamp, null);
      self._entries = (function() {
        var __accu0__ = [];
        var __iterable0__ = self._entries;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var cookie = rt27(__iterable0__, __index0__);
          if (cookie.expires === null || rt30(cookie.expires, now)) {
            (function() {
              var __accu1__ = __accu0__;
              return rt19(__accu1__.append, __accu1__, cookie);
            })();
          }
        }
        return __accu0__;
      })();
    });
  },
  get matching_cookies() {
    return rt25(this, function(self, host, path, scheme) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "host":
                var host = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
              case "scheme":
                var scheme = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.clear_expired_cookies, __accu0__);
      })();
      var result = [];
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (cookie.secure && rt59(scheme, "https")) {
          continue;
        }
        if (!rt19(domain_matches, null, host, cookie.domain, cookie.domain_specified)) {
          continue;
        }
        if (!rt19(path_matches, null, path, cookie.path)) {
          continue;
        }
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, cookie);
        })();
      }
      var ordered = [];
      var __iterable0__ = result;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        var index = rt19(rt103, null, ordered);
        while (rt30(index, 0)) {
          var previous = rt27(ordered, rt72(index, 1));
          if (rt24(rt19(rt103, null, previous.path), rt19(rt103, null, cookie.path))) {
            break;
          }
          var index = rt19(rt45, null, index, 1);
        }
        (function() {
          var __accu0__ = ordered;
          return rt19(__accu0__.insert, __accu0__, index, cookie);
        })();
      }
      return ordered;
    });
  },
  get cookie_header() {
    return rt25(this, function(self, host, path, scheme) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "host":
                var host = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
              case "scheme":
                var scheme = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var result = [];
      var __iterable0__ = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.matching_cookies, __accu0__, host, path, scheme);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, rt17(rt17(cookie.py_name, "="), cookie.value));
        })();
      }
      return (function() {
        var __accu0__ = "; ";
        return rt19(__accu0__.join, __accu0__, result);
      })();
    });
  },
  get get_policy() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self._policy;
    });
  },
  get set_policy() {
    return rt25(this, function(self, policy) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "policy":
                var policy = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._policy = policy;
    });
  }
});

// __target__/cookie_parser.js
var parse_cookie_date = function(text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = null;
  const timestamp = Date.parse(text);
  if (Number.isFinite(timestamp)) {
    result = timestamp / 1e3;
  }
  return result;
};
var default_cookie_path = function(path) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!(function() {
    var __accu0__ = path;
    return rt19(__accu0__.startswith, __accu0__, "/");
  })()) {
    return "/";
  }
  var index = (function() {
    var __accu0__ = path;
    return rt19(__accu0__.rfind, __accu0__, "/");
  })();
  if (rt51(index, 0)) {
    return "/";
  }
  return rt28(path, null, index, 1);
};
var parse_set_cookie = function(header, host, path, scheme) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "header":
            var header = __allkwargs0__[__attrib0__];
            break;
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
          case "scheme":
            var scheme = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var parts = (function() {
    var __accu0__ = header;
    return rt19(__accu0__.py_split, __accu0__, ";");
  })();
  var first = (function() {
    var __accu0__ = rt27(parts, 0);
    return rt19(__accu0__.strip, __accu0__);
  })();
  var separator = (function() {
    var __accu0__ = first;
    return rt19(__accu0__.find, __accu0__, "=");
  })();
  if (rt51(separator, 0)) {
    return null;
  }
  var cookie_name = (function() {
    var __accu0__ = rt28(first, null, separator, 1);
    return rt19(__accu0__.strip, __accu0__);
  })();
  var cookie_value = (function() {
    var __accu0__ = rt28(first, rt17(separator, 1), null, 1);
    return rt19(__accu0__.strip, __accu0__);
  })();
  if (!cookie_name) {
    return null;
  }
  var __iterable0__ = cookie_name;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (rt51(rt19(rt110, null, char), 32) || rt24(rt19(rt110, null, char), 127)) {
      return null;
    }
    if (rt40(char, "()<>@,;:/[]?={}")) {
      return null;
    }
    if (rt40(rt19(rt110, null, char), rt129([34, 92]))) {
      return null;
    }
  }
  var __iterable0__ = cookie_value;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (rt53(rt19(rt110, null, char), 32) || rt22(rt19(rt110, null, char), 127)) {
      return null;
    }
  }
  var domain = (function() {
    var __accu0__ = host;
    return rt19(__accu0__.lower, __accu0__);
  })();
  var cookie_path = rt19(default_cookie_path, null, path);
  var domain_specified = false;
  var secure = false;
  var http_only = false;
  var same_site = null;
  var expires = null;
  var max_age = null;
  for (var index = 1; index < rt19(rt103, null, parts); index++) {
    var attribute = (function() {
      var __accu0__ = rt27(parts, index);
      return rt19(__accu0__.strip, __accu0__);
    })();
    var separator = (function() {
      var __accu0__ = attribute;
      return rt19(__accu0__.find, __accu0__, "=");
    })();
    if (rt24(separator, 0)) {
      var key = (function() {
        var __accu0__ = (function() {
          var __accu1__ = rt28(attribute, null, separator, 1);
          return rt19(__accu1__.strip, __accu1__);
        })();
        return rt19(__accu0__.lower, __accu0__);
      })();
      var value = (function() {
        var __accu0__ = rt28(attribute, rt17(separator, 1), null, 1);
        return rt19(__accu0__.strip, __accu0__);
      })();
    } else {
      var key = (function() {
        var __accu0__ = attribute;
        return rt19(__accu0__.lower, __accu0__);
      })();
      var value = "";
    }
    if (rt22(key, "domain")) {
      var candidate = (function() {
        var __accu0__ = value;
        return rt19(__accu0__.lower, __accu0__);
      })();
      if ((function() {
        var __accu0__ = candidate;
        return rt19(__accu0__.startswith, __accu0__, ".");
      })()) {
        var candidate = rt28(candidate, 1, null, 1);
      }
      if (rt22(candidate, "") || (function() {
        var __accu0__ = candidate;
        return rt19(__accu0__.endswith, __accu0__, ".");
      })()) {
        return null;
      }
      if (!rt19(domain_matches, null, host, candidate, true)) {
        return null;
      }
      if (rt59(candidate, (function() {
        var __accu0__ = host;
        return rt19(__accu0__.lower, __accu0__);
      })())) {
        return null;
      }
      var domain = candidate;
      var domain_specified = false;
    } else if (rt22(key, "path")) {
      if ((function() {
        var __accu0__ = value;
        return rt19(__accu0__.startswith, __accu0__, "/");
      })()) {
        var cookie_path = value;
      }
    } else if (rt22(key, "secure")) {
      var secure = true;
    } else if (rt22(key, "httponly")) {
      var http_only = true;
    } else if (rt22(key, "samesite")) {
      var normalized = (function() {
        var __accu0__ = value;
        return rt19(__accu0__.lower, __accu0__);
      })();
      if (rt40(normalized, rt129(["strict", "lax", "none"]))) {
        var same_site = normalized;
      }
    } else if (rt22(key, "expires")) {
      var expires = rt19(parse_cookie_date, null, value);
    } else if (rt22(key, "max-age")) {
      var digits = value;
      if ((function() {
        var __accu0__ = digits;
        return rt19(__accu0__.startswith, __accu0__, "-");
      })()) {
        var digits = rt28(digits, 1, null, 1);
      }
      var valid = rt30(rt19(rt103, null, digits), 0);
      var __iterable0__ = digits;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var char = rt27(__iterable0__, __index0__);
        if (!rt40(char, "0123456789")) {
          var valid = false;
        }
      }
      if (valid) {
        var max_age = rt19(rt100, null, value);
      }
    }
  }
  if (secure && rt59(scheme, "https")) {
    return null;
  }
  if (rt22(same_site, "none") && !secure) {
    return null;
  }
  if ((function() {
    var __accu0__ = cookie_name;
    return rt19(__accu0__.startswith, __accu0__, "__Secure-");
  })() && !secure) {
    return null;
  }
  if ((function() {
    var __accu0__ = cookie_name;
    return rt19(__accu0__.startswith, __accu0__, "__Host-");
  })()) {
    if (!secure || rt59(cookie_path, "/")) {
      return null;
    }
    var __iterable0__ = rt28(parts, 1, null, 1);
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var attribute = rt27(__iterable0__, __index0__);
      if ((function() {
        var __accu0__ = (function() {
          var __accu1__ = (function() {
            var __accu2__ = attribute;
            return rt19(__accu2__.strip, __accu2__);
          })();
          return rt19(__accu1__.lower, __accu1__);
        })();
        return rt19(__accu0__.startswith, __accu0__, "domain=");
      })()) {
        return null;
      }
    }
  }
  if (max_age !== null) {
    var expires = rt17(rt19(current_timestamp, null), max_age);
  }
  var cookie = rt19(Cookie, null, cookie_name, cookie_value, rt50({ domain, path: cookie_path, secure, expires, domain_specified }));
  cookie.http_only = http_only;
  cookie.same_site = same_site;
  return cookie;
};
var store_set_cookie = function(jar, header, host, path, scheme) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "jar":
            var jar = __allkwargs0__[__attrib0__];
            break;
          case "header":
            var header = __allkwargs0__[__attrib0__];
            break;
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
          case "scheme":
            var scheme = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var cookie = rt19(parse_set_cookie, null, header, host, path, scheme);
  if (cookie === null) {
    return false;
  }
  if (cookie.expires !== null && rt51(cookie.expires, rt19(current_timestamp, null))) {
    (function() {
      var __accu0__ = jar;
      return rt19(__accu0__.py_clear, __accu0__, cookie.domain, cookie.path, cookie.py_name);
    })();
  } else {
    (function() {
      var __accu0__ = jar;
      return rt19(__accu0__.set_cookie, __accu0__, cookie);
    })();
  }
  return true;
};

// __target__/cookie_integration.js
var bind_cookies = function(jar, host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "jar":
            var jar = __allkwargs0__[__attrib0__];
            break;
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = rt19(CookieJar, null);
  var __iterable0__ = jar._entries;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var cookie = rt27(__iterable0__, __index0__);
    var domain = cookie.domain || host;
    var copied = rt19(Cookie, null, cookie.py_name, cookie.value, rt50({ domain, path: cookie.path, secure: cookie.secure, expires: cookie.expires, domain_specified: cookie.domain ? cookie.domain_specified : false }));
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.set_cookie, __accu0__, copied);
    })();
  }
  return result;
};
var apply_cookie_header = function(jar, headers, host, path, scheme) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "jar":
            var jar = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
          case "scheme":
            var scheme = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt40("cookie", headers)) {
    return;
  }
  var value = (function() {
    var __accu0__ = jar;
    return rt19(__accu0__.cookie_header, __accu0__, host, path || "/", scheme);
  })();
  if (value) {
    rt67(headers, "Cookie", value);
  }
};
var extract_cookie_headers = function(jar, py_values, host, path, scheme) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "jar":
            var jar = __allkwargs0__[__attrib0__];
            break;
          case "py_values":
            var py_values = __allkwargs0__[__attrib0__];
            break;
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
          case "scheme":
            var scheme = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var count = 0;
  var __iterable0__ = py_values;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var value = rt27(__iterable0__, __index0__);
    if (rt19(store_set_cookie, null, jar, value, host, path || "/", scheme)) {
      var count = rt19(rt32, null, count, 1);
    }
  }
  return count;
};

// __target__/cookies_core.js
var __name__13 = "cookies_core";
var CookieConflictError = rt20("CookieConflictError", [rt4], {
  __module__: __name__13
});
var clone_cookie = function(cookie) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "cookie":
            var cookie = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(Cookie, null, cookie.py_name, cookie.value, rt50({ domain: cookie.domain, path: cookie.path, secure: cookie.secure, expires: cookie.expires, domain_specified: cookie.domain_specified }));
};
var RequestsCookieJar = rt20("RequestsCookieJar", [CookieJar], {
  __module__: __name__13,
  get get(){return this.py_get},
  get keys(){return this.py_keys},
  get values(){return this.py_values},
  get items(){return this.py_items},
  get copy(){return this.py_copy},
  get clear(){return this.py_clear},
  get update(){return rt25(this,(jar,other)=>jar.py_update(convert(other)))},
  get iterkeys(){return rt25(this,jar=>jar.py_keys().values())},
  get itervalues(){return rt25(this,jar=>jar.py_values().values())},
  get iteritems(){return rt25(this,jar=>jar.py_items().values())},
  get multiple_domains(){return rt25(this,jar=>{
    const seen=new Set();
    for(const c of jar._entries){if(c.domain!==null&&seen.has(c.domain))return true;seen.add(c.domain)}
    return false;
  })},
  get py_get() {
    return rt25(this, function(self, py_name, py_default, domain, path) {
      if (typeof py_default == "undefined" || py_default != null && py_default.hasOwnProperty("__kwargtrans__")) {
        ;
        var py_default = null;
      }
      ;
      if (typeof domain == "undefined" || domain != null && domain.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain = null;
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "py_default":
                var py_default = __allkwargs0__[__attrib0__];
                break;
              case "domain":
                var domain = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      try {
        return (function() {
          var __accu0__ = self;
          return rt19(__accu0__._find_no_duplicates, __accu0__, py_name, domain, path);
        })();
      } catch (__except0__) {
        if (rt101(__except0__, rt7)) {
          return py_default;
        } else {
          throw __except0__;
        }
      }
    });
  },
  get list_domains() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var domains = [];
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (!rt40(cookie.domain, domains)) {
          (function() {
            var __accu0__ = domains;
            return rt19(__accu0__.append, __accu0__, cookie.domain);
          })();
        }
      }
      return domains;
    });
  },
  get list_paths() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var paths = [];
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (!rt40(cookie.path, paths)) {
          (function() {
            var __accu0__ = paths;
            return rt19(__accu0__.append, __accu0__, cookie.path);
          })();
        }
      }
      return paths;
    });
  },
  get get_dict() {
    return rt25(this, function(self, domain, path) {
      if (typeof domain == "undefined" || domain != null && domain.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain = null;
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "domain":
                var domain = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var dictionary = rt91({});
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if ((domain === null || rt22(cookie.domain, domain)) && (path === null || rt22(cookie.path, path))) {
          rt67(dictionary, cookie.py_name, cookie.value);
        }
      }
      return dictionary;
    });
  },
  get __getitem__() {
    return rt25(this, function(self, py_name) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__._find_no_duplicates, __accu0__, py_name);
      })();
    });
  },
  get __setitem__() {
    return rt25(this, function(self, py_name, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.set, __accu0__, py_name, value);
      })();
    });
  },
  get __delitem__() {
    return rt25(this, function(self, py_name) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_clear, __accu0__, rt50({ py_name }));
      })();
    });
  },
  get _find() {
    return rt25(this, function(self, py_name, domain, path) {
      if (typeof domain == "undefined" || domain != null && domain.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain = null;
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "domain":
                var domain = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (rt22(cookie.py_name, py_name)) {
          if (domain === null || rt22(cookie.domain, domain)) {
            if (path === null || rt22(cookie.path, path)) {
              return cookie.value;
            }
          }
        }
      }
      var __except0__ = rt19(rt7, null, "name={}, domain={}, path={}".format(py_name, domain, path));
      __except0__.__cause__ = null;
      throw __except0__;
    });
  },
  get _find_no_duplicates() {
    return rt25(this, function(self, py_name, domain, path) {
      if (typeof domain == "undefined" || domain != null && domain.hasOwnProperty("__kwargtrans__")) {
        ;
        var domain = null;
      }
      ;
      if (typeof path == "undefined" || path != null && path.hasOwnProperty("__kwargtrans__")) {
        ;
        var path = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "domain":
                var domain = __allkwargs0__[__attrib0__];
                break;
              case "path":
                var path = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var toReturn = null;
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (rt22(cookie.py_name, py_name)) {
          if (domain === null || rt22(cookie.domain, domain)) {
            if (path === null || rt22(cookie.path, path)) {
              if (toReturn !== null) {
                var __except0__ = rt19(CookieConflictError, null, "There are multiple cookies with name, {}".format(py_name));
                __except0__.__cause__ = null;
                throw __except0__;
              }
              var toReturn = cookie.value;
            }
          }
        }
      }
      if (toReturn !== null) {
        return toReturn;
      }
      var __except0__ = rt19(rt7, null, "name={}, domain={}, path={}".format(py_name, domain, path));
      __except0__.__cause__ = null;
      throw __except0__;
    });
  },
  get set() {
    return rt25(this, function(self, py_name, value) {
      var kwargs = rt91();
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
              default:
                kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
            }
          }
          delete kwargs.__kwargtrans__;
        }
      } else {
      }
      if(arguments.length===4 && plain(arguments[3]) && !arguments[3].__kwargtrans__){
        kwargs=convert(arguments[3]);
      }
      if (value === null) {
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.py_clear, __accu0__, (function() {
            var __accu1__ = kwargs;
            return rt19(__accu1__.py_get, __accu1__, "domain");
          })(), (function() {
            var __accu1__ = kwargs;
            return rt19(__accu1__.py_get, __accu1__, "path");
          })(), py_name);
        })();
        return null;
      }
      var domain = (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_get, __accu0__, "domain", "");
      })();
      var cookie = rt19(Cookie, null, py_name, value, rt50({ domain, path: (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_get, __accu0__, "path", "/");
      })(), secure: (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_get, __accu0__, "secure", false);
      })(), expires: (function() {
        var __accu0__ = kwargs;
        return rt19(__accu0__.py_get, __accu0__, "expires");
      })(), domain_specified: rt19(rt85, null, domain) }));
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.set_cookie, __accu0__, cookie);
      })();
      return cookie;
    });
  },
  get py_keys() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = self._entries;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var cookie = rt27(__iterable0__, __index0__);
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, cookie.py_name);
          })();
        }
        return __accu0__;
      })();
    });
  },
  get py_values() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = self._entries;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var cookie = rt27(__iterable0__, __index0__);
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, cookie.value);
          })();
        }
        return __accu0__;
      })();
    });
  },
  get py_items() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = [];
        var __iterable0__ = self._entries;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var cookie = rt27(__iterable0__, __index0__);
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([cookie.py_name, cookie.value]));
          })();
        }
        return __accu0__;
      })();
    });
  },
  get __contains__() {
    return rt25(this, function(self, py_name) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __iterable0__ = self._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (rt22(cookie.py_name, py_name)) {
          return true;
        }
      }
      return false;
    });
  },
  get py_update() {
    return rt25(this, function(self, other) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "other":
                var other = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(rt101, null, other, CookieJar)) {
        var __iterable0__ = other._entries;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var cookie = rt27(__iterable0__, __index0__);
          (function() {
            var __accu0__ = self;
            return rt19(__accu0__.set_cookie, __accu0__, rt19(clone_cookie, null, cookie));
          })();
        }
      } else {
        var __iterable0__ = (function() {
          var __accu0__ = other;
          return rt19(__accu0__.py_keys, __accu0__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var key = rt27(__iterable0__, __index0__);
          (function() {
            var __accu0__ = self;
            return rt19(__accu0__.set, __accu0__, key, rt27(other, key));
          })();
        }
      }
    });
  },
  get py_copy() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var result = rt19(RequestsCookieJar, null);
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.py_update, __accu0__, self);
      })();
      return result;
    });
  }
});
var cookiejar_from_dict = function(cookie_dict, cookiejar, overwrite) {
  if (typeof cookiejar == "undefined" || cookiejar != null && cookiejar.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookiejar = null;
  }
  ;
  if (typeof overwrite == "undefined" || overwrite != null && overwrite.hasOwnProperty("__kwargtrans__")) {
    ;
    var overwrite = true;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "cookie_dict":
            var cookie_dict = __allkwargs0__[__attrib0__];
            break;
          case "cookiejar":
            var cookiejar = __allkwargs0__[__attrib0__];
            break;
          case "overwrite":
            var overwrite = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (cookiejar === null) {
    var cookiejar = rt19(RequestsCookieJar, null);
  }
  if (cookie_dict !== null) {
    var __iterable0__ = (function() {
      var __accu0__ = cookie_dict;
      return rt19(__accu0__.py_keys, __accu0__);
    })();
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var key = rt27(__iterable0__, __index0__);
      if (overwrite || !rt40(key, cookiejar)) {
        (function() {
          var __accu0__ = cookiejar;
          return rt19(__accu0__.set, __accu0__, key, rt27(cookie_dict, key));
        })();
      }
    }
  }
  return cookiejar;
};

// __target__/random_compat.js
var urandom = function(size) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "size":
            var size = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt53(size, 0)) {
    var __except0__ = rt19(rt12, null, "Negative random byte count");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var result = null;
  if (!globalThis.crypto) {
    throw new Error("Secure random source unavailable");
  }
  result = new Uint8Array(size);
  for (let offset = 0; offset < size; offset += 65536) {
    globalThis.crypto.getRandomValues(
      result.subarray(
        offset,
        Math.min(offset + 65536, size)
      )
    );
  }
  return result;
};

// __target__/multipart_compat.js
var __name__14 = "multipart_compat";
var to_bytes2 = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(is_bytes, null, value)) {
    return value;
  }
  if (rt19(rt101, null, value, rt127)) {
    return rt19(encode_header, null, value, "utf-8");
  }
  var __except0__ = rt19(rt114, null, "Expected text or binary content");
  __except0__.__cause__ = null;
  throw __except0__;
};
var hexlify = function(data) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var alphabet = "0123456789abcdef";
  var result = [];
  var __iterable0__ = data;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var octet = rt27(__iterable0__, __index0__);
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.append, __accu0__, rt27(alphabet, rt23(octet, 16)));
    })();
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.append, __accu0__, rt27(alphabet, rt57(octet, 16)));
    })();
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, result);
  })();
};
var choose_boundary = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  return rt19(hexlify, null, rt19(urandom, null, 16));
};
var BytesIO = rt20("BytesIO", [rt108], {
  __module__: __name__14,
  get __init__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._chunks = [];
      self._length = 0;
    });
  },
  get write() {
    return rt25(this, function(self, data) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var data = rt19(to_bytes2, null, data);
      (function() {
        var __accu0__ = self._chunks;
        return rt19(__accu0__.append, __accu0__, data);
      })();
      self._length = rt19(rt32, null, self._length, rt19(rt103, null, data));
      return rt19(rt103, null, data);
    });
  },
  get getvalue() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var chunks = self._chunks;
      var total_length = self._length;
      var result = null;
      result = new Uint8Array(total_length);
      let offset = 0;
      for (const chunk of chunks) {
        result.set(chunk, offset);
        offset += chunk.length;
      }
      return result;
    });
  },
  get __len__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self._length;
    });
  }
});
var format_multipart_header_param = function(field_name, value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "field_name":
            var field_name = __allkwargs0__[__attrib0__];
            break;
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(is_bytes, null, value)) {
    var value = rt19(decode_header, null, value, "utf-8");
  }
  var result = [];
  var __iterable0__ = value;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    var code = rt19(rt110, null, char);
    if (rt22(code, 10)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, "%0A");
      })();
    } else if (rt22(code, 13)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, "%0D");
      })();
    } else if (rt22(code, 34)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, "%22");
      })();
    } else {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, char);
      })();
    }
  }
  return rt17(rt17(rt17(field_name, '="'), (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, result);
  })()), '"');
};
var validate_header = function(header_name, header_value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "header_name":
            var header_name = __allkwargs0__[__attrib0__];
            break;
          case "header_value":
            var header_value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var allowed = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&'*+-.^_`|~";
  if (!header_name) {
    var __except0__ = rt19(rt12, null, "Empty multipart header name");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var __iterable0__ = header_name;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (!rt40(char, allowed)) {
      var __except0__ = rt19(rt12, null, "Invalid multipart header name");
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
  var __iterable0__ = header_value;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    var code = rt19(rt110, null, char);
    if (rt53(code, 32) && rt59(code, 9) || rt22(code, 127)) {
      var __except0__ = rt19(rt12, null, "Invalid multipart header value");
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
};
var guess_content_type = function(filename, py_default) {
  if (typeof py_default == "undefined" || py_default != null && py_default.hasOwnProperty("__kwargtrans__")) {
    ;
    var py_default = "application/octet-stream";
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "filename":
            var filename = __allkwargs0__[__attrib0__];
            break;
          case "py_default":
            var py_default = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!filename) {
    return py_default;
  }
  var parts = (function() {
    var __accu0__ = (function() {
      var __accu1__ = filename;
      return rt19(__accu1__.lower, __accu1__);
    })();
    return rt19(__accu0__.py_split, __accu0__, ".");
  })();
  if (rt53(rt19(rt103, null, parts), 2)) {
    return py_default;
  }
  var extension = rt27(parts, rt72(rt19(rt103, null, parts), 1));
  var types = rt91({ "txt": "text/plain", "html": "text/html", "css": "text/css", "csv": "text/csv", "json": "application/json", "xml": "application/xml", "pdf": "application/pdf", "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "gif": "image/gif", "webp": "image/webp", "svg": "image/svg+xml", "mp3": "audio/mpeg", "mp4": "video/mp4", "zip": "application/zip", "gz": "application/gzip", "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  return (function() {
    var __accu0__ = types;
    return rt19(__accu0__.py_get, __accu0__, extension, py_default);
  })();
};

// __target__/multipart_core.js
var __name__15 = "multipart_core";
var CRLF = rt17(rt19(rt89, null, 13), rt19(rt89, null, 10));
var RequestField = rt20("RequestField", [rt108], {
  __module__: __name__15,
  get __init__() {
    return rt25(this, function(self, py_name, data, filename, headers, header_formatter) {
      if (typeof filename == "undefined" || filename != null && filename.hasOwnProperty("__kwargtrans__")) {
        ;
        var filename = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof header_formatter == "undefined" || header_formatter != null && header_formatter.hasOwnProperty("__kwargtrans__")) {
        ;
        var header_formatter = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "filename":
                var filename = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "header_formatter":
                var header_formatter = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._name = py_name;
      self._filename = filename;
      self.data = data;
      self.headers = rt91({});
      if (headers !== null) {
        var __iterable0__ = (function() {
          var __accu0__ = headers;
          return rt19(__accu0__.py_keys, __accu0__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var key = rt27(__iterable0__, __index0__);
          rt67(self.headers, key, rt27(headers, key));
        }
      }
      self.header_formatter = header_formatter !== null ? header_formatter : format_multipart_header_param;
    });
  },
  get from_tuples() {
    return rt26(this, function(cls, fieldname, value, header_formatter) {
      if (typeof header_formatter == "undefined" || header_formatter != null && header_formatter.hasOwnProperty("__kwargtrans__")) {
        ;
        var header_formatter = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "cls":
                var cls = __allkwargs0__[__attrib0__];
                break;
              case "fieldname":
                var fieldname = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
              case "header_formatter":
                var header_formatter = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(rt101, null, value, rt129)) {
        if (rt22(rt19(rt103, null, value), 3)) {
          var __left0__ = value;
          var filename = __left0__[0];
          var data = __left0__[1];
          var content_type = __left0__[2];
        } else {
          var __left0__ = value;
          var filename = __left0__[0];
          var data = __left0__[1];
          var content_type = rt19(guess_content_type, null, filename);
        }
      } else {
        var filename = null;
        var content_type = null;
        var data = value;
      }
      var request_param = rt19(cls, null, fieldname, data, rt50({ filename, header_formatter }));
      (function() {
        var __accu0__ = request_param;
        return rt19(__accu0__.make_multipart, __accu0__, rt50({ content_type }));
      })();
      return request_param;
    });
  },
  get _render_part() {
    return rt25(this, function(self, py_name, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "py_name":
                var py_name = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__.header_formatter, __accu0__, py_name, value);
      })();
    });
  },
  get _render_parts() {
    return rt25(this, function(self, header_parts) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "header_parts":
                var header_parts = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var parts = [];
      if (rt19(rt101, null, header_parts, rt91)) {
        var iterable = (function() {
          var __accu0__ = header_parts;
          return rt19(__accu0__.py_items, __accu0__);
        })();
      } else {
        var iterable = header_parts;
      }
      var __iterable0__ = iterable;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var py_name = __left0__[0];
        var value = __left0__[1];
        if (value !== null) {
          (function() {
            var __accu0__ = parts;
            return rt19(__accu0__.append, __accu0__, (function() {
              var __accu1__ = self;
              return rt19(__accu1__._render_part, __accu1__, py_name, value);
            })());
          })();
        }
      }
      return (function() {
        var __accu0__ = "; ";
        return rt19(__accu0__.join, __accu0__, parts);
      })();
    });
  },
  get render_headers() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var lines = [];
      var sort_keys = ["Content-Disposition", "Content-Type", "Content-Location"];
      var __iterable0__ = sort_keys;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        var value = (function() {
          var __accu0__ = self.headers;
          return rt19(__accu0__.py_get, __accu0__, key);
        })();
        if (value) {
          rt19(validate_header, null, key, value);
          (function() {
            var __accu0__ = lines;
            return rt19(__accu0__.append, __accu0__, rt17(rt17(key, ": "), value));
          })();
        }
      }
      var __iterable0__ = (function() {
        var __accu0__ = self.headers;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        if (!rt40(key, sort_keys)) {
          var value = rt27(self.headers, key);
          if (value) {
            rt19(validate_header, null, key, value);
            (function() {
              var __accu0__ = lines;
              return rt19(__accu0__.append, __accu0__, rt17(rt17(key, ": "), value));
            })();
          }
        }
      }
      (function() {
        var __accu0__ = lines;
        return rt19(__accu0__.append, __accu0__, CRLF);
      })();
      return (function() {
        var __accu0__ = CRLF;
        return rt19(__accu0__.join, __accu0__, lines);
      })();
    });
  },
  get make_multipart() {
    return rt25(this, function(self, content_disposition, content_type, content_location) {
      if (typeof content_disposition == "undefined" || content_disposition != null && content_disposition.hasOwnProperty("__kwargtrans__")) {
        ;
        var content_disposition = null;
      }
      ;
      if (typeof content_type == "undefined" || content_type != null && content_type.hasOwnProperty("__kwargtrans__")) {
        ;
        var content_type = null;
      }
      ;
      if (typeof content_location == "undefined" || content_location != null && content_location.hasOwnProperty("__kwargtrans__")) {
        ;
        var content_location = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "content_disposition":
                var content_disposition = __allkwargs0__[__attrib0__];
                break;
              case "content_type":
                var content_type = __allkwargs0__[__attrib0__];
                break;
              case "content_location":
                var content_location = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var content_disposition = rt17(content_disposition || "form-data", (function() {
        var __accu0__ = "; ";
        return rt19(__accu0__.join, __accu0__, ["", (function() {
          var __accu1__ = self;
          return rt19(__accu1__._render_parts, __accu1__, rt129([rt129(["name", self._name]), rt129(["filename", self._filename])]));
        })()]);
      })());
      rt67(self.headers, "Content-Disposition", content_disposition);
      rt67(self.headers, "Content-Type", content_type);
      rt67(self.headers, "Content-Location", content_location);
    });
  }
});
var iter_field_objects = function(fields) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "fields":
            var fields = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = [];
  if (rt19(rt101, null, fields, rt91)) {
    var iterable = rt19(rt104, null, (function() {
      var __accu0__ = fields;
      return rt19(__accu0__.py_items, __accu0__);
    })());
  } else {
    var iterable = fields;
  }
  var __iterable0__ = iterable;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var field = rt27(__iterable0__, __index0__);
    if (rt19(rt101, null, field, RequestField)) {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, field);
      })();
    } else {
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, (function() {
          var __accu1__ = RequestField;
          return rt19(__accu1__.from_tuples, __accu1__, rt27(field, 0), rt27(field, 1));
        })());
      })();
    }
  }
  return result;
};
var encode_multipart_formdata = function(fields, boundary) {
  if (typeof boundary == "undefined" || boundary != null && boundary.hasOwnProperty("__kwargtrans__")) {
    ;
    var boundary = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "fields":
            var fields = __allkwargs0__[__attrib0__];
            break;
          case "boundary":
            var boundary = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var body = rt19(BytesIO, null);
  if (boundary === null) {
    var boundary = rt19(choose_boundary, null);
  }
  var __iterable0__ = rt19(iter_field_objects, null, fields);
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var field = rt27(__iterable0__, __index0__);
    (function() {
      var __accu0__ = body;
      return rt19(__accu0__.write, __accu0__, rt19(encode_header, null, "--{}\r\n".format(boundary), "latin-1"));
    })();
    (function() {
      var __accu0__ = body;
      return rt19(__accu0__.write, __accu0__, (function() {
        var __accu1__ = field;
        return rt19(__accu1__.render_headers, __accu1__);
      })());
    })();
    var data = field.data;
    if (rt19(rt101, null, data, rt100)) {
      var data = rt19(rt127, null, data);
    }
    if (rt19(rt101, null, data, rt127)) {
      (function() {
        var __accu0__ = body;
        return rt19(__accu0__.write, __accu0__, data);
      })();
    } else {
      (function() {
        var __accu0__ = body;
        return rt19(__accu0__.write, __accu0__, data);
      })();
    }
    (function() {
      var __accu0__ = body;
      return rt19(__accu0__.write, __accu0__, rt19(rt87, null, [13, 10]));
    })();
  }
  (function() {
    var __accu0__ = body;
    return rt19(__accu0__.write, __accu0__, rt19(encode_header, null, "--{}--\r\n".format(boundary), "latin-1"));
  })();
  var content_type = "multipart/form-data; boundary={}".format(boundary);
  return rt129([(function() {
    var __accu0__ = body;
    return rt19(__accu0__.getvalue, __accu0__);
  })(), content_type]);
};

// __target__/hooks_core.js
var HOOKS = ["response"];
var default_hooks = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  return (function() {
    var __accu0__ = [];
    var __iterable0__ = HOOKS;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var event = rt27(__iterable0__, __index0__);
      (function() {
        var __accu1__ = __accu0__;
        return rt19(__accu1__.append, __accu1__, [event, []]);
      })();
    }
    return rt91(__accu0__);
  })();
};
var dispatch_hook = function(key, hooks, hook_data) {
  var kwargs = rt91();
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "key":
            var key = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "hook_data":
            var hook_data = __allkwargs0__[__attrib0__];
            break;
          default:
            kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
        }
      }
      delete kwargs.__kwargtrans__;
    }
  } else {
  }
  var hooks_dict = hooks || rt91({});
  var hook_list = (function() {
    var __accu0__ = hooks_dict;
    return rt19(__accu0__.py_get, __accu0__, key);
  })();
  if (hook_list) {
    if (rt19(rt88, null, hook_list)) {
      var hook_list = [hook_list];
    }
    var __iterable0__ = hook_list;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var hook = rt27(__iterable0__, __index0__);
      var _hook_data = rt19(hook, null, hook_data, rt50(kwargs));
      if (rt19(has_hook_result, null, _hook_data)) {
        var hook_data = _hook_data;
      }
    }
  }
  return hook_data;
};
var has_hook_result = function(hook_result) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "hook_result":
            var hook_result = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return hook_result !== null && hook_result !== void 0;
  return hook_result !== null;
};

// __target__/headers_core.js
var header_text = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(rt101, null, value, rt127)) {
    return value;
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, (function() {
      var __accu1__ = [];
      var __iterable0__ = value;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var item = rt27(__iterable0__, __index0__);
        (function() {
          var __accu2__ = __accu1__;
          return rt19(__accu2__.append, __accu2__, rt19(rt89, null, item));
        })();
      }
      return __accu1__;
    })());
  })();
};
var _VALID_HEADER_NAME_RE_BYTE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^[^:\\s][^:\\r\\n]*\\Z");
})();
var _VALID_HEADER_NAME_RE_STR = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^[^:\\s][^:\\r\\n]*\\Z");
})();
var _VALID_HEADER_VALUE_RE_BYTE = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^\\S[^\\r\\n]*\\Z|^\\Z");
})();
var _VALID_HEADER_VALUE_RE_STR = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^\\S[^\\r\\n]*\\Z|^\\Z");
})();
var _HEADER_VALIDATORS_STR = rt129([_VALID_HEADER_NAME_RE_STR, _VALID_HEADER_VALUE_RE_STR]);
var _HEADER_VALIDATORS_BYTE = rt129([_VALID_HEADER_NAME_RE_BYTE, _VALID_HEADER_VALUE_RE_BYTE]);
var check_header_validity = function(header) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "header":
            var header = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var __left0__ = header;
  var py_name = __left0__[0];
  var value = __left0__[1];
  rt19(_validate_header_part, null, header, py_name, 0);
  rt19(_validate_header_part, null, header, value, 1);
};
var _validate_header_part = function(header, header_part, header_validator_index) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "header":
            var header = __allkwargs0__[__attrib0__];
            break;
          case "header_part":
            var header_part = __allkwargs0__[__attrib0__];
            break;
          case "header_validator_index":
            var header_validator_index = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(rt101, null, header_part, rt127)) {
    var validator = rt27(_HEADER_VALIDATORS_STR, header_validator_index);
  } else if (rt19(is_bytes, null, header_part)) {
    var validator = rt27(_HEADER_VALIDATORS_BYTE, header_validator_index);
  } else {
    var __except0__ = rt19(InvalidHeader, null, "Header part ({}) from {} must be of type str or bytes, not {}".format(header_part, header, rt120(header_part)));
    __except0__.__cause__ = null;
    throw __except0__;
  }
  if (!(function() {
    var __accu0__ = validator;
    return rt19(__accu0__.match, __accu0__, rt19(header_text, null, header_part));
  })()) {
    var header_kind = rt22(header_validator_index, 0) ? "name" : "value";
    var __except0__ = rt19(InvalidHeader, null, "Invalid leading whitespace, reserved character(s), or return character(s) in header {}: {}".format(header_kind, header_part));
    __except0__.__cause__ = null;
    throw __except0__;
  }
};

// __target__/request_core.js
var __name__16 = "request_core";
var get_auth_from_url = function(address) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "address":
            var address = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var parsed = rt19(parse_url, null, address);
  if (!parsed.auth) {
    return null;
  }
  var __left0__ = rt19(partition, null, parsed.auth, ":");
  var username = __left0__[0];
  var separator = __left0__[1];
  var password = __left0__[2];
  return rt129([rt19(decode_userinfo, null, username), rt19(decode_userinfo, null, password)]);
};
var decode_userinfo = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = value;
  try {
    result = decodeURIComponent(value);
  } catch (error) {
    result = value;
  }
  return result;
};
var to_native_string2 = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(header_text, null, value);
};
var RequestHooksMixin = rt20("RequestHooksMixin", [rt108], {
  __module__: __name__16,
  get register_hook() {
    return rt25(this, function(self, event, hook) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "event":
                var event = __allkwargs0__[__attrib0__];
                break;
              case "hook":
                var hook = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!rt40(event, self.hooks)) {
        var __except0__ = rt19(rt12, null, 'Unsupported event specified, with event name "{}"'.format(event));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (rt19(rt88, null, hook)) {
        (function() {
          var __accu0__ = rt27(self.hooks, event);
          return rt19(__accu0__.append, __accu0__, hook);
        })();
      } else if (rt19(rt101, null, hook, rt129([rt104, rt129]))) {
        (function() {
          var __accu0__ = rt27(self.hooks, event);
          return rt19(__accu0__.extend, __accu0__, (function() {
            var __accu1__ = [];
            var __iterable0__ = hook;
            for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
              var h = rt27(__iterable0__, __index0__);
              if (rt19(rt88, null, h)) {
                (function() {
                  var __accu2__ = __accu1__;
                  return rt19(__accu2__.append, __accu2__, h);
                })();
              }
            }
            return __accu1__;
          })());
        })();
      }
    });
  },
  get deregister_hook() {
    return rt25(this, function(self, event, hook) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "event":
                var event = __allkwargs0__[__attrib0__];
                break;
              case "hook":
                var hook = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      try {
        (function() {
          var __accu0__ = rt27(self.hooks, event);
          return rt19(__accu0__.remove, __accu0__, hook);
        })();
        return true;
      } catch (__except0__) {
        if (rt101(__except0__, rt12)) {
          return false;
        } else {
          throw __except0__;
        }
      }
    });
  }
});
var Request = rt20("Request", [RequestHooksMixin], {
  __module__: __name__16,
  get __init__() {
    return rt25(this, function(self, method, url, headers, files, data, params, auth, cookies, hooks, json) {
      if (typeof method == "undefined" || method != null && method.hasOwnProperty("__kwargtrans__")) {
        ;
        var method = null;
      }
      ;
      if (typeof url == "undefined" || url != null && url.hasOwnProperty("__kwargtrans__")) {
        ;
        var url = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "method":
                var method = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var data = data === null ? [] : data;
      var files = files === null ? [] : files;
      var headers = headers === null ? rt91({}) : headers;
      var params = params === null ? rt91({}) : params;
      var hooks = hooks === null ? rt91({}) : hooks;
      self.hooks = rt19(default_hooks, null);
      var __iterable0__ = rt19(rt104, null, (function() {
        var __accu0__ = hooks;
        return rt19(__accu0__.py_items, __accu0__);
      })());
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var k = __left0__[0];
        var v = __left0__[1];
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.register_hook, __accu0__, rt50({ event: k, hook: v }));
        })();
      }
      self.method = method;
      self.url = url;
      self.headers = headers;
      self.files = files;
      self.data = data;
      self.json = json;
      self.params = params;
      self.auth = auth;
      self.cookies = cookies;
    });
  },
  get __repr__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return "<Request [{}]>".format(self.method);
    });
  },
  get prepare() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var p = rt19(PreparedRequest, null);
      (function() {
        var __accu0__ = p;
        return rt19(__accu0__.prepare, __accu0__, rt50({ method: self.method, url: self.url, headers: self.headers, files: self.files, data: self.data, json: self.json, params: self.params, auth: self.auth, cookies: self.cookies, hooks: self.hooks }));
      })();
      return p;
    });
  }
});
var PreparedRequest = rt20("PreparedRequest", [RequestHooksMixin], {
  get copy(){return this.py_copy},
  __module__: __name__16,
  get __init__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.method = null;
      self.url = null;
      self.headers = null;
      self._cookies = null;
      self.body = null;
      self.hooks = rt19(default_hooks, null);
      self._body_position = null;
    });
  },
  get __repr__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return "<PreparedRequest [{}]>".format(self.method);
    });
  },
  get py_copy() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var p = rt19(PreparedRequest, null);
      p.method = self.method;
      p.url = self.url;
      p.headers = self.headers !== null ? (function() {
        var __accu0__ = self.headers;
        return rt19(__accu0__.py_copy, __accu0__);
      })() : null;
      p._cookies = self._cookies === null ? null : rt19(rt91, null, self._cookies);
      p.body = self.body;
      p.hooks = self.hooks;
      p._body_position = self._body_position;
      return p;
    });
  },
  get prepare_method() {
    return rt25(this, function(self, method) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "method":
                var method = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.method = method;
      if (self.method !== null) {
        self.method = (function() {
          var __accu0__ = self.method;
          return rt19(__accu0__.upper, __accu0__);
        })();
      }
    });
  },
  get prepare_headers() {
    return rt25(this, function(self, headers) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.headers = rt19(CaseInsensitiveDict, null);
      if (headers !== null && rt30(rt19(rt103, null, headers), 0)) {
        var __iterable0__ = (function() {
          var __accu0__ = headers;
          return rt19(__accu0__.py_items, __accu0__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var header = rt27(__iterable0__, __index0__);
          rt19(check_header_validity, null, header);
          var __left0__ = header;
          var py_name = __left0__[0];
          var value = __left0__[1];
          rt67(self.headers, rt19(to_native_string2, null, py_name), value);
        }
      }
    });
  },
  get prepare_hooks() {
    return rt25(this, function(self, hooks) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var hooks = hooks || rt91({});
      var __iterable0__ = (function() {
        var __accu0__ = hooks;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var event = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.register_hook, __accu0__, event, rt27(hooks, event));
        })();
      }
    });
  },
  get prepare_url() {
    return rt25(this, function(self, url, params) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(is_bytes, null, url)) {
        var url = rt19(url_text, null, url);
      } else {
        var url = rt19(rt127, null, url);
      }
      var url = (function() {
        var __accu0__ = url;
        return rt19(__accu0__.lstrip, __accu0__);
      })();
      if (rt40(":", url) && !(function() {
        var __accu0__ = (function() {
          var __accu1__ = url;
          return rt19(__accu1__.lower, __accu1__);
        })();
        return rt19(__accu0__.startswith, __accu0__, "http");
      })()) {
        self.url = url;
        return;
      }
      try {
        var parsed = rt19(parse_url, null, url);
        var scheme = parsed.scheme;
        var auth = parsed.auth;
        var host = parsed.host;
        var port = parsed.port;
        var path = parsed.path;
        var query = parsed.query;
        var fragment = parsed.fragment;
      } catch (__except0__2) {
        if (rt101(__except0__2, LocationParseError)) {
          var e = __except0__2;
          var __except1__ = rt19(InvalidURL, null, e.location);
          __except1__.__cause__ = null;
          throw __except1__;
        } else {
          throw __except0__2;
        }
      }
      if (!scheme) {
        var __except0__ = rt19(MissingSchema, null, "Invalid URL {}: No scheme supplied. Perhaps you meant https://{}?".format(url, url));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (!host) {
        var __except0__ = rt19(InvalidURL, null, "Invalid URL {}: No host supplied".format(url));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (!rt19(is_ascii, null, host)) {
        try {
          var host = rt19(encode_idna_label, null, host);
        } catch (__except0__2) {
          if (rt101(__except0__2, UnicodeError)) {
            var __except1__ = rt19(InvalidURL, null, "URL has an invalid label.");
            __except1__.__cause__ = null;
            throw __except1__;
          } else {
            throw __except0__2;
          }
        }
      } else if ((function() {
        var __accu0__ = host;
        return rt19(__accu0__.startswith, __accu0__, "*");
      })() || (function() {
        var __accu0__ = host;
        return rt19(__accu0__.startswith, __accu0__, ".");
      })()) {
        var __except0__ = rt19(InvalidURL, null, "URL has an invalid label.");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var netloc = auth || "";
      if (netloc) {
        var netloc = rt19(rt32, null, netloc, "@");
      }
      var netloc = rt19(rt32, null, netloc, host);
      if (port) {
        var netloc = rt19(rt32, null, netloc, ":{}".format(port));
      }
      if (!path) {
        var path = "/";
      }
      if (rt19(is_string_or_bytes, null, params)) {
        var params = rt19(to_native_string2, null, params);
      }
      if (params !== null) {
        var enc_params = (function() {
          var __accu0__ = self;
          return rt19(__accu0__._encode_params, __accu0__, params);
        })();
      } else {
        var enc_params = "";
      }
      if (enc_params) {
        if (query) {
          var query = "{}&{}".format(query, enc_params);
        } else {
          var query = enc_params;
        }
      }
      var url = rt19(requote_uri, null, rt19(urlunparse, null, rt129([scheme, netloc, path, "", query, fragment])));
      self.url = url;
    });
  },
  get _get_path_url() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var url = [];
      var p = rt19(parse_url, null, self.url);
      var path = p.path;
      if (!path) {
        var path = "/";
      }
      (function() {
        var __accu0__ = url;
        return rt19(__accu0__.append, __accu0__, path);
      })();
      var query = p.query;
      if (query) {
        (function() {
          var __accu0__ = url;
          return rt19(__accu0__.append, __accu0__, "?");
        })();
        (function() {
          var __accu0__ = url;
          return rt19(__accu0__.append, __accu0__, query);
        })();
      }
      return (function() {
        var __accu0__ = "";
        return rt19(__accu0__.join, __accu0__, url);
      })();
    });
  },
  get _encode_params() {
    return function(data) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(is_string_or_bytes, null, data)) {
        return data;
      } else if (rt19(rt97, null, data, "read")) {
        return data;
      } else if (rt19(rt101, null, data, rt129([rt91, rt104, rt129]))) {
        var result = [];
        var __iterable0__ = rt19(to_key_val_list, null, data);
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var k = __left0__[0];
          var vs = __left0__[1];
          if (rt19(is_string_or_bytes, null, vs) || !rt19(is_sequence, null, vs)) {
            var vs = [vs];
          }
          var __iterable1__ = vs;
          for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
            var v = rt27(__iterable1__, __index1__);
            if (v !== null) {
              (function() {
                var __accu0__ = result;
                return rt19(__accu0__.append, __accu0__, rt129([rt19(rt101, null, k, rt127) ? k : k, rt19(rt101, null, v, rt127) ? v : v]));
              })();
            }
          }
        }
        return rt19(urlencode, null, result, rt50({ doseq: true }));
      } else {
        return data;
      }
    };
  },
  get prepare() {
    return rt25(this, function(self, method, url, headers, files, data, params, auth, cookies, hooks, json) {
      if (typeof method == "undefined" || method != null && method.hasOwnProperty("__kwargtrans__")) {
        ;
        var method = null;
      }
      ;
      if (typeof url == "undefined" || url != null && url.hasOwnProperty("__kwargtrans__")) {
        ;
        var url = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "method":
                var method = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_method, __accu0__, method);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_url, __accu0__, url, params);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_headers, __accu0__, headers);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_cookies, __accu0__, cookies);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_body, __accu0__, data, files, json);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_auth, __accu0__, auth, url);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_hooks, __accu0__, hooks);
      })();
      sxRemember(self);
    });
  },
  get prepare_body() {
    return rt25(this, function(self, data, files, json) {
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!rt19(is_buffered_data, null, data)) {
        var __except0__ = rt19(rt8, null, "Streamed request bodies are pending Step 23");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var body = null;
      var content_type = null;
      if (!rt19(has_data, null, data) && json !== null) {
        var content_type = "application/json";
        try {
          var body = rt19(strict_json_dumps, null, json);
        } catch (__except0__2) {
          if (rt101(__except0__2, rt12)) {
            var ve = __except0__2;
            var __except1__ = rt19(InvalidJSONError, null, ve, rt50({ request: self }));
            __except1__.__cause__ = null;
            throw __except1__;
          } else {
            throw __except0__2;
          }
        }
        if (!rt19(is_bytes, null, body)) {
          var body = rt19(encode_header, null, body, "utf-8");
        }
      }
      var raw_data = data;
      if (rt19(has_data, null, files)) {
        var __left0__ = (function() {
          var __accu0__ = self;
          return rt19(__accu0__._encode_files, __accu0__, files, raw_data);
        })();
        var body = __left0__[0];
        var content_type = __left0__[1];
      } else if (rt19(has_data, null, raw_data)) {
        var body = (function() {
          var __accu0__ = self;
          return rt19(__accu0__._encode_params, __accu0__, raw_data);
        })();
        if (rt19(is_string_or_bytes, null, data) || rt19(rt97, null, data, "read")) {
          var content_type = null;
        } else {
          var content_type = "application/x-www-form-urlencoded";
        }
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_content_length, __accu0__, body);
      })();
      if (content_type && !rt40("content-type", self.headers)) {
        rt67(self.headers, "Content-Type", content_type);
      }
      self.body = body;
    });
  },
  get prepare_content_length() {
    return rt25(this, function(self, body) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "body":
                var body = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (body !== null) {
        var length = rt19(buffered_length, null, body);
        if (length) {
          rt67(self.headers, "Content-Length", rt19(rt127, null, length));
        }
      } else if (!rt40(self.method, rt129(["GET", "HEAD"])) && (function() {
        var __accu0__ = self.headers;
        return rt19(__accu0__.py_get, __accu0__, "Content-Length");
      })() === null) {
        rt67(self.headers, "Content-Length", "0");
      }
    });
  },
  get prepare_auth() {
    return rt25(this, function(self, auth, url) {
      if (typeof url == "undefined" || url != null && url.hasOwnProperty("__kwargtrans__")) {
        ;
        var url = "";
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (auth === null) {
        var auth = rt19(get_auth_from_url, null, self.url);
      }
      if (auth === null) {
        return;
      }
      if (rt19(rt101, null, auth, rt129([rt129, rt104])) && rt22(rt19(rt103, null, auth), 2)) {
        var auth_handler = rt19(HTTPBasicAuth, null, rt27(auth, 0), rt27(auth, 1));
        var result = (function() {
          var __accu0__ = auth_handler;
          return rt19(__accu0__.__call__, __accu0__, self);
        })();
      } else if (rt19(rt97, null, auth, "__call__")) {
        var result = (function() {
          var __accu0__ = auth;
          return rt19(__accu0__.__call__, __accu0__, self);
        })();
      } else if (rt19(rt88, null, auth)) {
        var result = rt19(auth, null, self);
      } else {
        var __except0__ = rt19(rt114, null, "Unsupported authentication handler");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (result !== self) {
        var __except0__ = rt19(rt8, null, "Replacement request objects are not supported yet");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_content_length, __accu0__, self.body);
      })();
    });
  },
  get _encode_files() {
    return function(files, data) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!rt19(has_data, null, files)) {
        var __except0__ = rt19(rt12, null, "Files must be provided");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (rt19(is_string_or_bytes, null, data)) {
        var __except0__ = rt19(rt12, null, "Data must not be a string");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var new_fields = [];
      var fields = rt19(to_key_val_list, null, data || rt91({}));
      var file_items = rt19(to_key_val_list, null, files);
      var __iterable0__ = fields;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var pair = rt27(__iterable0__, __index0__);
        var field = rt27(pair, 0);
        var val = rt27(pair, 1);
        if (!rt19(is_sequence, null, val)) {
          var val = [val];
        }
        var __iterable1__ = val;
        for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
          var v = rt27(__iterable1__, __index1__);
          if (v !== null) {
            if (!rt19(is_bytes, null, v)) {
              var v = rt19(rt127, null, v);
            }
            (function() {
              var __accu0__ = new_fields;
              return rt19(__accu0__.append, __accu0__, rt129([rt19(url_text, null, field), rt19(to_bytes2, null, v)]));
            })();
          }
        }
      }
      var __iterable0__ = file_items;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var pair = rt27(__iterable0__, __index0__);
        var k = rt27(pair, 0);
        var v = rt27(pair, 1);
        var ft = null;
        var fh = null;
        if (rt19(is_sequence, null, v)) {
          if (rt22(rt19(rt103, null, v), 2)) {
            var __left0__ = v;
            var fn = __left0__[0];
            var fp = __left0__[1];
          } else if (rt22(rt19(rt103, null, v), 3)) {
            var __left0__ = v;
            var fn = __left0__[0];
            var fp = __left0__[1];
            var ft = __left0__[2];
          } else if (rt22(rt19(rt103, null, v), 4)) {
            var __left0__ = v;
            var fn = __left0__[0];
            var fp = __left0__[1];
            var ft = __left0__[2];
            var fh = __left0__[3];
          } else {
            var __except0__ = rt19(rt12, null, "Invalid file tuple");
            __except0__.__cause__ = null;
            throw __except0__;
          }
        } else {
          var fn = k;
          var fp = v;
        }
        if (fp === null) {
          continue;
        }
        if (!rt19(is_string_or_bytes, null, fp)) {
          var __except0__ = rt19(rt114, null, "Buffered file content required");
          __except0__.__cause__ = null;
          throw __except0__;
        }
        var rf = rt19(RequestField, null, rt50({ py_name: k, data: fp, filename: fn, headers: fh }));
        (function() {
          var __accu0__ = rf;
          return rt19(__accu0__.make_multipart, __accu0__, rt50({ content_type: ft }));
        })();
        (function() {
          var __accu0__ = new_fields;
          return rt19(__accu0__.append, __accu0__, rf);
        })();
      }
      return rt19(encode_multipart_formdata, null, new_fields);
    };
  },
  get prepare_cookies() {
    return rt25(this, function(self, cookies) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var parsed = rt19(parse_url, null, self.url);
      if (rt19(rt101, null, cookies, RequestsCookieJar)) {
        var jar = cookies;
      } else {
        var jar = rt19(cookiejar_from_dict, null, cookies);
      }
      self._cookies = rt19(bind_cookies, null, jar, parsed.host);
      rt19(apply_cookie_header, null, self._cookies, self.headers, parsed.host, parsed.path, parsed.scheme);
    });
  }
});
Object.defineProperty(PreparedRequest, "path_url", rt113.call(PreparedRequest, PreparedRequest._get_path_url));

// __target__/models_core.js
var Request2 = Request;
var PreparedRequest2 = PreparedRequest;
var Response2 = Response;

// __target__/transport_core.js
var send_prepared = async function(request3, timeout, allow_redirects) {
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "request":
            var request3 = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  try {
    var raw = await rt19(send_request, null, request3.method, request3.url, rt50({ sxConfig: request3[sxKey], headers: rt19(rt104, null, (function() {
      var __accu0__ = request3.headers;
      return rt19(__accu0__.py_items, __accu0__);
    })()), body: request3.body, timeout, follow_redirects: allow_redirects }));
  } catch (__except0__) {
    if (rt101(__except0__, NetworkTimeout)) {
      var error = __except0__;
      const cls=Array.isArray(timeout)?sxPair(timeout).error:Timeout;
      var __except1__ = rt19(cls, null, rt19(rt127, null, error));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkInvalidURL)) {
      var error = __except0__;
      var __except1__ = rt19(InvalidURL, null, rt19(rt127, null, error));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkUnsupportedBody)) {
      var error = __except0__;
      var __except1__ = rt19(RequestException, null, rt19(rt127, null, error));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkCancelled)) {
      var error = __except0__;
      var __except1__ = rt19(RequestException, null, rt19(rt127, null, error));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkError)) {
      var error = __except0__;
      var __except1__ = rt19(ConnectionError, null, rt19(rt127, null, error));
      __except1__.__cause__ = null;
      throw __except1__;
    } else {
      throw __except0__;
    }
  }
  var response = rt19(Response2, null);
  response.status_code = raw.status_code;
  response.reason = raw.reason;
  response.url = raw.url;
  response.request = request3;
  response._content = raw.content;
  response._content_consumed = true;
  response.received_cookie_headers = [];
  var __iterable0__ = raw.headers;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var pair = rt27(__iterable0__, __index0__);
    if (rt22((function() {
      var __accu0__ = rt27(pair, 0);
      return rt19(__accu0__.lower, __accu0__);
    })(), "set-cookie")) {
      (function() {
        var __accu0__ = response.received_cookie_headers;
        return rt19(__accu0__.append, __accu0__, rt27(pair, 1));
      })();
    }
    rt67(response.headers, rt27(pair, 0), rt27(pair, 1));
  }
  var content_type = (function() {
    var __accu0__ = response.headers;
    return rt19(__accu0__.py_get, __accu0__, "Content-Type", "");
  })();
  if (rt40("charset=", (function() {
    var __accu0__ = content_type;
    return rt19(__accu0__.lower, __accu0__);
  })())) {
    response.encoding = (function() {
      var __accu0__ = rt27((function() {
        var __accu1__ = rt27((function() {
          var __accu2__ = content_type;
          return rt19(__accu2__.py_split, __accu2__, "charset=", 1);
        })(), 1);
        return rt19(__accu1__.py_split, __accu1__, ";");
      })(), 0);
      return rt19(__accu0__.strip, __accu0__);
    })();
  } else if (rt40("application/json", (function() {
    var __accu0__ = content_type;
    return rt19(__accu0__.lower, __accu0__);
  })())) {
    response.encoding = "utf-8";
  }
  response.transport_metadata = rt91({ "elapsed_ms": raw.elapsed_ms, "redirected": raw.redirected, "already_decoded": raw.already_decoded, "omitted_headers": raw.omitted_headers });
  response.elapsed=sxElapsed(raw.sxHeaderMs);
  const enriched=sxResponse(response,raw);
  if(raw.sxBody && !raw.sxConfig.live)await enriched.read();
  return enriched;
};

// __target__/redirect_compat.js
var __name__17 = "redirect_compat";
var REDIRECT_DEFAULT_PORTS = rt91({ "http": 80, "https": 443 });
var RedirectURL = rt20("RedirectURL", [rt108], {
  __module__: __name__17,
  get __init__() {
    return rt25(this, function(self, scheme, hostname, port) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "scheme":
                var scheme = __allkwargs0__[__attrib0__];
                break;
              case "hostname":
                var hostname = __allkwargs0__[__attrib0__];
                break;
              case "port":
                var port = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.scheme = scheme;
      self.hostname = hostname;
      self.port = port;
    });
  }
});
var redirect_urlparse = function(redirect_input) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "redirect_input":
            var redirect_input = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var components = null;
  const parsed = new globalThis.URL(redirect_input);
  components = [
    parsed.protocol.slice(0, -1),
    parsed.hostname.toLowerCase(),
    parsed.port === "" ? null : Number(parsed.port)
  ];
  return rt19(RedirectURL, null, rt27(components, 0), rt27(components, 1), rt27(components, 2));
};
var resolve_redirect_url = function(base_url, redirect_location) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "base_url":
            var base_url = __allkwargs0__[__attrib0__];
            break;
          case "redirect_location":
            var redirect_location = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var resolved = null;
  const base = new globalThis.URL(base_url);
  const target = new globalThis.URL(
    redirect_location,
    base
  );
  if (target.protocol !== "http:" && target.protocol !== "https:") {
    throw new Error("Unsupported redirect protocol");
  }
  if (target.username || target.password) {
    throw new Error("Redirect credentials rejected");
  }
  if (!target.hash && base.hash) {
    target.hash = base.hash;
  }
  resolved = target.href;
  return resolved;
};

// __target__/digest_helpers.js
var parse_http_list = function(s) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "s":
            var s = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var res = [];
  var part = "";
  var __left0__ = false;
  var escape = __left0__;
  var quote2 = __left0__;
  var __iterable0__ = s;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var cur = rt27(__iterable0__, __index0__);
    if (escape) {
      var part = rt19(rt32, null, part, cur);
      var escape = false;
      continue;
    }
    if (quote2) {
      if (rt22(cur, "\\")) {
        var escape = true;
        continue;
      } else if (rt22(cur, '"')) {
        var quote2 = false;
      }
      var part = rt19(rt32, null, part, cur);
      continue;
    }
    if (rt22(cur, ",")) {
      (function() {
        var __accu0__ = res;
        return rt19(__accu0__.append, __accu0__, part);
      })();
      var part = "";
      continue;
    }
    if (rt22(cur, '"')) {
      var quote2 = true;
    }
    var part = rt19(rt32, null, part, cur);
  }
  if (part) {
    (function() {
      var __accu0__ = res;
      return rt19(__accu0__.append, __accu0__, part);
    })();
  }
  return (function() {
    var __accu0__ = [];
    var __iterable0__2 = res;
    for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
      var part2 = rt27(__iterable0__2, __index0__2);
      (function() {
        var __accu1__ = __accu0__;
        return rt19(__accu1__.append, __accu1__, (function() {
          var __accu2__ = part2;
          return rt19(__accu2__.strip, __accu2__);
        })());
      })();
    }
    return __accu0__;
  })();
};
var parse_dict_header = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = rt91({});
  var __iterable0__ = rt19(parse_http_list, null, value);
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var item = rt27(__iterable0__, __index0__);
    if (!rt40("=", item)) {
      rt67(result, item, null);
      continue;
    }
    var __left0__ = (function() {
      var __accu0__ = item;
      return rt19(__accu0__.py_split, __accu0__, "=", 1);
    })();
    var py_name = __left0__[0];
    var value = __left0__[1];
    if (rt22(rt28(value, null, 1, 1), rt28(value, rt60(1), null, 1)) && rt22(rt28(value, rt60(1), null, 1), '"')) {
      var value = rt19(unquote_header_value, null, rt28(value, 1, rt60(1), 1));
    }
    rt67(result, py_name, value);
  }
  return result;
};
var unquote_header_value = function(value, is_filename) {
  if (typeof is_filename == "undefined" || is_filename != null && is_filename.hasOwnProperty("__kwargtrans__")) {
    ;
    var is_filename = false;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
          case "is_filename":
            var is_filename = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (value && (rt22(rt27(value, 0), rt27(value, rt60(1))) && rt22(rt27(value, rt60(1)), '"'))) {
    var value = rt28(value, 1, rt60(1), 1);
    if (!is_filename || rt59(rt28(value, null, 2, 1), "\\\\")) {
      return (function() {
        var __accu0__ = (function() {
          var __accu1__ = value;
          return rt19(__accu1__.py_replace, __accu1__, "\\\\", "\\");
        })();
        return rt19(__accu0__.py_replace, __accu0__, '\\"', '"');
      })();
    }
  }
  return value;
};

// __target__/digest_parser_bridge.js
var parse_digest_fields = function(text) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(parse_dict_header, null, text);
};

// __target__/hashlib_compat.js
var hashlib_compat_exports = {};
__export(hashlib_compat_exports, {
  Hash: () => Hash,
  hash_hex: () => hash_hex,
  md5: () => md5,
  py_new: () => py_new,
  sha1: () => sha1,
  sha256: () => sha256,
  sha512: () => sha512
});

// __target__/hash_backend.js
function Ct(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function O(e, ...t) {
  if (!Ct(e)) throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length)) throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function st(e, t = true) {
  if (e.destroyed) throw new Error("Hash instance has been destroyed");
  if (t && e.finished) throw new Error("Hash#digest() has already been called");
}
function at(e, t) {
  O(e);
  let s = t.outputLen;
  if (e.length < s) throw new Error("digestInto() expects output buffer of length at least " + s);
}
function g(...e) {
  for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function q(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function H(e, t) {
  return e << 32 - t | e >>> t;
}
function K(e, t) {
  return e << t | e >>> 32 - t >>> 0;
}
var Et = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function";
var Dt = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function xt(e) {
  if (O(e), Et) return e.toHex();
  let t = "";
  for (let s = 0; s < e.length; s++) t += Dt[e[s]];
  return t;
}
function It(e) {
  if (typeof e != "string") throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function rt(e) {
  return typeof e == "string" && (e = It(e)), O(e), e;
}
var X = class {
};
function V(e) {
  let t = (r) => e().update(rt(r)).digest(), s = e();
  return t.outputLen = s.outputLen, t.blockLen = s.blockLen, t.create = () => e(), t;
}
function Ft(e, t, s, r) {
  if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, s, r);
  let n = BigInt(32), o = BigInt(4294967295), i = Number(s >> n & o), c = Number(s & o), h = r ? 4 : 0, a = r ? 0 : 4;
  e.setUint32(t + h, i, r), e.setUint32(t + a, c, r);
}
function T(e, t, s) {
  return e & t ^ ~e & s;
}
function P(e, t, s) {
  return e & t ^ e & s ^ t & s;
}
var _ = class extends X {
  constructor(t, s, r, n) {
    super(), this.finished = false, this.length = 0, this.pos = 0, this.destroyed = false, this.blockLen = t, this.outputLen = s, this.padOffset = r, this.isLE = n, this.buffer = new Uint8Array(t), this.view = q(this.buffer);
  }
  update(t) {
    st(this), t = rt(t), O(t);
    let { view: s, buffer: r, blockLen: n } = this, o = t.length;
    for (let i = 0; i < o; ) {
      let c = Math.min(n - this.pos, o - i);
      if (c === n) {
        let h = q(t);
        for (; n <= o - i; i += n) this.process(h, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === n && (this.process(s, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    st(this), at(t, this), this.finished = true;
    let { buffer: s, view: r, blockLen: n, isLE: o } = this, { pos: i } = this;
    s[i++] = 128, g(this.buffer.subarray(i)), this.padOffset > n - i && (this.process(r, 0), i = 0);
    for (let f = i; f < n; f++) s[f] = 0;
    Ft(r, n - 8, BigInt(this.length * 8), o), this.process(r, 0);
    let c = q(t), h = this.outputLen;
    if (h % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
    let a = h / 4, x = this.get();
    if (a > x.length) throw new Error("_sha2: outputLen bigger than state");
    for (let f = 0; f < a; f++) c.setUint32(4 * f, x[f], o);
  }
  digest() {
    let { buffer: t, outputLen: s } = this;
    this.digestInto(t);
    let r = t.slice(0, s);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    let { blockLen: s, buffer: r, length: n, finished: o, destroyed: i, pos: c } = this;
    return t.destroyed = i, t.finished = o, t.length = n, t.pos = c, n % s && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
};
var S = Uint32Array.from([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
var b = Uint32Array.from([1779033703, 4089235720, 3144134277, 2227873595, 1013904242, 4271175723, 2773480762, 1595750129, 1359893119, 2917565137, 2600822924, 725511199, 528734635, 4215389547, 1541459225, 327033209]);
var M = Uint32Array.from([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
var C = new Uint32Array(80);
var ot = class extends _ {
  constructor() {
    super(64, 20, 8, false), this.A = M[0] | 0, this.B = M[1] | 0, this.C = M[2] | 0, this.D = M[3] | 0, this.E = M[4] | 0;
  }
  get() {
    let { A: t, B: s, C: r, D: n, E: o } = this;
    return [t, s, r, n, o];
  }
  set(t, s, r, n, o) {
    this.A = t | 0, this.B = s | 0, this.C = r | 0, this.D = n | 0, this.E = o | 0;
  }
  process(t, s) {
    for (let h = 0; h < 16; h++, s += 4) C[h] = t.getUint32(s, false);
    for (let h = 16; h < 80; h++) C[h] = K(C[h - 3] ^ C[h - 8] ^ C[h - 14] ^ C[h - 16], 1);
    let { A: r, B: n, C: o, D: i, E: c } = this;
    for (let h = 0; h < 80; h++) {
      let a, x;
      h < 20 ? (a = T(n, o, i), x = 1518500249) : h < 40 ? (a = n ^ o ^ i, x = 1859775393) : h < 60 ? (a = P(n, o, i), x = 2400959708) : (a = n ^ o ^ i, x = 3395469782);
      let f = K(r, 5) + a + c + x + C[h] | 0;
      c = i, i = o, o = K(n, 30), n = r, r = f;
    }
    r = r + this.A | 0, n = n + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, this.set(r, n, o, i, c);
  }
  roundClean() {
    g(C);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0), g(this.buffer);
  }
};
var dt = V(() => new ot());
var Gt = Math.pow(2, 32);
var Vt = Array.from({ length: 64 }, (e, t) => Math.floor(Gt * Math.abs(Math.sin(t + 1))));
var Q = M.slice(0, 4);
var nt = new Uint32Array(16);
var it = class extends _ {
  constructor() {
    super(64, 16, 8, true), this.A = Q[0] | 0, this.B = Q[1] | 0, this.C = Q[2] | 0, this.D = Q[3] | 0;
  }
  get() {
    let { A: t, B: s, C: r, D: n } = this;
    return [t, s, r, n];
  }
  set(t, s, r, n) {
    this.A = t | 0, this.B = s | 0, this.C = r | 0, this.D = n | 0;
  }
  process(t, s) {
    for (let c = 0; c < 16; c++, s += 4) nt[c] = t.getUint32(s, true);
    let { A: r, B: n, C: o, D: i } = this;
    for (let c = 0; c < 64; c++) {
      let h, a, x;
      c < 16 ? (h = T(n, o, i), a = c, x = [7, 12, 17, 22]) : c < 32 ? (h = T(i, n, o), a = (5 * c + 1) % 16, x = [5, 9, 14, 20]) : c < 48 ? (h = n ^ o ^ i, a = (3 * c + 5) % 16, x = [4, 11, 16, 23]) : (h = o ^ (n | ~i), a = 7 * c % 16, x = [6, 10, 15, 21]), h = h + r + Vt[c] + nt[a], r = i, i = o, o = n, n = n + K(h, x[c % 4]);
    }
    r = r + this.A | 0, n = n + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, this.set(r, n, o, i);
  }
  roundClean() {
    g(nt);
  }
  destroy() {
    this.set(0, 0, 0, 0), g(this.buffer);
  }
};
var ut = V(() => new it());
var Y = BigInt(4294967295);
var lt = BigInt(32);
function Tt(e, t = false) {
  return t ? { h: Number(e & Y), l: Number(e >> lt & Y) } : { h: Number(e >> lt & Y) | 0, l: Number(e & Y) | 0 };
}
function bt(e, t = false) {
  let s = e.length, r = new Uint32Array(s), n = new Uint32Array(s);
  for (let o = 0; o < s; o++) {
    let { h: i, l: c } = Tt(e[o], t);
    [r[o], n[o]] = [i, c];
  }
  return [r, n];
}
var ct = (e, t, s) => e >>> s;
var ht = (e, t, s) => e << 32 - s | t >>> s;
var F = (e, t, s) => e >>> s | t << 32 - s;
var G = (e, t, s) => e << 32 - s | t >>> s;
var j = (e, t, s) => e << 64 - s | t >>> s - 32;
var R = (e, t, s) => e >>> s - 32 | t << 64 - s;
function y(e, t, s, r) {
  let n = (t >>> 0) + (r >>> 0);
  return { h: e + s + (n / 2 ** 32 | 0) | 0, l: n | 0 };
}
var pt = (e, t, s) => (e >>> 0) + (t >>> 0) + (s >>> 0);
var At = (e, t, s, r) => t + s + r + (e / 2 ** 32 | 0) | 0;
var gt = (e, t, s, r) => (e >>> 0) + (t >>> 0) + (s >>> 0) + (r >>> 0);
var Ht = (e, t, s, r, n) => t + s + r + n + (e / 2 ** 32 | 0) | 0;
var mt = (e, t, s, r, n) => (e >>> 0) + (t >>> 0) + (s >>> 0) + (r >>> 0) + (n >>> 0);
var yt = (e, t, s, r, n, o) => t + s + r + n + o + (e / 2 ** 32 | 0) | 0;
var kt = Uint32Array.from([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
var E = new Uint32Array(64);
var Z = class extends _ {
  constructor(t = 32) {
    super(64, t, 8, false), this.A = S[0] | 0, this.B = S[1] | 0, this.C = S[2] | 0, this.D = S[3] | 0, this.E = S[4] | 0, this.F = S[5] | 0, this.G = S[6] | 0, this.H = S[7] | 0;
  }
  get() {
    let { A: t, B: s, C: r, D: n, E: o, F: i, G: c, H: h } = this;
    return [t, s, r, n, o, i, c, h];
  }
  set(t, s, r, n, o, i, c, h) {
    this.A = t | 0, this.B = s | 0, this.C = r | 0, this.D = n | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = h | 0;
  }
  process(t, s) {
    for (let f = 0; f < 16; f++, s += 4) E[f] = t.getUint32(s, false);
    for (let f = 16; f < 64; f++) {
      let u = E[f - 15], l = E[f - 2], A = H(u, 7) ^ H(u, 18) ^ u >>> 3, p = H(l, 17) ^ H(l, 19) ^ l >>> 10;
      E[f] = p + E[f - 7] + A + E[f - 16] | 0;
    }
    let { A: r, B: n, C: o, D: i, E: c, F: h, G: a, H: x } = this;
    for (let f = 0; f < 64; f++) {
      let u = H(c, 6) ^ H(c, 11) ^ H(c, 25), l = x + u + T(c, h, a) + kt[f] + E[f] | 0, p = (H(r, 2) ^ H(r, 13) ^ H(r, 22)) + P(r, n, o) | 0;
      x = a, a = h, h = c, c = i + l | 0, i = o, o = n, n = r, r = l + p | 0;
    }
    r = r + this.A | 0, n = n + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, h = h + this.F | 0, a = a + this.G | 0, x = x + this.H | 0, this.set(r, n, o, i, c, h, a, x);
  }
  roundClean() {
    g(E);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), g(this.buffer);
  }
};
var wt = bt(["0x428a2f98d728ae22", "0x7137449123ef65cd", "0xb5c0fbcfec4d3b2f", "0xe9b5dba58189dbbc", "0x3956c25bf348b538", "0x59f111f1b605d019", "0x923f82a4af194f9b", "0xab1c5ed5da6d8118", "0xd807aa98a3030242", "0x12835b0145706fbe", "0x243185be4ee4b28c", "0x550c7dc3d5ffb4e2", "0x72be5d74f27b896f", "0x80deb1fe3b1696b1", "0x9bdc06a725c71235", "0xc19bf174cf692694", "0xe49b69c19ef14ad2", "0xefbe4786384f25e3", "0x0fc19dc68b8cd5b5", "0x240ca1cc77ac9c65", "0x2de92c6f592b0275", "0x4a7484aa6ea6e483", "0x5cb0a9dcbd41fbd4", "0x76f988da831153b5", "0x983e5152ee66dfab", "0xa831c66d2db43210", "0xb00327c898fb213f", "0xbf597fc7beef0ee4", "0xc6e00bf33da88fc2", "0xd5a79147930aa725", "0x06ca6351e003826f", "0x142929670a0e6e70", "0x27b70a8546d22ffc", "0x2e1b21385c26c926", "0x4d2c6dfc5ac42aed", "0x53380d139d95b3df", "0x650a73548baf63de", "0x766a0abb3c77b2a8", "0x81c2c92e47edaee6", "0x92722c851482353b", "0xa2bfe8a14cf10364", "0xa81a664bbc423001", "0xc24b8b70d0f89791", "0xc76c51a30654be30", "0xd192e819d6ef5218", "0xd69906245565a910", "0xf40e35855771202a", "0x106aa07032bbd1b8", "0x19a4c116b8d2d0c8", "0x1e376c085141ab53", "0x2748774cdf8eeb99", "0x34b0bcb5e19b48a8", "0x391c0cb3c5c95a63", "0x4ed8aa4ae3418acb", "0x5b9cca4f7763e373", "0x682e6ff3d6b2b8a3", "0x748f82ee5defb2fc", "0x78a5636f43172f60", "0x84c87814a1f0ab72", "0x8cc702081a6439ec", "0x90befffa23631e28", "0xa4506cebde82bde9", "0xbef9a3f7b2c67915", "0xc67178f2e372532b", "0xca273eceea26619c", "0xd186b8c721c0c207", "0xeada7dd6cde0eb1e", "0xf57d4f7fee6ed178", "0x06f067aa72176fba", "0x0a637dc5a2c898a6", "0x113f9804bef90dae", "0x1b710b35131c471b", "0x28db77f523047d84", "0x32caab7b40c72493", "0x3c9ebe0a15c9bebc", "0x431d67c49c100d4c", "0x4cc5d4becb3e42b6", "0x597f299cfc657e2a", "0x5fcb6fab3ad6faec", "0x6c44198c4a475817"].map((e) => BigInt(e)));
var Wt = wt[0];
var Ot = wt[1];
var D = new Uint32Array(80);
var I = new Uint32Array(80);
var $ = class extends _ {
  constructor(t = 64) {
    super(128, t, 16, false), this.Ah = b[0] | 0, this.Al = b[1] | 0, this.Bh = b[2] | 0, this.Bl = b[3] | 0, this.Ch = b[4] | 0, this.Cl = b[5] | 0, this.Dh = b[6] | 0, this.Dl = b[7] | 0, this.Eh = b[8] | 0, this.El = b[9] | 0, this.Fh = b[10] | 0, this.Fl = b[11] | 0, this.Gh = b[12] | 0, this.Gl = b[13] | 0, this.Hh = b[14] | 0, this.Hl = b[15] | 0;
  }
  get() {
    let { Ah: t, Al: s, Bh: r, Bl: n, Ch: o, Cl: i, Dh: c, Dl: h, Eh: a, El: x, Fh: f, Fl: u, Gh: l, Gl: A, Hh: p, Hl: m } = this;
    return [t, s, r, n, o, i, c, h, a, x, f, u, l, A, p, m];
  }
  set(t, s, r, n, o, i, c, h, a, x, f, u, l, A, p, m) {
    this.Ah = t | 0, this.Al = s | 0, this.Bh = r | 0, this.Bl = n | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = h | 0, this.Eh = a | 0, this.El = x | 0, this.Fh = f | 0, this.Fl = u | 0, this.Gh = l | 0, this.Gl = A | 0, this.Hh = p | 0, this.Hl = m | 0;
  }
  process(t, s) {
    for (let d = 0; d < 16; d++, s += 4) D[d] = t.getUint32(s), I[d] = t.getUint32(s += 4);
    for (let d = 16; d < 80; d++) {
      let L = D[d - 15] | 0, U = I[d - 15] | 0, v = F(L, U, 1) ^ F(L, U, 8) ^ ct(L, U, 7), z = G(L, U, 1) ^ G(L, U, 8) ^ ht(L, U, 7), w = D[d - 2] | 0, B = I[d - 2] | 0, N = F(w, B, 19) ^ j(w, B, 61) ^ ct(w, B, 6), tt = G(w, B, 19) ^ R(w, B, 61) ^ ht(w, B, 6), J = gt(z, tt, I[d - 7], I[d - 16]), et = Ht(J, v, N, D[d - 7], D[d - 16]);
      D[d] = et | 0, I[d] = J | 0;
    }
    let { Ah: r, Al: n, Bh: o, Bl: i, Ch: c, Cl: h, Dh: a, Dl: x, Eh: f, El: u, Fh: l, Fl: A, Gh: p, Gl: m, Hh: k, Hl: W } = this;
    for (let d = 0; d < 80; d++) {
      let L = F(f, u, 14) ^ F(f, u, 18) ^ j(f, u, 41), U = G(f, u, 14) ^ G(f, u, 18) ^ R(f, u, 41), v = f & l ^ ~f & p, z = u & A ^ ~u & m, w = mt(W, U, z, Ot[d], I[d]), B = yt(w, k, L, v, Wt[d], D[d]), N = w | 0, tt = F(r, n, 28) ^ j(r, n, 34) ^ j(r, n, 39), J = G(r, n, 28) ^ R(r, n, 34) ^ R(r, n, 39), et = r & o ^ r & c ^ o & c, _t = n & i ^ n & h ^ i & h;
      k = p | 0, W = m | 0, p = l | 0, m = A | 0, l = f | 0, A = u | 0, { h: f, l: u } = y(a | 0, x | 0, B | 0, N | 0), a = c | 0, x = h | 0, c = o | 0, h = i | 0, o = r | 0, i = n | 0;
      let ft = pt(N, J, _t);
      r = At(ft, B, tt, et), n = ft | 0;
    }
    ({ h: r, l: n } = y(this.Ah | 0, this.Al | 0, r | 0, n | 0)), { h: o, l: i } = y(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: h } = y(this.Ch | 0, this.Cl | 0, c | 0, h | 0), { h: a, l: x } = y(this.Dh | 0, this.Dl | 0, a | 0, x | 0), { h: f, l: u } = y(this.Eh | 0, this.El | 0, f | 0, u | 0), { h: l, l: A } = y(this.Fh | 0, this.Fl | 0, l | 0, A | 0), { h: p, l: m } = y(this.Gh | 0, this.Gl | 0, p | 0, m | 0), { h: k, l: W } = y(this.Hh | 0, this.Hl | 0, k | 0, W | 0), this.set(r, n, o, i, c, h, a, x, f, u, l, A, p, m, k, W);
  }
  roundClean() {
    g(D, I);
  }
  destroy() {
    g(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var Bt = V(() => new Z());
var St = V(() => new $());
var Lt = Bt;
var Ut = St;
var Kt = { md5: ut, sha1: dt, sha256: Lt, sha512: Ut };
function l0(e, t) {
  let s = Kt[e.toLowerCase()];
  if (!s) throw new Error("Unsupported hash: " + e);
  return typeof t == "string" && (t = new TextEncoder().encode(t)), xt(s(t));
}
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/

// __target__/hashlib_compat.js
var __name__18 = "hashlib_compat";
var hash_hex = function(algorithm, data) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "algorithm":
            var algorithm = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(rt101, null, data, rt127)) {
    var data = rt19(encode_header, null, data, "utf-8");
  }
  if (!rt19(is_bytes, null, data)) {
    var __except0__ = rt19(rt114, null, "Hash input must be bytes");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var result = "";
  result = l0(algorithm, data);
  return result;
};
var Hash = rt20("Hash", [rt108], {
  __module__: __name__18,
  get __init__() {
    return rt25(this, function(self, algorithm, data) {
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "algorithm":
                var algorithm = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.algorithm = algorithm;
      self._data = [];
      if (data !== null) {
        (function() {
          var __accu0__ = self;
          return rt19(__accu0__.py_update, __accu0__, data);
        })();
      }
    });
  },
  get py_update() {
    return rt25(this, function(self, data) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!rt19(is_bytes, null, data)) {
        var __except0__ = rt19(rt114, null, "Hash input must be bytes");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var __iterable0__ = data;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var value = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self._data;
          return rt19(__accu0__.append, __accu0__, value);
        })();
      }
    });
  },
  get hexdigest() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(hash_hex, null, self.algorithm, rt19(rt87, null, self._data));
    });
  },
  get digest() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var text = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.hexdigest, __accu0__);
      })();
      var digits = "0123456789abcdef";
      var result = [];
      for (var index = 0; index < rt19(rt103, null, text); index += 2) {
        var high = (function() {
          var __accu0__ = digits;
          return rt19(__accu0__.find, __accu0__, rt27(text, index));
        })();
        var low = (function() {
          var __accu0__ = digits;
          return rt19(__accu0__.find, __accu0__, rt27(text, rt17(index, 1)));
        })();
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, rt17(rt58(high, 16), low));
        })();
      }
      return rt19(rt87, null, result);
    });
  },
  get py_copy() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var result = rt19(Hash, null, self.algorithm);
      result._data = rt28(self._data, null, null, 1);
      return result;
    });
  }
});
var md5 = function(data, usedforsecurity) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof usedforsecurity == "undefined" || usedforsecurity != null && usedforsecurity.hasOwnProperty("__kwargtrans__")) {
    ;
    var usedforsecurity = true;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "usedforsecurity":
            var usedforsecurity = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(Hash, null, "md5", data);
};
var sha1 = function(data, usedforsecurity) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof usedforsecurity == "undefined" || usedforsecurity != null && usedforsecurity.hasOwnProperty("__kwargtrans__")) {
    ;
    var usedforsecurity = true;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "usedforsecurity":
            var usedforsecurity = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(Hash, null, "sha1", data);
};
var sha256 = function(data, usedforsecurity) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof usedforsecurity == "undefined" || usedforsecurity != null && usedforsecurity.hasOwnProperty("__kwargtrans__")) {
    ;
    var usedforsecurity = true;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "usedforsecurity":
            var usedforsecurity = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(Hash, null, "sha256", data);
};
var sha512 = function(data, usedforsecurity) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof usedforsecurity == "undefined" || usedforsecurity != null && usedforsecurity.hasOwnProperty("__kwargtrans__")) {
    ;
    var usedforsecurity = true;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "usedforsecurity":
            var usedforsecurity = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(Hash, null, "sha512", data);
};
var py_new = function(algorithm, data) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "algorithm":
            var algorithm = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var algorithm = (function() {
    var __accu0__ = algorithm;
    return rt19(__accu0__.lower, __accu0__);
  })();
  if (!rt40(algorithm, rt129(["md5", "sha1", "sha256", "sha512"]))) {
    var __except0__ = rt19(rt12, null, "Unsupported hash algorithm");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return rt19(Hash, null, algorithm, data);
};

// __target__/digest_compat.js
var __name__19 = "digest_compat";
var ThreadLocal = rt20("ThreadLocal", [rt108], {
  __module__: __name__19
});
var nonce_hex = function(count) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "count":
            var count = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var digits = "0123456789abcdef";
  var result = "";
  while (rt30(count, 0)) {
    var result = rt17(rt27(digits, rt57(count, 16)), result);
    var count = rt23(count, 16);
  }
  while (rt53(rt19(rt103, null, result), 8)) {
    var result = rt17("0", result);
  }
  return result;
};
var current_time_text = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  var result = "";
  result = (/* @__PURE__ */ new Date()).toISOString();
  return result;
};
var client_nonce = function(count, nonce) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "count":
            var count = __allkwargs0__[__attrib0__];
            break;
          case "nonce":
            var nonce = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(rt101, null, nonce, rt127)) {
    var nonce = rt19(encode_header, null, nonce, "utf-8");
  }
  var data = rt19(join_bytes, null, rt19(rt87, null, []), [rt19(encode_header, null, rt19(rt127, null, count), "utf-8"), nonce, rt19(encode_header, null, rt19(current_time_text, null), "utf-8"), rt19(urandom, null, 8)]);
  return rt28((function() {
    var __accu0__ = rt19(sha1, null, data);
    return rt19(__accu0__.hexdigest, __accu0__);
  })(), null, 16, 1);
};

// __target__/digest_core.js
var __name__20 = "digest_core";
var HTTPDigestAuth = rt20("HTTPDigestAuth", [rt108], {
  __module__: __name__20,
  get __init__() {
    return rt25(this, function(self, username, password) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "username":
                var username = __allkwargs0__[__attrib0__];
                break;
              case "password":
                var password = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.username = username;
      self.password = password;
      self._thread_local = rt19(ThreadLocal, null);
    });
  },
  get init_per_thread_state() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (!rt19(rt97, null, self._thread_local, "init")) {
        self._thread_local.init = true;
        self._thread_local.last_nonce = "";
        self._thread_local.nonce_count = 0;
        self._thread_local.chal = rt91({});
        self._thread_local.pos = null;
        self._thread_local.num_401_calls = null;
      }
    });
  },
  get build_digest_header() {
    return rt25(this, function(self, method, url) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "method":
                var method = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var realm = rt27(self._thread_local.chal, "realm");
      var nonce = rt27(self._thread_local.chal, "nonce");
      var qop = (function() {
        var __accu0__ = self._thread_local.chal;
        return rt19(__accu0__.py_get, __accu0__, "qop");
      })();
      var algorithm = (function() {
        var __accu0__ = self._thread_local.chal;
        return rt19(__accu0__.py_get, __accu0__, "algorithm");
      })();
      var opaque = (function() {
        var __accu0__ = self._thread_local.chal;
        return rt19(__accu0__.py_get, __accu0__, "opaque");
      })();
      var hash_utf8 = null;
      if (algorithm === null) {
        var _algorithm = "MD5";
      } else {
        var _algorithm = (function() {
          var __accu0__ = algorithm;
          return rt19(__accu0__.upper, __accu0__);
        })();
      }
      if (rt22(_algorithm, "MD5") || rt22(_algorithm, "MD5-SESS")) {
        var md5_utf8 = function(x) {
          if (arguments.length) {
            var __ilastarg0__2 = arguments.length - 1;
            if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__2 = arguments[__ilastarg0__2--];
              for (var __attrib0__2 in __allkwargs0__2) {
                switch (__attrib0__2) {
                  case "x":
                    var x = __allkwargs0__2[__attrib0__2];
                    break;
                }
              }
            }
          } else {
          }
          if (rt19(rt101, null, x, rt127)) {
            var x = rt19(encode_header, null, x, "utf-8");
          }
          return (function() {
            var __accu0__ = (function() {
              var __accu1__ = hashlib_compat_exports;
              return rt19(__accu1__.md5, __accu1__, x, rt50({ usedforsecurity: false }));
            })();
            return rt19(__accu0__.hexdigest, __accu0__);
          })();
        };
        var hash_utf8 = md5_utf8;
      } else if (rt22(_algorithm, "SHA")) {
        var sha_utf8 = function(x) {
          if (arguments.length) {
            var __ilastarg0__2 = arguments.length - 1;
            if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__2 = arguments[__ilastarg0__2--];
              for (var __attrib0__2 in __allkwargs0__2) {
                switch (__attrib0__2) {
                  case "x":
                    var x = __allkwargs0__2[__attrib0__2];
                    break;
                }
              }
            }
          } else {
          }
          if (rt19(rt101, null, x, rt127)) {
            var x = rt19(encode_header, null, x, "utf-8");
          }
          return (function() {
            var __accu0__ = (function() {
              var __accu1__ = hashlib_compat_exports;
              return rt19(__accu1__.sha1, __accu1__, x, rt50({ usedforsecurity: false }));
            })();
            return rt19(__accu0__.hexdigest, __accu0__);
          })();
        };
        var hash_utf8 = sha_utf8;
      } else if (rt22(_algorithm, "SHA-256")) {
        var sha256_utf8 = function(x) {
          if (arguments.length) {
            var __ilastarg0__2 = arguments.length - 1;
            if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__2 = arguments[__ilastarg0__2--];
              for (var __attrib0__2 in __allkwargs0__2) {
                switch (__attrib0__2) {
                  case "x":
                    var x = __allkwargs0__2[__attrib0__2];
                    break;
                }
              }
            }
          } else {
          }
          if (rt19(rt101, null, x, rt127)) {
            var x = rt19(encode_header, null, x, "utf-8");
          }
          return (function() {
            var __accu0__ = (function() {
              var __accu1__ = hashlib_compat_exports;
              return rt19(__accu1__.sha256, __accu1__, x, rt50({ usedforsecurity: false }));
            })();
            return rt19(__accu0__.hexdigest, __accu0__);
          })();
        };
        var hash_utf8 = sha256_utf8;
      } else if (rt22(_algorithm, "SHA-512")) {
        var sha512_utf8 = function(x) {
          if (arguments.length) {
            var __ilastarg0__2 = arguments.length - 1;
            if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
              var __allkwargs0__2 = arguments[__ilastarg0__2--];
              for (var __attrib0__2 in __allkwargs0__2) {
                switch (__attrib0__2) {
                  case "x":
                    var x = __allkwargs0__2[__attrib0__2];
                    break;
                }
              }
            }
          } else {
          }
          if (rt19(rt101, null, x, rt127)) {
            var x = rt19(encode_header, null, x, "utf-8");
          }
          return (function() {
            var __accu0__ = (function() {
              var __accu1__ = hashlib_compat_exports;
              return rt19(__accu1__.sha512, __accu1__, x, rt50({ usedforsecurity: false }));
            })();
            return rt19(__accu0__.hexdigest, __accu0__);
          })();
        };
        var hash_utf8 = sha512_utf8;
      }
      if (hash_utf8 === null) {
        return null;
      }
      var KD = function(s, d) {
        if (arguments.length) {
          var __ilastarg0__2 = arguments.length - 1;
          if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
            var __allkwargs0__2 = arguments[__ilastarg0__2--];
            for (var __attrib0__2 in __allkwargs0__2) {
              switch (__attrib0__2) {
                case "s":
                  var s = __allkwargs0__2[__attrib0__2];
                  break;
                case "d":
                  var d = __allkwargs0__2[__attrib0__2];
                  break;
              }
            }
          }
        } else {
        }
        return rt19(hash_utf8, null, "{}:{}".format(s, d));
      };
      var entdig = null;
      var p_parsed = rt19(parse_url, null, url);
      var path = p_parsed.path || "/";
      if (p_parsed.query) {
        var path = rt19(rt32, null, path, "?{}".format(p_parsed.query));
      }
      var A1 = "{}:{}:{}".format(self.username, realm, self.password);
      var A2 = "{}:{}".format(method, path);
      var HA1 = rt19(hash_utf8, null, A1);
      var HA2 = rt19(hash_utf8, null, A2);
      if (rt22(nonce, self._thread_local.last_nonce)) {
        self._thread_local.nonce_count = rt19(rt32, null, self._thread_local.nonce_count, 1);
      } else {
        self._thread_local.nonce_count = 1;
      }
      var ncvalue = rt19(nonce_hex, null, self._thread_local.nonce_count);
      var cnonce = rt19(client_nonce, null, self._thread_local.nonce_count, nonce);
      if (rt22(_algorithm, "MD5-SESS")) {
        var HA1 = rt19(hash_utf8, null, "{}:{}:{}".format(HA1, nonce, cnonce));
      }
      if (!qop) {
        var respdig = rt19(KD, null, HA1, "{}:{}".format(nonce, HA2));
      } else if (rt22(qop, "auth") || rt40("auth", (function() {
        var __accu0__ = qop;
        return rt19(__accu0__.py_split, __accu0__, ",");
      })())) {
        var noncebit = "{}:{}:{}:auth:{}".format(nonce, ncvalue, cnonce, HA2);
        var respdig = rt19(KD, null, HA1, noncebit);
      } else {
        return null;
      }
      self._thread_local.last_nonce = nonce;
      var base = 'username="{}", realm="{}", nonce="{}", uri="{}", response="{}"'.format(self.username, realm, nonce, path, respdig);
      if (opaque) {
        var base = rt19(rt32, null, base, ', opaque="{}"'.format(opaque));
      }
      if (algorithm) {
        var base = rt19(rt32, null, base, ', algorithm="{}"'.format(algorithm));
      }
      if (entdig) {
        var base = rt19(rt32, null, base, ', digest="{}"'.format(entdig));
      }
      if (qop) {
        var base = rt19(rt32, null, base, ', qop="auth", nc={}, cnonce="{}"'.format(ncvalue, cnonce));
      }
      return "Digest {}".format(base);
    });
  }
});

// __target__/digest_session.js
var __name__21 = "digest_session";
var HTTPDigestAuth2 = rt20("HTTPDigestAuth", [HTTPDigestAuth], {
  __module__: __name__21,
  get __init__() {
    return rt25(this, function(self, username, password) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "username":
                var username = __allkwargs0__[__attrib0__];
                break;
              case "password":
                var password = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = HTTPDigestAuth;
        return rt19(__accu0__.__init__, __accu0__, self, username, password);
      })();
    });
  },
  get __call__() {
    return rt25(this, function(self, request3) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.init_per_thread_state, __accu0__);
      })();
      request3.digest_auth_handler = self;
      request3.digest_auth_url = request3.url;
      return request3;
    });
  },
  get create_authorization() {
    return rt25(this, function(self, request3, challenge) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
              case "challenge":
                var challenge = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.init_per_thread_state, __accu0__);
      })();
      var fields = rt19(parse_digest_fields, null, challenge);
      if (!rt40("realm", fields)) {
        return null;
      }
      if (!rt40("nonce", fields)) {
        return null;
      }
      self._thread_local.chal = fields;
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__.build_digest_header, __accu0__, request3.method, request3.url);
      })();
    });
  }
});
var same_digest_origin = function(first_url, second_url) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "first_url":
            var first_url = __allkwargs0__[__attrib0__];
            break;
          case "second_url":
            var second_url = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  const first = new globalThis.URL(first_url);
  const second = new globalThis.URL(second_url);
  return first.origin === second.origin;
  return false;
};
var digest_challenge = function(response) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "response":
            var response = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt59(response.status_code, 401)) {
    return null;
  }
  var value = (function() {
    var __accu0__ = response.headers;
    return rt19(__accu0__.py_get, __accu0__, "WWW-Authenticate", "");
  })();
  if (!value) {
    return null;
  }
  var value = (function() {
    var __accu0__ = value;
    return rt19(__accu0__.strip, __accu0__);
  })();
  if (!(function() {
    var __accu0__ = (function() {
      var __accu1__ = value;
      return rt19(__accu1__.lower, __accu1__);
    })();
    return rt19(__accu0__.startswith, __accu0__, "digest ");
  })()) {
    return null;
  }
  return (function() {
    var __accu0__ = rt28(value, 7, null, 1);
    return rt19(__accu0__.strip, __accu0__);
  })();
};

// __target__/session_core.js
var __name__22 = "session_core";
var is_mapping = function(value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "value":
            var value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(rt101, null, value, rt91) || rt19(rt101, null, value, CaseInsensitiveDict);
};
var merge_setting = function(request_setting, session_setting, dict_class) {
  if (typeof dict_class == "undefined" || dict_class != null && dict_class.hasOwnProperty("__kwargtrans__")) {
    ;
    var dict_class = rt91;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "request_setting":
            var request_setting = __allkwargs0__[__attrib0__];
            break;
          case "session_setting":
            var session_setting = __allkwargs0__[__attrib0__];
            break;
          case "dict_class":
            var dict_class = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (session_setting === null) {
    return request_setting;
  }
  if (request_setting === null) {
    return session_setting;
  }
  if (!rt19(is_mapping, null, session_setting)) {
    return request_setting;
  }
  if (!rt19(is_mapping, null, request_setting)) {
    return request_setting;
  }
  var merged = rt19(dict_class, null);
  var __iterable0__ = (function() {
    var __accu0__ = session_setting;
    return rt19(__accu0__.py_keys, __accu0__);
  })();
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var key = rt27(__iterable0__, __index0__);
    rt67(merged, key, rt27(session_setting, key));
  }
  var __iterable0__ = (function() {
    var __accu0__ = request_setting;
    return rt19(__accu0__.py_keys, __accu0__);
  })();
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var key = rt27(__iterable0__, __index0__);
    rt67(merged, key, rt27(request_setting, key));
  }
  var result = rt19(dict_class, null);
  var __iterable0__ = (function() {
    var __accu0__ = merged;
    return rt19(__accu0__.py_keys, __accu0__);
  })();
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var key = rt27(__iterable0__, __index0__);
    if (rt27(merged, key) !== null) {
      rt67(result, key, rt27(merged, key));
    }
  }
  return result;
};
var merge_hooks = function(request_hooks, session_hooks, dict_class) {
  if (typeof dict_class == "undefined" || dict_class != null && dict_class.hasOwnProperty("__kwargtrans__")) {
    ;
    var dict_class = rt91;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "request_hooks":
            var request_hooks = __allkwargs0__[__attrib0__];
            break;
          case "session_hooks":
            var session_hooks = __allkwargs0__[__attrib0__];
            break;
          case "dict_class":
            var dict_class = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (session_hooks === null || rt22((function() {
    var __accu0__ = session_hooks;
    return rt19(__accu0__.py_get, __accu0__, "response");
  })(), [])) {
    return request_hooks;
  }
  if (request_hooks === null || rt22((function() {
    var __accu0__ = request_hooks;
    return rt19(__accu0__.py_get, __accu0__, "response");
  })(), [])) {
    return session_hooks;
  }
  return rt19(merge_setting, null, request_hooks, session_hooks, dict_class);
};
var Session = rt20("Session", [rt108], {
  __module__: __name__22,
  get __init__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.headers = rt19(CaseInsensitiveDict, null);
      rt67(self.headers, "User-Agent", "python-requests/2.34.2");
      rt67(self.headers, "Accept", "*/*");
      rt67(self.headers, "Accept-Encoding", "gzip, deflate");
      rt67(self.headers, "Connection", "keep-alive");
      self.auth = null;
      self.params = rt91({});
      self.cookies = rt19(RequestsCookieJar, null);
      self.hooks = rt19(default_hooks, null);
      self.proxies = rt91({});
      self.verify = true;
      self.cert = null;
      self.stream = false;
      self.trust_env = false;
      self.max_redirects = 30;
    });
  },
  get __enter__() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return self;
    });
  },
  get __exit__() {
    return rt25(this, function(self, exc_type, exc_value, traceback) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "exc_type":
                var exc_type = __allkwargs0__[__attrib0__];
                break;
              case "exc_value":
                var exc_value = __allkwargs0__[__attrib0__];
                break;
              case "traceback":
                var traceback = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.close, __accu0__);
      })();
    });
  },
  get close() {
    return rt25(this, function(self) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
    });
  },
  get prepare_request() {
    return rt25(this, function(self, request3) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var headers = rt19(merge_setting, null, request3.headers, self.headers, CaseInsensitiveDict);
      var params = rt19(merge_setting, null, request3.params, self.params);
      var auth = rt19(merge_setting, null, request3.auth, self.auth);
      var cookies = (function() {
        var __accu0__ = self.cookies;
        return rt19(__accu0__.py_copy, __accu0__);
      })();
      if (request3.cookies !== null) {
        (function() {
          var __accu0__ = cookies;
          return rt19(__accu0__.py_update, __accu0__, request3.cookies);
        })();
      }
      var hooks = rt19(merge_hooks, null, request3.hooks, self.hooks);
      var prepared = rt19(PreparedRequest2, null);
      (function() {
        var __accu0__ = prepared;
        return rt19(__accu0__.prepare, __accu0__, rt50({ method: request3.method, url: request3.url, headers, params, data: request3.data, files: request3.files, json: request3.json, auth, cookies, hooks }));
      })();
      return prepared;
    });
  },
  get send() {
    return rt25(this, async function(self, request3, timeout, allow_redirects) {
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var manual_engine = rt19(readable_manual_redirects, null);
      if (rt19(rt101, null, request3, Request2)) {
        var __except0__ = rt19(rt12, null, "Only PreparedRequest objects can be sent");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var response = await rt19(send_prepared, null, request3, rt50({ timeout, allow_redirects: allow_redirects && !manual_engine }));
      var response = await rt19(retry_digest_auth, null, self, request3, response, timeout);
      var response = rt19(dispatch_hook, null, "response", request3.hooks, response, rt50({ timeout, stream: !!request3[sxKey]?.live, verify: self.verify, cert: self.cert, proxies: self.proxies }));
      rt19(persist_session_cookies, null, self.cookies, response);
      if (manual_engine && allow_redirects) {
        if (response.is_redirect) {
          var response = await (function() {
            var __accu0__ = self;
            return rt19(__accu0__.follow_redirect_chain, __accu0__, response, rt50({ timeout }));
          })();
        }
      } else if (manual_engine && !allow_redirects) {
        if (response.is_redirect) {
          response._next = (function() {
            var __accu0__ = self;
            return rt19(__accu0__.prepare_redirect_request, __accu0__, response);
          })();
        }
      }
      return response;
    });
  },
  get request() {
    return rt25(this, async function(self, method, url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "method":
                var method = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (proxies !== null && rt30(rt19(rt103, null, proxies), 0) || self.proxies !== null && rt30(rt19(rt103, null, self.proxies), 0)) {
        var __except0__ = rt19(rt8, null, "Custom proxies are not supported by browser Fetch");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (verify === false || self.verify === false) {
        var __except0__ = rt19(rt8, null, "Browser TLS verification cannot be disabled");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (verify !== null && verify !== true) {
        var __except0__ = rt19(rt8, null, "Custom CA bundles are unavailable");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (cert !== null || self.cert !== null) {
        var __except0__ = rt19(rt8, null, "Custom TLS certificates are unavailable");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      const sxMode=sxOpts(stream ?? self.stream);
      if(Array.isArray(timeout))sxPair(timeout);
      var req = rt19(Request2, null, rt50({ method: (function() {
        var __accu0__ = method;
        return rt19(__accu0__.upper, __accu0__);
      })(), url, params, data, headers, cookies, files, auth, hooks, json }));
      var prepared = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.prepare_request, __accu0__, req);
      })();
      return await (function() {
        var __accu0__ = self;
        prepared[sxKey]=sxMode;
        return rt19(__accu0__.send, __accu0__, prepared, rt50({ timeout, allow_redirects }));
      })();
    });
  },
  get py_get() {
    return rt25(this, async function(self, url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "GET", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get post() {
    return rt25(this, async function(self, url, data, json, params, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert) {
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "POST", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get put() {
    return rt25(this, async function(self, url, data, params, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "PUT", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get patch() {
    return rt25(this, async function(self, url, data, params, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "PATCH", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get delete() {
    return rt25(this, async function(self, url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "DELETE", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get head() {
    return rt25(this, async function(self, url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = false;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "HEAD", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get options() {
    return rt25(this, async function(self, url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var allow_redirects = true;
      }
      ;
      if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
        ;
        var proxies = null;
      }
      ;
      if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var hooks = null;
      }
      ;
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = null;
      }
      ;
      if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
        ;
        var verify = null;
      }
      ;
      if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
        ;
        var cert = null;
      }
      ;
      if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
        ;
        var json = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "allow_redirects":
                var allow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "proxies":
                var proxies = __allkwargs0__[__attrib0__];
                break;
              case "hooks":
                var hooks = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "verify":
                var verify = __allkwargs0__[__attrib0__];
                break;
              case "cert":
                var cert = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "OPTIONS", url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
      })();
    });
  },
  get should_strip_auth() {
    return rt25(this, function(self, old_url, new_url) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "old_url":
                var old_url = __allkwargs0__[__attrib0__];
                break;
              case "new_url":
                var new_url = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var old_parsed = rt19(redirect_urlparse, null, old_url);
      var new_parsed = rt19(redirect_urlparse, null, new_url);
      if (rt59(old_parsed.hostname, new_parsed.hostname)) {
        return true;
      }
      if (rt22(old_parsed.scheme, "http") && rt40(old_parsed.port, rt129([80, null])) && rt22(new_parsed.scheme, "https") && rt40(new_parsed.port, rt129([443, null]))) {
        return false;
      }
      var changed_port = rt59(old_parsed.port, new_parsed.port);
      var changed_scheme = rt59(old_parsed.scheme, new_parsed.scheme);
      var default_port = rt129([(function() {
        var __accu0__ = REDIRECT_DEFAULT_PORTS;
        return rt19(__accu0__.py_get, __accu0__, old_parsed.scheme, null);
      })(), null]);
      if (!changed_scheme && rt40(old_parsed.port, default_port) && rt40(new_parsed.port, default_port)) {
        return false;
      }
      return changed_port || changed_scheme;
    });
  },
  get rebuild_method() {
    return rt25(this, function(self, prepared_request, response) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "prepared_request":
                var prepared_request = __allkwargs0__[__attrib0__];
                break;
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var method = prepared_request.method;
      if (rt22(response.status_code, 303) && rt59(method, "HEAD")) {
        var method = "GET";
      }
      if (rt22(response.status_code, 302) && rt59(method, "HEAD")) {
        var method = "GET";
      }
      if (rt22(response.status_code, 301) && rt22(method, "POST")) {
        var method = "GET";
      }
      prepared_request.method = method;
    });
  },
  get get_redirect_target() {
    return rt25(this, function(self, response) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (response.is_redirect) {
        return rt27(response.headers, "location");
      }
      return null;
    });
  },
  get rebuild_auth() {
    return rt25(this, function(self, prepared_request, response) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "prepared_request":
                var prepared_request = __allkwargs0__[__attrib0__];
                break;
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var headers = prepared_request.headers;
      if (rt40("Authorization", headers)) {
        if ((function() {
          var __accu0__ = self;
          return rt19(__accu0__.should_strip_auth, __accu0__, response.request.url, prepared_request.url);
        })()) {
          (function() {
            var __accu0__ = headers;
            return rt19(__accu0__.__delitem__, __accu0__, "Authorization");
          })();
        }
      }
    });
  },
  get prepare_redirect_request() {
    return rt25(this, function(self, response) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var location = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.get_redirect_target, __accu0__, response);
      })();
      if (location === null || rt22(location, "")) {
        return null;
      }
      var original = response.request;
      var prepared = rt19(PreparedRequest2, null);
      prepared.method = original.method;
      prepared.url = rt19(resolve_redirect_url, null, original.url, location);
      prepared.headers = (function() {
        var __accu0__ = original.headers;
        return rt19(__accu0__.py_copy, __accu0__);
      })();
      prepared.body = original.body;
      prepared.hooks = original.hooks;
      prepared._body_position = original._body_position;
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.rebuild_method, __accu0__, prepared, response);
      })();
      if (!rt40(response.status_code, rt129([307, 308]))) {
        var __iterable0__ = rt129(["Content-Length", "Content-Type", "Transfer-Encoding"]);
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var header = rt27(__iterable0__, __index0__);
          if (rt40(header, prepared.headers)) {
            (function() {
              var __accu0__ = prepared.headers;
              return rt19(__accu0__.__delitem__, __accu0__, header);
            })();
          }
        }
        prepared.body = null;
      }
      if (rt40("Cookie", prepared.headers)) {
        (function() {
          var __accu0__ = prepared.headers;
          return rt19(__accu0__.__delitem__, __accu0__, "Cookie");
        })();
      }
      if (rt40("Proxy-Authorization", prepared.headers)) {
        (function() {
          var __accu0__ = prepared.headers;
          return rt19(__accu0__.__delitem__, __accu0__, "Proxy-Authorization");
        })();
      }
      if (rt40("Host", prepared.headers)) {
        (function() {
          var __accu0__ = prepared.headers;
          return rt19(__accu0__.__delitem__, __accu0__, "Host");
        })();
      }
      var jar = rt19(RequestsCookieJar, null);
      if (original._cookies !== null) {
        if (rt19(rt97, null, original._cookies, "matching_cookies")) {
          var old_parts = rt19(cookie_url_parts, null, original.url);
          var new_parts = rt19(cookie_url_parts, null, prepared.url);
          if (rt22(rt27(old_parts, 0), rt27(new_parts, 0))) {
            var matched = (function() {
              var __accu0__ = original._cookies;
              return rt19(__accu0__.matching_cookies, __accu0__, rt27(new_parts, 0), rt27(new_parts, 1), rt27(new_parts, 2));
            })();
            var __iterable0__ = matched;
            for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
              var cookie = rt27(__iterable0__, __index0__);
              (function() {
                var __accu0__ = jar;
                return rt19(__accu0__.set_cookie, __accu0__, rt19(clone_cookie, null, cookie));
              })();
            }
          }
        }
      }
      (function() {
        var __accu0__ = jar;
        return rt19(__accu0__.py_update, __accu0__, self.cookies);
      })();
      (function() {
        var __accu0__ = prepared;
        return rt19(__accu0__.prepare_cookies, __accu0__, jar);
      })();
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.rebuild_auth, __accu0__, prepared, response);
      })();
      var authorization = (function() {
        var __accu0__ = prepared.headers;
        return rt19(__accu0__.py_get, __accu0__, "Authorization", "");
      })();
      if ((function() {
        var __accu0__ = (function() {
          var __accu1__ = authorization;
          return rt19(__accu1__.lower, __accu1__);
        })();
        return rt19(__accu0__.startswith, __accu0__, "digest ");
      })()) {
        (function() {
          var __accu0__ = prepared.headers;
          return rt19(__accu0__.__delitem__, __accu0__, "Authorization");
        })();
      }
      return prepared;
    });
  },
  get follow_redirect_chain() {
    return rt25(this, async function(self, response, timeout) {
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = null;
      }
      ;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var history = [];
      while (true) {
        var location = (function() {
          var __accu0__ = self;
          return rt19(__accu0__.get_redirect_target, __accu0__, response);
        })();
        if (location === null || rt22(location, "")) {
          break;
        }
        response.history = rt28(history, null, null, 1);
        if (rt24(rt19(rt103, null, history), self.max_redirects)) {
          var __except0__ = rt19(TooManyRedirects, null, rt17(rt17("Exceeded ", rt19(rt127, null, self.max_redirects)), " redirects."), rt50({ response }));
          __except0__.__cause__ = null;
          throw __except0__;
        }
        var prepared = (function() {
          var __accu0__ = self;
          return rt19(__accu0__.prepare_redirect_request, __accu0__, response);
        })();
        if (prepared === null) {
          break;
        }
        (function() {
          var __accu0__ = history;
          return rt19(__accu0__.append, __accu0__, response);
        })();
        var response = await (function() {
          var __accu0__ = self;
          prepared[sxKey]=response.request[sxKey];
          response.close();
          return rt19(__accu0__.send, __accu0__, prepared, rt50({ timeout, allow_redirects: false }));
        })();
      }
      response.history = history;
      return response;
    });
  }
});
var cookie_url_parts = function(cookie_url) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "cookie_url":
            var cookie_url = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  const parsed = new globalThis.URL(cookie_url);
  return [
    parsed.hostname.toLowerCase(),
    parsed.pathname || "/",
    parsed.protocol.slice(0, -1)
  ];
};
var persist_response_cookies = function(jar, response) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "jar":
            var jar = __allkwargs0__[__attrib0__];
            break;
          case "response":
            var response = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var py_values = rt19(rt96, null, response, "received_cookie_headers", null);
  if (py_values === null || rt22(rt19(rt103, null, py_values), 0)) {
    return;
  }
  if (!response.url) {
    return;
  }
  var parts = rt19(cookie_url_parts, null, response.url);
  rt19(extract_cookie_headers, null, jar, py_values, rt27(parts, 0), rt27(parts, 1), rt27(parts, 2));
};
var persist_session_cookies = function(jar, response) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "jar":
            var jar = __allkwargs0__[__attrib0__];
            break;
          case "response":
            var response = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var history = rt19(rt96, null, response, "history", null);
  if (history !== null) {
    var __iterable0__ = history;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var previous = rt27(__iterable0__, __index0__);
      rt19(persist_response_cookies, null, jar, previous);
    }
  }
  rt19(persist_response_cookies, null, jar, response);
};
var readable_manual_redirects = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  return typeof process !== "undefined" && process.release?.name === "node" && typeof process.versions?.node === "string" && typeof window === "undefined";
  return false;
};
var retry_digest_auth = async function(session3, request3, response, timeout) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "session":
            var session3 = __allkwargs0__[__attrib0__];
            break;
          case "request":
            var request3 = __allkwargs0__[__attrib0__];
            break;
          case "response":
            var response = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!rt19(rt97, null, request3, "digest_auth_handler")) {
    return response;
  }
  var handler = request3.digest_auth_handler;
  if (!handler) {
    return response;
  }
  if (!rt19(rt97, null, handler, "create_authorization")) {
    return response;
  }
  if (rt59(response.status_code, 401)) {
    return response;
  }
  if (!rt19(rt97, null, request3, "digest_auth_url")) {
    return response;
  }
  var original_url = request3.digest_auth_url;
  if (!original_url || !response.url || !request3.url) {
    return response;
  }
  if (!rt19(same_digest_origin, null, original_url, response.url)) {
    return response;
  }
  if (!rt19(same_digest_origin, null, request3.url, response.url)) {
    return response;
  }
  if (rt59(response.url, request3.url)) {
    return response;
  }
  var challenge = rt19(digest_challenge, null, response);
  if (challenge === null) {
    return response;
  }
  var authorization = (function() {
    var __accu0__ = handler;
    return rt19(__accu0__.create_authorization, __accu0__, request3, challenge);
  })();
  if (!authorization) {
    return response;
  }
  rt19(persist_session_cookies, null, session3.cookies, response);
  var retry = rt19(PreparedRequest2, null);
  retry.method = request3.method;
  retry.url = request3.url;
  retry.headers = (function() {
    var __accu0__ = request3.headers;
    return rt19(__accu0__.py_copy, __accu0__);
  })();
  retry.body = request3.body;
  retry.hooks = request3.hooks;
  retry._body_position = request3._body_position;
  rt67(retry.headers, "Authorization", authorization);
  var jar = rt19(RequestsCookieJar, null);
  if (request3._cookies !== null) {
    if (rt19(rt97, null, request3._cookies, "matching_cookies")) {
      var parts = rt19(cookie_url_parts, null, request3.url);
      var matched = (function() {
        var __accu0__ = request3._cookies;
        return rt19(__accu0__.matching_cookies, __accu0__, rt27(parts, 0), rt27(parts, 1), rt27(parts, 2));
      })();
      var __iterable0__ = matched;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = jar;
          return rt19(__accu0__.set_cookie, __accu0__, rt19(clone_cookie, null, cookie));
        })();
      }
    }
  }
  (function() {
    var __accu0__ = jar;
    return rt19(__accu0__.py_update, __accu0__, session3.cookies);
  })();
  if (rt40("Cookie", retry.headers)) {
    (function() {
      var __accu0__ = retry.headers;
      return rt19(__accu0__.__delitem__, __accu0__, "Cookie");
    })();
  }
  (function() {
    var __accu0__ = retry;
    return rt19(__accu0__.prepare_cookies, __accu0__, jar);
  })();
  retry[sxKey]=request3[sxKey];
  await response.aclose();
  var authenticated = await rt19(send_prepared, null, retry, rt50({ timeout, allow_redirects: false }));
  authenticated.history = [response];
  return authenticated;
};

// __target__/api_core.js
var session = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  return rt19(Session, null);
};
var request = async function(method, url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "method":
            var method = __allkwargs0__[__attrib0__];
            break;
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.request, __accu0__, method, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var py_get = async function(url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.py_get, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var post = async function(url, data, json, params, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.post, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var put = async function(url, data, params, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.put, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var patch = async function(url, data, params, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.patch, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var py_delete = async function(url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.delete, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var head = async function(url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = false;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.head, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};
var options = async function(url, params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json) {
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
    ;
    var headers = null;
  }
  ;
  if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
    ;
    var cookies = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof allow_redirects == "undefined" || allow_redirects != null && allow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var allow_redirects = true;
  }
  ;
  if (typeof proxies == "undefined" || proxies != null && proxies.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxies = null;
  }
  ;
  if (typeof hooks == "undefined" || hooks != null && hooks.hasOwnProperty("__kwargtrans__")) {
    ;
    var hooks = null;
  }
  ;
  if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
    ;
    var stream = null;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = null;
  }
  ;
  if (typeof cert == "undefined" || cert != null && cert.hasOwnProperty("__kwargtrans__")) {
    ;
    var cert = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "allow_redirects":
            var allow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "proxies":
            var proxies = __allkwargs0__[__attrib0__];
            break;
          case "hooks":
            var hooks = __allkwargs0__[__attrib0__];
            break;
          case "stream":
            var stream = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "cert":
            var cert = __allkwargs0__[__attrib0__];
            break;
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var s = rt19(Session, null);
  try {
    return await (function() {
      var __accu0__ = s;
      return rt19(__accu0__.options, __accu0__, url, rt50({ params, data, headers, cookies, files, auth, timeout, allow_redirects, proxies, hooks, stream, verify, cert, json }));
    })();
  } finally {
    (function() {
      var __accu0__ = s;
      return rt19(__accu0__.close, __accu0__);
    })();
  }
};

// entry.js
var plain = (v) => v != null && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype && !Object.hasOwn(v, "__class__");
function convert(v) {
  if (Array.isArray(v)) return v.map(convert);
  if (!plain(v)) return v;
  const obj = {};
  for (const [key, value] of Object.entries(v)) {
    if (["__proto__", "__kwargtrans__", "__class__", "hasOwnProperty"].includes(key)) throw new TypeError("Reserved mapping key " + key);
    Object.defineProperty(obj, key, { value: convert(value), enumerable: true, configurable: true, writable: true });
  }
  return rt91(obj);
}
function call(obj, method, args, options3) {
  const f = obj[method] ?? obj["py_" + method] ?? (method === "delete" ? obj.delete_request : null);
  if (typeof f !== "function") throw new TypeError("Missing port method " + method);
  if (options3 != null) {
    if (!plain(options3)) throw new TypeError("Pass an options object");
    const kw = {};
    for (const [k, v] of Object.entries(options3)) {
      if (k.startsWith("__") || ["constructor", "hasOwnProperty"].includes(k)) throw new TypeError("Invalid option " + k);
      if (v !== void 0) kw[k] = convert(v);
    }
    if (Object.keys(kw).length) args.push(rt50(kw));
  }
  return f.apply(obj, args);
}
var verbs = ["get", "post", "put", "patch", "delete", "head", "options"];
// Stream support for the public ESM facade. All state belongs to one request.
const sxRequests = true;
const sxKey = Symbol("stream-options");
class StreamOptions {
  constructor(opts, upload) {
    this.live = !!opts.stream;
    this.signal = opts.signal;
    this.credentials = opts.credentials;
    this.limit = opts.max_response_bytes ?? Infinity;
    this.idle = opts.read_timeout == null ? undefined : opts.read_timeout * 1000;
    this.upload = upload;
    if (this.limit !== Infinity && (!Number.isSafeInteger(this.limit) || this.limit < 0))
      throw new RangeError("max_response_bytes must be a nonnegative integer");
    if (this.idle !== undefined && (!Number.isFinite(this.idle) || this.idle < 0))
      throw new RangeError("Invalid read_timeout");
  }
}
function sxOpts(v) { return v instanceof StreamOptions ? v : v ? new StreamOptions({stream:true}) : undefined; }
function sxErr(name, message) { const e=new Error(message); e.name=name; return e; }
function sxIncoming(v) {
  return v && (typeof v.getReader==="function" || typeof v[Symbol.asyncIterator]==="function" ||
    (typeof v.next==="function" && typeof v[Symbol.iterator]==="function"));
}
function sxUpload(value) {
  if (typeof value.getReader==="function") return value;
  const it=value[Symbol.asyncIterator]?.() ?? value[Symbol.iterator]();
  return new ReadableStream({
    async pull(c) {
      try {
        const next=await it.next();
        if(next.done){ c.close();return; }
        const x=next.value;
        if(typeof x==="string") c.enqueue(new TextEncoder().encode(x));
        else if(ArrayBuffer.isView(x)) c.enqueue(new Uint8Array(x.buffer,x.byteOffset,x.byteLength));
        else if(x instanceof ArrayBuffer) c.enqueue(new Uint8Array(x));
        else throw new TypeError("Yield bytes or strings");
      } catch(e) { c.error(e);await it.return?.(); }
    },
    async cancel(){await it.return?.();}
  });
}
function sxJoin(chunks,size) {
  const out=new Uint8Array(size);
  let p=0;
  for(const b of chunks){out.set(b,p);p+=b.length;}
  return out;
}
function sxSize(n) {
  if(n!=null && (!Number.isSafeInteger(n)||n<=0)) throw new RangeError("Invalid chunk size");
}
async function* sxChunks(source,n) {
  sxSize(n);
  let pending=null, used=0;
  for await(const b of source){
    if(!b.length)continue;
    if(n==null){yield b;continue;}
    for(let i=0;i<b.length;){
      if(!pending && b.length-i>=n){yield b.subarray(i,i+n);i+=n;continue;}
      if(!pending) pending=new Uint8Array(n);
      const count=Math.min(n-used,b.length-i);
      pending.set(b.subarray(i,i+count),used);
      used+=count;i+=count;
      if(used===n){yield pending;pending=null;used=0;}
    }
  }
  if(used)yield pending.slice(0,used);
}
async function* sxText(source,encoding) {
  const d=new TextDecoder(encoding || "utf-8");
  for await(const b of source){
    const t=d.decode(b,{stream:true});
    if(t)yield t;
  }
  const last=d.decode(); if(last)yield last;
}
// Latin-1 identity mapping retains every octet including invalid UTF-8 in binary lines.
function sxBinary(bytes){
  let s="";
  for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return s;
}
async function* sxLines(source,asText,delimiter) {
  let rest="",skipLF=false;
  const sep=delimiter==null?null:typeof delimiter==="string"?delimiter:sxBinary(delimiter);
  if(sep==="") throw new TypeError("Empty delimiter");
  const pack=s=>asText?s:Uint8Array.from(s,ch=>ch.charCodeAt(0));
  for await(const part of source) {
    let s=asText?part:sxBinary(part);
    if(sep!==null){
      const pieces=(rest+s).split(sep);rest=pieces.pop();
      for(const piece of pieces)yield pack(piece);
      continue;
    }
    if(skipLF && s.startsWith("\n"))s=s.slice(1);
    skipLF=false;
    let start=0;
    for(let i=0;i<s.length;i++){
      if(s[i]!=="\r" && s[i]!=="\n")continue;
      yield pack(rest+s.slice(start,i));rest="";
      if(s[i]==="\r"){
        if(s[i+1]==="\n")i++;
        else if(i+1===s.length)skipLF=true;
      }
      start=i+1;
    }
    rest+=s.slice(start);
  }
  if(rest.length)yield pack(rest);
}
function sxResponse(r,raw){
  const live=raw.sxBody;
  const cfg=raw.sxConfig;
  let cached=live?null:raw.content, started=false, ended=!live, failure=null;
  const reader=live?.response.body?.getReader();
  let total=0;
  const encoding=()=>r.encoding || /charset\s*=\s*["']?([^"'\s;]+)/i.exec(live?.response.headers.get("content-type")||"")?.[1] || "utf-8";
  function stop(reason){
    if(ended)return;
    ended=true;r.is_closed=true;
    cfg.signal?.removeEventListener("abort",onabort);
    if(reason) {
      failure=reason;
      live.controller.abort();
      reader?.cancel(reason).catch(()=>{});
    }
    try{reader?.releaseLock();}catch{}
  }
  function onabort(){stop(new DOMException("Request cancelled","AbortError"));}
  if(live){
    r.is_closed=false;r.is_stream_consumed=false;r._content_consumed=false;
    r.num_bytes_downloaded=0;
    delete r._content;
    if(sxRequests)Object.defineProperty(r,"_content",{configurable:true,get(){
      if(cached===null)throw sxErr("ResponseNotRead","Use await response.read() first");
      return cached;
    }});
    if(cfg.signal?.aborted)onabort();
    else cfg.signal?.addEventListener("abort",onabort,{once:true});
  }
  async function* source(){
    if(cached!==null){if(cached.length)yield cached;return;}
    if(failure)throw failure;
    if(started)throw sxErr(sxRequests?"StreamConsumedError":"StreamConsumed","Body already consumed");
    if(ended)throw sxErr("StreamClosed","Body closed");
    started=true;r.is_stream_consumed=true;r._content_consumed=true;
    try{
      while(reader){
        if(failure)throw failure;
        let timer, item;
        try{
          if(live.idle!=null)timer=setTimeout(()=>stop(cfg.pairTimeout?rt19(ReadTimeout,null,"Stream read timed out"):sxErr("ReadTimeout","Stream read timed out")),live.idle);
          item=await reader.read();
        }catch(e){throw failure||e;}
        finally{clearTimeout(timer);}
        if(failure)throw failure;
        if(item.done)break;
        total+=item.value.length;r.num_bytes_downloaded=total;
        if(total>cfg.limit)throw sxErr("ResponseTooLarge","max_response_bytes exceeded");
        yield item.value;
      }
      stop();
    }finally{if(!ended)stop(sxErr("StreamClosed","Body iteration stopped"));}
  }
  const chunks=n=>sxChunks(source(),n);
  async function read(){
    if(cached!==null)return cached;
    const parts=[];
    for await(const part of source())parts.push(part);
    cached=sxJoin(parts,total);
    if(!sxRequests)r._content=cached;
    return cached;
  }
  function close(){stop(sxErr("StreamClosed","Response closed"));}
  const text=n=>sxText(chunks(n),encoding());
  const lines=(n=null,decode=false,sep=null)=>sxLines(decode?text(n):chunks(n),decode,sep);
  const bytes=(n=null)=>chunks(n);
  Object.assign(r,{read,aread:read,close,aclose:async()=>close(),iter_bytes:bytes,aiter_bytes:bytes,
    iter_text:text,aiter_text:text,iter_content:(n=1,decode=false)=>decode?text(n):chunks(n),
    iter_lines:sxRequests?lines:()=>lines(null,true),aiter_lines:()=>lines(null,true),
    [Symbol.asyncIterator]:()=>chunks(null)});
  return r;
}
function sxWrap(obj){
  const out={raw:obj};
  function route(verb,args,opts){
    const v=opts??{};
    const upload=sxRequests?v.data:v.content;
    const streaming=sxIncoming(upload);
    if(!streaming && !v.stream && v.signal==null && v.max_response_bytes==null && v.read_timeout==null)
      return call(obj,verb,args,opts);
    const conf=new StreamOptions(v,streaming?upload:null);
    const o={...v};
    delete o.signal;delete o.credentials;delete o.read_timeout;delete o.max_response_bytes;
    if(streaming){
      if(o.files!=null||o.json!=null||(!sxRequests&&o.data!=null))throw new TypeError("Stream upload cannot be combined with files, JSON or form data");
      delete o[sxRequests?"data":"content"];
    }
    if(sxRequests)return call(obj,verb,args,{...o,stream:conf});
    const client=out;
    const {auth,follow_redirects,stream,...build}=o;
    const req=client.build_request(...(verb==="request"?args:[verb.toUpperCase(),args[0]]),build);
    return client.send(req,{auth,follow_redirects,stream:conf});
  }
  out.request=(method,url,opts)=>route("request",[method,url],opts);
  for(const verb of verbs)out[verb]=(url,opts)=>route(verb,[url],opts);
  out.stream=(method,url,opts={})=>out.request(method,url,{...opts,stream:true});
  return out;
}

function wrap(obj){return sxWrap(obj);}
var http = wrap(api_core_exports);
var { get, post: post2, put: put2, patch: patch2, head: head2, options: options2, request: request2 } = http;
var del = http.delete;
function Session2() {
  const obj = Session();
  const facade=Object.assign(wrap(obj), { close: () => obj.close() });
  Object.defineProperty(facade,"streamDefault",{get:()=>obj.stream,set:v=>{obj.stream=!!v;}});
  return sxSessionAPI(facade,obj);
}
var session2 = Session2;
Object.assign(http, { Session: Session2, session: session2 });
var entry_default = http;
export {
  Session2 as Session,
  session_core_exports as classes,
  entry_default as default,
  del as delete,
  exceptions_core_exports as errors,
  get,
  head2 as head,
  options2 as options,
  patch2 as patch,
  post2 as post,
  put2 as put,
  api_core_exports as raw,
  request2 as request,
  session2 as session
};

export const stream = http.stream;

// Fetch exposes response headers, not socket connection completion.
function sxPair(pair){
 if(pair.length!==2)throw new TypeError("Expected [connect, read] timeouts");
 const millis=v=>{
  if(v===null)return null;
  if(typeof v!=="number"||!Number.isFinite(v)||v<=0||v*1000>2147483647)
    throw new TypeError("Timeout must be positive finite seconds or null within the timer range");
  return Math.max(1,Math.ceil(v*1000));
 };
 const connect=millis(pair[0]), read=millis(pair[1]);
 const readFirst=read!==null&&(connect===null||read<=connect);
 return {first:readFirst?read:connect,read,error:readFirst?ReadTimeout:ConnectTimeout};
}
function sxElapsed(ms){
 const us=Math.round(ms*1000);
 return Object.freeze({days:Math.floor(us/86400000000),seconds:Math.floor(us/1000000)%86400,
  microseconds:us%1000000,total_seconds:()=>us/1000000});
}
function sxDetect(bytes){
 if(!bytes?.length)return null;
 if(bytes[0]===255&&bytes[1]===254)return 'utf-16le';
 if(bytes[0]===254&&bytes[1]===255)return 'utf-16be';
 if(bytes.every(x=>x<128))return 'ascii';
 try{
  const d=new TextDecoder('utf-8',{fatal:true});
  for(let i=0;i<bytes.length;i+=16384)d.decode(bytes.subarray(i,i+16384),{stream:true});
  d.decode();return 'utf-8';
 }catch{return null}
}
function sxLinkParts(text, separator) {
    let quoted = false, angle = false, start = 0;
    const out = [];
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (quoted && c === "\\") { i++; continue; }
        if (!angle && c === '"') quoted = !quoted;
        if (quoted) continue;
        if (c === "<") angle = true;
        if (c === ">") angle = false;
        if (!angle && c === separator) {
            out.push(text.slice(start, i).trim());
            start = i + 1;
        }
    }
    out.push(text.slice(start).trim());
    return out;
}

function sxParseLinks(value,asList=false) {
    const items=[];
    const links = {};
    if (!value) return asList?items:rt91(links);
    const blocked = new Set(["__proto__", "constructor", "prototype", "hasOwnProperty", "toString", "valueOf"]);
    for (const item of sxLinkParts(value, ",")) {
        const [target, ...params] = sxLinkParts(item, ";");
        if (!target.startsWith("<") || !target.endsWith(">")) continue;
        const link = {url: target.slice(1,-1)};
        for (const param of params) {
            const index = param.indexOf("=");
            if (index < 1) continue;
            const name = param.slice(0,index).trim().toLowerCase();
            if (name === "url" || blocked.has(name) || name.startsWith("__")) continue;
            let v = param.slice(index+1).trim();
            if (v.startsWith('"') && v.endsWith('"')) {
                v = v.slice(1,-1).replace(/\\(.)/g, "$1");
            }
            link[name] = v;
        }
        if(asList){items.push(rt91(link));continue}
        for (const rel of link.rel ? link.rel.split(/\s+/) : [link.url]) {
            if (rel && !blocked.has(rel) && !rel.startsWith("__")) links[rel] = rt91({...link});
        }
    }
    return asList?items:rt91(links);
}

Object.assign(http,{codes,exceptions:exceptions_core_exports,Response});
export {codes,exceptions_core_exports as exceptions,Response};
function sxJSONEncoding(bytes){
 const a=Array.from(bytes.slice(0,4)),prefix=a.join(',');
 if(prefix==='0,0,254,255'||prefix==='255,254,0,0')return 'utf-32';
 if(a[0]===239&&a[1]===187&&a[2]===191)return 'utf-8-sig';
 if((a[0]===254&&a[1]===255)||(a[0]===255&&a[1]===254))return 'utf-16';
 if(!a.includes(0))return 'utf-8';
 const pattern=a.map(x=>x===0?'0':'1').join('');
 return ({'0101':'utf-16-be','1010':'utf-16-le','0001':'utf-32-be','1000':'utf-32-le'})[pattern]??null;
}
const sxUtilities={
 dict_from_cookiejar:jar=>jar.get_dict(),
 add_dict_to_cookiejar:(jar,values)=>cookiejar_from_dict(convert(values),jar,true),
 default_user_agent:(name='python-requests')=>name+'/2.34.2',
 default_headers:()=>Session().headers,
 parse_header_links:value=>sxParseLinks(value,true),
 parse_list_header:value=>parse_http_list(value).map(item=>unquote_header_value(item)),
 parse_dict_header,unquote_header_value,requote_uri,unquote_unreserved,check_header_validity,
 get_auth_from_url:url=>get_auth_from_url(url)??rt129(['','']),
 to_key_val_list:value=>to_key_val_list(convert(value)),
 guess_json_utf:sxJSONEncoding,
 guess_filename(obj){
   const n=obj?.name??obj?.py_name;
   return typeof n==='string'&&n&&!(n.startsWith('<')&&n.endsWith('>'))?n.split('/').pop():null;
 },
 super_len(o){
  if(typeof o==='string'||o instanceof Uint8Array)return buffered_length(o);
  const size=o?.byteLength??o?.size??o?.length??o?.len??o?.__len__?.()??0;
  return Math.max(0,size-(typeof o?.tell==='function'?o.tell():0));
 },
 *iter_slices(value,n){
  if(n==null||n<=0)n=value.length||1;
  if(!Number.isSafeInteger(n))throw new TypeError('Expected integer chunk length');
  for(let i=0;i<value.length;i+=n)yield value.slice(i,i+n);
 },
 get_encoding_from_headers(h){
  const type=typeof h.py_get==='function'?h.py_get('content-type',''):typeof h.get==='function'?h.get('content-type'):Object.entries(h).find(([k])=>k.toLowerCase()==='content-type')?.[1];
  if(!type)return null;
  const charset=/;\s*charset\s*=\s*["']?([^;"'\s]+)/i.exec(type);
  if(charset)return charset[1];
  const mime=type.split(';')[0].toLowerCase().trim();
  return mime.startsWith('text/')?'ISO-8859-1':mime==='application/json'?'utf-8':null;
 }
};
export {sxUtilities as utils};
function sxRequest(method=null,url=null,opts={}){
 if(plain(method)){opts=method;method=null;url=null}
 if(!plain(opts))throw new TypeError('Expected request options');
 const kw={...opts};
 if(method!==null)kw.method=method;
 if(url!==null)kw.url=url;
 for(const k of Object.keys(kw))if(!['method','url','headers','params','files','auth','cookies','hooks','json','data'].includes(k))throw new TypeError('Unexpected Request option '+k);
 return call({Request},'Request',[],kw);
}
const sxAuthAPI={AuthBase,HTTPBasicAuth,HTTPDigestAuth:HTTPDigestAuth2};
const sxCookiesAPI={RequestsCookieJar,CookieConflictError,
 cookiejar_from_dict:(values={},jar=null,overwrite=true)=>cookiejar_from_dict(convert(values),jar,overwrite),
 create_cookie:(name,value,opts={})=>{
  for(const k of Object.keys(opts))if(!['domain','path','secure','expires'].includes(k))throw new TypeError('Unsupported cookie option '+k);
  return Cookie(name,value,opts.domain??'',opts.path??'/',opts.secure??false,opts.expires??null,!!opts.domain);
 },
 remove_cookie_by_name(jar,name,domain=null,path=null){jar.py_clear(domain,path,name)},
 merge_cookies(jar,other){
  if(other==null)return jar;
  if(rt101(other,CookieJar)){jar.py_update(other);return jar}
  return cookiejar_from_dict(convert(other),jar,false);
 },
 get_cookie_header(jar,prepared){
  if(prepared.headers?.py_get('Cookie',null)!=null)return null;
  const [host,path,scheme]=cookie_url_parts(prepared.url);
  return bind_cookies(jar,host).cookie_header(host,path,scheme)||null;
 }
};
const sxPreparedOrigins=new WeakMap();
function sxRemember(p){
 sxPreparedOrigins.set(p,new globalThis.URL(p.url).origin);
 return p;
}
function sxSessionAPI(facade,obj){

 for(const method of ['get_redirect_target','should_strip_auth','rebuild_auth','rebuild_method'])
  facade[method]=(...args)=>obj[method](...args);
 for(const k of ['headers','params','auth','hooks','cookies','max_redirects']){
  Object.defineProperty(facade,k,{enumerable:true,get:()=>obj[k],set:v=>{
   if(k==='headers'&&plain(v)){
    const h=CaseInsensitiveDict();
    for(const [key,value] of Object.entries(v))h.__setitem__(key,value);
    obj.headers=h;
   }else if(k==='cookies'&&plain(v))obj.cookies=sxCookiesAPI.cookiejar_from_dict(v);
   else obj[k]=convert(v);
  }});
 }
 facade.__enter__=()=>facade;
 facade.__exit__=(...args)=>obj.__exit__(...args);
 facade.prepare_request=req=>{
  if(!req||!rt101(req,Request))throw new TypeError('Expected a Request');
  return obj.prepare_request(req);
 };
 facade.send=async(p,options={})=>{
  if(!p||!rt101(p,PreparedRequest))throw new TypeError('Expected a PreparedRequest');
  if(!plain(options))throw new TypeError('Expected send options');
  const orig=sxPreparedOrigins.get(p);
  if(!orig||new globalThis.URL(p.url).origin!==orig)throw new TypeError('Prepare a new request before changing the origin');
  for(const k of Object.keys(options))if(!['allow_redirects','timeout','signal','read_timeout','stream','max_response_bytes','credentials'].includes(k))throw new TypeError('Unsupported send option '+k);
  const {timeout,allow_redirects,stream=obj.stream,signal,max_response_bytes,read_timeout}=options;
  if(Array.isArray(timeout))sxPair(timeout);
  if(stream||signal!=null||max_response_bytes!=null||read_timeout!=null)p[sxKey]=new StreamOptions({stream,signal,max_response_bytes,read_timeout,credentials:options.credentials});
  else delete p[sxKey];
  return await call(obj,'send',[p],{timeout,allow_redirects});
 };
 return facade;
}
Object.assign(http,{utils:sxUtilities,Request:sxRequest,PreparedRequest,auth:sxAuthAPI,cookies:sxCookiesAPI});
export {sxRequest as Request,PreparedRequest,sxAuthAPI as auth,sxCookiesAPI as cookies};


function* sxSyncText(source,encoding) {
  const d=new TextDecoder(encoding || "utf-8");
  for(const b of source){
    const t=d.decode(b,{stream:true});
    if(t)yield t;
  }
  const last=d.decode(); if(last)yield last;
}

function* sxSyncLines(source,asText,delimiter) {
  let rest="",skipLF=false;
  const sep=delimiter==null?null:typeof delimiter==="string"?delimiter:sxBinary(delimiter);
  if(sep==="") throw new TypeError("Empty delimiter");
  const pack=s=>asText?s:Uint8Array.from(s,ch=>ch.charCodeAt(0));
  for(const part of source) {
    let s=asText?part:sxBinary(part);
    if(sep!==null){
      const pieces=(rest+s).split(sep);rest=pieces.pop();
      for(const piece of pieces)yield pack(piece);
      continue;
    }
    if(skipLF && s.startsWith("\n"))s=s.slice(1);
    skipLF=false;
    let start=0;
    for(let i=0;i<s.length;i++){
      if(s[i]!=="\r" && s[i]!=="\n")continue;
      yield pack(rest+s.slice(start,i));rest="";
      if(s[i]==="\r"){
        if(s[i+1]==="\n")i++;
        else if(i+1===s.length)skipLF=true;
      }
      start=i+1;
    }
    rest+=s.slice(start);
  }
  if(rest.length)yield pack(rest);
}
function sxManualResponse(r){
 r.__enter__=()=>r;
 r.__exit__=()=>{r.close();return null};
 r.__iter__=()=>r.iter_content(128);
 r[Symbol.iterator]=function(){
  const it=r.__iter__();
  if(!it[Symbol.iterator])throw new TypeError("Use for await on network responses");
  return it;
 };
 r.close=()=>{
  if(r.is_closed)return;
  if(!r._content_consumed)r.raw?.close?.();
  r.raw?.release_conn?.();r.is_closed=true;
 };
 r.iter_content=function*(size=1,decode=false){
  sxSize(size);
  const body=r.content;
  if(!body?.length)return;
  const parts=sxUtilities.iter_slices(body,size);
  yield* decode&&r.encoding?sxSyncText(parts,r.encoding):parts;
 };
 r.iter_lines=(size=512,decode=false,delimiter=null)=>sxSyncLines(r.iter_content(size,decode),!!(decode&&r.encoding),delimiter);
}
function sxIPv4(ip){
 if(typeof ip!=='string'||! /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(ip))return null;
 const parts=ip.split('.');
 if(parts.some(p=>Number(p)>255||(p.length>1&&p[0]==='0')))return null;
 return parts.reduce((a,p)=>a*256+Number(p),0);
}
function sxCIDR(s){
 const m=typeof s==='string'&&/^([^/]+)\/(\d{1,2})$/.exec(s);
 if(!m||Number(m[2])<1||Number(m[2])>32)return null;
 const addr=sxIPv4(m[1]);
 return addr==null?null:[addr,Number(m[2])];
}
function sxProto(url,scheme){
 const u=String(url);
 if(/^[a-z][a-z0-9+.\-]*:\/\//i.test(u))return u;
 return scheme+':'+(u.startsWith('//')?'':'//')+u;
}
Object.assign(sxUtilities,{
 dict_to_sequence:v=>v?.py_items?v.py_items():plain(v)?Object.entries(v):v,
 from_key_val_list(v){
  if(v==null)return null;
  const obj={};
  for(const entry of sxUtilities.to_key_val_list(v)){
   if(!Array.isArray(entry)||entry.length!==2)throw new TypeError("Expected key/value pairs");
   const [k,val]=entry;
   if(['__proto__','__class__','__kwargtrans__','hasOwnProperty'].includes(k))throw new TypeError("Reserved key");
   Object.defineProperty(obj,k,{value:val,writable:true,enumerable:true,configurable:true});
  }
  return rt91(obj);
 },
 prepend_scheme_if_needed:sxProto,
 urldefragauth(url){
  const base=String(url).split('#',1)[0];
  return base.replace(/^((?:[a-z][a-z0-9+.\-]*:)?\/\/)([^/?#]*)/i,(_,prefix,authority)=>prefix+authority.slice(authority.lastIndexOf('@')+1));
 },
 get_encodings_from_content(html){
  const values=[];
  for(const re of [/<meta[^>]*?charset=["']*([^\s"'/>;]+)/gi,/<meta[^>]*?content=["'][^"']*?charset=([^\s"';]+)/gi,/^<\?xml[^>]*?encoding=["']([^"']+)/i]){
   if(re.global){for(const m of html.matchAll(re))values.push(m[1])}
   else {const m=re.exec(html);if(m)values.push(m[1])}
  }
  return values;
 },
 get_unicode_from_response(resp){
  const data=resp.content,enc=sxUtilities.get_encoding_from_headers(resp.headers);
  if(!enc||!data)return data;
  try{return new TextDecoder(enc).decode(data)}catch{return data}
 },
 stream_decode_response_unicode(iter,resp){
  if(!resp.encoding)return iter;
  return iter[Symbol.asyncIterator]?sxText(iter,resp.encoding):sxSyncText(iter,resp.encoding);
 },
 is_ipv4_address:ip=>sxIPv4(ip)!==null,
 is_valid_cidr:s=>sxCIDR(s)!==null,
 dotted_netmask(bits){
  if(!Number.isInteger(bits)||bits<0||bits>32)throw new RangeError("Expected 0 to 32 bits");
  const m=2**32-2**(32-bits);
  return [24,16,8,0].map(n=>(m>>>n)&255).join('.');
 },
 address_in_network(ip,network){
  const a=sxIPv4(ip),pair=sxCIDR(network);
  if(a===null||!pair)throw new TypeError("Invalid IPv4 address or CIDR");
  const block=2**(32-pair[1]);
  return Math.floor(a/block)===Math.floor(pair[0]/block);
 },
 rewind_body(req){
  if(Number.isInteger(req._body_position)&&typeof req.body?.seek==='function'){
   try{req.body.seek(req._body_position);return null}catch{}
  }
  throw rt19(UnrewindableBodyError,null,'Unable to rewind request body');
 }
});

const sxHooksPublic={default_hooks,dispatch_hook(key,hooks,data,kwargs={}){
 return call({dispatch_hook},'dispatch_hook',[key,convert(hooks),data],kwargs)
}};
const sxStructuresPublic={CaseInsensitiveDict:(values=null)=>CaseInsensitiveDict(convert(values)),LookupDict};
Object.assign(http,{hooks:sxHooksPublic,structures:sxStructuresPublic});
export {sxHooksPublic as hooks,sxStructuresPublic as structures};

Object.assign(http,{ConnectTimeout,ConnectionError,FileModeWarning,HTTPError,JSONDecodeError,ReadTimeout,RequestException,RequestsDependencyWarning,Timeout,TooManyRedirects,URLRequired});
export {ConnectTimeout,ConnectionError,FileModeWarning,HTTPError,JSONDecodeError,ReadTimeout,RequestException,RequestsDependencyWarning,Timeout,TooManyRedirects,URLRequired};


function sxJSONOptions(text,opts){
 const allowed=['parse_int','parse_float','parse_constant','object_hook','object_pairs_hook','strict'];
 for(const k of Object.keys(opts))if(!allowed.includes(k))throw new TypeError('Unsupported JSON option: '+k);
 for(const k of allowed.slice(0,5))if(opts[k]!=null&&typeof opts[k]!=='function')throw new TypeError(k+' must be callable');
 let i=0;
 const fail=()=>{throw rt19(JSONDecodeError,null,'Invalid JSON at position '+i)};
 const ws=()=>{while(i<text.length&&/[ \t\r\n]/.test(text[i]))i++};
 function string(){
  const start=i++;let out='';
  while(i<text.length){const c=text[i++];if(c==='"')return out;
   if(c==='\\'){const e=text[i++];if(e==='u'){const hex=text.slice(i,i+4);if(!/^[0-9a-f]{4}$/i.test(hex))fail();out+=String.fromCharCode(parseInt(hex,16));i+=4;}
    else {const escapes={'"':'"','\\':'\\','/':'/','b':'\b','f':'\f','n':'\n','r':'\r','t':'\t'};if(!Object.hasOwn(escapes,e))fail();out+=escapes[e];}}
   else {if(c.charCodeAt(0)<32&&opts.strict!==false)fail();out+=c;}
  }fail();
 }
 function value(depth=0){if(depth>512)throw new RangeError('JSON nesting limit');ws();const c=text[i];
  if(c==='"')return string();
  if(c==='['){i++;const a=[];ws();if(text[i]===']'){i++;return a;}while(true){a.push(value(depth+1));ws();if(text[i]===']'){i++;return a;}if(text[i++]!==',')fail();}}
  if(c==='{'){i++;const pairs=[];ws();if(text[i]!=='}')while(true){ws();if(text[i]!=='"')fail();const k=string();ws();if(text[i++]!==':')fail();pairs.push(rt129([k,value(depth+1)]));ws();if(text[i]==='}')break;if(text[i++]!==',')fail();}i++;
   if(opts.object_pairs_hook)return opts.object_pairs_hook(pairs);
   const obj=rt91({});for(const [k,v] of pairs){if(['__proto__','__class__','__kwargtrans__','hasOwnProperty'].includes(k))throw new TypeError('Reserved JSON key');Object.defineProperty(obj,k,{value:v,enumerable:true,writable:true,configurable:true});}
   return opts.object_hook?opts.object_hook(obj):obj;
  }
  for(const [token,v] of [['true',true],['false',false],['null',null],['NaN',NaN],['Infinity',Infinity],['-Infinity',-Infinity]])if(text.startsWith(token,i)){i+=token.length;return token==='NaN'||token.includes('Infinity')?(opts.parse_constant?opts.parse_constant(token):v):v;}
  const m=/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(text.slice(i));if(!m)fail();i+=m[0].length;const fn=/[.eE]/.test(m[0])?opts.parse_float:opts.parse_int;return fn?fn(m[0]):Number(m[0]);
 }
 const result=value();ws();if(i!==text.length)fail();return result;
}
