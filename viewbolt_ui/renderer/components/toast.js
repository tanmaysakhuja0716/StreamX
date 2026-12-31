export function renderToast(element) {
    const toast = document.createElement("div");

    toast.className = "viewbolt-toast";
    toast.textContent = element.message;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("visible");
    });

    setTimeout(() => {
        toast.classList.remove("visible");

        setTimeout(() => toast.remove(), 300);
    }, 3000);

    return document.createComment("Toast notification");
}