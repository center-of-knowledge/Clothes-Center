document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("productList"); // For Home page
  const cartList = document.getElementById("cartList");       // For Buy Now page
  const cartTotal = document.getElementById("cartTotal");     // Total Price (Buy Now page)

  /**
   * HOME PAGE: Fetch and display products from API
   */
  if (productList) {
    fetch("https://fakestoreapi.com/products?limit=6")
      .then(res => res.json())
      .then(data => {
        data.forEach(product => {
          const div = document.createElement("div");
          div.className = "bg-white p-4 shadow rounded text-center hover:shadow-lg transition";
          div.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="h-40 mx-auto mb-3 object-contain">
            <h3 class="font-bold text-lg">${product.title}</h3>
            <p class="text-gray-600 mb-2">$${product.price}</p>
            <button class="bg-green-600 text-white px-4 py-2 mt-2 rounded addToCartBtn" 
                    data-id="${product.id}" 
                    data-title="${product.title}" 
                    data-price="${product.price}" 
                    data-image="${product.image}">
              Add to Cart
            </button>
          `;
          productList.appendChild(div);
        });

        // Add to Cart button logic
        document.querySelectorAll(".addToCartBtn").forEach(btn => {
          btn.addEventListener("click", (e) => {
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            const item = {
              id: e.target.dataset.id,
              title: e.target.dataset.title,
              price: parseFloat(e.target.dataset.price),
              image: e.target.dataset.image
            };
            cart.push(item);
            localStorage.setItem("cart", JSON.stringify(cart));
            alert("Added to Cart!");
          });
        });
      })
      .catch(err => {
        console.error("Error fetching products:", err);
        productList.innerHTML = "<p class='text-red-600'>Failed to load products.</p>";
      });
  }

  /**
   * BUY NOW PAGE: Display cart from localStorage
   */
  if (cartList) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    if (cart.length === 0) {
      // Empty cart animation
      cartList.innerHTML = `
        <div class="empty-animation"></div>
        <p class="text-center text-gray-600 mt-2">Your cart is empty.</p>
      `;
    } else {
      cart.forEach(item => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "bg-white p-4 shadow rounded text-center hover:shadow-lg transition";
        div.innerHTML = `
          <img src="${item.image}" alt="${item.title}" class="h-32 mx-auto mb-3 object-contain">
          <h3 class="font-bold text-lg">${item.title}</h3>
          <p class="text-green-700 font-semibold">$${item.price.toFixed(2)}</p>
        `;
        cartList.appendChild(div);
      });
    }

    if (cartTotal) {
      cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    }

    // Checkout button
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        alert("Checkout complete!");
        localStorage.removeItem("cart");
        location.reload();
      });
    }
  }
});
