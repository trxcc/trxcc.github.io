/* Progressive enhancement: theme toggle, email copy, publication filters, lightbox, scroll-spy, and BibTeX copy. */
(() => {
  "use strict";

  // 1. Theme toggle
  const root = document.documentElement;
  document.querySelectorAll(".theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("trx-theme", next);
      } catch (e) {}
    });
  });

  // 2. One-click email copy
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    const email = btn.getAttribute("data-email");
    if (!email || !navigator.clipboard || !navigator.clipboard.writeText) return;
    let timer = null;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        btn.classList.add("is-copied");
        clearTimeout(timer);
        timer = setTimeout(() => btn.classList.remove("is-copied"), 1800);
      } catch (e) {}
    });
  });

  // 3. Publication filtering (default: Selected 4; All 15 & topic pills inline)
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill[data-filter]"));
  const pubItems = Array.from(document.querySelectorAll(".pub-item"));
  const yearBlocks = Array.from(document.querySelectorAll(".pub-year-block"));

  function applyFilter(filter) {
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    pubItems.forEach((item) => {
      const isFeatured = item.dataset.featured === "true";
      const topics = (item.dataset.topics || "").split(/\s+/).filter(Boolean);
      let visible = true;
      if (filter === "selected") {
        visible = isFeatured;
      } else if (filter !== "all") {
        visible = topics.includes(filter);
      }
      item.hidden = !visible;
    });

    yearBlocks.forEach((block) => {
      const hasVisible = block.querySelector(".pub-item:not([hidden])") !== null;
      block.hidden = !hasVisible;
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "selected"));
  });

  // Clicking a Research Pillar card filters Publications & scrolls smoothly
  document.querySelectorAll(".pillar-card[data-jump-filter]").forEach((card) => {
    card.addEventListener("click", () => {
      const topic = card.dataset.jumpFilter;
      if (topic) applyFilter(topic);
      const target = document.getElementById("publications");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Internal paper links (e.g. from News) reveal hidden papers automatically
  document.querySelectorAll("a[data-paper-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      const id = "paper-" + link.dataset.paperJump;
      const target = document.getElementById(id);
      if (target && target.hidden) {
        applyFilter("all");
      }
    });
  });

  // 4. Figure Lightbox Modal
  const dialog = document.getElementById("figure-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbSource = document.getElementById("lightbox-source");
  const lbClose = dialog ? dialog.querySelector(".lightbox-close") : null;

  if (dialog && typeof dialog.showModal === "function" && lbImg && lbTitle && lbCaption && lbSource) {
    document.querySelectorAll(".pub-figure-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbImg.src = btn.dataset.lightboxSrc || "";
        lbImg.alt = btn.dataset.lightboxAlt || "";
        lbTitle.textContent = btn.dataset.lightboxTitle || "";
        lbCaption.textContent = btn.dataset.lightboxAlt || "";
        const sourceUrl = btn.dataset.lightboxUrl || "";
        if (sourceUrl) {
          lbSource.href = sourceUrl;
          lbSource.hidden = false;
        } else {
          lbSource.hidden = true;
        }
        dialog.showModal();
      });
    });

    if (lbClose) lbClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  // 5. Left rail scroll-spy
  const navLinks = Array.from(document.querySelectorAll(".rail-nav a[data-section]"));
  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sections = navLinks
      .map((a) => document.getElementById(a.dataset.section))
      .filter(Boolean);

    const setActive = (id) => {
      navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.section === id));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-12% 0px -65% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 6. BibTeX copy
  if (navigator.clipboard && navigator.clipboard.writeText) {
    document.querySelectorAll(".bibtex").forEach((details) => {
      const button = details.querySelector(".bibtex-copy");
      const code = details.querySelector("code");
      const status = details.querySelector(".bibtex-status");
      if (!button || !code || !status) return;

      button.hidden = false;
      button.addEventListener("click", async () => {
        button.disabled = true;
        status.textContent = "";
        try {
          await navigator.clipboard.writeText(code.textContent.trim());
          status.textContent = "Copied to clipboard.";
        } catch (error) {
          status.textContent = "Copy unavailable. Select the citation or download the .bib file.";
        } finally {
          button.disabled = false;
        }
      });
      details.addEventListener("toggle", () => {
        if (!details.open) status.textContent = "";
      });
    });
  }
})();
