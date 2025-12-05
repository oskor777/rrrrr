let products = [
  {
    name: "Nexia",
    price: 10000,
    color: "color",
    year: 2005,
    image: "https://anhor.uz/wp-content/uploads/2020/11/11332.jpg",
  },
  {
    name: "Tiko",
    price: 5000,
    color: "red",
    year: 1995,
    image: "https://uz.all.biz/img/uz/catalog/27295.jpeg",
  },
  {
    name: "Malibu",
    price: 20000,
    color: "black",
    year: 2021,
    image: "https://chevrolet.uz/assets/images/malibu-xl/colors/new/G59.png",
  },
  {
    name: "Jiguli",
    price: 1000,
    color: "green",
    year: 1991,
    image:
      "https://www.shutterstock.com/shutterstock/photos/1912859230/display_1500/stock-photo--car-jiguli-vaz-green-on-side-of-village-road-in-the-sunset-kurskoe-crimea-october-1912859230.jpg",
  },
];

function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const color = document.getElementById("color").value;
  const year = document.getElementById("year").value;
  const image = document.getElementById("image").value;

  if (!name || !price || !color || !year || !image) {
    alert("Fill all fields!");
    return;
  }

  products.push({ name, price, color, year: Number(year), image });

  renderProducts();
}

function deleteProduct(index) {
  products.splice(index, 1);
  renderProducts();
}

function renderProducts() {
  const searchValue = document.getElementById("search").value.toLowerCase();
  const yearFilter = document.getElementById("yearFilter").value;

  let filtered = products.filter((car) =>
    car.name.toLowerCase().includes(searchValue)
  );

  if (yearFilter !== "all") {
    const [min, max] = yearFilter.split("-").map(Number);
    filtered = filtered.filter((car) => car.year >= min && car.year <= max);
  }

  const box = document.getElementById("productList");
  box.innerHTML = "";

  filtered.forEach((car, i) => {
    box.innerHTML += `
            <div class="card">
                <img src="${car.image}">
                <p><b>Product name:</b> ${car.name}</p>
                <p><b>Price:</b> $${car.price}</p>
                <p><b>Year:</b> ${car.year}</p>
                <div style="width:40px;height:20px;background:${car.color};border:1px solid black;"></div>
                <button class="delete-btn" onclick="deleteProduct(${i})">Delete</button>
            </div>
        `;
  });
}

renderProducts();
function renderProducts() {
  const searchValue = document.getElementById("search").value.toLowerCase();
  const yearFilter = document.getElementById("yearFilter").value;

  let filtered = products.filter((car) =>
    car.name.toLowerCase().includes(searchValue)
  );

  if (yearFilter !== "all") {
    const [min, max] = yearFilter.split("-").map(Number);
    filtered = filtered.filter((car) => car.year >= min && car.year <= max);
  }

  const box = document.getElementById("productList");
  box.innerHTML = "";

  filtered.forEach((car, i) => {
    // 🔥 Agar narx 10 000 dan katta bo‘lsa qizil border
    let borderColor = car.price > 10000 ? "red" : "#ddd";

    box.innerHTML += `
            <div class="card" style="border: 3px solid ${borderColor};">
                <img src="${car.image}">
                <p><b>Product name:</b> ${car.name}</p>
                <p><b>Price:</b> $${car.price}</p>
                <p><b>Year:</b> ${car.year}</p>
                <div style="width:40px;height:20px;background:${car.color};border:1px solid black;"></div>
                <button class="delete-btn" onclick="deleteProduct(${i})">Delete</button>
            </div>
        `;
  });
}
