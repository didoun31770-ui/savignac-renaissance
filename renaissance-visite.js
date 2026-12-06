(() => {
  const routes = {
    'aile-est': ['Séjourner', 'suite', 1],
    mariages: ['Événements', 'univers', 0],
    shootings: ['Événements', 'univers', 3]
  };
  const lastGo = go;
  const imagePath = 'images/reception-table-dressee.webp';
  const moments = [
    ['La cour', 'Imaginez l’arrivée des invités et les premières retrouvailles autour de l’escalier.', 'sm-int-23', 'La cour du château éclairée au crépuscule'],
    ['Le parc', 'Les allées et les haies donnent un cadre à un cocktail en extérieur, selon la configuration retenue.', '1000053240', 'Parc du château avec haies et massifs fleuris'],
    ['La salle de réception', 'Retrouvez-vous autour des tables à l’intérieur. La disposition se décide avec les propriétaires.', '1000076420', 'La salle de réception présentée avec des tables dressées']
  ];
  const decors = [
    ['Jardins', 'Repérez les perspectives entre les haies et les zones d’ombre. Le créneau idéal dépendra de l’orientation et du rendu recherché.', 'sm-int-21', 'L’allée du château entre les haies'],
    ['Piscine', 'Prévoyez le cadrage autour du bassin et de ses reflets. Les modalités d’accès et l’installation de l’équipe se précisent au repérage.', 'sm-int-22', 'Piscine au second plan dans le parc fleuri'],
    ['Façades', 'Observez la texture de la brique et les volumes de la cour. Convenez du point de déchargement et du cheminement du matériel lors du repérage.', '1000076366', 'Façade et cour du château illuminées', '1000076497']
  ];

  function node(tag, value, className) {
    const element = document.createElement(tag);
    if (value) element.textContent = value;
    if (className) element.className = className;
    return element;
  }

  function button(label, action, className = 'cta') {
    const element = node('button', label, className);
    element.type = 'button';
    element.onclick = action;
    return element;
  }

  function photo(src, alt) {
    const img = node('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  function section(title, text, className = '') {
    const element = node('section', '', 'visit-enrichment ' + className);
    element.append(node('h2', title));
    if (text) element.append(node('p', text));
    return element;
  }

  function cards(entries, action) {
    const grid = node('div', '', 'visit-cards');
    for (const [title, body, key, alt, detail] of entries) {
      const item = node('figure', '', 'visit-photo');
      const caption = node('figcaption');
      caption.append(node('strong', title), node('span', body));
      item.append(photo(P[key], alt), caption);
      if (detail) {
        const disclosure = node('details');
        disclosure.append(node('summary', 'Voir le détail de la façade'), photo(P[detail], 'Détail du baldaquin et de la brique de la façade'));
        item.append(disclosure);
      }
      if (action) item.append(button('Demander un repérage · ' + title, () => action(title)));
      grid.append(item);
    }
    return grid;
  }

  function offerUrl(slug) {
    const url = new URL(location.href);
    url.hash = '';
    if (slug) url.searchParams.set('offre', slug);
    else url.searchParams.delete('offre');
    return url;
  }

  function share(slug) {
    const row = node('div', '', 'visit-share');
    const status = node('span');
    status.setAttribute('aria-live', 'polite');
    row.append(button('Copier le lien', async () => {
      const address = offerUrl(slug).href;
      try {
        await navigator.clipboard.writeText(address);
        status.textContent = 'Lien copié';
      } catch {
        let field = row.querySelector('input');
        if (!field) {
          field = node('input');
          field.type = 'url';
          field.readOnly = true;
          field.setAttribute('aria-label', 'Lien à copier');
          row.append(field);
        }
        field.value = address;
        field.focus();
        field.select();
        status.textContent = 'Lien sélectionné';
      }
    }), status);
    return row;
  }

  function example() {
    const block = section('Exemple de déroulement', 'De l’arrivée des invités au repas, trois façons d’utiliser les espaces du château.');
    block.append(cards(moments));
    const figure = node('figure', '', 'visit-illustration');
    const caption = node('figcaption');
    caption.append(node('strong', 'Une idée pour la table'), node('p', 'Un linge clair et des touches végétales pour une réception. La décoration se définit avec les organisateurs.'));
    figure.append(photo(imagePath, 'Exemple de table avec du linge clair et des touches végétales'), caption);
    block.append(figure);
    return block;
  }

  function reperage(root) {
    const block = section('Préparer un repérage', 'Choisissez un décor pour démarrer votre demande. Précisez le créneau, l’accès et le déchargement avec les propriétaires.', 'visit-reperage');
    const project = root.querySelector('.project268');
    const selector = project.querySelector('.decor-contact');
    block.append(cards(decors, decor => {
      selector.value = decor;
      const activeForm = project.querySelector('.wizard267');
      if (activeForm) activeForm.dispatchEvent(new CustomEvent('selection-decor', {detail:decor}));
      else project.querySelector('.continue268').click();
      project.scrollIntoView({block:'start'});
    }));
    return block;
  }

  function suiteComparison() {
    const block = section('Comparer les trois suites', 'Chaque suite et sa salle de bain sont réservées à votre groupe.');
    const table = node('div', '', 'visit-table');
    const suites = [
      ['Suite du Comte', 'Premier étage', '1', '2 personnes', 'Dans la suite'],
      ['Suite Aile Est', 'Premier étage', '3', '2, 4 ou 6 personnes', 'Commune aux chambres de la suite'],
      ['Suite du deuxième étage', 'Deuxième étage', '3', '2, 4 ou 6 personnes', 'Commune aux chambres de la suite']
    ];
    for (const [name, floor, rooms, guests, bathroom] of suites) {
      const article = node('article', '', 'visit-suite-facts');
      const list = node('dl');
      for (const [term, value] of [['Étage', floor], ['Chambres', rooms], ['Capacité', guests], ['Salle de bain', bathroom]]) {
        const row = node('div');
        row.append(node('dt', term), node('dd', value));
        list.append(row);
      }
      article.append(node('h3', name), list);
      table.append(article);
    }
    block.append(table);
    return block;
  }

  function artEntry() {
    const art = document.querySelector('#identite-artistique');
    const wrap = document.querySelector('#main .wrap');
    if (!art || !wrap) return;
    art.classList.add('visit-enrichment');
    const link = button('L’art au château', () => art.scrollIntoView({block:'start'}), 'cta visit-art-link');
    const position = wrap.querySelector('#stayDiscovery .stay-discovery') || wrap.querySelector('.intro');
    if (position && !position.hidden) position.append(link);
    else wrap.prepend(link);
  }

  function moveFocus(target) {
    if (!target) return;
    target.classList.add('visit-focus');
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }

  function render(name, ...args) {
    const result = lastGo(name, ...args);
    let focus;
    if (name === 'Séjourner') {
      const stay = document.querySelector('#stayDiscovery');
      const card = stay?.querySelectorAll('.stay-card')[1];
      if (card) {
        card.id = 'suite-aile-est';
        card.querySelector('.stay-copy').append(share('aile-est'));
        stay.querySelector('.stay-cards').after(suiteComparison());
        if (args[0] === 'suite') focus = card;
      }
    }
    if (name === 'Événements') {
      const events = document.querySelector('.events266');
      const detail = document.querySelector('.event-detail268');
      if (events) {
        const area = events.querySelector('.spaces266')?.closest('section');
        area?.before(example());
      }
      if (detail && args[0] === 'univers') {
        if (args[1] === 0) {
          detail.firstElementChild.append(share('mariages'));
          detail.querySelector('.photos268')?.closest('section')?.before(example());
          focus = detail.firstElementChild.querySelector('h2');
        }
        if (args[1] === 3) {
          detail.firstElementChild.append(share('shootings'));
          detail.querySelector('.project268').before(reperage(detail));
          focus = detail.firstElementChild.querySelector('h2');
        }
      }
    }
    if (name === 'Le château' || name === 'Séjourner') artEntry();
    if (focus) moveFocus(focus);
    return result;
  }

  function showFromUrl() {
    const slug = new URL(location.href).searchParams.get('offre');
    const target = Object.hasOwn(routes, slug) ? routes[slug] : null;
    render(...(target || ['Accueil']));
  }

  go = function(name, ...args) {
    const slug = Object.keys(routes).find(key => {
      const [page, intent, index] = routes[key];
      return name === page && args[0] === intent && args[1] === index;
    });
    const address = offerUrl(slug);
    if (address.href !== offerUrl(new URL(location.href).searchParams.get('offre')).href) history.pushState(null, '', address);
    return render(name, ...args);
  };
  window.addEventListener('popstate', showFromUrl);
  const initialOffer = new URL(location.href).searchParams.get('offre');
  if (Object.hasOwn(routes, initialOffer)) showFromUrl();
})();
