/**
 * Shared Utilities for Aggarwal Hospital Tool
 */

// Navigation logic with visual feedback
export function navigateTo(path) {
    const body = document.body;
    body.style.opacity = '0.5';
    body.style.transition = 'opacity 0.2s ease';
    
    setTimeout(() => {
        window.location.href = path;
    }, 150);
}

// Particle Background Initialization
export function initParticles(containerId = 'particles') {
    const particleContainer = document.getElementById(containerId);
    if (!particleContainer) return;
    
    const particleCount = 15;
    const colors = ['var(--brand-teal-light)', 'var(--brand-green)', '#90b82e'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 300 + 50;
        const xPos = Math.random() * 100;
        const yPos = Math.random() * 100;
        const delay = Math.random() * 10;
        const duration = Math.random() * 20 + 15;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${xPos}vw`;
        particle.style.top = `${yPos}vh`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.background = `linear-gradient(135deg, ${color} 0%, transparent 100%)`;
        
        particleContainer.appendChild(particle);
    }
}

// PDF Generation Wrapper
export function generatePDF(elementId, filename) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const opt = {
        margin:       0,
        filename:     filename,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Use a promise to handle loading states if needed
    return html2pdf().set(opt).from(element).save();
}

// LocalStorage Helper for Auto-Save
export function saveToLocal(key, data) {
    localStorage.setItem(`aggarwal_hosp_${key}`, JSON.stringify(data));
}

export function loadFromLocal(key) {
    const data = localStorage.getItem(`aggarwal_hosp_${key}`);
    return data ? JSON.parse(data) : null;
}
