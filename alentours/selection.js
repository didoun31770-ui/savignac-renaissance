/* Curated discoveries: no embedded images; media is checked against the live shared detail. */
(() => {
  "use strict";
  const detailRoot = "https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/savignac/details/";
  const selectionUrl = "data/selection-alentours.json";
  let catalogue;
  const element = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  async function json(url) {
    const response = await fetch(url, {cache: "no-cache"});
    if (!response.ok) throw Error("HTTP " + response.status);
    return response.json();
  }
  function secureUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function validMedia(media) {
    const url = secureUrl(media?.url);
    if (!url || url.hostname !== "cdt31.media.tourinsoft.eu" || url.port ||
        !Array.isArray(media?.credits) || !media.credits.some(v => typeof v === "string" && v.trim()) ||
        /\.(gpx|kml|kmz|pdf|mp4|webm|mov|mp3|wav|ogg)$/i.test(url.pathname)) return false;
    const today = new Date().toISOString().slice(0, 10);
    if (!Array.isArray(media.rightsPeriods)) return false;
    return media.rightsPeriods.every(period => {
      if (!period || typeof period !== "object") return false;
      const start = period.start ? String(period.start).slice(0, 10) : "";
      const end = period.end ? String(period.end).slice(0, 10) : "";
      return (!start || /^\d{4}-\d{2}-\d{2}$/.test(start) && start <= today) &&
             (!end || /^\d{4}-\d{2}-\d{2}$/.test(end) && end >= today);
    });
  }
  function link(label, url) {
    const anchor = element("a", "sav-discovery-link", label);
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    return anchor;
  }
  async function enrich(article, card, links, picture) {
    if (typeof card.uuid !== "string" || !/^[a-f0-9-]{36}$/i.test(card.uuid)) return;
    try {
      const detail = await json(detailRoot + card.uuid + ".json");
      if (!article.isConnected || detail.fiche?.uuid !== card.uuid) return;
      const info = detail.normalized || {};
      const website = (Array.isArray(info.websites) ? info.websites : []).map(secureUrl).find(Boolean);
      if (website) links.append(link("Site du lieu", website.href));
      const photos = (Array.isArray(info.mediaCandidates) ? info.mediaCandidates : []).filter(validMedia);
      photos.sort((a, b) => Number(b.url === card.preferredImage) - Number(a.url === card.preferredImage));
      let index = 0;
      function next() {
        if (!article.isConnected) return;
        const photo = photos[index++];
        if (!photo) {
          picture.replaceChildren();
          picture.hidden = true;
          return;
        }
        const img = element("img", "sav-discovery-image");
        img.alt = card.title;
        img.loading = "lazy";
        img.decoding = "async";
        const credit = element("figcaption", "sav-discovery-credit",
          "Photo : " + photo.credits.filter(v => typeof v === "string" && v.trim()).join(" · ") + " · DATAtourisme");
        img.addEventListener("error", next, {once: true});
        img.addEventListener("load", () => { if (img.naturalWidth) credit.hidden = false; }, {once: true});
        credit.hidden = true;
        picture.replaceChildren(img, credit);
        picture.hidden = false;
        img.src = photo.url;
      }
      next();
    } catch { /* Editorial text and location remain available without live media. */ }
  }
  function cardNode(card) {
    const article = element("article", "sav-discovery-card");
    const picture = element("figure", "sav-discovery-picture");
    picture.hidden = true;
    const body = element("div", "sav-discovery-body");
    body.append(
      element("div", "sav-discovery-theme", card.theme),
      element("h3", "", card.title),
      element("p", "sav-discovery-place", card.commune + " · " + new Intl.NumberFormat("fr-FR", {maximumFractionDigits: 1}).format(card.distanceKm) + " km à vol d’oiseau"),
      element("p", "", card.description)
    );
    const links = element("div", "sav-discovery-links");
    const maps = new URL("https://www.google.com/maps/search/");
    maps.searchParams.set("api", "1");
    maps.searchParams.set("query", card.latitude + "," + card.longitude);
    links.append(link("Localiser", maps.href));
    const source = secureUrl(card.editorialSource);
    if (source) links.append(link("En savoir plus", source.href));
    body.append(links);
    article.append(picture, body);
    return {article, picture, links};
  }
  async function mount() {
    const root = document.querySelector("#main .tour-simple");
    if (!root || root.querySelector(".sav-discovery-selection")) return;
    const section = element("section", "sav-discovery-selection");
    section.hidden = true;
    root.querySelector("header").after(section);
    try {
      catalogue ||= json(selectionUrl).catch(error => { catalogue = null; throw error; });
      const data = await catalogue;
      if (!section.isConnected || !Array.isArray(data.cards)) return;
      section.append(element("h3", "sav-discovery-heading", "Quelques idées d’escapades"));
      const grid = element("div", "sav-discovery-grid");
      section.append(grid);
      for (const card of data.cards) {
        if (typeof card.title !== "string" || !Number.isFinite(card.latitude) ||
            !Number.isFinite(card.longitude) || !Number.isFinite(card.distanceKm)) continue;
        const {article, picture, links} = cardNode(card);
        grid.append(article);
        enrich(article, card, links, picture);
      }
      section.hidden = !grid.children.length;
    } catch { section.remove(); }
  }
  const previous = window.go;
  if (typeof previous !== "function") return;
  window.go = function (name, ...args) {
    const result = previous.apply(this, [name, ...args]);
    if (name === "Alentours") mount();
    return result;
  };
  mount();
})();
