let romanticInterval = null;

function nextPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');

    if (pageId === 'envelopePage') resetEnvelopeScene();
    if (pageId === 'finalPage') startRomanticEffects();
    else stopRomanticEffects();
}

function startMusic() {
    const music = document.getElementById('bgMusic');
    music.volume = 0.3;
    music.play();
}

function showYesPopup() {
    nextPage('yesPopup');
}

function resetEnvelopeScene() {
    document.getElementById('envelope').classList.remove('closed');
    document.getElementById('wrapper').classList.remove('fly');
    document.getElementById('heart').classList.remove('show');
    document.getElementById('finalConfirm').style.display = "block";
}

function closeAndSend() {
    const envelope = document.getElementById('envelope');
    const wrapper = document.getElementById('wrapper');
    const heart = document.getElementById('heart');
    const btn = document.getElementById('finalConfirm');

    btn.style.display = "none";
    envelope.classList.add('closed');

    setTimeout(() => heart.classList.add('show'), 800);
    setTimeout(() => wrapper.classList.add('fly'), 1500);
    setTimeout(() => nextPage('finalPage'), 3000);
}

function startRomanticEffects() {
    const container = document.getElementById('romanticEffects');
    container.innerHTML = "";

    const symbols = ["❤️","🌹","💖","💕"];

    romanticInterval = setInterval(() => {
        const el = document.createElement("div");
        el.className = "floating";
        el.innerHTML = symbols[Math.floor(Math.random()*symbols.length)];
        el.style.left = Math.random()*100 + "vw";
        el.style.fontSize = (20 + Math.random()*30) + "px";
        el.style.animationDuration = (3 + Math.random()*3) + "s";

        container.appendChild(el);

        setTimeout(()=>el.remove(),6000);

    }, 400);
}

function stopRomanticEffects() {
    clearInterval(romanticInterval);
}
function goHome() {
    stopRomanticEffects();
    nextPage('page1');
}
function showHeartMessage() {
    const popup = document.getElementById('heartPopup');
    popup.classList.add('show');

    setTimeout(() => {
        popup.classList.remove('show');
    }, 2000);
}
function openCollage() {
    const heart = document.getElementById('mainHeart');
    const collage = document.getElementById('heartCollage');

    heart.style.opacity = "0";

    setTimeout(() => {
        heart.style.display = "none";
        collage.classList.add("show");
        startPetals();
    }, 500);
}
/* ===== IMAGE VIEWER ===== */

document.querySelectorAll('.photo img').forEach(img => {
    img.addEventListener('click', function() {
        document.getElementById('viewerImg').src = this.src;
        document.getElementById('imageViewer').style.display = "flex";
    });
});

function closeViewer() {
    document.getElementById('imageViewer').style.display = "none";
}

/* ===== FLOATING PETALS ===== */

function startPetals() {
    const container = document.getElementById('petals');

    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = "petal";
        petal.innerHTML = "🌸";
        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = (3 + Math.random() * 4) + "s";

        container.appendChild(petal);

        setTimeout(() => petal.remove(), 7000);

    }, 500);
}
/* ===== HOME FLOATING PARTICLES ===== */

function createParticles() {
    const container = document.querySelector('.home-particles');

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('span');

        particle.innerHTML = "💖";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.animationDuration = (6 + Math.random() * 6) + "s";
        particle.style.opacity = Math.random();

        container.appendChild(particle);
    }
}

createParticles();
function nextPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}
