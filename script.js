/**
 * ZENDER | UX Engine
 * Interaction, 3D Tilt, and Scroll Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Zender Interface: Online");

    // 1. SCROLL REVEAL LOGIC
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


    // 2. BENTO BOX 3D TILT EFFECT
    const bentoItems = document.querySelectorAll('.bento-item');
    
    bentoItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left; // Mouse X inside card
            const y = e.clientY - rect.top;  // Mouse Y inside card
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation values
            const rotateX = ((y - centerY) / centerY) * -8; // Max 8 degrees
            const rotateY = ((x - centerX) / centerX) * 8;

            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });


    // 3. NAVBAR SCROLL STATE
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
            nav.style.border = '1px solid rgba(255, 255, 255, 0.08)';
        }
    });


    // 4. PARALLAX MESH BACKGROUND
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const balls = document.querySelectorAll('.mesh-ball');
        
        balls.forEach((ball, index) => {
            const speed = (index + 1) * 0.15;
            ball.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});