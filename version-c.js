(()=>{"use strict";
const chapters=["Accueil","Le château","Le parc","Séjourner","Événements"],roots=[".editorial-home",".chateau-editorial",".parc-editorial",".se-editorial",".ev-editorial"];
const previous=go;
function visitDialog(plan,button){const pins=[...plan.querySelectorAll(".plan-markers [data-room]")];let index=pins.findIndex(b=>b.dataset.room===button.dataset.room);if(index<0)return;let dialog=document.getElementById("vc-room-dialog");if(!dialog){dialog=document.createElement("dialog");dialog.id="vc-room-dialog";document.body.append(dialog)}const origin=button;let x=0,y=0;
function draw(){const pin=pins[index];pin.onclick();const detail=plan.querySelector(".plan-detail");dialog.replaceChildren();const head=document.createElement("div");head.className="vc-room-head";const label=document.createElement("span");label.textContent="Visite des pièces · "+(index+1)+" / "+pins.length;const close=document.createElement("button");close.textContent="×";close.setAttribute("aria-label","Fermer");close.onclick=()=>dialog.close();head.append(label,close);dialog.append(head);const copy=document.createElement("div");copy.className="vc-room-copy";for(const node of detail.children){const clone=node.cloneNode(true);if(node.tagName==="BUTTON")clone.onclick=()=>{dialog.close();node.click()};if(node.tagName!=="BUTTON")copy.append(clone)}const name=detail.querySelector("h3")?.textContent?.replace(/^Chambre /,"").replace("du Comte","Comte");const record=roomRecords[name];if(record){const add=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;copy.append(el)};add("p",record[1]+" · "+record[2]+" · ≈ "+record[0]+" m²");if(record[5])add("p",record[5]);add("h3","Salle de bain");add("p",record[3]);add("p","La suite entière est réservée à votre groupe.");dialog.dataset.vcRoom=name;v3MountStrip(copy,v3RoomStrips[name],"La chambre en images",()=>dialog.open&&dialog.dataset.vcRoom===name);if(name==="Comte")v3MountStrip(copy,"sdb-comte","Salle de bains privative en images",()=>dialog.open&&dialog.dataset.vcRoom===name)}const roomLabel=pin.getAttribute("aria-label")||"";if(/^Salle de bain/i.test(roomLabel)){const floorImage=plan.querySelector(".plan-canvas img")?.getAttribute("src")||"";const target=/Comte/i.test(roomLabel)?"sdb-comte":/plan-r2\.png/i.test(floorImage)?"sdb-r-2":"sdb-r1";dialog.dataset.vcRoom=target;v3MountStrip(copy,target,"La salle de bains en images",()=>dialog.open&&dialog.dataset.vcRoom===target&&copy.isConnected)}const mini=document.createElement("figure");mini.className="vc-mini-plan";const stage=document.createElement("div");const image=document.createElement("img");image.src=plan.querySelector(".plan-canvas img").src;image.alt="Plan de localisation de la pièce";const marker=document.createElement("span");marker.className="vc-mini-pin";marker.style.left=pin.style.left;marker.style.top=pin.style.top;marker.textContent=pin.textContent;stage.append(image,marker);const caption=document.createElement("figcaption");caption.textContent=pin.getAttribute("aria-label");mini.append(stage,caption);copy.prepend(mini);dialog.append(copy);const nav=document.createElement("div");nav.className="vc-room-nav";for(const [label,step] of [["← Précédente",-1],["Suivante →",1]]){const b=document.createElement("button");b.textContent=label;b.disabled=index+step<0||index+step>=pins.length;b.onclick=()=>{index+=step;draw()};nav.append(b)}const back=document.createElement("button");back.type="button";back.textContent="Retour au plan";back.onclick=()=>dialog.close();nav.insertBefore(back,nav.lastChild);dialog.append(nav);dialog.scrollTop=0;}
dialog.onclose=()=>origin.focus({preventScroll:true});dialog.onkeydown=e=>{const step=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(step&&pins[index+step]){e.preventDefault();index+=step;draw()}};dialog.ontouchstart=e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY};dialog.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;const step=dx<0?1:-1;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5&&pins[index+step]){index+=step;draw()}};draw();if(!dialog.open)dialog.showModal();}
function enhancePlans(root){for(const plan of root.querySelectorAll(".plan-visit")){plan.classList.add("vc-plan");plan.querySelectorAll(".plan-tabs img").forEach(img=>img.remove());plan.addEventListener("click",e=>{const b=e.target.closest("[data-room]");if(!b||!plan.contains(b))return;e.preventDefault();e.stopImmediatePropagation();visitDialog(plan,b)},true)}}
function vcElement(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el;}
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
    const anchor = vcElement("a", "sav-discovery-link", label);
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    return anchor;
  }
  async function vcEnrich(article, card, links, picture) {
    if (typeof card.uuid !== "string" || !/^[a-f0-9-]{36}$/i.test(card.uuid)) return;
    try {
      const detail = await fetch("https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/savignac/details/"+card.uuid+".json").then(r=>{if(!r.ok)throw Error();return r.json()});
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
        const img = vcElement("img", "sav-discovery-image");
        img.alt = card.title;
        img.loading = "lazy";
        img.decoding = "async";
        const credit = vcElement("figcaption", "sav-discovery-credit",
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

function surroundings(){const w=document.querySelector("#main .wrap");if(!w)return;const old=w.querySelector(".tour-simple");if(!old)return;const root=document.createElement("section");root.className="vc-surroundings";root.innerHTML='<h2>Le Gers, au gré de vos envies</h2><p>Quelques idées de découvertes, des villages du Savès aux grandes escapades vers Auch et Toulouse.</p><div class="vc-tour-groups" aria-live="polite">Chargement des découvertes…</div>';old.before(root);old.hidden=true;const map=document.createElement("details");map.className="vc-tour-map";const summary=document.createElement("summary");summary.textContent="Explorer la carte et les autres idées";map.append(summary,old);root.append(map);map.hidden=true;fetch("data/selection-alentours.json").then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{const holder=root.querySelector(".vc-tour-groups");holder.replaceChildren();const groups=[["Patrimoine",c=>["Patrimoine","Villages","Grandes excursions"].includes(c.theme)],["Terroir et marchés",c=>c.theme==="Marchés"],["Sorties et nature",c=>["Culture et loisirs","Sports et nature"].includes(c.theme)]];const tabs=document.createElement("div");tabs.className="vc-tour-tabs";holder.append(tabs);for(const [title,filter] of groups){const section=document.createElement("section");const h=document.createElement("h3");h.textContent=title;section.append(h);const grid=document.createElement("div");grid.className="vc-tour-grid";for(const c of data.cards.filter(filter)){const a=document.createElement("article");const h=document.createElement("h4");h.textContent=c.title;const p=document.createElement("p");p.textContent=c.description;const meta=document.createElement("small");meta.textContent=c.commune+" · "+Math.round(c.distanceKm)+" km à vol d’oiseau";const link=document.createElement("a");link.href=c.editorialSource;link.target="_blank";link.rel="noopener noreferrer";link.textContent="En savoir plus";const route=document.createElement("a");route.href="https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent("51 rue de l’Église, 32130 Savignac-Mona, France")+"&destination="+encodeURIComponent(c.latitude+","+c.longitude)+"&travelmode=driving";route.target="_blank";route.rel="noopener noreferrer";route.textContent="Itinéraire";const picture=document.createElement('figure');picture.hidden=true;const links=document.createElement('div');links.append(link,route);a.append(picture,meta,h,p,links);grid.append(a);vcEnrich(a,c,links,picture)}section.append(grid);holder.append(section);section.hidden=true;const button=document.createElement("button");button.type="button";button.textContent=title+" · "+grid.children.length;button.setAttribute("aria-expanded","false");button.onclick=()=>{const open=section.hidden;for(const s of holder.querySelectorAll(":scope > section"))s.hidden=true;for(const t of tabs.children)t.setAttribute("aria-expanded","false");section.hidden=!open;button.setAttribute("aria-expanded",String(open))};tabs.append(button)}}).catch(()=>{root.querySelector(".vc-tour-groups").textContent="Sélection momentanément indisponible. Veuillez réessayer ultérieurement."})}
function adapt(name){const i=chapters.indexOf(name);if(i<0)return;const root=document.querySelector("#main "+roots[i]);if(!root||root.dataset.vcAdapted)return;
root.dataset.vcAdapted="true";
if(i===0){document.querySelector("#main .hero-actions254")?.classList.add("vc-hide-hero-actions");const lead=root.querySelector(".eh-lead");if(lead){const h=document.createElement("h2");h.className="eh-lead vc-home-title";h.append("Laissez-vous raconter",document.createElement("br"),"Savignac-Mona");lead.replaceWith(h)}root.querySelector(".eh-story small")?.remove();root.querySelector(".eh-story .eh-link")?.remove();root.querySelector(".eh-invitations")?.remove();root.querySelector(".eh-pause")?.remove();const story=root.querySelector(".eh-story>div");if(story){const ps=story.querySelectorAll("p");if(ps.length){ps[0].textContent="Au cœur du Gers, Savignac-Mona cultive depuis des siècles une rencontre singulière entre le patrimoine, la création artistique et le plaisir de recevoir.";[...ps].slice(1).forEach(p=>p.remove())}}}
if(i===2){const water=root.querySelector(".pe-water"),rest=root.querySelector(".pe-reverse"),seasons=root.querySelector(".pe-seasons"),care=root.querySelector(".pe-care");if(water&&rest){const photo=rest.querySelector(".pe-photo");if(photo)water.append(photo);rest.remove()}if(seasons&&care){seasons.querySelector("h2").textContent="Un jardin vivant, au fil des saisons";const photo=care.querySelector(".pe-photo"),p=care.querySelector("p");if(photo)seasons.append(photo);if(p)seasons.append(p);care.remove()}}
if(i===4){for(const story of root.querySelectorAll(".event-story266")){const paragraphs=[...story.querySelectorAll("p")];if(paragraphs.length){const details=document.createElement("details");details.className="vc-event-more";const summary=document.createElement("summary");summary.textContent="En savoir plus";details.append(summary);paragraphs[0].before(details);details.append(...paragraphs)}}}
if(i===3){for(const b of root.querySelectorAll(".se-pause button")){if(b.textContent.includes("parc"))b.remove()}}if(i===1||i===3||i===4)enhancePlans(root);

const endings=[
[".eh-final","Une demeure qui a tant à raconter.","Découvrez son histoire, son architecture et ses sensibilités.",[["Découvrir le château →","Le château"]]],
[".ce-final","Au-delà des murs, la nature.","Prolongez votre découverte au cœur des jardins.",[["Découvrir le parc →","Le parc"]]],
[".pe-final","Et si vous preniez le temps de rester ?","Prolongez votre parenthèse en découvrant les suites.",[["Découvrir les suites →","Séjourner"]]],
[".se-final","Et si votre séjour devenait un moment à célébrer ?","Une occasion particulière, des retrouvailles ou simplement le plaisir d’être ensemble.",[["Découvrir les événements →","Événements"],["Préparer mon séjour","Réserver"]]],
[".ev-final","À vous d’écrire la suite de l’histoire.","Imaginons ensemble votre prochain événement au château.",[["Parlons de votre projet","Informations","event"],["Organiser une visite","Informations","visit"]]]
];
const [selector,title,description,actions]=endings[i];const ending=root.querySelector(selector);if(ending){const h=document.createElement("h2");h.textContent=title;const p=document.createElement("p");p.textContent=description;const buttons=document.createElement("div");buttons.className="vc-ending-actions";for(const [label,page,intent] of actions){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>intent?go(page,intent):go(page);buttons.append(b);}ending.replaceChildren(h,p,buttons);}
if(i===1){const lead=root.querySelector(".ce-lead");if(lead)lead.innerHTML="Cinq siècles d’histoire,<br>une demeure vivante.";const epochs=root.querySelector(".ce-epochs"),chron=root.querySelector(".ce-chronology");if(epochs&&chron){const entries=[...chron.querySelectorAll(".heritage-timeline>details")];const groups=[[0,1],[2,3,4,5],[6,7],[8,9]];const labels=["XVIe siècle · La naissance","XVIIe–XVIIIe siècles · Les transformations","XIXe–XXe siècles · Restaurer et transmettre","1976 à aujourd’hui · Reconnaissance et transmission"];epochs.replaceChildren();epochs.classList.add("vc-timeline");groups.forEach((g,j)=>{const item=document.createElement("details");const title=document.createElement("summary");title.textContent=labels[j];item.append(title);g.forEach(k=>{if(entries[k])item.append(entries[k])});epochs.append(item)});const sources=chron.querySelector(":scope > details");if(sources)epochs.after(sources);chron.remove()}const art=root.querySelector(".ce-art");if(art){art.querySelector("h2").textContent="Deux époques, un même regard.";art.querySelector(".ce-quote")?.remove();const p=document.createElement("p");p.textContent="Les noms des chambres prolongent ce dialogue avec l’art : Klein, Saadio, Cristalli, Picabia et Sol LeWitt. Découvrez les espaces qui portent ces noms.";art.append(p);const bar=document.createElement("div");bar.className="vc-art-names";for(const name of Object.keys(roomRecords).filter(n=>n!=="Comte"&&n!=="Phocéa")){const b=document.createElement("button");b.textContent=name;b.type="button";b.setAttribute("aria-pressed","false");b.onclick=async()=>{await v3LoadPhotos();bar.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));const pair=art.querySelector(".ce-pair");const ids=v3PhotoList([],v3RoomStrips[name]).filter(id=>P[id]).slice(0,2);pair.replaceChildren();for(let j=0;j<2;j++){if(ids[j]){const img=document.createElement("img");studioPhoto(img,P[ids[j]],"event");img.alt="Chambre "+name;pair.append(img)}else{const placeholder=document.createElement("div");placeholder.className="vc-art-placeholder";placeholder.textContent="Photographie à compléter";pair.append(placeholder)}}p.textContent="Chambre "+name+" — "+(ids.length?"Photographies identifiées de la chambre.":"Photographies en cours d’identification.")};bar.append(b)}art.append(bar);v3LoadPhotos().catch(()=>{})}root.querySelector(".ce-visit > small")?.remove();root.querySelector(".ce-visit > h2")?.remove();root.querySelector(".ce-visit > p")?.remove();const title=root.querySelector(".ce-visit .plan-visit > h2");if(title)title.textContent="Derrière chaque porte : explorer le château";}

for(const section of root.querySelectorAll(".eh-story>div,.ce-architecture>div:last-child")){const ps=[...section.querySelectorAll(":scope > p")];if(ps.length<2)continue;const details=document.createElement("details");details.className="vc-more";details.open=matchMedia("(min-width:701px)").matches;const summary=document.createElement("summary");summary.textContent="Lire la suite";details.append(summary);ps[1].before(details);details.append(...ps.slice(1));}
}
document.addEventListener("click",e=>{const b=e.target.closest(".cover-next258");if(!b)return;const target=document.querySelector("#main .wrap");if(!target)return;e.preventDefault();e.stopImmediatePropagation();const nav=[...document.querySelectorAll("nav")].filter(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return (s.position==="sticky"||s.position==="fixed")&&r.width>0&&r.top<innerHeight/2});const offset=Math.max(0,...nav.map(n=>{const s=getComputedStyle(n);return (parseFloat(s.top)||0)+n.getBoundingClientRect().height}));window.scrollTo({top:Math.max(0,target.getBoundingClientRect().top+scrollY-offset-16),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},true);go=function(name,...args){const result=previous(name,...args);adapt(name);if(name==='Alentours')surroundings();return result;};adapt("Accueil");matchMedia("(min-width:701px)").addEventListener("change",e=>document.querySelectorAll(".vc-more").forEach(d=>d.open=e.matches));
})();