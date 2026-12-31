function createEffect(type) {
    const layer = document.createElement("div");
    layer.className = `viewbolt-effect viewbolt-${type}`;

    for (let i = 0; i < 24; i++) {
        const item = document.createElement("span");

        item.textContent = type === "snow" ? "❄" : "🎈";
        item.style.left = `${Math.random() * 100}%`;
        item.style.animationDelay = `${Math.random() * 2}s`;

        layer.appendChild(item);
    }

    document.body.appendChild(layer);

    setTimeout(() => layer.remove(), 5000);

    return document.createComment(`${type} effect`);
}

export function renderBalloons() {
    return createEffect("balloons");
}

export function renderSnow() {
    return createEffect("snow");
}