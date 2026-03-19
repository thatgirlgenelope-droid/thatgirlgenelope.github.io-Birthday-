const celebrateBtn = document.getElementById("celebrateBtn");
const messageEl = document.getElementById("message");
const nameEl = document.getElementById("name");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

const messages = [
  "Thanks to you my highschool years were unforgettable, You are the closest friend I have and I am so grateful for you. Happy birthday!",
  "Please don't go bald, Love you!",
  "I hope you one day find your white man :)",
  "isn't it crazy how our friendship is three years old? You're so funny and understanding, you are the most amazing person I know!",
  "Yes I did spend days learning how to make this, but it was fun. Happy birthday queen!👑",
  "Girl.. you are the best ho, don't ever change.",
  "Stop saying you are ugly, you have the voice, the body, the personality, and the looks. bithc, you are the package tf.",
  "I hope the website is actually working, if it is—you can see this message, if you can't then i'm probably crying in the corner rn.",
  "I tried to make this teal and yellow themed because those are your favorite colors, can you tell? I hope you like it!",
];

const names = ["Bestie", "Queen", "That Ho", "Chips Ahoy", "The One and Only Shey"];
const confetti = [];
const colors = ["#78c2e7", "#fefb91", "#066595", "#bbc113f6", "#53b3ff"];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createBurst() {
  const amount = 160;
  const cx = window.innerWidth * (0.3 + Math.random() * 0.4);
  const cy = window.innerHeight * (0.2 + Math.random() * 0.25);

  for (let i = 0; i < amount; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 4.5;

    confetti.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: 3 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 70 + Math.random() * 40,
      tilt: Math.random() * Math.PI
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = confetti.length - 1; i >= 0; i -= 1) {
    const c = confetti[i];
    c.x += c.vx;
    c.y += c.vy;
    c.vy += 0.05;
    c.life -= 1;
    c.tilt += 0.15;

    if (c.life <= 0 || c.y > canvas.height + 20) {
      confetti.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(Math.sin(c.tilt));
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
    ctx.restore();
  }

  requestAnimationFrame(drawConfetti);
}

function randomFrom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

celebrateBtn.addEventListener("click", () => {
  document.body.classList.add("party");
  messageEl.textContent = randomFrom(messages);
  nameEl.textContent = randomFrom(names);
  createBurst();

  setTimeout(() => {
    document.body.classList.remove("party");
  }, 420);
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
drawConfetti();
