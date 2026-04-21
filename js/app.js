(function () {
  const body = document.body;
  const siteHeader = document.querySelector("[data-site-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav]");

  function updateHeaderState() {
    if (!siteHeader) {
      return;
    }

    siteHeader.classList.toggle("scrolled", window.scrollY > 18);
  }

  function setMenuState(isOpen) {
    if (!navToggle || !navLinks) {
      return;
    }

    navToggle.setAttribute("aria-expanded", String(isOpen));
    navLinks.classList.toggle("is-open", isOpen);
    body.classList.toggle("menu-open", isOpen);
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (
        window.innerWidth > 920 ||
        navToggle.getAttribute("aria-expanded") !== "true"
      ) {
        return;
      }

      if (navToggle.contains(event.target) || navLinks.contains(event.target)) {
        return;
      }

      setMenuState(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) {
        setMenuState(false);
      }
    });
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  const previewButtons = document.querySelectorAll("[data-preview-button]");
  const previewPanels = document.querySelectorAll("[data-preview-panel]");

  function setPreviewPanel(target) {
    previewButtons.forEach(function (button) {
      const isActive = button.getAttribute("data-preview-button") === target;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    previewPanels.forEach(function (panel) {
      const isActive = panel.getAttribute("data-preview-panel") === target;
      panel.hidden = !isActive;
      panel.classList.toggle("is-active", isActive);
    });
  }

  previewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setPreviewPanel(button.getAttribute("data-preview-button"));
    });

    button.addEventListener("keydown", function (event) {
      const currentIndex = Array.prototype.indexOf.call(previewButtons, button);
      let nextIndex = currentIndex;

      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % previewButtons.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + previewButtons.length) % previewButtons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = previewButtons.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      const nextButton = previewButtons[nextIndex];
      setPreviewPanel(nextButton.getAttribute("data-preview-button"));
      nextButton.focus();
    });
  });

  if (previewButtons.length) {
    setPreviewPanel("overview");
  }

  const billingButtons = document.querySelectorAll("[data-billing-button]");
  const priceItems = document.querySelectorAll("[data-price]");
  const priceNotes = document.querySelectorAll("[data-price-note]");

  function setBillingMode(mode) {
    billingButtons.forEach(function (button) {
      const isActive = button.getAttribute("data-billing-button") === mode;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    priceItems.forEach(function (item) {
      item.textContent = item.getAttribute("data-" + mode);
    });

    priceNotes.forEach(function (item) {
      item.textContent = item.getAttribute("data-" + mode);
    });
  }

  billingButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setBillingMode(button.getAttribute("data-billing-button"));
    });
  });

  if (billingButtons.length) {
    setBillingMode("monthly");
  }

  const faqCards = document.querySelectorAll("[data-faq]");
  faqCards.forEach(function (card) {
    const button = card.querySelector("[data-faq-button]");
    if (!button) {
      return;
    }

    button.addEventListener("click", function () {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      faqCards.forEach(function (item) {
        const trigger = item.querySelector("[data-faq-button]");
        if (!trigger) {
          return;
        }

        const shouldOpen = item === card && !isOpen;
        item.classList.toggle("is-open", shouldOpen);
        trigger.setAttribute("aria-expanded", String(shouldOpen));
      });
    });
  });

  const yearNode = document.getElementById("year");
  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
})();
