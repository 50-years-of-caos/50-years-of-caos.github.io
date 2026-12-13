import "./style.css";
import { startRadio } from "./radio.js";

const RELEASE_API = "https://api.github.com/repos/romajs/game-downloads/releases/tags/mojo-latest";
const EXPECTED_ASSETS = {
  macos: "Oli-macOS.zip",
  windows: "Oli-Windows-x86_64.zip",
  linux: "Oli-Linux-x86_64.tar.gz",
  batocera: "Oli-Batocera-x86_64.zip",
  pi5: "Oli-Batocera-Pi5.zip",
  retrobat: "Oli-RetroBat-x86_64.zip",
};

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
      revealDownloads();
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

function revealDownloads() {
  document.querySelector("[data-release-label]").textContent = "Checking available downloads…";
  document.querySelectorAll("[data-pending]").forEach(status => {
    status.textContent = "Unavailable";
  });
  void loadRelease();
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

async function loadRelease() {
  try {
    const response = await fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error("Download list unavailable.");

    const release = await response.json();
    let available = false;
    for (const [platform, filename] of Object.entries(EXPECTED_ASSETS)) {
      const asset = release.assets.find((item) => item.name === filename && item.state === "uploaded");
      if (!asset) continue;

      const row = document.querySelector(`[data-platform="${platform}"]`);
      const link = row.querySelector("[data-download]");
      link.href = asset.browser_download_url;
      link.querySelector("[data-size]").textContent = `${(asset.size / 1024 / 1024).toFixed(1)} MB`;
      row.querySelector("[data-pending]").hidden = true;
      link.hidden = false;
      available = true;
    }

    if (!available) {
      document.querySelector("[data-release-label]").textContent = "Downloads are unavailable.";
      return;
    }

    const releaseLabel = (release.name || release.tag_name || "")
      .replace(/\bOli\b/gi, "")
      .replace(/^[\s:–—-]+|[\s:–—-]+$/g, "");
    document.querySelector("[data-release-label]").textContent = releaseLabel || "Latest release";
    const notes = document.querySelector("[data-release-notes]");
    notes.href = release.html_url;
    notes.hidden = false;
  } catch (error) {
    document.querySelector("[data-release-label]").textContent = "Downloads are unavailable. Reload to retry.";
    console.info("Could not load the public release.", error);
  }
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
