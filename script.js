document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name');
    const greetBtn = document.getElementById('greet');
    const greeting = document.getElementById('greeting');

    let currentStop = null;

    function stopCurrent() {
        if (currentStop) {
            try { currentStop(); } catch (e) { }
            currentStop = null;
        }
    }

    function runAnimation(animFunc) {
        stopCurrent();
        currentStop = animFunc();
    }

    // Confetti animation (canvas, falling pieces)
    function confettiAnimation() {
        const duration = 1600;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.style.position = 'fixed';
        canvas.style.left = '0';
        canvas.style.top = '0';
        canvas.style.pointerEvents = 'none';
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        document.body.appendChild(canvas);

        const colors = ['#ff6b6b', '#ffd166', '#6bf178', '#7c3aed', '#60a5fa'];
        const pieces = [];
        for (let i = 0; i < 80; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * -canvas.height * 0.5,
                w: 6 + Math.random() * 8,
                h: 8 + Math.random() * 10,
                r: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 8,
                speed: 2 + Math.random() * 4,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }

        let rafId;
        const start = performance.now();
        function draw(now) {
            const t = now - start;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of pieces) {
                p.y += p.speed;
                p.r += p.rotSpeed;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.r * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            }
            if (t < duration) {
                rafId = requestAnimationFrame(draw);
            } else {
                cleanup();
            }
        }
        rafId = requestAnimationFrame(draw);

        function cleanup() {
            cancelAnimationFrame(rafId);
            if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }

        // return stop function
        return cleanup;
    }

    // Party popper (explosion from button area)
    function popperAnimation() {
        const duration = 1200;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const rect = greetBtn.getBoundingClientRect();
        canvas.style.position = 'fixed';
        canvas.style.left = '0';
        canvas.style.top = '0';
        canvas.style.pointerEvents = 'none';
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        document.body.appendChild(canvas);

        const originX = rect.left + rect.width / 2;
        const originY = rect.top + rect.height / 2;

        const colors = ['#ff6b6b', '#ffd166', '#6bf178', '#7c3aed', '#60a5fa'];
        const particles = [];
        for (let i = 0; i < 60; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 4 + Math.random() * 6;
            particles.push({
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2,
                size: 4 + Math.random() * 6,
                life: 0,
                ttl: 40 + Math.random() * 30,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }

        let rafId;
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of particles) {
                p.life++;
                p.vy += 0.18; // gravity
                p.x += p.vx;
                p.y += p.vy;
                ctx.save();
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
        let frames = 0;
        function loop() {
            frames++;
            draw();
            if (frames < duration / 16) {
                rafId = requestAnimationFrame(loop);
            } else {
                cleanup();
            }
        }
        rafId = requestAnimationFrame(loop);

        function cleanup() {
            cancelAnimationFrame(rafId);
            if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }
        return cleanup;
    }

    // Glowing burst (CSS element)
    function glowBurst() {
        const el = document.createElement('div');
        el.className = 'glow-burst';
        document.body.appendChild(el);
        const timeout = setTimeout(() => {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, 900);
        return () => { clearTimeout(timeout); if (el.parentNode) el.parentNode.removeChild(el); };
    }

    const animations = [confettiAnimation, popperAnimation, glowBurst];

    greetBtn.addEventListener('click', () => {
        const raw = nameInput.value || '';
        const safe = raw.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        greeting.innerHTML = `Hello ${safe}`;

        // pick random animation but ensure only one runs
        const idx = Math.floor(Math.random() * animations.length);
        runAnimation(animations[idx]);
    });

    // cleanup on resize so canvas sizes remain correct
    window.addEventListener('resize', () => { stopCurrent(); });
});
