// App Initialization and Dynamic Background Logic
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    
    // Add micro-interactions to cards
    const cards = document.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
    });
    
    console.log("Aggarwal Hospital Management Portal Initialized.");
});

// Particle Background Generation
function initParticles() {
    const particleContainer = document.getElementById('particles');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize size, position and animation delay
        const size = Math.random() * 300 + 50; // 50px to 350px
        const xPos = Math.random() * 100; // 0% to 100%
        const yPos = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 10; // 0s to 10s delay
        const duration = Math.random() * 20 + 15; // 15s to 35s float duration
        
        // Sometimes use green instead of teal for variety
        if (Math.random() > 0.6) {
            particle.style.background = 'linear-gradient(135deg, var(--brand-green) 0%, #90b82e 100%)';
        }
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${xPos}vw`;
        particle.style.top = `${yPos}vh`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        particleContainer.appendChild(particle);
    }
}

// 3D Tilt Effect on Cards
function handleMouseMove(e) {
    const card = this;
    const rect = card.getBoundingClientRect();
    
    // Calculate mouse position relative to card center (-1 to 1)
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    
    // Apply subtle 3D tilt
    const tiltX = y * -5; // Max 5 deg tilt
    const tiltY = x * 5;
    
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-10px)`;
    
    // Move the glow to mouse position
    const glow = card.querySelector('.card-glow');
    if (glow) {
        const glowX = e.clientX - rect.left;
        const glowY = e.clientY - rect.top;
        glow.style.background = `radial-gradient(circle at ${glowX}px ${glowY}px, rgba(37, 157, 181, 0.15) 0%, transparent 60%)`;
    }
}

function handleMouseLeave() {
    const card = this;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    
    const glow = card.querySelector('.card-glow');
    if (glow) {
        glow.style.background = `radial-gradient(circle at 50% 0%, rgba(37, 157, 181, 0.15) 0%, transparent 70%)`;
    }
}

// Navigation Function (Placeholder for future pages)
function navigateTo(moduleName) {
    // Adding click ripple or scale effect
    const card = document.getElementById(`card-${moduleName}`);
    card.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        card.style.transform = '';
        
        window.location.href = `${moduleName}.html`;
    }, 150);
}
