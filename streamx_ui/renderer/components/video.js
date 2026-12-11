import { configureMedia } from '../core/media.js';

export function renderVideo(element) {
    const video = document.createElement("video");

    video.muted = Boolean(element.muted);
    video.playsInline = true;

    configureMedia(video, element);

    return video;
}
