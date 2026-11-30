/* Abstract disclosures and optional video playback. */
"use strict";

document.documentElement.classList.add("js");

document.querySelectorAll("[data-disclosure]").forEach((button) => {
  const panel = document.getElementById(button.dataset.disclosure);
  if (!panel) return;
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const videos = document.querySelectorAll(".publication video");

function updateVideoPlayback() {
  videos.forEach((video) => {
    if (reducedMotion.matches || document.hidden) {
      video.pause();
    } else {
      const playback = video.play();
      if (playback) playback.catch(() => { /* Keep the poster when autoplay is unavailable. */ });
    }
  });
}

updateVideoPlayback();
reducedMotion.addEventListener("change", updateVideoPlayback);
document.addEventListener("visibilitychange", updateVideoPlayback);

const siteName = document.querySelector(".site-name");
siteName.addEventListener("click", () => {
  if (reducedMotion.matches) return;
  siteName.classList.remove("is-twinkling");
  // Flush styles so a second click restarts the animation.
  void siteName.offsetWidth;
  siteName.classList.add("is-twinkling");
});

siteName.addEventListener("animationend", (event) => {
  if (event.animationName === "site-name-twinkle") {
    siteName.classList.remove("is-twinkling");
  }
});

const newsPaperLinks = document.querySelectorAll('.news-list a[href^="#"]');

newsPaperLinks.forEach((link) => {
  const paper = document.getElementById(link.hash.slice(1));
  if (!paper) return;

  link.addEventListener("click", () => {
    document.querySelector(".publication.is-highlighted")?.classList.remove("is-highlighted");
    void paper.offsetWidth;
    paper.classList.add("is-highlighted");
  });
  paper.addEventListener("animationend", (event) => {
    if (event.animationName === "publication-marker") {
      paper.classList.remove("is-highlighted");
    }
  });
});
