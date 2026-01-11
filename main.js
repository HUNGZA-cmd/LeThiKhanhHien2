const animals = [
  {
    ten: "Chó",
    mota: "Chọc chó là một trờ chơi lên thử",
    folder: "thuvien/cho/",
    imageCount: 6,
    prefix: "cho",
    nguon: "thuvien/cho/cho1.jpg"
  },
  {
    ten: "Mèo",
    mota: "Mèo là để cưng.",
    folder: "thuvien/meo/",
    imageCount: 6,
    prefix: "meo",
    nguon: "thuvien/meo/meo1.jpg"
  },
  {
    ten: "hamster",
    mota: "hamster rất khó nuôi",
    folder: "thuvien/chuot/",
    imageCount: 6,
    prefix: "chuot",
    nguon: "thuvien/chuot/chuot1.jpg"
  },
  {
    ten: "sóc",
    mota: "thấy sóc trên phim thì nhiều ngoài đời thì không",
    folder: "thuvien/soc/",
    imageCount: 6,
    prefix: "soc",
    nguon: "thuvien/soc/soc1.jpg"
  },
  {
    ten: "vịt",
    mota: "thịt vịt nướng ngon lắm",
    folder: "thuvien/vit/",
    imageCount: 6,
    prefix: "vit",
    nguon: "thuvien/vit/vit1.jpg"
  }
];

const ds = document.getElementById("location");

animals.forEach(animal => {
  const card = document.createElement("div");
  card.classList.add("location-card");

  card.innerHTML = `
    <img src="${animal.nguon}">
    <div class="location-name">${animal.ten}</div>
  `;

  card.addEventListener("click", () => {
    localStorage.setItem("animal", JSON.stringify(animal));
    window.location.href = "detail.html";
  });

  ds.appendChild(card);
});