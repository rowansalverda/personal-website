/* =========================================
   ROWAN SALVERDA — MAIN JAVASCRIPT
   File: js-files/main.js
   ========================================= */

"use strict";


/* =========================================
   1. MOBILE NAVIGATION
   ========================================= */

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  if (!menuButton || !navLinks) return;

  navLinks.classList.remove("is-open");
  document.body.classList.remove("menu-open");

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");

  closeSubmenus();
}

function closeSubmenus() {
  document.querySelectorAll(".has-submenu").forEach(item => {
    item.classList.remove("submenu-open");

    const button = item.querySelector(".submenu-toggle");

    if (button) {
      button.setAttribute("aria-expanded", "false");
    }
  });
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen =
      menuButton.getAttribute("aria-expanded") === "true";

    navLinks.classList.toggle("is-open", !isOpen);

    menuButton.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation" : "Close navigation"
    );

    document.body.classList.toggle(
      "menu-open",
      !isOpen
    );

    if (isOpen) {
      closeSubmenus();
    }
  });
}


/* =========================================
   2. NAVIGATION DROPDOWNS
   ========================================= */

document.querySelectorAll(".submenu-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const parent = button.closest(".has-submenu");

    if (!parent) return;

    const isOpen = parent.classList.contains("submenu-open");

    closeSubmenus();

    if (!isOpen) {
      parent.classList.add("submenu-open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});


/* =========================================
   3. CLOSE NAVIGATION WHEN SELECTING A LINK
   ========================================= */

if (navLinks) {
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });
}


/* =========================================
   4. CLOSE NAVIGATION WHEN CLICKING OUTSIDE
   ========================================= */

document.addEventListener("click", event => {
  const header = document.querySelector(".site-header");

  if (!header || header.contains(event.target)) {
    return;
  }

  if (navLinks?.classList.contains("is-open")) {
    closeMenu();
  }

  closeSubmenus();
});


/* =========================================
   5. ESCAPE KEY SUPPORT
   ========================================= */

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  const menuWasOpen =
    navLinks?.classList.contains("is-open");

  const submenuWasOpen =
    document.querySelector(".submenu-open");

  if (menuWasOpen) {
    closeMenu();
    menuButton?.focus();
  } else if (submenuWasOpen) {
    closeSubmenus();
  }
});


/* =========================================
   6. RESPONSIVE MENU RESET
   ========================================= */

const desktopMediaQuery =
  window.matchMedia("(min-width: 851px)");

function handleScreenChange(event) {
  if (event.matches) {
    closeMenu();
  }
}

desktopMediaQuery.addEventListener(
  "change",
  handleScreenChange
);


/* =========================================
   7. HOBBIES CAROUSEL
   ========================================= */

const hobbyTrack = document.querySelector("#hobby-track");

const nextButton = document.querySelector("#hobbies-next");

const prevButton = document.querySelector("#hobbies-prev");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

function moveCarousel(direction) {
  if (!hobbyTrack) return;

  const firstCard = hobbyTrack.querySelector(".hobby-card");

  if (!firstCard) return;

  const cardWidth = firstCard.getBoundingClientRect().width;

  const trackStyles = window.getComputedStyle(hobbyTrack);

  const gap = parseFloat(trackStyles.columnGap) || 18;

  const distance = cardWidth + gap;

  hobbyTrack.scrollBy({
    left: distance * direction,
    behavior: reducedMotion.matches ? "instant" : "smooth"
  });
}

nextButton?.addEventListener("click", () => {
  moveCarousel(1);
});

prevButton?.addEventListener("click", () => {
  moveCarousel(-1);
});


/* =========================================
   8. CAROUSEL BUTTON STATES
   ========================================= */

function updateCarouselButtons() {
  if (!hobbyTrack) return;

  const maxScroll =
    hobbyTrack.scrollWidth - hobbyTrack.clientWidth;

  const currentScroll = hobbyTrack.scrollLeft;

  if (prevButton) {
    prevButton.disabled = currentScroll <= 2;

    prevButton.setAttribute(
      "aria-disabled",
      String(currentScroll <= 2)
    );
  }

  if (nextButton) {
    const atEnd = currentScroll >= maxScroll - 2;

    nextButton.disabled = atEnd;

    nextButton.setAttribute(
      "aria-disabled",
      String(atEnd)
    );
  }
}

hobbyTrack?.addEventListener(
  "scroll",
  updateCarouselButtons,
  { passive: true }
);

window.addEventListener(
  "resize",
  updateCarouselButtons
);

updateCarouselButtons();


/* =========================================
   9. HOBBY POP-UP CONTENT
   ========================================= */

/*
  Each hobby contains:
  - title
  - description
  - stories
  - photos
  - optional link

  All images are stored in:
  Website/media/
*/

const hobbyContent = {

  /* ---------------------------------------
     SKIING
     --------------------------------------- */

  skiing: {
    title: "Skiing & Snowy Adventures",

    description:
      "There's something special about spending a day in the mountains. Fresh snow, beautiful views, crisp air, and the excitement of exploring another run make skiing one of my favourite winter activities.",

    stories: [
      {
        heading: "Favourite Ski Hills",
        text:
          "Big White, Apex and 3 Vallées are some of my favourite ski hills to date. I would love to go skiing in Japan though!"
      },

    ],

    photos: [
      "skiing-1.jpg",
      "skiing-2.jpg",
      "skiing-3.jpg", 
      "skiing-4.jpg"
    ],

    link: null
  },


  /* ---------------------------------------
     PADDLEBOARDING & SWIMMING
     --------------------------------------- */

  water: {
    title: "Paddleboarding & Swimming",

    description:
      "Give me a lake, a sunny afternoon, and a paddleboard, and I'm happy! I love spending time on the water, whether that's swimming, exploring a new lake, or enjoying a relaxing paddle with friends.",

    stories: [
      {
        heading: "Days on the Water",
        text:
          "Some of my favourite summer memories involve paddleboarding, swimming, and spending time outside with friends."
      },
      {
        heading: "Adventures with Toby",
        text:
          "Toby has even joined me on paddleboarding adventures! He's always curious about what's happening around him, making every outing a little more entertaining."
      }
    ],

    photos: [
      "water-1.jpg",
      "water-2.jpg",
      "water-3.jpg", 
      "water-4.jpg", 
      "water-5.jpg"
    ],

    link: null
  },


  /* ---------------------------------------
     MY DOG TOBY
     --------------------------------------- */

  toby: {
    title: "Life with Toby",

    description:
      "Meet Toby, my spirited, affectionate, slightly impatient, and wonderfully goofy black-and-white dog. He's full of personality and always manages to make life a little more entertaining.",

    stories: [
      {
        heading: "Our Adventures",
        text:
          "From paddleboarding and exploring new places to chasing squirrels and collecting sticks, Toby loves being part of the adventure."
      },
      {
        heading: "The Inspiration Behind Toby's Tales",
        text:
          "Toby's personality inspired Toby's Tales, a children's book series about friendship, kindness, and learning little life lessons through the adventures of dogs."
      }
    ],

    photos: [
      "toby-1.jpg",
      "toby-2.jpg",
      "toby-3.jpg", 
      "toby-4.jpg", 
      "toby-5.jpg", 
      "toby-6.jpg"
    ],

    link: {
      href: "html-files/tobys-tales.html",
      text: "Explore Toby's Tales ↗"
    }
  },


  /* ---------------------------------------
     FRIENDS
     --------------------------------------- */

  friends: {
    title: "Making Memories with Friends",

    description:
      "Some of my favourite memories are made with friends. Whether we're travelling, taking pottery classes, spending a day at the beach, or trying something completely new, there's always a story to tell.",

    stories: [
      {
        heading: "Beach Days & Summer Adventures",
        text:
          "Sunny days at the beach, paddleboarding, swimming, and spontaneous outings are some of my favourite ways to spend time together."
      },
      {
        heading: "Creative Days",
        text:
          "I love getting together with friends for pottery classes, craft projects, and other creative activities."
      },
      {
        heading: "Travelling Together",
        text:
          "Travelling with friends is always an adventure, and some of our favourite memories are collected in my travel journal."
      }
    ],

    photos: [
      "friends-1.jpg",
      "friends-2.jpg",
      "friends-3.jpg", 
      "friends-4.jpg"
    ],

    link: {
      href: "html-files/travel.html#england-wales-2026",
      text: "Explore Our Travel Adventures ↗"
    }
  },


  /* ---------------------------------------
     LANGUAGE LEARNING
     --------------------------------------- */

  languages: {
    title: "My Love of Languages",

    description:
      "Languages have always been an important part of my life. Growing up with Dutch and Canadian connections helped spark my interest in different cultures, communication, and language learning.",

    stories: [
      {
        heading: "Languages I Speak",
        text:
          "I speak English, Dutch, French, and Spanish. Each language has given me new ways to connect with people, experience different cultures, and explore the world."
      },
      {
        heading: "My Language Goals",
        text:
          "There's always something new to learn! I'll be adding the languages I'd like to study next, along with my learning goals and progress."
      }
    ],

    photos: [],

    link: {
      href: "html-files/actuel.html#tutoring",
      text: "Explore Tutoring & Language Help ↗"
    }
  }

};


/* =========================================
   10. LANGUAGE PROFICIENCY SETTINGS
   ========================================= */

/*
  Set proficiency levels from 0–100.

  The levels are shown as percentages
  from 0 to 100.
*/

const languages = [
  {
    name: "English",
    level: 100
  },
  {
    name: "Dutch",
    level: 90
  },
  {
    name: "French",
    level: 90
  },
  {
    name: "Spanish",
    level: 50
  }
];


/* =========================================
   11. HOBBY MODAL ELEMENTS
   ========================================= */

const hobbyDialog = document.querySelector("#hobby-dialog");

const modalContent = document.querySelector("#modal-content");

const modalCloseButton = document.querySelector(".dialog-close");


/* =========================================
   12. HELPER: CREATE TEXT ELEMENT
   ========================================= */

function createTextElement(tag, text, className = "") {
  const element = document.createElement(tag);

  element.textContent = text;

  if (className) {
    element.className = className;
  }

  return element;
}


/* =========================================
   13. HELPER: CREATE PHOTO GALLERY
   ========================================= */

function createPhotoGallery(photos, title) {
  const gallery = document.createElement("div");

  gallery.className = "modal-gallery";

  photos.forEach((filename, index) => {
    const image = document.createElement("img");

    image.src = `media/hobbies/${filename}`;

    image.alt = `${title} - Photo ${index + 1}`;

    image.loading = "lazy";

    gallery.appendChild(image);
  });

  return gallery;
}


/* =========================================
   14. HELPER: CREATE STORIES
   ========================================= */

function createStories(stories) {
  const container = document.createElement("div");

  container.className = "modal-stories";

  stories.forEach(story => {
    const storySection = document.createElement("section");

    const heading = createTextElement(
      "h3",
      story.heading
    );

    const paragraph = createTextElement(
      "p",
      story.text
    );

    storySection.appendChild(heading);
    storySection.appendChild(paragraph);

    container.appendChild(storySection);
  });

  return container;
}


/* =========================================
   15. LANGUAGE PROFICIENCY GRAPHIC
   ========================================= */

function createLanguageGraphic() {
  const wrapper = document.createElement("div");

  wrapper.className = "language-section";

  const heading = createTextElement(
    "h3",
    "Languages I Speak"
  );

  wrapper.appendChild(heading);

  const intro = createTextElement(
    "p",
    "A little overview of the languages I speak and my proficiency in each."
  );

  wrapper.appendChild(intro);

  const languageList = document.createElement("div");

  languageList.className = "language-list";

  languages.forEach(language => {
    const row = document.createElement("div");

    row.className = "language-row";

    const label = createTextElement(
      "span",
      language.name
    );

    const bar = document.createElement("div");

    bar.className = "language-bar";

    const fill = document.createElement("span");

    if (language.level === null) {
      fill.style.width = "0%";

      bar.setAttribute(
        "aria-label",
        `${language.name}: proficiency level to be added`
      );
    } else {
      const safeLevel = Math.min(
        100,
        Math.max(0, language.level)
      );

      fill.style.width = `${safeLevel}%`;

      bar.setAttribute(
        "role",
        "progressbar"
      );

      bar.setAttribute(
        "aria-label",
        `${language.name} proficiency`
      );

      bar.setAttribute(
        "aria-valuemin",
        "0"
      );

      bar.setAttribute(
        "aria-valuemax",
        "100"
      );

      bar.setAttribute(
        "aria-valuenow",
        String(safeLevel)
      );
    }

    bar.appendChild(fill);

    row.appendChild(label);
    row.appendChild(bar);

    languageList.appendChild(row);
  });

  wrapper.appendChild(languageList);

  return wrapper;
}


/* =========================================
   16. HELPER: CREATE LINK BUTTON
   ========================================= */

function createModalLink(linkInfo) {
  const link = document.createElement("a");

  link.className = "btn btn-primary";

  link.href = linkInfo.href;

  link.textContent = linkInfo.text;

  link.style.marginTop = "25px";

  return link;
}


/* =========================================
   17. OPEN HOBBY POP-UP
   ========================================= */

function openHobbyModal(type) {
  const info = hobbyContent[type];

  if (!info || !hobbyDialog || !modalContent) {
    return;
  }

  modalContent.replaceChildren();

  // Title
  const title = createTextElement(
    "h2",
    info.title
  );

  title.id = "modal-title";

  modalContent.appendChild(title);

  // Introduction
  const description = createTextElement(
    "p",
    info.description
  );

  modalContent.appendChild(description);

  // Language graphic
  if (type === "languages") {
    modalContent.appendChild(
      createLanguageGraphic()
    );
  }

  // Photo gallery
  if (info.photos && info.photos.length > 0) {
    modalContent.appendChild(
      createPhotoGallery(info.photos, info.title)
    );
  }

  // Stories
  if (info.stories && info.stories.length > 0) {
    modalContent.appendChild(
      createStories(info.stories)
    );
  }

  // Optional link
  if (info.link) {
    modalContent.appendChild(
      createModalLink(info.link)
    );
  }

  hobbyDialog.showModal();
  hobbyDialog.scrollTop = 0;
}


/* =========================================
   18. HOBBY BUTTON EVENT LISTENERS
   ========================================= */

document.querySelectorAll("[data-modal]").forEach(button => {
  button.addEventListener("click", () => {
    const modalType = button.dataset.modal;

    openHobbyModal(modalType);
  });
});


/* =========================================
   19. CLOSE HOBBY POP-UP
   ========================================= */

modalCloseButton?.addEventListener("click", () => {
  hobbyDialog?.close();
});


/* =========================================
   20. CLICK OUTSIDE TO CLOSE HOBBY POP-UP
   ========================================= */

hobbyDialog?.addEventListener("click", event => {
  if (event.target === hobbyDialog) {
    hobbyDialog.close();
  }
});


/* =========================================
   21. INTERNAL ANCHOR LINKS
   ========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: reducedMotion.matches ? "instant" : "smooth",
      block: "start"
    });

    history.pushState(null, "", targetId);
  });
});


/* =========================================
   22. WORK EXPERIENCE POP-UP CONTENT
   ========================================= */

/*
  HOW TO EDIT:

  Each work experience entry contains:
  - title
  - organization
  - dates
  - description

  Replace the description placeholders
  with your actual responsibilities,
  projects, and accomplishments.

  The role titles, organizations, and dates
  match the updated HTML.
*/

const workExperience = {

  /* ---------------------------------------
     PROGRAM ADMINISTRATOR
     --------------------------------------- */

  "program-admin": {
    title:
      "Program Administrator (Indigenous Language Revitalization & Arts)",

    organization:
      "Continuing Studies, University of Victoria",

    dates:
      "September 2025 – Present",

    description:
      "More details coming soon"
  },


  /* ---------------------------------------
     COMMUNICATIONS & ADMINISTRATIVE ASSISTANT
     --------------------------------------- */

  "communications-admin": {
    title:
      "Communications & Administrative Assistant",

    organization:
      "School of Languages, Linguistics and Cultures, University of Victoria",

    dates:
      "July 2024 – September 2025",

    description:
      "More details coming soon."
  },


  /* ---------------------------------------
     PROJECT COORDINATOR
     --------------------------------------- */

  "project-coordinator": {
    title:
      "Project Coordinator",

    organization:
      "DECODE Knowledge Project (UNESCO Chair CBRSRHE), University of Victoria",

    dates:
      "January 2025 – May 2025",

    description:
      "More details coming soon."
  },


  /* ---------------------------------------
     COMMUNICATIONS ASSISTANT
     --------------------------------------- */

  "communications-assistant": {
    title:
      "Communications Assistant",

    organization:
      "Centre for Global Studies, University of Victoria",

    dates:
      "September 2020 – June 2023",

    description:
      "More details coming soon."
  },


  /* ---------------------------------------
     RESEARCH ASSISTANT
     --------------------------------------- */

  "research-assistant": {
    title:
      "Research Assistant",

    organization:
      "Borders in Globalization (Jean Monnet Network), University of Victoria",

    dates:
      "May 2022 – August 2022",

    description:
      "More details coming soon."
  }

};


/* =========================================
   23. WORK EXPERIENCE MODAL ELEMENTS
   ========================================= */

const workDialog = document.querySelector("#work-dialog");

const workModalContent = document.querySelector(
  "#work-modal-content"
);

const workCloseButton = document.querySelector(
  ".work-dialog-close"
);


/* =========================================
   24. OPEN WORK EXPERIENCE POP-UP
   ========================================= */

function openWorkModal(workId) {
  const job = workExperience[workId];

  if (!job || !workDialog || !workModalContent) {
    return;
  }

  // Clear previous content
  workModalContent.replaceChildren();

  // Job title
  const title = document.createElement("h2");

  title.id = "work-modal-title";
  title.textContent = job.title;

  // Organization
  const organization = document.createElement("p");

  organization.className = "work-modal-organization";
  organization.textContent = job.organization;

  // Employment dates
  const dates = document.createElement("p");

  dates.className = "work-modal-date";
  dates.textContent = job.dates;

  // Job description
  const description = document.createElement("p");

  description.className = "work-modal-description";
  description.textContent = job.description;

  // Insert content
  workModalContent.append(
    title,
    organization,
    dates,
    description
  );

  // Open pop-up
  workDialog.showModal();

  // Scroll to top
  workDialog.scrollTop = 0;
}


/* =========================================
   25. WORK EXPERIENCE MORE BUTTONS
   ========================================= */

document.querySelectorAll("[data-work]").forEach(button => {
  button.addEventListener("click", () => {
    const workId = button.dataset.work;

    openWorkModal(workId);
  });
});


/* =========================================
   26. CLOSE WORK EXPERIENCE POP-UP
   ========================================= */

workCloseButton?.addEventListener("click", () => {
  workDialog?.close();
});


/* =========================================
   27. CLICK OUTSIDE TO CLOSE WORK POP-UP
   ========================================= */

workDialog?.addEventListener("click", event => {
  if (event.target === workDialog) {
    workDialog.close();
  }
});


/* =========================================
   28. INITIALIZE WEBSITE
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  updateCarouselButtons();
});


/* =========================================
   END OF MAIN JAVASCRIPT
   ========================================= */

/* =========================================
   STAY IN TOUCH — SOCIAL ACCOUNT POP-UPS
   ========================================= */
const socialAccounts = {
  instagram: {
    title: "Instagram",
    accounts: [
      ["Personal", "@rowanlsalverda", "https://www.instagram.com/rowanlsalverda/"],
      ["Palette Studio", "@palette.studio.pottery", "https://www.instagram.com/palette.studio.pottery/"],
      ["Toby's Tales", "@toby.s_tales", "https://www.instagram.com/toby.s_tales/"]
    ]
  },
  email: {
    title: "Email",
    accounts: [
      ["General inquiries", "contact@rowanlsalverda.ca"],
      ["Palette Studio", "palette@rowanlsalverda.ca"],
      ["Toby's Tales", "tobys.tales@rowanlsalverda.ca"],
      ["Web Design", "webdesign@rowanlsalverda.ca"],
      ["Actuel — Tutoring & Translation", "actuel@rowanlsalverda.ca"]
    ]
  }
};
const socialDialog = document.querySelector("#social-dialog");
const socialTitle = document.querySelector("#social-dialog-title");
const socialList = document.querySelector("#social-account-list");

document.querySelectorAll("[data-social]").forEach(button => {
  button.addEventListener("click", () => {
    const info = socialAccounts[button.dataset.social];
    if (!info || !socialDialog || !socialTitle || !socialList) return;
    socialTitle.textContent = info.title;
    socialList.replaceChildren();
    info.accounts.forEach(([label, address, url]) => {
      const link = document.createElement("a");
      link.className = "social-account";
      link.href = url || `mailto:${address}`;
      if (url) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      const details = document.createElement("span");
      details.append(createTextElement("strong", label), createTextElement("small", address));
      const arrow = createTextElement("span", "↗");
      arrow.setAttribute("aria-hidden", "true");
      link.append(details, arrow);
      socialList.appendChild(link);
    });
    socialDialog.showModal();
    socialDialog.scrollTop = 0;
  });
});
socialDialog?.querySelector(".social-close")?.addEventListener("click", () => socialDialog.close());
socialDialog?.addEventListener("click", event => {
  if (event.target === socialDialog) socialDialog.close();
});