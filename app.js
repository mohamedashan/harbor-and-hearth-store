(() => {
  const body = document.body;
  const header = document.querySelector("header");
  const nav = document.querySelector('nav[aria-label="Primary navigation"]');
  const footer = document.querySelector("footer");
  const main = document.querySelector("main");
  const storageKey = "harbor-hearth-cart-count";
  const readStorage = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const writeStorage = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* Keep the demo usable without storage. */ }
  };

  body.classList.add("storefront-page");
  if (header) header.classList.add("site-header");
  if (footer) footer.classList.add("site-footer");
  if (main) {
    main.querySelectorAll(":scope > section, :scope > aside").forEach((section, index) => {
      section.classList.add("reveal");
      section.style.animationDelay = `${Math.min(index, 6) * 55}ms`;
    });
  }

  if (header && nav) {
    nav.classList.add("primary-nav");
    nav.querySelectorAll("a").forEach((link) => link.classList.add("nav-link"));
    [...nav.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.includes("|")) node.remove();
    });

    const menuButton = document.createElement("button");
    menuButton.className = "menu-toggle";
    menuButton.type = "button";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", nav.id || "primary-navigation");
    menuButton.textContent = "Menu";
    nav.id = nav.id || "primary-navigation";

    const actions = document.createElement("div");
    actions.className = "header-actions";
    actions.innerHTML = '<button class="icon-button theme-toggle" type="button" aria-label="Switch color theme">◐</button>';
    header.append(menuButton, actions);

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close" : "Menu";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "Menu";
      menuButton.focus();
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "Menu";
    }));

    const themeButton = actions.querySelector(".theme-toggle");
    const themeMedia = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const syncThemeLabel = () => {
      const currentTheme = body.dataset.theme === "night" ? "night" : "day";
      themeButton.setAttribute("aria-label", `Switch to ${currentTheme === "night" ? "day" : "night"} theme`);
    };
    const savedTheme = readStorage("harbor-hearth-theme");
    const prefersNight = themeMedia?.matches;
    if (savedTheme) body.dataset.theme = savedTheme;
    else if (prefersNight) body.dataset.theme = "night";
    syncThemeLabel();
    const handleThemeChange = (event) => {
      if (readStorage("harbor-hearth-theme")) return;
      if (event.matches) body.dataset.theme = "night";
      else delete body.dataset.theme;
      syncThemeLabel();
    };
    if (themeMedia?.addEventListener) themeMedia.addEventListener("change", handleThemeChange);
    else themeMedia?.addListener?.(handleThemeChange);
    themeButton.addEventListener("click", () => {
      const nextTheme = body.dataset.theme === "night" ? "day" : "night";
      if (nextTheme === "day") delete body.dataset.theme;
      else body.dataset.theme = nextTheme;
      writeStorage("harbor-hearth-theme", nextTheme);
      syncThemeLabel();
    });
  }

  const brand = header?.querySelector("header > p") || header?.querySelector("p");
  if (brand) brand.classList.add("brand");

  if (footer) {
    footer.querySelectorAll('nav[aria-label="Footer navigation"] a').forEach((link) => {
      link.classList.add("footer-link");
    });
  }

  function getCartCount() {
    const storedCount = Number.parseInt(readStorage(storageKey) || "0", 10);
    return Number.isFinite(storedCount) && storedCount > 0 ? storedCount : 0;
  }

  function updateCartLinks() {
    const count = getCartCount();
    document.querySelectorAll('a[href="checkout.html"]').forEach((link) => {
      if (link.closest("footer")) return;
      if (!link.dataset.originalLabel) link.dataset.originalLabel = link.textContent.trim();
      const label = link.dataset.originalLabel;
      if (/cart/i.test(label)) {
        link.textContent = `Cart (${count})`;
        link.setAttribute("aria-label", `Cart, ${count} ${count === 1 ? "item" : "items"}`);
      }
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === storageKey) updateCartLinks();
    if (event.key === "harbor-hearth-theme") {
      if (event.newValue) body.dataset.theme = event.newValue;
      else if (window.matchMedia?.("(prefers-color-scheme: dark)")?.matches) body.dataset.theme = "night";
      else delete body.dataset.theme;
      const currentTheme = body.dataset.theme === "night" ? "night" : "day";
      document.querySelector(".theme-toggle")?.setAttribute("aria-label", `Switch to ${currentTheme === "night" ? "day" : "night"} theme`);
    }
  });
  window.addEventListener("pageshow", updateCartLinks);

  function showToast(message) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");
    toast.textContent = message;
    document.body.append(toast);
    window.setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 2800);
  }

  document.querySelectorAll('a[href="checkout.html"]').forEach((link) => {
    if (link.closest("nav") || link.closest("footer")) return;
    link.addEventListener("click", (event) => {
      const label = link.textContent.toLowerCase();
      if (label.includes("checkout") || label.includes("cart")) return;
      event.preventDefault();
      writeStorage(storageKey, String(getCartCount() + 1));
      updateCartLinks();
      showToast("Added to your basket. You can review it at checkout.");
    });
  });
  updateCartLinks();

  if (location.pathname.endsWith("products.html")) {
    const title = main?.querySelector("h1");
    if (title) {
      const toolbar = document.createElement("div");
      toolbar.className = "filter-bar";
      toolbar.setAttribute("role", "group");
      toolbar.setAttribute("aria-label", "Filter products");
      toolbar.innerHTML = '<label class="visually-hidden" for="product-search">Search products</label><input id="product-search" type="search" placeholder="Search the collection..." aria-label="Search products"><button class="filter-chip clear-search" type="button">Clear</button><button class="filter-chip is-active" type="button" data-filter="all">All</button><button class="filter-chip" type="button" data-filter="available">Available</button>';
      title.after(toolbar);
      const items = [...main.querySelectorAll("li[id]")];
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "filter-empty is-hidden";
      emptyMessage.textContent = "No pieces match that search yet. Try another word or clear the filters.";
      toolbar.after(emptyMessage);
      const resultSummary = document.createElement("p");
      resultSummary.className = "filter-summary";
      resultSummary.setAttribute("aria-live", "polite");
      emptyMessage.after(resultSummary);
      const search = toolbar.querySelector("#product-search");
      search.setAttribute("aria-controls", "main-content");
      const clearButton = toolbar.querySelector(".clear-search");
      const chips = toolbar.querySelectorAll("[data-filter]");
      chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.classList.contains("is-active"))));
      const filterItems = () => {
        const query = search.value.trim().toLowerCase();
        const filter = toolbar.querySelector(".is-active")?.dataset.filter || "all";
        let visibleCount = 0;
        items.forEach((item) => {
          const matchesText = item.textContent.toLowerCase().includes(query);
          const matchesFilter = filter === "all" || item.textContent.toLowerCase().includes(filter);
          const visible = matchesText && matchesFilter;
          item.classList.toggle("is-hidden", !visible);
          if (visible) visibleCount += 1;
        });
        emptyMessage.classList.toggle("is-hidden", visibleCount > 0);
        resultSummary.textContent = `${visibleCount} ${visibleCount === 1 ? "piece" : "pieces"} showing`;
        clearButton.disabled = !query && filter === "all";
      };
      search.addEventListener("input", filterItems);
      clearButton.addEventListener("click", () => {
        search.value = "";
        chips.forEach((button) => button.classList.remove("is-active"));
        toolbar.querySelector('[data-filter="all"]').classList.add("is-active");
        filterItems();
        search.focus();
      });
      chips.forEach((chip) => chip.addEventListener("click", () => {
        chips.forEach((button) => button.classList.remove("is-active"));
        chip.classList.add("is-active");
        chips.forEach((button) => button.setAttribute("aria-pressed", String(button.classList.contains("is-active"))));
        filterItems();
      }));
      filterItems();
    }
  }

  if (location.pathname.endsWith("faq.html")) {
    const title = main?.querySelector("h1");
    if (title) {
      const search = document.createElement("input");
      search.type = "search";
      search.id = "faq-search";
      search.placeholder = "Search questions...";
      search.setAttribute("aria-label", "Search frequently asked questions");
      search.setAttribute("aria-controls", "main-content");
      title.after(search);
      search.style.margin = "1rem 0";
      const clearFaq = document.createElement("button");
      clearFaq.type = "button";
      clearFaq.className = "filter-chip faq-clear";
      clearFaq.textContent = "Clear search";
      clearFaq.disabled = true;
      search.after(clearFaq);
      const faqEmpty = document.createElement("p");
      faqEmpty.className = "filter-empty is-hidden";
      faqEmpty.textContent = "No questions match that search. Try a different phrase.";
      search.after(faqEmpty);
      const faqSummary = document.createElement("p");
      faqSummary.className = "filter-summary";
      faqSummary.id = "faq-search-summary";
      faqSummary.setAttribute("aria-live", "polite");
      search.setAttribute("aria-describedby", faqSummary.id);
      faqEmpty.after(faqSummary);
      search.addEventListener("input", () => {
        const query = search.value.toLowerCase();
        let visibleCount = 0;
        main.querySelectorAll("details").forEach((item) => {
          const visible = item.textContent.toLowerCase().includes(query);
          item.classList.toggle("is-hidden", !visible);
          if (visible) visibleCount += 1;
        });
        faqEmpty.classList.toggle("is-hidden", visibleCount > 0);
        clearFaq.disabled = !search.value;
        faqSummary.textContent = `${visibleCount} ${visibleCount === 1 ? "question" : "questions"} showing`;
      });
      clearFaq.addEventListener("click", () => {
        search.value = "";
        search.dispatchEvent(new Event("input"));
        search.focus();
      });
      search.dispatchEvent(new Event("input"));
    }
  }

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("input", () => {
      form.querySelector(".form-feedback")?.remove();
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = document.createElement("p");
      feedback.className = "form-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("tabindex", "-1");
      feedback.textContent = "Thanks — your request is ready for our team. This static demo does not send data, but the form was filled correctly.";
      const oldFeedback = form.querySelector(".form-feedback");
      if (oldFeedback) oldFeedback.remove();
      form.append(feedback);
      feedback.focus();
    });
  });
})();
