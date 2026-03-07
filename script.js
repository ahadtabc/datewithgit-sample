/**
 * ZENDER | Kinetic Interaction Engine
 * Concept: Magnetic Fields & Interactive Spotlights
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Zender Kinetic Engine: Active");

    // 1. MAGNETIC BUTTONS 
    // Buttons will subtly "stick" to the cursor when it gets close.
    const magneticBtns = document.querySelectorAll('.btn-epic, .logo');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Move the button 30% toward the mouse position
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    // 2. MOUSE SPOTLIGHT EFFECT
    // Creates a radial glow that follows the mouse across the Bento items.
    const bentoGrid = document.querySelector('.bento-grid');
    const bentoItems = document.querySelectorAll('.bento-item');

    document.addEventListener('mousemove', (e) => {
        bentoItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Update CSS variables on each item for the "spotlight"
            item.style.setProperty('--mouse-x', `${x}px`);
            item.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 3. TEXT GLITCH REVEAL
    // Replaces the standard fade-in with a staggered letter reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.tagName === 'H1') {
                    animateText(entry.target);
                } else {
                    entry.target.classList.add('active');
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    function animateText(element) {
        const text = element.innerText;
        element.innerText = '';
        
        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.innerText = char === ' ' ? '\u00A0' : char;
            span.style.opacity = '0';
            span.style.display = 'inline-block';
            span.style.transform = 'translateY(20px) rotate(10deg)';
            span.style.transition = `all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${i * 0.05}s`;
            
            element.appendChild(span);
            
            setTimeout(() => {
                span.style.opacity = '1';
                span.style.transform = 'translateY(0) rotate(0deg)';
            }, 10);
        });
    }

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 4. SMART NAVBAR (Hide on scroll down, show on scroll up)
    let lastScroll = 0;
    const nav = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            nav.style.transform = 'translateX(-50%) translateY(0)';
            return;
        }
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down - hide nav
            nav.style.transform = 'translateX(-50%) translateY(-150%)';
        } else {
            // Scrolling up - show nav
            nav.style.transform = 'translateX(-50%) translateY(0)';
            nav.style.background = 'rgba(5, 5, 5, 0.9)';
        }
        lastScroll = currentScroll;
    });
});