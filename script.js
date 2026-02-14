const messages = [
    "Quieres ser mi san valentin?",
    "¿Estás segura?",
    "Podemos jugar al minecraft juntos, piensalo",
    "Podemos ver series juntitos",
    "Fokiu",
    "Te enseñare a programar wee",
    "Por favor, te regalare ajolotes y diamantes",
    "Si pones que no me ire 10 mil años"
];
let messageIndex = 0;
let yesScale = 1;

// Elementos DOM
const envelope = document.getElementById('envelope');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const questionCard = document.getElementById('questionCard');
const messageEl = document.getElementById('message');
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const celebration = document.getElementById('celebration');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = musicBtn.querySelector('.music-icon');

const music = new Audio('https://res.cloudinary.com/dg9bfwz2y/video/upload/v1771101787/Los_Retros_-_Someone_To_Spend_Time_With_rvhc4y.mp3');
music.loop = true;
music.volume = 0.3;
let isPlaying = false;

// Control de música
musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicIcon.textContent = '🔇';
        musicBtn.classList.remove('playing');
    } else {
        music.play().catch(e => console.log('Error en la musica xd:', e));
        musicIcon.textContent = '🔊';
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// Crear corazones flotantes
for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 3 + 's';
    document.getElementById('heartsContainer').appendChild(heart);
}

// Abrir sobre
envelopeWrapper.addEventListener('click', function() {
    if (!envelope.classList.contains('open')) {
        envelope.classList.add('open');
        envelopeWrapper.classList.add('opened');
        setTimeout(() => questionCard.classList.add('show'), 500);
    }
});

// Botón SÍ
btnYes.addEventListener('click', function() {
    celebration.classList.add('show');
    for (let i = 0; i < 50; i++) createConfetti();
});

// boton para que crezca el si al pulsar el no
btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    yesScale += 0.3;
    btnYes.style.transform = `scale(${yesScale})`;
    
    messageIndex++;
    if (messageIndex < messages.length) {
        messageEl.textContent = messages[messageIndex];
    }
});

// Crear corazones al hacer click al si
function createConfetti() {
    const confetti = document.createElement('div');
    const emojis = ['❤️', '💕', '💖', '💗', '💝'];
    confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    confetti.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: -50px;
        font-size: ${Math.random() * 20 + 20}px;
        z-index: 9999;
        pointer-events: none;
    `;
    document.body.appendChild(confetti);

    const duration = Math.random() * 3 + 2;
    confetti.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration * 1000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });

    setTimeout(() => confetti.remove(), duration * 1000);
}
