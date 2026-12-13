import { initHeroPixelSystem } from "./pixel-hero.js";
import { AR, TYPED_PHRASES } from "./i18n.js";

const LANG_STORAGE_KEY = "mt-portfolio-lang";

document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2000);
  }

  /* ---------- Hero Pixel Field & Wordmark ---------- */
  initHeroPixelSystem();

  window.addEventListener("wordmark-fx", (e) => {
    const detail = e.detail || {};
    const label = currentLang === "ar" ? detail.labelAr : detail.labelEn;
    if (label) showToast(label);
  });

  /* ---------- Bilingual Engine (EN / AR) ---------- */
  const i18nNodes = Array.from(document.querySelectorAll("[data-i18n], [data-i18n-html]"));
  const EN_CACHE = new Map();
  const EN_TITLE = document.title;

  i18nNodes.forEach((el) => {
    if (el.hasAttribute("data-i18n-html")) {
      EN_CACHE.set(el, { html: true, val: el.innerHTML });
    } else {
      EN_CACHE.set(el, { html: false, val: el.textContent });
    }
  });

  let currentLang = "en";
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  if (urlLang === "ar" || urlLang === "en") {
    currentLang = urlLang;
  } else if (savedLang === "ar" || savedLang === "en") {
    currentLang = savedLang;
  }

  const langBtn = document.getElementById("lang-toggle-btn");

  /* ---------- Typed Heading Effect in #about ---------- */
  const typedTextEl = document.getElementById("about-typed-text");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let typingTimeout = null;

  function startTypingLoop(lang) {
    if (!typedTextEl) return;
    clearTimeout(typingTimeout);
    const phrases = TYPED_PHRASES[lang] || TYPED_PHRASES.en;
    typedTextEl.textContent = phrases[0];
    if (prefersReducedMotion) return;

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    function tick() {
      const target = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        typedTextEl.textContent = target.slice(0, charIdx);
        if (charIdx >= target.length) {
          deleting = true;
          typingTimeout = setTimeout(tick, 2800);
          return;
        }
        typingTimeout = setTimeout(tick, 48);
      } else {
        charIdx--;
        typedTextEl.textContent = target.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          typingTimeout = setTimeout(tick, 360);
          return;
        }
        typingTimeout = setTimeout(tick, 24);
      }
    }

    typingTimeout = setTimeout(tick, 3200);
  }

  function updateRecToggleLabels() {
    document.querySelectorAll("[data-rec-toggle]").forEach((btn) => {
      const card = btn.closest(".rec-card");
      const expanded = card?.classList.contains("is-expanded");
      if (currentLang === "ar") {
        btn.textContent = expanded ? AR["rec.showless"] : AR["rec.readfull"];
      } else {
        btn.textContent = expanded ? "Show less" : "Read full →";
      }
    });
  }

  function applyLanguage(lang, announce = false) {
    currentLang = lang === "ar" ? "ar" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);

    // Update URL query param cleanly without reloading
    try {
      const u = new URL(window.location.href);
      if (currentLang === "ar") {
        u.searchParams.set("lang", "ar");
      } else {
        u.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", u.toString());
    } catch {
      // Ignore under non-HTTP origins
    }

    // Apply document title & text nodes
    document.title = currentLang === "ar" ? AR["doc.title"] : EN_TITLE;

    i18nNodes.forEach((el) => {
      const isHtml = el.hasAttribute("data-i18n-html");
      const key = isHtml ? el.getAttribute("data-i18n-html") : el.getAttribute("data-i18n");
      if (currentLang === "ar" && AR[key] !== undefined) {
        if (isHtml) {
          el.innerHTML = AR[key];
        } else {
          el.textContent = AR[key];
        }
      } else {
        const cached = EN_CACHE.get(el);
        if (cached) {
          if (cached.html) el.innerHTML = cached.val;
          else el.textContent = cached.val;
        }
      }
    });

    // Update toggle button label: shows "ar" when in English, "en" when in Arabic
    if (langBtn) {
      langBtn.textContent = currentLang === "ar" ? "en" : "ar";
      langBtn.setAttribute(
        "aria-label",
        currentLang === "ar" ? "Switch to English" : "Switch to Arabic"
      );
      langBtn.setAttribute(
        "title",
        currentLang === "ar" ? "Switch to English (en)" : "النسخة العربية (ar)"
      );
    }

    updateRecToggleLabels();
    startTypingLoop(currentLang);

    if (announce) {
      showToast(currentLang === "ar" ? AR["toast.lang.ar"] : AR["toast.lang.en"]);
    }
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en", true);
    });
  }

  applyLanguage(currentLang, false);

  /* ---------- Sticky Header Scroll State & Scroll Spy ---------- */
  const headerEl = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateHeaderScroll() {
    if (!headerEl) return;
    headerEl.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ---------- Mobile Drawer ---------- */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Experience Category Filter ---------- */
  const expFilterBtns = document.querySelectorAll("[data-exp-filter]");
  const expItems = document.querySelectorAll(".exp-item");

  expFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-exp-filter");
      expFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      expItems.forEach((item) => {
        const cats = (item.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Skills Category Filter ---------- */
  const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillGroups = document.querySelectorAll(".skill-group-card");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");
      skillFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      skillGroups.forEach((card) => {
        const cat = card.getAttribute("data-skill-cat");
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Interactive Workspace Terminal ---------- */
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");

  const COMMANDS = {
    help: () =>
      [
        "Available commands:",
        "  whoami       — profile & role",
        "  experience   — career timeline (2018–Present)",
        "  projects     — EMR rollouts & deployments",
        "  certs        — CPHIMS, DataCamp SQL, MITx, SNOMED CT",
        "  skills       — Healthcare IT, BA, AI, Infra",
        "  contact      — email, phone, GitHub, LinkedIn",
        "  lang <en|ar> — switch site language",
        "  clear        — reset terminal output",
      ].join("\n"),
    whoami: () =>
      [
        "Mohamed Tarek El-Tantawy",
        "Role     : Project Implementation Lead & Business Analyst @ Health-Insights",
        "Focus    : Enterprise HIS Delivery · EMR Implementations · Business Analysis",
        "Certs    : CPHIMS · Data Engineer in SQL · MITx 6.431x · SNOMED CT",
        "Location : Giza, Egypt",
      ].join("\n"),
    experience: () =>
      [
        "[2025–Now]  Health-Insights — Project Implementation Lead & BA (UNRWA EMR)",
        "[2023–2025] Health-Insights — Application Support Specialist (Pharmacy) / BA",
        "[2022–2023] Foodhub UK      — Application Support Specialist (L1/L2)",
        "[2021–2022] Parkville Pharm — Medical Sales Representative",
        "[2018–2021] Desouky Pharmacy— Retail Pharmacist",
      ].join("\n"),
    projects: () =>
      [
        "• UNRWA EMR Implementation (Jordan, WB, Lebanon, Syria, Gaza) [Sep 2025–Present]",
        "• NCI Egypt DB Migration & Upgrades                           [Jun–Jul 2025]",
        "• Egypt Air Hospital Pharmacy Go-Live                         [Jan–Mar 2025]",
        "• Egyptian State University Hospitals (SQL/Crystal Reports)   [Jul 2024–Jul 2025]",
        "• Pharmacy Application Documentation Web App                  [Jan 2025–Present]",
      ].join("\n"),
    certs: () =>
      [
        "✓ CPHIMS — Certified Professional in Health Info & Management Systems",
        "✓ Data Engineer in SQL — DataCamp",
        "✓ MIT 6.431x Statistics and Data Science — MITx MicroMasters",
        "✓ SNOMED CT Foundation — SNOMED International",
        "✓ BSc Pharmaceutical Sciences — MSA / Univ. of Greenwich UK (GPA 3.6)",
      ].join("\n"),
    skills: () =>
      [
        "Healthcare IT : HL7, PACS/DICOM, Mirth Connect, ASTM, EHR/EMR, CDS, SNOMED CT",
        "BA & Delivery : BPMN 2.0, BRDs/Specs, Gap-Fit, UAT, Azure DevOps, Agile/Scrum",
        "AI & Agents   : Gemini, Claude Code, Antigravity, RAG, n8n, ASD-STE100 Prompts",
        "Infrastructure: SQL Server, REST APIs, Python, Bash, PowerShell, Docker, Linux, IIS",
        "Observability : Kibana, Elasticsearch, Grafana, Prometheus, RCA, SLA Tracking",
      ].join("\n"),
    contact: () =>
      [
        "Email    : mohamed84tarek@gmail.com",
        "Phone    : +20 1017118217",
        "LinkedIn : linkedin.com/in/m-tt",
        "GitHub   : github.com/m0tarkus",
        "Location : Giza, Egypt",
      ].join("\n"),
  };

  function appendTermBlock(cmdText, responseText) {
    if (!termOutput) return;
    const cmdLine = document.createElement("div");
    cmdLine.className = "term-line";
    cmdLine.innerHTML = `<span class="term-prompt">m0tarkus@himss:~$</span> `;
    cmdLine.appendChild(document.createTextNode(cmdText));
    termOutput.appendChild(cmdLine);

    if (responseText) {
      const resp = document.createElement("div");
      resp.className = "term-line term-muted";
      resp.textContent = responseText;
      termOutput.appendChild(resp);
    }
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runTerminalCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();

    if (cmd === "clear") {
      if (termOutput) termOutput.innerHTML = "";
      return;
    }

    if (cmd === "lang") {
      const target = (parts[1] || "").toLowerCase();
      if (target === "ar" || target === "en") {
        applyLanguage(target, true);
        appendTermBlock(trimmed, `Language switched -> ${target}`);
      } else {
        const next = currentLang === "en" ? "ar" : "en";
        applyLanguage(next, true);
        appendTermBlock(trimmed, `Language toggled -> ${next}`);
      }
      return;
    }

    if (COMMANDS[cmd]) {
      appendTermBlock(trimmed, COMMANDS[cmd]());
    } else {
      appendTermBlock(trimmed, `Command not found: ${cmd}. Type "help" for available commands.`);
    }
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(termInput.value);
      termInput.value = "";
    });
  }

  document.querySelectorAll("[data-term-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-term-cmd");
      runTerminalCommand(cmd);
    });
  });

  /* ---------- Recommendation Read-Full Toggle ---------- */
  document.querySelectorAll("[data-rec-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".rec-card");
      if (!card) return;
      const expanded = card.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", String(expanded));
      updateRecToggleLabels();
    });
  });

  /* ---------- Copy to Clipboard Buttons ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      const prefix = currentLang === "ar" ? AR["toast.copied"] : "Copied:";
      try {
        await navigator.clipboard.writeText(val);
        showToast(`${prefix} ${val}`);
      } catch {
        const area = document.createElement("textarea");
        area.value = val;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
        showToast(`${prefix} ${val}`);
      }
    });
  });
});
