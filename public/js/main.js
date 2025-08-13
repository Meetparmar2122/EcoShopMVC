document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("products-container");

  fetch("/api/products")
    .then(res => res.json())
    .then(products => {
      if (!products.length) {
        container.innerHTML = "<p>No products found.</p>";
        return;
      }

      products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
          <h3>${product.name}</h3>
          <p>${product.description || "No description"}</p>
          <p class="price">$${product.price}</p>
          <button class="add-to-cart">Add to Cart</button>
        `;

        container.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Error fetching products:", err);
      container.innerHTML = "<p>Error loading products.</p>";
    });
});
