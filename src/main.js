import "./style.css";
import { startRadio } from "./radio.js";

function startCountdown() {
  const clock = document.querySelector("[data-countdown]");
  const releaseAt = Date.parse(document.querySelector("#release-date").dateTime);
  const fields = [...clock.querySelectorAll("[data-unit]")];
  let timer;

  function update() {
    const remaining = Math.ceil((releaseAt - Date.now()) / 1000);
    clock.hidden = remaining <= 0;
    if (clock.hidden) {
      clearInterval(timer);
      return;
    }

    const values = [
      Math.floor(remaining / 86400),
      Math.floor(remaining / 3600) % 24,
      Math.floor(remaining / 60) % 60,
      remaining % 60,
    ];
    fields.forEach((field, index) => {
      const value = String(values[index]).padStart(2, "0");
      if (field.textContent !== value) field.textContent = value;
    });
  }

  update();
  if (!clock.hidden) timer = setInterval(update, 1000);
}

function startMissionGallery() {
  const gallery = document.querySelector("[data-mission-gallery]");
  if (!gallery) return;

  const tablist = gallery.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  function select(index) {
    tabs.forEach((tab, position) => {
      const active = position === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    });
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", () => select(index));
  });

  tablist.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;

    let next;
    switch (event.key) {
      case "ArrowLeft": next = (index - 1 + tabs.length) % tabs.length; break;
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }

    event.preventDefault();
    select(next);
    tabs[next].focus();
  });

  select(0);
  tablist.hidden = false;
}

function startScrollReveals() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-entering");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px 24px" });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
  }
}

function startParallax() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = [...document.querySelectorAll("[data-parallax]")];
  let frame;

  function render() {
    frame = undefined;
    const viewport = window.innerHeight;
    for (const scene of scenes) {
      const { top, height, bottom } = scene.parentElement.getBoundingClientRect();
      if (bottom <= 0 || top >= viewport) continue;
      const progress = (viewport - top - height / 2) / (viewport + height);
      scene.parentElement.style.setProperty("--shift", `${(progress - 0.5) * height * 0.10}px`);
    }
  }

  function schedule() {
    if (frame === undefined) frame = requestAnimationFrame(render);
  }

  function configureMotion() {
    if (motion.matches) {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = undefined;
      scenes.forEach((scene) => scene.parentElement.style.removeProperty("--shift"));
      return;
    }

    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    schedule();
  }

  motion.addEventListener("change", configureMotion);
  configureMotion();
}

function startVideoCredits() {
  const dialog = document.querySelector("#video-credits");
  const trigger = document.querySelector("[data-open-video-credits]");

  trigger.addEventListener("click", () => dialog.showModal());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

startVideoCredits();
startMissionGallery();
startCountdown();
startRadio();
startScrollReveals();
startParallax();
