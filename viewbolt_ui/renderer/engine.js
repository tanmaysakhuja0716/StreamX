import {
    recordPerformance,
    getPerformanceReport,
    resetPerformance
} from "./core/performance.js";

globalThis.__viewbolt_profile = getPerformanceReport;
globalThis.__viewbolt_reset_profile = resetPerformance;

import { registerLiveRender } from "./core/live_render.js";
import { bindRouter } from "./core/router.js";
import { debug } from './debug_config.js';

globalThis.__viewbolt_debug = debug;

if (debug) {
    console.info("ViewBolt debug mode enabled");
}

import {
    getDiagnostics,
    getLastError,
    clearDiagnostics,
    getDiagnosticStats,
    reportError
} from './core/diagnostics.js';

globalThis.__viewbolt_errors = getDiagnostics;
globalThis.__viewbolt_last_error = getLastError;
globalThis.__viewbolt_clear_errors = clearDiagnostics;
globalThis.__viewbolt_error_stats = getDiagnosticStats;

window.addEventListener("error", event => {
    reportError(
        event.error ?? event.message,
        "browser"
    );
});

window.addEventListener("unhandledrejection", event => {
    reportError(
        event.reason,
        "unhandled_promise"
    );
});

import {
    getSchedulerStats,
    resetSchedulerStats,
    cancelScheduledRerun
} from './core/scheduler.js';

globalThis.__viewbolt_scheduler = getSchedulerStats;
globalThis.__viewbolt_reset_scheduler = resetSchedulerStats;

import { getLibraryStats } from './core/library_loader.js';

globalThis.__viewbolt_libraries = getLibraryStats;

import {
    getMarkdownCacheStats,
    clearMarkdownCache
} from './components/markdown.js';

globalThis.__viewbolt_markdown_cache = getMarkdownCacheStats;
globalThis.__viewbolt_clear_markdown_cache = clearMarkdownCache;

import { getCacheStats } from './core/cache.js';
import './libraries/index.js';
import { mathBridge } from './core/math.js';
import { randomBridge } from './core/random.js';
import { cleanupFormState } from './core/streamlit_adapter.js';
import { syncSidebar } from './core/sidebar.js';
import { registerPythonLocations } from './core/python_locations.js';
import { renderRuntimeError } from './core/runtime_error.js';

import { entry, appId } from './python_app.js';
import { initializeHybrid } from './hybrid/loader.js';
globalThis.__viewbolt_app_id = appId;
import { createStreamlitAdapter } from './core/streamlit_adapter.js';
import { jsonBridge } from './core/json.js';
import { createHTTP } from './core/http_adapter.js';
import { sweepRealtime } from './core/websocket.js';
import {
    reconcile,
    getReconcileStats
} from './core/reconcile.js';

globalThis.__viewbolt_reconcile = getReconcileStats;
import { createSessionState } from './core/session_state.js';
const clients = createHTTP();
globalThis.__viewbolt_requests = clients.requests;
globalThis.__viewbolt_httpx2 = clients.httpx2;

globalThis.__viewbolt_http_stats = () =>
    globalThis.__viewbolt_requests.getRequestStats();
globalThis.__viewbolt_json = jsonBridge;
globalThis.__viewbolt_math = mathBridge;
globalThis.__viewbolt_random = randomBridge;

const app = document.getElementById('app');
const state = Object.create(null);
const widgetKeys = new Map();
const sessionState = createSessionState();

let running = false;
let pending = false;
let compiledApp = null;
let reactiveView = null;
let reactiveDisabled = false;
let lastFullDiagnostic = null;

function fullDiagnostic(reason, generation, phase = 'analysis') {
    const match = phase === 'analysis' && /^line (\d+): (.*)$/.exec(reason);
    const detail = match ? match[2] : reason;
    const line = match ? Number(match[1]) : null;
    let code = 'unsupported-pattern';
    let hint = 'Full reruns are active. Check the reported Python statement.';
    if (phase !== 'analysis') {
        code = 'reactive-' + phase;
        hint = 'Inspect the browser console with --debug to investigate the failed reactive view.';
    } else if (detail === 'Full rerun requested by directive') {
        code = 'explicit-full';
        hint = 'Remove the first-line full directive to enable automatic selection.';
    } else if (detail === 'No tracked widgets') {
        code = 'static';
        hint = 'No tracked inputs require selective updates.';
    } else if (detail.startsWith('untracked import ') || /statement ImportFrom$/.test(detail)) {
        code = 'import';
        hint = 'This import is outside the reactive subset. The app can still use its ordinary runtime.';
    } else if (/automatic writes|HTTP|response assignment|response name|response display/.test(detail)) {
        code = 'http';
        hint = 'Review request dependencies and guard writes with explicit user actions.';
    } else if (detail.startsWith('Analyzer fallback:') || detail === 'Reactive compilation failed') {
        code = 'compiler';
        hint = 'The reactive compiler could not generate a plan. Keep a minimal example for diagnosis.';
    } else if (/widget/.test(detail)) {
        code = 'widget';
        hint = 'Check widget keys, static arguments and supported options.';
    }
    return { mode: 'full', phase, generation, code, line, reason, hint };
}

function publishFull(reason, generation, phase) {
    const report = fullDiagnostic(reason, generation, phase);
    globalThis.__viewbolt_reactive = report;
    const key = report.phase + ' ' + reason;
    if (debug && key !== lastFullDiagnostic) console.info('[ViewBolt execution]', report);
    lastFullDiagnostic = key;
}

globalThis.__viewbolt_generation = 0;

globalThis.__viewbolt_memory = () => ({
    widget_state_entries: Object.keys(state).length,
    registered_widgets: widgetKeys.size,
    dom_elements: app.querySelectorAll('*').length,
    cache: getCacheStats(),
    heap_bytes: performance.memory?.usedJSHeapSize ?? null
});


async function loadPythonApp() {
    cancelScheduledRerun(loadPythonApp);

    pending = true;

    if (running) return;

    running = true;

    let consecutiveReruns = 0;

    try {
        while (pending) {
            pending = false;

            reactiveView?.dispose();
            reactiveView = null;
            globalThis.__viewbolt_generation++;
            sweepRealtime(true);

            globalThis.__viewbolt_requests.cancelObsoleteRequests(
                globalThis.__viewbolt_generation
            );
            const runStart = performance.now();

            let importTime = 0;
            let executionTime = 0;

            const sidebarScroll = app.querySelector(
                ':scope > .viewbolt-sidebar'
            )?.scrollTop ?? 0;

            const x = window.scrollX;
            const y = window.scrollY;

            const scrollPositions = [
                document.scrollingElement,
                app,
                ...app.querySelectorAll('*')
            ].filter(node =>
                node && (
                    node.scrollTop !== 0 ||
                    node.scrollLeft !== 0
                )
            ).map(node => ({
                node,
                key: node.dataset?.viewboltRenderKey,
                top: node.scrollTop,
                left: node.scrollLeft
            }));

            let userScrolled = false;

            function markUserScroll() {
                userScrolled = true;
            }

            function restoreScroll() {
                if (userScrolled) return;

                let renderKeyIndex = null;

                for (const item of scrollPositions) {
                    let target = item.node;

                    if (!target.isConnected && item.key) {
                        if (!renderKeyIndex) {
                            renderKeyIndex = new Map();

                            for (const node of app.querySelectorAll(
                                '[data-viewbolt-render-key]'
                            )) {
                                const renderKey =
                                    node.dataset.viewboltRenderKey;

                                if (!renderKeyIndex.has(renderKey)) {
                                    renderKeyIndex.set(renderKey, node);
                                }
                            }
                        }

                        target = renderKeyIndex.get(item.key);
                    }

                    if (target?.isConnected) {
                        target.scrollTop = item.top;
                        target.scrollLeft = item.left;
                    }
                }

                window.scrollTo({
                    left: x,
                    top: y,
                    behavior: 'instant'
                });
            }

            const active = document.activeElement;
            const key = active?.dataset?.viewboltKey;

            let start = null;
            let end = null;

            try {
                start = active?.selectionStart;
                end = active?.selectionEnd;
            } catch {}

            const open = [...app.querySelectorAll('details')]
                .map(node => node.open);

            const buffer = document.createElement('div');

            const liveGeneration = globalThis.__viewbolt_generation;

            const finishLiveRender = registerLiveRender(
                buffer,
                app,
                () => liveGeneration === globalThis.__viewbolt_generation
            );

           const renderedWidgets = new Set();

globalThis.__viewbolt_adapter = createStreamlitAdapter(
    buffer,
    state,
    loadPythonApp,
    sessionState,
    renderedWidgets,
    widgetKeys
);

            try {
                if (!compiledApp) {
    const importStart = performance.now();

    if (entry !== './compile_error.js') {
        await initializeHybrid(entry);
    }

    compiledApp = await import(entry);
    registerPythonLocations(new URL(entry, import.meta.url), compiledApp.__viewbolt_locations__);

    importTime = performance.now() - importStart;
}

const executionStart = performance.now();

try {
    if (compiledApp.sx_reactive_reason) {
        publishFull(compiledApp.sx_reactive_reason, liveGeneration);
        if (compiledApp.sx_reactive_detail) {
            globalThis.__viewbolt_reactive.plannerDetail = compiledApp.sx_reactive_detail;
        }
    } else if (reactiveDisabled && globalThis.__viewbolt_reactive?.mode === 'full') {
        globalThis.__viewbolt_reactive.generation = liveGeneration;
    }
    if (compiledApp.sx_reactive_graph && !reactiveDisabled) {
        try {
            const { mountReactive } = await import('./core/reactive_browser.js');
            reactiveView = mountReactive({
                compiledApp, buffer, state, sessionState, renderedWidgets,
                widgetKeys, generation: liveGeneration,
                fallback(error) {
                    reactiveDisabled = true;
                    publishFull(String(error), liveGeneration, 'update');
                    if (debug) console.warn('ViewBolt reactive fallback', error);
                    loadPythonApp();
                }
            });
        } catch (error) {
            reactiveDisabled = true;
            buffer.replaceChildren();
            renderedWidgets.clear();
            publishFull(String(error), liveGeneration, 'mount');
            if (debug) console.warn('ViewBolt reactive mount failed', error);
        }
    }
    if (!reactiveView) await compiledApp.runApp();
} finally {
    sweepRealtime();
    executionTime = performance.now() - executionStart;

    globalThis.__viewbolt_execution_time = executionTime;
}

            } catch (error) {
                if (error?.viewboltControl === 'rerun') {
                    consecutiveReruns++;

                    if (consecutiveReruns > 50) {
                        pending = false;

                        buffer.replaceChildren();

                        buffer.append(renderRuntimeError(
                            new Error("Too many consecutive reruns. Check st.rerun().")
                        ));
                    } else {
                        pending = true;

                        await new Promise(
                            resolve => setTimeout(resolve, 0)
                        );

                        finishLiveRender();
                        continue;
                    }
                }

                if (
                    error?.viewboltControl !== 'stop' &&
                    error?.viewboltControl !== 'rerun'
                ) {
                    if (debug && error?.viewboltTitle) console.error(error);

                    buffer.append(renderRuntimeError(error));
                }
            }

            finishLiveRender();

            buffer.querySelectorAll('details').forEach((node, i) => {
                if (open[i] !== undefined) {
                    node.open = open[i];
                }
            });

const renderStart = performance.now();
const preparationTime = renderStart - runStart;
const activeSessionKeys = new Set();

for (const [id, key] of widgetKeys) {
    if (key != null && renderedWidgets.has(id)) {
        activeSessionKeys.add(key);
    }
}

for (const [id, key] of widgetKeys) {
    if (!renderedWidgets.has(id)) {
        delete state[id];
        delete state[`__editor_source__:${id}`];

        if (key != null && !activeSessionKeys.has(key)) {
            delete sessionState[key];
        }

        widgetKeys.delete(id);
    }
}
cleanupFormState(buffer, state, renderedWidgets);

const reconcileStart = performance.now();

reconcile(app, buffer);

const reconcileTime = performance.now() - reconcileStart;

syncSidebar(app, sidebarScroll);

const renderTime = performance.now() - renderStart;

globalThis.__viewbolt_performance = {
    execution_ms: Number(
        (globalThis.__viewbolt_execution_time ?? 0).toFixed(2)
    ),
    reconciliation_ms: Number(renderTime.toFixed(2)),
    total_ms: Number(
        (performance.now() - runStart).toFixed(2)
    ),
    elements: app.querySelectorAll('*').length
};

recordPerformance("application", {
    ...globalThis.__viewbolt_performance,
    import_ms: importTime,
    execution_ms: executionTime,
    preparation_ms: Math.max(
        0,
        preparationTime - executionTime - importTime
    ),
    dom_reconciliation_ms: reconcileTime,
    cleanup_and_sidebar_ms: Math.max(
        0,
        renderTime - reconcileTime
    )
});

if (debug) {
    console.table(globalThis.__viewbolt_performance);
}


            let next = null;

            if (key !== undefined) {
                if (active?.isConnected &&
                    app.contains(active) &&
                    active.dataset?.viewboltKey === key) {
                    next = active;
                } else {
                    for (const node of app.querySelectorAll(
                        '[data-viewbolt-key]'
                    )) {
                        if (node.dataset.viewboltKey === key) {
                            next = node;
                            break;
                        }
                    }
                }
            }

            if (next) {
                next.focus({ preventScroll: true });

                try {
                    if (start != null) {
                        next.setSelectionRange(start, end);
                    }
                } catch {}
            }

            window.addEventListener(
                'wheel', markUserScroll,
                { passive: true, capture: true }
            );

            window.addEventListener(
                'touchmove', markUserScroll,
                { passive: true, capture: true }
            );

            try {
            restoreScroll();

            await new Promise(resolve => {
                let finished = false;
                let frame = null;

                function finish() {
                    if (finished) return;

                    finished = true;

                    clearTimeout(timeout);

                    if (frame !== null) {
                        cancelAnimationFrame(frame);
                    }

                    resolve();
                }

                const timeout = setTimeout(finish, 100);

                if (document.hidden) {
                    finish();
                    return;
                }

                frame = requestAnimationFrame(() => {
                    if (finished) return;

                    restoreScroll();

                    frame = requestAnimationFrame(() => {
                        if (finished) return;

                        restoreScroll();
                        finish();
                    });
                });
            });
            } finally {
                window.removeEventListener(
                    'wheel', markUserScroll, true
                );

                window.removeEventListener(
                    'touchmove', markUserScroll, true
                );
            }
        }
    } finally {
        running = false;
    }
}

bindRouter(loadPythonApp);
window.addEventListener('pageshow', event => {
    if (event.persisted) loadPythonApp();
});

loadPythonApp();
