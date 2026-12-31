import {validateNetworkURL} from "./security.js";

const pending = new Map();
const stats = {started:0, completed:0, failed:0, timed_out:0, cancelled:0, peak_active:0};
const batchSignal = Symbol.for("viewbolt.http.batchSignal");
let clients;

export function createHTTP() {
    clients = {requests: makeAPI("requests"), httpx2: makeAPI("httpx2")};
    return clients;
}

// Bootstrap before importing the compiled Python entry, including its local modules.
export async function loadHTTP(names) {
    if (!names.length) return;
    if (!clients || !names.every(n => Object.hasOwn(clients,n))) throw Error("Invalid HTTP client selection");
    await Promise.all([...new Set(names)].map(loadClient));
    globalThis.__viewbolt_http_clients = [...names];
}

async function loadClient(name) {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "ViewBolt HTTP runtime";
    frame.setAttribute("aria-hidden","true");
    frame.style.display = "none";
    document.body.append(frame);
    try {
        const realm = frame.contentWindow;
        const mod = await new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(Error("HTTP runtime load timed out")), 30000);
            const ready = result => {clearTimeout(timer); resolve(result)};
            const fail = err => {clearTimeout(timer); reject(err)};
            realm.__sxLoad = { name, ready, fail };
            const script = frame.contentDocument.createElement("script");
            script.type = "module";
            script.src = new URL("./ports/load.js", import.meta.url).href;
            script.onerror = () => fail(Error("ViewBolt HTTP module could not load"));
            frame.contentDocument.head.append(script);
        });
        clients[name].install(mod, realm);
    } catch (error) {
        frame.remove();
        throw error;
    }
}

function splitArgs(raw) {
    const args = [...raw], last = args.at(-1);
    const named = last && typeof last === "object" && Object.hasOwn(last,"__kwargtrans__");
    const opts = named ? {...args.pop()} : {};
    delete opts.__kwargtrans__;
    if (opts.constructor === Object) delete opts.constructor;
    return {args, opts, signal: named ? last[batchSignal] : undefined};
}
function bind(raw, fields) {
    const {args,opts,signal} = splitArgs(raw);
    if (args.length > fields.length) throw TypeError("Too many positional HTTP arguments");
    args.forEach((v,i) => {
        const k = fields[i];
        if (Object.hasOwn(opts,k)) throw TypeError("Multiple values for '" + k + "'");
        opts[k] = v;
    });
    return {opts,signal};
}

function obsolete() {
    return Object.assign(Error("Obsolete ViewBolt HTTP operation"),{viewboltControl:"stop"});
}
function track(owner, signal) {
    const controller = new AbortController();
    const generation = globalThis.__viewbolt_generation;
    const abort = () => controller.abort();
    if (signal?.aborted) throw obsolete();
    const finish = (outcome="completed") => {
        if (!pending.delete(controller)) return;
        signal?.removeEventListener("abort",abort);
        stats[outcome]++;
    };
    pending.set(controller,{owner,generation});
    stats.started++;
    stats.peak_active=Math.max(stats.peak_active,pending.size);
    controller.signal.addEventListener("abort",()=>finish("cancelled"),{once:true});
    signal?.addEventListener("abort",abort,{once:true});
    return {signal:controller.signal, finish,
        current() { if (controller.signal.aborted || generation !== globalThis.__viewbolt_generation) throw obsolete() }};
}
function cancelWhere(predicate) {
    for(const [controller,item] of pending) if(predicate(item)) controller.abort();
}
const iterators = new Set(["iter_content","iter_lines","iter_bytes","iter_text","iter_raw",
    "aiter_lines","aiter_bytes","aiter_text","aiter_raw"]);
const methods = ["get","post","put","patch","delete","head","options","request","stream"];
const requestKeys = new Set(("params headers cookies auth timeout allow_redirects data files json hooks stream " +
    "verify proxies cert credentials max_response_bytes read_timeout bearer_token retries retry_statuses " +
    "retry_network_errors backoff").split(" "));
const httpxKeys = new Set(("params headers cookies auth timeout follow_redirects data files json stream " +
    "content extensions credentials max_response_bytes read_timeout").split(" "));
function credentials(mode) {
    if(!["same-origin","omit","include"].includes(mode)) throw TypeError("Invalid browser credentials mode");
    return mode;
}
function checkURL(url, base) {
    if(url==null)throw TypeError("Missing HTTP URL");
    // A prepared HTTPX2 Request holds a Transcrypt URL. Its Python
    // __str__ is also what HTTPX2 calls when dispatching to Fetch.
    const text = typeof url === "object" && url.__class__?.__name__ === "URL"
        && typeof url.__str__ === "function" ? url.__str__() : String(url);
    if(typeof text !== "string" || !text.trim())throw TypeError("Missing HTTP URL");
    if(base && !/^[a-z][a-z0-9+.\-]*:/i.test(text)) {
        validateNetworkURL(new URL(text,base).href);
        return text;
    }
    return validateNetworkURL(text).href;
}

function makeAPI(name) {
    const isReq = name === "requests";
    const errors = {};
    let port, dict, previous, realm;
    const wrappers = new WeakMap();
    // Transcrypt dict descriptors and JS prototypes are local to their own window.
    function portValue(value) {
        if (value == null) return value;
        if (wrappers.has(value)) return wrappers.get(value);
        if (typeof value !== "object" || value instanceof realm.Object) return value;
        if (Array.isArray(value)) return realm.Array.from(value,portValue);
        if (value instanceof Uint8Array) return realm.Uint8Array.from(value);
        if (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null) {
            if (typeof value.next === "function" || value[Symbol.asyncIterator]) return value;
            return realm.Object.fromEntries(Object.entries(value).map(([k,v]) => [k,portValue(v)]));
        }
        return value;
    }


    const api = {
        exceptions:errors,
        configurePythonTypes(factory){dict=factory},
        getRequestStats:()=>({...stats,active:pending.size}),
        cancelObsoleteRequests:g=>cancelWhere(item=>item.generation!==g),
        configureExceptions(base,make){
            if (!port || previous===base) return;
            previous=base;
            const define=(key,...parents)=>{
                errors[key]=make(key,parents.length?parents:[base],{__module__:name+".exceptions"});
                api[key]=errors[key];
            };
            if(isReq){
                define("RequestException");
                for(const k of ["HTTPError","ConnectionError","Timeout","InvalidJSONError",
                    "InvalidURL","MissingSchema","InvalidSchema"]) define(k,errors.RequestException);
                define("JSONDecodeError",errors.InvalidJSONError);
                define("ReadTimeout",errors.Timeout);
                define("ConnectTimeout",errors.Timeout,errors.ConnectionError);
                define("InvalidProxyURL",errors.InvalidURL);
                for(const k of ["ProxyError","SSLError"]) define(k,errors.ConnectionError);
            }else{
                define("HTTPError");
                define("RequestError",errors.HTTPError);
                define("HTTPStatusError",errors.HTTPError);
                define("TransportError",errors.RequestError);
                define("TimeoutException",errors.TransportError);
                define("NetworkError",errors.TransportError);
                for(const k of ["Read","Connect","Write","Pool"]) define(k+"Timeout",errors.TimeoutException);
                for(const k of ["Read","Connect","Write","Close"]) define(k+"Error",errors.NetworkError);
            }
            for(const k of [...Object.keys(port.errors||{}),"ResponseTooLarge","StreamConsumedError","JSONDecodeError"])
                if(!Object.hasOwn(errors,k)) define(k,isReq?errors.RequestException:errors.RequestError);
        },
        install(mod, context){
            realm=context;
            port=mod;
            for (const [k,v] of Object.entries(mod)) {
                if (!["default","raw","classes","exceptions","errors"].includes(k)) api[k]=v;
            }
            attach(api,mod.default,null);
            if(isReq){
                api.Session=api.session=(...raw)=>client("Session",raw);
                api.Request=(...raw)=>{
                    const {opts}=bind(raw,["method","url","headers","files","data","params","auth","cookies","hooks","json"]);
                    if (opts.url!=null) opts.url=checkURL(opts.url);
                    return mod.Request(portValue(opts));
                };
                api.auth={...mod.auth};
                for(const k of ["HTTPBasicAuth","HTTPDigestAuth"]) api.auth[k]=(...raw)=>{
                    const {opts}=bind(raw,["username","password"]);
                    return mod.auth[k](opts.username,opts.password);
                };
            }else{
                api.Client=(...raw)=>client("Client",raw);
                api.AsyncClient=(...raw)=>client("AsyncClient",raw);
                for(const k of ["Request","Response","URL","Timeout"]) api[k]=(...raw)=>{
                    const fields={Request:["method","url"],Response:["status_code"],URL:["url"],Timeout:["timeout"]}[k];
                    const {opts}=bind(raw,fields);
                    const args=fields.map(f=>{const v=opts[f];delete opts[f];return portValue(v)});
                    return mod[k](...args,portValue(opts));
                };
            }
        }
    };
    function fromJSON(v) {
        if(Array.isArray(v))return Array.from(v,fromJSON);
        if(v && typeof v==="object"){
            const obj=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,fromJSON(x)]));
            return dict?dict(obj):obj;
        }
        return v;
    }
    function mapped(e,response,kind){
        if(e?.viewboltControl || Object.values(errors).includes(e?.__class__)) return e;
        const key=kind||e?.__class__?.__name__||e?.name;
        const cls=errors[key] || (isReq?errors.RequestException:errors.RequestError);
        if(!cls)return e;
        const message=String(e?.message||e?.__args__?.[0]||e?.args?.[0]||key||e);
        const result=cls(message);
        result.message=message;
        result.response=response||e?.response||null;
        result.request=result.response?.request||e?.request||null;
        return result;
    }
    function adaptResponse(r,job,live){
        if (!r || typeof r!=="object") return r;
        let view;
        const finish=outcome=>job?.finish(outcome);
        const handlers={
            __enter__:()=>view, __exit__:()=>{handlers.close();return false},
            __aenter__:async()=>view, __aexit__:async()=>{await handlers.aclose();return false},
            close(){try{return r.close?.()}finally{finish()}},
            async aclose(){try{return await r.aclose?.()}finally{finish()}},
            get_header:(key,fallback=null)=>r.headers.py_get(key,fallback),
            json(...raw){
                const {args,opts}=splitArgs(raw);
                if(args.length)throw TypeError("json() expects keyword arguments");
                try{return fromJSON(r.json(portValue(opts)))}
                catch(e){throw mapped(e,view,"JSONDecodeError")}
            },
            raise_for_status(){
                try{const out=r.raise_for_status();return out===r?view:out}
                catch(e){throw mapped(e,view)}
            },
            to_file:(filename="download")=>new File([r.content],String(filename),{type:handlers.get_header("content-type","application/octet-stream")})
        };
        for(const k of ["read","aread"]) handlers[k]=async()=>{
            try{return Uint8Array.from(await r[k]())}
            catch(e){finish("failed");throw mapped(e,view)}
            finally{finish()}
        };
        for(const method of iterators) if(typeof r[method]==="function")handlers[method]=(...args)=>{
            const fields=method==="iter_lines"?["chunk_size","decode_unicode","delimiter"]:
                method==="iter_content"?["chunk_size","decode_unicode"]:["chunk_size"];
            const {opts}=bind(args,fields);
            const it=r[method](...fields.map(k=>opts[k]));
            return {
                [Symbol.asyncIterator](){return this},
                async next(){
                    try{
                        const item=await it.next();
                        if(item.done)finish();
                        return {done:item.done,value:ArrayBuffer.isView(item.value)?Uint8Array.from(item.value):item.value};
                    }catch(e){finish("failed");throw mapped(e,view)}
                },
                advance(){return this.next()},
                async return(){try{return await it.return()}finally{if(live)handlers.close()}},
                finish(){return this.return()}
            };
        };
        view=new Proxy(r,{get(target,k){
            if(Object.hasOwn(handlers,k))return handlers[k];
            if(k==="elapsed_ms")return target.transport_metadata?.elapsed_ms;
            if(k==="redirected")return !!target.transport_metadata?.redirected;
            if(k==="content_type")return handlers.get_header("content-type","");
            if(k==="content_length")return target.content.length;
            if(k==="blob")return new Blob([target.content],{type:handlers.get_header("content-type","")});
            if(k==="content")return Uint8Array.from(target.content);
            if(k==="links")return fromJSON(target.links);
            return Reflect.get(target,k,target);
        }});
        wrappers.set(view,r);
        return view;
    }
    function client(type,raw) {
        const {opts}=bind(raw,[]);
        const {credentials:policy="same-origin",...settings}=opts;
        if(settings.base_url) settings.base_url=checkURL(settings.base_url);
        if(isReq && Object.keys(settings).length)throw mapped(TypeError("Session() takes no options"));
        const obj=port[type](portValue(settings));
        const state={closed:false,base:settings.base_url,policy:credentials(policy),settings:{}};
        const facade={};
        wrappers.set(facade,obj);
        attach(facade,obj,state);
        const props=isReq?["headers","params","auth","hooks","cookies","max_redirects"]:
            ["headers","params","auth","cookies","timeout","base_url","follow_redirects","event_hooks","max_redirects"];
        // Parent-side Transcrypt dictionaries have a different class identity.
        // Forward updates one field at a time instead of passing a foreign dict.
        const headerViews=new WeakMap();
        function headersView(value){
            if(!value || typeof value.__setitem__!=="function")return value;
            if(!headerViews.has(value))headerViews.set(value,new Proxy(value,{
                get(target,key){
                    if(key==="py_update"||key==="update")return source=>{
                        const items=source?.py_items?source.py_items():Array.isArray(source)?source:Object.entries(source);
                        for(const [k,v] of items)target.__setitem__(k,portValue(v));
                    };
                    return Reflect.get(target,key,target);
                }
            }));
            return headerViews.get(value);
        }
        for(const prop of props){
            Object.defineProperty(facade,prop,{get:()=>prop==="headers"?headersView(obj[prop]):obj[prop],set:v=>{
                if(prop==="base_url") v=state.base=checkURL(v);
                if(isReq && prop==="cookies")throw mapped(TypeError("Use browser-managed cookies and credentials"));
                obj[prop]=portValue(v);
            }});
        }
        if(isReq){
            for(const prop of ["timeout","retries","backoff","retry_statuses","retry_network_errors",
                              "max_response_bytes","stream","allow_redirects","bearer_token"]){
                Object.defineProperty(facade,prop,{get:()=>state.settings[prop],set:v=>{state.settings[prop]=v}});
            }
            state.settings.stream=false;
            state.settings.timeout=30;
            facade.prepare_request=req=>obj.prepare_request(req);
            for(const k of ["get_redirect_target","should_strip_auth","rebuild_auth","rebuild_method"])
                facade[k]=(...args)=>obj[k](...args.map(portValue));
        }else{
            facade.build_request=(...raw)=>{
                const {opts}=bind(raw,["method","url"]);
                const {method,url,...fields}=opts;
                return obj.build_request(method,checkURL(url,state.base),portValue(fields));
            };
        }
        Object.defineProperty(facade,"credentials",{get:()=>state.policy,set:v=>{state.policy=credentials(v)}});
        Object.defineProperty(facade,"is_closed",{get:()=>state.closed||!!obj.is_closed});
        function close(){
            if(state.closed)return;
            state.closed=true;
            cancelWhere(item=>item.owner===state);
            return obj.aclose?obj.aclose():obj.close();
        }
        Object.assign(facade,{
            close,aclose:async()=>close(),
            __enter__:()=>facade,__exit__:()=>{close();return false},
            __aenter__:async()=>facade,__aexit__:async()=>{await close();return false}
        });
        return facade;
    }

    function attach(out,backend,state){
        const verbs=isReq?methods:[...methods,"query"];
        for(const verb of [...verbs,...(state?["send"]:[])]){
            out[verb]=async(...raw)=>{
                try{
                    const {opts,signal}=bind(raw,positional(verb));
                    return await execute(verb,opts,signal);
                }catch(e){throw mapped(e)}
            };
        }
        out.py_get=out.get;
        out.py_delete=out.delete;
        if(isReq){
            out.get_many=(...args)=>batch(true,args);
            out.request_many=(...args)=>batch(false,args);
        }
        function positional(verb) {
            if(verb==="send") return ["request"];
            if(verb==="request"||verb==="stream")return ["method","url"];
            if(isReq && verb==="get")return ["url","params"];
            if(isReq && verb==="post")return ["url","data","json"];
            if(isReq && ["put","patch"].includes(verb))return ["url","data"];
            return ["url"];
        }
        function plan(verb,values){
            const sending=verb==="send";
            const {url,method,request,...fields}=values;
            const generic=verb==="stream"||verb==="request";
            const m=sending?request?.method:generic?method:verb;
            if(typeof m!=="string"||!/^[a-z]+$/i.test(m)||/^(connect|trace|track)$/i.test(m))
                throw TypeError("Invalid HTTP method");
            if(!generic && method!==undefined)throw TypeError("Unexpected method argument");
            if(sending?url!==undefined:request!==undefined)throw TypeError("Unexpected request argument");
            const target=sending?request?.url:url;
            let path;
            try{path=checkURL(target,state?.base)}
            catch(e){throw mapped(e,null,/protocol/.test(e.message)?"InvalidSchema":"InvalidURL")}
            const accepted=isReq?requestKeys:httpxKeys;
            for(const k of Object.keys(fields))if(!accepted.has(k)){
                const hint=k==="timout"?" Did you mean 'timeout'?":"";
                throw TypeError(name+"."+verb+"(): Unknown parameter '"+k+"'."+hint);
            }
            const opts={...state?.settings,...fields};
            if(verb==="stream")opts.stream=true;
            if(isReq && opts.cookies!=null)throw TypeError("Browser transport cannot apply cookies");
            if(/^(get|head)$/i.test(m) && ["json","files","data","content"].some(k=>opts[k]!=null))
                throw TypeError("Browser GET and HEAD requests cannot have a body");
            if(isReq && opts.timeout===undefined)opts.timeout=30;
            if(opts.max_response_bytes===undefined)opts.max_response_bytes=100*1024*1024;
            opts.credentials=credentials(opts.credentials??state?.policy??"same-origin");
            if(opts.bearer_token!=null){
                const token=opts.bearer_token;
                if(typeof token!=="string"||!token.trim()||/[\r\n]/.test(token))throw TypeError("Invalid Bearer token");
                if(opts.auth!=null||sending)throw TypeError("Ambiguous authorization");
                if (Object.keys(opts.headers||{}).some(k=>k.toLowerCase()==="authorization"))
                    throw TypeError("Multiple Authorization values");
                opts.headers={...opts.headers,Authorization:"Bearer "+token};
            }
            delete opts.bearer_token;
            if(isReq && !sending && opts.auth==null && Object.keys(opts.headers||{}).some(k=>k.toLowerCase()==="authorization")){
                // A per-request Authorization header must win over a session default.
                if(state && backend.auth!=null)opts.auth=req=>req;
            }
            const args=sending?[request]:generic?[m,path]:[path];
            return {verb:generic?"request":verb,method:m.toUpperCase(),args,opts};
        }
        async function execute(verb,values,signal){
            return dispatch(plan(verb,values),signal);
        }
        async function dispatch({verb,method,args,opts},signal){
            if(state?.closed)throw Error("HTTP client is closed");
            const {retries=0,backoff=0.5,retry_statuses:codes=[429,502,503,504],
                retry_network_errors:network=false,...options}=opts;
            if(!Number.isInteger(retries)||retries<0||retries>5||!Number.isFinite(backoff)||
                backoff<0||backoff>10||!Array.isArray(codes)||
                codes.some(c=>!Number.isInteger(c)||c<400||c>599)||typeof network!=="boolean")
                throw TypeError("Invalid retry settings");
            const attempts=["GET","HEAD","OPTIONS"].includes(method)?retries:0;
            const job=track(state,signal);
            try{
                options.signal=job.signal;
                for(let i=0;;i++){
                    job.current();
                    let response;
                    try{
                        response=await backend[verb](...args,portValue(options));
                    }catch(e){
                        job.current();
                        if(!network||i>=attempts||!["ConnectionError","Timeout","ReadTimeout","ConnectTimeout"].includes(e?.__class__?.__name__))throw e;
                    }
                    job.current();
                    let wait=Math.min(30,backoff*2**i);
                    if(response){
                        const retry=response.headers?.py_get?.("Retry-After",null);
                        if(retry!=null){
                            const seconds=Number.isFinite(Number(retry))?Number(retry):(Date.parse(retry)-Date.now())/1000;
                            if(Number.isFinite(seconds))wait=Math.max(wait,seconds);
                        }
                        if(i>=attempts||!codes.includes(response.status_code)||wait>30){
                            const live=!!options.stream && !response.is_closed;
                            const view=adaptResponse(response,job,live);
                            if(!live)job.finish();
                            return view;
                        }
                        response.close?.();
                    }
                    await pause(wait,job.signal);
                }
            }catch(e){
                job.finish(/Timeout/.test(e?.__class__?.__name__||e?.name)?"timed_out":"failed");
                if(job.signal.aborted)throw obsolete();
                throw e;
            }
        }
        // Keep the published batch syntax out of the vendor modules.
        async function batch(getOnly,raw){
            try{
                const field=getOnly?"urls":"items";
                const {opts,signal}=bind(raw,[field]);
                const {[field]:items,max_concurrency:limit=4,return_exceptions:collect=false,...shared}=opts;
                if(!Array.isArray(items)||!Number.isInteger(limit)||limit<1||limit>32||typeof collect!=="boolean")
                    throw TypeError("Expected HTTP list and max_concurrency between 1 and 32");
                const jobs=Array.from(items,item=>{
                    const spec=plan(getOnly?"get":"request",{...shared,...(getOnly?{url:item}:item)});
                    if(spec.opts.stream)throw TypeError("Streaming requires an individual call");
                    return spec;
                });
                const generation=globalThis.__viewbolt_generation, results=new Array(jobs.length);
                let next=0,failed;
                async function worker(){
                    while(!failed && next<jobs.length){
                        const index=next++;
                        try{
                            if(generation!==globalThis.__viewbolt_generation||signal?.aborted)throw obsolete();
                            results[index]=await dispatch(jobs[index],signal);
                        }catch(e){
                            if(collect&&!e?.viewboltControl&&!state?.closed)results[index]=mapped(e);
                            else failed??=e;
                        }
                    }
                }
                await Promise.all(Array.from({length:Math.min(limit,jobs.length)},worker));
                if(failed)throw failed;
                return results;
            }catch(e){throw mapped(e)}
        }
    }
    return api;
}
function pause(seconds,signal){
    return new Promise((resolve,reject)=>{
        if(signal.aborted){reject(obsolete());return}
        const timer=setTimeout(()=>{signal.removeEventListener("abort",abort);resolve()},seconds*1000);
        function abort(){clearTimeout(timer);reject(obsolete())}
        signal.addEventListener("abort",abort,{once:true});
    });
}
