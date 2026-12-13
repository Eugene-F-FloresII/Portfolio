/**
 * Portfolio Interaction Controller — Eugene F. Flores II
 * Handles dynamic section rendering, Studio Display monitor cycling & hover/click preview,
 * trapped <dialog> case study & certificate inspection, nav scroll spy, and mailto form + toast.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    return;
  }

  const EMAIL_ADDRESS = "eFloresii@outlook.com";
  const CYCLE_INTERVAL_MS = 4500;
  const MAX_MAILTO_URI_LEN = 1850;
  const SVG_NS = "http://www.w3.org/2000/svg";

  // DOM References
  const monitorStage = document.querySelector(".monitor-stage");
  const monitorImg = document.getElementById("monitor-media");
  const monitorTitle = document.getElementById("monitor-active-title");
  const monitorSticker = document.getElementById("stage-dynamic-sticker");
  const monitorTrigger = document.getElementById("monitor-screen-trigger");
  const monitorInspectBtn = document.getElementById("monitor-inspect-btn");
  const monitorPrevBtn = document.getElementById("monitor-prev-btn");
  const monitorNextBtn = document.getElementById("monitor-next-btn");
  const monitorLiveStatus = document.getElementById("monitor-live-status");

  const projectsFeed = document.getElementById("projects-feed");
  const projectsCountPill = document.getElementById("projects-count-pill");
  const experienceFeed = document.getElementById("experience-feed");
  const experienceCountPill = document.getElementById("experience-count-pill");
  const awardsFeed = document.getElementById("awards-feed");
  const awardsCountPill = document.getElementById("awards-count-pill");
  const toolsGrid = document.getElementById("tools-grid");

  const modal = document.getElementById("case-study-modal");
  const modalScrollShell = document.getElementById("modal-scroll-shell");
  const modalBadge = document.getElementById("modal-category-badge");
  const modalMedia = document.getElementById("modal-media");
  const modalTitle = document.getElementById("modal-title");
  const modalRole = document.getElementById("modal-role");
  const modalStack = document.getElementById("modal-stack");
  const modalProblem = document.getElementById("modal-problem");
  const modalSolution = document.getElementById("modal-solution");
  const modalOutcome = document.getElementById("modal-outcome");
  const modalSpecBlocks = document.getElementById("modal-spec-blocks");
  const modalCtaLink = document.getElementById("modal-cta-link");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");

  const contactForm = document.getElementById("contact-form");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const formToast = document.getElementById("form-toast");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Showcase State Machine
  const projects = DATA.projects || [];
  const featuredIndices = projects
    .map(function (proj, idx) {
      return proj.featuredInCycle ? idx : -1;
    })
    .filter(function (idx) {
      return idx !== -1;
    });

  let activeProjectIndex = 0;
  let expandedAwardIndex = 0;
  let awardScrollLockUntil = 0;
  let autoCycleEnabled = !reducedMotionQuery.matches;
  let hoveredMonitor = false;
  let focusedMonitor = false;
  let hoveredFeed = false;
  let focusedFeed = false;
  let isModalOpen = false;
  let cycleTimer = null;
  let lastFocusedEl = null;

  // =========================================================================
  // Safe DOM & SVG Builders
  // =========================================================================
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === "string") {
      node.textContent = text;
    }
    return node;
  }

  function createSvgIcon(key) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.1");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    if (key === "typescript") {
      const box = document.createElementNS(SVG_NS, "rect");
      box.setAttribute("x", "3");
      box.setAttribute("y", "3");
      box.setAttribute("width", "18");
      box.setAttribute("height", "18");
      box.setAttribute("rx", "3");
      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("x", "12");
      label.setAttribute("y", "16");
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "10");
      label.setAttribute("font-weight", "800");
      label.setAttribute("fill", "currentColor");
      label.setAttribute("stroke", "none");
      label.textContent = "TS";
      svg.appendChild(box);
      svg.appendChild(label);
      return svg;
    }

    if (key === "ai") {
      const star = document.createElementNS(SVG_NS, "path");
      star.setAttribute("d", "M12 3l2.2 6.2L20.5 11l-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-1.8z");
      svg.appendChild(star);
      return svg;
    }

    if (key === "googleplay") {
      const poly = document.createElementNS(SVG_NS, "polygon");
      poly.setAttribute("points", "6 4 20 12 6 20 6 4");
      svg.appendChild(poly);
      return svg;
    }

    if (key === "trophy") {
      const p1 = document.createElementNS(SVG_NS, "path");
      p1.setAttribute("d", "M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0z");
      const p2 = document.createElementNS(SVG_NS, "path");
      p2.setAttribute("d", "M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3");
      svg.appendChild(p1);
      svg.appendChild(p2);
      return svg;
    }

    const c1 = document.createElementNS(SVG_NS, "polyline");
    c1.setAttribute("points", "16 18 22 12 16 6");
    const c2 = document.createElementNS(SVG_NS, "polyline");
    c2.setAttribute("points", "8 6 2 12 8 18");
    svg.appendChild(c1);
    svg.appendChild(c2);
    return svg;
  }

  function resolveDisplayMedia(project) {
    if (!project) {
      return "";
    }
    const preferred = project.monitorMedia || project.thumb || "";
    if (reducedMotionQuery.matches && /\.gif$/i.test(preferred)) {
      return project.thumb || preferred;
    }
    return preferred;
  }

  function swapImageCleanly(imgEl, nextSrc, altText) {
    if (!imgEl || !nextSrc) {
      return;
    }
    imgEl.setAttribute("alt", altText);
    if (imgEl.getAttribute("src") === nextSrc) {
      imgEl.classList.remove("is-loading");
      return;
    }
    imgEl.classList.add("is-loading");
    imgEl.onload = function () {
      imgEl.classList.remove("is-loading");
    };
    imgEl.onerror = function () {
      imgEl.classList.remove("is-loading");
    };
    imgEl.setAttribute("src", nextSrc);
  }

  // =========================================================================
  // Monitor Showcase Controller
  // =========================================================================
  function isAutoCyclePaused() {
    return hoveredMonitor || focusedMonitor || hoveredFeed || focusedFeed || isModalOpen;
  }

  function setActiveMonitorProject(index, announceChange) {
    if (!projects.length || !monitorImg) {
      return;
    }
    activeProjectIndex = ((index % projects.length) + projects.length) % projects.length;
    const project = projects[activeProjectIndex];

    const mediaSrc = resolveDisplayMedia(project);
    swapImageCleanly(monitorImg, mediaSrc, project.title + " live showcase preview");

    if (monitorTitle) {
      monitorTitle.textContent = project.title;
    }
    if (monitorSticker && project.badgeLabel) {
      monitorSticker.textContent = project.badgeLabel;
    }
    if (monitorTrigger) {
      monitorTrigger.setAttribute("aria-label", "Inspect case study for " + project.title);
    }
    if (announceChange && monitorLiveStatus) {
      monitorLiveStatus.textContent = "Now displaying " + project.title + " (" + project.category + ")";
    }

    if (projectsFeed) {
      const cards = projectsFeed.querySelectorAll(".project-row-card");
      cards.forEach(function (card, cardIdx) {
        card.classList.toggle("is-showcasing", cardIdx === activeProjectIndex);
      });
    }
  }

  function advanceFeaturedMonitor() {
    if (!featuredIndices.length) {
      setActiveMonitorProject(activeProjectIndex + 1, false);
      return;
    }
    const pos = featuredIndices.indexOf(activeProjectIndex);
    const nextFeaturedIndex = pos === -1 ? featuredIndices[0] : featuredIndices[(pos + 1) % featuredIndices.length];
    setActiveMonitorProject(nextFeaturedIndex, false);
  }

  function refreshAutoCycleTimer() {
    if (cycleTimer) {
      window.clearInterval(cycleTimer);
      cycleTimer = null;
    }
    if (autoCycleEnabled && !isAutoCyclePaused() && projects.length > 1) {
      cycleTimer = window.setInterval(advanceFeaturedMonitor, CYCLE_INTERVAL_MS);
    }
  }

  // =========================================================================
  // Modal Controller (Focus Trapping, Safe Restoration & Clean Scroll)
  // =========================================================================
  function getFocusableModalElements() {
    if (!modal) {
      return [];
    }
    const nodes = modal.querySelectorAll(
      'a[href]:not([hidden]), button:not([disabled]):not([hidden]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    return Array.prototype.slice.call(nodes).filter(function (node) {
      return !node.closest("[hidden]") && node.offsetParent !== null;
    });
  }

  function showModalDialog() {
    if (!modal) {
      return;
    }
    isModalOpen = true;
    refreshAutoCycleTimer();

    if (typeof modal.showModal === "function") {
      if (!modal.open) {
        modal.showModal();
      }
    } else {
      modal.setAttribute("open", "");
    }

    if (modalScrollShell) {
      modalScrollShell.scrollTop = 0;
    }
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function openProjectModal(project) {
    if (!modal || !project) {
      return;
    }
    lastFocusedEl = document.activeElement;

    modalBadge.textContent = (project.category || "PROJECT") + " · " + (project.year || "2026");
    swapImageCleanly(modalMedia, resolveDisplayMedia(project), project.title + " detailed preview");
    modalTitle.textContent = project.title;
    modalRole.textContent = project.role || "";

    modalStack.innerHTML = "";
    (project.stack || []).forEach(function (tech) {
      modalStack.appendChild(el("span", "pill-tag pill-cream", tech));
    });

    modalSpecBlocks.hidden = false;
    modalProblem.textContent = project.problem || "";
    modalSolution.textContent = project.solution || "";
    modalOutcome.textContent = project.outcome || "";

    modalCtaLink.hidden = false;
    modalCtaLink.textContent = project.ctaLabel || "View Project ↗";
    modalCtaLink.setAttribute("href", project.ctaHref || "#contact");
    if (project.isExternal) {
      modalCtaLink.setAttribute("target", "_blank");
      modalCtaLink.setAttribute("rel", "noopener noreferrer");
    } else {
      modalCtaLink.removeAttribute("target");
      modalCtaLink.removeAttribute("rel");
    }

    modal.classList.remove("is-certificate");
    showModalDialog();
  }

  function openCertificateModal(award) {
    if (!modal || !award) {
      return;
    }
    lastFocusedEl = document.activeElement;

    modalBadge.textContent = award.badge || "OFFICIAL CERTIFICATE";
    swapImageCleanly(modalMedia, award.image, award.alt || award.title);
    modalTitle.textContent = award.title;
    modalRole.textContent = award.description || "";

    modalStack.innerHTML = "";
    modalSpecBlocks.hidden = true;

    modalCtaLink.hidden = false;
    modalCtaLink.textContent = /certificate/i.test(award.badge || "") || /certificate/i.test(award.title || "")
      ? "Open Full Certificate Image ↗"
      : "Open Full Image ↗";
    modalCtaLink.setAttribute("href", award.image);
    modalCtaLink.setAttribute("target", "_blank");
    modalCtaLink.setAttribute("rel", "noopener noreferrer");

    modal.classList.add("is-certificate");
    showModalDialog();
  }

  function closeModal(options) {
    const isDialogOpen = modal && (modal.open || modal.hasAttribute("open"));
    if (!isDialogOpen) {
      return;
    }
    const skipFocusRestore = options && options.skipFocusRestore;
    isModalOpen = false;
    refreshAutoCycleTimer();

    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }

    if (!skipFocusRestore && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  // =========================================================================
  // Section Renderers
  // =========================================================================
  function renderProjectsFeed() {
    if (!projectsFeed) {
      return;
    }
    projectsFeed.innerHTML = "";
    if (projectsCountPill) {
      projectsCountPill.textContent = projects.length + " WORKS";
    }

    projects.forEach(function (project, idx) {
      const btn = el("button", "project-row-card");
      btn.type = "button";
      btn.setAttribute("aria-label", project.title + " — showcase on monitor and view specs");

      const thumbWrap = el("span", "project-thumb-wrap");
      const thumbImg = document.createElement("img");
      thumbImg.src = project.thumb;
      thumbImg.alt = "";
      thumbImg.loading = idx < 3 ? "eager" : "lazy";
      thumbImg.decoding = "async";
      thumbWrap.appendChild(thumbImg);

      const meta = el("span", "project-row-meta");
      meta.appendChild(el("span", "project-row-title", project.title));
      meta.appendChild(el("span", "project-row-summary", project.summary));

      const arrow = el("span", "row-arrow-box", "↗");
      arrow.setAttribute("aria-hidden", "true");

      btn.appendChild(thumbWrap);
      btn.appendChild(meta);
      btn.appendChild(arrow);

      // Use pointerenter with mouse filter to avoid synthetic touch-hover trap on mobile
      btn.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "touch") {
          return;
        }
        setActiveMonitorProject(idx, false);
      });

      btn.addEventListener("focus", function () {
        setActiveMonitorProject(idx, false);
      });

      btn.addEventListener("click", function () {
        setActiveMonitorProject(idx, true);
        refreshAutoCycleTimer();
        openProjectModal(project);
      });

      projectsFeed.appendChild(btn);
    });
  }

  function renderExperienceFeed() {
    if (!experienceFeed) {
      return;
    }
    const experiences = DATA.experiences || [];
    experienceFeed.innerHTML = "";
    if (experienceCountPill) {
      experienceCountPill.textContent = experiences.length + " ROLES";
    }

    experiences.forEach(function (exp) {
      const row = el("article", "exp-row");

      const head = el("div", "exp-row-head");
      head.appendChild(el("h3", "exp-company", exp.company));
      head.appendChild(el("span", "exp-period", exp.period));

      const roleWrap = el("div", "exp-role-wrap");
      const pillTone = exp.tone === "mint"
        ? "pill-mint"
        : exp.tone === "ochre"
          ? "pill-ochre"
          : exp.tone === "sky"
            ? "pill-sky"
            : "pill-cream";
      roleWrap.appendChild(el("span", "pill-tag " + pillTone, exp.role));

      const summary = el("p", "exp-summary", exp.summary);

      row.appendChild(head);
      row.appendChild(roleWrap);
      row.appendChild(summary);

      if (exp.link) {
        const link = el("a", "exp-inline-link", "View Related Shipped Work ↗");
        link.href = exp.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        row.appendChild(link);
      }

      experienceFeed.appendChild(row);
    });
  }

  function renderAwardsFeed() {
    if (!awardsFeed) {
      return;
    }
    const awards = DATA.awards || [];
    if (awardsCountPill) {
      awardsCountPill.textContent = awards.length + " RECOGNITIONS";
    }
    awardsFeed.innerHTML = "";
    if (!awards.length) {
      return;
    }

    const cardNodes = [];
    let lastFeedScrollTop = 0;

    function syncExpandedCardLabels() {
      cardNodes.forEach(function (entry, idx) {
        const isExpanded = idx === expandedAwardIndex;
        entry.card.classList.toggle("is-expanded", isExpanded);
        entry.expandBtn.setAttribute("aria-expanded", String(isExpanded));
        entry.mediaBtn.setAttribute("aria-expanded", String(isExpanded));
        if (entry.award.image) {
          entry.mediaBtn.disabled = false;
          entry.mediaBtn.setAttribute(
            "aria-label",
            (isExpanded ? "Open full preview for " : "Expand ") + entry.award.title
          );
        } else {
          entry.mediaBtn.disabled = isExpanded;
          entry.mediaBtn.setAttribute(
            "aria-label",
            isExpanded ? "Selected award: " + entry.award.title : "Expand " + entry.award.title
          );
        }
      });
    }

    function setExpandedAward(nextIdx, options) {
      if (nextIdx < 0 || nextIdx >= cardNodes.length || nextIdx === expandedAwardIndex) {
        return;
      }
      const prevIdx = expandedAwardIndex;
      const targetEntry = cardNodes[nextIdx];
      const targetNode = targetEntry.card;
      const prevTopBefore = targetNode.offsetTop;
      const mediaHadFocus = document.activeElement === targetEntry.mediaBtn;

      expandedAwardIndex = nextIdx;
      syncExpandedCardLabels();

      const shouldScrollTop = options && options.scrollToCard;
      if (shouldScrollTop) {
        awardScrollLockUntil = window.performance.now() + 260;
        const feedRect = awardsFeed.getBoundingClientRect();
        const cardRect = targetNode.getBoundingClientRect();
        const exactTop = Math.max(0, awardsFeed.scrollTop + (cardRect.top - feedRect.top) - 6);
        awardsFeed.scrollTo({
          top: exactTop,
          behavior: "auto"
        });
        lastFeedScrollTop = awardsFeed.scrollTop;

        if ((options && options.fromExpandBtn) || (mediaHadFocus && targetEntry.mediaBtn.disabled)) {
          const nextFocusTarget = targetEntry.primaryAction || (targetEntry.mediaBtn.disabled ? null : targetEntry.mediaBtn);
          if (nextFocusTarget && typeof nextFocusTarget.focus === "function") {
            nextFocusTarget.focus({ preventScroll: true });
          } else {
            targetNode.setAttribute("tabindex", "-1");
            targetNode.focus({ preventScroll: true });
          }
        }
        return;
      }

      // Stabilize viewport scroll offset when collapsing a card above nextIdx shifts heights
      if (prevIdx !== nextIdx) {
        const delta = targetNode.offsetTop - prevTopBefore;
        if (delta !== 0) {
          awardScrollLockUntil = window.performance.now() + 140;
          awardsFeed.scrollTop += delta;
          lastFeedScrollTop = awardsFeed.scrollTop;
        }
      }
    }

    awards.forEach(function (award, idx) {
      const card = el("article", idx === 0 ? "award-item is-expanded" : "award-item");
      card.setAttribute("data-award-idx", String(idx));

      const mediaBtn = el(
        "button",
        award.image ? "award-media-btn" : "award-media-btn award-media-btn--emblem"
      );
      mediaBtn.type = "button";

      if (award.image) {
        const img = document.createElement("img");
        img.src = award.image;
        img.alt = award.alt || award.title;
        if (award.imageWidth && award.imageHeight) {
          img.width = award.imageWidth;
          img.height = award.imageHeight;
        }
        img.loading = idx < 2 ? "eager" : "lazy";
        mediaBtn.appendChild(img);
      } else {
        mediaBtn.appendChild(createSvgIcon(award.icon || "trophy"));
      }

      mediaBtn.addEventListener("click", function () {
        if (idx === expandedAwardIndex) {
          if (award.image) {
            openCertificateModal(award);
          }
          return;
        }
        setExpandedAward(idx, { scrollToCard: true });
      });

      const body = el("div", "award-body");
      body.appendChild(el("span", "pill-tag", award.badge));
      body.appendChild(el("h3", "", award.title));
      body.appendChild(el("p", "", award.description));

      const actions = el("div", "award-actions");
      let primaryAction = null;
      if (award.image) {
        const viewLabel = /certificate/i.test(award.badge || "") || /certificate/i.test(award.title || "")
          ? "View Certificate ↗"
          : "Inspect Preview ↗";
        const viewBtn = el("button", "btn-brutal btn-small btn-white", viewLabel);
        viewBtn.type = "button";
        viewBtn.addEventListener("click", function () {
          openCertificateModal(award);
        });
        actions.appendChild(viewBtn);
        primaryAction = viewBtn;
      }
      if (award.link) {
        const extBtn = el("a", "btn-brutal btn-small btn-white", "Play Showcase ↗");
        extBtn.href = award.link;
        extBtn.target = "_blank";
        extBtn.rel = "noopener noreferrer";
        actions.appendChild(extBtn);
        if (!primaryAction) {
          primaryAction = extBtn;
        }
      }
      body.appendChild(actions);

      const sideControl = el("div", "award-side-control");
      const expandBtn = el("button", "award-expand-btn", "↗");
      expandBtn.type = "button";
      expandBtn.setAttribute("aria-label", "Expand " + award.title);
      expandBtn.addEventListener("click", function () {
        setExpandedAward(idx, { scrollToCard: true, fromExpandBtn: true });
      });
      sideControl.appendChild(expandBtn);

      card.appendChild(mediaBtn);
      card.appendChild(body);
      card.appendChild(sideControl);
      awardsFeed.appendChild(card);

      cardNodes.push({
        card: card,
        mediaBtn: mediaBtn,
        expandBtn: expandBtn,
        primaryAction: primaryAction,
        award: award
      });
    });

    expandedAwardIndex = 0;
    syncExpandedCardLabels();

    let awardTicking = false;
    function detectTopAwardOnScroll() {
      awardTicking = false;
      if (!cardNodes.length) {
        return;
      }
      const curScrollTop = awardsFeed.scrollTop;
      const scrollingUp = curScrollTop < lastFeedScrollTop;
      lastFeedScrollTop = curScrollTop;

      if (window.performance.now() < awardScrollLockUntil) {
        return;
      }

      if (curScrollTop <= 2) {
        setExpandedAward(0, { scrollToCard: false });
        return;
      }

      const nearBottom = curScrollTop + awardsFeed.clientHeight >= awardsFeed.scrollHeight - 16;
      if (nearBottom) {
        setExpandedAward(cardNodes.length - 1, { scrollToCard: false });
        return;
      }

      const feedTop = awardsFeed.getBoundingClientRect().top;
      const activeRect = cardNodes[expandedAwardIndex].card.getBoundingClientRect();

      // Hysteresis: scroll-up re-entry threshold (148px) strictly exceeds scroll-down exit threshold (48px)
      if (scrollingUp) {
        for (let i = expandedAwardIndex - 1; i >= 0; i -= 1) {
          const r = cardNodes[i].card.getBoundingClientRect();
          if (r.bottom - feedTop > 148 || r.top - feedTop >= -24) {
            setExpandedAward(i, { scrollToCard: false });
            return;
          }
        }
        return;
      }

      if (activeRect.bottom - feedTop > 48 && activeRect.top - feedTop >= -activeRect.height) {
        return;
      }

      for (let i = expandedAwardIndex + 1; i < cardNodes.length; i += 1) {
        const r = cardNodes[i].card.getBoundingClientRect();
        if (r.bottom - feedTop > 64) {
          setExpandedAward(i, { scrollToCard: false });
          return;
        }
      }
    }

    awardsFeed.addEventListener(
      "scroll",
      function () {
        if (!awardTicking) {
          awardTicking = true;
          window.requestAnimationFrame(detectTopAwardOnScroll);
        }
      },
      { passive: true }
    );
  }

  function renderToolsGrid() {
    if (!toolsGrid) {
      return;
    }
    toolsGrid.innerHTML = "";

    (DATA.tools || []).forEach(function (tool) {
      const card = el("article", "tool-card");
      const iconTile = el("div", "tool-icon-tile");

      if (tool.iconType === "img" && tool.iconSrc) {
        const img = document.createElement("img");
        img.src = tool.iconSrc;
        img.alt = "";
        img.loading = "lazy";
        iconTile.appendChild(img);
      } else {
        iconTile.appendChild(createSvgIcon(tool.svgKey || "code"));
      }

      const meta = el("div", "tool-meta");
      meta.appendChild(el("h3", "", tool.name));
      meta.appendChild(el("p", "", tool.detail));

      card.appendChild(iconTile);
      card.appendChild(meta);
      toolsGrid.appendChild(card);
    });
  }

  // =========================================================================
  // Toast, Clipboard & Contact Form Controller
  // =========================================================================
  function showToast(message, isError) {
    if (!formToast) {
      return;
    }
    formToast.classList.toggle("is-error", Boolean(isError));
    formToast.hidden = false;
    formToast.textContent = "";
    window.requestAnimationFrame(function () {
      formToast.textContent = message;
    });
  }

  function legacyCopyEmail() {
    const tmp = document.createElement("textarea");
    tmp.value = EMAIL_ADDRESS;
    tmp.setAttribute("readonly", "");
    tmp.style.position = "fixed";
    tmp.style.opacity = "0";
    document.body.appendChild(tmp);
    tmp.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(tmp);
    showToast(
      copied ? "Copied " + EMAIL_ADDRESS + " to clipboard." : "Email address: " + EMAIL_ADDRESS,
      false
    );
  }

  function copyEmailToClipboard() {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(
        function () {
          showToast("Copied " + EMAIL_ADDRESS + " to clipboard.", false);
        },
        legacyCopyEmail
      );
      return;
    }
    legacyCopyEmail();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/.test(email) && email.indexOf("..") === -1;
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    if (!contactForm) {
      return;
    }

    const nameInput = contactForm.elements.name;
    const emailInput = contactForm.elements.email;
    const scopeInput = contactForm.elements.scope;
    const msgInput = contactForm.elements.message;

    [nameInput, emailInput, msgInput].forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const scope = scopeInput.value;
    const message = msgInput.value.trim();

    if (!name) {
      nameInput.setAttribute("aria-invalid", "true");
      showToast("Please enter your name before sending.", true);
      nameInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      emailInput.setAttribute("aria-invalid", "true");
      showToast("Please enter a valid email address.", true);
      emailInput.focus();
      return;
    }

    if (!message) {
      msgInput.setAttribute("aria-invalid", "true");
      showToast("Please share a quick summary of your project or timeline.", true);
      msgInput.focus();
      return;
    }

    const normalizedMsg = message.replace(/\r?\n/g, "\r\n");
    const subject = encodeURIComponent("[Portfolio Inquiry] " + scope + " — " + name);
    const header = encodeURIComponent(
      "Name: " + name + "\r\n" +
      "Reply-To Email: " + email + "\r\n" +
      "Project Scope: " + scope + "\r\n\r\n"
    );

    const prefix = "mailto:" + EMAIL_ADDRESS + "?subject=" + subject + "&body=" + header;
    const remainingBudget = Math.max(0, MAX_MAILTO_URI_LEN - prefix.length);
    let encodedBody = encodeURIComponent(normalizedMsg);
    if (encodedBody.length > remainingBudget) {
      const chars = Array.from(normalizedMsg);
      while (chars.length > 0 && encodeURIComponent(chars.join("") + "...").length > remainingBudget) {
        chars.pop();
      }
      encodedBody = chars.length > 0 ? encodeURIComponent(chars.join("") + "...") : "";
    }

    showToast("Opening email draft to " + EMAIL_ADDRESS + " (or click Copy if no client is set).", false);
    window.location.href = prefix + encodedBody;
  }

  // =========================================================================
  // Deterministic Navigation Scroll Spy
  // =========================================================================
  function initScrollSpy() {
    const navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-icon-btn[data-nav-target]"));
    if (!navLinks.length) {
      return;
    }

    const trackedSections = ["hero", "why-me", "projects", "experience", "awards", "tools", "contact"];
    const linkByTarget = {};
    navLinks.forEach(function (link) {
      linkByTarget[link.getAttribute("data-nav-target")] = link;
      link.addEventListener("click", function () {
        setActiveNav(link.getAttribute("data-nav-target"));
      });
    });

    function setActiveNav(targetKey) {
      const normalized = targetKey === "why-me" ? "hero" : targetKey;
      const activeLink = linkByTarget[normalized];
      if (!activeLink) {
        return;
      }
      navLinks.forEach(function (l) {
        const isCurrent = l === activeLink;
        l.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          l.setAttribute("aria-current", "location");
        } else {
          l.removeAttribute("aria-current");
        }
      });
    }

    let ticking = false;
    function updateSpyFromScroll() {
      ticking = false;
      const docBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (docBottom) {
        setActiveNav("contact");
        return;
      }

      const pivot = 160;
      let chosen = "hero";
      trackedSections.forEach(function (secId) {
        const secEl = document.getElementById(secId);
        if (!secEl) {
          return;
        }
        const rect = secEl.getBoundingClientRect();
        if (rect.top <= pivot) {
          chosen = secId;
        }
      });
      setActiveNav(chosen);
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateSpyFromScroll);
        }
      },
      { passive: true }
    );
  }

  // =========================================================================
  // Sawad-Matched One-Shot Scroll Reveal Choreography
  // =========================================================================
  function initScrollReveals() {
    const revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!revealEls.length) {
      return;
    }

    function revealAllImmediately() {
      document.documentElement.classList.remove("js-reveal-ready");
      revealEls.forEach(function (node) {
        node.classList.add("is-revealed");
      });
    }

    if (reducedMotionQuery.matches || typeof IntersectionObserver !== "function") {
      revealAllImmediately();
      return;
    }

    document.documentElement.classList.add("js-reveal-ready");

    const leftRail = document.querySelector('[data-reveal="left"]');
    const heroSection = document.querySelector('[data-reveal="hero"]');
    const scrollSections = Array.prototype.slice.call(document.querySelectorAll('[data-reveal="section"]'));

    // Sawad above-the-fold pair: sticky left profile enters first, hero follows ~200ms after
    window.requestAnimationFrame(function () {
      if (leftRail) {
        leftRail.classList.add("is-revealed");
      }
      if (heroSection) {
        window.setTimeout(function () {
          heroSection.classList.add("is-revealed");
        }, 200);
      }
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -12px 0px"
      }
    );

    scrollSections.forEach(function (sec) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight - 12) {
        sec.classList.add("is-revealed");
      } else {
        observer.observe(sec);
      }
    });
  }

  // =========================================================================
  // Wire Event Listeners & Boot
  // =========================================================================
  renderProjectsFeed();
  renderExperienceFeed();
  renderAwardsFeed();
  renderToolsGrid();

  setActiveMonitorProject(0, false);
  refreshAutoCycleTimer();
  initScrollSpy();
  initScrollReveals();

  // Pause monitor cycling safely on monitor / project list interaction
  if (monitorStage) {
    monitorStage.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "touch") {
        return;
      }
      hoveredMonitor = true;
      refreshAutoCycleTimer();
    });
    monitorStage.addEventListener("pointerleave", function () {
      hoveredMonitor = false;
      refreshAutoCycleTimer();
    });
    monitorStage.addEventListener("focusin", function () {
      focusedMonitor = true;
      refreshAutoCycleTimer();
    });
    monitorStage.addEventListener("focusout", function (event) {
      if (!monitorStage.contains(event.relatedTarget)) {
        focusedMonitor = false;
        refreshAutoCycleTimer();
      }
    });
  }

  if (projectsFeed) {
    projectsFeed.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "touch") {
        return;
      }
      hoveredFeed = true;
      refreshAutoCycleTimer();
    });
    projectsFeed.addEventListener("pointerleave", function () {
      hoveredFeed = false;
      refreshAutoCycleTimer();
    });
    projectsFeed.addEventListener("focusin", function () {
      focusedFeed = true;
      refreshAutoCycleTimer();
    });
    projectsFeed.addEventListener("focusout", function (event) {
      if (!projectsFeed.contains(event.relatedTarget)) {
        focusedFeed = false;
        refreshAutoCycleTimer();
      }
    });
  }

  reducedMotionQuery.addEventListener("change", function (event) {
    autoCycleEnabled = !event.matches;
    if (event.matches) {
      document.documentElement.classList.remove("js-reveal-ready");
      document.querySelectorAll("[data-reveal]").forEach(function (node) {
        node.classList.add("is-revealed");
      });
    }
    setActiveMonitorProject(activeProjectIndex, false);
    refreshAutoCycleTimer();
  });

  if (monitorPrevBtn) {
    monitorPrevBtn.addEventListener("click", function () {
      setActiveMonitorProject(activeProjectIndex - 1, true);
      refreshAutoCycleTimer();
    });
  }

  if (monitorNextBtn) {
    monitorNextBtn.addEventListener("click", function () {
      setActiveMonitorProject(activeProjectIndex + 1, true);
      refreshAutoCycleTimer();
    });
  }

  if (monitorTrigger) {
    monitorTrigger.addEventListener("click", function () {
      openProjectModal(projects[activeProjectIndex]);
    });
  }

  if (monitorInspectBtn) {
    monitorInspectBtn.addEventListener("click", function () {
      openProjectModal(projects[activeProjectIndex]);
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", function () {
      closeModal();
    });
  }
  if (modalDoneBtn) {
    modalDoneBtn.addEventListener("click", function () {
      closeModal();
    });
  }
  if (modalCtaLink) {
    modalCtaLink.addEventListener("click", function (event) {
      const href = modalCtaLink.getAttribute("href");
      if (href === "#contact") {
        event.preventDefault();
        closeModal({ skipFocusRestore: true });
        const contactName = document.getElementById("contact-name");
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
        }
        if (contactName) {
          window.setTimeout(function () {
            contactName.focus({ preventScroll: true });
          }, 250);
        }
      }
    });
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
    modal.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeModal();
    });
    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const focusables = getFocusableModalElements();
      if (!focusables.length) {
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeIndex = focusables.indexOf(document.activeElement);
      if (activeIndex === -1) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", handleContactSubmit);
  }
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", copyEmailToClipboard);
  }
})();
