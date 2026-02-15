/**
 * VISUAL EFFECTS ENGINE
 * =====================
 * Confetti, screen shake, floating hearts, and optional sound effects.
 */

// ---- CONFETTI SYSTEM (Canvas-based) ----
const ConfettiEngine = {
    canvas: null,
    ctx: null,
    particles: [],
    animationId: null,

    init() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
    },

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    launch(count, duration) {
        count = count || 100;
        duration = duration || 3000;

        // Reduce particles on mobile for performance
        if (window.innerWidth < 600) {
            count = Math.floor(count * 0.5);
        }

        const colors = ['#7c3aed', '#a78bfa', '#3b82f6', '#f59e0b', '#ec4899', '#10B981', '#f97316'];

        for (var i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: -10 - Math.random() * 50,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                vx: (Math.random() - 0.5) * 6,
                vy: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                opacity: 1
            });
        }

        if (!this.animationId) {
            this.animate();
        }

        var self = this;
        setTimeout(function () {
            self.particles = [];
        }, duration);
    },

    animate() {
        var self = this;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (var i = 0; i < this.particles.length; i++) {
            var p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05;
            p.rotation += p.rotationSpeed;
            p.opacity -= 0.003;

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.globalAlpha = Math.max(0, p.opacity);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            this.ctx.restore();
        }

        // Remove dead particles
        this.particles = this.particles.filter(function (p) {
            return p.opacity > 0 && p.y < self.canvas.height + 20;
        });

        if (this.particles.length > 0) {
            this.animationId = requestAnimationFrame(function () {
                self.animate();
            });
        } else {
            this.animationId = null;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
};


// ---- SOUND EFFECTS (optional, graceful fallback) ----
var SoundFX = {
    sounds: {},
    enabled: true,

    load: function (name, path) {
        try {
            var audio = new Audio(path);
            audio.preload = 'auto';
            audio.volume = 0.4;
            this.sounds[name] = audio;
        } catch (e) {
            // Sound files are optional
        }
    },

    play: function (name) {
        if (!this.enabled || !this.sounds[name]) return;
        try {
            var sound = this.sounds[name].cloneNode();
            sound.volume = 0.4;
            sound.play().catch(function () { });
        } catch (e) {
            // Fail silently - sounds are a bonus
        }
    },

    toggle: function () {
        this.enabled = !this.enabled;
    }
};


// ---- FLOATING HEARTS (results screen) ----
function launchFloatingHearts(container, count) {
    count = count || 20;
    var emojis = ['💖', '💕', '💗', '💝', '🩷', '✨', '🎂', '🎉', '🎈', '🥳'];

    for (var i = 0; i < count; i++) {
        var span = document.createElement('span');
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.className = 'floating-heart';
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDuration = (3 + Math.random() * 4) + 's';
        span.style.animationDelay = (Math.random() * 3) + 's';
        span.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        container.appendChild(span);

        // Clean up after animation
        (function (el) {
            setTimeout(function () {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 8000);
        })(span);
    }
}


// ---- SCREEN SHAKE ----
function shakeScreen(intensity, duration) {
    intensity = intensity || 5;
    duration = duration || 400;

    var body = document.body;
    body.style.transition = 'none';
    var startTime = Date.now();

    function animateShake() {
        var elapsed = Date.now() - startTime;
        if (elapsed < duration) {
            var x = (Math.random() - 0.5) * intensity;
            var y = (Math.random() - 0.5) * intensity;
            body.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
            requestAnimationFrame(animateShake);
        } else {
            body.style.transform = '';
        }
    }

    requestAnimationFrame(animateShake);
}
