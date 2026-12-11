export function renderAudioInput(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const button = document.createElement("button");
    const clear = document.createElement("button");
    const info = document.createElement("div");
    const preview = document.createElement("audio");

    label.textContent = element.label;

    button.type = "button";
    button.textContent = "Start recording";

    clear.type = "button";
    clear.textContent = "Clear recording";

    button.disabled = Boolean(element.disabled);
    clear.disabled = Boolean(element.disabled);

    preview.controls = true;
    preview.hidden = true;

    let stream = null;
    let recorder = null;
    let chunks = [];
    let busy = false;
    let previewURL = null;

    function releaseStream() {
        stream?.getTracks().forEach(track => track.stop());
        stream = null;
    }

    function releasePreview() {
        preview.pause();
        preview.removeAttribute("src");

        if (previewURL) {
            URL.revokeObjectURL(previewURL);
            previewURL = null;
        }

        preview.hidden = true;
    }

    function showRecording(file) {
        releasePreview();

        if (!(file instanceof Blob)) {
            clear.hidden = true;
            info.textContent = "No recording";
            return;
        }

        previewURL = URL.createObjectURL(file);
        preview.src = previewURL;
        preview.hidden = false;
        clear.hidden = false;

        info.textContent =
            `${file.name} - ${(file.size / 1024).toFixed(1)} KB`;
    }

    const observer = new MutationObserver(() => {
        if (!wrapper.isConnected) {
            if (recorder?.state === "recording") {
                recorder.stop();
            }

            releaseStream();
            releasePreview();
            observer.disconnect();
        }
    });

    function observe() {
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    function notify() {
        wrapper.dispatchEvent(
            new Event("change", { bubbles: true })
        );
    }

    button.addEventListener("click", async event => {
        event.stopPropagation();

        if (busy || element.disabled) return;

        if (recorder?.state === "recording") {
            button.disabled = true;
            recorder.stop();
            return;
        }

        busy = true;
        button.disabled = true;

        try {
            if (!navigator.mediaDevices?.getUserMedia ||
                !globalThis.MediaRecorder) {
                throw new Error("Audio recording is not supported.");
            }

            stream = await navigator.mediaDevices.getUserMedia({
                audio: true,
                video: false
            });

            if (!wrapper.isConnected) {
                releaseStream();
                return;
            }

            observe();

            chunks = [];
            recorder = new MediaRecorder(stream);

            recorder.ondataavailable = event => {
                if (event.data.size) {
                    chunks.push(event.data);
                }
            };

            recorder.onstop = () => {
                releaseStream();

                if (!wrapper.isConnected) {
                    chunks = [];
                    return;
                }

                const mime = recorder.mimeType ||
                    chunks[0]?.type || "audio/webm";

                const extension = mime.includes("mp4")
                    ? "m4a"
                    : mime.includes("ogg")
                    ? "ogg"
                    : "webm";

                const file = new File(
                    chunks,
                    `recording.${extension}`,
                    { type: mime }
                );

                chunks = [];

                state[element.id] = file;

                button.textContent = "Start recording";
                button.disabled = Boolean(element.disabled);

                showRecording(file);
                notify();
            };

            recorder.onerror = event => {
                releaseStream();
                chunks = [];
                button.textContent = "Start recording";
                button.disabled = Boolean(element.disabled);
                info.textContent = event.error?.message ||
                    "Recording failed";
            };

            recorder.start();

            button.textContent = "Stop recording";
            info.textContent = "Recording...";
        } catch (error) {
            releaseStream();
            info.textContent = error.message;
        } finally {
            busy = false;
            button.disabled = Boolean(element.disabled);
        }
    });

    clear.addEventListener("click", event => {
        event.stopPropagation();

        if (recorder?.state === "recording" || busy) return;

        state[element.id] = null;
        showRecording(null);
        notify();
    });

    wrapper.append(label, button, clear, info, preview);

    showRecording(state[element.id]);

    if (previewURL) observe();

    return wrapper;
}
