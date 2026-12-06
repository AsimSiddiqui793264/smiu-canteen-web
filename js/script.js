/* =====================================================
   SMIU Canteen Ordering - Web Engineering Open Task
   Lab 08 (JavaScript), Lab 09/11 (jQuery), Lab 10 (Bootstrap)
   ===================================================== */

/* ---------- 1. DATA (JavaScript array, no database) ---------- */
const menuItems = [
  { id: 1, name: "Chicken Biryani", price: 300, category: "meals",  emoji: "🍛" },
  { id: 2, name: "Chicken Karahi",  price: 450, category: "meals",  emoji: "🍗" },
  { id: 3, name: "Daal Chawal",     price: 180, category: "meals",  emoji: "🍚" },
  { id: 4, name: "Zinger Burger",   price: 320, category: "snacks", emoji: "🍔" },
  { id: 5, name: "Samosa (2 pcs)",  price: 60,  category: "snacks", emoji: "🥟" },
  { id: 6, name: "French Fries",    price: 150, category: "snacks", emoji: "🍟" },
  { id: 7, name: "Cold Drink",      price: 80,  category: "drinks", emoji: "🥤" },
  { id: 8, name: "Doodh Patti Chai", price: 70, category: "drinks", emoji: "☕" },
  { id: 9, name: "Mango Shake",     price: 200, category: "drinks", emoji: "🥭" }
];

// Cart holds objects like { id: 1, qty: 2 }
let cart = [];

/* ---------- 2. HELPER FUNCTIONS (Lab 08) ---------- */

// Function WITH a parameter: formats a number as a price string
function formatPrice(amount) {
  return "Rs. " + amount;
}

// Function that RETURNS a value: total price of everything in the cart
function calculateTotal() {
  let total = 0;
  for (const line of cart) {
    const item = menuItems.find(function (m) { return m.id === line.id; });
    total += item.price * line.qty;
  }
  return total;
}

// Function with parameters that returns an array of error messages
function validateCheckout(name, email, password) {
  const errors = [];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "" || password === "") {
    errors.push("Please fill in all fields.");
  }
  if (email !== "" && !emailPattern.test(email)) {
    errors.push("Please enter a valid email address.");
  }
  if (password !== "" && password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }
  if (cart.length === 0) {
    errors.push("Your cart is empty. Add something first.");
  }
  return errors;
}

/* ---------- 3. MENU RENDERING (jQuery .append) ---------- */
function renderMenu() {
  menuItems.forEach(function (item) {
    const card = `
      <div class="col-6 col-md-4 menu-item" data-category="${item.category}" data-name="${item.name.toLowerCase()}">
        <div class="card h-100 text-center menu-card">
          <div class="card-body">
            <div class="menu-emoji-wrap"><span class="menu-emoji">${item.emoji}</span></div>
            <h6 class="card-title mt-2">${item.name}</h6>
            <p class="price mb-2">${formatPrice(item.price)}</p>
            <button class="btn btn-sm btn-success add-btn" data-id="${item.id}" type="button">Add to cart</button>
          </div>
        </div>
      </div>`;
    $("#menuGrid").append(card);
  });
}

/* ---------- 4. CART FUNCTIONS ---------- */

// Adds an item to the cart (or increases its quantity)
function addToCart(id) {
  const item = menuItems.find(function (m) { return m.id === id; });
  const existing = cart.find(function (line) { return line.id === id; });

  if (existing) {
    existing.qty += 1;
    $('#cartList li[data-id="' + id + '"] .qty').text(existing.qty);
  } else {
    cart.push({ id: id, qty: 1 });
    // jQuery .append(): new cart row added dynamically
    $("#cartList").append(`
      <li class="list-group-item d-flex justify-content-between align-items-center" data-id="${id}">
        <span>${item.emoji} ${item.name} &times; <span class="qty">1</span></span>
        <button class="btn btn-sm btn-outline-danger remove-btn" data-id="${id}" type="button">&times;</button>
      </li>`);
  }

  updateSummary();
  showAddedAlert(item.name);
}

// Removes an item from the cart (jQuery .remove())
function removeFromCart(id) {
  cart = cart.filter(function (line) { return line.id !== id; });
  $('#cartList li[data-id="' + id + '"]').fadeOut(200, function () {
    $(this).remove();            // jQuery .remove()
    updateSummary();
  });
}

// Refreshes total, badge count and button state
function updateSummary() {
  const total = calculateTotal();
  let count = 0;
  cart.forEach(function (line) { count += line.qty; });

  $("#cartTotal").text(formatPrice(total));
  $("#cartCount").text(count)
    .animate({ opacity: 0.3 }, 100)   // effect: animate
    .animate({ opacity: 1 }, 100);

  $("#emptyMsg").toggle(cart.length === 0);
  // .prop(): disable order button when the cart is empty
  $("#orderBtn").prop("disabled", cart.length === 0);
  $("#clearBtn").prop("disabled", cart.length === 0);
}

// Small alert that fades in and out when an item is added
function showAddedAlert(name) {
  $("#addedAlert").text(name + " added to cart!").stop(true, true).fadeIn(200).delay(1200).fadeOut(400);
}

/* ---------- 5. OWN FEATURE: search + category filter ---------- */
function filterMenu() {
  const category = $(".filter-btn.active").attr("data-filter");
  const text = $("#searchInput").val().toLowerCase().trim();
  let visible = 0;

  $(".menu-item").each(function () {
    const matchCategory = category === "all" || $(this).attr("data-category") === category;
    const matchText = $(this).attr("data-name").indexOf(text) !== -1;
    if (matchCategory && matchText) {
      $(this).fadeIn(200);
      visible++;
    } else {
      $(this).hide();
    }
  });
  $("#noResults").toggle(visible === 0);
}

/* ---------- 6. DOCUMENT READY: events ---------- */
$(document).ready(function () {

  renderMenu();
  updateSummary();

  // EVENT 1: click - add to cart (delegated because cards are created by JS)
  $("#menuGrid").on("click", ".add-btn", function () {
    addToCart(Number($(this).attr("data-id")));
  });

  // EVENT: click - remove from cart
  $("#cartList").on("click", ".remove-btn", function () {
    removeFromCart(Number($(this).attr("data-id")));
  });

  // EVENT: click - clear all
  $("#clearBtn").on("click", function () {
    cart = [];
    $("#cartList li").remove();
    updateSummary();
  });

  // EVENT 2: input - live search
  $("#searchInput").on("input", filterMenu);

  // EVENT: click - category filter buttons
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    filterMenu();
  });

  // EVENT 3: mouseover / mouseout - lift cards on hover
  $("#menuGrid").on("mouseover", ".menu-card", function () {
    $(this).addClass("hovered shadow");
  }).on("mouseout", ".menu-card", function () {
    $(this).removeClass("hovered shadow");
  });

  // Effect: slideToggle for today's special
  $("#specialBtn").on("click", function () {
    $("#specialBox").slideToggle(400);
  });

  // Dark mode toggle: .attr() changes the data-bs-theme attribute
  $("#darkToggle").on("click", function () {
    const isDark = $("html").attr("data-bs-theme") === "dark";
    $("html").attr("data-bs-theme", isDark ? "light" : "dark");
    $(this).find(".theme-icon").text(isDark ? "☾" : "☀");
  });

  // EVENT 4: submit - form validation
  $("#orderForm").on("submit", function (event) {
    event.preventDefault();                         // stop the form from submitting

    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const errors = validateCheckout(name, email, password);

    $("#formSuccess").hide();
    $("#orderForm .form-control").removeClass("is-invalid");

    if (errors.length > 0) {
      // Show errors on the page (no alert())
      let html = "<ul class='mb-0 ps-3'>";
      errors.forEach(function (msg) { html += "<li>" + msg + "</li>"; });
      html += "</ul>";
      $("#formErrors").html(html).slideDown(300);

      if (name === "") $("#fullName").addClass("is-invalid");
      if (email === "" || errors.join().indexOf("valid email") !== -1) $("#email").addClass("is-invalid");
      if (password === "" || password.length < 6) $("#password").addClass("is-invalid");
      return;
    }

    // Success: build summary, show modal, reset everything
    $("#formErrors").slideUp(200);
    const total = calculateTotal();
    $("#orderSummary").html(
      "<p>Thank you, <strong>" + name + "</strong>!</p>" +
      "<p>Your order total is <strong>" + formatPrice(total) + "</strong>.</p>" +
      "<p class='mb-0'>A confirmation was sent to " + email + ".</p>"
    );
    new bootstrap.Modal(document.getElementById("orderModal")).show();
    $("#formSuccess").text("Order placed successfully!").fadeIn(300);

    cart = [];
    $("#cartList li").remove();
    updateSummary();
    this.reset();
  });
});
