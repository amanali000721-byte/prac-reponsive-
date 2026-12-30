// Global Variables
const WHOLSALE_NUMBER = "923001234567"; // Apna WhatsApp Number Yahan Type Karein
let products = [];
let cart = [];
let currentPage = 1;
const itemsPerPage = 12;
let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";

// 1. Programmatically Generate 200 Products
function generate200Products() {
  products = [];
  const categories = [
    {
      name: "Fabrics",
      cities: ["Faisalabad", "Lahore"],
      baseSku: "FAB",
      color: "065f46",
    },
    {
      name: "Electronics",
      cities: ["Karachi", "Lahore"],
      baseSku: "ELE",
      color: "1e3a8a",
    },
    {
      name: "Home & Kitchen",
      cities: ["Gujranwala", "Wazirabad"],
      baseSku: "HK",
      color: "9a3412",
    },
    {
      name: "Beauty & Care",
      cities: ["Karachi", "Lahore"],
      baseSku: "BC",
      color: "831843",
    },
    {
      name: "Leather & Bags",
      cities: ["Sialkot", "Lahore"],
      baseSku: "LTH",
      color: "78350f",
    },
  ];

  const itemTemplates = {
    Fabrics: [
      "Unstitched 3-Piece Lawn",
      "Cotton Suit Bundle",
      "Embroidered Chiffon",
      "Printed Kurti Fabric",
      "Wash & Wear Men Suits",
    ],
    Electronics: [
      "Fast Charging Data Cable",
      "TWS Wireless Earbuds",
      "10000mAh Powerbank",
      "Smartwatch Series 8",
      "LED Desk Lamp",
    ],
    "Home & Kitchen": [
      "Non-Stick Cookware Set",
      "Stainless Steel Cutlery",
      "Microfiber Bed Sheet Set",
      "Electric Spice Grinder",
      "Thermal Flask Bottle",
    ],
    "Beauty & Care": [
      "Organic Serum Bottle",
      "Matte Lipstick Set",
      "Hair Care Oil 200ml",
      "Face Cleansing Pack",
      "Makeup Brush Kit",
    ],
    "Leather & Bags": [
      "Genuine Leather Wallet",
      "Travel Duffel Bag",
      "Laptop Backpack",
      "Men's Belts Bulk Lot",
      "Women's Tote Bag",
    ],
  };

  let id = 1;
  for (let c = 0; c < categories.length; c++) {
    const cat = categories[c];
    const items = itemTemplates[cat.name];

    for (let i = 0; i < 40; i++) {
      const template = items[i % items.length];
      const basePrice = Math.floor(Math.random() * 2500) + 350;
      const moq = [12, 24, 50, 100][Math.floor(Math.random() * 4)];
      const city = cat.cities[Math.floor(Math.random() * cat.cities.length)];

      // SVG Placeholder Image (Instant loading without internet blocking)
      const imgUrl = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"><rect width="100%" height="100%" fill="%23${cat.color}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="16 font-weight="bold">${encodeURIComponent(template)}</text></svg>`;

      products.push({
        id: id,
        title: `${template} - Lot #${i + 1}`,
        sku: `${cat.baseSku}-${1000 + id}`,
        category: cat.name,
        city: city,
        price: basePrice,
        tierDiscountPrice: Math.floor(basePrice * 0.85),
        moq: moq,
        stock: Math.floor(Math.random() * 5000) + 500,
        image: imgUrl,
      });
      id++;
    }
  }
}

// 2. Render Products
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  // Filter Logic
  let filtered = products.filter((p) => {
    const matchesCat =
      currentCategory === "all" || p.category === currentCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(currentSearch.toLowerCase()) ||
      p.city.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Sort Logic
  if (currentSort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (currentSort === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (currentSort === "moq-low") filtered.sort((a, b) => a.moq - b.moq);

  // Pagination Calculation
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedItems = filtered.slice(startIdx, startIdx + itemsPerPage);

  // Update Pagination Text
  document.getElementById("pageInfo").innerText =
    `Page ${currentPage} of ${totalPages} (${filtered.length} Items)`;
  document.getElementById("prevPage").disabled = currentPage === 1;
  document.getElementById("nextPage").disabled = currentPage === totalPages;

  if (paginatedItems.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 text-gray-500 font-semibold">No wholesale products found matching your search.</div>`;
    return;
  }

  // Append Product Cards
  paginatedItems.forEach((p) => {
    const card = document.createElement("div");
    card.className =
      "product-card bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col justify-between";
    card.innerHTML = `
            <div>
                <div class="relative">
                    <img src="${p.image}" alt="${p.title}" class="w-full h-40 object-cover">
                    <span class="absolute top-2 right-2 origin-badge">${p.city} Hub</span>
                </div>
                <div class="p-4">
                    <span class="text-xs text-gray-400 font-mono">SKU: ${p.sku}</span>
                    <h3 class="font-bold text-gray-800 text-sm line-clamp-2 mt-1 mb-2">${p.title}</h3>
                    
                    <div class="bg-emerald-50 p-2 rounded-lg border border-emerald-100 mb-3">
                        <div class="text-xs text-emerald-800 font-medium">Wholesale Price: <span class="font-bold text-emerald-900">PKR ${p.price}</span> / pc</div>
                        <div class="text-xs text-amber-700 font-semibold mt-0.5">Bulk Tier (>50 pcs): PKR ${p.tierDiscountPrice} / pc</div>
                    </div>

                    <div class="flex items-center justify-between text-xs text-gray-500">
                        <span><i class="fa-solid fa-boxes-stacked mr-1"></i>MOQ: <strong>${p.moq} pcs</strong></span>
                        <span class="text-green-600 font-medium">Stock: ${p.stock}</span>
                    </div>
                </div>
            </div>
            
            <div class="p-4 pt-0">
                <button onclick="addToCart(${p.id})" class="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2 rounded-lg text-sm transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
    grid.appendChild(card);
  });
}

// 3. Cart Logic
function addToCart(productId) {
  const item = products.find((p) => p.id === productId);
  const existing = cart.find((c) => c.id === productId);

  if (existing) {
    existing.qty += item.moq;
  } else {
    cart.push({ ...item, qty: item.moq });
  }
  updateCartUI();
}

function updateCartQty(id, newQty) {
  const item = cart.find((c) => c.id === id);
  if (item) {
    if (newQty < item.moq) {
      alert(`Minimum order quantity is ${item.moq} pcs.`);
      return;
    }
    item.qty = parseInt(newQty) || item.moq;
    updateCartUI();
  }
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.innerText = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="text-center text-gray-500 py-10">Your wholesale cart is empty.</p>`;
    cartTotal.innerText = "PKR 0";
    return;
  }

  cartItems.innerHTML = "";
  let grandTotal = 0;

  cart.forEach((item) => {
    const unitPrice = item.qty >= 50 ? item.tierDiscountPrice : item.price;
    const subtotal = unitPrice * item.qty;
    grandTotal += subtotal;

    const row = document.createElement("div");
    row.className =
      "py-3 flex items-center justify-between gap-2 border-b border-gray-100";
    row.innerHTML = `
            <div class="flex-1">
                <h4 class="font-bold text-xs text-gray-800">${item.title}</h4>
                <div class="text-xs text-gray-500 font-mono">SKU: ${item.sku}</div>
                <div class="text-xs text-emerald-700 mt-1">PKR ${unitPrice} x 
                    <input type="number" value="${item.qty}" min="${item.moq}" step="${item.moq}" 
                           onchange="updateCartQty(${item.id}, this.value)"
                           class="w-16 border rounded px-1 py-0.5 text-center font-bold text-gray-800"> pcs
                </div>
            </div>
            <div class="text-right">
                <div class="font-bold text-sm text-gray-800">PKR ${subtotal.toLocaleString()}</div>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 text-xs hover:underline mt-1">Remove</button>
            </div>
        `;
    cartItems.appendChild(row);
  });

  cartTotal.innerText = `PKR ${grandTotal.toLocaleString()}`;
}

// 4. WhatsApp Order Dispatch
function sendWhatsAppOrder() {
  const name = document.getElementById("custName").value.trim();
  const city = document.getElementById("custCity").value.trim();

  if (cart.length === 0) {
    alert("Please add items to your cart first!");
    return;
  }
  if (!name || !city) {
    alert("Please enter your Shop Name and City.");
    return;
  }

  let message = `*NEW WHOLESALE ORDER INQUIRY*\n`;
  message += `---------------------------------\n`;
  message += `*Shop Name:* ${name}\n`;
  message += `*City:* ${city}\n`;
  message += `---------------------------------\n\n`;
  message += `*Items List:*\n`;

  let total = 0;
  cart.forEach((item, index) => {
    const unitPrice = item.qty >= 50 ? item.tierDiscountPrice : item.price;
    const subtotal = unitPrice * item.qty;
    total += subtotal;
    message += `${index + 1}. *${item.title}*\n   - SKU: ${item.sku}\n   - Qty: ${item.qty} pcs @ PKR ${unitPrice}\n   - Total: PKR ${subtotal.toLocaleString()}\n\n`;
  });

  message += `---------------------------------\n`;
  message += `*Grand Total:* PKR ${total.toLocaleString()}\n`;
  message += `---------------------------------`;

  const encodedMessage = encodeURIComponent(message);
  window.open(
    `https://wa.me/${WHOLSALE_NUMBER}?text=${encodedMessage}`,
    "_blank",
  );
}

// 5. Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  generate200Products();
  renderProducts();

  // Search
  document.getElementById("searchInput").addEventListener("input", (e) => {
    currentSearch = e.target.value;
    currentPage = 1;
    renderProducts();
  });

  // Categories
  document.getElementById("categoryFilters").addEventListener("click", (e) => {
    if (e.target.classList.contains("cat-btn")) {
      document
        .querySelectorAll(".cat-btn")
        .forEach((btn) => btn.classList.remove("active"));
      e.target.classList.add("active");
      currentCategory = e.target.getAttribute("data-cat");
      currentPage = 1;
      renderProducts();
    }
  });

  // Sorting
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderProducts();
  });

  // Pagination
  document.getElementById("prevPage").addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  document.getElementById("nextPage").addEventListener("click", () => {
    currentPage++;
    renderProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Modal
  const cartModal = document.getElementById("cartModal");
  document
    .getElementById("cartBtn")
    .addEventListener("click", () => cartModal.classList.remove("hidden"));
  document
    .getElementById("closeCart")
    .addEventListener("click", () => cartModal.classList.add("hidden"));

  // WhatsApp Action
  document
    .getElementById("sendWhatsappBtn")
    .addEventListener("click", sendWhatsAppOrder);
});
