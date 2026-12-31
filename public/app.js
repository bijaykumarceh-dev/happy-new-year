const wishesByCategory = {
  "Love & Happiness": [
    "May this New Year wrap you in love, fill your days with laughter, and leave your heart with a thousand beautiful memories.",
    "May every sunrise bring you closer to joy, every moment feel like a little celebration, and love find you wherever you go.",
    "Wishing you a year of gentle days, deep laughter, and the kind of happiness that stays long after the celebrations end."
  ],
  Family: [
    "May our home be filled with warm hugs, shared laughter, and countless reasons to be grateful for one another this year.",
    "Wishing you a year of treasured family memories and a little extra magic in all the ordinary days.",
    "May the New Year bring our family good health, brighter days, and more memories we will tell for years to come."
  ],
  Friends: [
    "Here's to ridiculous laughter, showing up for the people you love, and making stories you'll never stop telling.",
    "May your year be full of good people, spontaneous adventures, and the kind of friendship that makes every day brighter.",
    "Wishing you big dreams, belly laughs, and plenty of new memories to share in the year ahead."
  ],
  Motivation: [
    "May you meet every challenge with courage, every new day with hope, and every dream with the belief that you can make it real.",
    "A fresh year is a fresh page. Fill it with brave choices, small victories, and the life you have been working toward.",
    "Keep going, keep growing, and remember: your next beautiful beginning can start with one small step."
  ],
  Success: [
    "May your hard work find its moment, your bold ideas take flight, and success arrive in ways that make you proud.",
    "Wishing you clear goals, bright opportunities, and the confidence to turn each one into something extraordinary.",
    "May the year ahead open new doors, reward your persistence, and bring you closer to everything you aspire to be."
  ],
  General: [
    "May this New Year bring you happiness, success, peace and beautiful memories. Keep smiling and keep shining!",
    "Wishing you peaceful mornings, joyful surprises, good health, and a year that feels a little more like you.",
    "May the year ahead be kind to you, full of possibility, and sprinkled with moments that take your breath away."
  ]
};

const wishForm = document.querySelector("#wish-form");
const greetingMessage = document.querySelector("#greeting-message");
const wishActions = document.querySelector("#wish-actions");
const wishStatus = document.querySelector("#wish-status");
let lastWish = "";

function createWish() {
  const sender = document.querySelector("#sender-name").value.trim();
  const recipient = document.querySelector("#recipient-name").value.trim();
  const category = document.querySelector("#wish-category").value;
  const choices = wishesByCategory[category] || wishesByCategory.General;
  let wish = choices[Math.floor(Math.random() * choices.length)];
  if (choices.length > 1 && wish === lastWish) {
    wish = choices[(choices.indexOf(wish) + 1 + Math.floor(Math.random() * (choices.length - 1))) % choices.length];
  }
  lastWish = wish;
  greetingMessage.value = `Dear ${recipient},\n\n${wish}\n\nWith Best Wishes,\n${sender}`;
  wishActions.hidden = false;
  wishStatus.textContent = "";
  const card = document.querySelector("#greeting-card");
  card.classList.remove("card-arrive");
  void card.offsetWidth;
  card.classList.add("card-arrive");
}

wishForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (wishForm.reportValidity()) createWish();
});

document.querySelector("#regenerate-wish").addEventListener("click", createWish);
document.querySelector("#copy-wish").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(greetingMessage.value);
    wishStatus.textContent = "Your wish has been copied.";
  } catch {
    greetingMessage.focus();
    greetingMessage.select();
    const copied = document.execCommand("copy");
    wishStatus.textContent = copied ? "Your wish has been copied." : "Copy was unavailable. Select and copy your wish.";
  }
});
document.querySelector("#share-whatsapp").addEventListener("click", () => {
  const siteUrl = `${window.location.origin}${window.location.pathname}`;
  const sender = document.querySelector("#sender-name").value.trim();
  const recipient = document.querySelector("#recipient-name").value.trim();
  const shareText = `${greetingMessage.value}\n\nFrom: ${sender}\nFor: ${recipient}\n\nMake your own New Year wish: ${siteUrl}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener,noreferrer");
});

const targetDate = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
function updateCountdown() {
  const remaining = Math.max(0, targetDate - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.querySelector("#days").textContent = String(days).padStart(3, "0");
  document.querySelector("#hours").textContent = String(hours).padStart(2, "0");
  document.querySelector("#minutes").textContent = String(minutes).padStart(2, "0");
  document.querySelector("#seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const skyCanvas = document.querySelector(".sky");
const skyContext = skyCanvas.getContext("2d");
const fireworksCanvas = document.querySelector(".fireworks-canvas");
const fireworksContext = fireworksCanvas.getContext("2d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const colors = ["#ffd166", "#ff3b4f", "#378bff", "#22d873", "#b16cff", "#ff60bd", "#36e7f2"];
const starCount = Math.min(85, Math.floor(window.innerWidth / 15));
const stars = Array.from({ length: starCount }, () => ({
  x: Math.random(),
  y: Math.random(),
  size: Math.random() * 1.2 + .35,
  alpha: Math.random() * .45 + .12
}));
const particles = [];
const rockets = [];
const scheduledLaunches = [];
const deviceMemory = navigator.deviceMemory || 4;
const cpuCores = navigator.hardwareConcurrency || 4;
const lowPowerDevice = deviceMemory <= 4 || cpuCores <= 4;
const maxParticles = prefersReducedMotion.matches ? 360 : (lowPowerDevice ? 1050 : 2200);
const particlesPerBurst = prefersReducedMotion.matches ? 72 : (lowPowerDevice ? 220 : 300);
const palette = {
  gold: "#ffd166",
  red: "#ff3b4f",
  blue: "#378bff",
  green: "#22d873",
  purple: "#b16cff",
  pink: "#ff60bd",
  cyan: "#36e7f2"
};
let sceneTime = 0;
let previousFrame = 0;
let animationFrame = 0;
let soundEnabled = false;
let audioContext;
let noiseBuffer;
let musicTimer;
let noteIndex = 0;
const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
const musicButton = document.querySelector(".music-toggle");

function resizeCanvases() {
  const ratio = Math.min(window.devicePixelRatio || 1, lowPowerDevice ? 1 : 1.5);
  for (const canvas of [skyCanvas, fireworksCanvas]) {
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
  }
  skyContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  skyContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    skyContext.globalAlpha = star.alpha;
    skyContext.fillStyle = "#f4dfa2";
    skyContext.fillRect(star.x * window.innerWidth, star.y * window.innerHeight, star.size, star.size);
  }
  skyContext.globalAlpha = 1;
}

function scheduleFrame() {
  if (!animationFrame && !document.hidden) {
    previousFrame = 0;
    animationFrame = requestAnimationFrame(renderFireworks);
  }
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function createRocket(xRatio) {
  const startX = randomBetween(window.innerWidth * .12, window.innerWidth * .88);
  const targetX = xRatio == null ? startX : xRatio * window.innerWidth;
  const startY = window.innerHeight + 12;
  const targetY = randomBetween(window.innerHeight * .16, window.innerHeight * .49);
  const flightTime = randomBetween(.85, 1.25);
  playLaunchSound();
  rockets.push({
    x: startX,
    y: startY,
    vx: (targetX - startX) / flightTime,
    vy: -(startY - targetY) / flightTime,
    targetY,
    age: 0,
    trail: new Float32Array(18),
    trailLength: 0,
    trailIndex: 0,
    color: colors[Math.floor(Math.random() * colors.length)],
    type: ["chrysanthemum", "peony", "ring", "willow", "star", "multi"][Math.floor(Math.random() * 6)]
  });
}

function scheduleBurstSequence() {
  speakNewYear();
  const count = prefersReducedMotion.matches ? 3 : 6;
  let delay = sceneTime;
  for (let i = 0; i < count; i += 1) {
    if (scheduledLaunches.length >= 30) break;
    delay += i === 0 ? 0 : randomBetween(.28, .58);
    scheduledLaunches.push({ at: delay, x: randomBetween(.12, .88) });
  }
  scheduledLaunches.sort((first, second) => first.at - second.at);
  scheduleFrame();
}

function makeParticle(x, y, angle, speed, color, type) {
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    color,
    age: 0,
    life: (type === "willow" ? randomBetween(2.5, 3.5) : randomBetween(1.5, 2.35))
      * (prefersReducedMotion.matches ? .65 : 1),
    gravity: type === "willow" ? 205 : (type === "chrysanthemum" ? 125 : 108),
    drag: type === "willow" ? .994 : .986,
    trail: new Float32Array(10),
    trailLength: 0,
    trailIndex: 0,
    twinkle: Math.random() > .72,
    twinklePhase: randomBetween(0, Math.PI * 2)
  };
}

function explode(rocket) {
  playFireworkSound();
  const count = Math.min(particlesPerBurst, maxParticles - particles.length);
  if (count <= 0) return;
  const type = rocket.type;
  const primary = rocket.color;
  const secondary = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < count; i += 1) {
    const step = (Math.PI * 2) / count;
    const angle = i * step + randomBetween(-.025, .025);
    let speed = randomBetween(125, 285);
    if (type === "peony") speed = randomBetween(190, 300);
    if (type === "ring") speed = randomBetween(215, 235);
    if (type === "willow") speed = randomBetween(90, 210);
    if (type === "star") speed *= .48 + .52 * Math.pow(Math.max(0, Math.cos(angle * 5)), 4);
    if (type === "chrysanthemum") speed *= randomBetween(.82, 1.12);
    const color = type === "multi"
      ? colors[Math.floor(i / Math.max(1, Math.floor(count / colors.length))) % colors.length]
      : (type === "star" && Math.floor(i / 4) % 2 ? secondary : primary);
    particles.push(makeParticle(rocket.x, rocket.y, angle, speed, color, type));
  }
}

function updateParticle(particle, dt) {
  particle.age += dt;
  const drag = Math.pow(particle.drag, dt * 60);
  particle.vx *= drag;
  particle.vy = particle.vy * drag + particle.gravity * dt;
  particle.x += particle.vx * dt;
  particle.y += particle.vy * dt;
  addTrailPoint(particle, particle.x, particle.y);
}

function addTrailPoint(item, x, y) {
  const capacity = item.trail.length / 2;
  item.trail[item.trailIndex * 2] = x;
  item.trail[item.trailIndex * 2 + 1] = y;
  item.trailIndex = (item.trailIndex + 1) % capacity;
  item.trailLength = Math.min(item.trailLength + 1, capacity);
}

function drawTrail(item) {
  if (item.trailLength < 2) return;
  const capacity = item.trail.length / 2;
  const firstPoint = (item.trailIndex - item.trailLength + capacity) % capacity;
  fireworksContext.beginPath();
  fireworksContext.moveTo(item.trail[firstPoint * 2], item.trail[firstPoint * 2 + 1]);
  for (let i = 1; i < item.trailLength; i += 1) {
    const point = (firstPoint + i) % capacity;
    fireworksContext.lineTo(item.trail[point * 2], item.trail[point * 2 + 1]);
  }
  fireworksContext.stroke();
}

function drawParticle(particle) {
  const fade = Math.max(0, 1 - particle.age / particle.life);
  if (fade <= 0) return;
  const shimmer = particle.twinkle
    ? .84 + .16 * Math.sin(particle.age * 12 + particle.twinklePhase)
    : 1;
  fireworksContext.globalAlpha = Math.min(.8, fade * shimmer);
  fireworksContext.strokeStyle = particle.color;
  fireworksContext.lineWidth = 1.25 * fade + .25;
  fireworksContext.shadowColor = particle.color;
  fireworksContext.shadowBlur = lowPowerDevice ? 0 : 5;
  drawTrail(particle);
  fireworksContext.fillStyle = "#fff7df";
  fireworksContext.beginPath();
  fireworksContext.arc(particle.x, particle.y, Math.max(.6, 1.5 * fade), 0, Math.PI * 2);
  fireworksContext.fill();
}

function drawRocket(rocket) {
  fireworksContext.globalAlpha = Math.max(0, 1 - rocket.age / 1.3);
  fireworksContext.strokeStyle = rocket.color;
  fireworksContext.lineWidth = 2;
  fireworksContext.shadowColor = rocket.color;
  fireworksContext.shadowBlur = lowPowerDevice ? 4 : 12;
  drawTrail(rocket);
  fireworksContext.fillStyle = "#fff9df";
  fireworksContext.beginPath();
  fireworksContext.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
  fireworksContext.fill();
}

function renderFireworks(timestamp) {
  animationFrame = 0;
  if (document.hidden) return;
  if (lowPowerDevice && previousFrame && timestamp - previousFrame < 1000 / 30) {
    animationFrame = requestAnimationFrame(renderFireworks);
    return;
  }
  const dt = previousFrame ? Math.min((timestamp - previousFrame) / 1000, .033) : 0;
  previousFrame = timestamp;
  sceneTime += dt;
  fireworksContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  fireworksContext.globalCompositeOperation = "lighter";

  while (scheduledLaunches.length && scheduledLaunches[0].at <= sceneTime) {
    createRocket(scheduledLaunches.shift().x);
  }
  for (let i = rockets.length - 1; i >= 0; i -= 1) {
    const rocket = rockets[i];
    rocket.age += dt;
    addTrailPoint(rocket, rocket.x, rocket.y);
    rocket.x += rocket.vx * dt;
    rocket.y += rocket.vy * dt;
    rocket.vy += 155 * dt;
    drawRocket(rocket);
    if (rocket.y <= rocket.targetY || rocket.age > 1.8) {
      explode(rocket);
      rockets[i] = rockets[rockets.length - 1];
      rockets.pop();
    }
  }
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const particle = particles[i];
    updateParticle(particle, dt);
    drawParticle(particle);
    if (particle.age >= particle.life) {
      particles[i] = particles[particles.length - 1];
      particles.pop();
    }
  }
  fireworksContext.globalAlpha = 1;
  fireworksContext.globalCompositeOperation = "source-over";
  fireworksContext.shadowBlur = 0;

  if (scheduledLaunches.length || rockets.length || particles.length) {
    animationFrame = requestAnimationFrame(renderFireworks);
  } else {
    fireworksContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function getNoiseBuffer() {
  if (noiseBuffer) return noiseBuffer;
  const duration = 1;
  noiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * duration), audioContext.sampleRate);
  const samples = noiseBuffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  return noiseBuffer;
}

function playLaunchSound() {
  if (!soundEnabled || !audioContext) return;
  const now = audioContext.currentTime;
  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(550, now);
  filter.frequency.exponentialRampToValueAtTime(1500, now + .32);
  gain.gain.setValueAtTime(.0001, now);
  gain.gain.exponentialRampToValueAtTime(.035, now + .025);
  gain.gain.exponentialRampToValueAtTime(.0001, now + .34);
  noise.buffer = getNoiseBuffer();
  noise.connect(filter).connect(gain).connect(audioContext.destination);
  noise.start(now);
  noise.stop(now + .36);
}

function playFireworkSound() {
  if (!soundEnabled || !audioContext) return;
  const now = audioContext.currentTime;
  const buffer = getNoiseBuffer();
  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  filter.type = "lowpass";
  filter.frequency.value = 1800;
  gain.gain.setValueAtTime(.0001, now);
  gain.gain.exponentialRampToValueAtTime(.13, now + .025);
  gain.gain.exponentialRampToValueAtTime(.0001, now + .6);
  noise.buffer = buffer;
  noise.connect(filter).connect(gain).connect(audioContext.destination);
  noise.start(now);
  noise.stop(now + .62);

  const crackle = audioContext.createBufferSource();
  const crackleFilter = audioContext.createBiquadFilter();
  const crackleGain = audioContext.createGain();
  crackleFilter.type = "highpass";
  crackleFilter.frequency.value = 2100;
  crackleGain.gain.setValueAtTime(.0001, now);
  crackleGain.gain.exponentialRampToValueAtTime(.09, now + .012);
  crackleGain.gain.exponentialRampToValueAtTime(.0001, now + .07);
  crackleGain.gain.setValueAtTime(.0001, now + .105);
  crackleGain.gain.exponentialRampToValueAtTime(.06, now + .118);
  crackleGain.gain.exponentialRampToValueAtTime(.0001, now + .18);
  crackleGain.gain.setValueAtTime(.0001, now + .22);
  crackleGain.gain.exponentialRampToValueAtTime(.035, now + .235);
  crackleGain.gain.exponentialRampToValueAtTime(.0001, now + .29);
  crackle.buffer = buffer;
  crackle.connect(crackleFilter).connect(crackleGain).connect(audioContext.destination);
  crackle.start(now);
  crackle.stop(now + .3);

  const boom = audioContext.createOscillator();
  const boomGain = audioContext.createGain();
  boom.type = "sine";
  boom.frequency.setValueAtTime(90, now);
  boom.frequency.exponentialRampToValueAtTime(38, now + .25);
  boomGain.gain.setValueAtTime(.0001, now);
  boomGain.gain.exponentialRampToValueAtTime(.16, now + .02);
  boomGain.gain.exponentialRampToValueAtTime(.0001, now + .4);
  boom.connect(boomGain).connect(audioContext.destination);
  boom.start(now);
  boom.stop(now + .42);
}

function speakNewYear() {
  if (!soundEnabled || !window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") return;
  window.speechSynthesis.cancel();
  const greeting = new window.SpeechSynthesisUtterance("Happy New Year!");
  greeting.lang = "en-US";
  greeting.rate = .9;
  greeting.pitch = 1.08;
  greeting.volume = .9;
  window.speechSynthesis.speak(greeting);
}

document.querySelectorAll(".launch-fireworks").forEach((button) => {
  button.addEventListener("click", () => {
    scheduleBurstSequence();
  });
});

function playNote() {
  if (!audioContext || !soundEnabled) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = notes[noteIndex % notes.length];
  gain.gain.setValueAtTime(.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.025, audioContext.currentTime + .04);
  gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .55);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + .58);
  noteIndex += 1;
}

musicButton.addEventListener("click", async () => {
  if (soundEnabled) {
    soundEnabled = false;
    window.clearInterval(musicTimer);
    musicTimer = undefined;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Turn celebration sound on");
    musicButton.querySelector(".music-label").textContent = "Sound off";
    return;
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    musicButton.setAttribute("aria-label", "Celebration sound is not supported in this browser");
    musicButton.querySelector(".music-label").textContent = "Sound unavailable";
    return;
  }
  audioContext ||= new AudioContextClass();
  try {
    await audioContext.resume();
  } catch {
    musicButton.setAttribute("aria-label", "Celebration sound could not be started");
    musicButton.querySelector(".music-label").textContent = "Sound unavailable";
    return;
  }
  soundEnabled = true;
  playNote();
  musicTimer = window.setInterval(playNote, 760);
  musicButton.setAttribute("aria-pressed", "true");
  musicButton.setAttribute("aria-label", "Turn celebration sound off");
  musicButton.querySelector(".music-label").textContent = "Sound on";
});

document.querySelector("#greeting-card").classList.add("card-arrive");
window.addEventListener("resize", resizeCanvases, { passive: true });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    previousFrame = 0;
    window.clearInterval(musicTimer);
    musicTimer = undefined;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    return;
  }
  if (soundEnabled && !musicTimer) {
    playNote();
    musicTimer = window.setInterval(playNote, 760);
  }
  if (scheduledLaunches.length || rockets.length || particles.length) scheduleFrame();
});
resizeCanvases();
