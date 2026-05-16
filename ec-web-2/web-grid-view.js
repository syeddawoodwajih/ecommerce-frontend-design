// web-listing.js - E-commerce Listing Page Interactivity

// Sample product data
const allProducts = [
  {
    id: 1,
    title: "Canon Camera EOS 2000, Black 10x zoom",
    price: 998.00,
    originalPrice: 1128.00,
    rating: 7.5,
    orders: 154,
    image: "./assets/1.jpg",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    category: "Mobile accessory",
    brand: "Canon"
  },
  {
    id: 2,
    title: "GoPro HERO 4K Action Camera - Black",
    price: 998.00,
    originalPrice: null,
    rating: 7.5,
    orders: 154,
    image: "./assets/3.jpg",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
    category: "Electronics",
    brand: "GoPro"
  },
  {
    id: 3,
    title: "GoPro HERO 4K Action Camera - Black",
    price: 998.00,
    originalPrice: null,
    rating: 7.5,
    orders: 154,
    image: "./assets/2.jpg",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
    category: "Electronics",
    brand: "GoPro"
  },
  {
    id: 4,
    title: "GoPro HERO 4K Action Camera - Black",
    price: 998.00,
    originalPrice: null,
    rating: 7.5,
    orders: 154,
    image: "./assets/7.jpg",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
    category: "Smartphones",
    brand: "Apple"
  },
  {
    id: 5,
    title: "GoPro HERO 4K Action Camera - Black",
    price: 998.00,
    originalPrice: 1128.00,
    rating: 7.5,
    orders: 154,
    image: "./assets/8.jpg",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
    category: "Modern tech",
    brand: "Samsung"
  },
  {
    id: 6,
    title: "GoPro HERO 4K Action Camera - Black",
    price: 998.00,
    originalPrice: null,
    rating: 7.5,
    orders: 154,
    image: "./assets/9.jpg",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
    category: "Mobile accessory",
    brand: "Apple"
  }
];

// Wishlist array
let wishlist = [];

// Current filters
let currentFilters = {
  category: [],
  brand: [],
  features: [],
  condition: "Any",
  minPrice: 0,
  maxPrice: 10000,
  ratings: [],
  verifiedOnly: false
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeEventListeners();
  renderProducts(allProducts);
});

// Initialize all event listeners
function initializeEventListeners() {
  // Category filter
  document.querySelectorAll('.sidebar-section ul li:not(.see-all)').forEach(item => {
    item.addEventListener('click', (e) => {
      toggleCategory(item.textContent);
    });
  });

  // Brand checkboxes
  document.querySelectorAll('.sidebar-section:nth-child(2) label input').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      updateFilters();
    });
  });

  // Features checkboxes
  document.querySelectorAll('.sidebar-section:nth-child(3) label input').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      updateFilters();
    });
  });

  // Condition radio buttons
  document.querySelectorAll('input[name="condition"]').forEach(radio => {
    radio.addEventListener('change', () => {
      updateFilters();
    });
  });

  // Dual range slider
  const minSlider = document.getElementById('minSlider');
  const maxSlider = document.getElementById('maxSlider');
  const minInput = document.getElementById('minPrice');
  const maxInput = document.getElementById('maxPrice');
  const priceDisplay = document.getElementById('priceDisplay');

  if (minSlider && maxSlider) {
    minSlider.addEventListener('input', () => {
      if (parseInt(minSlider.value) > parseInt(maxSlider.value)) {
        minSlider.value = maxSlider.value;
      }
      minInput.value = minSlider.value;
      updatePriceDisplay();
      currentFilters.minPrice = parseInt(minSlider.value);
      updateFilters();
    });

    maxSlider.addEventListener('input', () => {
      if (parseInt(maxSlider.value) < parseInt(minSlider.value)) {
        maxSlider.value = minSlider.value;
      }
      maxInput.value = maxSlider.value;
      updatePriceDisplay();
      currentFilters.maxPrice = parseInt(maxSlider.value);
      updateFilters();
    });

    minInput.addEventListener('change', () => {
      const val = parseInt(minInput.value) || 0;
      if (val >= 0 && val <= 10000) {
        minSlider.value = val;
        updatePriceDisplay();
        currentFilters.minPrice = val;
        updateFilters();
      }
    });

    maxInput.addEventListener('change', () => {
      const val = parseInt(maxInput.value) || 10000;
      if (val >= 0 && val <= 10000) {
        maxSlider.value = val;
        updatePriceDisplay();
        currentFilters.maxPrice = val;
        updateFilters();
      }
    });
  }

  function updatePriceDisplay() {
    if (priceDisplay) {
      priceDisplay.textContent = `$${minSlider.value} - $${maxSlider.value}`;
    }
  }

  document.querySelector('.apply-btn').addEventListener('click', () => {
    currentFilters.minPrice = parseInt(minSlider.value) || 0;
    currentFilters.maxPrice = parseInt(maxSlider.value) || 10000;
    updateFilters();
  });

  // Verified only
  document.querySelector('.verified input').addEventListener('change', (e) => {
    currentFilters.verifiedOnly = e.target.checked;
    updateFilters();
  });

  // Search functionality
  document.querySelector('.search-area button').addEventListener('click', () => {
    const searchTerm = document.querySelector('.search-area input').value.toLowerCase();
    const filtered = allProducts.filter(product => 
      product.title.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
  });

  // Rating checkboxes
  document.querySelectorAll('.sidebar-section:nth-child(6) label input').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      updateFilters();
    });
  });

  // Wishlist buttons
  updateWishlistButtons();

  // Pagination
  document.querySelectorAll('.pagination button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (!e.target.textContent.includes('❮') && !e.target.textContent.includes('❯')) {
        document.querySelectorAll('.pagination button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
      }
    });
  });

  // View toggle
  document.querySelectorAll('.view-icons button').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      toggleViewMode(index);
    });
  });
}

// Toggle category selection
function toggleCategory(categoryName) {
  const index = currentFilters.category.indexOf(categoryName);
  if (index > -1) {
    currentFilters.category.splice(index, 1);
  } else {
    currentFilters.category.push(categoryName);
  }
  updateFilters();
}

// Update filters and re-render products
function updateFilters() {
  let filtered = [...allProducts];

  // Category filter
  if (currentFilters.category.length > 0) {
    filtered = filtered.filter(p => currentFilters.category.includes(p.category));
  }

  // Brand filter
  const selectedBrands = Array.from(document.querySelectorAll('.sidebar-section:nth-child(2) label input:checked'))
    .map(cb => cb.nextElementSibling.textContent);
  if (selectedBrands.length > 0) {
    filtered = filtered.filter(p => selectedBrands.includes(p.brand));
  }

  // Price filter
  filtered = filtered.filter(p => p.price >= currentFilters.minPrice && p.price <= currentFilters.maxPrice);

  renderProducts(filtered);
}

// Render products
function renderProducts(products) {
  const productList = document.querySelector('.product-list');
  productList.innerHTML = '';

  if (products.length === 0) {
    productList.innerHTML = '<p style="text-align: center; padding: 40px; color: #8b96a5;">No products found</p>';
    return;
  }

  products.forEach(product => {
    const isWishlisted = wishlist.includes(product.id);
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const originalPrice = product.originalPrice ? `<span class="old-price">$${product.originalPrice.toFixed(2)}</span>` : '';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">

      <div class="product-info">
        <h3>${product.title}</h3>

        <div class="price-row">
          <h2>$${product.price.toFixed(2)}</h2>
          ${originalPrice}
        </div>

        <div class="rating">
          ⭐⭐⭐⭐⭐
          <span>${product.rating}</span>
          <span class="gray">${product.orders} orders</span>
          <span class="green">Free Shipping</span>
        </div>

        <p>${product.description}</p>

        <a href="#">View details</a>
      </div>

      <button class="wishlist ${isWishlisted ? 'active' : ''}" data-product-id="${product.id}">
        <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
      </button>
    `;

    productList.appendChild(card);

    // Add wishlist listener
    card.querySelector('.wishlist').addEventListener('click', (e) => {
      e.preventDefault();
      toggleWishlist(product.id);
    });
  });

  updateWishlistButtons();
}

// Toggle wishlist
function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }
  
  // Re-render current products to update heart icons
  const productList = document.querySelector('.product-list');
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    const btn = card.querySelector('.wishlist');
    const productId = btn.dataset.productId;
    const isWishlisted = wishlist.includes(parseInt(productId));
    
    btn.classList.toggle('active', isWishlisted);
    const icon = btn.querySelector('i');
    icon.className = `fa-${isWishlisted ? 'solid' : 'regular'} fa-heart`;
  });
}

// Update wishlist buttons styling
function updateWishlistButtons() {
  document.querySelectorAll('.wishlist').forEach(btn => {
    const productId = parseInt(btn.dataset.productId);
    if (wishlist.includes(productId)) {
      btn.classList.add('active');
    }
  });
}

// Toggle view mode (grid/list)
function toggleViewMode(index) {
  const buttons = document.querySelectorAll('.view-icons button');
  buttons.forEach(btn => btn.style.background = '#fff');
  buttons[index].style.background = '#eff2f4';

  const productList = document.querySelector('.product-list');
  if (index === 1) {
    // List view
    productList.style.display = 'flex';
    productList.style.flexDirection = 'column';
  } else {
    // Grid view
    productList.style.display = 'grid';
    productList.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
  }
}

// Add CSS for wishlist active state
const style = document.createElement('style');
style.textContent = `
  .wishlist.active {
    background: #fff0f0;
    color: #ff1744;
  }
  
  .wishlist.active i {
    color: #ff1744;
  }
  
  .sidebar-section ul li {
    cursor: pointer;
    transition: color 0.3s;
  }
  
  .sidebar-section ul li:hover {
    color: #0d6efd;
  }
`;
document.head.appendChild(style);

// Custom Select Dropdown Functionality
document.addEventListener('DOMContentLoaded', function() {
  const countryBtn = document.getElementById('countryBtn');
  const countryMenu = document.getElementById('countryMenu');
  const options = document.querySelectorAll('.dropdown-menu .option');

  if (countryBtn && countryMenu) {
    // Set first option as selected by default
    if (options.length > 0) {
      options[0].classList.add('selected');
    }

    // Toggle dropdown on button click
    countryBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = countryMenu.classList.toggle('active');
      
      // Rotate chevron icon
      const icon = countryBtn.querySelector('i');
      if (icon) {
        icon.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    });

    // Handle option selection
    options.forEach(option => {
      option.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Update button flag
        const flagImg = this.querySelector('.flag-icon').cloneNode(true);
        const flagContainer = countryBtn.querySelector('.flag-icon');
        if (flagContainer) {
          flagContainer.replaceWith(flagImg);
        }
        
        // Update selected option styling
        options.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        
        // Close dropdown
        countryMenu.classList.remove('active');
        const icon = countryBtn.querySelector('i');
        if (icon) {
          icon.style.transform = 'rotate(0deg)';
        }
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.custom-select')) {
        countryMenu.classList.remove('active');
        const icon = countryBtn.querySelector('i');
        if (icon) {
          icon.style.transform = 'rotate(0deg)';
        }
      }
    });
  }
});
