// MAIN POPUP
function showMainMessage() {
  swal("🎄 Noel an lành 🎄", "Giáng sinh dui dẻ nhe cưng ❤️");
}

// HANDWRITING
const text = "Á à nhìn cái giề coi típ đi";
let i = 0;
(function write() {
  if (i < text.length) {
    document.getElementById("handwriting").innerHTML += text[i++];
    setTimeout(write, 120);
  }
})();

// LIGHTS
const lights = document.querySelector(".lights");
for (let i = 0; i < 40; i++) {
  const l = document.createElement("div");
  l.className = "light";
  l.style.background = ["red","yellow","cyan","pink"][Math.floor(Math.random()*4)];
  l.style.left = Math.random() * 260 + "px";
  l.style.top = Math.random() * 350 + "px";
  lights.appendChild(l);
}

// GIFTS
const messages = [
  "",
  "Mở đầu thấy ghéc ròi🎁",
  "Noel dui dẻ dà nhá",
  "Luôn tươi nà😄",
  "Bớt láo lại nhen ✨",
  "Ngoan ngoan nhá💖",
  "Bướng!!",
  "Ai bằng được:3",
  "iu thưn dị cơ à 💕"
];

function openGift(i) {
  swal("🎁 coi tính phí 🎁", messages[i], "success");

  for (let j = 0; j < 10; j++) {
    const h = document.createElement("div");
    h.className = "heart";
    h.innerHTML = "💖";
    h.style.left = Math.random() * window.innerWidth + "px";
    h.style.top = window.innerHeight + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2000);
  }
}

// FIREWORK
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

setInterval(() => {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;
  ["red","yellow","cyan","pink","white"].forEach(c => {
    ctx.beginPath();
    ctx.arc(x + Math.random()*80, y + Math.random()*80, 2, 0, Math.PI*2);
    ctx.fillStyle = c;
    ctx.fill();
  });
}, 1500);

