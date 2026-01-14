const wrapper = document.querySelector(".kor-cardlar");
let cartList = JSON.parse(localStorage.getItem("cart")) || [];

function renderCartItems() {
  if (!wrapper) return;
  wrapper.innerHTML = "";

  if (!cartList.length) {
    wrapper.innerHTML = `<p class="text-center">Savatcha bo'sh</p>`;
    return;
  }

  cartList.forEach(item => {
    const cart = document.createElement("div");
    cart.className = "card p-3 border rounded-md flex flex-col gap-2";
    cart.dataset.id = item.id !== undefined ? String(item.id) : "";

    cart.innerHTML = `
      <img src="${item.thumbnail || ""}" class="rounded" alt="${item.title || ""}">
      <p class="font-medium">${item.title || "No title"}</p>
      <span>${item.price !== undefined ? item.price + " сум" : ""}</span>
      <button class="remove-fav bg-red-600 text-white rounded p-1">O‘chirish</button>
    `;

    const removeBtn = cart.querySelector(".remove-fav");
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        removeFromCart(String(item.id));
      });
    }

    wrapper.appendChild(cart);
  });
}

function removeFromCart(id) {
  const updated = cartList.filter(c => String(c.id) !== String(id));
  cartList = updated;
  localStorage.setItem("cart", JSON.stringify(updated));
  renderCartItems();
}

renderCartItems();