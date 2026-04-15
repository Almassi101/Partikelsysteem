const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// Canvas vullend maken
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const mouse = { x: 0, y: 0 };

class Particle {
    constructor() {
        // Willekeurige startpositie en snelheid
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 4; 
        this.vy = (Math.random() - 0.5) * 4;
        this.size = 3;
    }

    update() {
        // Beweging toepassen
        this.x += this.vx;
        this.y += this.vy;

        // Botsing met randen en  snelheid omdraaien
        if (this.x > canvas.width || this.x < 0) this.vx *= -1;
        if (this.y > canvas.height || this.y < 0) this.vy *= -1;

        // Muis interactie: deeltjes wegduwen bij benadering
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            this.x -= dx / 20;
            this.y -= dy / 20;
        }
    }

    draw() {
        // Deeltje tekenen als een wit cirkeltje
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
    }
}

// Muispositie constant bijwerken
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

// 150 deeltjes aanmaken
function init() {
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
}

// De animatie-loop (60 frames per seconde)
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();
