// --- Main JavaScript File ---

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMusicPlayer();
    initFloatingElements();
    initVanillaTilt();
    initConfetti();
    initPolaroidGallery();
    initCakeCut();
    initSecretLetter();
    initGames();
    initCountdown();
    initWishesWall();
    initSurprise();
});

// Theme Toggle functionality
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn.querySelector('i');
    
    themeBtn.addEventListener('click', () => {
        const isLight = document.body.getAttribute('data-theme') === 'light';
        
        if (isLight) {
            document.body.removeAttribute('data-theme');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            document.body.setAttribute('data-theme', 'light');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });
}

// Background Music functionality
function initMusicPlayer() {
    const musicBtn = document.getElementById('music-toggle');
    const audio = document.getElementById('bg-music');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.classList.remove('active');
        } else {
            audio.play().catch(e => console.log("Audio play failed:", e));
            musicBtn.classList.add('active');
            
            // Trigger a mini confetti burst when music starts
            confetti({
                particleCount: 50,
                spread: 60,
                origin: { y: 0.1, x: 0.9 },
                colors: ['#ff3366', '#8a2be2', '#00d2ff']
            });
        }
        isPlaying = !isPlaying;
    });

    // Handle Start Button click
    const startBtn = document.getElementById('start-btn');
    startBtn.addEventListener('click', () => {
        if (!isPlaying) {
            musicBtn.click(); // Auto play music if not playing
        }
        
        // Massive confetti explosion
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
          return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        // Smooth scroll to next section (to be added)
        // document.getElementById('polaroid-wall').scrollIntoView({ behavior: 'smooth' });
    });
}

// Floating Background Elements
function initFloatingElements() {
    const container = document.getElementById('floating-elements');
    const elements = ['🎈', '✨', '💖', '🎉', '🌟'];
    
    for (let i = 0; i < 20; i++) {
        const el = document.createElement('div');
        el.className = 'floating-item';
        el.innerText = elements[Math.floor(Math.random() * elements.length)];
        
        // Randomize starting position, size, and animation duration
        el.style.left = `${Math.random() * 100}vw`;
        el.style.fontSize = `${Math.random() * 2 + 1}rem`;
        el.style.animationDuration = `${Math.random() * 10 + 10}s`;
        el.style.animationDelay = `${Math.random() * -20}s`; // start at different points
        
        container.appendChild(el);
    }
}

// Initialize 3D Tilt bounds
function initVanillaTilt() {
    if (typeof VanillaTilt !== "undefined") {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }
}

// TsParticles Confetti Background setup (Subtle background falling)
function initConfetti() {
    // Relying on manual logic for sparkles / confetti
}

document.addEventListener('DOMContentLoaded', () => {
    initPolaroidGallery();
    initCakeCut();
});

// Polaroid Logic
function initPolaroidGallery() {
    const container = document.getElementById('gallery-container');
    if (!container) return;

    // Dummy image data - using placeholder unspalsh images for beautiful aesthetic
    const photos = [
        { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&q=80', caption: 'Best Day' },
        { src: 'https://images.unsplash.com/photo-1530103862676-de88ebdf4ffa?w=500&q=80', caption: 'Crazy Times' },
        { src: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=500&q=80', caption: 'Adventures' },
        { src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=500&q=80', caption: 'Smiles' },
        { src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=500&q=80', caption: 'Together' }
    ];

    photos.forEach((photo, i) => {
        const div = document.createElement('div');
        div.className = 'polaroid';
        div.innerHTML = `
            <img src="${photo.src}" alt="${photo.caption}">
            <div class="caption">${photo.caption}</div>
        `;

        // Random starting positions within container
        const rotate = Math.random() * 40 - 20; // -20 to 20 deg
        const left = Math.random() * 60 + 10; // 10% to 70%
        const top = Math.random() * 40 + 5; // 5% to 45%
        
        div.style.left = `${left}%`;
        div.style.top = `${top}%`;
        div.style.transform = `rotate(${rotate}deg)`;
        div.style.zIndex = i;

        // Drag logic
        let isDragging = false;
        let startX, startY, initialX, initialY;

        div.addEventListener('mousedown', dragStart);
        div.addEventListener('touchstart', dragStart, {passive: true});

        function dragStart(e) {
            isDragging = true;
            // Bring to front
            document.querySelectorAll('.polaroid').forEach(p => p.style.zIndex = 1);
            div.style.zIndex = 100;
            
            const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            const clientY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
            
            startX = clientX;
            startY = clientY;
            
            // Get current translation values to keep rotation but update translation
            const rect = div.getBoundingClientRect();
            // simple approach: just use offsetLeft/Top
            initialX = div.offsetLeft;
            initialY = div.offsetTop;

            document.addEventListener('mousemove', drag);
            document.addEventListener('touchmove', drag, {passive: false});
            document.addEventListener('mouseup', dragEnd);
            document.addEventListener('touchend', dragEnd);
        }

        function drag(e) {
            if (!isDragging) return;
            e.preventDefault(); // prevent scrolling while dragging on mobile
            
            const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            const clientY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
            
            const dx = clientX - startX;
            const dy = clientY - startY;
            
            div.style.left = `${initialX + dx}px`;
            div.style.top = `${initialY + dy}px`;
            // Keep rotation
            div.style.transform = `rotate(${rotate}deg) scale(1.05)`;
        }

        function dragEnd() {
            isDragging = false;
            div.style.transform = `rotate(${rotate}deg)`;
            document.removeEventListener('mousemove', drag);
            document.removeEventListener('touchmove', drag);
            document.removeEventListener('mouseup', dragEnd);
            document.removeEventListener('touchend', dragEnd);
        }

        container.appendChild(div);
    });
}

// Cake Logic
function initCakeCut() {
    const btn = document.getElementById('cut-cake-btn');
    const cake = document.getElementById('the-cake');
    const flame = document.getElementById('flame');
    
    if(!btn || !cake) return;

    btn.addEventListener('click', () => {
        // blow out candle
        if (flame) flame.style.display = 'none';
        
        cake.classList.add('cut-animation');
        btn.innerHTML = `<span>Yay! Happy Bday!</span> <i class="fas fa-heart"></i>`;
        
        // Massive confetti specific to cake
        if (typeof confetti !== "undefined") {
            confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 }
            });
        }
        
        // Play cheers sound if possible
        try {
            const audio = new Audio('https://cdn.pixabay.com/download/audio/2021/08/04/audio_c6ccf3232f.mp3?filename=crowd-cheer-ii-6263.mp3');
            audio.volume = 0.5;
            audio.play();
        } catch(e) {}
    });
}

// Secret Letter Logic
function initSecretLetter() {
    const envelopeBtn = document.getElementById('envelope-btn');
    const modal = document.getElementById('letter-modal');
    const closeBtn = document.getElementById('close-letter');

    if (!envelopeBtn || !modal) return;

    envelopeBtn.addEventListener('click', () => {
        envelopeBtn.classList.add('open');
        setTimeout(() => {
            modal.classList.add('active');
        }, 800);
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => {
            envelopeBtn.classList.remove('open');
        }, 400);
    });
}

// Games Logic
function initGames() {
    initBalloonGame();
    initMemoryGame();
}

function initBalloonGame() {
    const startBtn = document.getElementById('start-balloon-btn');
    const container = document.getElementById('balloon-container');
    const scoreEl = document.getElementById('pop-score');
    if (!startBtn || !container) return;

    let score = 0;
    let gameInterval;
    let isPlaying = false;

    const colors = ['#ff3366', '#8a2be2', '#00d2ff', '#ffeb3b', '#4caf50'];

    startBtn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        score = 0;
        scoreEl.innerText = score;
        container.innerHTML = '';
        startBtn.innerText = 'Playing...';
        
        let timeLeft = 15; // 15 seconds game
        
        gameInterval = setInterval(() => {
            createBalloon();
            timeLeft--;
            if (timeLeft <= 0) {
                endBalloonGame();
            }
        }, 800);
    });

    function createBalloon() {
        const balloon = document.createElement('div');
        balloon.className = 'game-balloon';
        balloon.style.left = `${Math.random() * 80 + 10}%`;
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random speed
        const duration = Math.random() * 2 + 2; 
        balloon.style.transition = `bottom ${duration}s linear`;
        
        container.appendChild(balloon);

        setTimeout(() => {
            balloon.style.bottom = '300px';
        }, 50);

        balloon.addEventListener('click', () => {
            score++;
            scoreEl.innerText = score;
            
            // Pop effect
            if (typeof confetti !== "undefined") {
                const rect = balloon.getBoundingClientRect();
                const x = (rect.left + rect.width / 2) / window.innerWidth;
                const y = (rect.top + rect.height / 2) / window.innerHeight;
                confetti({
                    particleCount: 15,
                    spread: 40,
                    origin: { x, y },
                    colors: [balloon.style.backgroundColor]
                });
            }
            try {
                const audio = new Audio('https://cdn.pixabay.com/download/audio/2021/08/09/audio_d3a82e987c.mp3?filename=pop-39222.mp3');
                audio.volume = 0.3;
                audio.play();
            } catch(e) {}

            balloon.remove();
        });

        setTimeout(() => {
            if (container.contains(balloon)) balloon.remove();
        }, duration * 1000);
    }

    function endBalloonGame() {
        clearInterval(gameInterval);
        isPlaying = false;
        startBtn.innerText = 'Play Again';
        container.innerHTML = `<div class="center-flex" style="height:100%; color: var(--primary-color); font-weight: bold; font-size: 1.5rem;">Time's up! Score: ${score}</div>`;
        if (score > 5) {
            confetti({ particleCount: 100, spread: 70 });
        }
    }
}

function initMemoryGame() {
    const startBtn = document.getElementById('start-memory-btn');
    const board = document.getElementById('memory-board');
    const scoreEl = document.getElementById('match-score');
    if (!startBtn || !board) return;

    const emojis = ['🎈', '🎂', '🎁', '🎉', '💖', '🌟'];
    let cards = [];
    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let matches = 0;

    startBtn.addEventListener('click', startGame);

    function startGame() {
        board.innerHTML = '';
        matches = 0;
        scoreEl.innerText = matches;
        cards = [...emojis, ...emojis];
        cards.sort(() => Math.random() - 0.5);

        cards.forEach(emoji => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.innerHTML = `
                <div class="front"></div>
                <div class="back">${emoji}</div>
            `;
            card.dataset.emoji = emoji;
            card.addEventListener('click', flipCard);
            board.appendChild(card);
        });
        startBtn.innerText = 'Restart';
    }

    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;

        this.classList.add('flipped');

        if (!hasFlippedCard) {
            hasFlippedCard = true;
            firstCard = this;
            return;
        }

        secondCard = this;
        checkForMatch();
    }

    function checkForMatch() {
        let isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

        if (isMatch) {
            disableCards();
            matches++;
            scoreEl.innerText = matches;
            if (matches === 6) {
                setTimeout(() => {
                    confetti({ particleCount: 150, spread: 100 });
                }, 500);
            }
        } else {
            unflipCards();
        }
    }

    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        firstCard.classList.add('matched');
        secondCard.classList.add('matched');
        resetBoard();
    }

    function unflipCards() {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetBoard();
        }, 1000);
    }

    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }
}

// Countdown Logic
function initCountdown() {
    const dEl = document.getElementById('days');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('mins');
    const sEl = document.getElementById('secs');
    
    if(!dEl) return;

    // Set birthday to next year or next month for demo purposes
    // Here we just set an arbitrary future date (e.g., 100 days from now)
    const bdayDate = new Date();
    bdayDate.setDate(bdayDate.getDate() + 100);

    function updateTimer() {
        const now = new Date();
        const diff = bdayDate - now;

        const d = Math.floor(diff / 1000 / 60 / 60 / 24);
        const h = Math.floor((diff / 1000 / 60 / 60) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);

        dEl.innerText = d < 10 ? '0' + d : d;
        hEl.innerText = h < 10 ? '0' + h : h;
        mEl.innerText = m < 10 ? '0' + m : m;
        sEl.innerText = s < 10 ? '0' + s : s;
    }

    setInterval(updateTimer, 1000);
    updateTimer();
}

// Wishes Wall Logic
function initWishesWall() {
    const form = document.getElementById('wish-form');
    const wall = document.getElementById('wishes-wall');
    
    if(!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('wish-name').value;
        const textInput = document.getElementById('wish-text').value;
        
        if(!nameInput || !textInput) return;

        const newBubble = document.createElement('div');
        newBubble.className = 'wish-bubble glass-panel';
        newBubble.innerHTML = `
            <strong>${escapeHTML(nameInput)}</strong>
            <p>${escapeHTML(textInput)}</p>
        `;
        
        // Add to top
        wall.insertBefore(newBubble, wall.firstChild);
        form.reset();
        
        // Pop sound
        try {
            const audio = new Audio('https://cdn.pixabay.com/download/audio/2021/08/09/audio_d3a82e987c.mp3?filename=pop-39222.mp3');
            audio.playbackRate = 1.5;
            audio.play();
        } catch(e) {}
    });

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
}

// Final Surprise Logic
function initSurprise() {
    const btn = document.getElementById('mega-surprise-btn');
    const msg = document.getElementById('final-message');
    
    if(!btn) return;

    btn.addEventListener('click', () => {
        btn.style.display = 'none';
        msg.style.display = 'block';

        if(typeof confetti !== "undefined") {
            const duration = 5 * 1000;
            const end = Date.now() + duration;

            (function frame() {
                confetti({
                    particleCount: 10,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#ff3366', '#8a2be2', '#00d2ff']
                });
                confetti({
                    particleCount: 10,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#ff3366', '#8a2be2', '#00d2ff']
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
        
        // Final sound
        try {
            const audio = new Audio('https://cdn.pixabay.com/download/audio/2021/08/04/audio_c6ccf3232f.mp3?filename=crowd-cheer-ii-6263.mp3');
            audio.play();
        } catch(e) {}
    });
}
