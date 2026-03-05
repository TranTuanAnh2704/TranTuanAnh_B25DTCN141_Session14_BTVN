const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

const renderData = () => {
  let listElement = document.getElementById("product-list");
  listElement.innerHTML = "";

  products.forEach((product) => {
    let itemElement = document.createElement("li");

    itemElement.innerHTML = `
      <div class="product" style="padding: 10px; border: 1px solid #ddd; margin-bottom: 8px;">
        <div><b>${product.name}</b></div>
        <div>Giá: ${product.price} VND</div>
      </div>
    `;

    listElement.appendChild(itemElement);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  renderData();
});
