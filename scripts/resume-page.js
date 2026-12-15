(function defineResumePage(window) {
  const app = window.NamanPortfolio;
  const { site } = app.data;
  const {
    html,
    escapeHtml,
    renderCompanyLink,
    renderFooter,
    renderNav,
    bindSignupForms,
    bindThemeToggle,
  } = app.utils;

  function buildMarkdownResume() {
    const summary = site.resume.summary.map((item) => `- ${item}`).join("\n");
    const publicWork = site.resume.publicWork.map((item) => `- ${item}`).join("\n");
    const experience = site.experiences
      .map(
        (job) => `### ${job.company} — ${job.position}
${job.shortDuration}

${job.highlights.map((highlight) => `- ${highlight}`).join("\n")}`,
      )
      .join("\n\n");
    const skills = [
      "Languages and frameworks: Java, Spring Boot, J2EE, Hibernate, Python, TypeScript, Node.js, NestJS, Lua.",
      "Cloud and platform: AWS, GCP, Kubernetes, Docker, Terraform, Jenkins, Kafka, Kong API Gateway.",
      "Datastores and operations: MongoDB, PostgreSQL, MySQL, ELK, observability, CI/CD, distributed systems.",
      "Practices: API security, system design, data structures, performance optimization, DDD, CQRS, documentation.",
    ]
      .map((item) => `- ${item}`)
      .join("\n");
    const recognition = site.resume.recognition
      .filter((_, index) => index < 3)
      .map((item) => `- ${item}`)
      .join("\n");

    return `# ${site.name}

${site.role}

Senior Member of Technical Staff at Salesforce

Portfolio: ${site.url} | Email: ${site.email} | GitHub: ${site.github} | LinkedIn: ${site.linkedin}${site.phone ? ` | Phone: ${site.phone}` : ""}

## Summary

${summary}

## Public Work

${publicWork}

## Experience

${experience}

## Skills

${skills}

## Recognition

${recognition}

## Education

${site.resume.education}
`;
  }

  function renderList(items, optionalStart = Number.POSITIVE_INFINITY) {
    return html`
      <ul>
        ${items
          .map(
            (item, index) =>
              `<li${index >= optionalStart ? ' class="optional-detail"' : ""}>${escapeHtml(item)}</li>`,
          )
          .join("")}
      </ul>
    `;
  }

  function renderResumeExperience() {
    return site.experiences
      .map(
        (job) => html`
          <div class="resume-job${job.optional ? " optional-detail" : ""}">
            <header>
              <h3>${renderCompanyLink(job, `${job.company} — ${job.position}`)}</h3>
              <time>${escapeHtml(job.shortDuration)}</time>
            </header>
            <p>${escapeHtml(job.summary)}</p>
            <ul>
              ${job.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join("")}
            </ul>
          </div>
        `,
      )
      .join("");
  }

  function renderResumePage() {
    document.querySelector("#resume-app").innerHTML = html`
      <div class="site-shell">
        ${renderNav("resume", false)}
        <main class="resume-page">
          <div class="container">
            <div class="resume-toolbar">
              <button class="resume-button" type="button" data-resume-view="full" aria-pressed="true">Full</button>
              <button class="resume-button" type="button" data-resume-view="short" aria-pressed="false">Short (1 page)</button>
              <button class="resume-button" type="button" data-copy-markdown>Copy as Markdown</button>
              <button class="resume-button" type="button" data-print-resume>Print</button>
            </div>

            <article class="resume-sheet" data-resume-sheet>
              <header class="resume-head">
                <div class="resume-avatar" aria-hidden="true">NL</div>
                <div>
                  <h1>${escapeHtml(site.name)}</h1>
                  <p>${escapeHtml(site.role)}</p>
                  <p>Senior Member of Technical Staff at Salesforce</p>
                  <div class="resume-links">
                    <a href="./index.html">Portfolio</a>
                    <span>${escapeHtml(site.email)}</span>
                    <a href="${escapeHtml(site.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="${escapeHtml(site.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    ${site.phone ? `<span>${escapeHtml(site.phone)}</span>` : ""}
                  </div>
                </div>
              </header>

              <section class="resume-section">
                <h2>Summary</h2>
                ${renderList(site.resume.summary)}
              </section>

              <section class="resume-section">
                <h2>Public Work</h2>
                ${renderList(site.resume.publicWork, 3)}
              </section>

              <section class="resume-section">
                <h2>Experience</h2>
                ${renderResumeExperience()}
              </section>

              <section class="resume-section">
                <h2>Skills</h2>
                ${renderList([
                  "Languages and frameworks: Java, Spring Boot, J2EE, Hibernate, Python, TypeScript, Node.js, NestJS, Lua.",
                  "Cloud and platform: AWS, GCP, Kubernetes, Docker, Terraform, Jenkins, Kafka, Kong API Gateway.",
                  "Datastores and operations: MongoDB, PostgreSQL, MySQL, ELK, observability, CI/CD, distributed systems.",
                  "Practices: API security, system design, data structures, performance optimization, DDD, CQRS, documentation.",
                ])}
              </section>

              <section class="resume-section">
                <h2>Recognition</h2>
                ${renderList(site.resume.recognition, 3)}
              </section>

              <section class="resume-section">
                <h2>Education</h2>
                <p>${escapeHtml(site.resume.education)}</p>
              </section>
            </article>
          </div>
        </main>
        ${renderFooter("resume")}
      </div>
    `;
  }

  function bindResumeControls() {
    const resumeSheet = document.querySelector("[data-resume-sheet]");
    const viewButtons = [...document.querySelectorAll("[data-resume-view]")];

    function applyResumeView(view, updateUrl = true) {
      const normalizedView = view === "short" ? "short" : "full";
      resumeSheet.classList.toggle("resume-short", normalizedView === "short");
      viewButtons.forEach((button) => {
        const isActive = button.dataset.resumeView === normalizedView;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      if (updateUrl) {
        const url = new URL(window.location.href);
        if (normalizedView === "short") {
          url.searchParams.set("view", "short");
        } else {
          url.searchParams.delete("view");
        }
        window.history.replaceState({}, "", url);
      }
    }

    viewButtons.forEach((button) => {
      button.addEventListener("click", () => {
        applyResumeView(button.dataset.resumeView);
      });
    });
    applyResumeView(new URLSearchParams(window.location.search).get("view"), false);

    document.querySelector("[data-copy-markdown]").addEventListener("click", async (event) => {
      const markdown = buildMarkdownResume();
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(markdown);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = markdown;
        document.body.append(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      event.currentTarget.textContent = "Copied";
      window.setTimeout(() => {
        event.currentTarget.textContent = "Copy as Markdown";
      }, 1600);
    });

    document.querySelector("[data-print-resume]").addEventListener("click", () => {
      window.print();
    });
  }

  renderResumePage();
  bindThemeToggle();
  bindResumeControls();
  bindSignupForms();
})(window);
