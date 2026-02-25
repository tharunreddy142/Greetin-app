// Gradient colors - ensure no overlap
const gradients = [
    'gradient-1', // Purple
    'gradient-2', // Pink/Red
    'gradient-3', // Blue/Cyan
    'gradient-4', // Green
    'gradient-5', // Orange/Yellow
    'gradient-6', // Cyan/Purple
    'gradient-7', // Light Peach
    'gradient-8'  // Orange/Pink
];

let lastGradientIndex = -1;
let currentAnimation = null;

// DOM Elements
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greetingMessage = document.getElementById('greetingMessage');
const backgroundContainer = document.querySelector('.background-container');
const confettiContainer = document.getElementById('confettiContainer');
const popperContainer = document.getElementById('popperContainer');
const burstCanvas = document.getElementById('burstCanvas');

// Set canvas size
burstCanvas.width = window.innerWidth;
burstCanvas.height = window.innerHeight;

// Handle window resize
window.addEventListener('resize', () => {
    burstCanvas.width = window.innerWidth;
    burstCanvas.height = window.innerHeight;
});

// Event Listeners
greetBtn.addEventListener('click', handleGreet);
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGreet();
    }
});

async function handleGreet() {
    const name = nameInput.value.trim();

    if (!name) {
        alert('Please enter your name!');
        return;
    }

    // Display greeting message
    greetingMessage.textContent = `Hello ${name}!`;

    // Change background gradient
    changeBackgroundGradient();

    // Clear any existing animation
    clearCurrentAnimation();

    // Randomly select and trigger animation
    const animationType = Math.floor(Math.random() * 3);

    switch (animationType) {
        case 0:
            triggerConfetti();
            break;
        case 1:
            triggerPartyPopper();
            break;
        case 2:
            triggerGlowingBurst();
            break;
    }
}

function changeBackgroundGradient() {
    let randomIndex;

    // Ensure we don't get the same gradient twice in a row
    do {
        randomIndex = Math.floor(Math.random() * gradients.length);
    } while (randomIndex === lastGradientIndex);

    lastGradientIndex = randomIndex;

    // Remove all gradient classes
    gradients.forEach(g => backgroundContainer.classList.remove(g));

    // Add the new gradient class
    backgroundContainer.classList.add(gradients[randomIndex]);
}

function clearCurrentAnimation() {
    // Stop confetti animation
    const confetti = document.querySelectorAll('.confetti');
    confetti.forEach(c => c.remove());

    // Stop popper animation
    const poppers = document.querySelectorAll('.popper');
    poppers.forEach(p => p.remove());

    // Clear burst canvas
    const ctx = burstCanvas.getContext('2d');
    ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);

    // Clear any ongoing animation
    if (currentAnimation) {
        cancelAnimationFrame(currentAnimation);
        currentAnimation = null;
    }
}

// Animation 1: Confetti
function triggerConfetti() {
    clearCurrentAnimation();
    const confettiPieces = 50;

    for (let i = 0; i < confettiPieces; i++) {
        setTimeout(() => {
            const confetti = createConfettiPiece();
            confettiContainer.appendChild(confetti);

            // Remove element after animation completes
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

function createConfettiPiece() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti animate';

    const size = Math.random() * 8 + 5;
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    confetti.style.backgroundColor = randomColor;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confetti.style.animation = `confettiFall ${2 + Math.random() * 1.5}s ease-in forwards`;
    confetti.style.animationDelay = '0s';

    // Add some rotation
    const rotation = Math.random() * 360;
    confetti.style.transform = `rotateZ(${rotation}deg)`;

    return confetti;
}

// Animation 2: Party Popper (Burst from center)
function triggerPartyPopper() {
    clearCurrentAnimation();
    const popperCount = 80;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < popperCount; i++) {
        setTimeout(() => {
            const popper = createPopperPiece(centerX, centerY);
            popperContainer.appendChild(popper);

            // Remove element after animation completes
            setTimeout(() => popper.remove(), 1500);
        }, i * 15);
    }
}

function createPopperPiece(centerX, centerY) {
    const popper = document.createElement('div');
    popper.className = 'popper animate';

    const angle = Math.random() * Math.PI * 2;
    const speed = 150 + Math.random() * 300;
    const tx = Math.cos(angle) * speed;
    const ty = Math.sin(angle) * speed;

    const size = Math.random() * 6 + 3;
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    popper.style.left = centerX + 'px';
    popper.style.top = centerY + 'px';
    popper.style.width = size + 'px';
    popper.style.height = size + 'px';
    popper.style.backgroundColor = randomColor;
    popper.style.setProperty('--tx', tx + 'px');
    popper.style.setProperty('--ty', ty + 'px');
    popper.style.boxShadow = `0 0 8px ${randomColor}`;

    return popper;
}

// Animation 3: Glowing Burst (Canvas-based)
function triggerGlowingBurst() {
    clearCurrentAnimation();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const particleCount = 100;
    const particles = [];

    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140'];

    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = 2 + Math.random() * 6;

        particles.push({
            x: centerX,
            y: centerY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 4 + 2,
            glow: Math.random() * 10 + 5
        });
    }

    const startTime = Date.now();
    const duration = 2000;
    const ctx = burstCanvas.getContext('2d');

    function animateBurst() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);

        for (let particle of particles) {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life = 1 - progress;

            if (particle.life > 0) {
                ctx.fillStyle = particle.color;
                ctx.globalAlpha = particle.life;

                // Create glow effect
                const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.glow);
                gradient.addColorStop(0, particle.color);
                gradient.addColorStop(1, 'transparent');
                ctx.fillStyle = gradient;
                ctx.fillRect(particle.x - particle.glow, particle.y - particle.glow, particle.glow * 2, particle.glow * 2);

                // Draw core particle
                ctx.fillStyle = particle.color;
                ctx.globalAlpha = particle.life;
                ctx.fillRect(particle.x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size);
            }
        }

        ctx.globalAlpha = 1;

        if (progress < 1) {
            currentAnimation = requestAnimationFrame(animateBurst);
        } else {
            ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
            currentAnimation = null;
        }
    }

    animateBurst();
}

// Focus input on load
window.addEventListener('load', () => {
    nameInput.focus();
});
