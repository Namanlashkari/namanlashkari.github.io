(function defineHomePage(window) {
  const app = window.NamanPortfolio;
  const { site, searchItems } = app.data;
  const {
    html,
    escapeHtml,
    renderCompanyLink,
    renderFooter,
    renderNav,
    bindSignupForms,
    bindThemeToggle,
  } = app.utils;
  const collapsedCounts = {
    experience: 2,
    projects: 3,
    openSource: 3,
  };

  function hiddenClassWhenCollapsed(group, index) {
    return index >= collapsedCounts[group] ? " is-hidden" : "";
  }

  function hiddenAttributeWhenCollapsed(group, index) {
    return index >= collapsedCounts[group] ? " hidden" : "";
  }

  function renderLoadButton(group, total, singularLabel) {
    if (total <= collapsedCounts[group]) return "";
    const hiddenCount = total - collapsedCounts[group];
    return html`
      <button
        class="load-more"
        type="button"
        data-load-more="${group}"
        data-collapsed-label="Show ${hiddenCount} more ${escapeHtml(singularLabel)}${hiddenCount === 1 ? "" : "s"}"
        data-expanded-label="Show less"
      >
        Show ${hiddenCount} more ${escapeHtml(singularLabel)}${hiddenCount === 1 ? "" : "s"}
      </button>
    `;
  }

  function renderHero() {
    return html`
      <section id="home" class="hero">
        <div class="container">
          <div class="hero-grid">
            <div>
              <span class="eyebrow"><span class="spark"></span>${escapeHtml(site.availability)}</span>
              <h1>Helping teams build <strong>reliable software</strong> people can trust.</h1>
              <p class="hero-lede">${escapeHtml(site.lede)}</p>
              <div class="hero-actions">
                <a class="button" href="#projects">See the work</a>
                <a class="button secondary" href="mailto:${escapeHtml(site.email)}">Start a conversation</a>
              </div>
            </div>
            <div
              class="hero-art"
              data-cloud-scene
              role="img"
              aria-label="An abstract layered cloudscape representing calm, reliable cloud systems."
            >
              <canvas class="cloud-canvas" data-cloud-canvas aria-hidden="true"></canvas>
              <p class="cloud-scene-copy" aria-hidden="true">Move your cursor across the sky</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFriendlyIntro() {
    return html`
      <section class="section intro-section">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow"><span class="spark"></span>Overview</span>
            <h2 class="section-title">Three ways I can help.</h2>
            <p class="section-copy">
              A quick view of the value I bring for product, engineering, and cross-functional teams.
            </p>
          </div>
          <div class="friendly-grid">
            ${site.friendlyCards
              .map(
                (card) => html`
                  <article class="friendly-card">
                    <h3>${escapeHtml(card.title)}</h3>
                    <p>${escapeHtml(card.body)}</p>
                  </article>
                `,
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    return html`
      <section id="about" class="section">
        <div class="container split">
          <div class="section-header">
            <span class="eyebrow"><span class="spark"></span>About</span>
            <h2 class="section-title">${escapeHtml(site.mission)}</h2>
            <p class="section-copy">
              A portfolio with a little more signal: what I care about, how I work, and the systems I like building.
            </p>
          </div>
          <div class="story-card">
            ${site.about.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderTopics() {
    return html`
      <section id="topics" class="section alt">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow"><span class="spark"></span>Focus Areas</span>
            <h2 class="section-title">Problems I return to again and again.</h2>
            <p class="section-copy">
              Clear enough to skim, useful enough to start a conversation.
            </p>
          </div>
          <div class="topic-grid">
            ${site.topics
              .map(
                (topic) => html`
                  <article class="topic-card">
                    <header class="topic-head">
                      <span class="topic-icon">${escapeHtml(topic.icon)}</span>
                      <h3>${escapeHtml(topic.title)}</h3>
                    </header>
                    <p>${escapeHtml(topic.body)}</p>
                  </article>
                `,
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderExperience() {
    return html`
      <section id="work" class="section">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow"><span class="spark"></span>Experience</span>
            <h2 class="section-title">A steadier view of the work.</h2>
            <p class="section-copy">
              Recent roles, team contexts, and the systems I helped move forward.
            </p>
          </div>
          <div class="timeline">
            ${site.experiences
              .map(
                (experience, index) => html`
                  <article
                    class="experience-item${hiddenClassWhenCollapsed("experience", index)}"
                    data-load-item="experience"
                    ${hiddenAttributeWhenCollapsed("experience", index)}
                  >
                    <header class="experience-head">
                      ${renderCompanyLink(experience)}
                      <span class="experience-kicker">${escapeHtml(experience.duration)}</span>
                    </header>
                    <div class="experience-body">
                      <div>
                      <h4>${escapeHtml(experience.position)}</h4>
                        <p>${escapeHtml(experience.summary)}</p>
                      </div>
                      <ul>
                        ${experience.highlights
                          .map((highlight) => `<li>${escapeHtml(highlight)}</li>`)
                          .join("")}
                      </ul>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
          ${renderLoadButton("experience", site.experiences.length, "role")}
        </div>
      </section>
    `;
  }

  function renderProjects() {
    return html`
      <section id="projects" class="section">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow"><span class="spark"></span>Projects</span>
            <h2 class="section-title">A few things worth opening.</h2>
            <p class="section-copy">
              Real repos, architecture concepts, and experiments that show how I think about useful software.
            </p>
          </div>
          <div class="project-grid">
            ${site.projects
              .map(
                (project, index) => html`
                  <article
                    class="project-card${hiddenClassWhenCollapsed("projects", index)}"
                    data-load-item="projects"
                    ${hiddenAttributeWhenCollapsed("projects", index)}
                  >
                    <h3>${escapeHtml(project.title)}</h3>
                    <p>${escapeHtml(project.body)}</p>
                    <div class="project-meta">
                      ${project.tags.map((tag) => `<span class="pill">${escapeHtml(tag)}</span>`).join("")}
                    </div>
                    ${
                      project.link
                        ? `<a class="project-link" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">Open project</a>`
                        : `<span class="project-link">Case-study concept</span>`
                    }
                  </article>
                `,
              )
              .join("")}
          </div>
          ${renderLoadButton("projects", site.projects.length, "project")}
        </div>
      </section>
    `;
  }

  function renderOpenSource() {
    return html`
      <section id="open-source" class="section">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow"><span class="spark"></span>Open source</span>
            <h2 class="section-title">Fixes merged upstream.</h2>
            <p class="section-copy">
              Bugs in open-source projects I use, fixed, tested and merged by their maintainers.
            </p>
          </div>
          <div class="project-grid">
            ${site.openSource
              .map(
                (fix, index) => html`
                  <article
                    class="project-card${hiddenClassWhenCollapsed("openSource", index)}"
                    data-load-item="openSource"
                    ${hiddenAttributeWhenCollapsed("openSource", index)}
                  >
                    <h3>${escapeHtml(fix.project)}</h3>
                    <p>${escapeHtml(fix.body)}</p>
                    <div class="project-meta">
                      ${fix.tags.map((tag) => `<span class="pill">${escapeHtml(tag)}</span>`).join("")}
                    </div>
                    <a class="project-link" href="${escapeHtml(fix.link)}" target="_blank" rel="noopener noreferrer">View merged PR</a>
                  </article>
                `,
              )
              .join("")}
          </div>
          ${renderLoadButton("openSource", site.openSource.length, "PR")}
        </div>
      </section>
    `;
  }

  function renderContact() {
    return html`
      <section id="contact" class="contact-section">
        <div class="container">
          <div class="contact-card">
            <div>
              <span class="eyebrow"><span class="spark"></span>Contact</span>
              <h2 class="section-title">Have a software problem that needs steadier footing?</h2>
              <p>
                I am always up for thoughtful engineering conversations: architecture reviews, platform work,
                backend roles, and collaborations around reliable cloud systems.
              </p>
              <div class="contact-links">
                <a class="button" href="mailto:${escapeHtml(site.email)}">Email me</a>
                <a class="button secondary" href="${escapeHtml(site.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a class="button secondary" href="${escapeHtml(site.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
            <div>
              <h3>Direct line</h3>
              <p><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>
              ${site.phone ? `<p>${escapeHtml(site.phone)}</p>` : ""}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSearchDialog() {
    return html`
      <div class="search-dialog" data-search-dialog aria-hidden="true">
        <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search Naman's site">
          <header>
            <input data-search-input type="search" placeholder="Search projects, skills, experience..." />
            <button class="close-search" type="button" data-close-search>Close</button>
          </header>
          <div class="search-results" data-search-results>
            ${searchItems
              .map(
                ([title, body, href]) => html`
                  <a class="search-result" href="${href}" data-search-item data-search-text="${escapeHtml(
                    `${title} ${body}`,
                  )}">
                    <strong>${escapeHtml(title)}</strong>
                    <span>${escapeHtml(body)}</span>
                  </a>
                `,
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function bindSearch() {
    const dialog = document.querySelector("[data-search-dialog]");
    const input = document.querySelector("[data-search-input]");
    const openButton = document.querySelector("[data-open-search]");
    const closeButton = document.querySelector("[data-close-search]");
    const items = [...document.querySelectorAll("[data-search-item]")];

    function openSearch() {
      dialog.classList.add("open");
      dialog.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      input.focus();
    }

    function closeSearch() {
      dialog.classList.remove("open");
      dialog.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      input.value = "";
      items.forEach((item) => {
        item.hidden = false;
      });
      openButton.focus();
    }

    openButton.addEventListener("click", openSearch);
    closeButton.addEventListener("click", closeSearch);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeSearch();
    });
    items.forEach((item) => item.addEventListener("click", closeSearch));
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      items.forEach((item) => {
        item.hidden = query && !item.dataset.searchText.toLowerCase().includes(query);
      });
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        openSearch();
      }
      if (event.key === "Escape" && dialog.classList.contains("open")) {
        closeSearch();
      }
    });
  }

  function bindProgressiveContent() {
    document.querySelectorAll("[data-load-more]").forEach((button) => {
      const group = button.dataset.loadMore;
      const items = [...document.querySelectorAll(`[data-load-item="${group}"]`)];

      button.addEventListener("click", () => {
        const expanded = button.dataset.expanded === "true";
        items.forEach((item, index) => {
          const shouldHide = expanded && index >= collapsedCounts[group];
          item.hidden = shouldHide;
          item.classList.toggle("is-hidden", shouldHide);
        });
        button.dataset.expanded = String(!expanded);
        button.textContent = expanded ? button.dataset.collapsedLabel : button.dataset.expandedLabel;
      });
    });
  }

  function renderHomePage() {
    document.querySelector("#app").innerHTML = html`
      <div class="site-shell">
        ${renderNav("home", true)}
        ${renderHero()}
        ${renderFriendlyIntro()}
        ${renderAbout()}
        ${renderTopics()}
        ${renderExperience()}
        ${renderProjects()}
        ${renderOpenSource()}
        ${renderContact()}
        ${renderFooter("home")}
        ${renderSearchDialog()}
      </div>
    `;

    bindThemeToggle();
    bindSearch();
    bindProgressiveContent();
    bindSignupForms();
  }

  renderHomePage();
})(window);
