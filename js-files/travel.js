/* =========================================
   TRAVEL JOURNAL
   Interactive map, story expanders,
   sidebar navigation and photo books
   ========================================= */

(() => {
  'use strict';

  /* =========================================
     1. TRAVEL STORIES
     ========================================= */

  const trips = {
    'morocco-netherlands-2026': {
      title: 'Morocco & the Netherlands · 2026',
      folder: 'morocco-netherlands-2026',
      total: 32
    },

    'england-wales-2026': {
      title: 'England & Wales · 2026',
      folder: 'england-wales-2026',
      total: 32
    },

    'netherlands-croatia-2025': {
      title: 'Netherlands & Croatia · 2025',
      folder: 'netherlands-croatia-2025',
      total: 20
    },

    'western-canada-2025': {
      title: 'Western Canada · 2025',
      folder: 'western-canada-2025',
      total: 24
    },

    'eastern-canada-us-2024': {
      title: 'Eastern Canada & United States · 2024',
      folder: 'eastern-canada-us-2024',
      total: 16
    }
  };


  /* =========================================
     2. COUNTRIES VISITED

     ISO 3166-1 alpha-3 country codes.

     England, Wales and Northern Ireland are
     represented by the United Kingdom (GBR).
     ========================================= */

  const visited = {
    CAN: 'Canada',
    USA: 'United States',
    MEX: 'Mexico',
    MAR: 'Morocco',
    AUT: 'Austria',
    BEL: 'Belgium',
    HRV: 'Croatia',
    DNK: 'Denmark',
    FRA: 'France',
    DEU: 'Germany',
    GRC: 'Greece',
    HUN: 'Hungary',
    IRL: 'Ireland',
    ITA: 'Italy',
    NLD: 'Netherlands',
    POL: 'Poland',
    PRT: 'Portugal',
    SVN: 'Slovenia',
    ESP: 'Spain',
    GBR: 'United Kingdom',
    CUB: 'Cuba'
  };


  /* =========================================
     3. COUNTRY TO STORY CONNECTIONS

     Countries without published stories
     remain highlighted on the map.
     ========================================= */

  const countryTrips = {
    CAN: [
      'western-canada-2025',
      'eastern-canada-us-2024'
    ],

    USA: [
      'eastern-canada-us-2024'
    ],

    MAR: [
      'morocco-netherlands-2026'
    ],

    NLD: [
      'morocco-netherlands-2026',
      'netherlands-croatia-2025'
    ],

    HRV: [
      'netherlands-croatia-2025'
    ],

    GBR: [
      'england-wales-2026'
    ]
  };


  /* =========================================
     4. MAP POPUP HELPERS
     ========================================= */

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));


  const storyLinks = (ids) => {

    if (!ids.length) {
      return '<small>No story published yet</small>';
    }

    return ids.map((id) => `
      <a href="#${id}" class="map-story-link">
        ${escapeHtml(trips[id].title)} ↗
      </a>
    `).join('');

  };


  const popup = (name, ids = []) => `
    <div class="travel-map-popup">
      <strong>${escapeHtml(name)}</strong>
      ${storyLinks(ids)}
    </div>
  `;


  /* =========================================
     5. EXPANDABLE TRAVEL STORIES
     ========================================= */

  document.querySelectorAll('.story-toggle').forEach((button) => {

    button.addEventListener('click', () => {

      const panel = document.getElementById(
        button.getAttribute('aria-controls')
      );

      const open =
        button.getAttribute('aria-expanded') === 'true';

      panel.hidden = open;

      button.setAttribute(
        'aria-expanded',
        String(!open)
      );

      button.textContent = open
        ? 'Read more ↓'
        : 'Read less ↑';

    });

  });


  /* =========================================
     6. PHOTO BOOK ELEMENTS
     ========================================= */

  const dialog = document.getElementById('photobook-dialog');

  const spread = document.getElementById('book-spread');

  const images = [
    document.getElementById('book-image-left'),
    document.getElementById('book-image-right')
  ];

  const captions = [
    document.getElementById('book-caption-left'),
    document.getElementById('book-caption-right')
  ];

  const pages = [
    ...spread.querySelectorAll('.book-page')
  ];

  const prev = document.getElementById('book-prev');

  const next = document.getElementById('book-next');

  const counter = document.getElementById('book-counter');

  let activeBook = null;

  let index = 0;

  const mobile = window.matchMedia('(max-width:650px)');


  /* =========================================
     7. PHOTO FILE PATHS
     ========================================= */

  function photoPath(folder, number) {

    return `../media/photobook/${folder}/photo-${String(number).padStart(2, '0')}.jpg`;

  }


  /* =========================================
     8. MISSING PHOTO PLACEHOLDERS
     ========================================= */

  function missingPhoto(img, number) {

    img.onerror = null;

    img.removeAttribute('src');

    img.alt = `Photo ${number} has not been added yet`;

    img.style.background =
      'linear-gradient(135deg,#e6eff4,#f7f9fa)';

    const caption = img.closest('figure')
      ?.querySelector('figcaption');

    if (caption) {

      caption.textContent =
        `Photo ${number} — add photo-${String(number).padStart(2, '0')}.jpg to this trip's photobook folder`;

    }

  }


  /* =========================================
     9. RENDER PHOTO BOOK
     ========================================= */

  function renderBook(animate = false) {

    if (!activeBook) return;

    const total = activeBook.total;

    const perPage = mobile.matches ? 1 : 2;

    const start = mobile.matches
      ? index
      : index * 2;

    pages.forEach((page, i) => {

      const number = start + i + 1;

      const visible =
        i < perPage && number <= total;

      page.classList.toggle(
        'is-empty',
        !visible
      );

      if (!visible) {

        images[i].removeAttribute('src');

        captions[i].textContent = '';

        return;

      }

      const img = images[i];

      img.style.background = '';

      img.alt =
        `${activeBook.title}, photo ${number}`;

      captions[i].textContent =
        `${number} / ${total}`;

      img.onerror = () =>
        missingPhoto(img, number);

      img.src = photoPath(
        activeBook.folder,
        number
      );

    });


    const last =
      Math.ceil(total / perPage) - 1;

    counter.textContent =
      `${start + 1}${perPage === 2 && start + 2 <= total
        ? '–' + (start + 2)
        : ''} / ${total}`;

    prev.disabled = index === 0;

    next.disabled = index >= last;


    if (animate) {

      spread.classList.remove('turning');

      void spread.offsetWidth;

      spread.classList.add('turning');

    }

  }


  /* =========================================
     10. OPEN PHOTO BOOK
     ========================================= */

  document.querySelectorAll('[data-open-book]').forEach((button) => {

    button.addEventListener('click', () => {

      activeBook = trips[
        button.dataset.openBook
      ];

      index = 0;

      document.getElementById(
        'photobook-title'
      ).textContent = activeBook.title;

      renderBook();

      dialog.showModal();

    });

  });


  /* =========================================
     11. PHOTO BOOK NAVIGATION
     ========================================= */

  prev.addEventListener('click', () => {

    if (index > 0) {

      index--;

      renderBook(true);

    }

  });


  next.addEventListener('click', () => {

    const last =
      Math.ceil(activeBook.total / (mobile.matches ? 1 : 2)) - 1;

    if (index < last) {

      index++;

      renderBook(true);

    }

  });


  /* =========================================
     12. CLOSE PHOTO BOOK
     ========================================= */

  dialog.querySelector('.book-close')
    .addEventListener('click', () => {

      dialog.close();

    });


  dialog.addEventListener('click', (event) => {

    if (event.target === dialog) {

      dialog.close();

    }

  });


  /* =========================================
     13. KEYBOARD NAVIGATION
     ========================================= */

  dialog.addEventListener('keydown', (event) => {

    if (event.key === 'ArrowRight') {

      event.preventDefault();

      next.click();

    }

    if (event.key === 'ArrowLeft') {

      event.preventDefault();

      prev.click();

    }

  });


  /* =========================================
     14. RESPONSIVE PHOTO BOOK
     ========================================= */

  mobile.addEventListener('change', () => {

    index = 0;

    renderBook();

  });


  /* =========================================
     15. ACTIVE SIDEBAR NAVIGATION
     ========================================= */

  const navLinks = [
    ...document.querySelectorAll(
      '.travel-sidebar a[href^="#"]'
    )
  ];


  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver((entries) => {

      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {

          navLinks.forEach((link) => {

            link.classList.toggle(
              'is-active',
              link.hash === '#' + entry.target.id
            );

          });

        });

    }, {
      rootMargin: '-15% 0px -65% 0px'
    });


    document.querySelectorAll(
      '#world-map-section, .adventure'
    ).forEach((element) => {

      observer.observe(element);

    });

  }


  /* =========================================
     16. INTERACTIVE WORLD MAP
     ========================================= */

  async function initMap() {

    const fallback =
      document.getElementById('map-fallback');

    if (!window.L) {

      fallback.hidden = false;

      return;

    }


    /* CREATE MAP */

    const map = L.map('travel-map', {

      scrollWheelZoom: false,

      worldCopyJump: true

    }).setView([32, -8], 2);


    /* OPENSTREETMAP TILES */

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {

        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',

        maxZoom: 12

      }
    ).addTo(map);


    /* LOAD COUNTRY BOUNDARIES */

    try {

      const response = await fetch(
        'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson'
      );

      if (!response.ok) {

        throw new Error(
          'Map country boundaries unavailable'
        );

      }

      const data = await response.json();


      /* FIND VISITED COUNTRIES */

      const features = data.features.filter((feature) => {

        const properties = feature.properties || {};

        const code =
          properties['ISO3166-1-Alpha-3'] ||
          properties.ISO_A3 ||
          properties.ADM0_A3 ||
          properties.iso_a3;

        return !!visited[code];

      });


      if (!features.length) {

        throw new Error(
          'Country codes not found'
        );

      }


      /* HIGHLIGHT COUNTRIES */

      const group = L.geoJSON(features, {

        style: {

          color: '#ffffff',

          weight: 1.1,

          fillColor: '#1985bd',

          fillOpacity: 0.62

        },


        onEachFeature: (feature, layer) => {

          const properties =
            feature.properties || {};

          const code =
            properties['ISO3166-1-Alpha-3'] ||
            properties.ISO_A3 ||
            properties.ADM0_A3 ||
            properties.iso_a3;


          /* COUNTRY POPUP */

          layer.bindPopup(

            popup(
              visited[code],
              countryTrips[code] || []
            )

          );


          /* COUNTRY TOOLTIP */

          layer.bindTooltip(
            visited[code],
            {
              sticky: true,
              direction: 'top'
            }
          );


          /* HOVER EFFECTS */

          layer.on('mouseover', () => {

            layer.setStyle({

              fillOpacity: 0.86,

              weight: 2,

              color: '#075f92'

            });

          });


          layer.on('mouseout', () => {

            group.resetStyle(layer);

          });

        }

      }).addTo(map);


      /* =====================================
         UNITED KINGDOM

         England, Wales and Northern Ireland
         are represented by the single
         highlighted United Kingdom boundary.

         No separate markers are created.
         ===================================== */


    } catch (error) {

      console.warn(error);

      fallback.hidden = false;

    }


    /* =====================================
       MAP STORY LINKS
       ===================================== */

    map.on('popupopen', (event) => {

      const element =
        event.popup.getElement();

      element
        ?.querySelectorAll('.map-story-link')
        .forEach((link) => {

          link.addEventListener('click', () => {

            map.closePopup();

          });

        });

    });

  }


  /* =========================================
     17. INITIALIZE MAP
     ========================================= */

  initMap();

})();