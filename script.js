 
/* =================================
   InstaVibez - Main JavaScript
================================= */

document.addEventListener("DOMContentLoaded", function () {

  // Automatic Copyright Year
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Explore Our Tools - No Duplicate Cards
  const track = document.querySelector(".tools-track");

  if (track) {
    const originalCards = Array.from(
      track.querySelectorAll(":scope > .tool-card")
    );

     // Live Search - Tools + Community Bio Cards
    const searchInput = document.getElementById("toolSearch");
    const clearButton = document.getElementById("clearToolSearch");
    const noResults = document.getElementById("noToolResults");

    const bioCards = Array.from(
      document.querySelectorAll(".community-bio-card")
    );

    if (searchInput && clearButton && noResults) {

      function searchTools() {
        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        originalCards.forEach(function (card) {
          const matches = card.textContent.toLowerCase().includes(searchText);
          card.style.display = matches ? "" : "none";
          if (matches) visibleCount++;
        });

        bioCards.forEach(function (card) {
          const matches = card.textContent.toLowerCase().includes(searchText);
          card.style.display = matches ? "" : "none";
          if (matches) visibleCount++;
        });

        noResults.style.display =
          visibleCount === 0 ? "block" : "none";
      }

      searchInput.addEventListener("input", searchTools);

      clearButton.addEventListener("click", function () {
        searchInput.value = "";
        searchTools();
        searchInput.focus();
      });

      searchTools();
    }
  }

});


// Quick Explore - Drag Without Blocking Links
document.addEventListener("DOMContentLoaded", function () {

  const box = document.querySelector(".mini-tools-marquee");
  if (!box) return;

  let isDown = false;
  let startX = 0;
  let startScroll = 0;
  let moved = false;

  box.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch" || e.button !== 0) return;

    isDown = true;
    moved = false;
    startX = e.clientX;
    startScroll = box.scrollLeft;
    box.classList.add("dragging");
  });

  window.addEventListener("pointermove", function (e) {
    if (!isDown) return;

    const distance = e.clientX - startX;

    if (Math.abs(distance) > 5) moved = true;

    if (moved) {
      box.scrollLeft = startScroll - distance;
    }
  });

  window.addEventListener("pointerup", function () {
    if (!isDown) return;

    isDown = false;
    box.classList.remove("dragging");

    if (moved) {
      box.dataset.dragged = "true";

      setTimeout(function () {
        delete box.dataset.dragged;
      }, 100);
    }
  });

  box.addEventListener("click", function (e) {
    if (box.dataset.dragged === "true") {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

});
