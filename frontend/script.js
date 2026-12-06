
const API_URL = "https://coffee-rating-application-bvly.onrender.com/api/coffees";

const coffeeContainer = document.getElementById("coffeeContainer");
const searchInput = document.getElementById("searchInput");
const leaderboard = document.getElementById("leaderboard");

let coffees = [];

const coffeeImages = [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500",
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500",
    "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500",
    "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500"
];


async function loadCoffees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load coffees");
        }

        coffees = await response.json();

        displayCoffees(coffees);
        displayLeaderboard(coffees);

    } catch (error) {
        coffeeContainer.innerHTML =
            "<p>Unable to load coffees. Please check the backend.</p>";

        console.error(error);
    }
}

function displayCoffees(data) {
    coffeeContainer.innerHTML = "";

    if (data.length === 0) {
        coffeeContainer.innerHTML = "<p>No coffees found.</p>";
        return;
    }

    data.forEach(coffee => {
        const imageUrl = coffeeImages[coffee.id % coffeeImages.length];
        const card = document.createElement("div");
        card.className = "coffee-card";

        card.innerHTML = `
 <img
    class="coffee-image"
    src="${imageUrl}"
    alt="${coffee.name}"
>
            <h3>${coffee.name}</h3>
            <p><strong>Origin:</strong> ${coffee.origin}</p>
            <p><strong>Roast:</strong> ${coffee.roast}</p>
            <p class="rating">⭐ ${Number(coffee.rating).toFixed(1)} / 5</p>
            <p>👥 ${coffee.votes} votes</p>
            <button class="vote-btn" data-id="${coffee.id}">
                Vote for this Coffee
            </button>
        `;

        coffeeContainer.appendChild(card);
    });
}

function displayLeaderboard(data) {
    const topCoffees = [...data]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    leaderboard.innerHTML = "";

    topCoffees.forEach((coffee, index) => {
        const item = document.createElement("div");
        item.className = "leaderboard-item";

        item.innerHTML = `
            <strong>${index + 1}. ${coffee.name}</strong>
            <span>⭐ ${Number(coffee.rating).toFixed(1)} (${coffee.votes} votes)</span>
        `;

        leaderboard.appendChild(item);
    });
}

// Search coffees
searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();

    const filtered = coffees.filter(coffee =>
        coffee.name.toLowerCase().includes(searchTerm) ||
        coffee.origin.toLowerCase().includes(searchTerm) ||
        coffee.roast.toLowerCase().includes(searchTerm)
    );

    displayCoffees(filtered);
});

// Vote for coffee
coffeeContainer.addEventListener("click", async (event) => {
    if (!event.target.classList.contains("vote-btn")) return;

    const coffeeId = event.target.dataset.id;
    const button = event.target;

    button.disabled = true;
    button.textContent = "Submitting...";

    try {
        const response = await fetch(
            `${API_URL}/${coffeeId}/vote`,
            { method: "POST" }
        );

        if (!response.ok) {
            throw new Error("Voting failed");
        }

        await loadCoffees();

    } catch (error) {
        alert("Unable to submit vote. Please try again.");
        console.error(error);
        button.disabled = false;
        button.textContent = "Vote for this Coffee";
    }
});

// Initial loading
loadCoffees();
