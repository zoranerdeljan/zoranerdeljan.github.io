const languageLink = document.querySelector("[data-language-switch]");

function syncLanguageLink() {
  const alternate = new URL(languageLink.href);
  alternate.search = window.location.search;
  alternate.hash = window.location.hash;
  languageLink.href = alternate.href;
}

if (languageLink) {
  syncLanguageLink();
  window.addEventListener("hashchange", syncLanguageLink);
}

const grid = document.querySelector(".archive .project-grid");

if (grid) {
  const filters = document.querySelector("[data-filters]");
  const categories = [...filters.querySelectorAll("[data-category]")];
  const locationSelect = document.querySelector("#lokacija-filter");
  const cards = [...grid.querySelectorAll(".project-card")];
  const more = document.querySelector("#svi-projekti");
  const empty = document.querySelector("#bez-rezultata");
  const status = document.querySelector("#rezultati");
  const heading = document.querySelector("#projekti-naslov");
  const resultMessages = document.documentElement.lang === "en"
    ? { selection: "Showing 6 of {count} projects.", total: "Projects found: {count}." }
    : { selection: "Prikazano 6 od {count} projekata.", total: "Broj projekata: {count}." };
  const pageUrl = new URL(window.location.href);
  const locationParam = pageUrl.searchParams.get("lokacija");
  const categoryParam = pageUrl.searchParams.get("vrsta");
  let category = categories.some(button => button.dataset.category === categoryParam) ? categoryParam : "sve";
  let expanded = false;

  if ([...locationSelect.options].some(option => option.value === locationParam)) {
    locationSelect.value = locationParam;
  }

  function renderProjects() {
    const location = locationSelect.value;
    const showSelection = category === "sve" && location === "sve" && !expanded;
    let matches = 0;

    for (const card of cards) {
      const matchesCategory = category === "sve" || card.dataset.group === category;
      const matchesLocation = location === "sve" || card.dataset.locations.split(" ").includes(location);
      if (matchesCategory && matchesLocation) matches += 1;
      card.hidden = !matchesCategory || !matchesLocation || (showSelection && matches > 6);
    }

    for (const button of categories) {
      button.setAttribute("aria-pressed", String(button.dataset.category === category));
    }

    more.hidden = !showSelection || matches <= 6;
    empty.hidden = matches > 0;
    const resultMessage = showSelection ? resultMessages.selection : resultMessages.total;
    status.textContent = resultMessage.replace("{count}", matches);
  }

  function selectProjects() {
    expanded = category !== "sve" || locationSelect.value !== "sve";
    const url = new URL(window.location.href);
    url.searchParams.delete("vrsta");
    url.searchParams.delete("lokacija");
    if (category !== "sve") url.searchParams.set("vrsta", category);
    if (locationSelect.value !== "sve") url.searchParams.set("lokacija", locationSelect.value);
    window.history.replaceState(null, "", url);
    if (languageLink) syncLanguageLink();
    renderProjects();
  }

  for (const button of categories) {
    button.addEventListener("click", () => {
      category = button.dataset.category;
      selectProjects();
    });
  }
  locationSelect.addEventListener("change", selectProjects);
  more.addEventListener("click", () => {
    expanded = true;
    renderProjects();
    cards[6]?.querySelector("a").focus();
  });

  for (const link of document.querySelectorAll("[data-place]")) {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      category = "sve";
      locationSelect.value = link.dataset.place;
      window.history.replaceState(null, "", "#projekti");
      selectProjects();
      heading.focus();
      heading.scrollIntoView({ block: "start" });
    });
  }

  renderProjects();
  filters.hidden = false;
}

const lightbox = document.querySelector(".lightbox");

if (lightbox && typeof lightbox.showModal === "function") {
  const photos = [...document.querySelectorAll(".gallery-grid a")];
  const cover = document.querySelector(".project-cover");
  const image = lightbox.querySelector(".lightbox-image");
  const count = lightbox.querySelector(".lightbox-count");
  const close = lightbox.querySelector("[data-close]");
  let current = 0;
  let returnFocus;
  let startX;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.alt = photo.querySelector("img").alt;
    image.src = photo.href;
    count.textContent = `${current + 1} / ${photos.length}`;
  }

  for (const link of [cover, ...photos]) {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnFocus = link;
      showPhoto(Number(link.dataset.index));
      lightbox.showModal();
      close.focus();
    });
  }

  lightbox.querySelector("[data-previous]").addEventListener("click", () => showPhoto(current - 1));
  lightbox.querySelector("[data-next]").addEventListener("click", () => showPhoto(current + 1));
  close.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      const box = lightbox.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) lightbox.close();
    }
  });
  lightbox.addEventListener("close", () => returnFocus?.focus());
  lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });

  image.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") startX = event.clientX;
  });
  image.addEventListener("pointerup", event => {
    if (startX === undefined) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 45) showPhoto(current + (distance > 0 ? -1 : 1));
    startX = undefined;
  });
  image.addEventListener("pointercancel", () => { startX = undefined; });
}
