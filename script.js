/* ============================================
   PRATIK KAMBLE — Interactive Script
   ============================================ */

// ---- Cursor Glow ----
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateCursor() {
    cursorGlow.style.left = mouseX + 'px';
    cursorGlow.style.top = mouseY + 'px';
    requestAnimationFrame(updateCursor);
}
updateCursor();

// ---- Navigation ----
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ---- Hero Canvas — 3D Perspective Grid ----
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');
let time = 0;
let gridMouseX = 0.5;
let gridMouseY = 0.5;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', (e) => {
    gridMouseX = e.clientX / window.innerWidth;
    gridMouseY = e.clientY / window.innerHeight;
});

// Touch support for mobile
document.addEventListener('touchmove', (e) => {
    gridMouseX = e.touches[0].clientX / window.innerWidth;
    gridMouseY = e.touches[0].clientY / window.innerHeight;
});

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    time += 0.008;

    const w = canvas.width;
    const h = canvas.height;
    const cols = 40;
    const rows = 30;
    const cellW = w / cols;
    const cellH = h / rows;

    // Perspective origin shifts with mouse
    const vanishX = w * (0.3 + gridMouseX * 0.4);
    const vanishY = h * (0.2 + gridMouseY * 0.3);

    // Draw horizontal lines with wave distortion
    for (let row = 0; row <= rows; row++) {
        ctx.beginPath();
        for (let col = 0; col <= cols; col++) {
            const x = col * cellW;
            const baseY = row * cellH;

            // Distance from mouse for ripple
            const dx = (col / cols) - gridMouseX;
            const dy = (row / rows) - gridMouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Wave displacement
            const wave = Math.sin(dist * 12 - time * 3) * (15 / (dist * 8 + 1));
            // Perspective warp — lines converge toward vanish point
            const perspFactor = 0.15;
            const py = baseY + (vanishY - baseY) * perspFactor * (row / rows) * 0.3;
            const px = x + (vanishX - x) * perspFactor * (row / rows) * 0.15;

            const finalY = py + wave;

            if (col === 0) {
                ctx.moveTo(px, finalY);
            } else {
                ctx.lineTo(px, finalY);
            }
        }
        // Fade lines based on distance from center
        const rowRatio = row / rows;
        const alpha = 0.03 + 0.07 * Math.sin(rowRatio * Math.PI);
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Draw vertical lines with wave distortion
    for (let col = 0; col <= cols; col++) {
        ctx.beginPath();
        for (let row = 0; row <= rows; row++) {
            const baseX = col * cellW;
            const y = row * cellH;

            const dx = (col / cols) - gridMouseX;
            const dy = (row / rows) - gridMouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            const wave = Math.sin(dist * 12 - time * 3) * (15 / (dist * 8 + 1));
            const perspFactor = 0.15;
            const px = baseX + (vanishX - baseX) * perspFactor * (row / rows) * 0.15;
            const py = y + (vanishY - y) * perspFactor * (row / rows) * 0.3;

            const finalY = py + wave;

            if (row === 0) {
                ctx.moveTo(px, finalY);
            } else {
                ctx.lineTo(px, finalY);
            }
        }
        const colRatio = col / cols;
        const alpha = 0.03 + 0.07 * Math.sin(colRatio * Math.PI);
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Glowing intersection nodes near mouse
    for (let row = 0; row <= rows; row += 2) {
        for (let col = 0; col <= cols; col += 2) {
            const nx = (col / cols);
            const ny = (row / rows);
            const dx = nx - gridMouseX;
            const dy = ny - gridMouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 0.25) {
                const x = col * cellW + (vanishX - col * cellW) * 0.15 * (row / rows) * 0.15;
                const baseY = row * cellH + (vanishY - row * cellH) * 0.15 * (row / rows) * 0.3;
                const wave = Math.sin(dist * 12 - time * 3) * (15 / (dist * 8 + 1));
                const y = baseY + wave;

                const nodeAlpha = (1 - dist / 0.25) * 0.6;
                const nodeSize = (1 - dist / 0.25) * 3 + 1;

                ctx.beginPath();
                ctx.arc(x, y, nodeSize, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 212, 255, ${nodeAlpha})`;
                ctx.fill();

                // Glow
                ctx.beginPath();
                ctx.arc(x, y, nodeSize * 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 212, 255, ${nodeAlpha * 0.15})`;
                ctx.fill();
            }
        }
    }

    // Accent color sweep line
    const sweepX = (Math.sin(time * 0.5) * 0.5 + 0.5) * w;
    const sweepGrad = ctx.createLinearGradient(sweepX - 100, 0, sweepX + 100, 0);
    sweepGrad.addColorStop(0, 'rgba(124, 58, 237, 0)');
    sweepGrad.addColorStop(0.5, 'rgba(124, 58, 237, 0.06)');
    sweepGrad.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(sweepX - 100, 0, 200, h);

    requestAnimationFrame(animateCanvas);
}
animateCanvas();

// ---- Scroll Reveal ----
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ---- Counter Animation ----
const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.count);
            animateCounter(el, target);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

function animateCounter(el, target) {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }
    }, 25);
}

// ---- Skill Bars Animation ----
const skillBars = document.querySelectorAll('.skill-bar');

skillBars.forEach(bar => {
    const fill = document.createElement('div');
    fill.classList.add('bar-fill');
    bar.appendChild(fill);
});

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const level = bar.dataset.level;
            const fill = bar.querySelector('.bar-fill');
            setTimeout(() => {
                fill.style.width = level + '%';
            }, 200);
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ---- Parallax on Scroll ----
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;
    
    if (scrollY < heroHeight) {
        const progress = scrollY / heroHeight;
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroContent.style.opacity = 1 - progress * 1.2;
    }
});

// ---- Smooth Scroll for Nav Links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ---- Active Nav Link on Scroll ----
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.style.color = link.getAttribute('href') === `#${id}` 
                    ? 'var(--accent)' 
                    : '';
            });
        }
    });
}, { threshold: 0.3 });

sections.forEach(section => sectionObserver.observe(section));

// ---- Tilt Effect on Cards ----
document.querySelectorAll('.timeline-card, .edu-card, .skill-category, .ai-construct-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ---- Page Load Animation ----
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
    
    // Trigger hero reveals
    setTimeout(() => {
        document.querySelectorAll('.hero .reveal-up').forEach(el => {
            el.classList.add('visible');
        });
    }, 300);
});
