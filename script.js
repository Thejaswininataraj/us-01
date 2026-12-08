
const loveLetter = `My dearest PAAPA, 💜

Hiiii my baby, my handsome hubby,
my favourite person and my forever home! 🥺🫂

Sometimes I look at you and wonder how lucky I am to have you as my husband.

You are my favourite notification, my happiest thought, my safest place and the reason behind so many of my smiles. 🙈💕

I love annoying you, teasing you, talking to you and stealing your attention. But more than anything, I love being your wife.

Even on the days when we fight, when I irritate you or when I act like a little baby, please remember that my heart always belongs to you. 🥹💗

I love you more than anything else in the whole world.

Thank you for being my person.

I want to grow old with you, laugh at silly things with you, make beautiful memories with you and hold your hand through every phase of life. 💍

If I had a thousand lifetimes, I would search for you and choose you in every single one.

I love you yesterday, today, tomorrow and forever.

Mwahhhhhhhhh! 💋💋💋

You are officially stuck with your crazy Wifey forever! 🤭♾️💜`;

let typingTimer;
let opening = false;

// Switch between screens
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    document.getElementById(id).classList.add('active');

    window.scrollTo(0, 0);

    burst(['💗', '💕', '💜', '✨'], 25);
}

// Open the envelope
function openLetter() {
    if (opening) return;

    opening = true;
playLoveSong();
    document.getElementById('loveEnvelope')
        .classList.add('open');

    burst(['💌', '💗', '💜', '✨'], 35);

    setTimeout(() => {
        showScreen('letter');
        typeLetter();
    }, 2500);
}

// Romantic typing animation
function typeLetter() {

    clearInterval(typingTimer);

    document.getElementById('finalSurprise').hidden = true;

    const text = document.getElementById('letterText');

    text.textContent = '';

    let index = 0;
    const characters = Array.from(loveLetter);

    typingTimer = setInterval(() => {

        if (index < characters.length) {

            text.textContent += characters[index];
            index++;

        } else {

            clearInterval(typingTimer);

            revealFinalSurprise();

        }

    }, 85);
}

// Continuous floating hearts
function createHeart() {
    const heart = document.createElement('span');

    const emojis = [
        '💗', '💜', '💕', '💖',
        '💓', '💞', '✨', '🩷', '💋'
    ];

    heart.className = 'floating-heart';

    heart.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + '%';

    heart.style.fontSize =
        15 + Math.random() * 25 + 'px';

    heart.style.animationDuration =
        5 + Math.random() * 5 + 's';

    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 350);

// Emoji explosion
function burst(emojis, count, x, y) {
    x = x ?? window.innerWidth / 2;
    y = y ?? window.innerHeight / 2;

    for (let i = 0; i < count; i++) {
        const emoji = document.createElement('span');

        emoji.className = 'burst';

        emoji.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.left = x + 'px';
        emoji.style.top = y + 'px';

        emoji.style.fontSize =
            20 + Math.random() * 25 + 'px';

        emoji.style.setProperty(
            '--x', (Math.random() - 0.5) * 600 + 'px'
        );

        emoji.style.setProperty(
            '--y', (Math.random() - 0.5) * 600 + 'px'
        );

        document.body.appendChild(emoji);

        setTimeout(() => emoji.remove(), 1700);
    }
}

//  Unlimited kisses
// Unlimited kisses from Wifey

function sendKisses() {

    showLovePopup(
        'stickers/kiss.gif',
        'Mwahhhhhhhhh! 💋😘',
        '999999999 kisses for my handsome husband! ' +
        'One on your forehead, one on your nose, ' +
        'and unlimited kisses on your cheeks! 🙈💋💜'
    );

    burst(['💋', '😘', '💗', '💕', '💜'], 80);
}


// Tightest hugs from Wifey

function sendHugs() {

    showLovePopup(
        'stickers/hug.gif',
        'Come Here, My Baby! 🥺🫂',
        'Close your eyes and imagine your Wifey ' +
        'holding you tightly, resting her head on ' +
        'your chest and never letting you go! 💗♾️'
    );

    burst(['🫂', '🧸', '💗', '💞', '💜'], 80);
}


// Display romantic sticker

function showLovePopup(image, title, message) {

    document.getElementById('popupSticker').src = image;

    document.getElementById('popupTitle').textContent = title;

    document.getElementById('popupMessage').textContent = message;

    document.getElementById('lovePopup')
        .classList.add('active');
}


// Close romantic sticker

function closeLovePopup() {

    document.getElementById('lovePopup')
        .classList.remove('active');

    burst(['💗', '💜', '💋', '✨'], 30);
}

// Unlimited hugs


// Hearts on every screen tap
document.addEventListener('click', event => {
    burst(
        ['💗', '💋', '💕', '✨'],
        5,
        event.clientX,
        event.clientY
    );
});

// Restart the experience
function restart() {
    loveSong.pause();
loveSong.currentTime = 0;

welcomeSong.currentTime = 0;
playWelcomeSong();
    clearInterval(typingTimer);

    opening = false;

    document.getElementById('loveEnvelope')
        .classList.remove('open');

    document.getElementById('letterText').textContent = '';
    document.getElementById('loveMessage').textContent = '';

    showScreen('welcome');
}
function photoGlitter() {
    const frame = document.querySelector('.love-photo');

    if (!frame || !document.getElementById('welcome')
        .classList.contains('active')) return;

    const glitter = document.createElement('span');

    const symbols = ['✨', '✦', '✧', '💖', '💜', '⋆'];

    glitter.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    glitter.className = 'sparkle';

    glitter.style.left = Math.random() * 100 + '%';
    glitter.style.top = Math.random() * 100 + '%';
    glitter.style.fontSize = 8 + Math.random() * 15 + 'px';

    frame.appendChild(glitter);

    setTimeout(() => glitter.remove(), 2000);
}

setInterval(photoGlitter, 180);
function playLoveSong() {
    const player = document.getElementById('songPlayer');
    const song = document.getElementById('loveSong');

    player.hidden = false;

    if (!song.getAttribute('src')) {
        song.src =
            'https://www.youtube.com/embed/RnVffyAARfQ' +
            '?autoplay=1' +
            '&loop=1' +
            '&playlist=RnVffyAARfQ' +
            '&playsinline=1';
    }
}
// Reveal the final romantic surprise

function revealFinalSurprise() {

    document.getElementById('finalSurprise').hidden = false;

    celebrateLove();
}


// Magical shower of love

function celebrateLove() {

    burst([
        '💗', '💜', '✨', '💋',
        '💍', '💕', '🌟', '💖',
        '🫂', '🦋'
    ], 100);

    let rounds = 0;

    const celebration = setInterval(() => {

        burst([
            '✨', '💗', '💜',
            '💋', '🌟', '💕'
        ], 30);

        rounds++;

        if (rounds >= 8) {
            clearInterval(celebration);
        }

    }, 600);
}
// Romantic background music

// Two romantic background songs

const welcomeSong = document.getElementById('welcomeSong');
const loveSong = document.getElementById('loveSong');
const musicButton = document.getElementById('musicButton');

let currentSong = welcomeSong;

welcomeSong.volume = 0.5;
loveSong.volume = 0.5;


// Play welcome music

function playWelcomeSong() {

    loveSong.pause();

    currentSong = welcomeSong;

    welcomeSong.play().then(() => {
        musicButton.textContent = '🔊';
    }).catch(() => {
        musicButton.textContent = '🎵';
    });
}


// Try playing when the link opens

window.addEventListener('load', playWelcomeSong);


// Start music on first click if autoplay is blocked

document.addEventListener('click', (event) => {

    if (
        currentSong === welcomeSong &&
        welcomeSong.paused &&
        !event.target.closest('#musicButton')
    ) {
        playWelcomeSong();
    }

}, { once: true });


// Switch to the second song

function playLoveSong() {

    welcomeSong.pause();
    welcomeSong.currentTime = 0;

    currentSong = loveSong;

    loveSong.currentTime = 0;

    loveSong.play().then(() => {
        musicButton.textContent = '🔊';
    }).catch(() => {
        musicButton.textContent = '🎵';
    });
}


// Pause or resume music

function toggleMusic() {

    if (currentSong.paused) {

        currentSong.play().then(() => {
            musicButton.textContent = '🔊';
        }).catch(console.error);

    } else {

        currentSong.pause();
        musicButton.textContent = '🎵';

    }
}