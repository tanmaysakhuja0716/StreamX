import { showCompilationError } from "./compilation_error.js";

let currentVersion = null;
let hadCompilationError = false;

async function checkVersion() {
    try {
        const response = await fetch(
            "/__viewbolt_version",
            { cache: "no-store" }
        );

        if (!response.ok) return;

        const data = await response.json();

        if (currentVersion === null) {
            currentVersion = data.version;
        }

        showCompilationError(data.error ?? null);

        if (data.error) {
            hadCompilationError = true;
            return;
        }

        if (
            hadCompilationError ||
            data.version !== currentVersion
        ) {
            window.location.reload();
            return;
        }

    } catch (error) {
        // Retry when the development server becomes available.
    } finally {
        setTimeout(checkVersion, 1000);
    }
}

checkVersion();
