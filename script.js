// DOM Elements
const enterBtn = document.getElementById('enter-btn');
const hero = document.getElementById('hero');
const mainContent = document.getElementById('main-content');
const galleryGrid = document.getElementById('gallery-grid');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalText = document.getElementById('modal-text');
const closeModal = document.querySelector('.close-modal');

// Game Elements
const gameImg = document.getElementById('game-img');
const gameDateInput = document.getElementById('game-date');
const checkDateBtn = document.getElementById('check-date-btn');
const gameFeedback = document.getElementById('game-feedback');
const nextGameImgBtn = document.getElementById('next-game-img');

// Marquee Elements
const marqueeContent = document.getElementById('marquee-content');

let currentGamePhoto = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMarquee();
    initGallery();
    initGame();
});

// Marquee Logic
function initMarquee() {
    // Duplicate photos to ensure seamless scrolling
    const photosToDisplay = [...photosData, ...photosData];

    photosToDisplay.forEach(photo => {
        const img = document.createElement('img');
        img.src = photo.src;
        img.className = 'marquee-img';
        img.alt = 'Recuerdo';
        marqueeContent.appendChild(img);
    });
}

// Enter Button Logic
enterBtn.addEventListener('click', () => {
    hero.style.transition = 'opacity 0.5s ease';
    hero.style.opacity = '0';

    setTimeout(() => {
        hero.style.display = 'none';
        mainContent.style.display = 'block';

        // Trigger reflow
        void mainContent.offsetWidth;

        mainContent.style.opacity = '1';

        // Confetti explosion
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#9c80a1', '#6c4675', '#ffffff']
        });
    }, 500);
});

// Gallery Logic
function initGallery() {
    photosData.forEach(photo => {
        const card = document.createElement('div');
        card.className = 'photo-card';

        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = `Foto ${photo.id}`;
        img.loading = 'lazy';

        card.appendChild(img);

        card.addEventListener('click', () => {
            openModal(photo);
        });

        galleryGrid.appendChild(card);
    });
}

// Modal Logic
function openModal(photo) {
    modalImg.src = photo.src;
    modalText.textContent = photo.text;
    modal.style.display = 'flex';
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Game Logic
function initGame() {
    loadRandomGamePhoto();

    checkDateBtn.addEventListener('click', checkDate);
    nextGameImgBtn.addEventListener('click', () => {
        loadRandomGamePhoto();
        gameFeedback.textContent = '';
        gameDateInput.value = '';
        nextGameImgBtn.style.display = 'none';
        checkDateBtn.style.display = 'inline-block';
    });
}

function loadRandomGamePhoto() {
    const randomIndex = Math.floor(Math.random() * photosData.length);
    currentGamePhoto = photosData[randomIndex];
    gameImg.src = currentGamePhoto.src;
}

function checkDate() {
    const userDate = new Date(gameDateInput.value);
    const actualDate = new Date(currentGamePhoto.date);

    if (isNaN(userDate.getTime())) {
        gameFeedback.textContent = 'Por favor, selecciona una fecha válida.';
        gameFeedback.className = 'error';
        return;
    }

    // Calculate difference in months
    const diffTime = Math.abs(userDate - actualDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // 1 month approx 30 days
    if (diffDays <= 31) {
        gameFeedback.textContent = '¡Si, te acordaste! 🎉 (sos una bora pro)';
        gameFeedback.className = 'success';
        confetti({
            particleCount: 100,
            spread: 60,
            origin: { y: 0.7 }
        });
        checkDateBtn.style.display = 'none';
        nextGameImgBtn.style.display = 'inline-block';
    } else {
        gameFeedback.textContent = 'Mmm... no pipipi.';
        gameFeedback.className = 'error';
    }
}
