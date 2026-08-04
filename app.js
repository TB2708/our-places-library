import { createNavigation } from "./navigation.js";
import { createDedication } from "./dedication.js";
import { openFoundationDatabase } from "./database.js";

const navigation = createNavigation();
const dedication = createDedication();

function hideSplash() {
  const splash = document.getElementById("splash");
  if (!splash) return;
  splash.classList.add("hide");
  splash.setAttribute("aria-hidden", "true");
}

function replaySplash() {
  const splash = document.getElementById("splash");
  if (!splash) return;
  splash.classList.remove("hide");
  splash.setAttribute("aria-hidden", "false");
  window.setTimeout(hideSplash, 1800);
}

function connectButtons() {
  document.getElementById("openDedicationTop")?.addEventListener("click", dedication.open);
  document.getElementById("openDedicationVolume")?.addEventListener("click", dedication.open);
  document.getElementById("openDedicationSettings")?.addEventListener("click", dedication.open);
  document.getElementById("replaySplash")?.addEventListener("click", replaySplash);

  const openVolume = () => navigation.showScreen("volumeScreen");
  document.getElementById("openVolumeButton")?.addEventListener("click", event => {
    event.stopPropagation();
    openVolume();
  });

  const volumeCard = document.getElementById("volumeCard");
  volumeCard?.addEventListener("click", openVolume);
  volumeCard?.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openVolume();
    }
  });
}

async function updateFoundationStatus() {
  const status = document.getElementById("offlineStatus");

  try {
    await openFoundationDatabase();
    if (status) status.textContent = "Foundation database ready";
  } catch (error) {
    if (status) status.textContent = "Database unavailable";
    console.error(error);
  }

  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("./service-worker.js");
      if (status) status.textContent = "Offline foundation ready";
    } catch (error) {
      if (status) status.textContent = "Open online once to enable offline use";
      console.error(error);
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  connectButtons();
  window.setTimeout(hideSplash, 1800);
  updateFoundationStatus();

  const firstVisitKey = "ourPlaces401DedicationSeen";
  if (localStorage.getItem(firstVisitKey) !== "1") {
    window.setTimeout(() => {
      dedication.open();
      localStorage.setItem(firstVisitKey, "1");
    }, 2550);
  }
});
