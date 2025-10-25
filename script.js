///Fetch all the products from the API
async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Display products in the product grid
function displayProducts(products) {
  const productGrid = document.getElementById("productGrid");
  productGrid.innerHTML = ""; // Clear existing products

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className =
      "product-card border border-gray-200 p-4 rounded-lg shadow hover:shadow-xl transition duration-300";
    productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="w-full h-48 object-contain mb-4">
            <h3 class="text-lg font-semibold mb-2 truncate max-w-60">${product.title}</h3>
            <p class="text-gray-700 mb-2">$${product.price}</p>
            <p class="text-sm text-gray-600">${product.category}</p>
        `;
    productGrid.appendChild(productCard);
  });
}

// Filter products by category
function filterByCategory(products, category) {
  if (category === "all") {
    return products;
  }
  return products.filter(
    (product) => product.category.trim() === category.trim()
  );
}

// Search products by title
function searchProducts(products, query) {
  return products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );
}

// Initialize the store
async function initStore() {
  const products = await fetchProducts();
  displayProducts(products);

  // Category filter buttons
  const categoryButtons = document.querySelectorAll(".category-button");
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.getAttribute("data-category");
      const filteredProducts = filterByCategory(products, category);
      displayProducts(filteredProducts);
    });
  });

  // Search functionality
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => {
    const query = searchInput.value;
    const searchedProducts = searchProducts(products, query);
    displayProducts(searchedProducts);
  });
}

// Navbar scroll effect
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    });

    // Toggle mobile menu
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    let menuOpen = false;
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      menuOpen = !menuOpen;
      menuBtn.setAttribute("name", menuOpen ? "close-outline" : "reorder-three-outline");
    });

// Call the init function to set up the store
initStore();
