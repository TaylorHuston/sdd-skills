const copyButton = document.querySelector("#copy-command");
const commandText = document.querySelector(".commandBlock pre");
const navigationLinks = document.querySelectorAll(".siteNav a[href^='#'], .mobileNav a[href^='#']");
const trackedSections = [...document.querySelectorAll("main > section[id]")];

copyButton?.addEventListener("click", async () => {
  const label = copyButton.querySelector("span");
  if (!label || !commandText) {
    return;
  }

  try {
    await navigator.clipboard.writeText(commandText.textContent.trim());
    label.textContent = "Copied";
  } catch {
    const selection = window.getSelection?.();
    const canSelectCommandText = Boolean(
      commandText
      && selection
      && typeof document.createRange === "function"
      && typeof selection.removeAllRanges === "function"
      && typeof selection.addRange === "function",
    );

    if (canSelectCommandText) {
      const range = document.createRange();
      range.selectNodeContents(commandText);
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Selected";
    } else {
      label.textContent = "Copy failed";
    }
  }

  window.setTimeout(() => {
    label.textContent = "Copy";
  }, 1800);
});

const navigationTarget = {
  top: "top",
  problem: "problem",
  model: "model",
  process: "process",
  traceability: "traceability",
  example: "example",
  implementation: "implementation",
  toolchain: "implementation",
  resources: "resources",
};

let navigationFrame;

const updateCurrentNavigation = () => {
  const marker = window.scrollY + document.querySelector(".siteHeader").offsetHeight + 120;
  const currentSection = trackedSections.reduce((current, section) => (
    section.offsetTop <= marker ? section : current
  ), null);
  // The last section can be too short to reach the marker.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const target = atEnd ? "resources" : navigationTarget[currentSection?.id];

  navigationLinks.forEach((link) => {
    if (link.hash === `#${target}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const requestNavigationUpdate = () => {
  if (navigationFrame) {
    return;
  }

  navigationFrame = window.requestAnimationFrame(() => {
    navigationFrame = null;
    updateCurrentNavigation();
  });
};

window.addEventListener("scroll", requestNavigationUpdate, { passive: true });
window.addEventListener("resize", requestNavigationUpdate);
window.addEventListener("hashchange", requestNavigationUpdate);
updateCurrentNavigation();
