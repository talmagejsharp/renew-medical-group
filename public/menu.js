(() => {
  const header = document.querySelector("[data-renew-header]");
  if (!header) return;
  const menu = header.querySelector(".renew-primary-nav");
  const toggle = header.querySelector(".renew-menu-toggle");
  const groups = [...header.querySelectorAll(".renew-has-menu")];
  const closeGroup = (group) => {
    group.classList.remove("is-open");
    group.querySelector(".renew-nav-trigger")?.setAttribute("aria-expanded", "false");
  };
  const closeAllGroups = (except) =>
    groups.forEach((group) => {
      if (group !== except) closeGroup(group);
    });
  const closeMenu = () => {
    menu?.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    closeAllGroups();
  };

  toggle?.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu?.classList.toggle("is-open", !expanded);
    if (expanded) closeAllGroups();
  });

  groups.forEach((group) => {
    const trigger = group.querySelector(".renew-nav-trigger");
    trigger?.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      closeAllGroups(group);
      group.classList.toggle("is-open", !expanded);
      trigger.setAttribute("aria-expanded", String(!expanded));
    });
    group.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeGroup(group);
        trigger?.focus();
      }
      if (event.key === "ArrowDown" && event.target === trigger) {
        event.preventDefault();
        group.classList.add("is-open");
        trigger?.setAttribute("aria-expanded", "true");
        group.querySelector(".renew-submenu a")?.focus();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const activeGroup = event.target.closest?.(".renew-has-menu");
      closeMenu();
      if (activeGroup) activeGroup.querySelector(".renew-nav-trigger")?.focus();
      else if (window.innerWidth <= 767) toggle?.focus();
    }
  });
  menu?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 767) {
      menu?.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    } else closeAllGroups();
  });
})();
