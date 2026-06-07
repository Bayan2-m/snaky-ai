const products = [
  {name:"Protein Bar", img:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35", price:4.99, desc:"High protein snack", category:"protein"},
  {name:"Energy Bites", img:"https://images.unsplash.com/photo-1482049016688-2d3e1b311543", price:4.49, desc:"Energy boost", category:"energy"},
  {name:"Nut Mix", img:"https://images.unsplash.com/photo-1509440159596-0249088772ff", price:6.99, desc:"Healthy nuts", category:"nuts"},
  {name:"Fruit Snacks", img:"https://images.unsplash.com/photo-1478145046317-39f10e56b5e9", price:4.29, desc:"Natural fruits", category:"fruit"},
  {name:"Granola Mix", img:"https://images.unsplash.com/photo-1515003197210-e0cd71810b5f", price:5.49, desc:"Diet food", category:"diet"}
];

const grid = document.getElementById("productGrid");

function render(list){
  grid.innerHTML="";
  list.forEach(p=>{
    grid.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <p>${p.desc}</p>
      </div>
    `;
  });
}

render(products);

// FILTER
function filterProducts(cat){
  if(cat==="all") render(products);
  else render(products.filter(p=>p.category===cat));
}



// AI CHAT
function send(){
  let input = document.getElementById("input");
  let chat = document.getElementById("chat");

  let msg = input.value.trim();
  if(!msg) return;

  let text = msg.toLowerCase();

  chat.innerHTML += `<p>👤 ${msg}</p>`;

  // ======================
  // NORMALIZE ARABIC + ENGLISH
  // ======================
  const isEnergy = text.includes("energy") || text.includes("طاقة");
  const isProtein = text.includes("protein") || text.includes("بروتين");
  const isNuts = text.includes("nuts") || text.includes("مكسرات");
  const isFruit = text.includes("fruit") || text.includes("فواكه");
  const isRecommend =
    text.includes("recommend") ||
    text.includes("suggest") ||
    text.includes("انصحني") ||
    text.includes("أوصيني");

  // ======================
  // DEFAULT REPLY
  // ======================
  let reply = "🤖 Try Protein Bar, Energy Bites or Nut Mix";

  // ======================
  // LOGIC IMPROVED
  // ======================
  if (isEnergy) {
    reply = "⚡ For energy: try Energy Bites or Granola Mix";
  }

  else if (isProtein) {
    reply = "💪 For protein: try Protein Bar";
  }

  else if (isNuts) {
    reply = "🥜 Nut Mix is perfect for healthy fats";
  }

  else if (isFruit) {
    reply = "🍎 Fruit Snacks are the best natural option";
  }

  else if (isRecommend) {
    reply = `
      🤖 My recommendations:
      <br>💪 Protein Bar
      <br>⚡ Energy Bites
      <br>🥗 Granola Mix
      <br>🥜 Nut Mix
    `;
  }

  // ======================
  // OUTPUT
  // ======================
  setTimeout(() => {
    chat.innerHTML += `<p>🤖 ${reply}</p>`;
    chat.scrollTop = chat.scrollHeight;
  }, 300);

  input.value = "";
}


function quickPick(type){
  const box = document.getElementById("recommendBox");

  let result = "";

  switch(type){

    case "energy":
      result = `
        ⚡ Best Energy Picks:
        <br>• Energy Bites
        <br>• Granola Mix
      `;
      break;

    case "protein":
      result = `
        💪 Protein Boost:
        <br>• Protein Bar
        <br>• Nut Mix
      `;
      break;

    case "diet":
      result = `
        🥗 Diet Friendly:
        <br>• Granola Mix
        <br>• Fruit Snacks
      `;
      break;

    case "focus":
      result = `
        🧠 Focus Mode:
        <br>• Nut Mix
        <br>• Dark Chocolate Bites
      `;
      break;

    case "sweet":
      result = `
        🍫 Sweet Craving:
        <br>• Dark Chocolate Bites
        <br>• Coconut Energy Balls
      `;
      break;

    default:
      result = "Try selecting a category";
  }

  box.innerHTML = result;
}