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
    title: "Home",
    heading: "Stop Missing The Right Jobs.",
    subtitle: "Precision-matched job discovery delivered daily at 9AM.",
    body: `
      <div class="route-body stack stack--24">
        <p class="landing-lead">
          Precision-matched job discovery delivered daily at 9AM. Configure your preferences once, then let the system do the scanning.
        </p>
        <button class="btn btn--primary" type="button" data-route-target="/settings">
          Start Tracking
        </button>
      </div>
    `,
  },
  "/dashboard": {
    title: "Dashboard",
    heading: "Dashboard",
    subtitle: "This section will be built in the next step.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          No jobs yet. In the next step, you will load a realistic dataset.
        </p>
      </div>
    `,
  },
  "/saved": {
    title: "Saved",
    heading: "Saved Jobs",
    subtitle: "This section will be built in the next step.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          Your saved roles will appear here. In the next step, you will be able to pin and revisit the most relevant opportunities.
        </p>
      </div>
    `,
  },
  "/digest": {
    title: "Digest",
    heading: "Daily Digest",
    subtitle: "This section will be built in the next step.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          A single, calm summary of new matches delivered at 9AM. In the next step, this page will show your daily job digest.
        </p>
      </div>
    `,
  },
  "/settings": {
    title: "Settings",
    heading: "Notification Preferences",
    subtitle: "This section will be built in the next step.",
    body: `
      <div class="route-body stack stack--24">
        <div class="stack stack--16">
          <label class="field">
            <span class="field__label">Role keywords</span>
            <input class="field__input" type="text" placeholder="e.g. Frontend Engineer, Data Analyst" />
            <span class="field__hint">Describe the roles you want to track, separated by commas.</span>
          </label>
          <label class="field">
            <span class="field__label">Preferred locations</span>
            <input class="field__input" type="text" placeholder="e.g. Bengaluru, Remote within India" />
            <span class="field__hint">List cities or regions where you would accept offers.</span>
          </label>
          <label class="field">
            <span class="field__label">Mode</span>
            <input class="field__input" type="text" placeholder="Remote / Hybrid / Onsite" />
            <span class="field__hint">Specify how you prefer to work. This is a placeholder only.</span>
          </label>
          <label class="field">
            <span class="field__label">Experience level</span>
            <input class="field__input" type="text" placeholder="e.g. 2–4 years, Senior, Lead" />
            <span class="field__hint">Indicate your current level. No data is saved yet.</span>
          </label>
        </div>
        <p class="helper-text">
          These fields are placeholders for now. In the next step, saving, validation, and matching logic will be added.
        </p>
      </div>
    `,
  },
  "/proof": {
    title: "Proof",
    heading: "Proof of Work",
    subtitle: "This section will be built in the next step.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          This page will collect artifacts and evidence of the system working as expected—runs, screenshots, and checklists.
        </p>
      </div>
    `,
  },
  "404": {
    title: "Page Not Found",
    heading: "Page Not Found",
    subtitle: "The page you are looking for does not exist.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          Check the address for typos or return to the main views using the navigation above.
        </p>
      </div>
    `,
  },
};

function resolveRoute(pathname) {
  if (ROUTES[pathname]) {
    return { key: pathname, config: ROUTES[pathname] };
  }
  if (pathname === "") {
    return { key: "/", config: ROUTES["/"] };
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
  const routeBodyEl = document.getElementById("routeBody");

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

  if (routeBodyEl) {
    routeBodyEl.innerHTML = config.body || "";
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
    const targetPath = pathname === "" ? "/" : pathname;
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

document.addEventListener("click", (event) => {
  const routeTarget = event.target.closest("[data-route-target]");
  if (!routeTarget) return;

  const targetPath = routeTarget.getAttribute("data-route-target");
  if (!targetPath) return;

  event.preventDefault();
  renderRoute(targetPath);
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

