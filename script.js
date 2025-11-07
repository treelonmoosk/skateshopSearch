const products = [
  { name: "Classic Deck", description: "Maple wood deck", image: "skatedeck.jpg" },
  { name: "Street Wheels", description: "Set of 4 urethane wheels for street skating", image: "skatewheels.webp" },
  { name: "Pro Bearings", description: "High-speed ABEC-9 bearings", image: "skatebearings.webp" },
  { name: "Skate Shoes", description: "Durable grip shoes for skating", image: "skateshoes.jpg" },
  { name: "Helmet", description: "Protective gear for safe skating", image: "skatehelmet.jpg" },
];

const inventorySection = document.getElementById("inventory");
const searchBar = document.getElementById("searchBar");

function displayProducts(filteredProducts) {
  inventorySection.innerHTML = "";
  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
    `;
    inventorySection.appendChild(card);
  });
}

searchBar.addEventListener("input", () => {
  const keyword = searchBar.value.toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(keyword) ||
    product.description.toLowerCase().includes(keyword)
  );
  displayProducts(filtered);
});

// Initial display
displayProducts(products);