  // DARK MODE
  document.getElementById("darkBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  // SEARCH FILTER
  const searchInput = document.getElementById("searchInput");
  const cards = document.querySelectorAll(".card");

  searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    cards.forEach(card => {
      const title = card.querySelector("h3").innerText.toLowerCase();
      card.style.display = title.includes(query) ? "block" : "none";
    });
  });