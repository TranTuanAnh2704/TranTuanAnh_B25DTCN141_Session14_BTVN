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
        <div class="price-text">Giá: ${product.price.toLocaleString("vi-VN")} VND</div>

        <button class="edit-price-btn">Sửa giá</button>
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

    let editBtn = itemElement.querySelector(".edit-price-btn");
    let priceText = itemElement.querySelector(".price-text");

    editBtn.addEventListener("click", () => {
      let newPrice = prompt("Nhập giá mới (VND):");

      if (newPrice === null) {
        return;
      }

      newPrice = Number(newPrice);

      if (newPrice <= 0) {
        alert("Giá không hợp lệ!");
        return;
      }

      for (let i = 0; i < products.length; i++) {
        if (products[i].id === product.id) {
          products[i].price = newPrice;
          break;
        }
      }

      priceText.textContent = "Giá: " + newPrice.toLocaleString("vi-VN") + " VND";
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