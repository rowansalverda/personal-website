/* =========================================
   TOBY'S TALES — JAVASCRIPT
   File: js-files/tobys-tales.js

   Works alongside the main.js file.

   Features:
   - Interactive book language selection
   - Book cover image switching
   - Active language button styling
   - Selected language label updates
   - Desktop hover support
   - Mobile click/tap language selection
   - Toby video plays on hover
   - Toby video pauses when mouse leaves
   - Toby video loops continuously
   ========================================= */


document.addEventListener("DOMContentLoaded", function () {


  /* =========================================
     1. LANGUAGE SELECTION GROUPS
     ========================================= */

  const languageGroups = document.querySelectorAll(
    ".language-options"
  );


  /* =========================================
     2. INITIALIZE EACH BOOK
     ========================================= */

  languageGroups.forEach(function (group) {

    // Find the book cover and language label.

    const coverId = group.dataset.cover;
    const labelId = group.dataset.label;

    const cover = document.getElementById(coverId);
    const label = document.getElementById(labelId);

    const buttons = group.querySelectorAll(
      ".language-button"
    );

    // Skip incomplete groups to avoid errors.

    if (!cover || !label || buttons.length === 0) {
      return;
    }


    /* =========================================
       3. CHANGE BOOK COVER
       ========================================= */

    let coverRequestId = 0;

    function changeBookCover(button) {

      const imagePath = button.dataset.image;
      const language = button.dataset.language;

      if (!imagePath || !language) {
        return;
      }

      // Avoid restarting the transition if
      // the selected language is already active.

      if (
        button.classList.contains("active") &&
        cover.getAttribute("src") === imagePath
      ) {
        return;
      }

      // Prevent slower image loads from
      // overwriting a newer selection.

      const requestId = ++coverRequestId;


      /* =====================================
         FADE OUT CURRENT COVER
         ===================================== */

      cover.classList.add("changing");


      /* =====================================
         PRELOAD NEW COVER IMAGE
         ===================================== */

      const newImage = new Image();

      newImage.onload = function () {

        if (requestId !== coverRequestId) {
          return;
        }

        // Update the book cover.

        cover.src = imagePath;

        cover.alt =
          language +
          " cover of " +
          (
            coverId === "book1Cover"
              ? "Don't Judge a Dog by Its Collar"
              : "The Ball Is in Your Paws"
          );

        // Remove the fade effect.

        cover.classList.remove("changing");

      };


      newImage.onerror = function () {

        if (requestId !== coverRequestId) {
          return;
        }

        // Keep the existing cover if
        // the requested image cannot load.

        cover.classList.remove("changing");

        console.warn(
          "Toby's Tales: Could not load image:",
          imagePath
        );

      };

      newImage.src = imagePath;


      /* =====================================
         UPDATE SELECTED LANGUAGE LABEL
         ===================================== */

      label.replaceChildren(
        document.createTextNode("Showing: ")
      );

      const languageName = document.createElement(
        "strong"
      );

      languageName.textContent = language;

      label.appendChild(languageName);


      /* =====================================
         UPDATE ACTIVE BUTTON
         ===================================== */

      buttons.forEach(function (otherButton) {

        otherButton.classList.remove("active");

        otherButton.setAttribute(
          "aria-pressed",
          "false"
        );

      });

      button.classList.add("active");

      button.setAttribute(
        "aria-pressed",
        "true"
      );

    }


    /* =========================================
       4. LANGUAGE BUTTON EVENTS
       ========================================= */

    buttons.forEach(function (button) {


      /* =====================================
         DESKTOP HOVER
         ===================================== */

      button.addEventListener(
        "mouseenter",
        function () {

          changeBookCover(button);

        }
      );


      /* =====================================
         CLICK / MOBILE TAP
         ===================================== */

      button.addEventListener(
        "click",
        function () {

          changeBookCover(button);

        }
      );

      // Buttons already support Enter and
      // Space for keyboard accessibility.

    });


    /* =========================================
       5. INITIAL SELECTED LANGUAGE
       ========================================= */

    const activeButton =
      group.querySelector(".language-button.active") ||
      buttons[0];

    buttons.forEach(function (button) {

      const isActive = button === activeButton;

      button.classList.toggle(
        "active",
        isActive
      );

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

  });



  /* =========================================
     6. TOBY HERO VIDEO — HOVER TO PLAY
     ========================================= */

  const tobyHeroVideo = document.getElementById(
    "tobyHeroVideo"
  );

  if (tobyHeroVideo) {

    const videoContainer = tobyHeroVideo.closest(
      ".toby-hero-art"
    );

    // Keep the video muted and looping.

    tobyHeroVideo.muted = true;
    tobyHeroVideo.loop = true;

    // Start paused.

    tobyHeroVideo.pause();


    /* =====================================
       7. PLAY VIDEO ON HOVER
       ===================================== */

    if (videoContainer) {

      videoContainer.addEventListener(
        "mouseenter",
        function () {

          const playPromise = tobyHeroVideo.play();

          if (
            playPromise &&
            typeof playPromise.catch === "function"
          ) {

            playPromise.catch(function () {

              // Some browsers may block
              // automatic video playback.

            });

          }

        }
      );


      /* =====================================
         8. PAUSE VIDEO WHEN MOUSE LEAVES
         ===================================== */

      videoContainer.addEventListener(
        "mouseleave",
        function () {

          tobyHeroVideo.pause();

        }
      );

    }


    /* =====================================
       9. PAUSE WHEN TAB IS HIDDEN
       ===================================== */

    document.addEventListener(
      "visibilitychange",
      function () {

        if (document.hidden) {

          tobyHeroVideo.pause();

        }

      }
    );


    /* =====================================
       10. PAUSE WHEN PAGE IS LEFT
       ===================================== */

    window.addEventListener(
      "pagehide",
      function () {

        tobyHeroVideo.pause();

      }
    );

  }


});


/* =========================================
   END OF TOBY'S TALES JAVASCRIPT
   ========================================= */