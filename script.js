(function () {
  const header = document.querySelector(".site-header");
  const reveals = [...document.querySelectorAll("[data-scroll-reveal]")];
  const horizontalSections = [...document.querySelectorAll("[data-horizontal-scroll]")];
  const countUps = [...document.querySelectorAll("[data-count-up]")];
  const autoplayVideos = [...document.querySelectorAll("video[autoplay][muted]")];
  const moreNav = document.querySelector(".nav-more");
  const moreTrigger = document.querySelector(".more-trigger");
  const mobileMenuTrigger = document.querySelector(".mobile-menu-trigger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function wrapTextNodes(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        const parts = child.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(part));
            return;
          }
          const span = document.createElement("span");
          span.className = "reveal-word";
          span.textContent = part;
          fragment.appendChild(span);
        });
        child.replaceWith(fragment);
        return;
      }
      if (!child.classList || !child.classList.contains("motif")) wrapTextNodes(child);
    });
  }

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-compact", window.scrollY > 90);
  }

  let updateReveal = function () {};
  let updateHorizontalScroll = function () {};

  if (reveals.length && !prefersReducedMotion.matches) {
    const revealGroups = reveals.map((reveal) => {
      wrapTextNodes(reveal);
      return {
        node: reveal,
        words: [...reveal.querySelectorAll(".reveal-word")],
      };
    });

    updateReveal = function () {
      revealGroups.forEach(({ node, words }) => {
        const rect = node.getBoundingClientRect();
        const start = window.innerHeight * 0.96;
        const end = window.innerHeight * 0.18;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const active = Math.floor(progress * (words.length + 1));

        words.forEach((word, index) => {
          word.classList.toggle("is-visible", index < active);
        });
      });
    };
  }

  if (horizontalSections.length && !prefersReducedMotion.matches) {
    updateHorizontalScroll = function () {
      const isStacked = window.innerWidth <= 720;

      horizontalSections.forEach((section) => {
        const track = section.querySelector("[data-horizontal-track]");
        const stage = section.querySelector("[data-horizontal-stage]");
        if (!track || !stage) return;

        if (isStacked) {
          track.style.transform = "none";
          return;
        }

        const maxX = Math.max(0, track.scrollWidth - stage.clientWidth);
        const start = section.offsetTop;
        const end = section.offsetTop + section.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, end - start)));

        track.style.transform = `translate3d(${-maxX * progress}px, 0, 0)`;
      });
    };
  }

  function updatePageState() {
    updateHeader();
    updateReveal();
    updateHorizontalScroll();
  }

  function formatCount(value, element) {
    const prefix = element.dataset.countPrefix || "";
    const suffix = element.dataset.countSuffix || "";
    const formatted = element.dataset.countFormat === "comma"
      ? Math.round(value).toLocaleString("en-US")
      : Math.round(value).toString();
    return `${prefix}${formatted}${suffix}`;
  }

  function setFinalCounts() {
    countUps.forEach((element) => {
      const target = Number(element.dataset.countTarget || "0");
      element.textContent = formatCount(target, element);
      element.dataset.countDone = "true";
    });
  }

  function animateCount(element) {
    if (element.dataset.countDone === "true") return;
    element.dataset.countDone = "true";

    const target = Number(element.dataset.countTarget || "0");
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      element.textContent = formatCount(target * eased, element);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function setupCountUps() {
    if (!countUps.length) return;
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      setFinalCounts();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.36 });

    countUps.forEach((element) => observer.observe(element));
  }

  function setupMoreMenu() {
    if (!moreNav || !moreTrigger) return;

    function setExpanded(isExpanded) {
      moreTrigger.setAttribute("aria-expanded", String(isExpanded));
    }

    moreNav.addEventListener("mouseenter", () => setExpanded(true));
    moreNav.addEventListener("mouseleave", () => setExpanded(false));
    moreNav.addEventListener("focusin", () => setExpanded(true));
    moreNav.addEventListener("focusout", (event) => {
      if (!moreNav.contains(event.relatedTarget)) setExpanded(false);
    });
    moreNav.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      setExpanded(false);
      moreTrigger.blur();
    });
  }

  function setupMobileMenu() {
    if (!header || !mobileMenuTrigger || !mobileMenu) return;

    function setOpen(isOpen) {
      header.classList.toggle("is-menu-open", isOpen);
      mobileMenu.classList.toggle("is-open", isOpen);
      mobileMenuTrigger.setAttribute("aria-expanded", String(isOpen));
    }

    mobileMenuTrigger.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!header.classList.contains("is-menu-open"));
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!header.classList.contains("is-menu-open")) return;
      if (header.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1280) setOpen(false);
    });
  }

  function setupAutoplayVideos() {
    if (prefersReducedMotion.matches) {
      autoplayVideos.forEach((video) => {
        video.pause();
        video.removeAttribute("autoplay");
      });
      return;
    }

    autoplayVideos.forEach((video) => {
      video.muted = true;
      video.playsInline = true;
      const play = () => video.play().catch(() => {});
      if (video.readyState >= 2) play();
      else video.addEventListener("loadeddata", play, { once: true });
    });
  }

  function alignInitialHash() {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (!target) return;
    const headerOffset = window.innerWidth <= 720 ? 92 : 118;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "auto" });
    updatePageState();
  }

  if (prefersReducedMotion.matches) {
    reveals.forEach((reveal) => {
      wrapTextNodes(reveal);
      reveal.querySelectorAll(".reveal-word").forEach((word) => word.classList.add("is-visible"));
    });
  }

  setupCountUps();
  setupMoreMenu();
  setupMobileMenu();
  setupAutoplayVideos();
  updatePageState();
  window.addEventListener("scroll", updatePageState, { passive: true });
  window.addEventListener("resize", updatePageState);
  window.addEventListener("load", () => {
    window.setTimeout(alignInitialHash, 120);
  });
})();
