/* =========================================
   PALETTE STUDIO — JAVASCRIPT
   File: js-files/palette.js

   Features:
   - Continuous pottery carousel
   - Pause on hover
   - Pottery product cards
   - Product detail pop-ups
   - Email purchase links
   - Art workshop cards
   - Workshop detail pop-ups
   - PDF poster links

   ========================================= */

"use strict";


/* =========================================
   1. CONTACT INFORMATION
   ========================================= */

const paletteEmail = "palette@rowanlsalverda.ca";


/* =========================================
   2. POTTERY PRODUCTS
   ========================================= */

const potteryProducts = [

  /* ---------------------------------------
     THUMBPRINT MUG
     --------------------------------------- */

  {
    id: "thumbprint-mug",

    name: "Thumbprint Mug",

    image: "pottery/thumbprint-mug.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A handmade ceramic mug with a comfortable thumbprint detail. Each mug is shaped and glazed individually, giving every piece its own character.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     MUG WITH HANDLE
     --------------------------------------- */

  {
    id: "handle-mug",

    name: "Mug",

    image: "pottery/mug.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A handmade ceramic mug for everyday use.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     CHIP & DIP BOWL
     --------------------------------------- */

  {
    id: "chip-dip-Bowl",

    name: "Chip & Dip Bowl",

    image: "pottery/chip-dip.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A chip and dip bowl, a veggie and dip bowl, a sushi and dip bowl or anything else you want it to be. Each piece has its own small variations in shape, colour, and finish.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     WAVY CHARCUTERIE PLATE/BOARD
     --------------------------------------- */

  {
    id: "wavy-charcuterie-plate",

    name: "Wavy Charcuterie Plate",

    image: "pottery/wavy-charcuterie-plate.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A wavy charcuterie plate for dips, crackers, cheeses, breads and more. Each piece has its own small variations in shape, colour, and finish.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     SPOON REST & GARLIC GRATER
     --------------------------------------- */

  {
    id: "spoon-rest-garlic-grater",

    name: "Spoon Rest & Garlic Grater",

    image: "pottery/spoonrest-garlicgrater.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A spoon rest and garlic grater combo. Handmade with small differences that make every piece unique.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     BLATE
     --------------------------------------- */

  {
    id: "blate",

    name: "Blate",

    image: "pottery/blate.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "Can be used as a bowl or as a plate. Perfect for pastas and salads or whatever else! Available in different sizes, with individual variations in each piece.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     BOWL
     --------------------------------------- */

  {
    id: "bowl",

    name: "Bowl",

    image: "pottery/bowl.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A personal sized bowl for soups, salads, fruits, chips or anything else. Available in different sizes, with individual variations in each piece.",

    price: "To be confirmed"
  },


  /* ---------------------------------------
     MATCHA BOWL
     --------------------------------------- */

  {
    id: "matcha-bowl",

    name: "Matcha Bowl",

    image: "pottery/matcha-bowl.jpg",

    weight: "To be confirmed",

    size: "To be confirmed",

    colour: "Various glaze options",

    description:
      "A handmade ceramic matcha bowl. Each piece has its own small variations in shape, colour, and finish.",

    price: "To be confirmed"
  },


];


/* =========================================
   3. WORKSHOP INFORMATION
   ========================================= */

/*
  HOW TO EDIT WORKSHOPS:

  Each workshop contains:

  id: Unique workshop identifier
  title: Workshop name
  image: Image filename
  date: Date and time
  location: Event location
  duration: Approximate duration
  price: Cost per person
  description: Full workshop description
  includes: Array of included items
  poster: PDF filename

  IMPORTANT:
  Dates, locations, prices, and durations
  are placeholders until confirmed.

  Workshop images and PDF posters
  belong in:
  Website/media/
*/

const paletteWorkshops = [

  /* ---------------------------------------
     PAINT AND SIP NIGHTS
     --------------------------------------- */

  {
    id: "paint-and-sip",

    title: "Paint and Sip Nights",

    image: "workshop-paint-and-sip.png",

    date: "Coming Soon",

    location: "To be announced",

    duration: "To be announced",

    price: "To be announced",

    description:
      "Spend a creative evening painting, relaxing, and enjoying good company! Paint and Sip Nights are designed to be a welcoming and enjoyable way to explore your artistic side. Whether you're an experienced painter or picking up a brush for the first time, the focus is on having fun, experimenting with colour, and creating something you can take home. Bring a friend, make some new ones, and enjoy an evening of creativity.",

    includes: [
      "Painting materials and supplies",
      "Guidance throughout the activity",
      "Your own finished artwork to take home",
      "A relaxed and welcoming atmosphere"
    ],

    poster: "workshop-paint-and-sip.pdf"
  },


  /* ---------------------------------------
     HANDBUILDING WITH CLAY
     --------------------------------------- */

  {
    id: "handbuilding-clay",

    title: "Handbuilding with Clay",

    image: "workshop-handbuilding-clay.png",

    date: "Coming Soon",

    location: "To be announced",

    duration: "To be announced",

    price: "To be announced",

    description:
      "Get your hands into clay and discover the joy of creating pottery without a wheel! This workshop introduces the basics of handbuilding, including simple techniques for shaping and decorating clay. You'll have the opportunity to experiment with your own ideas and create something personal and unique. No previous pottery experience is needed. It's all about trying something new, getting a little messy, and enjoying the creative process.",

    includes: [
      "Clay and basic pottery tools",
      "Introduction to handbuilding techniques",
      "Guidance and creative inspiration",
      "Time to create your own piece"
    ],

    poster: "workshop-handbuilding-clay.pdf"
  },


  /* ---------------------------------------
     WINE GLASS PAINTING
     --------------------------------------- */

  {
    id: "wine-glass-painting",

    title: "Wine Glass Painting",

    image: "workshop-wine-glass-painting.png",

    date: "Coming Soon",

    location: "To be announced",

    duration: "To be announced",

    price: "To be announced",

    description:
      "Turn an ordinary wine glass into your own colourful creation! During this workshop, you'll decorate a wine glass with your choice of patterns, designs, or illustrations while enjoying a glass of wine. It's a fun opportunity to experiment with glass painting, spend time with friends, and create something you'll be excited to use or give as a gift. No artistic experience is necessary.",

    includes: [
      "Wine glass to decorate",
      "Glass painting supplies",
      "Guidance and design inspiration",
      "Wine included, subject to venue and licensing arrangements"
    ],

    poster: "workshop-wine-glass-painting.pdf"
  }

];


/* =========================================
   4. PAGE ELEMENTS
   ========================================= */

const potteryTrack = document.querySelector(
  "#pottery-track"
);

const workshopList = document.querySelector(
  "#workshop-list"
);

const potteryDialog = document.querySelector(
  "#pottery-dialog"
);

const potteryModalContent = document.querySelector(
  "#pottery-modal-content"
);

const workshopDialog = document.querySelector(
  "#workshop-dialog"
);

const workshopModalContent = document.querySelector(
  "#workshop-modal-content"
);


/* =========================================
   5. HELPER: CREATE TEXT ELEMENT
   ========================================= */

function paletteCreateText(tag, content, className = "") {
  const element = document.createElement(tag);

  element.textContent = content;

  if (className) {
    element.className = className;
  }

  return element;
}


/* =========================================
   6. HELPER: CREATE IMAGE
   ========================================= */

function paletteCreateImage(filename, altText) {
  const image = document.createElement("img");

  image.src = `../media/${filename}`;
  image.alt = altText;
  image.loading = "lazy";

  return image;
}


/* =========================================
   7. HELPER: CREATE BUTTON
   ========================================= */

function paletteCreateButton(text, className = "") {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = text;

  button.className = className;

  return button;
}


/* =========================================
   8. HELPER: CREATE DETAIL LIST
   ========================================= */

function paletteCreateDetails(items, className) {
  const list = document.createElement("ul");

  list.className = className;

  items.forEach(item => {
    const listItem = document.createElement("li");

    const label = paletteCreateText(
      "strong",
      item.label
    );

    const value = paletteCreateText(
      "span",
      item.value
    );

    listItem.append(label, value);
    list.appendChild(listItem);
  });

  return list;
}


/* =========================================
   9. HELPER: CREATE EMAIL LINK
   ========================================= */

function paletteCreateEmailLink(product) {
  const subject = encodeURIComponent(
    `Palette Studio - Purchase Inquiry: ${product.name}`
  );

  const body = encodeURIComponent(
    `Hello Rowan,

I'm interested in purchasing the following pottery item:

Item: ${product.name}
Price: ${product.price}

Could you please let me know if it is available and how we can arrange pickup and payment?

Thank you!`
  );

  const link = document.createElement("a");

  link.href =
    `mailto:${paletteEmail}?subject=${subject}&body=${body}`;

  link.className = "btn btn-primary";

  link.textContent = "Email me to purchase ↗";

  return link;
}


/* =========================================
   10. CREATE POTTERY PRODUCT CARD
   ========================================= */

function createPotteryCard(product, duplicate = false) {
  const card = document.createElement("article");

  card.className = "pottery-card";

  const title = paletteCreateText(
    "h3",
    product.name,
    "pottery-card-title"
  );

  const imageWrapper = document.createElement("div");

  imageWrapper.className = "pottery-card-image";

  const image = paletteCreateImage(
    product.image,
    product.name
  );

  imageWrapper.appendChild(image);

  const button = paletteCreateButton(
    "More details ↗",
    "btn btn-outline"
  );

  button.addEventListener("click", () => {
    openPotteryModal(product.id);
  });

  card.append(
    title,
    imageWrapper,
    button
  );

  if (duplicate) {
    card.dataset.duplicate = "true";
  }

  return card;
}


/* =========================================
   11. BUILD CONTINUOUS POTTERY CAROUSEL
   ========================================= */

/*
  Each pottery card is displayed twice.

  The first set is followed by an
  identical second set.

  This allows the CSS animation to loop
  continuously without an obvious jump.

  Hovering over the carousel pauses
  the animation through palette.css.
*/

function buildPotteryCarousel() {
  if (!potteryTrack) return;

  potteryTrack.replaceChildren();

  if (potteryProducts.length === 0) return;

  // First set of pottery cards
  potteryProducts.forEach(product => {
    const card = createPotteryCard(product);

    potteryTrack.appendChild(card);
  });

  // Duplicate set for seamless scrolling
  potteryProducts.forEach(product => {
    const card = createPotteryCard(product, true);

    potteryTrack.appendChild(card);
  });
}


/* =========================================
   12. OPEN POTTERY DETAILS POP-UP
   ========================================= */

function openPotteryModal(productId) {
  const product = potteryProducts.find(
    item => item.id === productId
  );

  if (
    !product ||
    !potteryDialog ||
    !potteryModalContent
  ) {
    return;
  }

  potteryModalContent.replaceChildren();

  // Product name
  const title = paletteCreateText(
    "h2",
    product.name
  );

  title.id = "pottery-modal-title";

  potteryModalContent.appendChild(title);

  // Product information
  const details = paletteCreateDetails(
    [
      {
        label: "Approximate weight",
        value: product.weight
      },
      {
        label: "Approximate size",
        value: product.size
      },
      {
        label: "Colour",
        value: product.colour
      }
    ],
    "pottery-details-list"
  );

  potteryModalContent.appendChild(details);

  // Description heading
  const descriptionHeading = paletteCreateText(
    "h3",
    "About this piece"
  );

  potteryModalContent.appendChild(
    descriptionHeading
  );

  // Description
  const description = paletteCreateText(
    "p",
    product.description
  );

  potteryModalContent.appendChild(description);

  // Price
  const price = paletteCreateText(
    "div",
    `Price: ${product.price}`,
    "pottery-modal-price"
  );

  potteryModalContent.appendChild(price);

  // Large image
  const image = paletteCreateImage(
    product.image,
    `Larger view of ${product.name}`
  );

  image.className = "pottery-modal-image";

  potteryModalContent.appendChild(image);

  // Email purchase button
  const purchaseLink = paletteCreateEmailLink(product);

  potteryModalContent.appendChild(purchaseLink);

  // Purchase note
  const note = paletteCreateText(
    "p",
    "Purchases are arranged directly by email. Payment can be made by e-transfer once availability and pickup details have been confirmed.",
    "pottery-purchase-note"
  );

  potteryModalContent.appendChild(note);

  // Open dialog
  potteryDialog.showModal();

  potteryDialog.scrollTop = 0;
}


/* =========================================
   13. CREATE WORKSHOP CARD
   ========================================= */

function createWorkshopCard(workshop) {
  const card = document.createElement("article");

  card.className = "palette-workshop-card";

  // Image container
  const imageWrapper = document.createElement("div");

  imageWrapper.className = "palette-workshop-image";

  const image = paletteCreateImage(
    workshop.image,
    workshop.title
  );

  imageWrapper.appendChild(image);

  // Workshop information
  const copy = document.createElement("div");

  copy.className = "palette-workshop-copy";

  const eyebrow = paletteCreateText(
    "span",
    "CREATIVE WORKSHOP",
    "eyebrow"
  );

  const title = paletteCreateText(
    "h3",
    workshop.title
  );

  const date = paletteCreateText(
    "p",
    `Date: ${workshop.date}`,
    "palette-workshop-date"
  );

  const location = paletteCreateText(
    "p",
    `Location: ${workshop.location}`,
    "palette-workshop-location"
  );

  const description = paletteCreateText(
    "p",
    workshop.description
  );

  // Short preview of description
  description.textContent =
    workshop.description.length > 160
      ? `${workshop.description.slice(0, 157)}...`
      : workshop.description;

  const button = paletteCreateButton(
    "Read more ↗",
    "btn btn-outline"
  );

  button.addEventListener("click", () => {
    openWorkshopModal(workshop.id);
  });

  copy.append(
    eyebrow,
    title,
    date,
    location,
    description,
    button
  );

  card.append(
    imageWrapper,
    copy
  );

  return card;
}


/* =========================================
   14. BUILD WORKSHOP LIST
   ========================================= */

function buildWorkshopList() {
  if (!workshopList) return;

  workshopList.replaceChildren();

  paletteWorkshops.forEach(workshop => {
    const card = createWorkshopCard(workshop);

    workshopList.appendChild(card);
  });
}


/* =========================================
   15. OPEN WORKSHOP DETAILS POP-UP
   ========================================= */

function openWorkshopModal(workshopId) {
  const workshop = paletteWorkshops.find(
    item => item.id === workshopId
  );

  if (
    !workshop ||
    !workshopDialog ||
    !workshopModalContent
  ) {
    return;
  }

  workshopModalContent.replaceChildren();

  // Workshop title
  const title = paletteCreateText(
    "h2",
    workshop.title
  );

  title.id = "workshop-modal-title";

  workshopModalContent.appendChild(title);

  // Workshop image
  const image = paletteCreateImage(
    workshop.image,
    workshop.title
  );

  image.className = "workshop-modal-image";

  workshopModalContent.appendChild(image);

  // Workshop information
  const details = paletteCreateDetails(
    [
      {
        label: "Date & time",
        value: workshop.date
      },
      {
        label: "Location",
        value: workshop.location
      },
      {
        label: "Duration",
        value: workshop.duration
      },
      {
        label: "Price",
        value: workshop.price
      }
    ],
    "workshop-details-list"
  );

  workshopModalContent.appendChild(details);

  // About the workshop
  const aboutHeading = paletteCreateText(
    "h3",
    "About this workshop"
  );

  const description = paletteCreateText(
    "p",
    workshop.description,
    "workshop-modal-description"
  );

  workshopModalContent.append(
    aboutHeading,
    description
  );

  // What's included
  const includesHeading = paletteCreateText(
    "h3",
    "What's included"
  );

  workshopModalContent.appendChild(includesHeading);

  const includesList = document.createElement("ul");

  includesList.className = "workshop-includes-list";

  workshop.includes.forEach(item => {
    const listItem = paletteCreateText(
      "li",
      item
    );

    includesList.appendChild(listItem);
  });

  workshopModalContent.appendChild(includesList);

  // PDF event poster
  const posterHeading = paletteCreateText(
    "h3",
    "Event poster"
  );

  workshopModalContent.appendChild(posterHeading);

  const posterLink = document.createElement("a");

  posterLink.href = `../media/${workshop.poster}`;

  posterLink.target = "_blank";

  posterLink.rel = "noopener noreferrer";

  posterLink.className =
    "btn btn-outline workshop-poster-link";

  posterLink.textContent = "View event poster (PDF) ↗";

  workshopModalContent.appendChild(posterLink);

  // Email inquiry link
  const subject = encodeURIComponent(
    `Palette Studio - ${workshop.title} Inquiry`
  );

  const body = encodeURIComponent(
    `Hello Rowan,

I'm interested in the following workshop:

Workshop: ${workshop.title}
Date: ${workshop.date}
Location: ${workshop.location}

Could you please send me more information?

Thank you!`
  );

  const contactLink = document.createElement("a");

  contactLink.href =
    `mailto:${paletteEmail}?subject=${subject}&body=${body}`;

  contactLink.className = "btn btn-primary";

  contactLink.textContent = "Ask about this workshop ↗";

  workshopModalContent.appendChild(contactLink);

  // Open dialog
  workshopDialog.showModal();

  workshopDialog.scrollTop = 0;
}


/* =========================================
   16. CLOSE POTTERY POP-UP
   ========================================= */

const potteryCloseButton = document.querySelector(
  "#pottery-dialog .palette-dialog-close"
);

potteryCloseButton?.addEventListener("click", () => {
  potteryDialog?.close();
});


/* =========================================
   17. CLOSE WORKSHOP POP-UP
   ========================================= */

const workshopCloseButton = document.querySelector(
  "#workshop-dialog .palette-dialog-close"
);

workshopCloseButton?.addEventListener("click", () => {
  workshopDialog?.close();
});


/* =========================================
   18. CLICK OUTSIDE TO CLOSE POP-UPS
   ========================================= */

function setupPaletteBackdropClose(dialog) {
  if (!dialog) return;

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

setupPaletteBackdropClose(potteryDialog);
setupPaletteBackdropClose(workshopDialog);


/* =========================================
   19. ACCESSIBILITY: ESCAPE KEY
   ========================================= */

/*
  Native HTML dialog elements already
  support closing with the Escape key.

  The browser handles this automatically.
*/


/* =========================================
   20. INITIALIZE PALETTE STUDIO
   ========================================= */



/* =========================================
   21. MANUAL AND AUTOMATIC POTTERY SLIDER
   ========================================= */
function setupPotterySlider() {
  const viewport = potteryTrack?.closest(".pottery-marquee");
  if (!viewport || !potteryProducts.length) return;

  const previous = document.querySelector("#pottery-prev");
  const next = document.querySelector("#pottery-next");
  const play = document.querySelector("#pottery-play");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motion.matches;
  let hovering = false;
  let touching = false;
  let resumeAt = 0;
  let last = 0;
  let position = viewport.scrollLeft;
  let written = viewport.scrollLeft;
  let width = 0;
  let keyboardInteraction = false;

  function cycleWidth() {
    const first = potteryTrack.firstElementChild;
    const duplicate = potteryTrack.querySelector('[data-duplicate="true"]');
    return first && duplicate ? duplicate.offsetLeft - first.offsetLeft : 0;
  }

  function updateCopies() {
    width = cycleWidth();
    if (!width) return;
    const required = Math.max(2, Math.ceil(viewport.clientWidth / width) + 2);
    while (potteryTrack.children.length < required * potteryProducts.length) {
      potteryProducts.forEach(product => {
        potteryTrack.appendChild(createPotteryCard(product, true));
      });
    }
  }

  function hold() {
    resumeAt = performance.now() + 2500;
  }

  function move(direction) {
    hold();
    const first = potteryTrack.firstElementChild;
    if (!width || !first) return;
    const gap = parseFloat(getComputedStyle(potteryTrack).columnGap) || 0;
    const step = first.getBoundingClientRect().width + gap;
    let current = viewport.scrollLeft;
    if (direction < 0 && current < step) {
      viewport.scrollLeft = current + width;
      current = viewport.scrollLeft;
    } else if (direction > 0 && current >= width) {
      viewport.scrollLeft = current % width;
      current = viewport.scrollLeft;
    }
    viewport.scrollTo({left: current + direction * step,
      behavior: motion.matches ? "auto" : "smooth"});
  }

  function updatePlay() {
    if (play) play.textContent = paused ? "Play" : "Pause";
  }
  previous?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));
  play?.addEventListener("click", () => {
    paused = !paused;
    updatePlay();
  });
  motion.addEventListener("change", () => {
    paused = motion.matches;
    updatePlay();
  });
  viewport.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") hovering = true;
  });
  viewport.addEventListener("pointerleave", () => { hovering = false; });
  viewport.addEventListener("pointerdown", () => { keyboardInteraction = false; touching = true; hold(); });
  window.addEventListener("keydown", event => {
    if (event.key === "Tab") keyboardInteraction = true;
  });
  window.addEventListener("pointerup", () => { touching = false; hold(); });
  window.addEventListener("pointercancel", () => { touching = false; hold(); });
  viewport.addEventListener("wheel", hold, {passive: true});
  viewport.addEventListener("scroll", () => {
    if (Math.abs(viewport.scrollLeft - written) > 0.5) {
      position = written = viewport.scrollLeft;
      hold();
    }
  }, {passive: true});
  viewport.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      keyboardInteraction = true;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  window.addEventListener("resize", updateCopies);
  updateCopies();
  updatePlay();

  function animate(now) {
    const elapsed = last ? Math.min(now - last, 50) : 0;
    last = now;
    const active = !paused && !hovering && !touching && now >= resumeAt &&
      !(keyboardInteraction && viewport.matches(":focus-within")) && !potteryDialog?.open &&
      !document.hidden && width > 0;
    if (active) {
      if (Math.abs(viewport.scrollLeft - written) > 0.5) {
        position = written = viewport.scrollLeft;
        hold();
        requestAnimationFrame(animate);
        return;
      }
      const duration = window.innerWidth <= 650 ? 34000 : window.innerWidth <= 850 ? 38000 : 45000;
      position = (position + elapsed * width / duration) % width;
      viewport.scrollLeft = position;
      written = viewport.scrollLeft;
    } else {
      position = written = viewport.scrollLeft;
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

function initializePaletteStudio() {
  buildPotteryCarousel();
  setupPotterySlider();
  buildWorkshopList();
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializePaletteStudio
  );
} else {
  initializePaletteStudio();
}


/* =========================================
   END OF PALETTE STUDIO JAVASCRIPT
   ========================================= */