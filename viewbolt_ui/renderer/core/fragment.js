import { recordPerformance } from "./performance.js";
import { cancelScheduledRerun } from "./scheduler.js";
import { registerLiveRender } from "./live_render.js";
import { renderRuntimeError } from './runtime_error.js';
import { reconcile } from './reconcile.js';



export function createFragmentManager(context) {
    function decorate(fn) {
        return function (...args) {
            const id = context.createId(fn.name);

            const generation = globalThis.__viewbolt_generation;

            const isCurrent = () =>
                generation === globalThis.__viewbolt_generation;

            const wrapper = document.createElement('div');

            wrapper.className = 'viewbolt-fragment';
            wrapper.dataset.viewboltFragment = id;

            context.target().appendChild(wrapper);

            let running = false;
            let pending = false;
            let requestedVersion = 0;

            function execute(container) {
                return context.run(
                    container,
                    id,
                    rerunFragment,
                    () => fn(...args)
                );
            }

            async function rerunFragment() {
                if (!wrapper.isConnected || !isCurrent()) return;

                requestedVersion++;
                pending = true;

                if (running) return;

                running = true;

                try {
                    while (
                        pending &&
                        isCurrent() &&
                        wrapper.isConnected
                    ) {
                        pending = false;

                        const executionVersion = requestedVersion;

                        const profileStart = performance.now();

                        const active = document.activeElement;
                        const key = active?.dataset?.viewboltKey;

                        let start = null;
                        let end = null;

                        try {
                            start = active?.selectionStart;
                            end = active?.selectionEnd;
                        } catch {}

                        const open = [...wrapper.querySelectorAll('details')]
                            .map(node => node.open);

                        const buffer = document.createElement('div');

                        const finishLiveRender = registerLiveRender(
                            buffer,
                            wrapper,
                            () => isCurrent() &&
                                wrapper.isConnected &&
                                executionVersion === requestedVersion
                        );

                        try {
                            await execute(buffer);
                        } catch (error) {
                            if (
                                !isCurrent() ||
                                !wrapper.isConnected
                            ) return;

                            if (error?.viewboltControl === 'rerun') {
                                context.fullRerun();
                                return;
                            }

                            if (error?.viewboltControl !== 'stop') {
                                console.error(error);

                                buffer.appendChild(renderRuntimeError(error));
                            }
                        }

                        finally {
                            finishLiveRender();
                        }

                        buffer.querySelectorAll('details')
                            .forEach((node, i) => {
                                if (open[i] !== undefined) {
                                    node.open = open[i];
                                }
                            });

                        if (!wrapper.isConnected || !isCurrent()) return;

                        if (executionVersion !== requestedVersion) {
                            continue;
                        }

                        const latestX = window.scrollX;
                        const latestY = window.scrollY;

                        const reconcileStart = performance.now();

                        reconcile(wrapper, buffer);

                        recordPerformance("fragment", {
                            preparation_and_execution_ms:
                                reconcileStart - profileStart,

                            reconciliation_ms:
                                performance.now() - reconcileStart,

                            total_ms:
                                performance.now() - profileStart,

                            elements:
                                wrapper.querySelectorAll("*").length
                        });

                        const next = [...wrapper.querySelectorAll(
                            '[data-viewbolt-key]'
                        )].find(node => node.dataset.viewboltKey === key);

                        if (next) {
                            next.focus({ preventScroll: true });

                            try {
                                if (start != null) {
                                    next.setSelectionRange(start, end);
                                }
                            } catch {}
                        }

                        window.scrollTo({
                            left: latestX,
                            top: latestY,
                            behavior: 'instant'
                        });
                    }
                } finally {
                    running = false;

                    if (
                        !isCurrent() ||
                        !wrapper.isConnected
                    ) {
                        pending = false;
                        cancelScheduledRerun(rerunFragment);
                    }
                }
            }

            return execute(wrapper);
        };
    }

    return function fragment(first) {
        if (typeof first === 'function') {
            return decorate(first);
        }

        return fn => decorate(fn);
    };
}