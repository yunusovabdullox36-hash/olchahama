const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const closeModal = document.getElementById("closeModal");

if (closeModal) {
  closeModal.addEventListener("click", () => {
    if (cartModal) cartModal.classList.add("hidden");
  });
}

function limitWords(text, maxWords = 5) {
  let words = text.split(" ");             // so'zlarga bo'lish
  if (words.length > maxWords) {
    return words.slice(0, maxWords).join(" ") + "..."; // kesib + ...
  }
  return text; // agar so'zlar kam bo'lsa, o'zgarmaydi
}
const counters = document.querySelectorAll('[data-count]');

counters.forEach(counter => {
  let target = parseInt(counter.getAttribute('data-count'));
  let current = target;

  const interval = setInterval(() => {
    current--;
    if (current < 0) {
      clearInterval(interval);
      current = 0;
    }
    counter.textContent = current;
  }, 1000);
});


const catalogBtn = document.getElementById(`catalogBtn`);
const catalogPanel = document.getElementById(`catalogPanel`);
const arrow = document.getElementById(`arrow`);
const ssearchgyol = document.getElementById(`ssearchgyol`)
const searchnieshigi = document.getElementById(`searchnieshigi`)
const ikscha = document.getElementById(`ikscha`)

if (catalogBtn) {
  catalogBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (catalogPanel) catalogPanel.classList.toggle("hidden");
    if (arrow) arrow.classList.toggle("rotate");
    document.body.classList.toggle("body-lock");
  });
}

if (catalogPanel) {
  catalogPanel.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

document.addEventListener("click", () => {
  if (catalogPanel) catalogPanel.classList.add("hidden");
  if (arrow) arrow.classList.remove("rotate");
  document.body.classList.remove("body-lock");
});

const marketToggle = document.getElementById("marketToggle");
const marketList = document.getElementById("marketList");
const marketArrow = document.getElementById("marketArrow");

if (marketToggle) {
  marketToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (marketList) marketList.classList.toggle("hidden");
    if (marketArrow) marketArrow.classList.toggle("rotate");
  });
}
if (ssearchgyol) {
  ssearchgyol.addEventListener("click", (e) => {
    e.stopPropagation();
    if (searchnieshigi) searchnieshigi.classList.remove("hidden");
  });
}
if (ikscha) {
  ikscha.addEventListener("click", (e) => {
    if (searchnieshigi) searchnieshigi.classList.add("hidden");
  })
}

const API = "https://dummyjson.com/products?limit=1000000";
const poiskCardlar = document.getElementById("poiskdagicardlar");

async function loadPopularProducts() {
  try {
    const res = await fetch(API);
    const data = await res.json();

    const popularProducts = data.products.filter(
      item => item.rating > 4.5
    );

    renderCards(popularProducts);
  } catch (error) {
    console.error("Xatolik:", error);
  }
}

function renderCards(products) {
  if (!poiskCardlar) return;
  poiskCardlar.innerHTML = "";

  if (!products.length) {
    poiskCardlar.innerHTML = "<p>Popular mahsulotlar topilmadi</p>";
    return;
  }
  products.forEach(item => {
    const card = document.createElement("div");

    card.innerHTML = `
      <div class="bg-white flex flex-col justify-start rounded-md w-[213px] h-[250px] shadow-md overflow-hidden relative">
  <button class="heart-btn group absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center bg-white hover:bg-red-50 transition">
    <svg class="heart-icon w-6 h-6 transition-all group-hover:fill-red-500 group-hover:stroke-red-500" viewBox="0 0 24 24" fill="none" stroke="gray" stroke-width="1.2">
      <path d="M12 6C10.2 3.9 7.2 3.3 4.9 5.2C2.6 7.1 2.3 10.3 4.1 12.6C5.6 14.5 10.1 18.4 11.5 19.7C11.9 20 12.1 20 12.5 19.7C13.9 18.4 18.4 14.5 19.9 12.6C21.6 10.3 21.3 7.1 19 5.2C16.8 3.3 13.8 3.9 12 6Z" />
    </svg>
  </button>

  <img class="w-full h-[150px] object-cover" src="${item.thumbnail}" alt="">

  <div class="flex flex-col justify-start gap-2 p-3">
    <p class="font-medium text-sm">${limitWords(item.title, 3)}</p>
    <span class="text-red-700 font-semibold">${item.price} сум</span>
  </div>
</div>

    `;

    poiskCardlar.appendChild(card);
  });
}

loadPopularProducts();

const items = document.querySelectorAll('.category-item');
const panels = document.querySelectorAll('.catalog-right');

items.forEach(item => {
  item.addEventListener('click', () => {
    const target = item.dataset.target;

    panels.forEach(panel => panel.classList.add('hidden'));

    const activePanel = document.getElementById(target);
    if (activePanel) activePanel.classList.remove('hidden');
  });
});




const cardsWrapper = document.querySelector(".cardlarim");

const phoneBox = document.createElement("div");
phoneBox.className = "smartphones flex gap-6 flex-wrap justify-center mb-10";

const laptopBox = document.createElement("div");
laptopBox.className = "laptops flex gap-6 flex-wrap justify-center mb-10";

const beautyBox = document.createElement("div");
beautyBox.className = "beauty flex gap-6 flex-wrap justify-center mb-10";

const fragrancesBox = document.createElement("div");
fragrancesBox.className = "fragrances flex gap-6 flex-wrap justify-center mb-10";



if (cardsWrapper) {
  cardsWrapper.appendChild(phoneBox);
  cardsWrapper.appendChild(laptopBox);
  cardsWrapper.appendChild(beautyBox);
  cardsWrapper.appendChild(fragrancesBox);
}

let phoneCount = 0;
let laptopCount = 0;
let beautyCount = 0;
let fragrancesCount = 0;

async function loadProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=1000");
    const json = await res.json();
    const data = json.products;

    data.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.dataset.id = item.id;
      card.innerHTML = `
        <div class=" flex flex-col justify-around  rounded-md w-[213px] p-4 h-[450px]">
              <div class="relative ">
                      <button
            class="heart-btn bg-white mr-[100px] w-[32px] h-[32px] rounded-full flex items-center justify-center transition-all duration-150 ease-out"
            data-id="${item.id}">

            <svg
              class="heart-icon w-[30px] h-[30px] transition-all duration-150 stroke-gray-400 fill-none"
              viewBox="0 0 24 24"
              stroke-width="1.2">

              <path d="M12 6C10.2 3.9 7.2 3.3 4.9 5.2C2.6 7.1 2.3 10.3 4.1 12.6C5.6 14.5 10.1 18.4 11.5 19.7C11.9 20 12.1 20 12.5 19.7C13.9 18.4 18.4 14.5 19.9 12.6C21.6 10.3 21.3 7.1 19 5.2C16.8 3.3 13.8 3.9 12 6Z" />
            </svg>
          </button>


              </div>
              <img
                src="${item.thumbnail}"
                alt="">
              <div class="flex flex-col justify-around items-stretch gap-6 py-4">
                <p class="font-medium">${item.title}</p>
                <div class="flex flex-col justify-center items-start">
                  <span class=" font-medium">${item.price} сум</span>
                  <span class="bg-yellow-500 font-medium text-center px-1 rounded-lg"> ${item.rating} сум x 12 mec</span>
                </div>
                <div class="flex justify-start items-center gap-2">
                  <button
                  class="korzinka-btn border border-black rounded-md p-2 bg-white text-black hover:bg-black hover:text-white hover:border-white transition duration-300 active:scale-95">
                    <svg class="korzinka-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                      <circle cx="10.07" cy="20.59" r="1.91" />
                      <circle cx="18.66" cy="20.59" r="1.91" />
                      <path
                        d="M.52,1.5H3.18a2.87,2.87,0,0,1,2.74,2L9.11,13.91H8.64A2.39,2.39,0,0,0,6.25,16.3h0a2.39,2.39,0,0,0,2.39,2.38h10" />
                      <polyline points="7.21 5.32 22.48 5.32 22.48 7.23 20.57 13.91 9.11 13.91" />
                    </svg>
                  </button>
                  <button
                    class="add-to-cart-btn border flex-1  border-red-600 text-red-600 font-medium py-2 rounded-md hover:bg-red-600 hover:text-white transition">
                    Korzinkaga
                  </button>
                </div>
              </div>
            </div>
      `;
      if (item.category === "smartphones" && phoneCount < 10) {
        phoneBox.appendChild(card);
        phoneCount++;
        if (phoneCount === 10) {
          const img = document.createElement("img");
          img.src = "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-16/DvAmWwCXU8V2EDK0d3bFFo7YbIpfPT8euXbpAkSWU6PxaThfpP4GeGHfrLJN.jpg";
          img.className = "rounded-3xl w-full my-10";

          phoneBox.appendChild(img);
        }

      }
      if (item.category === "laptops" && laptopCount < 10) {
        laptopBox.appendChild(card);
        laptopCount++;

        if (laptopCount === 5) {
          const img = document.createElement("img");
          img.src = "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-30/jRvSQq2QhdUCU8XjqZeMuymAFBTeCrWq5xqCqtZLCAYDA1yd4WHW5XPfFcAH.jpg";
          img.className = "rounded-3xl w-full my-10";

          laptopBox.appendChild(img);
        }
      }
      if (item.category === "beauty" && beautyCount < 10) {
        beautyBox.appendChild(card);
        beautyCount++;

        if (beautyCount === 5) {
          const img = document.createElement("img");
          img.src = "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-16/lxBGken4j14iTEsqGjvmwobnIQDy1JMz1RQK5H3yqsGkBFpatl5J5QgPdarc.jpg";
          img.className = "rounded-3xl w-full my-10";

          beautyBox.appendChild(img);
        }
      }
      if (item.category === "fragrances" && fragrancesCount < 100) {
        fragrancesBox.appendChild(card);
        fragrancesCount++;

        if (fragrancesCount === 5) {
          const img = document.createElement("img");
          img.src = "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-16/rNO2PjAlBe014UcE8TjOCPnvglnKhXZLeu4pC1hpl8qNTAO5xVNaaCm9Qq4n.jpg";
          img.className = "rounded-3xl w-full my-10";

          fragrancesBox.appendChild(img);
        }
      }
      const addToCartBtn = card.querySelector(".add-to-cart-btn");
      if (addToCartBtn) {
        addToCartBtn.addEventListener("click", () => {
          if (cartModal) cartModal.classList.remove("hidden");
          if (cartItems) cartItems.innerHTML = `
              <div class="flex flex-col justify-center items-center   p-2  ">
                  <p class="font-medium text-[30px]">${item.title}</p>
                <div class="flex gap-6 mt-4 items-end">
                <img src="${item.thumbnail}" alt="" class="w-[420px] object-cover rounded">
                <div class="flex flex-col justify-center items-center gap-2">
                  <span class=" font-medium">${item.price}.${item.discountPercentage} сум</span>
                  <span class="bg-yellow-500 font-medium text-center px-1 rounded-lg"> ${item.rating} сум x 12 mec</span>
                </div>
                </div>
              </div>
            `;
        });
      }

      const heart = card.querySelector(".heart-icon")
      const heartBtn = card.querySelector(".heart-btn")
      if (heartBtn && heart) {
        heartBtn.addEventListener("click", () => {
          const isActivemi = heart.classList.toggle("active")
          console.log(heart);
          if (isActivemi) {
            const storage = JSON.parse(localStorage.getItem("favs")) || []
            storage.push(item)
            localStorage.setItem("favs", JSON.stringify(storage))
            console.log(item);
          } else {
            const storage = JSON.parse(localStorage.getItem("favs")) || []
            const index = storage.findIndex(f => f.id === item.id)
            storage.splice(index, 1)
            localStorage.setItem("favs", JSON.stringify(storage))
            console.log(storage);
          }
        })
      }
      const korzinkaBtn = card.querySelector(".korzinka-btn")
      const korzinkaicon = card.querySelector(".korzinka-icon")
      if (korzinkaBtn && korzinkaicon) {
        korzinkaBtn.addEventListener("click", () => {
          console.log(korzinkaBtn);
          const isActivemi = korzinkaicon.classList.toggle("active")
          if (isActivemi) {
            const storage = JSON.parse(localStorage.getItem("cart")) || []
            storage.push(item)
            localStorage.setItem("cart", JSON.stringify(storage))
            console.log(item);
          } else {
            const storage = JSON.parse(localStorage.getItem("cart")) || []
            const index = storage.findIndex(f => f.id === item.id)
            storage.splice(index, 1)
            localStorage.setItem("cart", JSON.stringify(storage))
            console.log(storage);
          }
        })
      }
    });
  } catch (err) {
    console.error("Xatolik:", err);
  }
}

loadProducts();
const bigSearchInput = document.getElementById("bigSearchInput");
const searchWrapper = document.getElementById("poiskdagicardlar");

let allProducts = [];

async function loadAllProducts() {
  const res = await fetch("https://dummyjson.com/products?limit=1000000");
  const json = await res.json();
  allProducts = json.products;
}
loadAllProducts();

if (bigSearchInput) {
  bigSearchInput.addEventListener("input", () => {
    const value = bigSearchInput.value.toLowerCase().trim();
    if (searchWrapper) searchWrapper.innerHTML = "";

    if (!value) return;

    const filtered = allProducts.filter(item =>
      item.title.toLowerCase().includes(value) ||
      item.category.toLowerCase().includes(value)
    );

    filtered.slice(0, 12).forEach(item => {
      if (!searchWrapper) return;
      const card = document.createElement("div");
      card.className = "flex flex-col flex-wrap justify-center ";

      card.innerHTML = `
        <img src="${item.thumbnail}" class="w-full h-[160px] object-cover rounded">
        <p class="mt-2 text-sm font-medium">${item.title}</p>
        <span class="text-red-600 font-medium">${item.price} сум</span>
      `;

      searchWrapper.appendChild(card);
    });
  });
}
const searchBtn = document.querySelector("#ssearchgyol");
const searchModal = document.getElementById("searchnieshigi");
const closeBtn = document.getElementById("ikscha");

if (searchBtn && searchModal) {
  searchBtn.addEventListener("focus", () => {
    searchModal.classList.remove("hidden");
  });
}

if (closeBtn && searchModal) {
  closeBtn.addEventListener("click", () => {
    searchModal.classList.add("hidden");
  });
}
