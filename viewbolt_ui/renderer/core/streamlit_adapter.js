import { normalizeLibraryArguments } from '../libraries/normalize_data.js';
import {
    createWebSocket, createEventSource, getRealtimeStats,
    getWebSocketStats
} from './websocket.js';

import { browserContext } from './browser_context.js';
globalThis.__viewbolt_websocket_stats = getWebSocketStats;
globalThis.__viewbolt_sse_stats = () => getRealtimeStats("sse");
globalThis.__viewbolt_realtime_stats = () => getRealtimeStats();

import { flushLiveRender } from "./live_render.js";
import { reportError } from './diagnostics.js';

import {
    scheduleRerun,
    cancelScheduledRerun
} from './scheduler.js';

import { validateWidget, validateProgress } from './validation.js';
import { configurePage } from './page_config.js';
import { createDialogManager } from './dialog_manager.js';
import { updateProgress } from '../components/progress.js';
import { updateStatus } from '../components/status.js';
import { columnConfig } from './column_config.js';
import { configureSidebar } from './sidebar.js';
import {
    configureTheme,
    resetTheme,
    setTheme
} from './theme.js';


import { renderElement } from './registry.js';
import { cacheData, cacheResource } from './cache.js';
import { createNavigation } from './navigation.js';
import { createStorage } from './storage.js';
import { fileBridge } from './files.js';
import { createFragmentManager } from './fragment.js';
import { applyWidgetOptions } from './widget_options.js';
const formDraftStore = new WeakMap();

const formResetStore = new WeakMap();
export function cleanupFormState(root, state, renderedWidgets) {
    const activeForms = new Set(
        [...root.querySelectorAll('[data-viewbolt-form]')]
            .map(node => node.dataset.viewboltForm)
    );

    const drafts = formDraftStore.get(state);
    const resets = formResetStore.get(state);

    if (drafts) {
        for (const [formId, draft] of drafts) {
            if (!activeForms.has(formId)) {
                drafts.delete(formId);
                continue;
            }

            for (const widgetId of draft.keys()) {
                if (!renderedWidgets.has(widgetId)) {
                    draft.delete(widgetId);
                }
            }
        }
    }

    if (resets) {
        for (const widgetId of resets.keys()) {
            if (!renderedWidgets.has(widgetId)) {
                resets.delete(widgetId);
            }
        }
    }
}

export function createStreamlitAdapter(
    root,
    state = {},
    rerun = () => {},
    sessionState = {},
    renderedWidgets = new Set(),
    widgetKeys = new Map(),
    fragmentContext = null
) {
    const stack = [root];

    const generation = globalThis.__viewbolt_generation;

    const isCurrent = () =>
        generation === globalThis.__viewbolt_generation;
    let counts = new Map();
    const registeredKeys = fragmentContext?.registeredKeys ?? new Map();
    const registeredForms = fragmentContext?.registeredForms ?? new Map();

let activeFragment = fragmentContext;
    const storageNamespace =
    'viewbolt:' + globalThis.__viewbolt_app_id;

const persistentStorage = createStorage(
    window.localStorage,
    storageNamespace
);

const temporaryStorage = createStorage(
    window.sessionStorage,
    storageNamespace
);
    const navigator = fragmentContext?.navigator ?? createNavigation(
    root,
    sessionState,
    rerun
);
  if (!formDraftStore.has(state)) {
    formDraftStore.set(state, new Map());
}

const formDrafts = formDraftStore.get(state);
if (!formResetStore.has(state)) {
    formResetStore.set(state, new Map());
}

const formResets = formResetStore.get(state);

function getFormDraft(formId) {
    if (!formDrafts.has(formId)) {
        formDrafts.set(formId, new Map());
    }

    return formDrafts.get(formId);
}

    const target = () => stack[stack.length - 1];
    const fragment = createFragmentManager({
    target,

    fullRerun: rerun,

    createId(name) {
        const base = `${activeFragment?.id ?? ''}/fragment:${name}`;
        const count = counts.get(base) || 0;

        counts.set(base, count + 1);

        return `${base}:${count}`;
    },

    run(container, id, refresh, callback) {

        if (!isCurrent()) return;

        const previousWidgets = new Map();
        const localRenderedWidgets = new Set();

        for (const [widgetId, key] of widgetKeys) {
            if (
                widgetId.includes(id + '/') ||
                (
                    key != null &&
                    registeredKeys.get(String(key)) === id
                )
            ) {
                previousWidgets.set(widgetId, key);
            }
        }

        for (const [key, scope] of registeredKeys) {
            if (scope === id) registeredKeys.delete(key);
        }

        for (const [key, scope] of registeredForms) {
            if (scope === id) registeredForms.delete(key);
        }

        const localAdapter = createStreamlitAdapter(
            container,
            state,
            rerun,
            sessionState,
            localRenderedWidgets,
            widgetKeys,
            {
                id,
                rerun: refresh,
                registeredKeys,
                registeredForms,
                navigator
            }
        );

        function finalize() {

            if (!isCurrent()) return;

            for (const widgetId of localRenderedWidgets) {
                renderedWidgets.add(widgetId);
            }

            for (const [widgetId, key] of previousWidgets) {

                if (localRenderedWidgets.has(widgetId)) {
                    continue;
                }

                renderedWidgets.delete(widgetId);

                delete state[widgetId];
                delete state[`__editor_source__:${widgetId}`];

                widgetKeys.delete(widgetId);

                if (
                    key != null &&
                    !registeredKeys.has(String(key))
                ) {
                    delete sessionState[key];
                }

                for (const draft of formDrafts.values()) {
                    draft.delete(widgetId);
                }
            }
        }

        const previous = globalThis.__viewbolt_fragment_adapter;

        globalThis.__viewbolt_fragment_adapter = localAdapter;

        let result;

        try {
            result = callback();
        } catch (error) {
            finalize();
            throw error;
        } finally {
            globalThis.__viewbolt_fragment_adapter = previous;
        }

        if (result && typeof result.then === 'function') {
            return Promise.resolve(result).finally(finalize);
        }

        finalize();

        return result;
    }

});

    const widgets = new Set([
    'camera_input', 'audio_input', 'datetime_input',
        'input', 'text_input', 'number_input',
        'text_area', 'checkbox', 'toggle',
        'radio', 'selectbox', 'multiselect',
        'pills', 'segmented_control', 'slider',
        'pagination', 'select_slider', 'date_input', 'time_input',
        'color_picker', 'file_uploader', 'feedback',
        'chat_input', 'data_editor'
    ]);

    const layouts = {
        container: null,
        sidebar: null,
        empty: null,
        form: null,
        expander: '.viewbolt-expander-content',
        status: '.viewbolt-status-content',
        spinner: '.viewbolt-spinner-content',
        popover: '.viewbolt-popover-content',
        chat_message: '.viewbolt-chat-content'
    };

    function unpack(args) {
    let kw = {};

    const last = args.at(-1);

    if (
        last &&
        typeof last === 'object' &&
        Object.prototype.hasOwnProperty.call(
            last,
            '__kwargtrans__'
        )
    ) {
        kw = { ...args.pop() };
        delete kw.__kwargtrans__;
    }

    return [args, kw];
}

function executeCallback(callback, args = [], kwargs = {}) {
 if (callback == null) return;

if (typeof callback !== 'function') {
    console.warn("Invalid callback:", callback);
    return;
}

    const parameters = Array.from(args ?? []);

    const named = Object.create(null);

    for (const key of Object.keys(kwargs ?? {})) {
        if (!key.startsWith('__')) {
            named[key] = kwargs[key];
        }
    }

    if (Object.keys(named).length > 0) {
        parameters.push({
            ...named,
            __kwargtrans__: true
        });
    }

    return callback(...parameters);
}
    
    const dialogDecorator = createDialogManager({
        unpack,
        target,
        fragment,

        run(node, callback) {
            stack.push(node);

            try {
                return callback();
            } finally {
                stack.pop();
            }
        }
    });

    function handle(node, path, replace = false, owner = node) {
        return new Proxy({
            __enter__: () => {
                if (replace) node.replaceChildren();

                stack.push(node);
                return handle(node, path, replace, owner);
            },

            __exit__: () => {
                stack.pop();
                return false;
            }
        }, {
            get(obj, method, receiver) {
                if (Reflect.has(obj, method)) {
                    return Reflect.get(obj, method, receiver);
                }

                if (typeof method !== 'string') {
                    return undefined;
                }

                if (method === 'then') {
                    return undefined;
                }

                if (method === 'empty' && replace) {
                    return () => {
                        if (!isCurrent()) return;
                        node.replaceChildren();
                        flushLiveRender(root, node);
                    };
                }

                if (
                    (method === 'update' || method === 'py_update') &&
                    owner.classList.contains('viewbolt-status')
                ) {
                    return (...args) => {
                        const [a, k] = unpack(args);
                        updateStatus(owner, k);
                    };
                }

                return (...args) => {
                    stack.push(node);

                    try {
                        if (replace) node.replaceChildren();

                        const result = render(method, args, path);

                        if (
                            replace &&
                            ['markdown', 'write', 'text',
                             'caption', 'code', 'success',
                             'info', 'warning', 'error',
                             'metric', 'progress'].includes(method)
                        ) {
                            flushLiveRender(root, node);
                        }

                        return result;
                    } finally {
                        stack.pop();
                    }
                };
            }
        });
    }

    function render(type, raw, path = '') {

        if (!isCurrent()) {
            throw Object.assign(
                new Error('Outdated ViewBolt execution'),
                { viewboltControl: 'stop' }
            );
        }
        const widgetRerun = activeFragment?.rerun ?? rerun;

if (!path && activeFragment) {
    path = activeFragment.id;
}
        if (typeof type !== 'string') {
            return undefined;
        }

        let [a, k] = unpack(raw);

        a = normalizeLibraryArguments(type, a);

        if (Object.hasOwn(k, 'data')) {
            k.data = normalizeLibraryArguments(
                type, [k.data]
            )[0];
        }

    if (k.type === undefined) {
    k.type = k.py_metatype ?? k.py_type;
}

        if (type === 'pagination' && k.on_change === 'rerun') k.on_change = undefined;
        if (type === 'pagination' && Object.hasOwn(k, 'py_default')) {
            if (k.default === undefined) {
                k.default = k.py_default;
            }
            delete k.py_default;
        }

        validateWidget(type, a, k);


        const v = a[0] ?? k.label ?? k.body ?? k.data;
        const rawLabel = k.label ?? v ?? '';

        const label =
            typeof rawLabel === 'object' ||
            typeof rawLabel === 'function'
                ? ''
                : String(rawLabel);

        const pageScope =
            navigator.getActivePage()?.url_path ?? 'entry';

        const base = `${pageScope}/${path}/${type}:${label}`;
        const count = counts.get(base) || 0;

        counts.set(base, count + 1);

        const id = k.key != null
            ? `${pageScope}/key:${String(k.key)}`
            : `${base}:${count}`;
        const parentForm =
            (type === 'text' || type === 'title')
                ? null
                : target().closest('[data-viewbolt-form]');

    if (type === 'form') {
        if (parentForm) {
            throw new Error(
                "Forms cannot be nested inside other forms."
            );
        }

        const formKey = String(k.key ?? v ?? '');

        if (!formKey.trim()) {
            throw new Error("Form key cannot be empty.");
        }

        if (registeredForms.has(formKey)) {
            throw new Error(
                `Duplicate form key: "${formKey}"`
            );
        }

        registeredForms.set(
            formKey,
            activeFragment?.id ?? 'root'
        );
    }

    if (type === 'form_submit_button' && !parentForm) {
        throw new Error(
            "form_submit_button must be inside a form."
        );
    }

    if (type === 'button' && parentForm) {
        throw new Error(
            "Use form_submit_button instead of button inside forms."
        );
    }

    if (
        parentForm &&
        widgets.has(type) &&
        k.on_change != null
    ) {
        throw new Error(
            "Only form_submit_button supports callbacks inside forms."
        );
    }

        if (widgets.has(type)) {
    renderedWidgets.add(id);
    widgetKeys.set(id, k.key ?? null);
}
        if (
    k.key != null &&
    (
        widgets.has(type) ||
        type === 'button' ||
        type === 'form_submit_button'
    )
) {
    const key = String(k.key);
    const scope = activeFragment?.id ?? 'root';

    if (registeredKeys.has(key)) {
        throw new Error(
            `Duplicate widget key: "${key}". ` +
            `Every widget must have a unique key.`
        );
    }

    registeredKeys.set(key, scope);
}

        const p = {
            ...k,
            type,
            id,
            key: id,
            label,
            value: v,
            children: []
        };

        const append = node => {
            if (node instanceof Node) {
                target().appendChild(node);
            }

            return node;
        };

        if (
            type === 'text' ||
            type === 'title'
        ) {
            const node = append(renderElement(p, state));

            node.classList.add('viewbolt-rendered');
            node.dataset.viewboltRenderKey = id;
            node.dataset.viewboltType = type;

            return node;
        }

        if (type === 'set_page_config') {

            configureSidebar(
                k.initial_sidebar_state ?? 'auto'
            );

            document.body.classList.toggle(
                'viewbolt-wide',
                k.layout === 'wide'
            );

            configurePage(k);

            return;
        }

        if (type === 'columns' || type === 'tabs') {
            const spec = v ?? k.spec ?? k.tabs ?? 2;

            if (type === 'columns') {
                p.children = (
                    Array.isArray(spec)
                        ? spec
                        : Array.from(
                            { length: Math.max(1, Number(spec) || 1) },
                            () => 1
                        )
                ).map(ratio => ({
                    ratio,
                    children: []
                }));
            } else {
                p.tabs = spec.map(label => ({
                    label,
                    children: []
                }));
            }

            const node = append(renderElement(p, state));

            const children = type === 'columns'
                ? node.children
                : node.querySelector('.viewbolt-tab-panels').children;

            return Array.from(
                children,
                (child, i) => handle(child, `${id}/${i}`)
            );
        }

        if (Object.prototype.hasOwnProperty.call(layouts, type)) {
            const node = renderElement({
                ...p,
                role: v
            }, state);

            if (!(node instanceof Element)) {
                throw new Error(`Invalid layout renderer: ${type}`);
            }

            append(node);
           if (type === 'form') {
    node.dataset.viewboltForm = id;

    node.dataset.clearOnSubmit = String(
        k.clear_on_submit ?? false
    );

    node.dataset.enterToSubmit = String(
        k.enter_to_submit ?? true
    );

    node.addEventListener('submit', e => {
        e.preventDefault();

        const button = e.submitter ??
            node.querySelector(
                '.viewbolt-form-submit:not(:disabled)'
            );

        if (button) {
            button.click();
        }
    });

    node.addEventListener('keydown', e => {
        if (
            e.key === 'Enter' &&
            e.target.matches('input:not([type="button"])') &&
            node.dataset.enterToSubmit === 'false'
        ) {
            e.preventDefault();
        }
    });
}

            if (k.expanded && node.tagName === 'DETAILS') {
                node.open = true;
            }

            const selector = layouts[type];

            const content = selector
                ? node.querySelector(selector) || node
                : node;

            return handle(content, id, type === 'empty', node);
        }

        
        if (type === 'progress') {
            p.value = k.value ?? a[0];
            p.text = k.text ?? a[1];

            const node = append(renderElement(p, state));

            const progressHandle = {
                progress(...args) {
                    const [a, k] = unpack(args);

                    validateProgress(k.value ?? a[0]);

                    updateProgress(
                        node,
                        k.value ?? a[0],
                        k.text ?? a[1]
                    );

                    return progressHandle;
                },

                empty() {
                    node.remove();
                }
            };

            return progressHandle;
        }

        
        if (type === 'write_stream') {
            let stream = a[0] ?? k.stream;

            if (typeof stream === 'function') {
                stream = stream();
            }

            if (!stream || typeof stream[Symbol.iterator] !== 'function') {
                throw new Error("Invalid write_stream iterable");
            }

            const chunks = [];
            let text = "";

            for (const chunk of stream) {
                chunks.push(chunk);

                if (typeof chunk === 'string') {
                    text += chunk;
                } else {
                    if (text) {
                        render('markdown', [text], path);
                        text = "";
                    }

                    render('write', [chunk], path);
                }
            }

            if (text) {
                render('markdown', [text], path);
            }

            return chunks.every(x => typeof x === 'string')
                ? chunks.join('')
                : chunks;
        }

        
        if (type === 'image') {
            p.caption = k.caption ?? a[1];
            p.width = k.width ?? a[2];
        }

        if (type === 'audio' || type === 'video') {
            p.start_time = k.start_time ?? a[2] ?? 0;
            p.end_time = k.end_time;
        }

        if (type === 'download_button') {
            p.file_name = k.file_name ?? a[2];
            p.mime = k.mime ?? a[3];
            p.type_variant = k.type ?? 'secondary';
        }

        if (type === 'link_button') {
            p.type_variant = k.type ?? 'secondary';
        }

        if (type === 'chat_input') {
            p.placeholder = k.placeholder ?? a[0] ?? 'Your message';
        }

        if (type === 'write') {
            p.type = 'markdown';

            p.label = a.map(x =>
                typeof x === 'object'
                    ? JSON.stringify(x)
                    : String(x)
            ).join(' ');
        }

        if (type === 'metric') {
            p.value = k.value ?? a[1];
            p.delta = k.delta ?? a[2];
        }

        if (['image', 'audio', 'video', 'logo'].includes(type)) {
            p.src = v;
            p.label = k.caption ?? '';
        }

        if (type === 'download_button') {
            p.data = k.data ?? a[1];
        }

        if (type === 'link_button') {
            p.url = k.url ?? a[1];
        }

        if (type === 'page_link') {
            const internal = navigator.pageLink(v, {
                ...k,
                label: k.label ?? a[1]
            });

            if (internal) {
                return append(internal);
            }

            if (
                typeof v !== 'string' ||
                !(v.startsWith("https://") || v.startsWith("http://"))
            ) {
                throw new Error('Invalid page link: ' + v);
            }

            p.url = v;
            p.label = k.label ?? a[1] ?? v;
        }

        if (type === 'toast') {
            p.message = v;
        }

        if (
            ['dataframe', 'table', 'data_editor'].includes(type) ||
            (type.endsWith('_chart') || type === 'map')
        ) {
            p.data = k.data ??
                k.figure_or_data ??
                k.figure_or_dot ??
                k.altair_chart ??
                v;

            if (type === 'vega_lite_chart') {
                p.spec = k.spec ?? a[1];
            }
        }

        if (type === 'data_editor') {
            p.columns = k.columns ?? (
                Array.isArray(p.data?.[0])
                    ? p.data[0].map((_, i) => `Column ${i + 1}`)
                    : Object.keys(p.data?.[0] ?? {})
            );
        }

        if (type === 'feedback') {
            p.options = v;
        }

        if ([
            'radio',
            'selectbox',
            'multiselect',
            'pills',
            'segmented_control',
            'select_slider'
        ].includes(type)) {
            p.options = k.options ?? a[1] ?? [];
        }

        
        if (type === 'date_input') {
            p.min = k.min_value ?? a[2];
            p.max = k.max_value ?? a[3];
        }

        if (type === 'datetime_input') {
            p.min = k.min_value ?? a[2];
            p.max = k.max_value ?? a[3];
            p.step = k.step ?? 60;
        }

        if (type === 'time_input') {
            p.step = k.step ?? 900;
        }

        if (type === 'slider') {
            p.min = k.min_value ?? a[1] ?? 0;
            p.max = k.max_value ?? a[2] ?? 100;
            p.step = k.step ?? a[4];
        }

        if (
            widgets.has(type) &&
            k.key != null &&
            Object.prototype.hasOwnProperty.call(sessionState, k.key)
        ) {
            state[id] = sessionState[k.key];
        }

        if (
            widgets.has(type) &&
            k.key != null &&
            !Object.prototype.hasOwnProperty.call(sessionState, k.key)
        ) {
            delete state[id];
            delete state[`__editor_source__:${id}`];
        }

        if (
            widgets.has(type) &&
            !Object.prototype.hasOwnProperty.call(state, id)
        ) {
            let initial = k.value !== undefined
                ? k.value
                : a[1];

            if (['radio', 'selectbox'].includes(type)) {
    const index = k.index !== undefined
        ? k.index
        : a[2] !== undefined
            ? a[2]
            : 0;

    initial = index === null
        ? null
        : p.options[index] ?? null;
}

if (type === 'select_slider') {
    initial = k.value ?? a[2] ?? p.options[0] ?? null;
}

            if (type === 'slider') {
                initial = k.value ?? a[3] ?? p.min;
            }

            if (type === 'number_input') {
                initial = k.value !== undefined
                    ? k.value
                    : a[3] !== undefined
                        ? a[3]
                        : k.min_value ?? a[1] ?? 0;
            }

          if (type === 'multiselect') {
    const value = k.default ?? a[2] ?? [];

    initial = Array.isArray(value)
        ? value
        : [value];
}

if (['pills', 'segmented_control'].includes(type)) {
    const multiple = k.selection_mode === 'multi';

    const value = k.default ?? (multiple ? [] : null);

    initial = multiple
        ? (Array.isArray(value) ? value : [value])
        : value;
}

            
            if (type === 'date_input') {
                const now = new Date();

                const today = [
                    now.getFullYear(),
                    String(now.getMonth() + 1).padStart(2, '0'),
                    String(now.getDate()).padStart(2, '0')
                ].join('-');

                if (initial === undefined || initial === 'today') {
                    initial = today;
                }
            }

            if (type === 'time_input') {
                const now = new Date();

                if (initial === undefined || initial === 'now') {
                    initial = [
                        String(now.getHours()).padStart(2, '0'),
                        String(now.getMinutes()).padStart(2, '0')
                    ].join(':');
                }
            }

            if (type === 'data_editor') {
                initial = p.data ?? [];
            }

            if (type === 'datetime_input') {
                if (initial === undefined || initial === 'now') {
                    const now = new Date();

                    const local = new Date(
                        now.getTime() -
                        now.getTimezoneOffset() * 60000
                    );

                    initial = local.toISOString().slice(0, 16);
                }
            }

            if (['feedback', 'chat_input', 'file_uploader',
                 'audio_input', 'camera_input'].includes(type)) {
                initial = null;
            }

            if (type === 'pagination') initial = k.default ?? 1;
            if (initial !== undefined) {
                state[id] = initial;
            } else if (type !== 'data_editor') {
                state[id] = ({
                    number_input: 0,
                    checkbox: false,
                    toggle: false,
                    color_picker: '#000000'
                })[type] ?? '';
            }
        }

        if (type === 'text_input') {
    p.type = 'input';
    p.input_type = k.type ?? 'default';
}


        if (type === 'file_uploader') {
    const extensions = k.type ?? a[1] ?? [];

    p.accept = (
        Array.isArray(extensions)
            ? extensions
            : [extensions]
    ).map(ext =>
        ext.startsWith('.') ? ext : '.' + ext
    ).join(',');

    p.accept_multiple_files =
        k.accept_multiple_files ?? a[2] ?? false;

    if (p.accept_multiple_files && state[id] == null) {
        state[id] = [];
    }
}

        if (type === 'pagination') {
            p.num_pages = a[0] ?? k.num_pages;
            const page = state[id];
            state[id] = Number.isSafeInteger(page)
                ? Math.max(1, Math.min(page, p.num_pages)) : (k.default ?? 1);
        }

        let componentState = state;

if (parentForm && widgets.has(type)) {
    const draft = getFormDraft(
        parentForm.dataset.viewboltForm
    );

    if (!draft.has(id)) {
        draft.set(id, {
            value: state[id],
            key: k.key,
            initial: state[id]
        });
    }

    componentState = new Proxy(state, {
        get(target, key, receiver) {
            if (key === id) {
                return draft.get(id)?.value;
            }

            return Reflect.get(target, key, receiver);
        },

        set(target, key, value, receiver) {
            if (key === id) {
                draft.get(id).value = value;
                return true;
            }

            return Reflect.set(
                target, key, value, receiver
            );
        }
    });
}

const node = append(renderElement(p, componentState));

        if (!(node instanceof Element)) {
            return node;
        }

        node.classList.add('viewbolt-rendered');
        node.dataset.viewboltRenderKey = id;
node.dataset.viewboltType = type;

        const controls = [
            ...(node.matches('input,textarea,select,button') ? [node] : []),
            ...node.querySelectorAll('input,textarea,select,button')
        ];
controls.forEach((control, i) => {
    control.dataset.viewboltKey = `${id}/${i}`;
});

if (
    widgets.has(type) ||
    type === 'button' ||
    type === 'form_submit_button'
) {
    applyWidgetOptions(node, type, k, controls);
}

       

  if (type === 'button' || type === 'form_submit_button') {
    node.addEventListener('click', async e => {
        e.preventDefault();

        if (k.disabled) return;

       if (type === 'form_submit_button') {
    const form = node.closest('[data-viewbolt-form]');

    if (!form) {
        console.error(
            "Submit button must be inside a form"
        );
        return;
    }

    const formId = form.dataset.viewboltForm;
    const draft = getFormDraft(formId);

    for (const [widgetId, item] of draft) {
        state[widgetId] = item.value;

        if (item.key != null) {
            sessionState[item.key] = item.value;
        }
    }
    if (form.dataset.clearOnSubmit === 'true') {
    for (const [widgetId, item] of draft) {
        formResets.set(widgetId, {
            value: item.initial,
            key: item.key
        });
    }
}
}

        state[id] = true;
        if (widgetRerun.viewboltCallback?.(id)) return;

        try {
            await executeCallback(
                k.on_click,
                k.args,
                k.kwargs
            );
        } catch (error) {
            reportError(error, 'callback');
            console.error('ViewBolt callback error:', error);
        }

        if (!node.isConnected) return;

        cancelScheduledRerun(widgetRerun);
        widgetRerun();
    });

    const clicked = state[id] === true;

    state[id] = false;

    return clicked;
}

        if (widgets.has(type)) {
            if (type === 'number_input') {
                const input = node.querySelector('input');

                if (input) {
                    const min = k.min_value ?? a[1];
                    const max = k.max_value ?? a[2];
                    const step = k.step ?? a[4];

                    if (min != null) input.min = min;
                    if (max != null) input.max = max;
                    const decimal = [
                        min, max, state[id]
                    ].some(v =>
                        v != null &&
                        !Number.isInteger(Number(v))
                    );

                    input.step = step ?? (decimal ? 0.01 : 1);
                }
            }

            if (type === 'text_input' || type === 'text_area') {
                const input = node.querySelector('input,textarea');

                if (input) {
                    input.placeholder = k.placeholder ?? '';
                }
            }



          const form = node.closest('[data-viewbolt-form]');

const syncSession = () => {
    if (form) {
        const draft = getFormDraft(
            form.dataset.viewboltForm
        );

        const item = draft.get(id);

        if (item) {
            item.value = componentState[id];
        } else {
            draft.set(id, {
                value: componentState[id],
                key: k.key,
                initial: state[id]
            });
        }

        return;
    }

    if (k.key != null) {
        sessionState[k.key] = state[id];
    }
};

            let liveTimer = null;

const liveEnabled =
    ['input', 'text_input', 'text_area'].includes(type) &&
    (k.live === true || typeof k.live === 'string');

let liveDelay = 250;

if (typeof k.live === 'string') {
    const match = k.live.match(/^(\d+)ms$/);

    if (match) {
        liveDelay = Number(match[1]);
    }
}

          const update = async () => {
    if (!node.isConnected) return;

    clearTimeout(liveTimer);
    liveTimer = null;

    syncSession();

if (form) return;
    if (k.on_change === 'ignore') {
        clearTimeout(liveTimer);
        return;
    }

    if (widgetRerun.viewboltCallback?.(id)) return;
    try {
        await executeCallback(
            k.on_change,
            k.args,
            k.kwargs
        );
    } catch (error) {
        reportError(error, 'callback');
            console.error('ViewBolt callback error:', error);
    }

    if (!node.isConnected) return;

    // Keep scheduler cancellation and same-turn batching even on fast commits.
    const fastCommit = !liveEnabled && widgetRerun.viewboltReactiveCommit === true;
    scheduleRerun(widgetRerun, fastCommit ? 0 : 150);
};

           node.addEventListener('input', e => {
    if (['input', 'text_input', 'text_area'].includes(type)) {
       componentState[id] = e.target.value;
        syncSession();

        if (liveEnabled && !form) {
            clearTimeout(liveTimer);

            liveTimer = setTimeout(() => {
                if (node.isConnected) {
                    update();
                }
            }, liveDelay);
        }
    }
});

            node.addEventListener('change', e => {
                if (liveEnabled && !form) {
    return;
}
               

                update();
            });

            if (['pills', 'segmented_control', 'feedback'].includes(type)) {
                node.addEventListener('click', e => {
                    if (e.target.closest('button')) {
                        update();
                    }
                });
            }

            if (type === 'chat_input') {
                node.addEventListener('viewbolt-chat-submit', async () => {
                    syncSession();

                    try {
                        if (typeof k.on_submit === 'function') {
                            await executeCallback(
                                k.on_submit,
                                k.args,
                                k.kwargs
                            );
                        }
                    } catch (error) {
                        reportError(error, 'chat_callback');
                        console.error('Chat callback failed:', error);
                    } finally {
                        if (node.isConnected) {
                            cancelScheduledRerun(widgetRerun);
                            widgetRerun();
                        }
                    }
                });

                const message = state[id];

                state[id] = null;

                return message;
            }

           if (k.key != null) {
    if (!form || !Object.prototype.hasOwnProperty.call(
        sessionState, k.key
    )) {
        sessionState[k.key] = state[id];
    }
}

const result = state[id];

if (form && formResets.has(id)) {
    const reset = formResets.get(id);

    formResets.delete(id);

    const draft = getFormDraft(
        form.dataset.viewboltForm
    );

    const item = draft.get(id);

    if (item) {
        item.value = reset.value;
    }

    state[id] = reset.value;

    if (reset.key != null) {
        sessionState[reset.key] = reset.value;
    }

    const freshNode = renderElement(
        p,
        componentState
    );

    const oldControls = node.querySelectorAll(
        'input, textarea, select'
    );

    const newControls = freshNode.querySelectorAll(
        'input, textarea, select'
    );

    oldControls.forEach((control, index) => {
        const fresh = newControls[index];

        if (!fresh) return;

        if (control.type !== 'file') {
            control.value = fresh.value;
        }

        if ('checked' in control) {
            control.checked = fresh.checked;
        }

        if (control.tagName === 'SELECT') {
            [...control.options].forEach((option, i) => {
                option.selected =
                    fresh.options[i]?.selected ?? false;
            });
        }
    });
}

return result;
        }

        return node;
    }

    return new Proxy({}, {
        get(target, method, receiver) {
            if (Reflect.has(target, method)) {
                return Reflect.get(target, method, receiver);
            }

            if (typeof method !== 'string') {
                return undefined;
            }

            if (method === 'then') {
                return undefined;
            }

            if (method === 'column_config') {
                return columnConfig;
            }

            
            if (method === 'dialog') {
                return dialogDecorator;
            }

            if (method === 'websocket' || method === 'sse') {
                return (...args) => {
                    if (!isCurrent()) throw Object.assign(new Error('Outdated connection'), {
                        viewboltControl: 'stop'
                    });
                    const [a, k] = unpack(args);
                    if (a.length > 1 || (a.length && Object.hasOwn(k, 'url'))) {
                        throw new Error('st.' + method + '() expects one URL');
                    }
                    const url = a[0] ?? k.url;
                    delete k.url;
                    const open = method === 'sse' ? createEventSource : createWebSocket;
                    return open(url, k, rerun);
                };
            }

            if (method === 'context') return browserContext;
            if (method === 'session_state') {
                return sessionState;
            }
            if (method === 'files') {
    return fileBridge;
}

            // ==============================================
             // ==============================================
              // ==============================================
               // ==============================================
                // ==============================================
                 // ==============================================
                 
                  // ==============================================
            if (method === 'local_storage') {
    return persistentStorage;
}

if (method === 'session_storage') {
    return temporaryStorage;
}
            if (method === 'route_params') return navigator.getRouteParams();
            if (method === 'route_path') return navigator.getRoutePath();
            if (method === 'Page') {
    return navigator.Page;
}

if (method === 'switch_page') {
    return navigator.switchPage;
}

if (method === 'navigation') {
    return navigator.navigation;
}
            if (method === 'cache_data') {
    return cacheData;
}

if (method === 'cache_resource') {
    return cacheResource;
}
if (method === 'fragment') {
    return fragment;
}

            if (method === 'rerun') {
                return () => {
                    throw Object.assign(
                        new Error('ViewBolt rerun'),
                        { viewboltControl: 'rerun' }
                    );
                };
            }

            if (method === 'stop') {
                return () => {
                    throw Object.assign(
                        new Error('ViewBolt stop'),
                        { viewboltControl: 'stop' }
                    );
                };
            }

            if (method === 'sidebar') {
                let node = root.querySelector(
                    ':scope > .viewbolt-sidebar'
                );

                if (!node) {
                    node = renderElement({
                        type: 'sidebar',
                        children: []
                    }, state);

                    root.appendChild(node);
                }

                const h = handle(node, 'sidebar');

                return new Proxy(() => h, {
                    get(target, key, receiver) {
                        if (
                            typeof key !== 'string' ||
                            Reflect.has(target, key)
                        ) {
                            return Reflect.get(target, key, receiver);
                        }

                        if (key === 'then') {
                            return undefined;
                        }

                        return h[key];
                    }
                });
            }

            if (method === 'set_theme') {
                return (...args) => {
                    const [a, k] = unpack(args);
                    configureTheme({
                        ...(a[0] ?? {}),
                        ...k
                    });
                };
            }

            if (method === 'reset_theme') {
                return resetTheme;
            }

            if (method === 'theme_mode') {
                return setTheme;
            }

            return (...args) => render(method, args);
        }
    });
}
