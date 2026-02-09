"use strict";

const PARTICLE_COUNT = 200;
const OUTER_COLOR = 'rgba(173, 216, 230, 0.8)';
const INNER_COLOR = 'white';

export function initParticlesCanvas() {
    const container = document.querySelector('.magical-particles');
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '3';

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    let width = 0;
    let height = 0;

    class Particle {
        constructor() {
            this.delay = Math.random() * 2;
            this.time = -this.delay;
            this.reset();
        }

        reset() {
            this.x = Math.random() * 100;
            this.y = Math.random() * 25;
            this.moveX1 = (Math.random() - 0.5) * 20;
            this.moveY1 = (Math.random() - 0.5) * 30;
            this.moveX2 = (Math.random() - 0.5) * 18;
            this.moveY2 = (Math.random() - 0.5) * 25;
            this.moveX3 = (Math.random() - 0.5) * 22;
            this.moveY3 = (Math.random() - 0.5) * 35;
            this.opacity1 = 0.4 + Math.random() * 0.3;
            this.opacity2 = 0.6 + Math.random() * 0.3;
            this.opacity3 = 0.5 + Math.random() * 0.3;
            this.opacity4 = 0.55 + Math.random() * 0.3;
            this.duration = 2 + Math.random() * 2;
            this.time = -this.delay;
        }

        update(deltaTime) {
            this.time += deltaTime;
            if (this.time >= this.duration) this.reset();
        }

        /** Пишет текущие координаты и opacity в поля частицы (без создания объектов в цикле). Возвращает false, если частица ещё не активна. */
        updateDrawState(w, h) {
            if (this.time < 0) return false;
            const progress = this.time / this.duration;
            let x = 0, y = 0, opacity = this.opacity1;
            if (progress <= 0.25) {
                const t = progress / 0.25;
                x = this.moveX1 * t;
                y = this.moveY1 * t;
                opacity = this.opacity1 + (this.opacity2 - this.opacity1) * t;
            } else if (progress <= 0.5) {
                const t = (progress - 0.25) / 0.25;
                x = this.moveX1 + (this.moveX2 - this.moveX1) * t;
                y = this.moveY1 + (this.moveY2 - this.moveY1) * t;
                opacity = this.opacity2 + (this.opacity3 - this.opacity2) * t;
            } else if (progress <= 0.75) {
                const t = (progress - 0.5) / 0.25;
                x = this.moveX2 + (this.moveX3 - this.moveX2) * t;
                y = this.moveY2 + (this.moveY3 - this.moveY2) * t;
                opacity = this.opacity3 + (this.opacity4 - this.opacity3) * t;
            } else {
                const t = (progress - 0.75) / 0.25;
                x = this.moveX3 * (1 - t);
                y = this.moveY3 * (1 - t);
                opacity = this.opacity4 + (this.opacity1 - this.opacity4) * t;
            }
            this._px = (this.x / 100) * w + x;
            this._py = (this.y / 100) * h + y;
            this._opacity = opacity;
            return true;
        }
    }

    function measureAndResizeCanvas() {
        const rect = container.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = width;
        canvas.height = height;
    }

    function initCanvas() {
        measureAndResizeCanvas();
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
        container.appendChild(canvas);
    }

    let lastTime = 0;
    function animate(currentTime) {
        if (!canvas.parentNode) {
            if (animationId) cancelAnimationFrame(animationId);
            animationId = null;
            return;
        }
        if (!lastTime) lastTime = currentTime;
        const deltaTime = (currentTime - lastTime) / 1000;
        lastTime = currentTime;

        ctx.clearRect(0, 0, width, height);
        ctx.save();
        ctx.fillStyle = OUTER_COLOR;
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.update(deltaTime);
            if (!p.updateDrawState(width, height)) continue;
            ctx.globalAlpha = p._opacity;
            ctx.beginPath();
            ctx.arc(p._px, p._py, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = INNER_COLOR;
            ctx.beginPath();
            ctx.arc(p._px, p._py, 0.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = OUTER_COLOR;
        }
        ctx.restore();
        animationId = requestAnimationFrame(animate);
    }

    function handleResize() {
        measureAndResizeCanvas();
    }

    initCanvas();
    animationId = requestAnimationFrame(animate);

    window.addEventListener('resize', handleResize);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        } else {
            if (!animationId) {
                lastTime = 0;
                animationId = requestAnimationFrame(animate);
            }
        }
    });
    
    return () => {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        window.removeEventListener('resize', handleResize);
        if (canvas.parentNode) {
            canvas.parentNode.removeChild(canvas);
        }
    };
}
