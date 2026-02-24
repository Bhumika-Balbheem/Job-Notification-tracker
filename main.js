document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-target]");
  if (!button) return;

  const targetId = button.getAttribute("data-copy-target");
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  const value = target.value ?? target.textContent ?? "";
  if (!value) return;

  const hint = button.parentElement?.querySelector(".prompt__hint");

  navigator.clipboard
    .writeText(value)
    .then(() => {
      if (hint) {
        hint.textContent = "Prompt copied. Reuse it exactly to keep the system consistent.";
      }
    })
    .catch(() => {
      if (hint) {
        hint.textContent = "We could not copy this automatically. Select the text and copy it manually.";
      }
    });
});

const ROUTES = {
  "/": {
    title: "Dashboard",
    heading: "Dashboard",
    subtitle: "This section will be built in the next step.",
  },
  "/dashboard": {
    title: "Dashboard",
    heading: "Dashboard",
    subtitle: "This section will be built in the next step.",
  },
  "/saved": {
    title: "Saved",
    heading: "Saved",
    subtitle: "This section will be built in the next step.",
  },
  "/digest": {
    title: "Digest",
    heading: "Digest",
    subtitle: "This section will be built in the next step.",
  },
  "/settings": {
    title: "Settings",
    heading: "Settings",
    subtitle: "This section will be built in the next step.",
  },
  "/proof": {
    title: "Proof",
    heading: "Proof",
    subtitle: "This section will be built in the next step.",
  },
  "404": {
    title: "Page Not Found",
    heading: "Page Not Found",
    subtitle: "The page you are looking for does not exist.",
  },
};

function resolveRoute(pathname) {
  if (ROUTES[pathname]) {
    return { key: pathname, config: ROUTES[pathname] };
  }
  if (pathname === "" || pathname === "/") {
    return { key: "/dashboard", config: ROUTES["/dashboard"] };
  }
  return { key: "404", config: ROUTES["404"] };
}

function setActiveNav(pathKey) {
  const links = document.querySelectorAll("[data-nav-link]");
  links.forEach((link) => {
    if (!(link instanceof HTMLAnchorElement)) return;
    const linkPath = link.getAttribute("href");
    if (!linkPath) return;
    if (linkPath === pathKey) {
      link.classList.add("primary-nav__link--active");
    } else {
      link.classList.remove("primary-nav__link--active");
    }
  });
}

function renderRoute(pathname, options) {
  const { key, config } = resolveRoute(pathname);

  const titleEl = document.getElementById("pageTitle");
  const subtitleEl = document.getElementById("pageSubtitle");
  const routeHeadingEl = document.getElementById("routeHeading");
  const routeSubtitleEl = document.getElementById("routeSubtitle");

  if (titleEl) {
    titleEl.textContent = config.heading;
  }

  if (subtitleEl) {
    subtitleEl.textContent = config.subtitle;
  }

  if (routeHeadingEl) {
    routeHeadingEl.textContent = config.heading;
  }

  if (routeSubtitleEl) {
    routeSubtitleEl.textContent = config.subtitle;
  }

  if (typeof document !== "undefined") {
    document.title = `Job Notification App – ${config.title}`;
  }

  setActiveNav(key === "404" ? "" : key);

  const nav = document.getElementById("primaryNav");
  const toggle = document.querySelector(".nav-toggle");
  if (nav && toggle) {
    nav.classList.remove("primary-nav--open");
    toggle.setAttribute("aria-expanded", "false");
  }

  const shouldReplace = options && options.replace;
  if (typeof window !== "undefined" && key !== "404") {
    const targetPath =
      pathname === "" || pathname === "/" ? "/dashboard" : pathname;
    const currentPath = window.location.pathname;
    if (!shouldReplace && currentPath !== targetPath) {
      window.history.pushState({}, "", targetPath);
    } else if (shouldReplace && currentPath !== targetPath) {
      window.history.replaceState({}, "", targetPath);
    }
  }
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-nav-link]");
  if (!link || !(link instanceof HTMLAnchorElement)) return;

  const href = link.getAttribute("href");
  if (!href) return;

  const currentPath = window.location.pathname || "/";
  if (currentPath === href) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  renderRoute(href);
});

window.addEventListener("popstate", () => {
  renderRoute(window.location.pathname, { replace: true });
});

window.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("primaryNav");
  const toggle = document.querySelector(".nav-toggle");

  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("primary-nav--open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  renderRoute(window.location.pathname || "/", { replace: true });
});

