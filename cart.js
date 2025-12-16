function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }
  
  function addToCart(product) {
    const cart = getCart();
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Добавлено в корзину");
  }
  
  function updateCartCount() {
    const count = getCart().length;
    const el = document.getElementById("cart-count");
    if (el) el.textContent = count;
  }
  
  updateCartCount();
  