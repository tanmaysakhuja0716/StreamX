import {
    readRoute,
    navigateRoute
} from "./router.js";

export function createNavigation(root, sessionState, rerun) {
    let registeredPages = [];
    let currentPage = null;
    let activePage = null;
    let navigationCreated = false;

    function unpack(args) {
        let options = {};
        const last = args.at(-1);

        if (
            last &&
            typeof last === "object" &&
            Object.prototype.hasOwnProperty.call(
                last, "__kwargtrans__"
            )
        ) {
            options = { ...args.pop() };
            delete options.__kwargtrans__;
        }

        return [args, options];
    }

    function Page(...raw) {
        const [args, options] = unpack(raw);
        const fn = args[0] ?? options.page;

        if (typeof fn !== "function") {
            throw new Error("Invalid StreamX page");
        }

        const inferredName = (fn.name || "Page")
            .replace(/^\d+[ _-]*/, "");

        const title = options.title ??
            inferredName.replace(/_/g, " ");

        const urlPath = options.url_path ??
            inferredName.replace(/\s+/g, "_");

        if (typeof title !== "string" || !title.trim()) {
            throw new Error("Invalid page title");
        }

        const visibility = options.visibility ?? "visible";

        if (!["visible", "hidden"].includes(visibility)) {
            throw new Error("Invalid page visibility");
        }

        return {
            fn,
            visibility,
            title,
            icon: options.icon || "",
            default: options.default === true,
            source: options._streamx_source ?? null,
            url_path: urlPath
        };
    }

    function resolvePage(target) {
        return registeredPages.find(p =>
            p === target ||
            p.fn === target?.fn ||
            p.fn === target ||
            p.source === target ||
            p.url_path === target
        );
    }

    function pageLink(target, options = {}) {
        const page = resolvePage(target);

        if (!page) return null;

        const link = document.createElement("button");

        link.type = "button";
        link.className = "streamx-page-link";

        link.textContent = [
            options.icon ?? page.icon,
            options.label ?? page.title
        ].filter(Boolean).join(" ");

        link.disabled = options.disabled === true;

        if (options.help != null) {
            link.title = String(options.help);
        }

        if (page === currentPage) {
            link.setAttribute("aria-current", "page");
        }

        link.addEventListener("click", () => {
            navigateRoute(page.route);
            rerun();
        });

        return link;
    }

    function switchPage(target) {
        const page = registeredPages.find(p =>
            p === target ||
            p.fn === target?.fn ||
            p.fn === target ||
            p.source === target ||
            p.url_path === target
        );

        if (!page) {
            throw new Error("Page not found: " + target);
        }

            navigateRoute(page.route);

        const error = new Error("Switch page");
        error.streamxControl = "rerun";
        throw error;
    }

    function navigation(...raw) {
        if (navigationCreated) {
            throw new Error(
                "st.navigation() can only be called once per rerun"
            );
        }

        navigationCreated = true;

        const [args, options] = unpack(raw);
        const source = args[0] ?? options.pages;

        const groups = Array.isArray(source)
            ? { "": source }
            : source;

        const pages = Object.values(groups)
            .filter(Array.isArray)
            .flat();

        if (!pages.length) {
            throw new Error("No navigation pages provided");
        }

        if (new Set(pages.map(p => p.url_path)).size !== pages.length) {
            throw new Error("Duplicate page paths");
        }

        if (pages.filter(p => p.default).length > 1) {
            throw new Error("Only one default page is allowed");
        }

        for (const page of pages) {
            if (
                typeof page.url_path !== "string" ||
                !page.url_path.trim() ||
                /[\\/\\\\?#%]/.test(page.url_path) ||
                page.url_path === "." ||
                page.url_path === ".."
            ) {
                throw new Error("Invalid page URL path");
            }
        }

        registeredPages = pages;

        const defaultPage =
            pages.find(p => p.default) || pages[0];

        for (const page of pages) {
            page.route = page === defaultPage
                ? ""
                : page.url_path;
        }

        const requestedRoute = readRoute();

        const matchedPage = pages.find(
            p => p.route === requestedRoute
        );

        const selected = matchedPage || defaultPage;

        if (!matchedPage) {
            navigateRoute(defaultPage.route, true);

            const notice = document.createElement("p");

            notice.setAttribute("role", "alert");
            notice.textContent =
                "Page not found: /" + requestedRoute +
                ". Redirected to the default page.";

            root.appendChild(notice);
        }

        currentPage = selected;

        const position = options.position ?? "sidebar";

        if (!["sidebar", "top", "hidden"].includes(position)) {
            throw new Error("Invalid navigation position");
        }

        const expanded = options.expanded ?? false;

        if (typeof expanded !== "boolean") {
            throw new Error("Invalid navigation expanded value");
        }

        if (position !== "hidden") {
            const nav = document.createElement("nav");

            nav.className =
                "streamx-navigation streamx-navigation-" +
                position;

            for (const [group, items] of Object.entries(groups)) {
                if (!Array.isArray(items)) continue;

                const visibleItems = items.filter(
                    page => page.visibility !== "hidden"
                );

                if (!visibleItems.length) continue;

                let groupTarget = nav;

                if (group) {
                    if (position === "sidebar") {
                        const details = document.createElement("details");

                        details.open = expanded ||
                            visibleItems.includes(selected);

                        const summary = document.createElement("summary");
                        summary.textContent = group;

                        details.appendChild(summary);
                        nav.appendChild(details);

                        groupTarget = details;
                    } else {
                        const heading = document.createElement("h4");
                        heading.textContent = group;
                        nav.appendChild(heading);
                    }
                }

                for (const page of visibleItems) {
                    const button = document.createElement("button");

                    button.type = "button";

                    button.textContent = [
                        page.icon,
                        page.title
                    ].filter(Boolean).join(" ");

                    if (page === selected) {
                        button.classList.add("active");
                        button.setAttribute("aria-current", "page");
                    }

                    button.addEventListener("click", () => {
            navigateRoute(page.route);
                        rerun();
                    });

                    groupTarget.appendChild(button);
                }
            }

            if (position === "sidebar") {
                let sidebar = root.querySelector(
                    ":scope > .streamx-sidebar"
                );

                if (!sidebar) {
                    sidebar = document.createElement("aside");
                    sidebar.className = "streamx-sidebar";
                    root.prepend(sidebar);
                }

                sidebar.prepend(nav);
            } else {
                root.appendChild(nav);
            }
        }

        let executed = false;

        return {
            title: selected.title,
            icon: selected.icon,
            url_path: selected.route,
            fn: selected.fn,
            source: selected.source,

            async run() {
                if (executed) {
                    throw new Error("Page already executed");
                }

                executed = true;
                activePage = selected;

                try {
                    return await selected.fn();
                } finally {
                    activePage = null;
                }
            }
        };
    }

    return {
        Page,
        navigation,
        switchPage,
        pageLink,
        getCurrentPage: () => currentPage,
        getActivePage: () => activePage
    };
}