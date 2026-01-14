const sevWrapper = document.querySelector(".sevcard");
const favorites = JSON.parse(localStorage.getItem("favs")) || [];

function renderFavorites() {
  if (!sevWrapper) return;
  sevWrapper.innerHTML = "";

  if (!favorites.length) {
    sevWrapper.innerHTML = `savta bosh`;
    return;
  }

  favorites.forEach(item => {
    const cart = document.createElement("div");
    cart.className = "card p-3 border rounded-md flex flex-col gap-2";

    cart.innerHTML = `
      <img src="${item.thumbnail}" class="rounded">
      <p class="font-medium">${item.title}</p>
      <span>${item.price} сум</span>
      <button class="remove-fav bg-red-600 text-white rounded p-1">
        O‘chirish
      </button>
    `;

    const removeBtn = cart.querySelector(".remove-fav");
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        removeFromFavs(item.id);
      });
    }

    sevWrapper.appendChild(cart);
  });
}

function removeFromFavs(id) {
  const updated = favorites.filter(f => f.id !== id);
  localStorage.setItem("favs", JSON.stringify(updated));
  location.reload(); 
}

renderFavorites();