import "./style.css";

const RELEASE_API = "https://api.github.com/repos/romajs/game-downloads/releases/tags/mojo-latest";
const EXPECTED_ASSETS = {
  macos: "Oli-macOS.zip",
  batocera: "Oli-Batocera-x86_64.zip",
  pi5: "Oli-Batocera-Pi5.zip",
};

const formatBytes = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

async function loadRelease() {
  try {
    const response = await fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) return;
    const release = await response.json();
    document.querySelector("[data-release-name]").textContent = release.name || release.tag_name;
    document.querySelector("[data-release-date]").textContent = new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(release.published_at));
    document.querySelector("[data-release-notes]").href = release.html_url;
    document.querySelector("[data-release-meta]").hidden = false;

    for (const [platform, filename] of Object.entries(EXPECTED_ASSETS)) {
      const asset = release.assets.find((item) => item.name === filename);
      if (!asset) continue;
      const link = document.querySelector(`[data-download="${platform}"]`);
      link.href = asset.browser_download_url;
      link.removeAttribute("aria-disabled");
      link.querySelector("span").textContent = "Download package";
      link.querySelector("small").textContent = formatBytes(asset.size);
      link.closest("[data-platform-card]").classList.add("is-available");
    }
  } catch (error) {
    console.info("The public Mojo release is not available yet.", error);
  }
}

const header = document.querySelector("[data-header]");
addEventListener("scroll", () => header.classList.toggle("is-scrolled", scrollY > 24), { passive: true });
document.querySelectorAll('.download-link[aria-disabled="true"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

const revealItems = document.querySelectorAll(".section-index, .intro-copy, .intro-art, .world-card, .gameplay-pill, .finale-copy, .download-card");
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  }), { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
  revealItems.forEach((item) => observer.observe(item));
}

loadRelease();
