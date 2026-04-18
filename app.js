import { initParticles, navigateTo } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    
    // Add micro-interactions to cards
    const cards = document.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
    });
    
    // Expose navigateTo globally for onclick handlers in index.html
    window.navigateTo = navigateTo;
});

function handleMouseMove(e) {
    const card = this;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const tiltX = y * -5;
    const tiltY = x * 5;
    
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-10px)`;
    
    const glow = card.querySelector('.card-glow');
    if (glow) {
        const glowX = e.clientX - rect.left;
        const glowY = e.clientY - rect.top;
        glow.style.background = `radial-gradient(circle at ${glowX}px ${glowY}px, rgba(37, 157, 181, 0.15) 0%, transparent 60%)`;
    }
}

function handleMouseLeave() {
    this.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    const glow = this.querySelector('.card-glow');
    if (glow) {
        glow.style.background = `radial-gradient(circle at 50% 0%, rgba(37, 157, 181, 0.15) 0%, transparent 70%)`;
    }
}
