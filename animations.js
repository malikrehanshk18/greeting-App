// Animation Manager - Ensures animations don't overlap
class AnimationManager {
    constructor() {
        this.container = document.getElementById('animationContainer');
        if (!this.container) {
            console.error('Animation container not found!');
        }
        this.isAnimating = false;
        this.currentIndex = 0;
    }

    clearAnimations() {
        // Clear all existing animations
        this.container.innerHTML = '';
        this.isAnimating = false;
    }

    // Get element position relative to viewport
    getElementPosition(element) {
        const rect = element.getBoundingClientRect();
        return {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            centerX: rect.left + rect.width / 2,
            centerY: rect.top + rect.height / 2
        };
    }

    // Confetti Animation
    playConfetti(targetElement) {
        this.clearAnimations();
        this.isAnimating = true;
        
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', '#a8e6cf'];
        const confettiCount = 80;
        
        // Get input box position
        const pos = targetElement ? this.getElementPosition(targetElement) : {
            left: window.innerWidth / 2 - 200,
            width: 400,
            top: window.innerHeight / 2 - 100,
            height: 200
        };
        
        // Create confetti falling around the input box area
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            // Distribute confetti across the width of the input box area with some spread
            const spread = pos.width + 100;
            confetti.style.left = (pos.left - 50 + Math.random() * spread) + 'px';
            confetti.style.top = (pos.top - 50) + 'px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            this.container.appendChild(confetti);
        }
        
        // Clear after animation completes
        setTimeout(() => {
            this.clearAnimations();
        }, 4000);
    }

    // Party Popper Animation
    playPartyPopper(targetElement) {
        this.clearAnimations();
        this.isAnimating = true;
        
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181'];
        const popperCount = 12;
        
        // Get input box position
        const pos = targetElement ? this.getElementPosition(targetElement) : {
            centerX: window.innerWidth / 2,
            centerY: window.innerHeight / 2
        };
        
        // Create poppers around the input box area
        for (let i = 0; i < popperCount; i++) {
            const popper = document.createElement('div');
            popper.className = 'party-popper';
            
            // Distribute poppers around the input box
            const angle = (Math.PI * 2 * i) / popperCount;
            const radius = 80 + Math.random() * 40;
            const offsetX = Math.cos(angle) * radius;
            const offsetY = Math.sin(angle) * radius;
            
            popper.style.left = (pos.centerX + offsetX) + 'px';
            popper.style.top = (pos.centerY + offsetY) + 'px';
            popper.style.transform = 'translate(-50%, -50%)';
            popper.style.background = colors[Math.floor(Math.random() * colors.length)];
            popper.style.animationDuration = '1s';
            popper.style.animationDelay = (i * 0.05) + 's';
            
            // Create particles for each popper
            for (let j = 0; j < 8; j++) {
                const particle = document.createElement('div');
                particle.className = 'popper-particle';
                particle.style.left = '50%';
                particle.style.top = '50%';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                const particleAngle = (Math.PI * 2 * j) / 8;
                const distance = 40 + Math.random() * 40;
                const tx = Math.cos(particleAngle) * distance;
                const ty = Math.sin(particleAngle) * distance;
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.animationDuration = '1s';
                particle.style.animationDelay = (i * 0.05) + 's';
                
                popper.appendChild(particle);
            }
            
            this.container.appendChild(popper);
        }
        
        // Clear after animation completes
        setTimeout(() => {
            this.clearAnimations();
        }, 2000);
    }

    // Glowing Burst Animation
    playGlowingBurst(targetElement) {
        this.clearAnimations();
        this.isAnimating = true;
        
        // Get input box position
        const pos = targetElement ? this.getElementPosition(targetElement) : {
            centerX: window.innerWidth / 2,
            centerY: window.innerHeight / 2
        };
        
        // Main burst centered on input box
        const burst = document.createElement('div');
        burst.className = 'glow-burst';
        burst.style.left = pos.centerX + 'px';
        burst.style.top = pos.centerY + 'px';
        burst.style.transform = 'translate(-50%, -50%)';
        this.container.appendChild(burst);
        
        // Glowing particles expanding from input box center
        const particleCount = 24;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'glow-particle';
            particle.style.left = pos.centerX + 'px';
            particle.style.top = pos.centerY + 'px';
            
            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = 80 + Math.random() * 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            particle.style.animationDelay = (Math.random() * 0.3) + 's';
            
            this.container.appendChild(particle);
        }
        
        // Clear after animation completes
        setTimeout(() => {
            this.clearAnimations();
        }, 2000);
    }

    // Select and play the next animation in sequence
    playRandomAnimation(targetElement) {
        const animations = [
            () => this.playConfetti(targetElement),
            () => this.playPartyPopper(targetElement),
            () => this.playGlowingBurst(targetElement)
        ];

        // Play current animation then advance to the next one
        animations[this.currentIndex]();
        this.currentIndex = (this.currentIndex + 1) % animations.length;
    }
}

// Export for use in app.js
window.AnimationManager = AnimationManager;
