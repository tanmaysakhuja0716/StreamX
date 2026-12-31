var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// __target__/httpx_api.js
var httpx_api_exports = {};
__export(httpx_api_exports, {
  delete: () => delete_request,
  delete_request: () => delete_request,
  head: () => head,
  options: () => options,
  patch: () => patch,
  post: () => post,
  put: () => put,
  py_get: () => py_get,
  query: () => query,
  request: () => request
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
    var __name__29 = "org.transcrypt.__runtime__";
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
      __module__: __name__29
    });
    var Exception = __class__("Exception", [BaseException], {
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29,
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
      __module__: __name__29
    });
    var UserWarning = __class__("UserWarning", [Warning], {
      __module__: __name__29
    });
    var DeprecationWarning = __class__("DeprecationWarning", [Warning], {
      __module__: __name__29
    });
    var RuntimeWarning = __class__("RuntimeWarning", [Warning], {
      __module__: __name__29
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
      __module__: __name__29,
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

// __target__/client_core.js
var client_core_exports = {};
__export(client_core_exports, {
  AsyncClient: () => AsyncClient,
  Client: () => Client,
  _is_https_redirect: () => _is_https_redirect,
  check_digest_scope: () => check_digest_scope,
  close_auth_flow: () => close_auth_flow,
  drop_header: () => drop_header,
  equal_origin: () => equal_origin,
  node_manual: () => node_manual
});

// __target__/exceptions_core.js
var exceptions_core_exports = {};
__export(exceptions_core_exports, {
  CloseError: () => CloseError,
  ConnectError: () => ConnectError,
  ConnectTimeout: () => ConnectTimeout,
  CookieConflict: () => CookieConflict,
  DecodingError: () => DecodingError,
  HTTPError: () => HTTPError,
  HTTPStatusError: () => HTTPStatusError,
  HTTPXDeprecationWarning: () => HTTPXDeprecationWarning,
  IOError: () => IOError,
  InvalidURL: () => InvalidURL,
  LocalProtocolError: () => LocalProtocolError,
  NetworkError: () => NetworkError,
  PoolTimeout: () => PoolTimeout,
  ProtocolError: () => ProtocolError,
  ProxyError: () => ProxyError,
  ReadError: () => ReadError,
  ReadTimeout: () => ReadTimeout,
  RemoteProtocolError: () => RemoteProtocolError,
  RequestError: () => RequestError,
  RequestNotRead: () => RequestNotRead,
  ResponseNotRead: () => ResponseNotRead,
  RuntimeError: () => RuntimeError,
  StreamClosed: () => StreamClosed,
  StreamConsumed: () => StreamConsumed,
  StreamError: () => StreamError,
  TimeoutException: () => TimeoutException,
  TooManyRedirects: () => TooManyRedirects,
  TransportError: () => TransportError,
  UnsupportedProtocol: () => UnsupportedProtocol,
  WriteError: () => WriteError,
  WriteTimeout: () => WriteTimeout
});
var __name__ = "exceptions_core";
var RuntimeError = rt20("RuntimeError", [rt4], {
  __module__: __name__
});
var IOError = rt20("IOError", [rt4], {
  __module__: __name__
});
var HTTPXDeprecationWarning = rt20("HTTPXDeprecationWarning", [rt11], {
  __module__: __name__
});
var HTTPError = rt20("HTTPError", [rt4], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, message) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "message":
                var message = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(rt19(rt73, null, HTTPError, "__init__"), null, self, message);
      self._request = null;
    });
  },
  get _get_request() {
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
      if (self._request === null) {
        var __except0__ = rt19(RuntimeError, null, "The .request property has not been set.");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      return self._request;
    });
  },
  get _set_request() {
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
      self._request = request3;
    });
  }
});
Object.defineProperty(HTTPError, "request", rt113.call(HTTPError, HTTPError._get_request, HTTPError._set_request));
var RequestError = rt20("RequestError", [HTTPError], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, message) {
      var request3 = null;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "message":
                var message = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(rt19(rt73, null, RequestError, "__init__"), null, self, message);
      self._request = request3;
    });
  }
});
var TransportError = rt20("TransportError", [RequestError], {
  __module__: __name__
});
var TimeoutException = rt20("TimeoutException", [TransportError], {
  __module__: __name__
});
var ConnectTimeout = rt20("ConnectTimeout", [TimeoutException], {
  __module__: __name__
});
var ReadTimeout = rt20("ReadTimeout", [TimeoutException], {
  __module__: __name__
});
var WriteTimeout = rt20("WriteTimeout", [TimeoutException], {
  __module__: __name__
});
var PoolTimeout = rt20("PoolTimeout", [TimeoutException], {
  __module__: __name__
});
var NetworkError = rt20("NetworkError", [TransportError], {
  __module__: __name__
});
var ReadError = rt20("ReadError", [NetworkError], {
  __module__: __name__
});
var WriteError = rt20("WriteError", [NetworkError], {
  __module__: __name__
});
var ConnectError = rt20("ConnectError", [NetworkError], {
  __module__: __name__
});
var CloseError = rt20("CloseError", [NetworkError], {
  __module__: __name__
});
var ProxyError = rt20("ProxyError", [TransportError], {
  __module__: __name__
});
var UnsupportedProtocol = rt20("UnsupportedProtocol", [TransportError], {
  __module__: __name__
});
var ProtocolError = rt20("ProtocolError", [TransportError], {
  __module__: __name__
});
var LocalProtocolError = rt20("LocalProtocolError", [ProtocolError], {
  __module__: __name__
});
var RemoteProtocolError = rt20("RemoteProtocolError", [ProtocolError], {
  __module__: __name__
});
var DecodingError = rt20("DecodingError", [RequestError], {
  __module__: __name__
});
var TooManyRedirects = rt20("TooManyRedirects", [RequestError], {
  __module__: __name__
});
var HTTPStatusError = rt20("HTTPStatusError", [HTTPError], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, message) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "message":
                var message = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(rt19(rt73, null, HTTPStatusError, "__init__"), null, self, message);
      self.request = request3;
      self.response = response;
    });
  }
});
var InvalidURL = rt20("InvalidURL", [rt4], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, message) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "message":
                var message = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(rt19(rt73, null, InvalidURL, "__init__"), null, self, message);
    });
  }
});
var CookieConflict = rt20("CookieConflict", [rt4], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, message) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "message":
                var message = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(rt19(rt73, null, CookieConflict, "__init__"), null, self, message);
    });
  }
});
var StreamError = rt20("StreamError", [RuntimeError], {
  __module__: __name__,
  get __init__() {
    return rt25(this, function(self, message) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "message":
                var message = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(rt19(rt73, null, StreamError, "__init__"), null, self, message);
    });
  }
});
var StreamConsumed = rt20("StreamConsumed", [StreamError], {
  __module__: __name__,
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
      var message = "Attempted to read or stream some content, but the content has already been streamed. For requests, this could be due to passing a generator as request content, and then receiving a redirect response or a secondary request as part of an authentication flow.For responses, this could be due to attempting to stream the response content more than once.";
      rt19(rt19(rt73, null, StreamConsumed, "__init__"), null, self, message);
    });
  }
});
var StreamClosed = rt20("StreamClosed", [StreamError], {
  __module__: __name__,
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
      var message = "Attempted to read or stream content, but the stream has been closed.";
      rt19(rt19(rt73, null, StreamClosed, "__init__"), null, self, message);
    });
  }
});
var ResponseNotRead = rt20("ResponseNotRead", [StreamError], {
  __module__: __name__,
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
      var message = "Attempted to access streaming response content, without having called `read()`.";
      rt19(rt19(rt73, null, ResponseNotRead, "__init__"), null, self, message);
    });
  }
});
var RequestNotRead = rt20("RequestNotRead", [StreamError], {
  __module__: __name__,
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
      var message = "Attempted to access streaming request content, without having called `read()`.";
      rt19(rt19(rt73, null, RequestNotRead, "__init__"), null, self, message);
    });
  }
});

// __target__/timeout_core.js
var __name__2 = "timeout_core";
var UnsetType = rt20("UnsetType", [rt108], {
  __module__: __name__2
});
var UNSET = rt19(UnsetType, null);
var UseClientDefault = rt20("UseClientDefault", [rt108], {
  __module__: __name__2
});
var USE_CLIENT_DEFAULT = rt19(UseClientDefault, null);
var supported_timeout_value = function(timeout_value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "timeout_value":
            var timeout_value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return typeof timeout_value === "number" || typeof timeout_value === "boolean";
  return false;
};
var Timeout = rt20("Timeout", [rt108], {
  __module__: __name__2,
  get __init__() {
    return rt25(this, function(self, timeout, connect, read, write, pool) {
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = UNSET;
      }
      ;
      if (typeof connect == "undefined" || connect != null && connect.hasOwnProperty("__kwargtrans__")) {
        ;
        var connect = UNSET;
      }
      ;
      if (typeof read == "undefined" || read != null && read.hasOwnProperty("__kwargtrans__")) {
        ;
        var read = UNSET;
      }
      ;
      if (typeof write == "undefined" || write != null && write.hasOwnProperty("__kwargtrans__")) {
        ;
        var write = UNSET;
      }
      ;
      if (typeof pool == "undefined" || pool != null && pool.hasOwnProperty("__kwargtrans__")) {
        ;
        var pool = UNSET;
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
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "connect":
                var connect = __allkwargs0__[__attrib0__];
                break;
              case "read":
                var read = __allkwargs0__[__attrib0__];
                break;
              case "write":
                var write = __allkwargs0__[__attrib0__];
                break;
              case "pool":
                var pool = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(rt101, null, timeout, Timeout)) {
        rt83(connect === UNSET);
        rt83(read === UNSET);
        rt83(write === UNSET);
        rt83(pool === UNSET);
        self.connect = timeout.connect;
        self.read = timeout.read;
        self.write = timeout.write;
        self.pool = timeout.pool;
      } else if (Array.isArray(timeout)) {
        if(timeout.length<2||timeout.length>4)throw new TypeError("Timeout tuple requires 2–4 values");
        self.connect = rt27(timeout, 0);
        self.read = rt27(timeout, 1);
        self.write = rt53(rt19(rt103, null, timeout), 3) ? null : rt27(timeout, 2);
        self.pool = rt53(rt19(rt103, null, timeout), 4) ? null : rt27(timeout, 3);
      } else if (!(rt19(rt101, null, connect, UnsetType) || rt19(rt101, null, read, UnsetType) || rt19(rt101, null, write, UnsetType) || rt19(rt101, null, pool, UnsetType))) {
        self.connect = connect;
        self.read = read;
        self.write = write;
        self.pool = pool;
      } else {
        if (rt19(rt101, null, timeout, UnsetType)) {
          var __except0__ = rt19(rt12, null, "httpx2.Timeout must either include a default, or set all four parameters explicitly.");
          __except0__.__cause__ = null;
          throw __except0__;
        }
        if (timeout !== null && !rt19(supported_timeout_value, null, timeout)) {
          var __except0__ = rt19(rt114, null, "Invalid timeout: expected a number, `None`, a tuple or `httpx2.Timeout`, got {}.".format(rt120(timeout)));
          __except0__.__cause__ = null;
          throw __except0__;
        }
        self.connect = rt19(rt101, null, connect, UnsetType) ? timeout : connect;
        self.read = rt19(rt101, null, read, UnsetType) ? timeout : read;
        self.write = rt19(rt101, null, write, UnsetType) ? timeout : write;
        self.pool = rt19(rt101, null, pool, UnsetType) ? timeout : pool;
      }
    });
  },
  get as_dict() {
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
      return rt91({ "connect": self.connect, "read": self.read, "write": self.write, "pool": self.pool });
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
      if (rt22(self.connect, self.read) && rt22(self.read, self.write) && rt22(self.write, self.pool)) {
        return rt17(rt17("Timeout(timeout=", rt19(rt127, null, self.connect)), ")");
      }
      return rt17(rt17(rt17(rt17(rt17(rt17(rt17(rt17("Timeout(connect=", rt19(rt127, null, self.connect)), ", read="), rt19(rt127, null, self.read)), ", write="), rt19(rt127, null, self.write)), ", pool="), rt19(rt127, null, self.pool)), ")");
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
      if (!rt19(rt101, null, other, Timeout)) {
        return false;
      }
      return rt22(self.connect, other.connect) && rt22(self.read, other.read) && rt22(self.write, other.write) && rt22(self.pool, other.pool);
    });
  }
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
var TransportError2 = class extends Error {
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
      throw new TransportError2(
        "INVALID_URL",
        "Only HTTP and HTTPS are supported"
      );
    }
    if (url.username || url.password) {
      throw new TransportError2(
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
        throw new TransportError2(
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
      throw new TransportError2(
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
    const sxBody=cfg && (cfg.live || cfg.limit!==Infinity || cfg.idle!==undefined)
      ? {response,controller,started,idle:cfg.idle===undefined?timeout:cfg.idle} : null;
    const content=sxBody ? new Uint8Array(0) : new Uint8Array(await response.arrayBuffer());
    return {
      sxBody,sxConfig:cfg,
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
    if (error instanceof TransportError2) {
      throw error;
    }
    if (timedOut) {
      throw new TransportError2(
        "TIMEOUT",
        "Request timed out",
        error
      );
    }
    if (controller.signal.aborted) {
      throw new TransportError2(
        "CANCELLED",
        "Request cancelled",
        error
      );
    }
    throw new TransportError2(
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
var __name__3 = "network_compat";
var NetworkError2 = rt20("NetworkError", [rt4], {
  __module__: __name__3
});
var NetworkInvalidURL = rt20("NetworkInvalidURL", [NetworkError2], {
  __module__: __name__3
});
var NetworkUnsupportedBody = rt20("NetworkUnsupportedBody", [NetworkError2], {
  __module__: __name__3
});
var NetworkTimeout = rt20("NetworkTimeout", [NetworkError2], {
  __module__: __name__3
});
var NetworkCancelled = rt20("NetworkCancelled", [NetworkError2], {
  __module__: __name__3
});
var NetworkResponse = rt20("NetworkResponse", [rt108], {
  __module__: __name__3,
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
  var timeout_ms = null;
  if (timeout !== null) {
    var timeout_ms = rt58(timeout, 1e3);
  }
  var redirect = follow_redirects ? "follow" : "manual";
  var options3 = rt91({ "requests_cookie_jar": true, "method": method, "url": url, "headers": headers || [], "body": body, "timeout_ms": timeout_ms, "redirect": redirect, "credentials": credentials });
  var raw = null;
  var error_code = null;
  var error_message = "";
  try {
    options3.sxConfig = arguments[2]?.sxConfig;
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
    var __except0__ = rt19(NetworkError2, null, error_message);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return rt19(NetworkResponse, null, raw);
};

// __target__/header_encoding.js
var __name__4 = "header_encoding";
var UnicodeEncodeError = rt20("UnicodeEncodeError", [rt12], {
  __module__: __name__4
});
var UnicodeDecodeError = rt20("UnicodeDecodeError", [rt12], {
  __module__: __name__4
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
var bytes_lower = function(octets) {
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
  return rt19(rt87, null, (function() {
    var __accu0__ = [];
    var __iterable0__ = octets;
    for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
      var value = rt27(__iterable0__, __index0__);
      (function() {
        var __accu1__ = __accu0__;
        return rt19(__accu1__.append, __accu1__, rt51(65, value) && rt51(value, 90) ? rt17(value, 32) : value);
      })();
    }
    return __accu0__;
  })());
};
var bytes_equal = function(left, right) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "left":
            var left = __allkwargs0__[__attrib0__];
            break;
          case "right":
            var right = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt59(rt19(rt103, null, left), rt19(rt103, null, right))) {
    return false;
  }
  for (var index = 0; index < rt19(rt103, null, left); index++) {
    if (rt59(rt27(left, index), rt27(right, index))) {
      return false;
    }
  }
  return true;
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
var __name__5 = "response_encoding";
var JSONDecodeError = rt20("JSONDecodeError", [rt12], {
  __module__: __name__5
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
var json_dumps = function(value) {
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
  var result = "";
  result = JSON.stringify(value);
  return result;
};
var TextDecoder2 = rt20("TextDecoder", [rt108], {
  __module__: __name__5,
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

// __target__/status_codes.js
var __name__6 = "status_codes";
var REASON_PHRASES = rt91({ 100: "Continue", 101: "Switching Protocols", 102: "Processing", 103: "Early Hints", 200: "OK", 201: "Created", 202: "Accepted", 203: "Non-Authoritative Information", 204: "No Content", 205: "Reset Content", 206: "Partial Content", 207: "Multi-Status", 208: "Already Reported", 226: "IM Used", 300: "Multiple Choices", 301: "Moved Permanently", 302: "Found", 303: "See Other", 304: "Not Modified", 305: "Use Proxy", 307: "Temporary Redirect", 308: "Permanent Redirect", 400: "Bad Request", 401: "Unauthorized", 402: "Payment Required", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 406: "Not Acceptable", 407: "Proxy Authentication Required", 408: "Request Timeout", 409: "Conflict", 410: "Gone", 411: "Length Required", 412: "Precondition Failed", 413: "Content Too Large", 414: "URI Too Long", 415: "Unsupported Media Type", 416: "Range Not Satisfiable", 417: "Expectation Failed", 418: "I'm a teapot", 421: "Misdirected Request", 422: "Unprocessable Content", 423: "Locked", 424: "Failed Dependency", 425: "Too Early", 426: "Upgrade Required", 428: "Precondition Required", 429: "Too Many Requests", 431: "Request Header Fields Too Large", 451: "Unavailable For Legal Reasons", 500: "Internal Server Error", 501: "Not Implemented", 502: "Bad Gateway", 503: "Service Unavailable", 504: "Gateway Timeout", 505: "HTTP Version Not Supported", 506: "Variant Also Negotiates", 507: "Insufficient Storage", 508: "Loop Detected", 510: "Not Extended", 511: "Network Authentication Required" });
var get_reason_phrase = function(value) {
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
    var __accu0__ = REASON_PHRASES;
    return rt19(__accu0__.py_get, __accu0__, value, "");
  })();
};
var is_informational = function(value) {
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
  return rt51(100, value) && rt51(value, 199);
};
var is_success = function(value) {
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
  return rt51(200, value) && rt51(value, 299);
};
var is_redirect = function(value) {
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
  return rt51(300, value) && rt51(value, 399);
};
var is_client_error = function(value) {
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
  return rt51(400, value) && rt51(value, 499);
};
var is_server_error = function(value) {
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
  return rt51(500, value) && rt51(value, 599);
};
var is_error = function(value) {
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
  return rt51(400, value) && rt51(value, 599);
};
var codes = rt20("codes", [rt108], {
  __module__: __name__6,
  CONTINUE: 100,
  SWITCHING_PROTOCOLS: 101,
  switching_protocols: 101,
  PROCESSING: 102,
  processing: 102,
  EARLY_HINTS: 103,
  early_hints: 103,
  OK: 200,
  ok: 200,
  CREATED: 201,
  created: 201,
  ACCEPTED: 202,
  accepted: 202,
  NON_AUTHORITATIVE_INFORMATION: 203,
  non_authoritative_information: 203,
  NO_CONTENT: 204,
  no_content: 204,
  RESET_CONTENT: 205,
  reset_content: 205,
  PARTIAL_CONTENT: 206,
  partial_content: 206,
  MULTI_STATUS: 207,
  multi_status: 207,
  ALREADY_REPORTED: 208,
  already_reported: 208,
  IM_USED: 226,
  im_used: 226,
  MULTIPLE_CHOICES: 300,
  multiple_choices: 300,
  MOVED_PERMANENTLY: 301,
  moved_permanently: 301,
  FOUND: 302,
  found: 302,
  SEE_OTHER: 303,
  see_other: 303,
  NOT_MODIFIED: 304,
  not_modified: 304,
  USE_PROXY: 305,
  use_proxy: 305,
  TEMPORARY_REDIRECT: 307,
  temporary_redirect: 307,
  PERMANENT_REDIRECT: 308,
  permanent_redirect: 308,
  BAD_REQUEST: 400,
  bad_request: 400,
  UNAUTHORIZED: 401,
  unauthorized: 401,
  PAYMENT_REQUIRED: 402,
  payment_required: 402,
  FORBIDDEN: 403,
  forbidden: 403,
  NOT_FOUND: 404,
  not_found: 404,
  METHOD_NOT_ALLOWED: 405,
  method_not_allowed: 405,
  NOT_ACCEPTABLE: 406,
  not_acceptable: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  proxy_authentication_required: 407,
  REQUEST_TIMEOUT: 408,
  request_timeout: 408,
  CONFLICT: 409,
  conflict: 409,
  GONE: 410,
  gone: 410,
  LENGTH_REQUIRED: 411,
  length_required: 411,
  PRECONDITION_FAILED: 412,
  precondition_failed: 412,
  CONTENT_TOO_LARGE: 413,
  content_too_large: 413,
  URI_TOO_LONG: 414,
  uri_too_long: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  unsupported_media_type: 415,
  RANGE_NOT_SATISFIABLE: 416,
  range_not_satisfiable: 416,
  EXPECTATION_FAILED: 417,
  expectation_failed: 417,
  IM_A_TEAPOT: 418,
  im_a_teapot: 418,
  MISDIRECTED_REQUEST: 421,
  misdirected_request: 421,
  UNPROCESSABLE_CONTENT: 422,
  unprocessable_content: 422,
  LOCKED: 423,
  locked: 423,
  FAILED_DEPENDENCY: 424,
  failed_dependency: 424,
  TOO_EARLY: 425,
  too_early: 425,
  UPGRADE_REQUIRED: 426,
  upgrade_required: 426,
  PRECONDITION_REQUIRED: 428,
  precondition_required: 428,
  TOO_MANY_REQUESTS: 429,
  too_many_requests: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  request_header_fields_too_large: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  unavailable_for_legal_reasons: 451,
  INTERNAL_SERVER_ERROR: 500,
  internal_server_error: 500,
  NOT_IMPLEMENTED: 501,
  not_implemented: 501,
  BAD_GATEWAY: 502,
  bad_gateway: 502,
  SERVICE_UNAVAILABLE: 503,
  service_unavailable: 503,
  GATEWAY_TIMEOUT: 504,
  gateway_timeout: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  http_version_not_supported: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  variant_also_negotiates: 506,
  INSUFFICIENT_STORAGE: 507,
  insufficient_storage: 507,
  LOOP_DETECTED: 508,
  loop_detected: 508,
  NOT_EXTENDED: 510,
  not_extended: 510,
  NETWORK_AUTHENTICATION_REQUIRED: 511,
  network_authentication_required: 511,
  REQUEST_ENTITY_TOO_LARGE: 413,
  request_entity_too_large: 413,
  REQUEST_URI_TOO_LONG: 414,
  request_uri_too_long: 414,
  REQUESTED_RANGE_NOT_SATISFIABLE: 416,
  requested_range_not_satisfiable: 416,
  UNPROCESSABLE_ENTITY: 422,
  unprocessable_entity: 422,
  get get_reason_phrase() {
    return function(value) {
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
      return rt19(get_reason_phrase, null, value);
    };
  },
  get is_informational() {
    return function(value) {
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
      return rt19(is_informational, null, value);
    };
  },
  get is_success() {
    return function(value) {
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
      return rt19(is_success, null, value);
    };
  },
  get is_redirect() {
    return function(value) {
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
      return rt19(is_redirect, null, value);
    };
  },
  get is_client_error() {
    return function(value) {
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
      return rt19(is_client_error, null, value);
    };
  },
  get is_server_error() {
    return function(value) {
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
      return rt19(is_server_error, null, value);
    };
  },
  get is_error() {
    return function(value) {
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
      return rt19(is_error, null, value);
    };
  }
});
rt19(rt125, null, codes, "continue", 100);

// __target__/headers_core.js
var __name__7 = "headers_core";
var SENSITIVE_HEADERS = rt129(["authorization", "proxy-authorization"]);
var _obfuscate_sensitive_headers = function(pairs) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pairs":
            var pairs = __allkwargs0__[__attrib0__];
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
    if (rt40((function() {
      var __accu0__ = key;
      return rt19(__accu0__.lower, __accu0__);
    })(), SENSITIVE_HEADERS)) {
      var value = "[secure]";
    }
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.append, __accu0__, rt129([key, value]));
    })();
  }
  return result;
};
var compare_header_pairs = function(left, right) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "left":
            var left = __allkwargs0__[__attrib0__];
            break;
          case "right":
            var right = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt59(rt19(rt103, null, left), rt19(rt103, null, right))) {
    return false;
  }
  var remaining = rt19(rt104, null, right);
  var __iterable0__ = left;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var __left0__ = rt27(__iterable0__, __index0__);
    var left_key = __left0__[0];
    var left_value = __left0__[1];
    var matched = rt60(1);
    for (var idx = 0; idx < rt19(rt103, null, remaining); idx++) {
      var pair = rt27(remaining, idx);
      if (rt19(bytes_equal, null, left_key, rt27(pair, 0)) && rt19(bytes_equal, null, left_value, rt27(pair, 1))) {
        var matched = idx;
        break;
      }
    }
    if (rt22(matched, rt60(1))) {
      return false;
    }
    (function() {
      var __accu0__ = remaining;
      return rt19(__accu0__.py_pop, __accu0__, matched);
    })();
  }
  return true;
};
var _normalize_header_key = function(key, encoding) {
  if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
    ;
    var encoding = null;
  }
  ;
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "key":
            var key = __allkwargs0__[__attrib0__];
            break;
          case "encoding":
            var encoding = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt19(is_bytes, null, key) ? key : rt19(encode_header, null, key, encoding || "ascii");
};
var _normalize_header_value = function(value, encoding) {
  if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
    ;
    var encoding = null;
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
          case "encoding":
            var encoding = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(is_bytes, null, value)) {
    return value;
  }
  if (!rt19(rt101, null, value, rt127)) {
    var __except0__ = rt19(rt114, null, "Header value must be str or bytes, not {}".format(rt120(value)));
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return rt19(encode_header, null, value, encoding || "ascii");
};
var Headers2 = rt20("Headers", [rt108], {
  get update(){return rt25(this,function(self,v){return self.py_update(convert(v))})},
  get get(){return this.py_get},
  get keys(){return this.py_keys},
  get items(){return this.py_items},
  get values(){return this.py_values},
  get copy(){return this.py_copy},
  get pop(){return this.py_pop},
  get clear(){return this.py_clear},
  get setdefault(){return this.py_setdefault},

  __module__: __name__7,
  get __init__() {
    return rt25(this, function(self, headers, encoding) {
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof encoding == "undefined" || encoding != null && encoding.hasOwnProperty("__kwargtrans__")) {
        ;
        var encoding = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "encoding":
                var encoding = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._list = [];
      if (rt19(rt101, null, headers, Headers2)) {
        self._list = rt19(rt104, null, headers._list);
      } else if (headers !== null) {
        var __iterable0__ = rt19(rt101, null, headers, rt129([rt91, Headers2])) ? (function() {
          var __accu0__ = headers;
          return rt19(__accu0__.py_items, __accu0__);
        })() : headers;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var k = __left0__[0];
          var v = __left0__[1];
          var bytes_key = rt19(_normalize_header_key, null, k, encoding);
          try {
            var bytes_value = rt19(_normalize_header_value, null, v, encoding);
          } catch (__except0__) {
            if (rt101(__except0__, UnicodeEncodeError)) {
              var exc = __except0__;
              exc.reason = rt19(rt32, null, exc.reason, " (header {})".format(k));
              __except0__.__cause__ = null;
              throw __except0__;
            } else {
              throw __except0__;
            }
          }
          (function() {
            var __accu0__ = self._list;
            return rt19(__accu0__.append, __accu0__, rt129([bytes_key, rt19(bytes_lower, null, bytes_key), bytes_value]));
          })();
        }
      }
      self._encoding = encoding;
    });
  },
  get _get_encoding() {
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
      if (self._encoding === null) {
        var __break0__ = false;
        var __iterable0__ = ["ascii", "utf-8"];
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var encoding = rt27(__iterable0__, __index0__);
          var __break1__ = false;
          var __iterable1__ = self.raw;
          for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
            var __left0__ = rt27(__iterable1__, __index1__);
            var key = __left0__[0];
            var value = __left0__[1];
            try {
              rt19(decode_header, null, key, encoding);
              rt19(decode_header, null, value, encoding);
            } catch (__except0__) {
              if (rt101(__except0__, UnicodeDecodeError)) {
                __break1__ = true;
                break;
              } else {
                throw __except0__;
              }
            }
          }
          if (!__break1__) {
            self._encoding = encoding;
            __break0__ = true;
            break;
          }
        }
        if (!__break0__) {
          self._encoding = "iso-8859-1";
        }
      }
      return self._encoding;
    });
  },
  get _set_encoding() {
    return rt25(this, function(self, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._encoding = value;
    });
  },
  get _get_raw() {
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
        var __iterable0__ = self._list;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var raw_key = __left0__[0];
          var _2 = __left0__[1];
          var value = __left0__[2];
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([raw_key, value]));
          })();
        }
        return __accu0__;
      })();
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
        var __accu0__ = (function() {
          var __accu1__ = [];
          var __iterable0__ = self._list;
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var __left0__ = rt27(__iterable0__, __index0__);
            var _2 = __left0__[0];
            var key = __left0__[1];
            var _value = __left0__[2];
            (function() {
              var __accu2__ = __accu1__;
              return rt19(__accu2__.append, __accu2__, [rt19(decode_header, null, key, self.encoding), null]);
            })();
          }
          return rt91(__accu1__);
        })();
        return rt19(__accu0__.py_keys, __accu0__);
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
      var values_dict = rt91({});
      var __iterable0__ = self._list;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var _2 = __left0__[0];
        var key = __left0__[1];
        var value = __left0__[2];
        var str_key = rt19(decode_header, null, key, self.encoding);
        var str_value = rt19(decode_header, null, value, self.encoding);
        if (rt40(str_key, values_dict)) {
          rt67(values_dict, str_key, rt19(rt32, null, rt27(values_dict, str_key), ", {}".format(str_value)));
        } else {
          rt67(values_dict, str_key, str_value);
        }
      }
      return (function() {
        var __accu0__ = values_dict;
        return rt19(__accu0__.py_values, __accu0__);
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
      var values_dict = rt91({});
      var __iterable0__ = self._list;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var _2 = __left0__[0];
        var key = __left0__[1];
        var value = __left0__[2];
        var str_key = rt19(decode_header, null, key, self.encoding);
        var str_value = rt19(decode_header, null, value, self.encoding);
        if (rt40(str_key, values_dict)) {
          rt67(values_dict, str_key, rt19(rt32, null, rt27(values_dict, str_key), ", {}".format(str_value)));
        } else {
          rt67(values_dict, str_key, str_value);
        }
      }
      return (function() {
        var __accu0__ = values_dict;
        return rt19(__accu0__.py_items, __accu0__);
      })();
    });
  },
  get multi_items() {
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
        var __iterable0__ = self._list;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var _2 = __left0__[0];
          var key = __left0__[1];
          var value = __left0__[2];
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([rt19(decode_header, null, key, self.encoding), rt19(decode_header, null, value, self.encoding)]));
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
        return rt27(self, key);
      } catch (__except0__) {
        if (rt101(__except0__, rt7)) {
          return py_default;
        } else {
          throw __except0__;
        }
      }
    });
  },
  get get_list() {
    return rt25(this, function(self, key, split_commas) {
      if (typeof split_commas == "undefined" || split_commas != null && split_commas.hasOwnProperty("__kwargtrans__")) {
        ;
        var split_commas = false;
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
              case "split_commas":
                var split_commas = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var get_header_key = rt19(encode_header, null, (function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })(), self.encoding);
      var py_values = (function() {
        var __accu0__ = [];
        var __iterable0__2 = self._list;
        for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
          var __left0__ = rt27(__iterable0__2, __index0__2);
          var _2 = __left0__[0];
          var item_key = __left0__[1];
          var item_value = __left0__[2];
          if (rt19(bytes_equal, null, rt19(bytes_lower, null, item_key), get_header_key)) {
            (function() {
              var __accu1__ = __accu0__;
              return rt19(__accu1__.append, __accu1__, rt19(decode_header, null, item_value, self.encoding));
            })();
          }
        }
        return __accu0__;
      })();
      if (!split_commas) {
        return py_values;
      }
      var split_values = [];
      var __iterable0__ = py_values;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var value = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = split_values;
          return rt19(__accu0__.extend, __accu0__, (function() {
            var __accu1__ = [];
            var __iterable1__ = (function() {
              var __accu2__ = value;
              return rt19(__accu2__.py_split, __accu2__, ",");
            })();
            for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
              var item = rt27(__iterable1__, __index1__);
              (function() {
                var __accu2__ = __accu1__;
                return rt19(__accu2__.append, __accu2__, (function() {
                  var __accu3__ = item;
                  return rt19(__accu3__.strip, __accu3__);
                })());
              })();
            }
            return __accu1__;
          })());
        })();
      }
      return split_values;
    });
  },
  get py_update() {
    return rt25(this, function(self, headers) {
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var headers = rt19(Headers2, null, headers);
      var __iterable0__ = (function() {
        var __accu0__ = headers;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        if (rt40(key, self)) {
          (function() {
            var __accu0__ = self;
            return rt19(__accu0__.py_pop, __accu0__, key);
          })();
        }
      }
      (function() {
        var __accu0__ = self._list;
        return rt19(__accu0__.extend, __accu0__, headers._list);
      })();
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
      return rt19(Headers2, null, self, rt50({ encoding: self.encoding }));
    });
  },
  get __or__() {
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
      if (!rt19(rt101, null, other, rt129([rt91, Headers2]))) {
        return NotImplemented;
      }
      var merged = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_copy, __accu0__);
      })();
      (function() {
        var __accu0__ = merged;
        return rt19(__accu0__.py_update, __accu0__, other);
      })();
      return merged;
    });
  },
  get __ror__() {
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
      if (!rt19(rt101, null, other, rt129([rt91, Headers2]))) {
        return NotImplemented;
      }
      var merged = rt19(Headers2, null, other);
      (function() {
        var __accu0__ = merged;
        return rt19(__accu0__.py_update, __accu0__, self);
      })();
      return merged;
    });
  },
  get __ior__() {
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
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_update, __accu0__, other);
      })();
      return self;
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
      var normalized_key = rt19(encode_header, null, (function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })(), self.encoding);
      var py_items = (function() {
        var __accu0__ = [];
        var __iterable0__ = self._list;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var _2 = __left0__[0];
          var header_key = __left0__[1];
          var header_value = __left0__[2];
          if (rt19(bytes_equal, null, header_key, normalized_key)) {
            (function() {
              var __accu1__ = __accu0__;
              return rt19(__accu1__.append, __accu1__, rt19(decode_header, null, header_value, self.encoding));
            })();
          }
        }
        return __accu0__;
      })();
      if (rt30(rt19(rt103, null, py_items), 0)) {
        return (function() {
          var __accu0__ = ", ";
          return rt19(__accu0__.join, __accu0__, py_items);
        })();
      }
      var __except0__ = rt19(rt7, null, key);
      __except0__.__cause__ = null;
      throw __except0__;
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
      var set_key = rt19(encode_header, null, key, self._encoding || "utf-8");
      var set_value = rt19(encode_header, null, value, self._encoding || "utf-8");
      var lookup_key = rt19(bytes_lower, null, set_key);
      var found_indexes = [];
      for (var idx = 0; idx < rt19(rt103, null, self._list); idx++) {
        var item_key = rt27(rt27(self._list, idx), 1);
        if (rt19(bytes_equal, null, item_key, lookup_key)) {
          (function() {
            var __accu0__ = found_indexes;
            return rt19(__accu0__.append, __accu0__, idx);
          })();
        }
      }
      var __iterable0__ = rt19(rt119, null, rt28(found_indexes, 1, null, 1));
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var idx = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self._list;
          return rt19(__accu0__.py_pop, __accu0__, idx);
        })();
      }
      if (rt30(rt19(rt103, null, found_indexes), 0)) {
        var idx = rt27(found_indexes, 0);
        rt67(self._list, idx, rt129([set_key, lookup_key, set_value]));
      } else {
        (function() {
          var __accu0__ = self._list;
          return rt19(__accu0__.append, __accu0__, rt129([set_key, lookup_key, set_value]));
        })();
      }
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
      var del_key = rt19(encode_header, null, (function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })(), self.encoding);
      var pop_indexes = [];
      for (var idx = 0; idx < rt19(rt103, null, self._list); idx++) {
        var item_key = rt27(rt27(self._list, idx), 1);
        if (rt19(bytes_equal, null, rt19(bytes_lower, null, item_key), del_key)) {
          (function() {
            var __accu0__ = pop_indexes;
            return rt19(__accu0__.append, __accu0__, idx);
          })();
        }
      }
      if (rt22(rt19(rt103, null, pop_indexes), 0)) {
        var __except0__ = rt19(rt7, null, key);
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var __iterable0__ = rt19(rt119, null, pop_indexes);
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var idx = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self._list;
          return rt19(__accu0__.py_pop, __accu0__, idx);
        })();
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
      var header_key = rt19(encode_header, null, (function() {
        var __accu0__ = key;
        return rt19(__accu0__.lower, __accu0__);
      })(), self.encoding);
      var __iterable0__ = self._list;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var _2 = __left0__[0];
        var stored_key = __left0__[1];
        var _2 = __left0__[2];
        if (rt19(bytes_equal, null, header_key, stored_key)) {
          return true;
        }
      }
      return false;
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
      return rt19(rt116, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_keys, __accu0__);
      })());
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
      return rt19(rt103, null, self._list);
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
      try {
        var other_headers = rt19(Headers2, null, other);
      } catch (__except0__) {
        if (rt101(__except0__, rt12)) {
          return false;
        } else {
          throw __except0__;
        }
      }
      var self_list = (function() {
        var __accu0__ = [];
        var __iterable0__ = self._list;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var _2 = __left0__[0];
          var key = __left0__[1];
          var value = __left0__[2];
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([key, value]));
          })();
        }
        return __accu0__;
      })();
      var other_list = (function() {
        var __accu0__ = [];
        var __iterable0__ = other_headers._list;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var _2 = __left0__[0];
          var key = __left0__[1];
          var value = __left0__[2];
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt129([key, value]));
          })();
        }
        return __accu0__;
      })();
      return rt19(compare_header_pairs, null, self_list, other_list);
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
      var class_name = self.__class__.__name__;
      var encoding_str = "";
      if (rt59(self.encoding, "ascii")) {
        var encoding_str = ", encoding={}".format(self.encoding);
      }
      var as_list = rt19(rt104, null, rt19(_obfuscate_sensitive_headers, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.multi_items, __accu0__);
      })()));
      var as_dict = rt19(rt91, null, as_list);
      var no_duplicate_keys = rt22(rt19(rt103, null, as_dict), rt19(rt103, null, as_list));
      if (no_duplicate_keys) {
        return "{}({}{})".format(class_name, as_dict, encoding_str);
      }
      return "{}({}{})".format(class_name, as_list, encoding_str);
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
        var value = rt27(self, key);
      } catch (__except0__) {
        if (rt101(__except0__, rt7)) {
          if (rt30(rt19(rt103, null, args), 0)) {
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
      self._list = [];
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
      if (!rt40(key, self)) {
        rt67(self, key, py_default);
      }
      return rt27(self, key);
    });
  }
});
Object.defineProperty(Headers2, "raw", rt113.call(Headers2, Headers2._get_raw));
Object.defineProperty(Headers2, "encoding", rt113.call(Headers2, Headers2._get_encoding, Headers2._set_encoding));

// __target__/response_core.js
var __name__8 = "response_core";
var _parse_content_type_charset = function(content_type) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "content_type":
            var content_type = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var __iterable0__ = rt28((function() {
    var __accu0__ = content_type;
    return rt19(__accu0__.py_split, __accu0__, ";");
  })(), 1, null, 1);
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var part = rt27(__iterable0__, __index0__);
    var pair = (function() {
      var __accu0__ = (function() {
        var __accu1__ = part;
        return rt19(__accu1__.strip, __accu1__);
      })();
      return rt19(__accu0__.py_split, __accu0__, "=", 1);
    })();
    if (rt22(rt19(rt103, null, pair), 2)) {
      if (rt22((function() {
        var __accu0__ = (function() {
          var __accu1__ = rt27(pair, 0);
          return rt19(__accu1__.strip, __accu1__);
        })();
        return rt19(__accu0__.lower, __accu0__);
      })(), "charset")) {
        return (function() {
          var __accu0__ = (function() {
            var __accu1__ = (function() {
              var __accu2__ = rt27(pair, 1);
              return rt19(__accu2__.strip, __accu2__);
            })();
            return rt19(__accu1__.strip, __accu1__, '"');
          })();
          return rt19(__accu0__.strip, __accu0__, "'");
        })();
      }
    }
  }
  return null;
};
var _is_supported_charset = function(encoding) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "encoding":
            var encoding = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt40((function() {
    var __accu0__ = encoding;
    return rt19(__accu0__.lower, __accu0__);
  })(), rt129(["ascii", "us-ascii", "utf-8", "utf8", "latin-1", "latin1", "iso-8859-1", "utf-16", "utf-16le", "utf-16be", "windows-1252"]));
};
var Response = rt20("Response", [rt108], {
  __module__: __name__8,
  get __init__() {
    return rt25(this, function(self, status_code) {
      var headers = null;
      var content = null;
      var text = null;
      var html = null;
      var json = null;
      var stream = null;
      var request3 = null;
      var extensions = null;
      var history = null;
      var default_encoding = "utf-8";
      var transport_decoded = false;
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "status_code":
                var status_code = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "content":
                var content = __allkwargs0__[__attrib0__];
                break;
              case "text":
                var text = __allkwargs0__[__attrib0__];
                break;
              case "html":
                var html = __allkwargs0__[__attrib0__];
                break;
              case "json":
                var json = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
              case "history":
                var history = __allkwargs0__[__attrib0__];
                break;
              case "default_encoding":
                var default_encoding = __allkwargs0__[__attrib0__];
                break;
              case "transport_decoded":
                var transport_decoded = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.status_code = status_code;
      self.headers = rt19(Headers2, null, headers);
      self._request = request3;
      self.next_request = null;
      self.extensions = extensions === null ? rt91({}) : rt19(rt91, null, extensions);
      self.history = history === null ? [] : rt19(rt104, null, history);
      self.is_closed = false;
      self.is_stream_consumed = false;
      self.default_encoding = default_encoding;
      self._num_bytes_downloaded = 0;
      if (stream !== null) {
        var __except0__ = rt19(rt12, null, "Streaming is not implemented yet");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (content === null) {
        self._content = rt19(rt87, null, []);
      } else if (rt19(is_bytes, null, content)) {
        self._content = content;
      } else {
        self._content = rt19(encode_header, null, content, "utf-8");
      }
      self.is_closed = true;
      self.is_stream_consumed = true;
      if (text !== null) {
        self._content = rt19(encode_header, null, text, "utf-8");
        if (!rt40("content-type", self.headers)) {
          rt67(self.headers, "Content-Type", "text/plain; charset=utf-8");
        }
      } else if (html !== null) {
        self._content = rt19(encode_header, null, html, "utf-8");
        if (!rt40("content-type", self.headers)) {
          rt67(self.headers, "Content-Type", "text/html; charset=utf-8");
        }
      } else if (json !== null) {
        self._content = rt19(encode_header, null, rt19(json_dumps, null, json), "utf-8");
        if (!rt40("content-type", self.headers)) {
          rt67(self.headers, "Content-Type", "application/json");
        }
      }
      if (!request3?.[sxKey] && !rt40("content-length", self.headers)) {
        rt67(self.headers, "Content-Length", rt19(rt127, null, rt19(rt103, null, self._content)));
      }
      if (!transport_decoded && rt19(is_bytes, null, content) && rt40("content-encoding", self.headers)) {
        self._content = rt19(_decode_br24, null, self._content, (function() {
          var __accu0__ = self.headers;
          return rt19(__accu0__.py_get, __accu0__, "content-encoding", "");
        })());
      }
    });
  },
  get _get_reason_phrase() {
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
      if (!rt40("reason_phrase", (function() {
        var __accu0__ = self.extensions;
        return rt19(__accu0__.py_keys, __accu0__);
      })())) {
        return (function() {
          var __accu0__ = codes;
          return rt19(__accu0__.get_reason_phrase, __accu0__, self.status_code);
        })();
      }
      var reason_phrase = rt27(self.extensions, "reason_phrase");
      return (function() {
        var __accu0__ = "";
        return rt19(__accu0__.join, __accu0__, (function() {
          var __accu1__ = [];
          var __iterable0__ = reason_phrase;
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var value = rt27(__iterable0__, __index0__);
            if (rt53(value, 128)) {
              (function() {
                var __accu2__ = __accu1__;
                return rt19(__accu2__.append, __accu2__, rt19(rt89, null, value));
              })();
            }
          }
          return __accu1__;
        })());
      })();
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
      if (!rt19(rt97, null, self, "_content")) {
        var __except0__ = rt19(ResponseNotRead, null);
        __except0__.__cause__ = null;
        throw __except0__;
      }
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
      if (!rt19(rt97, null, self, "_text")) {
        var content = self.content;
        if (rt22(rt19(rt103, null, content), 0)) {
          self._text = "";
        } else {
          var decoder = rt19(TextDecoder2, null, rt50({ encoding: self.encoding || "utf-8" }));
          self._text = (function() {
            var __accu0__ = "";
            return rt19(__accu0__.join, __accu0__, [(function() {
              var __accu1__ = decoder;
              return rt19(__accu1__.decode, __accu1__, self.content);
            })(), (function() {
              var __accu1__ = decoder;
              return rt19(__accu1__.flush, __accu1__);
            })()]);
          })();
        }
      }
      return self._text;
    });
  },
  get _get_encoding() {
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
      if (!rt19(rt97, null, self, "_encoding")) {
        var encoding = self.charset_encoding;
        if (encoding !== null && !rt19(_is_supported_charset, null, encoding)) {
          var encoding = null;
        }
        if (encoding === null) {
          if (rt19(rt101, null, self.default_encoding, rt127)) {
            var encoding = self.default_encoding;
          } else if (rt19(rt97, null, self, "_content")) {
            var encoding = (function() {
              var __accu0__ = self;
              return rt19(__accu0__.default_encoding, __accu0__, self._content);
            })();
          }
        }
        self._encoding = encoding || "utf-8";
      }
      return self._encoding;
    });
  },
  get _set_encoding() {
    return rt25(this, function(self, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (rt19(rt97, null, self, "_text")) {
        var __except0__ = rt19(rt12, null, "Setting encoding after `text` has been accessed is not allowed.");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      self._encoding = value;
    });
  },
  get _get_charset_encoding() {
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
      var content_type = (function() {
        var __accu0__ = self.headers;
        return rt19(__accu0__.py_get, __accu0__, "Content-Type");
      })();
      if (content_type === null) {
        return null;
      }
      return rt19(_parse_content_type_charset, null, content_type);
    });
  },
  get _get_is_informational() {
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
        var __accu0__ = codes;
        return rt19(__accu0__.is_informational, __accu0__, self.status_code);
      })();
    });
  },
  get _get_is_success() {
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
        var __accu0__ = codes;
        return rt19(__accu0__.is_success, __accu0__, self.status_code);
      })();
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
      return (function() {
        var __accu0__ = codes;
        return rt19(__accu0__.is_redirect, __accu0__, self.status_code);
      })();
    });
  },
  get _get_is_client_error() {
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
        var __accu0__ = codes;
        return rt19(__accu0__.is_client_error, __accu0__, self.status_code);
      })();
    });
  },
  get _get_is_server_error() {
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
        var __accu0__ = codes;
        return rt19(__accu0__.is_server_error, __accu0__, self.status_code);
      })();
    });
  },
  get _get_is_error() {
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
        var __accu0__ = codes;
        return rt19(__accu0__.is_error, __accu0__, self.status_code);
      })();
    });
  },
  get _get_has_redirect_location() {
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
      return rt40(self.status_code, rt129([codes.MOVED_PERMANENTLY, codes.FOUND, codes.SEE_OTHER, codes.TEMPORARY_REDIRECT, codes.PERMANENT_REDIRECT])) && rt40("Location", self.headers);
    });
  },
  get json() {
    return rt25(this, function(self,options) {
      const raw=self.content;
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
      return "<Response [{} {}]>".format(self.status_code, self.reason_phrase);
    });
  },
  get _get_request() {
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
      if (self._request === null) {
        var __except0__ = rt19(RuntimeError, null, "The request instance has not been set on this response.");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      return self._request;
    });
  },
  get _set_request() {
    return rt25(this, function(self, value) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._request = value;
    });
  },
  get _get_http_version() {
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
      if (!rt40("http_version", (function() {
        var __accu0__ = self.extensions;
        return rt19(__accu0__.py_keys, __accu0__);
      })())) {
        return "HTTP/1.1";
      }
      return rt19(decode_header, null, rt27(self.extensions, "http_version"), "ascii");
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
      return self.request.url;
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
      var request3 = self._request;
      if (request3 === null) {
        var __except0__ = rt19(RuntimeError, null, "Cannot call `raise_for_status` as the request instance has not been set on this response.");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (self.is_success) {
        return self;
      }
      if (self.has_redirect_location) {
        var message = "{error_type} '{0.status_code} {0.reason_phrase}' for url '{0.url}'\nRedirect location: '{0.headers[location]}'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/{0.status_code}";
      } else {
        var message = "{error_type} '{0.status_code} {0.reason_phrase}' for url '{0.url}'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/{0.status_code}";
      }
      var status_class = rt23(self.status_code, 100);
      var error_types = rt91({ 1: "Informational response", 3: "Redirect response", 4: "Client error", 5: "Server error" });
      var error_type = (function() {
        var __accu0__ = error_types;
        return rt19(__accu0__.py_get, __accu0__, status_class, "Invalid status code");
      })();
      var message = rt17(rt17(rt17(rt17(rt17(rt17(rt17(error_type, " '"), rt19(rt127, null, self.status_code)), " "), self.reason_phrase), "' for url '"), rt19(rt127, null, self.url)), "'");
      if (self.has_redirect_location) {
        var message = rt19(rt32, null, message, rt17(rt17("\nRedirect location: '", rt27(self.headers, "location")), "'"));
      }
      var message = rt19(rt32, null, message, rt17(rt17("\nFor more information check: ", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/"), rt19(rt127, null, self.status_code)));
      var __except0__ = rt19(HTTPStatusError, null, message, rt50({ request: request3, response: self }));
      __except0__.__cause__ = null;
      throw __except0__;
    });
  },
  get _get_num_bytes_downloaded() {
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
      return self._num_bytes_downloaded;
    });
  },
  get _get_links() {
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
      var result = rt91({});
      var link_values = (function() {
        var __accu0__ = self.headers;
        return rt19(__accu0__.get_list, __accu0__, "link");
      })();
      const split = (input, delimiter) => {
        let quote3 = "", angle = false, start = 0;
        const parts = [];
        for (let i = 0; i < input.length; i++) {
          const c = input[i];
          if (quote3) {
            if (c.charCodeAt(0) === 92) i++;
            else if (c === quote3) quote3 = "";
          } else if (angle) {
            if (c === ">") angle = false;
          } else if (c === "<") angle = true;
          else if ((c.charCodeAt(0) === 34 || c.charCodeAt(0) === 39) && input.slice(start, i).trimEnd().endsWith("=")) quote3 = c;
          else if (c === delimiter) {
            parts.push(input.slice(start, i));
            start = i + 1;
          }
        }
        parts.push(input.slice(start));
        return parts;
      };
      const put3 = (obj, k, v) => Object.defineProperty(obj, k, { value: v, enumerable: true, writable: true, configurable: true });
      for (const line of link_values) {
        for (const chunk of split(line, ",")) {
          const items = split(chunk, ";");
          const u = items.shift().trim();
          if (!u.startsWith("<") || !u.endsWith(">")) continue;
          const entry = rt91({});
          put3(entry, "url", u.slice(1, -1));
          for (const item of items) {
            const i = item.indexOf("=");
            if (i < 1) continue;
            const key = item.slice(0, i).trim();
            let val = item.slice(i + 1).trim();
            if (val.length >= 2 && [34, 39].includes(val.charCodeAt(0)) && val[0] === val[val.length - 1]) val = val.slice(1, -1);
            if (key) put3(entry, key, val);
          }
          put3(result, entry.rel || entry.url, entry);
        }
      }
      return result;
    });
  }
});
Object.defineProperty(Response, "links", rt113.call(Response, Response._get_links));
Object.defineProperty(Response, "num_bytes_downloaded", rt113.call(Response, Response._get_num_bytes_downloaded));
Object.defineProperty(Response, "url", rt113.call(Response, Response._get_url));
Object.defineProperty(Response, "http_version", rt113.call(Response, Response._get_http_version));
Object.defineProperty(Response, "request", rt113.call(Response, Response._get_request, Response._set_request));
Object.defineProperty(Response, "has_redirect_location", rt113.call(Response, Response._get_has_redirect_location));
Object.defineProperty(Response, "is_error", rt113.call(Response, Response._get_is_error));
Object.defineProperty(Response, "is_server_error", rt113.call(Response, Response._get_is_server_error));
Object.defineProperty(Response, "is_client_error", rt113.call(Response, Response._get_is_client_error));
Object.defineProperty(Response, "is_redirect", rt113.call(Response, Response._get_is_redirect));
Object.defineProperty(Response, "is_success", rt113.call(Response, Response._get_is_success));
Object.defineProperty(Response, "is_informational", rt113.call(Response, Response._get_is_informational));
Object.defineProperty(Response, "charset_encoding", rt113.call(Response, Response._get_charset_encoding));
Object.defineProperty(Response, "encoding", rt113.call(Response, Response._get_encoding, Response._set_encoding));
Object.defineProperty(Response, "text", rt113.call(Response, Response._get_text));
Object.defineProperty(Response, "content", rt113.call(Response, Response._get_content));
Object.defineProperty(Response, "reason_phrase", rt113.call(Response, Response._get_reason_phrase));
var _decode_br24 = function(payload, encodings) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "payload":
            var payload = __allkwargs0__[__attrib0__];
            break;
          case "encodings":
            var encodings = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  const names = encodings.toLowerCase().split(",").map((s) => s.trim()).filter((x) => x && x !== "identity");
  if (names.length !== 1 || names[0] !== "br" || !payload.length) return payload;
  const proc = globalThis.process;
  if (typeof window !== "undefined" || !proc || proc.release?.name !== "node" || typeof proc.getBuiltinModule !== "function") return payload;
  const codec = proc.getBuiltinModule("zlib");
  return new Uint8Array(codec.brotliDecompressSync(payload, { maxOutputLength: 67108864 }));
  return payload;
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
var removeprefix = function(text, prefix) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "text":
            var text = __allkwargs0__[__attrib0__];
            break;
          case "prefix":
            var prefix = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if ((function() {
    var __accu0__ = text;
    return rt19(__accu0__.startswith, __accu0__, prefix);
  })()) {
    return rt28(text, rt19(rt103, null, prefix), null, 1);
  }
  return text;
};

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

// __target__/body_compat.js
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
    let quote3 = function(text) {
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
        return quote3(item);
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
            quote3(key) + colon + serialize(item[key])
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

// __target__/cookie_compat.js
var __name__9 = "cookie_compat";
var Cookie = rt20("Cookie", [rt108], {
  __module__: __name__9,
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
  __module__: __name__9,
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
var __name__10 = "cookies_core";
var CookieConflict2 = rt20("CookieConflict", [rt4], {
  __module__: __name__10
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
var Cookies2 = rt20("Cookies", [rt108], {
  get update(){return rt25(this,function(self,v){return self.py_update(convert(v))})},
  get extract_cookies(){return rt25(this,sxReadCookies)},
  get set_cookie_header(){return rt25(this,sxWriteCookies)},
  get get(){return this.py_get},
  get keys(){return this.py_keys},
  get clear(){return this.py_clear},

  __module__: __name__10,
  get set() {
    return rt25(this, function(self, py_name, value, domain, path) {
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
            }
          }
        }
      } else {
      }
      var cookie = rt19(Cookie, null, py_name, value, rt50({ domain, path, secure: false, expires: null, domain_specified: rt19(rt85, null, domain) }));
      (function() {
        var __accu0__ = self.jar;
        return rt19(__accu0__.set_cookie, __accu0__, cookie);
      })();
    });
  },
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
      var value = null;
      var __iterable0__ = self.jar._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        if (rt22(cookie.py_name, py_name)) {
          if (domain === null || rt22(cookie.domain, domain)) {
            if (path === null || rt22(cookie.path, path)) {
              if (value !== null) {
                var message = "Multiple cookies exist with name={}".format(py_name);
                var __except0__ = rt19(CookieConflict, null, message);
                __except0__.__cause__ = null;
                throw __except0__;
              }
              var value = cookie.value;
            }
          }
        }
      }
      if (value === null) {
        return py_default;
      }
      return value;
    });
  },
  get delete() {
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
      if (domain !== null && path !== null) {
        return (function() {
          var __accu0__ = self.jar;
          return rt19(__accu0__.py_clear, __accu0__, domain, path, py_name);
        })();
      }
      var remove = (function() {
        var __accu0__ = [];
        var __iterable0__2 = self.jar._entries;
        for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
          var cookie2 = rt27(__iterable0__2, __index0__2);
          if (rt22(cookie2.py_name, py_name) && (domain === null || rt22(cookie2.domain, domain)) && (path === null || rt22(cookie2.path, path))) {
            (function() {
              var __accu1__ = __accu0__;
              return rt19(__accu1__.append, __accu1__, cookie2);
            })();
          }
        }
        return __accu0__;
      })();
      var __iterable0__ = remove;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self.jar;
          return rt19(__accu0__.py_clear, __accu0__, cookie.domain, cookie.path, cookie.py_name);
        })();
      }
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
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__.set, __accu0__, py_name, value);
      })();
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
      var value = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_get, __accu0__, py_name);
      })();
      if (value === null) {
        var __except0__ = rt19(rt7, null, py_name);
        __except0__.__cause__ = null;
        throw __except0__;
      }
      return value;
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
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__.delete, __accu0__, py_name);
      })();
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
      return rt19(rt103, null, self.jar);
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
      var cookies_repr = (function() {
        var __accu0__ = ", ";
        return rt19(__accu0__.join, __accu0__, (function() {
          var __accu1__ = [];
          var __iterable0__ = self.jar._entries;
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var cookie = rt27(__iterable0__, __index0__);
            (function() {
              var __accu2__ = __accu1__;
              return rt19(__accu2__.append, __accu2__, "<Cookie {}={} for {} />".format(cookie.py_name, cookie.value, cookie.domain));
            })();
          }
          return __accu1__;
        })());
      })();
      return "<Cookies[{}]>".format(cookies_repr);
    });
  },
  get __init__() {
    return rt25(this, function(self, cookies) {
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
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
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.jar = rt19(CookieJar, null);
      if (cookies === null) {
        return;
      }
      if (rt19(rt101, null, cookies, Cookies2)) {
        var __iterable0__ = cookies.jar._entries;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var cookie = rt27(__iterable0__, __index0__);
          (function() {
            var __accu0__ = self.jar;
            return rt19(__accu0__.set_cookie, __accu0__, rt19(clone_cookie, null, cookie));
          })();
        }
      } else if (rt19(rt101, null, cookies, CookieJar)) {
        self.jar = cookies;
      } else if (rt19(rt101, null, cookies, rt91)) {
        var __iterable0__ = (function() {
          var __accu0__ = cookies;
          return rt19(__accu0__.py_keys, __accu0__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var key = rt27(__iterable0__, __index0__);
          (function() {
            var __accu0__ = self;
            return rt19(__accu0__.set, __accu0__, key, rt27(cookies, key));
          })();
        }
      } else if (rt19(rt101, null, cookies, rt104)) {
        var __iterable0__ = cookies;
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var pair = rt27(__iterable0__, __index0__);
          (function() {
            var __accu0__ = self;
            return rt19(__accu0__.set, __accu0__, rt27(pair, 0), rt27(pair, 1));
          })();
        }
      } else {
        var __except0__ = rt19(rt114, null, "Unsupported cookie input");
        __except0__.__cause__ = null;
        throw __except0__;
      }
    });
  },
  get py_clear() {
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
      if (path !== null && domain === null) {
        var __except0__ = rt19(rt12, null, "Path requires domain");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      (function() {
        var __accu0__ = self.jar;
        return rt19(__accu0__.py_clear, __accu0__, domain, path);
      })();
    });
  },
  get py_update() {
    return rt25(this, function(self, cookies) {
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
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
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var other = rt19(Cookies2, null, cookies);
      var __iterable0__ = other.jar._entries;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var cookie = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = self.jar;
          return rt19(__accu0__.set_cookie, __accu0__, rt19(clone_cookie, null, cookie));
        })();
      }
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
        var __iterable0__ = self.jar._entries;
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
      return rt19(rt116, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_keys, __accu0__);
      })());
    });
  },
  [Symbol.iterator]() {
    return this.__iter__();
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
      return rt30(rt19(rt103, null, self.jar), 0);
    });
  }
});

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
var __name__11 = "multipart_compat";
var to_bytes = function(value) {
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
  __module__: __name__11,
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
      var data = rt19(to_bytes, null, data);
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
var join_chunks = function(chunks) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "chunks":
            var chunks = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var buffer = rt19(BytesIO, null);
  var __iterable0__ = chunks;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var chunk = rt27(__iterable0__, __index0__);
    (function() {
      var __accu0__ = buffer;
      return rt19(__accu0__.write, __accu0__, chunk);
    })();
  }
  return (function() {
    var __accu0__ = buffer;
    return rt19(__accu0__.getvalue, __accu0__);
  })();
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
var __name__12 = "multipart_core";
var CRLF = rt17(rt19(rt89, null, 13), rt19(rt89, null, 10));
var format_form_param = function(field_name, value) {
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
  var value = (function() {
    var __accu0__ = value;
    return rt19(__accu0__.py_replace, __accu0__, rt19(rt89, null, 92), rt17(rt19(rt89, null, 92), rt19(rt89, null, 92)));
  })();
  var result = [];
  var __iterable0__ = value;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    var code = rt19(rt110, null, char);
    if (rt53(code, 32) && rt59(code, 27)) {
      var digits = "0123456789ABCDEF";
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.append, __accu0__, rt17(rt17("%", rt27(digits, rt23(code, 16))), rt27(digits, rt57(code, 16))));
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
var primitive_value_to_str = function(value) {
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
  if (value === true) {
    return "true";
  } else if (value === false) {
    return "false";
  } else if (value === null) {
    return "";
  }
  return rt19(rt127, null, value);
};
var DataField = rt20("DataField", [rt108], {
  __module__: __name__12,
  get __init__() {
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
      if (!rt19(rt101, null, py_name, rt127)) {
        var __except0__ = rt19(rt114, null, "Invalid type for name. Expected str, got {}: {}".format(rt120(py_name), py_name));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (value !== null && !(rt19(is_bytes, null, value) || rt19(rt101, null, value, rt129([rt127, rt100, rt95])))) {
        var __except0__ = rt19(rt114, null, "Invalid type for value. Expected primitive type, got {}: {}".format(rt120(value), value));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      self.py_name = py_name;
      self.value = rt19(is_bytes, null, value) ? value : rt19(primitive_value_to_str, null, value);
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
      return rt19(join_chunks, null, ["Content-Disposition: form-data; ", rt19(format_form_param, null, "name", self.py_name), rt17(CRLF, CRLF)]);
    });
  },
  get render_data() {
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
      if (!rt19(rt97, null, self, "_data")) {
        self._data = rt19(to_bytes, null, self.value);
      }
      return self._data;
    });
  },
  get get_length() {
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
      var headers = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_headers, __accu0__);
      })();
      var data = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_data, __accu0__);
      })();
      return rt17(rt19(rt103, null, headers), rt19(rt103, null, data));
    });
  },
  get render() {
    return rt25(this, function* (self) {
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
      yield (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_headers, __accu0__);
      })();
      yield (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_data, __accu0__);
      })();
    });
  }
});
var FileField = rt20("FileField", [rt108], {
  __module__: __name__12,
  CHUNK_SIZE: rt58(64, 1024),
  get __init__() {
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
      self.py_name = py_name;
      var headers = rt91({});
      var content_type = null;
      if (rt19(rt101, null, value, rt129([rt129, rt104]))) {
        if (rt22(rt19(rt103, null, value), 2)) {
          var __left0__ = value;
          var filename = __left0__[0];
          var fileobj = __left0__[1];
        } else if (rt22(rt19(rt103, null, value), 3)) {
          var __left0__ = value;
          var filename = __left0__[0];
          var fileobj = __left0__[1];
          var content_type = __left0__[2];
        } else if (rt22(rt19(rt103, null, value), 4)) {
          var __left0__ = value;
          var filename = __left0__[0];
          var fileobj = __left0__[1];
          var content_type = __left0__[2];
          var headers = __left0__[3];
        } else {
          var __except0__ = rt19(rt12, null, "Invalid file tuple");
          __except0__.__cause__ = null;
          throw __except0__;
        }
      } else {
        var filename = "upload";
        var fileobj = value;
      }
      if (content_type === null && filename !== null) {
        var content_type = rt19(guess_content_type, null, filename);
      }
      var has_content_type = false;
      var __iterable0__ = (function() {
        var __accu0__ = headers;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        if (rt22((function() {
          var __accu0__ = key;
          return rt19(__accu0__.lower, __accu0__);
        })(), "content-type")) {
          var has_content_type = true;
        }
      }
      if (content_type !== null && !has_content_type) {
        rt67(headers, "Content-Type", content_type);
      }
      if (!rt19(is_bytes, null, fileobj) && !rt19(rt101, null, fileobj, rt127)) {
        var __except0__ = rt19(rt114, null, "Buffered file content required");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      self.filename = filename;
      self.file = fileobj;
      self.headers = headers;
    });
  },
  get get_length() {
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
      return rt17(rt19(rt103, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_headers, __accu0__);
      })()), rt19(rt103, null, rt19(to_bytes, null, self.file)));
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
      var parts = ["Content-Disposition: form-data; ", rt19(format_form_param, null, "name", self.py_name)];
      if (self.filename) {
        (function() {
          var __accu0__ = parts;
          return rt19(__accu0__.extend, __accu0__, ["; ", rt19(format_form_param, null, "filename", self.filename)]);
        })();
      }
      var __iterable0__ = (function() {
        var __accu0__ = self.headers;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        var value = rt27(self.headers, key);
        rt19(validate_header, null, key, value);
        (function() {
          var __accu0__ = parts;
          return rt19(__accu0__.append, __accu0__, rt17(rt17(rt17(CRLF, key), ": "), value));
        })();
      }
      (function() {
        var __accu0__ = parts;
        return rt19(__accu0__.append, __accu0__, rt17(CRLF, CRLF));
      })();
      return rt19(join_chunks, null, parts);
    });
  },
  get render_data() {
    return rt25(this, function* (self) {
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
      yield rt19(to_bytes, null, self.file);
    });
  },
  get render() {
    return rt25(this, function* (self) {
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
      yield (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_headers, __accu0__);
      })();
      yield* (function() {
        var __accu0__ = self;
        return rt19(__accu0__.render_data, __accu0__);
      })();
    });
  }
});
var MultipartStream = rt20("MultipartStream", [rt108], {
  __module__: __name__12,
  get __init__() {
    return rt25(this, function(self, data, files, boundary) {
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
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "data":
                var data = __allkwargs0__[__attrib0__];
                break;
              case "files":
                var files = __allkwargs0__[__attrib0__];
                break;
              case "boundary":
                var boundary = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (boundary === null) {
        var boundary = rt19(to_bytes, null, rt19(choose_boundary, null));
      }
      self.boundary = boundary;
      self.content_type = rt17("multipart/form-data; boundary=", rt19(decode_header, null, boundary, "ascii"));
      self.fields = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._iter_fields, __accu0__, data, files);
      })();
    });
  },
  get _iter_fields() {
    return rt25(this, function(self, data, files) {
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
            }
          }
        }
      } else {
      }
      var result = [];
      var __iterable0__ = (function() {
        var __accu0__ = data;
        return rt19(__accu0__.py_keys, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var key = rt27(__iterable0__, __index0__);
        var value = rt27(data, key);
        if (rt19(rt101, null, value, rt129([rt129, rt104]))) {
          var __iterable1__ = value;
          for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
            var item = rt27(__iterable1__, __index1__);
            (function() {
              var __accu0__ = result;
              return rt19(__accu0__.append, __accu0__, rt19(DataField, null, key, item));
            })();
          }
        } else {
          (function() {
            var __accu0__ = result;
            return rt19(__accu0__.append, __accu0__, rt19(DataField, null, key, value));
          })();
        }
      }
      if (rt19(rt101, null, files, rt91)) {
        var file_items = rt19(rt104, null, (function() {
          var __accu0__ = files;
          return rt19(__accu0__.py_items, __accu0__);
        })());
      } else {
        var file_items = files;
      }
      var __iterable0__ = file_items;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var pair = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.append, __accu0__, rt19(FileField, null, rt27(pair, 0), rt27(pair, 1)));
        })();
      }
      return result;
    });
  },
  get iter_chunks() {
    return rt25(this, function* (self) {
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
      var boundary_text = rt19(decode_header, null, self.boundary, "ascii");
      var __iterable0__ = self.fields;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var field = rt27(__iterable0__, __index0__);
        yield rt19(to_bytes, null, rt17(rt17("--", boundary_text), CRLF));
        yield (function() {
          var __accu0__ = field;
          return rt19(__accu0__.render_headers, __accu0__);
        })();
        if (rt19(rt101, null, field, DataField)) {
          yield (function() {
            var __accu0__ = field;
            return rt19(__accu0__.render_data, __accu0__);
          })();
        } else {
          yield rt19(to_bytes, null, field.file);
        }
        yield rt19(to_bytes, null, CRLF);
      }
      yield rt19(to_bytes, null, rt17(rt17(rt17("--", boundary_text), "--"), CRLF));
    });
  },
  get get_content_length() {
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
      var boundary_length = rt19(rt103, null, self.boundary);
      var length = 0;
      var __iterable0__ = self.fields;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var field = rt27(__iterable0__, __index0__);
        var field_length = (function() {
          var __accu0__ = field;
          return rt19(__accu0__.get_length, __accu0__);
        })();
        if (field_length === null) {
          return null;
        }
        var length = rt19(rt32, null, length, rt17(rt17(2, boundary_length), 2));
        var length = rt19(rt32, null, length, field_length);
        var length = rt19(rt32, null, length, 2);
      }
      var length = rt19(rt32, null, length, rt17(rt17(2, boundary_length), 4));
      return length;
    });
  },
  get get_headers() {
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
      var content_length = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.get_content_length, __accu0__);
      })();
      var content_type = self.content_type;
      if (content_length === null) {
        return rt91({ "Transfer-Encoding": "chunked", "Content-Type": content_type });
      }
      return rt91({ "Content-Length": rt19(rt127, null, content_length), "Content-Type": content_type });
    });
  },
  get __iter__() {
    return rt25(this, function* (self) {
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
      yield* (function() {
        var __accu0__ = self;
        return rt19(__accu0__.iter_chunks, __accu0__);
      })();
    });
  },
  [Symbol.iterator]() {
    return this.__iter__();
  },
  get read() {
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
      var result = rt19(BytesIO, null);
      var boundary_text = rt19(decode_header, null, self.boundary, "ascii");
      var __iterable0__ = self.fields;
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var field = rt27(__iterable0__, __index0__);
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.write, __accu0__, rt17(rt17("--", boundary_text), CRLF));
        })();
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.write, __accu0__, (function() {
            var __accu1__ = field;
            return rt19(__accu1__.render_headers, __accu1__);
          })());
        })();
        if (rt19(rt101, null, field, DataField)) {
          (function() {
            var __accu0__ = result;
            return rt19(__accu0__.write, __accu0__, (function() {
              var __accu1__ = field;
              return rt19(__accu1__.render_data, __accu1__);
            })());
          })();
        } else {
          (function() {
            var __accu0__ = result;
            return rt19(__accu0__.write, __accu0__, field.file);
          })();
        }
        (function() {
          var __accu0__ = result;
          return rt19(__accu0__.write, __accu0__, CRLF);
        })();
      }
      (function() {
        var __accu0__ = result;
        return rt19(__accu0__.write, __accu0__, rt17(rt17(rt17("--", boundary_text), "--"), CRLF));
      })();
      return (function() {
        var __accu0__ = result;
        return rt19(__accu0__.getvalue, __accu0__);
      })();
    });
  }
});

// __target__/url_model_compat.js
var unquote = function(text) {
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
  var result = "";
  result = text.replace(
    /(?:%[0-9A-Fa-f]{2})+/g,
    (sequence) => {
      const octets = sequence.match(
        /[0-9A-Fa-f]{2}/g
      ).map((value) => parseInt(value, 16));
      return new TextDecoder().decode(
        Uint8Array.from(octets)
      );
    }
  );
  return result;
};
var ascii_encode = function(text) {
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
  var octets = [];
  var __iterable0__ = text;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    var value = rt19(rt110, null, char);
    if (rt30(value, 127)) {
      var __except0__ = rt19(rt12, null, "Non-ASCII character");
      __except0__.__cause__ = null;
      throw __except0__;
    }
    (function() {
      var __accu0__ = octets;
      return rt19(__accu0__.append, __accu0__, value);
    })();
  }
  return rt19(rt87, null, octets);
};
var ascii_decode = function(octets) {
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
  var result = [];
  var __iterable0__ = octets;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var value = rt27(__iterable0__, __index0__);
    if (rt30(value, 127)) {
      var __except0__ = rt19(rt12, null, "Non-ASCII byte");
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
};
var canonical_ipv6 = function(host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = host;
  const parts = host.split("%");
  const address = parts[0];
  result = new URL(
    "http://[" + address + "]/"
  ).hostname.slice(1, -1);
  if (parts.length > 1) {
    result += "%" + parts.slice(1).join("%");
  }
  return result;
};

// __target__/url_compat.js
var __name__13 = "url_compat";
var parse_qs = function(value, keep_blank_values) {
  if (typeof keep_blank_values == "undefined" || keep_blank_values != null && keep_blank_values.hasOwnProperty("__kwargtrans__")) {
    ;
    var keep_blank_values = false;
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
          case "keep_blank_values":
            var keep_blank_values = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = rt91({});
  if (value === null) {
    return result;
  }
  const params = new URLSearchParams(value);
  for (const [key, item] of params.entries()) {
    if (keep_blank_values || item !== "") {
      if (!Object.prototype.hasOwnProperty.call(result, key)) {
        result[key] = [];
      }
      result[key].push(item);
    }
  }
  return result;
};
var urlencode2 = function(pairs) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "pairs":
            var pairs = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var output = "";
  const params = new URLSearchParams();
  for (const pair of pairs) {
    params.append(pair[0], pair[1]);
  }
  output = params.toString().replace(/%7E/gi, "~").replace(/\*/g, "%2A");
  return output;
};
var RuntimeError2 = rt20("RuntimeError", [rt4], {
  __module__: __name__13
});

// __target__/query_core.js
var __name__14 = "query_core";
var primitive_value_to_str2 = function(value) {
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
  if (value === true) {
    return "true";
  } else if (value === false) {
    return "false";
  } else if (value === null) {
    return "";
  }
  return rt19(rt127, null, value);
};
var QueryParams = rt20("QueryParams", [rt108], {
  get update(){return rt25(this,function(self,v){return self.py_update(convert(v))})},
  get get(){return this.py_get},
  get keys(){return this.py_keys},
  get values(){return this.py_values},
  get items(){return this.py_items},

  __module__: __name__14,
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
      rt83(rt53(rt19(rt103, null, args), 2), "Too many arguments.");
      rt83(!(rt30(rt19(rt103, null, args), 0) && rt30(rt19(rt103, null, kwargs), 0)), "Cannot mix named and unnamed arguments.");
      var value = rt30(rt19(rt103, null, args), 0) ? rt27(args, 0) : kwargs;
      if (value === null || rt19(rt101, null, value, rt129([rt127, rt87]))) {
        var value = rt19(rt101, null, value, rt87) ? (function() {
          var __accu0__ = value;
          return rt19(__accu0__.decode, __accu0__, "ascii");
        })() : value;
        self._dict = rt19(parse_qs, null, value, rt50({ keep_blank_values: true }));
      } else if (rt19(rt101, null, value, QueryParams)) {
        self._dict = (function() {
          var __accu0__ = [];
          var __iterable0__2 = (function() {
            var __accu1__ = value._dict;
            return rt19(__accu1__.py_items, __accu1__);
          })();
          for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
            var __left0__ = rt27(__iterable0__2, __index0__2);
            var k = __left0__[0];
            var v = __left0__[1];
            (function() {
              var __accu1__ = __accu0__;
              return rt19(__accu1__.append, __accu1__, [k, rt19(rt104, null, v)]);
            })();
          }
          return rt91(__accu0__);
        })();
      } else {
        var dict_value = rt91({});
        if (rt19(rt101, null, value, rt129([rt104, rt129]))) {
          var __iterable0__ = value;
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var item = rt27(__iterable0__, __index0__);
            (function() {
              var __accu0__ = (function() {
                var __accu1__ = dict_value;
                return rt19(__accu1__.py_setdefault, __accu1__, rt27(item, 0), []);
              })();
              return rt19(__accu0__.append, __accu0__, rt27(item, 1));
            })();
          }
        } else {
          var dict_value = (function() {
            var __accu0__ = [];
            var __iterable0__2 = (function() {
              var __accu1__ = value;
              return rt19(__accu1__.py_items, __accu1__);
            })();
            for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
              var __left0__ = rt27(__iterable0__2, __index0__2);
              var k = __left0__[0];
              var v = __left0__[1];
              (function() {
                var __accu1__ = __accu0__;
                return rt19(__accu1__.append, __accu1__, [k, rt19(rt101, null, v, rt129([rt104, rt129])) ? rt19(rt104, null, v) : [v]]);
              })();
            }
            return rt91(__accu0__);
          })();
        }
        self._dict = (function() {
          var __accu0__ = [];
          var __iterable0__2 = (function() {
            var __accu1__ = dict_value;
            return rt19(__accu1__.py_items, __accu1__);
          })();
          for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
            var __left0__ = rt27(__iterable0__2, __index0__2);
            var k = __left0__[0];
            var v = __left0__[1];
            (function() {
              var __accu1__ = __accu0__;
              return rt19(__accu1__.append, __accu1__, [rt19(rt127, null, k), (function() {
                var __accu2__ = [];
                var __iterable1__ = v;
                for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
                  var item2 = rt27(__iterable1__, __index1__);
                  (function() {
                    var __accu3__ = __accu2__;
                    return rt19(__accu3__.append, __accu3__, rt19(primitive_value_to_str2, null, item2));
                  })();
                }
                return __accu2__;
              })()]);
            })();
          }
          return rt91(__accu0__);
        })();
      }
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
        var __accu0__ = self._dict;
        return rt19(__accu0__.py_keys, __accu0__);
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
        var __accu0__ = (function() {
          var __accu1__ = [];
          var __iterable0__ = (function() {
            var __accu2__ = self._dict;
            return rt19(__accu2__.py_items, __accu2__);
          })();
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var __left0__ = rt27(__iterable0__, __index0__);
            var k = __left0__[0];
            var v = __left0__[1];
            (function() {
              var __accu2__ = __accu1__;
              return rt19(__accu2__.append, __accu2__, [k, rt27(v, 0)]);
            })();
          }
          return rt91(__accu1__);
        })();
        return rt19(__accu0__.py_values, __accu0__);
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
        var __accu0__ = (function() {
          var __accu1__ = [];
          var __iterable0__ = (function() {
            var __accu2__ = self._dict;
            return rt19(__accu2__.py_items, __accu2__);
          })();
          for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
            var __left0__ = rt27(__iterable0__, __index0__);
            var k = __left0__[0];
            var v = __left0__[1];
            (function() {
              var __accu2__ = __accu1__;
              return rt19(__accu2__.append, __accu2__, [k, rt27(v, 0)]);
            })();
          }
          return rt91(__accu1__);
        })();
        return rt19(__accu0__.py_items, __accu0__);
      })();
    });
  },
  get multi_items() {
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
      var multi_items = [];
      var __iterable0__ = (function() {
        var __accu0__ = self._dict;
        return rt19(__accu0__.py_items, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var k = __left0__[0];
        var v = __left0__[1];
        (function() {
          var __accu0__ = multi_items;
          return rt19(__accu0__.extend, __accu0__, (function() {
            var __accu1__ = [];
            var __iterable1__ = v;
            for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
              var i = rt27(__iterable1__, __index1__);
              (function() {
                var __accu2__ = __accu1__;
                return rt19(__accu2__.append, __accu2__, rt129([k, i]));
              })();
            }
            return __accu1__;
          })());
        })();
      }
      return multi_items;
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
      if (rt40(key, self._dict)) {
        return rt27(rt27(self._dict, rt19(rt127, null, key)), 0);
      }
      return py_default;
    });
  },
  get get_list() {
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
      return rt19(rt104, null, (function() {
        var __accu0__ = self._dict;
        return rt19(__accu0__.py_get, __accu0__, rt19(rt127, null, key), []);
      })());
    });
  },
  get set() {
    return rt25(this, function(self, key, value) {
      if (typeof value == "undefined" || value != null && value.hasOwnProperty("__kwargtrans__")) {
        ;
        var value = null;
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
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var q2 = rt19(QueryParams, null);
      q2._dict = rt19(rt91, null, self._dict);
      rt67(q2._dict, rt19(rt127, null, key), [rt19(primitive_value_to_str2, null, value)]);
      return q2;
    });
  },
  get add() {
    return rt25(this, function(self, key, value) {
      if (typeof value == "undefined" || value != null && value.hasOwnProperty("__kwargtrans__")) {
        ;
        var value = null;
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
              case "value":
                var value = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var q2 = rt19(QueryParams, null);
      q2._dict = rt19(rt91, null, self._dict);
      rt67(q2._dict, rt19(rt127, null, key), rt17(rt17([], rt19(rt104, null, (function() {
        var __accu0__ = q2;
        return rt19(__accu0__.get_list, __accu0__, key);
      })())), [rt19(primitive_value_to_str2, null, value)]));
      return q2;
    });
  },
  get remove() {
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
      var q2 = rt19(QueryParams, null);
      q2._dict = rt19(rt91, null, self._dict);
      (function() {
        var __accu0__ = q2._dict;
        return rt19(__accu0__.py_pop, __accu0__, rt19(rt127, null, key), null);
      })();
      return q2;
    });
  },
  get merge() {
    return rt25(this, function(self, params) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var q2 = rt19(QueryParams, null, params);
      var _merged_dict = rt19(rt91, null, self._dict);
      (function() {
        var __accu0__ = _merged_dict;
        return rt19(__accu0__.py_update, __accu0__, q2._dict);
      })();
      q2._dict = _merged_dict;
      return q2;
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
      return rt27(rt27(self._dict, key), 0);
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
      return rt40(key, self._dict);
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
      return rt19(rt116, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.py_keys, __accu0__);
      })());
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
      return rt19(rt103, null, self._dict);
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
      return rt19(rt85, null, self._dict);
    });
  },
  get __hash__() {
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
      return rt19(hash, null, rt19(rt127, null, self));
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
      if (!rt19(rt101, null, other, QueryParams)) {
        return false;
      }
      var left_pairs = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.multi_items, __accu0__);
      })();
      var right_pairs = (function() {
        var __accu0__ = other;
        return rt19(__accu0__.multi_items, __accu0__);
      })();
      const normalized = (pairs) => Array.from(pairs, (pair) => JSON.stringify([pair[0], pair[1]])).sort();
      const a = normalized(left_pairs), b2 = normalized(right_pairs);
      return a.length === b2.length && a.every((x, i) => x === b2[i]);
      return rt22(rt19(rt126, null, left_pairs), rt19(rt126, null, right_pairs));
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
      return rt19(urlencode2, null, (function() {
        var __accu0__ = self;
        return rt19(__accu0__.multi_items, __accu0__);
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
      var class_name = self.__class__.__name__;
      var query_string = rt19(rt127, null, self);
      return "{}({})".format(class_name, query_string);
    });
  },
  get py_update() {
    return rt25(this, function(self, params) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __except0__ = rt19(RuntimeError, null, "QueryParams are immutable since 0.18.0. Use `q = q.merge(...)` to create an updated copy.");
      __except0__.__cause__ = null;
      throw __except0__;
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
      var __except0__ = rt19(RuntimeError, null, "QueryParams are immutable since 0.18.0. Use `q = q.set(key, value)` to create an updated copy.");
      __except0__.__cause__ = null;
      throw __except0__;
    });
  }
});

// __target__/encoding_compat.js
var __name__15 = "encoding_compat";
var utf8_bytes = function(text) {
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
    new TextEncoder().encode(text)
  );
  return result;
};
var unicode_chars = function(text) {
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
  result = Array.from(text);
  return result;
};
var PercentMatch = rt20("PercentMatch", [rt108], {
  __module__: __name__15,
  get __init__() {
    return rt25(this, function(self, position, matched) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "position":
                var position = __allkwargs0__[__attrib0__];
                break;
              case "matched":
                var matched = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.position = position;
      self.matched = matched;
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
      return rt17(self.position, rt19(rt103, null, self.matched));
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
      return self.matched;
    });
  }
});
var percent_finditer = function(text) {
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
  var matches = [];
  const pattern = /%[A-Fa-f0-9]{2}/g;
  let match2;
  while ((match2 = pattern.exec(text)) !== null) {
    matches.push([match2.index, match2[0]]);
  }
  var __iterable0__ = matches;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var pair = rt27(__iterable0__, __index0__);
    (function() {
      var __accu0__ = result;
      return rt19(__accu0__.append, __accu0__, rt19(PercentMatch, null, rt27(pair, 0), rt27(pair, 1)));
    })();
  }
  return result;
};
var hex_byte2 = function(value) {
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

// __target__/url_algorithms.js
var __name__16 = "url_algorithms";
var InvalidURL2 = rt20("InvalidURL", [rt4], {
  __module__: __name__16
});
var UNRESERVED_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
var SUB_DELIMS = "!$&'()*+,;=";
var FRAG_SAFE = "!#$%&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_abcdefghijklmnopqrstuvwxyz{|}~";
var QUERY_SAFE = "!$%&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
var PATH_SAFE = "!$%&'()*+,-./0123456789:;=@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_abcdefghijklmnopqrstuvwxyz|~";
var USERNAME_SAFE = "!$%&'()*+,-.0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var PASSWORD_SAFE = "!$%&'()*+,-.0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var USERINFO_SAFE = "!$%&'()*+,-.0123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var format_host = function(host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return rt40(":", host) ? "[{}]".format((function() {
    var __accu0__ = host;
    return rt19(__accu0__.py_replace, __accu0__, "%", "%25");
  })()) : host;
};
var normalize_port = function(port, scheme) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "port":
            var port = __allkwargs0__[__attrib0__];
            break;
          case "scheme":
            var scheme = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (port === null || rt22(port, "")) {
    return null;
  }
  try {
    var port_as_int = rt19(rt100, null, port);
  } catch (__except0__) {
    if (rt101(__except0__, rt12)) {
      var __except1__ = rt19(InvalidURL, null, "Invalid port: {}".format(port));
      __except1__.__cause__ = null;
      throw __except1__;
    } else {
      throw __except0__;
    }
  }
  var default_port = (function() {
    var __accu0__ = rt91({ "ftp": 21, "http": 80, "https": 443, "ws": 80, "wss": 443 });
    return rt19(__accu0__.py_get, __accu0__, scheme);
  })();
  if (rt22(port_as_int, default_port)) {
    return null;
  }
  return port_as_int;
};
var validate_path = function(path, has_scheme, has_authority) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "path":
            var path = __allkwargs0__[__attrib0__];
            break;
          case "has_scheme":
            var has_scheme = __allkwargs0__[__attrib0__];
            break;
          case "has_authority":
            var has_authority = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (has_authority) {
    if (path && !(function() {
      var __accu0__ = path;
      return rt19(__accu0__.startswith, __accu0__, "/");
    })()) {
      var __except0__ = rt19(InvalidURL, null, "For absolute URLs, path must be empty or begin with '/'");
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
  if (!has_scheme && !has_authority) {
    if ((function() {
      var __accu0__ = path;
      return rt19(__accu0__.startswith, __accu0__, "//");
    })()) {
      var __except0__ = rt19(InvalidURL, null, "Relative URLs cannot have a path starting with '//'");
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if ((function() {
      var __accu0__ = path;
      return rt19(__accu0__.startswith, __accu0__, ":");
    })()) {
      var __except0__ = rt19(InvalidURL, null, "Relative URLs cannot have a path starting with ':'");
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
};
var normalize_path = function(path) {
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
  if (!rt40(".", path)) {
    return path;
  }
  var components = (function() {
    var __accu0__ = path;
    return rt19(__accu0__.py_split, __accu0__, "/");
  })();
  if (!rt40(".", components) && !rt40("..", components)) {
    return path;
  }
  var output = [];
  var __iterable0__ = components;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var component = rt27(__iterable0__, __index0__);
    if (rt22(component, ".")) {
    } else if (rt22(component, "..")) {
      if (rt30(rt19(rt103, null, output), 0) && rt59(output, [""])) {
        (function() {
          var __accu0__ = output;
          return rt19(__accu0__.py_pop, __accu0__);
        })();
      }
    } else {
      (function() {
        var __accu0__ = output;
        return rt19(__accu0__.append, __accu0__, component);
      })();
    }
  }
  return (function() {
    var __accu0__ = "/";
    return rt19(__accu0__.join, __accu0__, output);
  })();
};
var PERCENT = function(string) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "string":
            var string = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, (function() {
      var __accu1__ = [];
      var __iterable0__ = rt19(utf8_bytes, null, string);
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var byte = rt27(__iterable0__, __index0__);
        (function() {
          var __accu2__ = __accu1__;
          return rt19(__accu2__.append, __accu2__, rt17("%", rt19(hex_byte2, null, byte)));
        })();
      }
      return __accu1__;
    })());
  })();
};
var percent_encoded = function(string, safe) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "string":
            var string = __allkwargs0__[__attrib0__];
            break;
          case "safe":
            var safe = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var NON_ESCAPED_CHARS = rt17(UNRESERVED_CHARACTERS, safe);
  if (!(function() {
    var __accu0__ = string;
    return rt19(__accu0__.rstrip, __accu0__, NON_ESCAPED_CHARS);
  })()) {
    return string;
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, (function() {
      var __accu1__ = [];
      var __iterable0__ = rt19(unicode_chars, null, string);
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var char = rt27(__iterable0__, __index0__);
        (function() {
          var __accu2__ = __accu1__;
          return rt19(__accu2__.append, __accu2__, rt40(char, NON_ESCAPED_CHARS) ? char : rt19(PERCENT, null, char));
        })();
      }
      return __accu1__;
    })());
  })();
};
var quote2 = function(string, safe) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "string":
            var string = __allkwargs0__[__attrib0__];
            break;
          case "safe":
            var safe = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var parts = [];
  var current_position = 0;
  var __iterable0__ = rt19(percent_finditer, null, string);
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var match2 = rt27(__iterable0__, __index0__);
    var __left0__ = rt129([(function() {
      var __accu0__ = match2;
      return rt19(__accu0__.start, __accu0__);
    })(), (function() {
      var __accu0__ = match2;
      return rt19(__accu0__.end, __accu0__);
    })()]);
    var start_position = __left0__[0];
    var end_position = __left0__[1];
    var matched_text = (function() {
      var __accu0__ = match2;
      return rt19(__accu0__.group, __accu0__, 0);
    })();
    if (rt59(start_position, current_position)) {
      var leading_text = rt28(string, current_position, start_position, 1);
      (function() {
        var __accu0__ = parts;
        return rt19(__accu0__.append, __accu0__, rt19(percent_encoded, null, leading_text, rt50({ safe })));
      })();
    }
    (function() {
      var __accu0__ = parts;
      return rt19(__accu0__.append, __accu0__, matched_text);
    })();
    var current_position = end_position;
  }
  if (rt59(current_position, rt19(rt103, null, string))) {
    var trailing_text = rt28(string, current_position, null, 1);
    (function() {
      var __accu0__ = parts;
      return rt19(__accu0__.append, __accu0__, rt19(percent_encoded, null, trailing_text, rt50({ safe })));
    })();
  }
  return (function() {
    var __accu0__ = "";
    return rt19(__accu0__.join, __accu0__, parts);
  })();
};

// __target__/host_compat.js
var __name__17 = "host_compat";
var AddressValueError = rt20("AddressValueError", [rt12], {
  __module__: __name__17
});
var IDNAError = rt20("IDNAError", [rt12], {
  __module__: __name__17
});
var IPv4Address = function(host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var parts = (function() {
    var __accu0__ = host;
    return rt19(__accu0__.py_split, __accu0__, ".");
  })();
  if (rt59(rt19(rt103, null, parts), 4)) {
    var __except0__ = rt19(AddressValueError, null, host);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var __iterable0__ = parts;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var part = rt27(__iterable0__, __index0__);
    if (rt22(rt19(rt103, null, part), 0)) {
      var __except0__ = rt19(AddressValueError, null, host);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    if (rt30(rt19(rt103, null, part), 1) && (function() {
      var __accu0__ = part;
      return rt19(__accu0__.startswith, __accu0__, "0");
    })()) {
      var __except0__ = rt19(AddressValueError, null, host);
      __except0__.__cause__ = null;
      throw __except0__;
    }
    var __iterable1__ = part;
    for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
      var char = rt27(__iterable1__, __index1__);
      if (!rt40(char, "0123456789")) {
        var __except0__ = rt19(AddressValueError, null, host);
        __except0__.__cause__ = null;
        throw __except0__;
      }
    }
    if (rt30(rt19(rt100, null, part), 255)) {
      var __except0__ = rt19(AddressValueError, null, host);
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
  return host;
};
var IPv6Address = function(host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var valid = false;
  try {
    const parts = host.split("%");
    const address = parts[0];
    if (parts.length > 2 || parts.length === 2 && !parts[1]) {
      throw new Error("Invalid zone");
    }
    const parsed = new URL(
      "http://[" + address + "]/"
    );
    valid = parsed.hostname.startsWith("[");
  } catch (error) {
    valid = false;
  }
  if (!valid) {
    var __except0__ = rt19(AddressValueError, null, host);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return host;
};
var encode_idna = function(host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = null;
  try {
    if (/[\\/:?#@%]/.test(host)) {
      throw new Error("Invalid hostname");
    }
    result = new URL(
      "http://" + host + "/"
    ).hostname;
  } catch (error) {
    result = null;
  }
  if (result === null) {
    var __except0__ = rt19(IDNAError, null, host);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return result;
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
var __name__18 = "regex_compat";
var Match = rt20("Match", [rt108], {
  __module__: __name__18,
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
      return rt129([(function() {
        var __accu0__ = self;
        return rt19(__accu0__.start, __accu0__);
      })(), (function() {
        var __accu0__ = self;
        return rt19(__accu0__.end, __accu0__);
      })()]);
    });
  }
});
var Pattern = rt20("Pattern", [rt108], {
  __module__: __name__18,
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
      var pattern = self.pattern;
      var flags = self.flags;
      let source = pattern.replace(
        /\(\?P<([A-Za-z_][A-Za-z0-9_]*)>/g,
        "(?<$1>"
      );
      source = source.replace(/\\Z/g, "(?![\\s\\S])");
      let options3 = "";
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
      return rt19(Match, null, captures, named, position, text);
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

// __target__/parser_core.js
var __name__19 = "parser_core";
var MAX_URL_LENGTH = 65536;
var is_ascii = function(value) {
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
  var __iterable0__ = value;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    if (rt30(rt19(rt110, null, char), 127)) {
      return false;
    }
  }
  return true;
};
var is_printable = function(value) {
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
  var __iterable0__ = value;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var char = rt27(__iterable0__, __index0__);
    var number = rt19(rt110, null, char);
    if (rt53(number, 32) || rt22(number, 127)) {
      return false;
    }
  }
  return true;
};
var URL_REGEX = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "(?:(?P<scheme>([a-zA-Z][a-zA-Z0-9+.-]*)?):)?(?://(?P<authority>[^/?#]*))?(?P<path>[^?#]*)(?:\\?(?P<query>[^#]*))?(?:#(?P<fragment>.*))?");
})();
var AUTHORITY_REGEX = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "(?:(?P<userinfo>.*)@)?(?P<host>(\\[.*\\]|[^:@]*)):?(?P<port>.*)?");
})();
var COMPONENT_REGEX = rt91({ "scheme": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "([a-zA-Z][a-zA-Z0-9+.-]*)?");
})(), "authority": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "[^/?#]*");
})(), "path": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "[^?#]*");
})(), "query": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "[^#]*");
})(), "fragment": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, ".*");
})(), "userinfo": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "[^@]*");
})(), "host": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "(\\[.*\\]|[^:]*)");
})(), "port": (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, ".*");
})() });
var IPv4_STYLE_HOSTNAME = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^[0-9]+\\.[0-9]+\\.[0-9]+\\.[0-9]+$");
})();
var IPv6_STYLE_HOSTNAME = (function() {
  var __accu0__ = regex_compat_exports;
  return rt19(__accu0__.compile, __accu0__, "^\\[.*\\]$");
})();
var ParseResult = rt20("ParseResult", [rt108], {
  __module__: __name__19,
  get __init__() {
    return rt25(this, function(self, scheme, userinfo, host, port, path, query3, fragment) {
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
              case "userinfo":
                var userinfo = __allkwargs0__[__attrib0__];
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
                var query3 = __allkwargs0__[__attrib0__];
                break;
              case "fragment":
                var fragment = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.scheme = scheme;
      self.userinfo = userinfo;
      self.host = host;
      self.port = port;
      self.path = path;
      self.query = query3;
      self.fragment = fragment;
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
      return rt17(self.userinfo ? "{}@".format(self.userinfo) : "", self.netloc);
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
      return rt17(rt19(format_host, null, self.host), self.port !== null ? ":{}".format(self.port) : "");
    });
  },
  get copy_with() {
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
      } else {
      }
      if (rt22(rt19(rt103, null, kwargs), 0)) {
        return self;
      }
      var defaults = rt91({ "scheme": self.scheme, "authority": self.authority, "path": self.path, "query": self.query, "fragment": self.fragment });
      (function() {
        var __accu0__ = defaults;
        return rt19(__accu0__.py_update, __accu0__, kwargs);
      })();
      return rt19(urlparse, null, "", rt50(defaults));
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
      var authority = self.authority;
      return (function() {
        var __accu0__ = "";
        return rt19(__accu0__.join, __accu0__, [self.scheme ? "{}:".format(self.scheme) : "", authority ? "//{}".format(authority) : "", self.path, self.query !== null ? "?{}".format(self.query) : "", self.fragment !== null ? "#{}".format(self.fragment) : ""]);
      })();
    });
  }
});
Object.defineProperty(ParseResult, "netloc", rt113.call(ParseResult, ParseResult._get_netloc));
Object.defineProperty(ParseResult, "authority", rt113.call(ParseResult, ParseResult._get_authority));
var urlparse = function(url) {
  if (typeof url == "undefined" || url != null && url.hasOwnProperty("__kwargtrans__")) {
    ;
    var url = "";
  }
  ;
  var kwargs = rt91();
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          default:
            kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
        }
      }
      delete kwargs.__kwargtrans__;
    }
  } else {
  }
  if (rt120(url) === rt127 && rt22(rt19(rt103, null, kwargs), 0) && rt51(rt19(rt103, null, url), 2048)) {
    return rt19(_cached_urlparse, null, url);
  }
  return rt19(_parse_url, null, url, rt50(kwargs));
};
var _cached_urlparse = function(url) {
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
  return rt19(_parse_url, null, url);
};
var _parse_url = function(url) {
  if (typeof url == "undefined" || url != null && url.hasOwnProperty("__kwargtrans__")) {
    ;
    var url = "";
  }
  ;
  var kwargs = rt91();
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          default:
            kwargs[__attrib0__] = __allkwargs0__[__attrib0__];
        }
      }
      delete kwargs.__kwargtrans__;
    }
  } else {
  }
  if (rt30(rt19(rt103, null, url), MAX_URL_LENGTH)) {
    var __except0__ = rt19(InvalidURL, null, "URL too long");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  if (rt19(rt82, null, (function() {
    var __accu0__ = [];
    var __iterable0__2 = url;
    for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
      var char2 = rt27(__iterable0__2, __index0__2);
      (function() {
        var __accu1__ = __accu0__;
        return rt19(__accu1__.append, __accu1__, rt19(is_ascii, null, char2) && !rt19(is_printable, null, char2));
      })();
    }
    return rt116(__accu0__);
  })())) {
    var char = rt19(rt118, null, (function() {
      var __accu0__ = [];
      var __iterable0__2 = url;
      for (var __index0__2 = 0; __index0__2 < rt103(__iterable0__2); __index0__2++) {
        var char2 = rt27(__iterable0__2, __index0__2);
        if (rt19(is_ascii, null, char2) && !rt19(is_printable, null, char2)) {
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, char2);
          })();
        }
      }
      return rt116(__accu0__);
    })());
    var idx = (function() {
      var __accu0__ = url;
      return rt19(__accu0__.find, __accu0__, char);
    })();
    var error = "Invalid non-printable ASCII character in URL, {} at position {}.".format(char, idx);
    var __except0__ = rt19(InvalidURL, null, error);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  if (rt40("port", kwargs)) {
    var port = rt27(kwargs, "port");
    rt67(kwargs, "port", rt19(rt101, null, port, rt100) ? rt19(rt127, null, port) : port);
  }
  if (rt40("netloc", kwargs)) {
    var netloc = (function() {
      var __accu0__ = kwargs;
      return rt19(__accu0__.py_pop, __accu0__, "netloc");
    })() || "";
    var __left0__ = rt19(partition, null, netloc, ":");
    rt67(kwargs, "host", __left0__[0]);
    var _2 = __left0__[1];
    rt67(kwargs, "port", __left0__[2]);
  }
  if (rt40("username", kwargs) || rt40("password", kwargs)) {
    var username = rt19(quote2, null, (function() {
      var __accu0__ = kwargs;
      return rt19(__accu0__.py_pop, __accu0__, "username", "");
    })() || "", rt50({ safe: USERNAME_SAFE }));
    var password = rt19(quote2, null, (function() {
      var __accu0__ = kwargs;
      return rt19(__accu0__.py_pop, __accu0__, "password", "");
    })() || "", rt50({ safe: PASSWORD_SAFE }));
    rt67(kwargs, "userinfo", password ? "{}:{}".format(username, password) : username);
  }
  if (rt40("raw_path", kwargs)) {
    var raw_path = (function() {
      var __accu0__ = kwargs;
      return rt19(__accu0__.py_pop, __accu0__, "raw_path");
    })() || "";
    var __left0__ = rt19(partition, null, raw_path, "?");
    rt67(kwargs, "path", __left0__[0]);
    var separator = __left0__[1];
    rt67(kwargs, "query", __left0__[2]);
    if (!separator) {
      rt67(kwargs, "query", null);
    }
  }
  if (rt40("host", kwargs)) {
    var host = (function() {
      var __accu0__ = kwargs;
      return rt19(__accu0__.py_get, __accu0__, "host");
    })() || "";
    if (rt40(":", host) && !((function() {
      var __accu0__ = host;
      return rt19(__accu0__.startswith, __accu0__, "[");
    })() && (function() {
      var __accu0__ = host;
      return rt19(__accu0__.endswith, __accu0__, "]");
    })())) {
      rt67(kwargs, "host", rt19(format_host, null, host));
    }
  }
  var __iterable0__ = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_items, __accu0__);
  })();
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var __left0__ = rt27(__iterable0__, __index0__);
    var key = __left0__[0];
    var value = __left0__[1];
    if (value !== null) {
      if (rt30(rt19(rt103, null, value), MAX_URL_LENGTH)) {
        var __except0__ = rt19(InvalidURL, null, "URL component '{}' too long".format(key));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (rt19(rt82, null, (function() {
        var __accu0__ = [];
        var __iterable1__ = value;
        for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
          var char2 = rt27(__iterable1__, __index1__);
          (function() {
            var __accu1__ = __accu0__;
            return rt19(__accu1__.append, __accu1__, rt19(is_ascii, null, char2) && !rt19(is_printable, null, char2));
          })();
        }
        return rt116(__accu0__);
      })())) {
        var char = rt19(rt118, null, (function() {
          var __accu0__ = [];
          var __iterable1__ = value;
          for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
            var char2 = rt27(__iterable1__, __index1__);
            if (rt19(is_ascii, null, char2) && !rt19(is_printable, null, char2)) {
              (function() {
                var __accu1__ = __accu0__;
                return rt19(__accu1__.append, __accu1__, char2);
              })();
            }
          }
          return rt116(__accu0__);
        })());
        var idx = (function() {
          var __accu0__ = value;
          return rt19(__accu0__.find, __accu0__, char);
        })();
        var error = "Invalid non-printable ASCII character in URL {} component, {} at position {}.".format(key, char, idx);
        var __except0__ = rt19(InvalidURL, null, error);
        __except0__.__cause__ = null;
        throw __except0__;
      }
      if (!(function() {
        var __accu0__ = rt27(COMPONENT_REGEX, key);
        return rt19(__accu0__.fullmatch, __accu0__, value);
      })()) {
        var __except0__ = rt19(InvalidURL, null, "Invalid URL component '{}'".format(key));
        __except0__.__cause__ = null;
        throw __except0__;
      }
    }
  }
  var url_match = (function() {
    var __accu0__ = URL_REGEX;
    return rt19(__accu0__.match, __accu0__, url);
  })();
  rt83(url_match !== null);
  var url_dict = (function() {
    var __accu0__ = url_match;
    return rt19(__accu0__.groupdict, __accu0__);
  })();
  var scheme = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "scheme", rt27(url_dict, "scheme"));
  })() || "";
  var authority = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "authority", rt27(url_dict, "authority"));
  })() || "";
  var path = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "path", rt27(url_dict, "path"));
  })() || "";
  var query3 = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "query", rt27(url_dict, "query"));
  })();
  var frag = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "fragment", rt27(url_dict, "fragment"));
  })();
  var authority_match = (function() {
    var __accu0__ = AUTHORITY_REGEX;
    return rt19(__accu0__.match, __accu0__, authority);
  })();
  rt83(authority_match !== null);
  var authority_dict = (function() {
    var __accu0__ = authority_match;
    return rt19(__accu0__.groupdict, __accu0__);
  })();
  var userinfo = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "userinfo", rt27(authority_dict, "userinfo"));
  })() || "";
  var host = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "host", rt27(authority_dict, "host"));
  })() || "";
  var port = (function() {
    var __accu0__ = kwargs;
    return rt19(__accu0__.py_get, __accu0__, "port", rt27(authority_dict, "port"));
  })();
  var parsed_scheme = (function() {
    var __accu0__ = scheme;
    return rt19(__accu0__.lower, __accu0__);
  })();
  var parsed_userinfo = rt19(quote2, null, userinfo, rt50({ safe: USERINFO_SAFE }));
  var parsed_host = rt19(encode_host, null, host);
  var parsed_port = rt19(normalize_port, null, port, parsed_scheme);
  var has_scheme = rt59(parsed_scheme, "");
  var has_authority = rt59(parsed_userinfo, "") || rt59(parsed_host, "") || parsed_port !== null;
  rt19(validate_path, null, path, rt50({ has_scheme, has_authority }));
  if (has_scheme || has_authority) {
    var path = rt19(normalize_path, null, path);
  }
  var parsed_path = rt19(quote2, null, path, rt50({ safe: PATH_SAFE }));
  var parsed_query = query3 === null ? null : rt19(quote2, null, query3, rt50({ safe: QUERY_SAFE }));
  var parsed_frag = frag === null ? null : rt19(quote2, null, frag, rt50({ safe: FRAG_SAFE }));
  return rt19(ParseResult, null, parsed_scheme, parsed_userinfo, parsed_host, parsed_port, parsed_path, parsed_query, parsed_frag);
};
var encode_host = function(host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "host":
            var host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (!host) {
    return "";
  } else if ((function() {
    var __accu0__ = IPv4_STYLE_HOSTNAME;
    return rt19(__accu0__.match, __accu0__, host);
  })()) {
    try {
      rt19(IPv4Address, null, host);
    } catch (__except0__) {
      if (rt101(__except0__, AddressValueError)) {
        var __except1__ = rt19(InvalidURL, null, "Invalid IPv4 address: {}".format(host));
        __except1__.__cause__ = null;
        throw __except1__;
      } else {
        throw __except0__;
      }
    }
    return host;
  } else if ((function() {
    var __accu0__ = IPv6_STYLE_HOSTNAME;
    return rt19(__accu0__.match, __accu0__, host);
  })()) {
    var __left0__ = rt19(partition, null, rt28(host, 1, rt60(1), 1), "%");
    var address = __left0__[0];
    var percent = __left0__[1];
    var zone = __left0__[2];
    if (rt30(rt19(rt103, null, zone), 2)) {
      var zone = rt19(removeprefix, null, zone, "25");
    }
    try {
      rt19(IPv6Address, null, rt17(rt17(address, percent), zone));
    } catch (__except0__) {
      if (rt101(__except0__, AddressValueError)) {
        var __except1__ = rt19(InvalidURL, null, "Invalid IPv6 address: {}".format(host));
        __except1__.__cause__ = null;
        throw __except1__;
      } else {
        throw __except0__;
      }
    }
    return rt17(rt17(address, percent), zone);
  } else if (rt19(is_ascii, null, host)) {
    var WHATWG_SAFE = '"`{}%|\\';
    return rt19(quote2, null, (function() {
      var __accu0__ = host;
      return rt19(__accu0__.lower, __accu0__);
    })(), rt50({ safe: rt17(SUB_DELIMS, WHATWG_SAFE) }));
  }
  try {
    return rt19(encode_idna, null, (function() {
      var __accu0__ = host;
      return rt19(__accu0__.lower, __accu0__);
    })());
  } catch (__except0__) {
    if (rt101(__except0__, IDNAError)) {
      var __except1__ = rt19(InvalidURL, null, "Invalid IDNA hostname: {}".format(host));
      __except1__.__cause__ = null;
      throw __except1__;
    } else {
      throw __except0__;
    }
  }
};

// __target__/url_model.js
var __name__20 = "url_model";
var URL2 = rt20("URL", [rt108], {
  __module__: __name__20,
  get __init__() {
    return rt25(this, function(self, url) {
      if (typeof url == "undefined" || url != null && url.hasOwnProperty("__kwargtrans__")) {
        ;
        var url = "";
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
              case "url":
                var url = __allkwargs0__[__attrib0__];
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
        var allowed = rt91({ "scheme": rt127, "username": rt127, "password": rt127, "userinfo": rt87, "host": rt127, "port": rt100, "netloc": rt87, "path": rt127, "query": rt87, "raw_path": rt87, "fragment": rt127, "params": rt108 });
        var __iterable0__ = (function() {
          var __accu0__ = kwargs;
          return rt19(__accu0__.py_items, __accu0__);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var __left0__ = rt27(__iterable0__, __index0__);
          var key = __left0__[0];
          var value = __left0__[1];
          if (!rt40(key, allowed)) {
            var message = "{} is an invalid keyword argument for URL()".format(key);
            var __except0__ = rt19(rt114, null, message);
            __except0__.__cause__ = null;
            throw __except0__;
          }
          if (value !== null && !(rt27(allowed, key) === rt87 ? rt19(is_bytes, null, value) : rt19(rt101, null, value, rt27(allowed, key)))) {
            var expected = rt27(allowed, key).__name__;
            var seen = rt120(value).__name__;
            var message = "Argument {} must be {} but got {}".format(key, expected, seen);
            var __except0__ = rt19(rt114, null, message);
            __except0__.__cause__ = null;
            throw __except0__;
          }
          if (rt19(is_bytes, null, value)) {
            rt67(kwargs, key, rt19(ascii_decode, null, value));
          }
        }
        if (rt40("params", kwargs)) {
          var params = (function() {
            var __accu0__ = kwargs;
            return rt19(__accu0__.py_pop, __accu0__, "params");
          })();
          rt67(kwargs, "query", params === null || rt22(rt19(rt103, null, rt19(QueryParams, null, params)), 0) ? null : rt19(rt127, null, rt19(QueryParams, null, params)));
        }
      }
      if (rt19(rt101, null, url, rt127)) {
        self._uri_reference = rt19(urlparse, null, url, rt50(kwargs));
      } else if (rt19(rt101, null, url, URL2)) {
        self._uri_reference = (function() {
          var __accu0__ = url._uri_reference;
          return rt19(__accu0__.copy_with, __accu0__, rt50(kwargs));
        })();
      } else {
        var __except0__ = rt19(rt114, null, "Invalid type for url.  Expected str or httpx2.URL, got {}: {}".format(rt120(url), url));
        __except0__.__cause__ = null;
        throw __except0__;
      }
    });
  },
  get _get_scheme() {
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
      return self._uri_reference.scheme;
    });
  },
  get _get_raw_scheme() {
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
      return rt19(ascii_encode, null, self._uri_reference.scheme);
    });
  },
  get _get_userinfo() {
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
      return rt19(ascii_encode, null, self._uri_reference.userinfo);
    });
  },
  get _get_username() {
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
      var userinfo = self._uri_reference.userinfo;
      return rt19(unquote, null, rt27(rt19(partition, null, userinfo, ":"), 0));
    });
  },
  get _get_password() {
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
      var userinfo = self._uri_reference.userinfo;
      return rt19(unquote, null, rt27(rt19(partition, null, userinfo, ":"), 2));
    });
  },
  get _get_raw_host() {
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
      return rt19(ascii_encode, null, self._uri_reference.host);
    });
  },
  get _get_port() {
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
      return self._uri_reference.port;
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
      return rt19(ascii_encode, null, self._uri_reference.netloc);
    });
  },
  get _get_path() {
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
      var path = self._uri_reference.path || "/";
      return rt19(unquote, null, path);
    });
  },
  get _get_query() {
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
      var query3 = self._uri_reference.query || "";
      return rt19(ascii_encode, null, query3);
    });
  },
  get _get_params() {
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
      return rt19(QueryParams, null, self._uri_reference.query);
    });
  },
  get _get_raw_path() {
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
      var path = self._uri_reference.path || "/";
      if (self._uri_reference.query !== null) {
        var path = rt19(rt32, null, path, rt17("?", self._uri_reference.query));
      }
      return rt19(ascii_encode, null, path);
    });
  },
  get _get_fragment() {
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
      return rt19(unquote, null, self._uri_reference.fragment || "");
    });
  },
  get _get_is_absolute_url() {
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
      return rt19(rt85, null, self._uri_reference.scheme && self._uri_reference.host);
    });
  },
  get _get_is_relative_url() {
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
      return !self.is_absolute_url;
    });
  },
  get _get_origin() {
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
      return rt19(Origin, null, self);
    });
  },
  get copy_with() {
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
      } else {
      }
      return rt19(URL2, null, self, rt50(kwargs));
    });
  },
  get copy_set_param() {
    return rt25(this, function(self, key, value) {
      if (typeof value == "undefined" || value != null && value.hasOwnProperty("__kwargtrans__")) {
        ;
        var value = null;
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
        return rt19(__accu0__.copy_with, __accu0__, rt50({ params: (function() {
          var __accu1__ = self.params;
          return rt19(__accu1__.set, __accu1__, key, value);
        })() }));
      })();
    });
  },
  get copy_add_param() {
    return rt25(this, function(self, key, value) {
      if (typeof value == "undefined" || value != null && value.hasOwnProperty("__kwargtrans__")) {
        ;
        var value = null;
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
        return rt19(__accu0__.copy_with, __accu0__, rt50({ params: (function() {
          var __accu1__ = self.params;
          return rt19(__accu1__.add, __accu1__, key, value);
        })() }));
      })();
    });
  },
  get copy_remove_param() {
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
        var __accu0__ = self;
        return rt19(__accu0__.copy_with, __accu0__, rt50({ params: (function() {
          var __accu1__ = self.params;
          return rt19(__accu1__.remove, __accu1__, key);
        })() }));
      })();
    });
  },
  get copy_merge_params() {
    return rt25(this, function(self, params) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return (function() {
        var __accu0__ = self;
        return rt19(__accu0__.copy_with, __accu0__, rt50({ params: (function() {
          var __accu1__ = self.params;
          return rt19(__accu1__.merge, __accu1__, params);
        })() }));
      })();
    });
  },
  get join() {
    return rt25(this, function(self, url) {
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
            }
          }
        }
      } else {
      }
      var base_text = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.__str__, __accu0__);
      })();
      var ref_text = rt19(rt101, null, url, rt127) ? url : (function() {
        var __accu0__ = url;
        return rt19(__accu0__.__str__, __accu0__);
      })();
      var joined_text = "";
      const base = base_text;
      const ref = ref_text;
      function resolve() {
        if (!ref) return base;
        const scheme = /^[a-z][a-z0-9+.-]*:/i;
        if (scheme.test(ref)) return ref;
        if (ref.startsWith("//")) {
          const prefix2 = base.match(scheme);
          return (prefix2 ? prefix2[0] : "") + ref;
        }
        if (!base) return ref;
        if (ref.startsWith("#")) return base.split("#")[0] + ref;
        if (ref.startsWith("?")) return base.split(/[?#]/)[0] + ref;
        const parts = base.match(/^((?:[a-z][a-z0-9+.-]*:)?(?:[/][/][^/?#]*)?)([^?#]*)/i);
        const prefix = parts[1], path = parts[2];
        const stop = ref.search(/[?#]/);
        const tail = stop < 0 ? "" : ref.slice(stop);
        const dest = stop < 0 ? ref : ref.slice(0, stop);
        const dir = path.slice(0, path.lastIndexOf("/") + 1);
        const full = dest.startsWith("/") ? dest : (dir || (prefix ? "/" : "")) + dest;
        const absolute = full.startsWith("/");
        const chunks = full.split("/");
        const stack = [];
        for (let j2 = absolute ? 1 : 0; j2 < chunks.length; j2++) {
          const bit = chunks[j2];
          if (bit === "..") {
            if (stack.length) stack.pop();
          } else if (bit !== ".") stack.push(bit);
        }
        const last = chunks[chunks.length - 1];
        if (last === "." || last === "..") stack.push("");
        return prefix + (absolute ? "/" : "") + stack.join("/") + tail;
      }
      joined_text = resolve();
      return rt19(URL2, null, joined_text);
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
      if (rt19(rt101, null, other, rt127)) {
        return rt22((function() {
          var __accu0__ = self;
          return rt19(__accu0__.__str__, __accu0__);
        })(), other);
      }
      if (rt19(rt101, null, other, URL2)) {
        return rt22((function() {
          var __accu0__ = self;
          return rt19(__accu0__.__str__, __accu0__);
        })(), (function() {
          var __accu0__ = other;
          return rt19(__accu0__.__str__, __accu0__);
        })());
      }
      return false;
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
      return rt19(rt127, null, self._uri_reference);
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
      var scheme = self._uri_reference.scheme;
      var userinfo = self._uri_reference.userinfo;
      var path = self._uri_reference.path;
      var query3 = self._uri_reference.query;
      var fragment = self._uri_reference.fragment;
      if (rt40(":", userinfo)) {
        var userinfo = "{}:[secure]".format(rt27((function() {
          var __accu0__ = userinfo;
          return rt19(__accu0__.py_split, __accu0__, ":");
        })(), 0));
      }
      var authority = rt17(userinfo ? "{}@".format(userinfo) : "", self._uri_reference.netloc);
      var url = (function() {
        var __accu0__ = "";
        return rt19(__accu0__.join, __accu0__, [scheme ? "{}:".format(self.scheme) : "", authority ? "//{}".format(authority) : "", path, query3 !== null ? "?{}".format(query3) : "", fragment !== null ? "#{}".format(fragment) : ""]);
      })();
      return "{}({})".format(self.__class__.__name__, url);
    });
  },
  get _before_label_fix() {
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
      return self._uri_reference.host;
    });
  },
  get _get_host() {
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
      var previous = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._before_label_fix, __accu0__);
      })();
      var raw = rt19(ascii_decode, null, self.raw_host);
      if (!rt40("xn--", raw)) {
        return previous;
      }
      return rt19(_display_labels_24, null, raw, previous);
    });
  }
});
Object.defineProperty(URL2, "host", rt113.call(URL2, URL2._get_host));
Object.defineProperty(URL2,"raw",rt113.call(URL2,sxRawURL));
Object.defineProperty(URL2, "origin", rt113.call(URL2, URL2._get_origin));
Object.defineProperty(URL2, "is_relative_url", rt113.call(URL2, URL2._get_is_relative_url));
Object.defineProperty(URL2, "is_absolute_url", rt113.call(URL2, URL2._get_is_absolute_url));
Object.defineProperty(URL2, "fragment", rt113.call(URL2, URL2._get_fragment));
Object.defineProperty(URL2, "raw_path", rt113.call(URL2, URL2._get_raw_path));
Object.defineProperty(URL2, "params", rt113.call(URL2, URL2._get_params));
Object.defineProperty(URL2, "query", rt113.call(URL2, URL2._get_query));
Object.defineProperty(URL2, "path", rt113.call(URL2, URL2._get_path));
Object.defineProperty(URL2, "netloc", rt113.call(URL2, URL2._get_netloc));
Object.defineProperty(URL2, "port", rt113.call(URL2, URL2._get_port));
Object.defineProperty(URL2, "raw_host", rt113.call(URL2, URL2._get_raw_host));
Object.defineProperty(URL2, "password", rt113.call(URL2, URL2._get_password));
Object.defineProperty(URL2, "username", rt113.call(URL2, URL2._get_username));
Object.defineProperty(URL2, "userinfo", rt113.call(URL2, URL2._get_userinfo));
Object.defineProperty(URL2, "raw_scheme", rt113.call(URL2, URL2._get_raw_scheme));
Object.defineProperty(URL2, "scheme", rt113.call(URL2, URL2._get_scheme));
var _ORIGIN_DEFAULT_PORTS = rt91({ "ftp": 21, "http": 80, "https": 443, "ws": 80, "wss": 443 });
var Origin = rt20("Origin", [rt108], {
  __module__: __name__20,
  get __init__() {
    return rt25(this, function(self, url) {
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
            }
          }
        }
      } else {
      }
      if (!rt19(rt101, null, url, URL2)) {
        var url = rt19(URL2, null, url);
      }
      if (url.is_relative_url) {
        var __except0__ = rt19(rt12, null, "URL must be absolute to have an origin");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var host = url.host;
      if (rt40(":", host)) {
        var host = rt19(canonical_ipv6, null, host);
      }
      var port = url.port;
      if (port === null) {
        var port = (function() {
          var __accu0__ = _ORIGIN_DEFAULT_PORTS;
          return rt19(__accu0__.py_get, __accu0__, url.scheme);
        })();
      }
      self.scheme = url.scheme;
      self.host = host;
      self.port = port;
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
      return rt19(rt101, null, other, Origin) && rt22(self.scheme, other.scheme) && rt22(self.host, other.host) && rt22(self.port, other.port);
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
      return !(function() {
        var __accu0__ = self;
        return rt19(__accu0__.__eq__, __accu0__, other);
      })();
    });
  }
});
var _display_labels_24 = function(ascii_host, prior_host) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "ascii_host":
            var ascii_host = __allkwargs0__[__attrib0__];
            break;
          case "prior_host":
            var prior_host = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  const labels = ascii_host.split(".");
  const prior = typeof prior_host === "string" ? prior_host.split(".") : [];
  function canonical(s, label) {
    if (!s || s === label || /[.\u0000-\u0020\u007f]/u.test(s)) return false;
    try {
      const parsed = new globalThis.URL("http://" + s + ".example/");
      return parsed.hostname === label + ".example" && !parsed.username && !parsed.password && !parsed.port && parsed.pathname === "/" && !parsed.search && !parsed.hash;
    } catch {
      return false;
    }
  }
  function expand(label, j2) {
    if (!label.startsWith("xn--") || label.length > 63 || !/^xn--[a-z0-9-]+$/.test(label)) return label;
    if (prior.length === labels.length && canonical(prior[j2], label)) return prior[j2];
    const input = label.slice(4);
    const last = input.lastIndexOf("-");
    const out = last > 0 ? Array.from(input.slice(0, last), (c) => c.codePointAt(0)) : [];
    let p = last > 0 ? last + 1 : 0;
    let n = 128, i = 0, bias = 72;
    while (p < input.length) {
      const old = i;
      let weight = 1;
      for (let k = 36; ; k += 36) {
        if (p >= input.length) return label;
        const c = input.charCodeAt(p++);
        const d = c >= 97 && c <= 122 ? c - 97 : c >= 48 && c <= 57 ? c - 22 : 36;
        if (d >= 36) return label;
        i += d * weight;
        if (!Number.isSafeInteger(i)) return label;
        const t = Math.min(26, Math.max(1, k - bias));
        if (d < t) break;
        weight *= 36 - t;
        if (!Number.isSafeInteger(weight)) return label;
      }
      const size = out.length + 1;
      let delta = Math.floor((i - old) / (old === 0 ? 700 : 2));
      delta += Math.floor(delta / size);
      let offset = 0;
      while (delta > 455) {
        delta = Math.floor(delta / 35);
        offset += 36;
      }
      bias = offset + Math.floor(36 * delta / (delta + 38));
      n += Math.floor(i / size);
      if (n > 1114111 || n >= 55296 && n <= 57343) return label;
      i %= size;
      out.splice(i, 0, n);
      i++;
    }
    const decoded = String.fromCodePoint(...out);
    return canonical(decoded, label) ? decoded : label;
  }
  return labels.map(expand).join(".");
  return prior_host;
};

// __target__/request_core.js
var __name__21 = "request_core";
var encode_multipart_data = function(data, files, boundary) {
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
          case "data":
            var data = __allkwargs0__[__attrib0__];
            break;
          case "files":
            var files = __allkwargs0__[__attrib0__];
            break;
          case "boundary":
            var boundary = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var multipart = rt19(MultipartStream, null, data, files, boundary);
  return rt129([(function() {
    var __accu0__ = multipart;
    return rt19(__accu0__.get_headers, __accu0__);
  })(), rt19(ByteStream, null, (function() {
    var __accu0__ = multipart;
    return rt19(__accu0__.read, __accu0__);
  })())]);
};
var host_header = function(url) {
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
  var netloc = rt19(decode_header, null, url.netloc, "ascii");
  if ((function() {
    var __accu0__ = netloc;
    return rt19(__accu0__.startswith, __accu0__, "[");
  })()) {
    var __left0__ = rt19(partition, null, netloc, "]");
    var host = __left0__[0];
    var bracket = __left0__[1];
    var port = __left0__[2];
    var host = rt27(rt19(partition, null, host, "%"), 0);
    var netloc = rt17(rt17(host, bracket), port);
  }
  return rt19(encode_header, null, netloc, "ascii");
};
var primitive_value_to_str3 = function(value) {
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
  if (value === true) {
    return "true";
  } else if (value === false) {
    return "false";
  } else if (value === null) {
    return "";
  }
  return rt19(rt127, null, value);
};
var SyncByteStream=rt20("SyncByteStream",[rt108],{
  [Symbol.iterator](){return this.__iter__()},
  get __iter__(){return rt25(this,()=>{throw new TypeError("Implement __iter__")})},
  get close(){return rt25(this,()=>null)}
 });
 var AsyncByteStream=rt20("AsyncByteStream",[rt108],{
  [Symbol.asyncIterator](){return this.__aiter__()},
  get __aiter__(){return rt25(this,()=>{throw new TypeError("Implement __aiter__")})},
  get aclose(){return rt25(this,async()=>null)}
 });
 var ByteStream = rt20("ByteStream", [AsyncByteStream,SyncByteStream], {
  __module__: __name__21,
  get __init__() {
    return rt25(this, function(self, stream) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._stream = stream;
      self[Symbol.iterator]=function*(){yield self._stream};
      self[Symbol.asyncIterator]=async function*(){yield self._stream};
      Object.defineProperty(self,"__iter__",{value:self[Symbol.iterator]});
      Object.defineProperty(self,"__aiter__",{value:self[Symbol.asyncIterator]});
    });
  }
});
var encode_content = function(content) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "content":
            var content = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(is_bytes, null, content) || rt19(rt101, null, content, rt127)) {
    var body = rt19(rt101, null, content, rt127) ? rt19(encode_header, null, content, "utf-8") : content;
    var content_length = rt19(rt103, null, body);
    var headers = rt30(rt19(rt103, null, body), 0) ? rt91({ "Content-Length": rt19(rt127, null, content_length) }) : rt91({});
    return rt129([headers, rt19(ByteStream, null, body)]);
  }
  var __except0__ = rt19(rt8, null, "Streaming is pending");
  __except0__.__cause__ = null;
  throw __except0__;
};
var encode_urlencoded_data = function(data) {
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
  var plain_data = [];
  var __iterable0__ = (function() {
    var __accu0__ = data;
    return rt19(__accu0__.py_items, __accu0__);
  })();
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var __left0__ = rt27(__iterable0__, __index0__);
    var key = __left0__[0];
    var value = __left0__[1];
    if (rt19(rt101, null, value, rt129([rt104, rt129]))) {
      (function() {
        var __accu0__ = plain_data;
        return rt19(__accu0__.extend, __accu0__, (function() {
          var __accu1__ = [];
          var __iterable1__ = value;
          for (var __index1__ = 0; __index1__ < rt103(__iterable1__); __index1__++) {
            var item = rt27(__iterable1__, __index1__);
            (function() {
              var __accu2__ = __accu1__;
              return rt19(__accu2__.append, __accu2__, rt129([key, rt19(primitive_value_to_str3, null, item)]));
            })();
          }
          return __accu1__;
        })());
      })();
    } else {
      (function() {
        var __accu0__ = plain_data;
        return rt19(__accu0__.append, __accu0__, rt129([key, rt19(primitive_value_to_str3, null, value)]));
      })();
    }
  }
  var body = rt19(encode_header, null, rt19(urlencode, null, plain_data, rt50({ doseq: true })), "utf-8");
  var content_length = rt19(rt127, null, rt19(rt103, null, body));
  var content_type = "application/x-www-form-urlencoded";
  var headers = rt91({ "Content-Length": content_length, "Content-Type": content_type });
  return rt129([headers, rt19(ByteStream, null, body)]);
};
var encode_json = function(json) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "json":
            var json = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var body = rt19(encode_header, null, rt19(strict_json_dumps, null, json, true), "utf-8");
  var content_length = rt19(rt127, null, rt19(rt103, null, body));
  var content_type = "application/json";
  var headers = rt91({ "Content-Length": content_length, "Content-Type": content_type });
  return rt129([headers, rt19(ByteStream, null, body)]);
};
var encode_request = function(content, data, files, json, boundary) {
  if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
    ;
    var content = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
  }
  ;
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
          case "content":
            var content = __allkwargs0__[__attrib0__];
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
          case "boundary":
            var boundary = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (data !== null && !rt19(rt101, null, data, rt91)) {
    var message = "Use 'content=<...>' to upload raw bytes/text content.";
    return rt19(encode_content, null, data);
  }
  if (content !== null) {
    return rt19(encode_content, null, content);
  } else if (rt19(has_data, null, files)) {
    return rt19(encode_multipart_data, null, data || rt91({}), files, boundary);
  } else if (rt19(has_data, null, data)) {
    return rt19(encode_urlencoded_data, null, data);
  } else if (json !== null) {
    return rt19(encode_json, null, json);
  }
  return rt129([rt91({}), rt19(ByteStream, null, rt19(rt87, null, []))]);
};
var Request = rt20("Request", [rt108], {
  get aread(){return rt25(this,async function(self){return self.read()})},
  __module__: __name__21,
  get __init__() {
    return rt25(this, function(self, method, url) {
      var params = null;
      var headers = null;
      var cookies = null;
      var content = null;
      var data = null;
      var files = null;
      var json = null;
      var stream = null;
      var extensions = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (stream !== null) {
        var __except0__ = rt19(rt8, null, "Streaming is pending Step 23");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      self.method = (function() {
        var __accu0__ = method;
        return rt19(__accu0__.upper, __accu0__);
      })();
      self.url = params === null ? rt19(URL2, null, url) : rt19(URL2, null, url, rt50({ params }));
      self.headers = rt19(Headers2, null, headers);
      self.extensions = extensions === null ? rt91({}) : rt19(rt91, null, extensions);
      var __left0__ = rt19(encode_request, null, rt50({ content, data, files, json }));
      var default_headers = __left0__[0];
      var body_stream = __left0__[1];
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__._prepare, __accu0__, default_headers);
      })();
      self.stream = body_stream;
      (function() {
        var __accu0__ = self;
        return rt19(__accu0__.read, __accu0__);
      })();
      if (cookies !== null) {
        var jar = rt19(bind_cookies, null, rt19(Cookies2, null, cookies).jar, self.url.host);
        rt19(apply_cookie_header, null, jar, self.headers, self.url.host, self.url.path, self.url.scheme);
      }
    });
  },
  get _prepare() {
    return rt25(this, function(self, default_headers) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "default_headers":
                var default_headers = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __iterable0__ = (function() {
        var __accu0__ = default_headers;
        return rt19(__accu0__.py_items, __accu0__);
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var __left0__ = rt27(__iterable0__, __index0__);
        var key = __left0__[0];
        var value = __left0__[1];
        if (rt22((function() {
          var __accu0__ = key;
          return rt19(__accu0__.lower, __accu0__);
        })(), "content-length") && rt40("Transfer-Encoding", self.headers)) {
          continue;
        }
        if (rt22((function() {
          var __accu0__ = key;
          return rt19(__accu0__.lower, __accu0__);
        })(), "transfer-encoding") && rt40("Content-Length", self.headers)) {
          continue;
        }
        (function() {
          var __accu0__ = self.headers;
          return rt19(__accu0__.py_setdefault, __accu0__, key, value);
        })();
      }
      var auto_headers = [];
      var has_host = rt40("Host", self.headers);
      var has_content_length = rt40("Content-Length", self.headers) || rt40("Transfer-Encoding", self.headers);
      if (!has_host && self.url.host) {
        (function() {
          var __accu0__ = auto_headers;
          return rt19(__accu0__.append, __accu0__, rt129([rt19(rt87, null, [72, 111, 115, 116]), rt19(host_header, null, self.url)]));
        })();
      }
      if (!has_content_length && rt40(self.method, rt129(["POST", "PUT", "PATCH", "QUERY"]))) {
        (function() {
          var __accu0__ = auto_headers;
          return rt19(__accu0__.append, __accu0__, rt129([rt19(rt87, null, [67, 111, 110, 116, 101, 110, 116, 45, 76, 101, 110, 103, 116, 104]), rt19(rt87, null, [48])]));
        })();
      }
      self.headers = rt19(Headers2, null, rt17(auto_headers, self.headers.raw));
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
      if (!rt19(rt97, null, self, "_content")) {
        var __except0__ = rt19(RequestNotRead, null);
        __except0__.__cause__ = null;
        throw __except0__;
      }
      return self._content;
    });
  },
  get read() {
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
      if (!rt19(rt97, null, self, "_content")) {
        self._content = self.stream._stream;
      }
      return self._content;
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
      var class_name = self.__class__.__name__;
      var url = rt19(rt127, null, self.url);
      return "<{}({}, {})>".format(class_name, self.method, url);
    });
  }
});
Object.defineProperty(Request, "content", rt113.call(Request, Request._get_content));

// __target__/models_core.js
var Response2 = Response;

// __target__/transport_core.js
var send_prepared = async function(request3, timeout, follow_redirects) {
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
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
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  const lazy=sxLazyBodies.get(request3);
  if(lazy){
   if(lazy.used)throw rt19(StreamConsumed,null);
   lazy.used=true;
  }
  var body = lazy?new Uint8Array(0):request3.content;
  if (rt40(request3.method, rt129(["GET", "HEAD"]))) {
    if (rt22(rt19(rt103, null, body), 0)) {
      var body = null;
    }
  }
  try {
    var raw = await rt19(send_request, null, request3.method, rt19(rt127, null, request3.url), rt50({ sxConfig: request3[sxKey], headers: (function() {
      var __accu0__ = request3.headers;
      return rt19(__accu0__.multi_items, __accu0__);
    })(), body, timeout, follow_redirects }));
  } catch (__except0__) {
    if (rt101(__except0__, NetworkTimeout)) {
      var error = __except0__;
      var __except1__ = rt19(TimeoutException, null, rt19(rt127, null, error), rt50({ request: request3 }));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkInvalidURL)) {
      var error = __except0__;
      var __except1__ = rt19(InvalidURL, null, rt19(rt127, null, error));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkUnsupportedBody)) {
      var error = __except0__;
      var __except1__ = rt19(LocalProtocolError, null, rt19(rt127, null, error), rt50({ request: request3 }));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkCancelled)) {
      var error = __except0__;
      var __except1__ = rt19(RequestError, null, rt19(rt127, null, error), rt50({ request: request3 }));
      __except1__.__cause__ = null;
      throw __except1__;
    } else if (rt101(__except0__, NetworkError2)) {
      var error = __except0__;
      var __except1__ = rt19(NetworkError, null, rt19(rt127, null, error), rt50({ request: request3 }));
      __except1__.__cause__ = null;
      throw __except1__;
    } else {
      throw __except0__;
    }
  }
  var response = rt19(Response2, null, raw.status_code, rt50({ headers: raw.headers, content: raw.content, request: request3, transport_decoded: true }));
  response.transport_metadata = rt91({ "elapsed_ms": raw.elapsed_ms, "redirected": raw.redirected, "already_decoded": raw.already_decoded, "omitted_headers": raw.omitted_headers, "final_url": raw.url });
  const enriched=sxResponse(response,raw);
  if(raw.sxBody && !raw.sxConfig.live)await enriched.read();
  return enriched;
};

// __target__/base_client.js
var __name__22 = "base_client";
var path_has_slash = function(raw_value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "raw_value":
            var raw_value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (typeof raw_value === "string") {
    return raw_value.endsWith("/");
  }
  return raw_value.length > 0 && raw_value[raw_value.length - 1] === 47;
};
var append_path_slash = function(raw_value) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "raw_value":
            var raw_value = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (typeof raw_value === "string") {
    return raw_value + "/";
  }
  const output = new Uint8Array(raw_value.length + 1);
  output.set(raw_value);
  output[raw_value.length] = 47;
  return output;
};
var merge_raw_paths = function(base_path, extra_path) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "base_path":
            var base_path = __allkwargs0__[__attrib0__];
            break;
          case "extra_path":
            var extra_path = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (typeof base_path === "string") {
    return base_path + extra_path.replace(/^\/+/, "");
  }
  let start = 0;
  while (start < extra_path.length && extra_path[start] === 47) {
    start++;
  }
  const output = new Uint8Array(
    base_path.length + extra_path.length - start
  );
  output.set(base_path);
  output.set(extra_path.slice(start), base_path.length);
  return output;
};
var BaseClient = rt20("BaseClient", [rt108], {
  __module__: __name__22,
  get __init__() {
    return rt25(this, function(self, base_url, headers, params, cookies, timeout) {
      if (typeof base_url == "undefined" || base_url != null && base_url.hasOwnProperty("__kwargtrans__")) {
        ;
        var base_url = "";
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = 5;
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
              case "base_url":
                var base_url = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._base_url = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._enforce_trailing_slash, __accu0__, rt19(URL2, null, base_url));
      })();
      self._headers = rt19(Headers2, null, headers);
      self._params = rt19(QueryParams, null, params);
      self._cookies = rt19(Cookies2, null, cookies);
      self._timeout = rt19(Timeout, null, timeout);
    });
  },
  get _get_base_url() {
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
      return self._base_url;
    });
  },
  get _get_headers() {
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
      return self._headers;
    });
  },
  get _get_params() {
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
      return self._params;
    });
  },
  get _get_cookies() {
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
      return self._cookies;
    });
  },
  get _enforce_trailing_slash() {
    return rt25(this, function(self, url) {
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
            }
          }
        }
      } else {
      }
      if (rt19(path_has_slash, null, url.raw_path)) {
        return url;
      }
      return (function() {
        var __accu0__ = url;
        return rt19(__accu0__.copy_with, __accu0__, rt50({ raw_path: rt19(append_path_slash, null, url.raw_path) }));
      })();
    });
  },
  get _merge_url() {
    return rt25(this, function(self, url) {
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
            }
          }
        }
      } else {
      }
      var merge_url = rt19(URL2, null, url);
      if (merge_url.is_relative_url) {
        var merge_raw_path = rt19(merge_raw_paths, null, self.base_url.raw_path, merge_url.raw_path);
        return (function() {
          var __accu0__ = self.base_url;
          return rt19(__accu0__.copy_with, __accu0__, rt50({ raw_path: merge_raw_path }));
        })();
      }
      return merge_url;
    });
  },
  get _merge_headers() {
    return rt25(this, function(self, headers) {
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (headers === null) {
        return self.headers;
      }
      var merged_headers = rt19(Headers2, null, self.headers);
      (function() {
        var __accu0__ = merged_headers;
        return rt19(__accu0__.py_update, __accu0__, headers);
      })();
      return merged_headers;
    });
  },
  get _merge_cookies() {
    return rt25(this, function(self, cookies) {
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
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
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (cookies === null || rt22(rt19(rt103, null, cookies), 0)) {
        return self.cookies;
      }
      var merged_cookies = rt19(Cookies2, null, self.cookies);
      (function() {
        var __accu0__ = merged_cookies;
        return rt19(__accu0__.py_update, __accu0__, cookies);
      })();
      return merged_cookies;
    });
  },
  get _merge_queryparams() {
    return rt25(this, function(self, params) {
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (params !== null && rt30(rt19(rt103, null, params), 0) || rt30(rt19(rt103, null, self.params), 0)) {
        var merged_queryparams = rt19(QueryParams, null, self.params);
        return (function() {
          var __accu0__ = merged_queryparams;
          return rt19(__accu0__.merge, __accu0__, params);
        })();
      }
      return params;
    });
  },
  get _get_timeout() {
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
      return self._timeout;
    });
  },
  get build_request() {
    return rt25(this, function(self, method, url, content, data, files, json, params, headers, cookies, timeout, extensions) {
      if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
        ;
        var content = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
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
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var url = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._merge_url, __accu0__, url);
      })();
      var headers = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._merge_headers, __accu0__, headers);
      })();
      var cookies = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._merge_cookies, __accu0__, cookies);
      })();
      var params = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._merge_queryparams, __accu0__, params);
      })();
      var extensions = extensions === null ? rt91({}) : extensions;
      if (!rt40("timeout", extensions)) {
        var timeout = rt19(rt101, null, timeout, UseClientDefault) ? self.timeout : rt19(Timeout, null, timeout);
        var extensions = rt19(rt91, null, extensions);
        rt67(extensions, "timeout", (function() {
          var __accu0__ = timeout;
          return rt19(__accu0__.as_dict, __accu0__);
        })());
      }
      return rt19(Request, null, method, url, rt50({ content, data, files, json, params, headers, cookies, extensions }));
    });
  },
  get _set_timeout() {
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
      if (!rt40("timeout", request3.extensions)) {
        var timeout = rt19(rt101, null, self.timeout, UseClientDefault) ? self.timeout : rt19(Timeout, null, self.timeout);
        request3.extensions = rt19(rt91, null, request3.extensions);
        rt67(request3.extensions, "timeout", (function() {
          var __accu0__ = timeout;
          return rt19(__accu0__.as_dict, __accu0__);
        })());
      }
    });
  }
});
Object.defineProperty(BaseClient, "timeout", rt113.call(BaseClient, BaseClient._get_timeout));
Object.defineProperty(BaseClient, "cookies", rt113.call(BaseClient, BaseClient._get_cookies));
Object.defineProperty(BaseClient, "params", rt113.call(BaseClient, BaseClient._get_params));
Object.defineProperty(BaseClient, "headers", rt113.call(BaseClient, BaseClient._get_headers));
Object.defineProperty(BaseClient, "base_url", rt113.call(BaseClient, BaseClient._get_base_url));

// __target__/network_client.js
var __name__23 = "network_client";
var NetworkClient = rt20("NetworkClient", [BaseClient], {
  __module__: __name__23,
  get _network_timeout() {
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
        return rt19(__accu0__._set_timeout, __accu0__, request3);
      })();
      var config = rt27(request3.extensions, "timeout");
      return (function() {
        var __accu0__ = config;
        return rt19(__accu0__.py_get, __accu0__, "read");
      })();
    });
  },
  get _send_single_request() {
    return rt25(this, async function(self, request3, follow_redirects) {
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = false;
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
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var timeout = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._network_timeout, __accu0__, request3);
      })();
      if(self._sxMock)return await sxMockSend(self,request3);
      var response = await rt19(send_prepared, null, request3, rt50({ timeout, follow_redirects }));
      return response;
    });
  }
});

// __target__/generator_compat.js
var generator_next = function(flow) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "flow":
            var flow = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = null;
  var finished = false;
  const step = flow.next();
  result = step.value;
  finished = step.done;
  if (finished) {
    var __except0__ = rt19(rt10, null);
    __except0__.__cause__ = null;
    throw __except0__;
  }
  return result;
};
var generator_send = function(flow, response) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "flow":
            var flow = __allkwargs0__[__attrib0__];
            break;
          case "response":
            var response = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var result = null;
  var finished = false;
  const step = flow.next(response);
  result = step.value;
  finished = step.done;
  if (finished) {
    var __except0__ = rt19(rt10, null);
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
  return rt19(encode_header, null, value, "utf-8");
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
var __name__24 = "hashlib_compat";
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
  __module__: __name__24,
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
var __name__25 = "digest_compat";
var ThreadLocal = rt20("ThreadLocal", [rt108], {
  __module__: __name__25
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
  var quote3 = __left0__;
  var __iterable0__ = s;
  for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
    var cur = rt27(__iterable0__, __index0__);
    if (escape) {
      var part = rt19(rt32, null, part, cur);
      var escape = false;
      continue;
    }
    if (quote3) {
      if (rt22(cur, "\\")) {
        var escape = true;
        continue;
      } else if (rt22(cur, '"')) {
        var quote3 = false;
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
      var quote3 = true;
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

// __target__/auth_core.js
var __name__26 = "auth_core";
var Auth = rt20("Auth", [rt108], {

  get sync_auth_flow(){return rt25(this,(self,req)=>sxFlowMethods(sxSyncFlow(self,req),false))},
  get async_auth_flow(){return rt25(this,(self,req)=>sxFlowMethods(sxAsyncFlow(self,req),true))},
  __module__: __name__26,
  requires_request_body: false,
  requires_response_body: false,
  get auth_flow() {
    return rt25(this, function* (self, request3) {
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
      yield request3;
    });
  }
});
var FunctionAuth = rt20("FunctionAuth", [Auth], {
  __module__: __name__26,
  get __init__() {
    return rt25(this, function(self, func) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "func":
                var func = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self._func = func;
    });
  },
  get auth_flow() {
    return rt25(this, function* (self, request3) {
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
      yield (function() {
        var __accu0__ = self;
        return rt19(__accu0__._func, __accu0__, request3);
      })();
    });
  }
});
var BasicAuth = rt20("BasicAuth", [Auth], {
  __module__: __name__26,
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
      self._auth_header = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._build_auth_header, __accu0__, username, password);
      })();
    });
  },
  get auth_flow() {
    return rt25(this, function* (self, request3) {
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
      rt67(request3.headers, "Authorization", self._auth_header);
      yield request3;
    });
  },
  get _build_auth_header() {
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
      var userpass = rt19(join_bytes, null, rt19(rt87, null, [58]), rt129([rt19(to_bytes2, null, username), rt19(to_bytes2, null, password)]));
      var token = rt19(to_native_string, null, rt19(b64encode, null, userpass));
      return "Basic {}".format(token);
    });
  }
});

// __target__/digest_core.js
var __name__27 = "digest_core";
var strip_digest_quotes = function(value) {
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
  var start = 0;
  var end = rt19(rt103, null, value);
  while (rt53(start, end) && rt22(rt27(value, start), '"')) {
    var start = rt19(rt32, null, start, 1);
  }
  while (rt30(end, start) && rt22(rt27(value, rt72(end, 1)), '"')) {
    var end = rt19(rt45, null, end, 1);
  }
  return rt28(value, start, end, 1);
};
var to_str = function(value) {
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
  return rt19(decode_header, null, value, "utf-8");
};
var _DigestAuthChallenge = rt20("_DigestAuthChallenge", [rt108], {
  __module__: __name__27,
  get __init__() {
    return rt25(this, function(self, realm, nonce, algorithm, opaque, qop) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "realm":
                var realm = __allkwargs0__[__attrib0__];
                break;
              case "nonce":
                var nonce = __allkwargs0__[__attrib0__];
                break;
              case "algorithm":
                var algorithm = __allkwargs0__[__attrib0__];
                break;
              case "opaque":
                var opaque = __allkwargs0__[__attrib0__];
                break;
              case "qop":
                var qop = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      self.realm = realm;
      self.nonce = nonce;
      self.algorithm = algorithm;
      self.opaque = opaque;
      self.qop = qop;
    });
  }
});
var DigestAuth = rt20("DigestAuth", [Auth], {
  __module__: __name__27,
  _ALGORITHM_TO_HASH_NAME: rt91({ "MD5": "md5", "MD5-SESS": "md5", "SHA": "sha1", "SHA-SESS": "sha1", "SHA-256": "sha256", "SHA-256-SESS": "sha256", "SHA-512": "sha512", "SHA-512-SESS": "sha512" }),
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
      self._username = rt19(to_bytes2, null, username);
      self._password = rt19(to_bytes2, null, password);
      self._last_challenge = null;
      self._nonce_count = 1;
    });
  },
  get auth_flow() {
    return rt25(this, function* (self, request3) {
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
      if (self._last_challenge) {
        rt67(request3.headers, "Authorization", (function() {
          var __accu0__ = self;
          return rt19(__accu0__._build_auth_header, __accu0__, request3, self._last_challenge);
        })());
      }
      var response = yield request3;
      if (rt59(response.status_code, 401) || !rt40("www-authenticate", response.headers)) {
        return;
      }
      var __break0__ = false;
      var __iterable0__ = (function() {
        var __accu0__ = response.headers;
        return rt19(__accu0__.get_list, __accu0__, "www-authenticate");
      })();
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var auth_header = rt27(__iterable0__, __index0__);
        if ((function() {
          var __accu0__ = (function() {
            var __accu1__ = auth_header;
            return rt19(__accu1__.lower, __accu1__);
          })();
          return rt19(__accu0__.startswith, __accu0__, "digest ");
        })()) {
          __break0__ = true;
          break;
        }
      }
      if (!__break0__) {
        return;
      }
      if (response._request !== null && rt59(response._request.url.origin, request3.url.origin)) {
        return;
      }
      self._last_challenge = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._parse_challenge, __accu0__, request3, response, auth_header);
      })();
      self._nonce_count = 1;
      rt67(request3.headers, "Authorization", (function() {
        var __accu0__ = self;
        return rt19(__accu0__._build_auth_header, __accu0__, request3, self._last_challenge);
      })());
      if (false) {
        (function() {
          var __accu0__ = rt19(Cookies, null, response.cookies);
          return rt19(__accu0__.set_cookie_header, __accu0__, rt50({ request: request3 }));
        })();
      }
      yield request3;
    });
  },
  get _parse_challenge() {
    return rt25(this, function(self, request3, response, auth_header) {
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
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
              case "auth_header":
                var auth_header = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var __left0__ = rt19(partition, null, auth_header, " ");
      var scheme = __left0__[0];
      var _2 = __left0__[1];
      var fields = __left0__[2];
      rt83(rt22((function() {
        var __accu0__ = scheme;
        return rt19(__accu0__.lower, __accu0__);
      })(), "digest"));
      var header_dict = rt91({});
      var __iterable0__ = rt19(parse_http_list, null, fields);
      for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
        var field = rt27(__iterable0__, __index0__);
        var __left0__ = (function() {
          var __accu0__ = (function() {
            var __accu1__ = field;
            return rt19(__accu1__.strip, __accu1__);
          })();
          return rt19(__accu0__.py_split, __accu0__, "=", 1);
        })();
        var key = __left0__[0];
        var value = __left0__[1];
        rt67(header_dict, (function() {
          var __accu0__ = (function() {
            var __accu1__ = key;
            return rt19(__accu1__.strip, __accu1__);
          })();
          return rt19(__accu0__.lower, __accu0__);
        })(), rt19(strip_digest_quotes, null, (function() {
          var __accu0__ = value;
          return rt19(__accu0__.strip, __accu0__);
        })()));
      }
      try {
        if (!rt40("realm", (function() {
          var __accu0__ = header_dict;
          return rt19(__accu0__.py_keys, __accu0__);
        })()) || !rt40("nonce", (function() {
          var __accu0__ = header_dict;
          return rt19(__accu0__.py_keys, __accu0__);
        })())) {
          var __except0__ = rt19(rt7, null, "Missing digest challenge field");
          __except0__.__cause__ = null;
          throw __except0__;
        }
        var realm = rt19(to_bytes2, null, rt27(header_dict, "realm"));
        var nonce = rt19(to_bytes2, null, rt27(header_dict, "nonce"));
        var algorithm = (function() {
          var __accu0__ = header_dict;
          return rt19(__accu0__.py_get, __accu0__, "algorithm", "MD5");
        })();
        var opaque = rt40("opaque", (function() {
          var __accu0__ = header_dict;
          return rt19(__accu0__.py_keys, __accu0__);
        })()) ? rt19(to_bytes2, null, rt27(header_dict, "opaque")) : null;
        var qop = rt40("qop", (function() {
          var __accu0__ = header_dict;
          return rt19(__accu0__.py_keys, __accu0__);
        })()) ? rt19(to_bytes2, null, rt27(header_dict, "qop")) : null;
        return rt19(_DigestAuthChallenge, null, realm, nonce, algorithm, opaque, qop);
      } catch (__except0__2) {
        if (rt101(__except0__2, rt7)) {
          var exc = __except0__2;
          var message = "Malformed Digest WWW-Authenticate header";
          var __except1__ = rt19(ProtocolError, null, message, rt50({ request: request3 }));
          __except1__.__cause__ = exc;
          throw __except1__;
        } else {
          throw __except0__2;
        }
      }
    });
  },
  get _build_auth_header() {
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
      try {
        var hash_func = rt19(rt96, null, hashlib_compat_exports, rt27(self._ALGORITHM_TO_HASH_NAME, (function() {
          var __accu0__ = challenge.algorithm;
          return rt19(__accu0__.upper, __accu0__);
        })()));
      } catch (__except0__) {
        if (rt101(__except0__, rt129([rt7, rt1]))) {
          var exc = __except0__;
          var message = "Unsupported digest auth algorithm {}".format(challenge.algorithm);
          var __except1__ = rt19(ProtocolError, null, message, rt50({ request: request3 }));
          __except1__.__cause__ = exc;
          throw __except1__;
        } else {
          throw __except0__;
        }
      }
      var digest = function(data) {
        if (arguments.length) {
          var __ilastarg0__2 = arguments.length - 1;
          if (arguments[__ilastarg0__2] && arguments[__ilastarg0__2].hasOwnProperty("__kwargtrans__")) {
            var __allkwargs0__2 = arguments[__ilastarg0__2--];
            for (var __attrib0__2 in __allkwargs0__2) {
              switch (__attrib0__2) {
                case "data":
                  var data = __allkwargs0__2[__attrib0__2];
                  break;
              }
            }
          }
        } else {
        }
        return rt19(to_bytes2, null, (function() {
          var __accu0__ = rt19(hash_func, null, data);
          return rt19(__accu0__.hexdigest, __accu0__);
        })());
      };
      var A1 = rt19(join_bytes, null, rt19(rt87, null, [58]), rt129([self._username, challenge.realm, self._password]));
      var path = request3.url.raw_path;
      var A2 = rt19(join_bytes, null, rt19(rt87, null, [58]), rt129([rt19(to_bytes2, null, request3.method), path]));
      var HA2 = rt19(digest, null, A2);
      var nc_value = rt19(to_bytes2, null, rt19(nonce_hex, null, self._nonce_count));
      var cnonce = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._get_client_nonce, __accu0__, self._nonce_count, challenge.nonce);
      })();
      self._nonce_count = rt19(rt32, null, self._nonce_count, 1);
      var HA1 = rt19(digest, null, A1);
      if ((function() {
        var __accu0__ = (function() {
          var __accu1__ = challenge.algorithm;
          return rt19(__accu1__.lower, __accu1__);
        })();
        return rt19(__accu0__.endswith, __accu0__, "-sess");
      })()) {
        var HA1 = rt19(digest, null, rt19(join_bytes, null, rt19(rt87, null, [58]), rt129([HA1, challenge.nonce, cnonce])));
      }
      var qop = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._resolve_qop, __accu0__, challenge.qop, rt50({ request: request3 }));
      })();
      if (qop === null) {
        var digest_data = [HA1, challenge.nonce, HA2];
      } else {
        var digest_data = [HA1, challenge.nonce, nc_value, cnonce, qop, HA2];
      }
      var format_args = rt91({ "username": self._username, "realm": challenge.realm, "nonce": challenge.nonce, "uri": path, "response": rt19(digest, null, rt19(join_bytes, null, rt19(rt87, null, [58]), digest_data)), "algorithm": rt19(to_bytes2, null, challenge.algorithm) });
      if (challenge.opaque) {
        rt67(format_args, "opaque", challenge.opaque);
      }
      if (qop) {
        rt67(format_args, "qop", rt19(rt87, null, [97, 117, 116, 104]));
        rt67(format_args, "nc", nc_value);
        rt67(format_args, "cnonce", cnonce);
      }
      return rt17("Digest ", (function() {
        var __accu0__ = self;
        return rt19(__accu0__._get_header_value, __accu0__, format_args);
      })());
    });
  },
  get _get_client_nonce() {
    return rt25(this, function(self, nonce_count, nonce) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "nonce_count":
                var nonce_count = __allkwargs0__[__attrib0__];
                break;
              case "nonce":
                var nonce = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return rt19(to_bytes2, null, rt19(client_nonce, null, nonce_count, nonce));
    });
  },
  get _get_header_value() {
    return rt25(this, function(self, header_fields) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "header_fields":
                var header_fields = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var non_quoted = rt129(["algorithm", "qop", "nc"]);
      var parts = [];
      var fields = rt19(rt104, null, (function() {
        var __accu0__ = header_fields;
        return rt19(__accu0__.py_keys, __accu0__);
      })());
      for (var index = 0; index < rt19(rt103, null, fields); index++) {
        var field = rt27(fields, index);
        var value = rt19(to_str, null, rt27(header_fields, field));
        if (rt40(field, non_quoted)) {
          (function() {
            var __accu0__ = parts;
            return rt19(__accu0__.append, __accu0__, rt17(rt17(field, "="), value));
          })();
        } else {
          (function() {
            var __accu0__ = parts;
            return rt19(__accu0__.append, __accu0__, rt17(rt17(rt17(field, '="'), value), '"'));
          })();
        }
      }
      return (function() {
        var __accu0__ = ", ";
        return rt19(__accu0__.join, __accu0__, parts);
      })();
    });
  },
  get _resolve_qop() {
    return rt25(this, function(self, qop, request3) {
      if (arguments.length) {
        var __ilastarg0__ = arguments.length - 1;
        if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
          var __allkwargs0__ = arguments[__ilastarg0__--];
          for (var __attrib0__ in __allkwargs0__) {
            switch (__attrib0__) {
              case "self":
                var self = __allkwargs0__[__attrib0__];
                break;
              case "qop":
                var qop = __allkwargs0__[__attrib0__];
                break;
              case "request":
                var request3 = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (qop === null) {
        return null;
      }
      var qop_text = rt19(to_str, null, qop);
      var parts = (function() {
        var __accu0__ = qop_text;
        return rt19(__accu0__.py_split, __accu0__, ",");
      })();
      var auth_int = false;
      for (var index = 0; index < rt19(rt103, null, parts); index++) {
        var item = (function() {
          var __accu0__ = rt27(parts, index);
          return rt19(__accu0__.strip, __accu0__);
        })();
        if (rt22(item, "auth")) {
          return rt19(to_bytes2, null, "auth");
        }
        if (rt22(item, "auth-int")) {
          var auth_int = true;
        }
      }
      if (auth_int && rt22(rt19(rt103, null, parts), 1)) {
        var __except0__ = rt19(rt8, null, "Digest auth-int support is not yet implemented");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var __except0__ = rt19(ProtocolError, null, rt17("Unexpected digest qop: ", qop_text), rt50({ request: request3 }));
      __except0__.__cause__ = null;
      throw __except0__;
    });
  }
});

// __target__/client_core.js
var __name__28 = "client_core";
var node_manual = function() {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
      }
    }
  } else {
  }
  return typeof process !== "undefined" && process.release?.name === "node" && typeof window === "undefined";
  return false;
};
var equal_origin = function(left_url, right_url) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "left_url":
            var left_url = __allkwargs0__[__attrib0__];
            break;
          case "right_url":
            var right_url = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var left = left_url.origin;
  var right = right_url.origin;
  return rt22(left.scheme, right.scheme) && rt22(left.host, right.host) && rt22(left.port, right.port);
};
var drop_header = function(hdrs, field) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "hdrs":
            var hdrs = __allkwargs0__[__attrib0__];
            break;
          case "field":
            var field = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt40(field, hdrs)) {
    (function() {
      var __accu0__ = hdrs;
      return rt19(__accu0__.__delitem__, __accu0__, field);
    })();
  }
};
var check_digest_scope = function(handler, target_url) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "handler":
            var handler = __allkwargs0__[__attrib0__];
            break;
          case "target_url":
            var target_url = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (rt19(rt101, null, handler, DigestAuth)) {
    if (!rt19(rt97, null, handler, "_port_digest_origin")) {
      handler._port_digest_origin = target_url;
    } else if (!rt19(equal_origin, null, handler._port_digest_origin, target_url)) {
      var __except0__ = rt19(rt12, null, "Use a separate DigestAuth for each origin");
      __except0__.__cause__ = null;
      throw __except0__;
    }
  }
};
var _is_https_redirect = function(url, location) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "url":
            var url = __allkwargs0__[__attrib0__];
            break;
          case "location":
            var location = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  var origin = url.origin;
  var location_origin = location.origin;
  return rt22(origin.host, location_origin.host) && rt22(origin.scheme, "http") && rt22(origin.port, 80) && rt22(location_origin.scheme, "https") && rt22(location_origin.port, 443);
};
var AsyncClient = rt20("AsyncClient", [NetworkClient], {
  __module__: __name__28,
  get __init__() {
    return rt25(this, function(self, base_url, headers, params, cookies, timeout, follow_redirects, max_redirects, auth, event_hooks) {
      if (typeof base_url == "undefined" || base_url != null && base_url.hasOwnProperty("__kwargtrans__")) {
        ;
        var base_url = "";
      }
      ;
      if (typeof headers == "undefined" || headers != null && headers.hasOwnProperty("__kwargtrans__")) {
        ;
        var headers = null;
      }
      ;
      if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
        ;
        var params = null;
      }
      ;
      if (typeof cookies == "undefined" || cookies != null && cookies.hasOwnProperty("__kwargtrans__")) {
        ;
        var cookies = null;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = 5;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = false;
      }
      ;
      if (typeof max_redirects == "undefined" || max_redirects != null && max_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var max_redirects = 20;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = null;
      }
      ;
      if (typeof event_hooks == "undefined" || event_hooks != null && event_hooks.hasOwnProperty("__kwargtrans__")) {
        ;
        var event_hooks = null;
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
              case "base_url":
                var base_url = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "max_redirects":
                var max_redirects = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "event_hooks":
                var event_hooks = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      (function() {
        var __accu0__ = NetworkClient;
        return rt19(__accu0__.__init__, __accu0__, self, rt50({ base_url, headers, params, cookies, timeout }));
      })();
      self.follow_redirects = follow_redirects;
      self.max_redirects = max_redirects;
      self.auth = auth;
      self.event_hooks = event_hooks === null ? rt91({ "request": [], "response": [] }) : event_hooks;
      self._state = "UNOPENED";
    });
  },
  get _get_is_closed() {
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
      return rt22(self._state, "CLOSED");
    });
  },
  get aclose() {
    return rt25(this, async function(self) {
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
      self._state = "CLOSED";
    });
  },
  get __aenter__() {
    return rt25(this, async function(self) {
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
      if (rt59(self._state, "UNOPENED")) {
        var __except0__ = rt19(RuntimeError, null, "Client has already been opened or closed");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      self._state = "OPENED";
      return self;
    });
  },
  get __aexit__() {
    return rt25(this, async function(self, exc_type, exc_value, traceback) {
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
      await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.aclose, __accu0__);
      })();
    });
  },
  get request() {
    return rt25(this, async function(self, method, url, content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
      if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
        ;
        var content = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var request3 = (function() {
        var __accu0__ = self;
        return rt19(__accu0__.build_request, __accu0__, method, url, rt50({ content, data, files, json, params, headers, cookies, timeout, extensions }));
      })();
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.send, __accu0__, request3, rt50({ auth, follow_redirects }));
      })();
    });
  },
  get py_get() {
    return rt25(this, async function(self, url, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "GET", url, rt50({ params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get post() {
    return rt25(this, async function(self, url, content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
      if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
        ;
        var content = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "POST", url, rt50({ content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get put() {
    return rt25(this, async function(self, url, content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
      if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
        ;
        var content = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "PUT", url, rt50({ content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get patch() {
    return rt25(this, async function(self, url, content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
      if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
        ;
        var content = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "PATCH", url, rt50({ content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get delete() {
    return rt25(this, async function(self, url, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "DELETE", url, rt50({ params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get head() {
    return rt25(this, async function(self, url, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "HEAD", url, rt50({ params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get options() {
    return rt25(this, async function(self, url, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "OPTIONS", url, rt50({ params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get query() {
    return rt25(this, async function(self, url, content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions) {
      if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
        ;
        var content = null;
      }
      ;
      if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
        ;
        var data = null;
      }
      ;
      if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
        ;
        var files = null;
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
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
        ;
        var timeout = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof extensions == "undefined" || extensions != null && extensions.hasOwnProperty("__kwargtrans__")) {
        ;
        var extensions = null;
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
              case "content":
                var content = __allkwargs0__[__attrib0__];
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
              case "params":
                var params = __allkwargs0__[__attrib0__];
                break;
              case "headers":
                var headers = __allkwargs0__[__attrib0__];
                break;
              case "cookies":
                var cookies = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "timeout":
                var timeout = __allkwargs0__[__attrib0__];
                break;
              case "extensions":
                var extensions = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__.request, __accu0__, "QUERY", url, rt50({ content, data, files, json, params, headers, cookies, auth, follow_redirects, timeout, extensions }));
      })();
    });
  },
  get _build_auth() {
    return rt25(this, function(self, auth) {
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
            }
          }
        }
      } else {
      }
      if (auth === null) {
        return null;
      } else if (rt19(rt101, null, auth, rt129([rt129, rt104])) && rt22(rt19(rt103, null, auth), 2)) {
        return rt19(BasicAuth, null, rt50({ username: rt27(auth, 0), password: rt27(auth, 1) }));
      } else if (rt19(rt101, null, auth, Auth) || rt19(rt97, null, auth, "auth_flow")) {
        return auth;
      } else if (rt19(rt88, null, auth)) {
        return rt19(FunctionAuth, null, rt50({ func: auth }));
      } else {
        var __except0__ = rt19(rt114, null, 'Invalid "auth" argument: {}'.format(auth));
        __except0__.__cause__ = null;
        throw __except0__;
      }
    });
  },
  get _build_request_auth() {
    return rt25(this, function(self, request3, auth) {
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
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
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (auth === USE_CLIENT_DEFAULT) {
        var auth = self.auth;
      }
      var resolved = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._build_auth, __accu0__, auth);
      })();
      if (resolved !== null) {
        return resolved;
      }
      var username = request3.url.username;
      var password = request3.url.password;
      if (username || password) {
        request3.url = (function() {
          var __accu0__ = request3.url;
          return rt19(__accu0__.copy_with, __accu0__, rt50({ username: "", password: "" }));
        })();
        return rt19(BasicAuth, null, username, password);
      }
      return rt19(Auth, null);
    });
  },
  get send() {
    return rt25(this, async function(self, request3, stream, auth, follow_redirects) {
      if (typeof stream == "undefined" || stream != null && stream.hasOwnProperty("__kwargtrans__")) {
        ;
        var stream = false;
      }
      ;
      if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
        ;
        var auth = USE_CLIENT_DEFAULT;
      }
      ;
      if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
        ;
        var follow_redirects = USE_CLIENT_DEFAULT;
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
              case "stream":
                var stream = __allkwargs0__[__attrib0__];
                break;
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      if (self.is_closed) {
        var __except0__ = rt19(RuntimeError, null, "Cannot send a request after closing the client");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      request3[sxKey]=sxAttach(request3,stream);
      if (follow_redirects === USE_CLIENT_DEFAULT) {
        var follow_redirects = self.follow_redirects;
      }
      self._state = "OPENED";
      var resolved_auth = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._build_request_auth, __accu0__, request3, auth);
      })();
      return await (function() {
        var __accu0__ = self;
        return rt19(__accu0__._send_handling_auth, __accu0__, request3, resolved_auth, follow_redirects);
      })();
    });
  },
  get _build_redirect_request() {
    return rt25(this, function(self, request3, response) {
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
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var method = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._redirect_method, __accu0__, request3, response);
      })();
      var url = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._redirect_url, __accu0__, request3, response);
      })();
      if (!rt40(url.scheme, rt129(["http", "https"])) || !url.host || url.username || url.password) {
        var __except0__ = rt19(RemoteProtocolError, null, "Invalid redirect destination", rt50({ request: request3 }));
        __except0__.__cause__ = null;
        throw __except0__;
      }
      var headers = (function() {
        var __accu0__ = self;
        return rt19(__accu0__._redirect_headers, __accu0__, request3, url, method);
      })();
      var body = rt22(method, "GET") && rt59(method, request3.method) ? null : request3.content;
      if (rt40(method, rt129(["GET", "HEAD"])) && body !== null && rt22(rt19(rt103, null, body), 0)) {
        var body = null;
      }
      if ((function() {
        var __accu0__ = (function() {
          var __accu1__ = (function() {
            var __accu2__ = headers;
            return rt19(__accu2__.py_get, __accu2__, "authorization", "");
          })();
          return rt19(__accu1__.lower, __accu1__);
        })();
        return rt19(__accu0__.startswith, __accu0__, "digest ");
      })()) {
        rt19(drop_header, null, headers, "Authorization");
      }
      var jar = rt19(equal_origin, null, request3.url, url) ? self.cookies : null;
      return rt19(Request, null, method, url, rt50({ headers, content: body, cookies: jar, extensions: request3.extensions }));
    });
  },
  get _send_handling_redirects() {
    return rt25(this, async function(self, request3, follow_redirects, history) {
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
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
              case "history":
                var history = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var manual = !!self._sxMock || rt19(node_manual, null);
      var hops = 0;
      while (true) {
        var __iterable0__ = (function() {
          var __accu0__ = self.event_hooks;
          return rt19(__accu0__.py_get, __accu0__, "request", []);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var hook = rt27(__iterable0__, __index0__);
          await rt19(hook, null, request3);
        }
        var response = await (function() {
          var __accu0__ = self;
          return rt19(__accu0__._send_single_request, __accu0__, request3, rt50({ follow_redirects: follow_redirects && !manual }));
        })();
        if (manual) {
          var py_values = (function() {
            var __accu0__ = response.headers;
            return rt19(__accu0__.get_list, __accu0__, "set-cookie");
          })();
          if (rt30(rt19(rt103, null, py_values), 0)) {
            rt19(extract_cookie_headers, null, self.cookies.jar, py_values, request3.url.host, request3.url.path, request3.url.scheme);
          }
        }
        var __iterable0__ = (function() {
          var __accu0__ = self.event_hooks;
          return rt19(__accu0__.py_get, __accu0__, "response", []);
        })();
        for (var __index0__ = 0; __index0__ < rt103(__iterable0__); __index0__++) {
          var hook = rt27(__iterable0__, __index0__);
          await rt19(hook, null, response);
        }
        response.history = rt28(history, null, null, 1);
        if (!response.has_redirect_location) {
          return response;
        }
        if (!follow_redirects) {
          try {
            response.next_request = (function() {
              var __accu0__ = self;
              return rt19(__accu0__._build_redirect_request, __accu0__, request3, response);
            })();
          } catch (__except0__2) {
            if (rt101(__except0__2, RemoteProtocolError)) {
              response.next_request = null;
            } else {
              throw __except0__2;
            }
          }
          return response;
        }
        if (rt24(hops, self.max_redirects)) {
          var __except0__ = rt19(TooManyRedirects, null, "Exceeded maximum allowed redirects.", rt50({ request: request3 }));
          __except0__.__cause__ = null;
          throw __except0__;
        }
        var request3 = (function() {
          var __accu0__ = self;
          const nextRequest=rt19(__accu0__._build_redirect_request, __accu0__, request3, response);
          nextRequest[sxKey]=request3[sxKey];
          response.close();
          return nextRequest;
        })();
        (function() {
          var __accu0__ = history;
          return rt19(__accu0__.append, __accu0__, response);
        })();
        var hops = rt19(rt32, null, hops, 1);
      }
    });
  },
  get _send_handling_auth() {
    return rt25(this, async function(self, request3, auth, follow_redirects) {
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
              case "auth":
                var auth = __allkwargs0__[__attrib0__];
                break;
              case "follow_redirects":
                var follow_redirects = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      rt19(check_digest_scope, null, auth, request3.url);
      var flow = (function() {
        var __accu0__ = auth;
        return typeof auth.async_auth_flow==="function"?auth.async_auth_flow(request3):auth.auth_flow(request3);
      })();
      var history = [];
      try {
        var current = await sxAdvance(flow);
        while (true) {
          var response = await (function() {
            var __accu0__ = self;
            return rt19(__accu0__._send_handling_redirects, __accu0__, current, follow_redirects, history);
          })();
          if ((function() {
            var __accu0__ = response.transport_metadata;
            return rt19(__accu0__.py_get, __accu0__, "redirected");
          })() || response.request !== current) {
            return response;
          }
          try {
            var current = await sxAdvance(flow,response);
            current[sxKey]=request3[sxKey];
            await response.aclose();
          } catch (__except0__) {
            if (rt101(__except0__, rt10)) {
              return response;
            } else {
              throw __except0__;
            }
          }
          (function() {
            var __accu0__ = history;
            return rt19(__accu0__.append, __accu0__, response);
          })();
        }
      } finally {
        await flow.return?.();
      }
    });
  },
  get _redirect_method() {
    return rt25(this, function(self, request3, response) {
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
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var method = request3.method;
      if (rt22(response.status_code, 303) && rt59(method, "HEAD")) {
        var method = "GET";
      }
      if (rt22(response.status_code, 302) && !rt40(method, rt129(["HEAD", "QUERY"]))) {
        var method = "GET";
      }
      if (rt22(response.status_code, 301) && rt22(method, "POST")) {
        var method = "GET";
      }
      return method;
    });
  },
  get _redirect_url() {
    return rt25(this, function(self, request3, response) {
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
              case "response":
                var response = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var location = rt27(response.headers, "Location");
      try {
        var url = rt19(URL2, null, location);
        if (url.scheme && !url.host) {
          var url = (function() {
            var __accu0__ = url;
            return rt19(__accu0__.copy_with, __accu0__, rt50({ host: request3.url.host }));
          })();
        }
        if (url.is_relative_url) {
          var url = (function() {
            var __accu0__ = request3.url;
            return rt19(__accu0__.join, __accu0__, url);
          })();
        }
      } catch (__except0__) {
        if (rt101(__except0__, InvalidURL)) {
          var exc = __except0__;
          var __except1__ = rt19(RemoteProtocolError, null, "Invalid URL in location header: {}.".format(exc), rt50({ request: request3 }));
          __except1__.__cause__ = null;
          throw __except1__;
        } else {
          throw __except0__;
        }
      }
      if (request3.url.fragment && !url.fragment) {
        var url = (function() {
          var __accu0__ = url;
          return rt19(__accu0__.copy_with, __accu0__, rt50({ fragment: request3.url.fragment }));
        })();
      }
      return url;
    });
  },
  get _redirect_headers() {
    return rt25(this, function(self, request3, url, method) {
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
              case "url":
                var url = __allkwargs0__[__attrib0__];
                break;
              case "method":
                var method = __allkwargs0__[__attrib0__];
                break;
            }
          }
        }
      } else {
      }
      var headers = rt19(Headers2, null, request3.headers);
      if (!rt19(equal_origin, null, url, request3.url)) {
        if (!rt19(_is_https_redirect, null, request3.url, url)) {
          rt19(drop_header, null, headers, "Authorization");
        }
        rt19(drop_header, null, headers, "Proxy-Authorization");
        rt19(drop_header, null, headers, "Host");
      }
      if (rt59(method, request3.method) && rt22(method, "GET")) {
        rt19(drop_header, null, headers, "Content-Length");
        rt19(drop_header, null, headers, "Transfer-Encoding");
      }
      rt19(drop_header, null, headers, "Cookie");
      return headers;
    });
  }
});
Object.defineProperty(AsyncClient, "is_closed", rt113.call(AsyncClient, AsyncClient._get_is_closed));
var Client = rt20("Client", [AsyncClient], {
  __module__: __name__28,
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
      self._state = "CLOSED";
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
      if (rt59(self._state, "UNOPENED")) {
        var __except0__ = rt19(RuntimeError, null, "Client has already been opened or closed");
        __except0__.__cause__ = null;
        throw __except0__;
      }
      self._state = "OPENED";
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
  }
});
var close_auth_flow = function(auth_generator) {
  if (arguments.length) {
    var __ilastarg0__ = arguments.length - 1;
    if (arguments[__ilastarg0__] && arguments[__ilastarg0__].hasOwnProperty("__kwargtrans__")) {
      var __allkwargs0__ = arguments[__ilastarg0__--];
      for (var __attrib0__ in __allkwargs0__) {
        switch (__attrib0__) {
          case "auth_generator":
            var auth_generator = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (auth_generator && typeof auth_generator.return === "function") {
    auth_generator.return();
  }
};

// __target__/httpx_api.js
var request = async function(method, url, params, content, data, files, json, headers, cookies, auth, proxy, timeout, follow_redirects, verify, trust_env) {
  if (typeof params == "undefined" || params != null && params.hasOwnProperty("__kwargtrans__")) {
    ;
    var params = null;
  }
  ;
  if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
    ;
    var content = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
  }
  ;
  if (typeof json == "undefined" || json != null && json.hasOwnProperty("__kwargtrans__")) {
    ;
    var json = null;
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "content":
            var content = __allkwargs0__[__attrib0__];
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
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  if (proxy !== null) {
    var __except0__ = rt19(rt8, null, "Fetch does not support per-request proxies");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  if (verify !== true) {
    var __except0__ = rt19(rt8, null, "Fetch controls TLS verification");
    __except0__.__cause__ = null;
    throw __except0__;
  }
  var client = rt19(AsyncClient, null, rt50({ timeout, follow_redirects }));
  try {
    return await (function() {
      var __accu0__ = client;
      return rt19(__accu0__.request, __accu0__, method, url, rt50({ params, content, data, files, json, headers, cookies, auth, follow_redirects, timeout }));
    })();
  } finally {
    await (function() {
      var __accu0__ = client;
      return rt19(__accu0__.aclose, __accu0__);
    })();
  }
};
var py_get = async function(url, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "GET", url, rt50({ params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var post = async function(url, content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
  if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
    ;
    var content = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "content":
            var content = __allkwargs0__[__attrib0__];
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
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "POST", url, rt50({ content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var put = async function(url, content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
  if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
    ;
    var content = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "content":
            var content = __allkwargs0__[__attrib0__];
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
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "PUT", url, rt50({ content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var patch = async function(url, content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
  if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
    ;
    var content = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "content":
            var content = __allkwargs0__[__attrib0__];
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
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "PATCH", url, rt50({ content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var delete_request = async function(url, params, headers, cookies, auth, proxy, follow_redirects, timeout, verify, trust_env) {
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "DELETE", url, rt50({ params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var head = async function(url, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "HEAD", url, rt50({ params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var options = async function(url, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "OPTIONS", url, rt50({ params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
};
var query = async function(url, content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env) {
  if (typeof content == "undefined" || content != null && content.hasOwnProperty("__kwargtrans__")) {
    ;
    var content = null;
  }
  ;
  if (typeof data == "undefined" || data != null && data.hasOwnProperty("__kwargtrans__")) {
    ;
    var data = null;
  }
  ;
  if (typeof files == "undefined" || files != null && files.hasOwnProperty("__kwargtrans__")) {
    ;
    var files = null;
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
  if (typeof auth == "undefined" || auth != null && auth.hasOwnProperty("__kwargtrans__")) {
    ;
    var auth = null;
  }
  ;
  if (typeof proxy == "undefined" || proxy != null && proxy.hasOwnProperty("__kwargtrans__")) {
    ;
    var proxy = null;
  }
  ;
  if (typeof follow_redirects == "undefined" || follow_redirects != null && follow_redirects.hasOwnProperty("__kwargtrans__")) {
    ;
    var follow_redirects = false;
  }
  ;
  if (typeof verify == "undefined" || verify != null && verify.hasOwnProperty("__kwargtrans__")) {
    ;
    var verify = true;
  }
  ;
  if (typeof timeout == "undefined" || timeout != null && timeout.hasOwnProperty("__kwargtrans__")) {
    ;
    var timeout = 5;
  }
  ;
  if (typeof trust_env == "undefined" || trust_env != null && trust_env.hasOwnProperty("__kwargtrans__")) {
    ;
    var trust_env = true;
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
          case "content":
            var content = __allkwargs0__[__attrib0__];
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
          case "params":
            var params = __allkwargs0__[__attrib0__];
            break;
          case "headers":
            var headers = __allkwargs0__[__attrib0__];
            break;
          case "cookies":
            var cookies = __allkwargs0__[__attrib0__];
            break;
          case "auth":
            var auth = __allkwargs0__[__attrib0__];
            break;
          case "proxy":
            var proxy = __allkwargs0__[__attrib0__];
            break;
          case "follow_redirects":
            var follow_redirects = __allkwargs0__[__attrib0__];
            break;
          case "verify":
            var verify = __allkwargs0__[__attrib0__];
            break;
          case "timeout":
            var timeout = __allkwargs0__[__attrib0__];
            break;
          case "trust_env":
            var trust_env = __allkwargs0__[__attrib0__];
            break;
        }
      }
    }
  } else {
  }
  return await rt19(request, null, "QUERY", url, rt50({ content, data, files, json, params, headers, cookies, auth, proxy, follow_redirects, verify, timeout, trust_env }));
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
var verbs = ["get", "post", "put", "patch", "delete", "head", "options", "query"];
// Stream support for the public ESM facade. All state belongs to one request.
const sxRequests = false;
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
  let cookieCache, elapsed=!live&&Number.isFinite(raw.elapsed_ms)?sxDuration(raw.elapsed_ms):null;
  Object.defineProperties(r,{
    elapsed:{get(){
      if(elapsed===null)throw rt19(RuntimeError,null,"Elapsed time is available after a network response is read or closed");
      return elapsed;
    },set(v){elapsed=v}},
    cookies:{get(){
      if(!cookieCache){
        const fresh=Cookies2();
        sxReadCookies(fresh,r);
        cookieCache=fresh;
      }
      return cookieCache;
    }}
  });
  if(!live && Number.isFinite(raw.elapsed_ms))r._num_bytes_downloaded=raw.content.length;
  const wireEncoding=(r.headers.py_get("content-encoding","")||"").trim().toLowerCase();
  const cfg=raw.sxConfig;
  let cached=live?null:raw.content, started=false, ended=!live, failure=null;
  const reader=live?.response.body?.getReader();
  let total=0;
  const encoding=()=>r.encoding || /charset\s*=\s*["']?([^"'\s;]+)/i.exec(live?.response.headers.get("content-type")||"")?.[1] || "utf-8";
  function stop(reason){
    if(ended)return;
    ended=true;r.is_closed=true;
    elapsed=sxDuration(performance.now()-live.started);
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
    r._num_bytes_downloaded=0;
    delete r._content;
    if(sxRequests)Object.defineProperty(r,"_content",{configurable:true,get(){
      if(cached===null)throw sxErr("ResponseNotRead","Use await response.read() first");
      return cached;
    }});
    if(mockBodies.has(r))live.attachAbort=onabort;
    if(cfg.signal?.aborted)onabort();
    else cfg.signal?.addEventListener("abort",onabort,{once:true});
  }
  async function* source(){
    if(cached!==null){if(cached.length)yield cached;return;}
    if(failure)throw failure;
    if(started)throw rt19(StreamConsumed,null);
    if(ended)throw rt19(StreamClosed,null);
    started=true;r.is_stream_consumed=true;r._content_consumed=true;
    try{
      while(reader){
        if(failure)throw failure;
        let timer, item;
        try{
          if(live.idle!=null)timer=setTimeout(()=>stop(sxErr("ReadTimeout","Stream read timed out")),live.idle);
          item=await reader.read();
        }catch(e){throw failure||e;}
        finally{clearTimeout(timer);}
        if(failure)throw failure;
        if(item.done)break;
        total+=item.value.length;r._num_bytes_downloaded=total;
        if(total>cfg.limit)throw sxErr("ResponseTooLarge","max_response_bytes exceeded");
        yield item.value;
      }
      stop();
    }finally{if(!ended)stop(rt19(StreamClosed,null));}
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
  function close(){stop(rt19(StreamClosed,null));}
  const text=n=>sxText(chunks(n),encoding());
  const lines=(n=null,decode=false,sep=null)=>sxLines(decode?text(n):chunks(n),decode,sep);
  const bytes=(n=null)=>chunks(n);
  async function* rawBytes(n=null){
    if(!live||started)throw rt19(StreamConsumed,null);
    if(ended)throw rt19(StreamClosed,null);
    if(wireEncoding && wireEncoding!=="identity")
      throw rt19(RuntimeError,null,"Fetch cannot expose the original encoded response. Use aiter_bytes().");
    yield* chunks(n);
  }
  r.aiter_raw=rawBytes;
  r.iter_raw=rawBytes;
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
    const client=obj===httpx_api_exports?create("AsyncClient"):out;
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
var http = wrap(httpx_api_exports);
var { get, post: post2, put: put2, patch: patch2, head: head2, options: options2, request: request2 } = http;
var del = http.delete;
var query2 = http.query;
function create(name, opts) {
  if(opts?.event_hooks)opts={...opts,event_hooks:{request:[],response:[],...opts.event_hooks}};
  const {transport,...settings}=opts??{};
  if(transport!=null && !(transport instanceof MockTransport))throw new TypeError("Only MockTransport is supported as a custom transport");
  const obj = call(client_core_exports, name, [], settings);
  obj._sxMock=transport;
  obj._sxSync=name==="Client";
  const out = wrap(obj);
  out.build_request = (method,url,opts)=>sxBuildBody(v=>call(obj,"build_request",[method,url],v),opts);
  out.send = (req, options3={}) => {
    if((options3?.stream || options3?.signal) && !(options3.stream instanceof StreamOptions)){
      const {signal,credentials,max_response_bytes,read_timeout,...opts}=options3;
      return call(obj,"send",[req],{...opts,stream:new StreamOptions(options3)});
    }
    return call(obj,"send",[req],options3);
  };
  if (name === "AsyncClient") out.aclose = () => obj.aclose();
  else out.close = () => obj.close();
  return sxSettings(out,obj,name);
}
function AsyncClient2(opts) {
  return create("AsyncClient", opts);
}
function Client2(opts) {
  return create("Client", opts);
}
Object.assign(http, { AsyncClient: AsyncClient2, Client: Client2 });
var entry_default = http;
export {
  AsyncClient2 as AsyncClient,
  Client2 as Client,
  client_core_exports as classes,
  entry_default as default,
  del as delete,
  exceptions_core_exports as errors,
  get,
  head2 as head,
  options2 as options,
  patch2 as patch,
  post2 as post,
  put2 as put,
  query2 as query,
  httpx_api_exports as raw,
  request2 as request
};

export const stream = http.stream;

function MockTransport(handler){
 if(!(this instanceof MockTransport))return new MockTransport(handler);
 if(typeof handler!=="function")throw new TypeError("MockTransport requires a handler");
 this.handler=handler;
}
function sxMockResult(r){
 if(!r||!rt101(r,Response))throw new TypeError("Mock handler must return an HTTPX2 Response");
 return r;
}
Object.assign(MockTransport.prototype,{
 handle_request(req){
  req.read();
  const r=this.handler(req);
  if(typeof r?.then==="function"){
   Promise.resolve(r).catch(()=>{});
   throw new TypeError("Use AsyncClient for async mock handlers");
  }
  return sxMockResult(r);
 },
 async handle_async_request(req){
  await req.aread();
  return sxMockResult(await this.handler(req));
 },
 close(){},async aclose(){},
 __enter__(){return this},__exit__(){this.close()},
 async __aenter__(){return this},async __aexit__(){await this.aclose()}
});
const mockBodies=new WeakMap();
async function sxMockUpload(req,conf){
 const reader=sxUpload(conf.upload).getReader(), parts=[];
 let total=0;
 const cancel=()=>reader.cancel(conf.signal.reason).catch(()=>{});
 conf.signal?.addEventListener("abort",cancel,{once:true});
 try{
  while(true){
   const {done,value}=await reader.read();
   conf.signal?.throwIfAborted();
   if(done)break;
   if(!(value instanceof Uint8Array))throw new TypeError("ReadableStream must yield bytes");
   parts.push(new Uint8Array(value));total+=value.length;
  }
  req._content=sxJoin(parts,total);
  req.stream=ByteStream(req._content);
  drop_header(req.headers,"Content-Length");
  req.headers.__setitem__("Transfer-Encoding","chunked");
  conf.upload=null;
 }catch(e){reader.cancel(e).catch(()=>{});throw e}
 finally{conf.signal?.removeEventListener("abort",cancel);reader.releaseLock()}
}
async function sxMockSend(client,req){
 const conf=req[sxKey];

 conf?.signal?.throwIfAborted();
 const start=performance.now();
 if(conf?.upload){if(sxLazyBodies.has(req))await req.aread();else await sxMockUpload(req,conf)}
 const t=client._sxMock;
 const r=client._sxSync?t.handle_request(req):await t.handle_async_request(req);
 const ms=performance.now()-start;
 r._request=req;
 r.transport_metadata=rt91({elapsed_ms:ms,redirected:false,already_decoded:true,final_url:rt127(req.url)});
 const ctx=mockBodies.get(r);
 try{
  conf?.signal?.throwIfAborted();
  if(ctx){
   ctx.body.started=start;
   ctx.body.idle=conf?.idle;
   ctx.cfg.limit=conf?.limit??Infinity;
   if(conf?.signal && !r.is_closed){
    ctx.cfg.signal=conf.signal;
    conf.signal.addEventListener("abort",ctx.body.attachAbort,{once:true});
   }
   if(!conf?.live)await r.aread();
  }else{
   if(conf && r.content.length>conf.limit)throw sxErr("ResponseTooLarge","max_response_bytes exceeded");
   r.elapsed=sxDuration(ms);
  }
 }catch(e){await r.aclose();throw e}
 return r;
}
function sxDuration(ms){
 const us=Math.max(0,Math.round(ms*1000));
 return Object.freeze({days:Math.floor(us/86400000000),seconds:Math.floor(us/1000000)%86400,
  microseconds:us%1000000,total_seconds:()=>us/1000000});
}
function sxReadCookies(cookies,response){
 const values=response.headers.get_list("set-cookie");
 if(!values.length)return;
 const u=response.request.url;
 if(!u.host)throw new TypeError("Cookie extraction requires an absolute request URL");
 extract_cookie_headers(cookies.jar,values,u.host,u.path||"/",u.scheme);
}
function sxWriteCookies(cookies,request){
 const u=request.url;
 if(!u.host)throw new TypeError("Cookie selection requires an absolute request URL");
 apply_cookie_header(bind_cookies(cookies.jar,u.host),request.headers,u.host,u.path||"/",u.scheme);
}
function sxURL(url="",opts={}){return call({URL2},"URL2",[url],opts)}
function sxHeaders(headers=null,encoding=null){return Headers2(convert(headers),encoding)}
function sxCookies(input=null){return Cookies2(convert(input))}
function sxParams(input={}){
 if(input instanceof Uint8Array)input=new TextDecoder().decode(input);
 return QueryParams(convert(input));
}
function sxTimeout(value,opts={}){
 if(plain(value)){opts=value;value=undefined}
 if(Array.isArray(value)){
  if(value.length<2||value.length>4)throw new TypeError("Timeout tuple requires 2–4 values");
  value=rt129([...value]);
 }
 return call({Timeout},"Timeout",value===undefined?[]:[value],opts);
}
function sxReq(method,url,opts={}){return sxBuildBody(v=>call({Request},"Request",[method,url],v),opts)}
function sxResp(status,opts={}){
 if(opts?.stream==null&&sxIncoming(opts?.content)){const {content,...rest}=opts;opts={...rest,stream:content}}
 if(opts?.stream!=null){
  const {stream,...args}=opts;
  for(const key of ["json","content","text","html"])if(args[key]!=null)throw new TypeError("Conflicting response body");
  if(!sxIncoming(stream)&&typeof stream?.[Symbol.iterator]!=="function")throw new TypeError("Expected an iterable byte stream");
  const headers=sxHeaders(args.headers??{});
  const explicit=headers.py_get("content-length",null);
  const r=call({Response},"Response",[status],args);
  if(explicit==null)drop_header(r.headers,"content-length");
  const cfg=new StreamOptions({stream:true});
  const body={started:performance.now(),controller:new AbortController(),
   response:{body:sxUpload(stream),headers:{get:key=>r.headers.py_get(key,null)}}};
  mockBodies.set(r,{body,cfg});
  return sxResponse(r,{sxBody:body,sxConfig:cfg});
 }
 const response=call({Response},"Response",[status],opts);
 return sxResponse(response,{content:response.content});
}
function sxSettings(out,obj,kind){
 const setters={
  base_url:v=>obj._base_url=obj._enforce_trailing_slash(sxURL(v)),
  headers:v=>obj._headers=sxHeaders(v),
  cookies:v=>obj._cookies=sxCookies(v),
  params:v=>obj._params=sxParams(v),
  timeout:v=>obj._timeout=sxTimeout(v),
  auth:v=>obj.auth=convert(v),
  event_hooks:v=>obj.event_hooks=convert({request:[],response:[],...v}),
  follow_redirects:v=>obj.follow_redirects=!!v,
  max_redirects:v=>obj.max_redirects=v
 };
 for(const [key,set] of Object.entries(setters))
   Object.defineProperty(out,key,{enumerable:true,get:()=>obj[key],set});
 Object.defineProperty(out,"is_closed",{enumerable:true,get:()=>obj.is_closed});
 if(kind==="AsyncClient"){
  out.__aenter__=async()=>{await obj.__aenter__();return out};
  out.__aexit__=(...args)=>obj.__aexit__(...args);
 }else{
  out.__enter__=()=>{obj.__enter__();return out};
  out.__exit__=(...args)=>obj.__exit__(...args);
 }
 return out;
}
Object.assign(http,exceptions_core_exports,{MockTransport,ByteStream,URL:sxURL,Origin,Headers:sxHeaders,QueryParams:sxParams,Cookies:sxCookies,
 Request:sxReq,Response:sxResp,Timeout:sxTimeout,codes,Auth,FunctionAuth,BasicAuth,DigestAuth});
export {MockTransport,ByteStream,sxURL as URL,Origin,sxHeaders as Headers,sxParams as QueryParams,sxCookies as Cookies,
 sxReq as Request,sxResp as Response,sxTimeout as Timeout,codes,Auth,FunctionAuth,BasicAuth,DigestAuth};

export {CloseError, ConnectError, ConnectTimeout, CookieConflict, DecodingError, HTTPError, HTTPStatusError, HTTPXDeprecationWarning, IOError, InvalidURL, LocalProtocolError, NetworkError, PoolTimeout, ProtocolError, ProxyError, ReadError, ReadTimeout, RemoteProtocolError, RequestError, RequestNotRead, ResponseNotRead, RuntimeError, StreamClosed, StreamConsumed, StreamError, TimeoutException, TooManyRedirects, TransportError, UnsupportedProtocol, WriteError, WriteTimeout};
function* sxSyncFlow(auth,req){
 if(auth.requires_request_body)req.read();
 const it=auth.auth_flow(req);
 try{
  let step=it.next();
  while(!step.done){
   const response=yield step.value;
   if(auth.requires_response_body){
    if(response?.read?.constructor?.name==="AsyncFunction"&&!response.is_closed)
     throw new TypeError("Live responses require async_auth_flow");
    if(!response?.is_closed)response.read();
   }
   step=it.next(response);
  }
 }finally{it.return?.()}
}
async function* sxAsyncFlow(auth,req){
 if(auth.requires_request_body)await req.aread();
 const it=auth.auth_flow(req);
 try{
  let step=await it.next();
  while(!step.done){
   const response=yield step.value;
   if(auth.requires_response_body)await response.aread();
   step=await it.next(response);
  }
 }finally{await it.return?.()}
}
async function sxAdvance(it,response){
 const step=await it.next(response);
 if(step.done)throw rt19(rt10,null);
 return step.value;
}
function sxFlowMethods(it,asyncMode){
 const step=x=>{if(x.done)throw rt19(rt10,null);return x.value};
 if(asyncMode){
  it.__aiter__=()=>it;it.__anext__=()=>sxAdvance(it);it.asend=v=>sxAdvance(it,v);it.aclose=()=>it.return();
 }else{
  it.__iter__=()=>it;it.__next__=()=>step(it.next());it.send=v=>step(it.next(v));it.close=()=>it.return();
 }
 return it;
}
function sxRawURL(u){
 const t=rt129([u.raw_scheme,u.raw_host,u.port,u.raw_path]);
 return Object.freeze(Object.assign(t,{raw_scheme:t[0],raw_host:t[1],port:t[2],raw_path:t[3]}));
}
const sxLazyBodies=new WeakMap();
function sxPart(x){
 if(x instanceof Uint8Array)return new Uint8Array(x);
 if(x instanceof ArrayBuffer)return new Uint8Array(x.slice(0));
 if(typeof x==="string")return new TextEncoder().encode(x);
 throw new TypeError("Expected byte chunks");
}
function sxBuildBody(createRequest,opts){
 const body=opts?.stream??opts?.content;
 if(opts?.stream==null&&!sxIncoming(body))return createRequest(opts);
 if(opts?.stream!=null&&opts.content!=null||opts.data!=null||opts.files!=null||opts.json!=null)
  throw new TypeError("Stream conflicts with another body");
 if(!sxIncoming(body)&&typeof body?.[Symbol.iterator]!=="function")throw new TypeError("Expected a byte stream");
 const {stream,content,...rest}=opts;
 const req=createRequest(rest);
 const hdr=sxHeaders(rest.headers??{}),length=hdr.py_get('content-length',null);
 if(length==null){
  drop_header(req.headers,"Content-Length");
  req.headers.__setitem__("Transfer-Encoding","chunked");
 }
 delete req._content;
 req.stream=body;
 const state={body,used:false};sxLazyBodies.set(req,state);
 function begin(){
  if(state.used)throw rt19(StreamConsumed,null);
  state.used=true;
 }
 function store(bytes){
  req._content=bytes;req.stream=ByteStream(bytes);
  sxLazyBodies.delete(req);
  if(req[sxKey])req[sxKey].upload=null;
  return bytes;
 }
 Object.defineProperties(req,{
  read:{value:()=>{
   if(req._content!=null)return req._content;
   if(typeof body[Symbol.iterator]!=="function")throw new TypeError("Use await request.aread()");
   begin();const parts=[];let size=0;
   for(const part of body){const b=sxPart(part);size+=b.length;parts.push(b)}
   return store(sxJoin(parts,size));
  }},
  aread:{value:async()=>{
   if(req._content!=null)return req._content;
   begin();
   const reader=sxUpload(body).getReader(),parts=[];
   let size=0;
   const signal=req[sxKey]?.signal;
   const cancel=()=>reader.cancel(signal.reason).catch(()=>{});
   signal?.addEventListener("abort",cancel,{once:true});
   try{
    signal?.throwIfAborted();
    while(true){
     const {done,value}=await reader.read();
     signal?.throwIfAborted();
     if(done)break;
     const b=sxPart(value);parts.push(b);size+=b.length;
    }
    return store(sxJoin(parts,size));
   }catch(e){reader.cancel(e).catch(()=>{});throw e}
   finally{signal?.removeEventListener("abort",cancel);reader.releaseLock()}
  }}
 });
 return req;
}
function sxAttach(req,stream){
 const conf=sxOpts(stream),state=sxLazyBodies.get(req);
 if(!state)return conf;
 if(state.used)throw rt19(StreamConsumed,null);
 const cfg=conf??new StreamOptions({});
 cfg.upload=state.body;
 return cfg;
}

Object.assign(http,{SyncByteStream,AsyncByteStream});export {SyncByteStream,AsyncByteStream};

Object.assign(http,{USE_CLIENT_DEFAULT});export {USE_CLIENT_DEFAULT};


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
