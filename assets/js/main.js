(function () {
  const EMAIL = "saiabishek6@gmail.com";

  // 1. Theme Toggle (persisted)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  function updateThemeButtons() {
    const isDark = root.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.textContent = isDark ? "☀" : "☾";
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      updateThemeButtons();
    });
  });
  updateThemeButtons();

  // 2. Mobile Navigation Toggle
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Toast helper + Copy Email
  let toastTimer = null;
  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Copied " + EMAIL + " to clipboard");
      } catch {
        window.location.href = "mailto:" + EMAIL;
      }
    });
  });

  // 4. Case Study Category Filtering
  const filterBtns = document.querySelectorAll("[data-filter]");
  const caseCards = document.querySelectorAll("[data-category]");
  if (filterBtns.length && caseCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        caseCards.forEach((card) => {
          const cats = (card.getAttribute("data-category") || "").split(" ");
          if (target === "all" || cats.includes(target)) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  // 5. Render Video Showcase Cards (NDA-safe by default)
  const videoContainer = document.getElementById("video-reel-grid");
  if (videoContainer && Array.isArray(window.PORTFOLIO_VIDEOS)) {
    videoContainer.innerHTML = window.PORTFOLIO_VIDEOS.map((v) => {
      const subject = encodeURIComponent("Portfolio Video Preview Request: " + v.title);
      const body = encodeURIComponent(
        "Hi Sai,\n\nI'm reviewing your Marketing AI portfolio and would love to request private interview access to \"" +
          v.title +
          "\" (" +
          v.clientLabel +
          ").\n\nBest regards,"
      );
      const mailtoHref = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;

      const stageHtml =
        v.mode === "public" && v.driveFileId
          ? `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(
              v.driveFileId
            )}/preview" allow="autoplay; fullscreen" loading="lazy" title="${v.title}"></iframe>`
          : `<span class="video-slate-badge">NDA-Protected · Private Reel</span>
             <div class="video-slate-title">${v.title}</div>
             <div class="video-slate-sub">Client branding is kept confidential publicly. Live walkthrough or private link available during interviews.</div>
             <a class="btn btn-primary btn-sm" href="${mailtoHref}">Request Private Preview →</a>`;

      return `
        <article class="video-card">
          <div class="video-stage">${stageHtml}</div>
          <div class="video-body">
            <div class="case-top">
              <span class="tag tag-accent">${v.category}</span>
              <span class="mono" style="font-size:11.5px;color:var(--ink-muted)">${v.format}</span>
            </div>
            <h3>${v.title}</h3>
            <p style="font-size:12.5px;font-weight:600;color:var(--ink-muted);margin-bottom:2px;">${v.clientLabel}</p>
            <p>${v.summary}</p>
          </div>
        </article>`;
    }).join("");
  }

  // 6. Case Study Table-of-Contents Scroll Spy
  const tocLinks = document.querySelectorAll(".cs-toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const sections = Array.from(tocLinks)
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove("active"));
            const active = document.querySelector(`.cs-toc a[href="#${entry.target.id}"]`);
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }
})();
