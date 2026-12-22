function pageNumbers(total, current, limit) {
    // Bound work by viewport width, even for millions of pages.
    const room = Math.max(3, Math.floor((window.innerWidth - 150) / 48));
    const size = Math.min(total, limit ?? room, room);
    if (!size) return [];
    const pages = new Set([1, current, total]);
    for (let d = 1; pages.size < size; d++) {
        if (current - d > 1) pages.add(current - d);
        if (pages.size < size && current + d < total) pages.add(current + d);
    }
    return [...pages].sort((a,b) => a-b);
}

export function renderPagination(element, state) {
    const {id, num_pages: total, disabled} = element;
    const limit = element.max_visible_pages === undefined ? 7 : element.max_visible_pages;
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Pagination');
    nav.style.cssText = 'display:flex;align-items:center;gap:5px;max-width:100%;width:fit-content;overflow-x:auto;padding:4px 0;box-sizing:border-box';
    function draw(focus) {
        const current = state[id];
        nav.replaceChildren();
        let focusTarget;
        function add(text, label, page, role) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = text;
            button.setAttribute('aria-label', label);
            button.disabled = !!disabled || page < 1 || page > total;
            button.style.cssText = 'font:inherit;min-width:36px;min-height:36px;padding:4px 9px;border-radius:8px;flex:none;border:1px solid #8886;background:transparent;color:inherit';
            if (button.disabled) button.style.opacity = '0.45';
            else button.style.cursor = 'pointer';
            if (role === 'page' && current === page) {
                button.setAttribute('aria-current','page');
                button.style.background = '#c72d40';
                button.style.color = 'white';
                if (!focusTarget) focusTarget = button;
            }
            if (role === focus && role !== 'page' && !button.disabled) focusTarget = button;
            button.addEventListener('click', () => {
                if (button.disabled || state[id] === page) return;
                state[id] = page;
                draw(role);
                nav.dispatchEvent(new Event('change', {bubbles:true}));
            });
            nav.append(button);
        }
        add('‹', 'Previous page', current-1, 'prev');
        let last = 0;
        for (const page of pageNumbers(total, current, limit)) {
            if (page > last+1) nav.append('…');
            add(String(page), 'Page '+page, page, 'page');
            last = page;
        }
        add('›', 'Next page', current+1, 'next');
        nav.setAttribute('aria-label', 'Pagination, page '+current+' of '+total);
        if (focus) (focusTarget ?? nav.querySelector('button:enabled'))?.focus({preventScroll:true});
    }
    draw();
    return nav;
}
