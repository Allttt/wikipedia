
const searchInput = document.getElementById("searchInput");
const characterCards = document.querySelectorAll(".character-card");
const noResults = document.getElementById("noResults");
const entryCount = document.getElementById("entryCount");

searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    let visibleCount = 0;

    characterCards.forEach(function (card) {

        const characterName = card.dataset.name;

        if (characterName.includes(searchValue)) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";

    entryCount.textContent =
        String(visibleCount).padStart(2, "0") +
        " ENTRIES";

});
