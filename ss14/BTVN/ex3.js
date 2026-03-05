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
    itemElement.className = "product-item";

    itemElement.innerHTML = `
      <div class="product" style="padding:10px;border:1px solid #ddd;margin-bottom:8px;">
        <div><b>${product.name}</b></div>
        <div>Giá: ${product.price} VND</div>
        <button class="delete-btn">Xóa</button>
      </div>
    `;

    let deleteBtn = itemElement.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {

      let ok = confirm("Bạn có chắc muốn xóa sản phẩm này?");

      if (ok) {

        itemElement.remove(); 

      }

    });

    listElement.appendChild(itemElement);

  });

};

document.addEventListener("DOMContentLoaded", () => {

  renderData();

  let formElement = document.getElementById("product-form");

  let nameInput = document.getElementById("product-name");

  let priceInput = document.getElementById("product-price");

  formElement.addEventListener("submit", (event) => {

    event.preventDefault();

    let nameValue = nameInput.value.trim();

    let priceValue = Number(priceInput.value);

    let isInvalid = false;

    if (nameValue === "") {
      isInvalid = true;
    }

    if (priceValue === 0) {
      isInvalid = true;
    }

    if (priceValue < 0) {
      isInvalid = true;
    }

    if (isInvalid) {
      alert("Vui lòng nhập tên sản phẩm và giá hợp lệ!");
      return;
    }

    let newId = 1;

    if (products.length > 0) {
      newId = products[products.length - 1].id + 1;
    }

    let newProduct = {
      id: newId,
      name: nameValue,
      price: priceValue,
    };

    products.push(newProduct);

    renderData();

    nameInput.value = "";
    priceInput.value = "";

  });

});