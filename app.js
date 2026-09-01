const MODULES = {
  nomina: {
    title: "Nómina",
    url: "https://ttttooonni.github.io/nomina/"
  },
  convenio: {
    title: "Convenio",
    url: "https://ttttooonni.github.io/convenio/"
  },
  palmeras: {
    title: "Frases Palmeras",
    url: "https://ttttooonni.github.io/palmeras/"
  },
  noticias: {
    title: "Noticias",
    url: "https://ttttooonni.github.io/noticias-laborales/"
  }
};

const home = document.getElementById("home");
const wrap = document.getElementById("frameWrap");
const frame = document.getElementById("moduleFrame");
const titleEl = document.getElementById("screenTitle");
const openTab = document.getElementById("openTab");
const installBtn = document.getElementById("installBtn");
const netStatus = document.getElementById("netStatus");
let deferredPrompt = null;

function setTab(id) {
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.classList.toggle("is-on", btn.dataset.go === id || (id === "home" && btn.dataset.go === "home"));
  });
}

function showHome() {
  home.hidden = false;
  home.classList.add("is-on");
  wrap.hidden = true;
  wrap.classList.remove("is-on");
  titleEl.textContent = "Inicio";
  setTab("home");
  location.hash = "#/inicio";
}

function showModule(id) {
  const mod = MODULES[id];
  if (!mod) return showHome();
  home.hidden = true;
  home.classList.remove("is-on");
  wrap.hidden = false;
  wrap.classList.add("is-on");
  titleEl.textContent = mod.title;
  openTab.href = mod.url;
  if (frame.dataset.loaded !== id) {
    frame.src = mod.url;
    frame.dataset.loaded = id;
  }
  setTab(id);
  location.hash = "#/" + id;
}

function route() {
  const id = (location.hash.replace("#/", "") || "inicio").toLowerCase();
  if (id === "inicio" || id === "home" || !id) showHome();
  else showModule(id);
}

document.querySelectorAll("[data-go]").forEach((el) => {
  el.addEventListener("click", () => {
    const id = el.dataset.go;
    if (id === "home") showHome();
    else showModule(id);
  });
});

document.getElementById("backHome").addEventListener("click", showHome);
window.addEventListener("hashchange", route);

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

function syncNet() {
  netStatus.hidden = navigator.onLine;
}
window.addEventListener("online", syncNet);
window.addEventListener("offline", syncNet);
syncNet();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}

route();
