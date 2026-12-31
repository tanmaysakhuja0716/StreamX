export function renderCameraInput(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const video = document.createElement("video");
    const preview = document.createElement("img");
    const button = document.createElement("button");
    const info = document.createElement("div");

    wrapper.className = "viewbolt-camera-input";

    label.textContent = element.label;

    video.autoplay = true;
    video.playsInline = true;
    video.muted = true;
    video.hidden = true;

    preview.hidden = true;

    button.type = "button";
    button.textContent = "Open camera";
    button.disabled = Boolean(element.disabled);

    let stream = null;
    let busy = false;

    function stopCamera() {
        stream?.getTracks().forEach(track => track.stop());
        stream = null;
        observer.disconnect();
        video.srcObject = null;
        video.hidden = true;
    }

    function showPhoto(file) {
        const reader = new FileReader();

        reader.onload = () => {
            preview.src = reader.result;
            preview.hidden = false;
        };

        reader.readAsDataURL(file);

        button.textContent = "Retake photo";
    }

    if (state[element.id] instanceof Blob) {
        showPhoto(state[element.id]);
    }

    button.addEventListener("click", async event => {
        event.stopPropagation();

        if (busy) return;

        busy = true;
        button.disabled = true;

        try {
            if (!stream) {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: false
                });

                if (!wrapper.isConnected) {
                    stopCamera();
                    return;
                }

                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });

                video.srcObject = stream;
                video.hidden = false;
                preview.hidden = true;

                button.textContent = "Take photo";
                info.textContent = "";

                return;
            }

            if (!video.videoWidth) return;

            const canvas = document.createElement("canvas");

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            canvas.getContext("2d").drawImage(video, 0, 0);

            canvas.toBlob(blob => {
                if (!blob || !wrapper.isConnected) {
                    stopCamera();
                    return;
                }

                const file = new File(
                    [blob],
                    "camera.jpg",
                    { type: "image/jpeg" }
                );

                state[element.id] = file;

                stopCamera();
                showPhoto(file);

                wrapper.dispatchEvent(
                    new Event("change", { bubbles: true })
                );
            }, "image/jpeg", 0.95);

        } catch (error) {
            stopCamera();
            button.textContent = "Open camera";
            info.textContent = error.message;
        } finally {
            busy = false;
            button.disabled = Boolean(element.disabled);
        }
    });

    wrapper.append(label, video, preview, button, info);

    const observer = new MutationObserver(() => {
        if (!wrapper.isConnected) {
            stopCamera();
            observer.disconnect();
        }
    });

    return wrapper;
}