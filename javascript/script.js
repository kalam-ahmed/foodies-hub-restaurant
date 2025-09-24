const menuContainer = document.querySelector(".menu-section .menu-grid");
for (let i of items.item) {
  // menu item
  let menuItems = document.createElement("div");
  menuItems.classList.add("menu-item");
  // image tag
  let image = document.createElement("img");
  image.setAttribute("src", i.image);
  // item name
  let itemName = document.createElement("h3");
  itemName.classList.add("item-name");
  itemName.innerText = i.item_name;
  // item price
  let itemPrice = document.createElement("p");
  itemPrice.classList.add("price");
  itemPrice.innerText = "Rs. " + i.item_price;
  // item description
  let itemDesc = document.createElement("p");
  itemDesc.classList.add("desc");
  itemDesc.innerText = i.desc || "";

  menuItems.appendChild(image);
  menuItems.appendChild(itemName);
  menuItems.appendChild(itemPrice);
  menuItems.appendChild(itemDesc);

  menuContainer.appendChild(menuItems);
}

document.getElementById("search-btn").addEventListener("click", () => {
  let searchInput = document.getElementById("search-input").value.toLowerCase();
  let itemNames = document.querySelectorAll(".item-name");
  let elements = document.querySelectorAll(".menu-item");
  itemNames.forEach((name, idx) => {
    if (name.innerText.toLowerCase().includes(searchInput)) {
      elements[idx].style.display = "block";
      document.querySelector(".menu-grid").classList.add("search-menu");
    } else {
      elements[idx].style.display = "none";
    }
  });
});

function searchProduct(value) {
  let filterBtn = document.querySelectorAll(".filter-btn");
  filterBtn.forEach((btn) => {
    if (value.toLowerCase() === btn.innerText.toLowerCase()) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  let elements = document.querySelectorAll(".menu-item");
  elements.forEach((elem) => {
    let itemName = elem.querySelector(".item-name").innerText.toLowerCase();
    if (itemName.includes(value.toLowerCase())) {
      elem.style.display = "block";
      document.querySelector(".menu-grid").classList.add("search-menu");
    } else {
      elem.style.display = "none";
    }
  });
}
