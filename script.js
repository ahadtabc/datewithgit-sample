/**
 * ZENDER | UX Engine, TEXT AHAD with New Line
 * Interaction, 3D Tilt, Custom Cursor, and Scroll Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Zender Interface: Online");

    // --- 1. CUSTOM CURSOR LOGIC ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Immediate dot movement
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth outline movement with a slight delay
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('button, a, .bento-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.background = 'rgba(255, 255, 255, 0.1)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.background = 'transparent';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });


    // --- 2. SCROLL REVEAL LOGIC ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


    // --- 3. BENTO BOX 3D TILT EFFECT ---
    const bentoItems = document.querySelectorAll('.bento-item');
    
    bentoItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; 
            const rotateY = ((x - centerX) / centerX) * 10;

            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });


    // --- 4. NAVBAR SCROLL STATE ---
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(5, 5, 5, 0.85)';
            nav.style.width = '95%';
            nav.style.padding = '12px 24px';
            nav.style.border = '1px solid rgba(139, 92, 246, 0.3)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.6)';
            nav.style.width = '90%';
            nav.style.padding = '15px 30px';
            nav.style.border = '1px solid var(--border)';
        }
    });

    // --- 5. PARALLAX MESH BACKGROUND ---
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const balls = document.querySelectorAll('.mesh-ball');
        
        balls.forEach((ball, index) => {
            const speed = (index + 1) * 0.15;
            ball.style.top = `${(index * 20) + (scrolled * speed * 0.2)}px`;
        });
    });
});