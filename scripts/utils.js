(function definePortfolioUtils(window) {
  const app = (window.NamanPortfolio = window.NamanPortfolio || {});
  const html = String.raw;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function pagePath(page, hash = "") {
    return page === "home" ? hash || "#home" : `./index.html${hash}`;
  }

  function renderCompanyLink(experience, label = experience.company) {
    return html`
      <a
        class="company-link"
        href="${escapeHtml(experience.companyUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${escapeHtml(experience.company)} website"
      >
        <span class="company-logo ${escapeHtml(experience.logoClass)}">${escapeHtml(experience.logoText)}</span>
        <span>${escapeHtml(label)}</span>
      </a>
    `;
  }

  function renderNav(page = "home", includeSearch = page === "home") {
    const { site } = app.data;
    return html`
      <header class="topbar">
        <nav class="container nav" aria-label="Primary navigation">
          <a class="brand" href="${pagePath(page)}" aria-label="${escapeHtml(site.name)} home">
            <span class="brand-mark">NL</span>
            <span class="brand-copy">
              <span>${escapeHtml(site.name)}</span>
              <span>${escapeHtml(site.role)}</span>
            </span>
          </a>
          <div class="nav-links">
            <a href="${pagePath(page, "#about")}">About</a>
            <a href="${pagePath(page, "#work")}">Work</a>
            <a href="${pagePath(page, "#projects")}">Projects</a>
            <a href="${pagePath(page, "#open-source")}">Open source</a>
            <a href="./resume.html">Resume</a>
            <a href="${pagePath(page, "#contact")}">Contact</a>
            ${
              includeSearch
                ? html`<button class="search-trigger" type="button" data-open-search>
                    Search <span class="kbd">/</span>
                  </button>`
                : ""
            }
            <button class="theme-toggle" type="button" data-theme-toggle>Dark</button>
          </div>
        </nav>
      </header>
    `;
  }

  function renderFooter(page = "home") {
    const { site } = app.data;
    const year = new Date().getFullYear();
    return html`
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a class="brand" href="${pagePath(page)}" aria-label="${escapeHtml(site.name)} home">
              <span class="brand-mark">NL</span>
              <span class="brand-copy">
                <span>${escapeHtml(site.name)}</span>
                <span>${escapeHtml(site.role)}</span>
              </span>
            </a>
            <p>${escapeHtml(site.currentRole)} building reliable cloud, API, and microservice software.</p>
          </div>

          <div class="footer-column">
            <h3>Contact</h3>
            <a href="mailto:${escapeHtml(site.email)}">Email Naman</a>
            <a href="${escapeHtml(site.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="${escapeHtml(site.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>

          <div class="footer-column">
            <h3>General</h3>
            <a href="${pagePath(page, "#about")}">My Mission</a>
            <a href="${pagePath(page, "#work")}">Work</a>
            <a href="./resume.html">Resume</a>
          </div>

          <div class="footer-column">
            <h3>Sitemap</h3>
            <a href="${pagePath(page)}">Home</a>
            <a href="${pagePath(page, "#topics")}">Topics</a>
            <a href="${pagePath(page, "#work")}">Experience</a>
            <a href="${pagePath(page, "#projects")}">Projects</a>
            <a href="${pagePath(page, "#open-source")}">Open source</a>
            <a href="${pagePath(page, "#contact")}">Contact</a>
          </div>

          <div class="footer-newsletter">
            <h3>Stay up to date</h3>
            <p>Occasional notes on backend engineering, API platforms, cloud systems, and useful debugging lessons.</p>
            <form class="signup-form" data-signup-form>
              <label>
                <span>Your website</span>
                <input name="website" type="text" autocomplete="off" tabindex="-1" />
              </label>
              <label>
                <span>First name</span>
                <input name="name" type="text" placeholder="First name" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" placeholder="Email" />
              </label>
              <button class="button" type="submit">Sign me up</button>
            </form>
          </div>
        </div>
        <div class="container footer-bottom">
          <span>All rights reserved © ${escapeHtml(site.name)} ${year}</span>
        </div>
      </footer>
    `;
  }

  function bindThemeToggle() {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;

    function setTheme(theme) {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("theme", theme);
      button.textContent = theme === "dark" ? "Light" : "Dark";
    }

    setTheme(localStorage.getItem("theme") || "light");
    button.addEventListener("click", () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  function bindSignupForms() {
    const { site } = app.data;
    document.querySelectorAll("[data-signup-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        window.location.href = `mailto:${site.email}?subject=Portfolio updates`;
      });
    });
  }

  app.utils = {
    html,
    escapeHtml,
    renderCompanyLink,
    renderFooter,
    renderNav,
    bindThemeToggle,
    bindSignupForms,
  };
})(window);
