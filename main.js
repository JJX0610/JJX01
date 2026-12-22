"use strict";

document.documentElement.classList.add("js-enabled");

document.querySelectorAll("[data-current-year]").forEach((yearElement) => {
  yearElement.textContent = String(new Date().getFullYear());
});

const menuButton = document.querySelector(".nav-toggle");
const primaryNavigation = document.querySelector("#primary-nav");

if (menuButton instanceof HTMLButtonElement && primaryNavigation instanceof HTMLElement) {
  menuButton.hidden = false;

  const closeMenu = (returnFocus = false) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "展开导航菜单");
    primaryNavigation.classList.remove("is-open");

    if (returnFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "展开导航菜单" : "收起导航菜单");
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !menuButton.contains(event.target) &&
      !primaryNavigation.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });
}

const backToTopButton = document.querySelector(".back-to-top");

if (backToTopButton instanceof HTMLButtonElement) {
  backToTopButton.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
}

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const messageForm = document.querySelector("#message-form");

if (messageForm instanceof HTMLFormElement) {
  const formStatus = messageForm.querySelector("[data-form-status]");

  messageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!messageForm.reportValidity()) {
      if (formStatus) {
        formStatus.textContent = "请检查并完成表单中的必填项目。";
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = "填写完成。本静态页面不会发送或保存留言，请复制保留你想保存的内容。";
    }
  });

  messageForm.addEventListener("reset", () => {
    if (formStatus) {
      formStatus.textContent = "";
    }
  });
}
