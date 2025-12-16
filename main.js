const productsDiv = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    data.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${p.image}" />
        <h3>${p.title}</h3>
        <p>$${p.price}</p>
      `;

      card.onclick = () => {
        location.href = `product.html?id=${p.id}`;
      };

      productsDiv.appendChild(card);
    });
  });
