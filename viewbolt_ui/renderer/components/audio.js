import { configureMedia } from '../core/media.js';

export function renderAudio(element) {
    const audio = document.createElement("audio");

    audio.style.width = "100%";

    configureMedia(audio, element);

    return audio;
}
