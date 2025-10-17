const canvas = document.getElementById("binary-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fontSize = 25;
const gravity = 0.01;
const bounceChance = 0.9;
const densityMultiplier = 5; // 🔼 Increase this to get more particles

let particles = [];

function getImageBounds() {
  const image = document.querySelector('.center-image img');
  const rect = image.getBoundingClientRect();
  return {
    top: rect.top,
    bottom: rect.bottom,
    left: rect.left,
    right: rect.right
  };
}

function spawnParticle(x) {
  return {
    x: x * fontSize + Math.random() * fontSize, // small random offset
    y: 0,
    vx: 0,
    vy: fontSize * 0.3,
    char: Math.random() < 0.5 ? "0" : "1",
    bounced: false,
    fading: false,
    alpha: 1
  };
}

function createParticles() {
  particles = [];
  const columns = Math.floor(canvas.width / fontSize);
  for (let i = 0; i < columns * densityMultiplier; i++) {
    const column = Math.floor(Math.random() * columns);
    particles.push(spawnParticle(column));
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${fontSize}px monospace`;

  const image = getImageBounds();

  particles.forEach((p, index) => {
    // Apply gravity and movement
    p.vy += gravity;
    p.x += p.vx;
    p.y += p.vy;

    // Bounce only if within image bounds
    if (
      !p.bounced &&
      p.y >= image.top - fontSize &&
      p.y <= image.bottom &&
      p.x >= image.left &&
      p.x <= image.right
    ) {
      if (Math.random() < bounceChance) {
        p.vy = -Math.random() * 3 - 1.5;
        p.vx = (Math.random() - 0.5) * 3;
        p.bounced = true;
      }
    }

    // Fading out
    if (p.y > canvas.height || p.x < 0 || p.x > canvas.width) {
      p.fading = true;
    }

    if (p.fading) {
      p.alpha -= 0.02;
    }

    // Draw the character
    ctx.fillStyle = `rgba(0, 255, 0, ${p.alpha})`;
    ctx.shadowColor = `rgba(0, 255, 0, ${p.alpha})`;
    ctx.shadowBlur = p.bounced ? 8 : 0;

    ctx.fillText(p.char, p.x, p.y);

    // Reset if faded
    if (p.alpha <= 0) {
      const col = Math.floor(Math.random() * (canvas.width / fontSize));
      particles[index] = spawnParticle(col);
    }
  });

  requestAnimationFrame(draw);
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createParticles();
});

createParticles();
draw();
