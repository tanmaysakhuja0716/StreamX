import { numpyBridge } from './numpy.js';
import { pandasBridge } from './pandas.js';
import { statisticsBridge } from './statistics.js';
import { reBridge } from './re.js';
import { datetimeBridge } from './datetime.js';

const libraries = new Map();

export function registerPythonLibrary(name, bridge) {
    if (libraries.has(name)) {
        throw new Error(`Library already registered: ${name}`);
    }

    libraries.set(name, bridge);
}

export function getPythonLibrary(name) {
    if (!libraries.has(name)) {
        throw new Error(`Unsupported Python library: ${name}`);
    }

    return libraries.get(name);
}

export function getPythonLibraries() {
    return [...libraries.keys()];
}

registerPythonLibrary("datetime", datetimeBridge);

globalThis.__viewbolt_library = getPythonLibrary;
globalThis.__viewbolt_libraries = getPythonLibraries;

registerPythonLibrary("statistics", statisticsBridge);
registerPythonLibrary("re", reBridge);

registerPythonLibrary("numpy", numpyBridge);
registerPythonLibrary("pandas", pandasBridge);
