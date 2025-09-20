function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Load cart count on page load
document.addEventListener("DOMContentLoaded", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
});

// Add to cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = cart.find(p => p.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  alert(name + " added to cart!");
}
   
    
  
      