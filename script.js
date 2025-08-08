// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const card = document.getElementById('rakhiCard');
    const cardContainer = document.querySelector('.card-container');
    const floatingHearts = document.querySelectorAll('.heart-float');
    const sparkles = document.querySelectorAll('.sparkle');
    const rakhiElements = document.querySelectorAll('.floating-rakhi');
    const flowers = document.querySelectorAll('.floating-flower');

    // Check if elements are found
    if (!card) {
        console.error('Card element not found!');
        return;
    }

    console.log('Card element found:', card);
    console.log('Card container found:', cardContainer);

    // Initialize animations
    initializeAnimations();
    
    // Auto-open card after 3 seconds with countdown
    let countdownValue = 3;
    const countdownElement = document.getElementById('countdown');
    let countdownInterval;
    
    function startCountdown() {
        countdownInterval = setInterval(() => {
            countdownValue--;
            if (countdownElement) {
                if (countdownValue > 0) {
                    countdownElement.textContent = countdownValue;
                } else {
                    countdownElement.textContent = 'Opening...';
                }
            }
            
            if (countdownValue <= 0) {
                clearInterval(countdownInterval);
                if (!card.classList.contains('opened')) {
                    console.log('Auto-opening card after 3 seconds...');
                    openCard();
                    // Hide the countdown indicator after opening
                    const autoOpenIndicator = document.querySelector('.auto-open-indicator');
                    if (autoOpenIndicator) {
                        autoOpenIndicator.classList.add('hidden');
                    }
                }
            }
        }, 1000);
    }
    
    // Start the countdown
    startCountdown();
    
    // Card click handler
    card.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Clear the countdown if user clicks before auto-open
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
        
        console.log('Card clicked!');
        console.log('Card opened state:', card.classList.contains('opened'));
        
        if (!card.classList.contains('opened')) {
            openCard();
            // Hide the countdown indicator after opening
            const autoOpenIndicator = document.querySelector('.auto-open-indicator');
            if (autoOpenIndicator) {
                autoOpenIndicator.classList.add('hidden');
            }
        } else {
            closeCard();
        }
    });

    // Initialize all animations
    function initializeAnimations() {
        // Add entrance animation to card
        cardContainer.style.opacity = '0';
        cardContainer.style.transform = 'scale(0.3) rotateY(180deg)';
        
        setTimeout(() => {
            cardContainer.style.transition = 'all 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
            cardContainer.style.opacity = '1';
            cardContainer.style.transform = 'scale(1) rotateY(0deg)';
        }, 500);

        // Initialize floating hearts
        floatingHearts.forEach((heart, index) => {
            heart.style.animationDelay = `${index * 1.2}s`;
        });

        // Initialize sparkles
        sparkles.forEach((sparkle, index) => {
            sparkle.style.animationDelay = `${index * 0.5}s`;
        });

        // Initialize rakhi elements
        rakhiElements.forEach((rakhi, index) => {
            rakhi.style.animationDelay = `${index * 2}s`;
        });

        // Initialize flowers
        flowers.forEach((flower, index) => {
            flower.style.animationDelay = `${index * 1.5}s`;
        });
    }

    // Create floating hearts effect
    function createFloatingHearts() {
        const container = document.querySelector('.container');
        const heartEmojis = ['💖', '💝', '💕', '💗', '💓', '💞'];
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart-effect';
                heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                heart.style.cssText = `
                    position: absolute;
                    font-size: 1.5rem;
                    left: ${Math.random() * 100}%;
                    bottom: -50px;
                    animation: floatUp 4s ease-out forwards;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                container.appendChild(heart);
                
                // Remove heart after animation
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 4000);
            }, i * 300);
        }
    }

    // Create sparkles effect
    function createSparkles() {
        const container = document.querySelector('.container');
        const sparkleEmojis = ['✨', '⭐', '💫', '🌟'];
        
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle-effect';
                sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
                sparkle.style.cssText = `
                    position: absolute;
                    font-size: 1.2rem;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: sparkleFloat 3s ease-out forwards;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                container.appendChild(sparkle);
                
                // Remove sparkle after animation
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 3000);
            }, i * 200);
        }
    }

    // Create particle effect
    function createParticleEffect() {
        const container = document.querySelector('.container');
        const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#ffd700'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.cssText = `
                    position: absolute;
                    width: 8px;
                    height: 8px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    left: 50%;
                    top: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    animation: particleExplode 2s ease-out forwards;
                `;
                
                container.appendChild(particle);
                
                // Remove particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 2000);
            }, i * 100);
        }
    }

    // Play card sound effect (optional)
    function playCardSound(type) {
        // This is a placeholder for sound effects
        // You can add actual sound files here if needed
        console.log(`Playing ${type} sound`);
    }

    // Animate card content when opened
    function animateCardContent() {
        const greeting = document.querySelector('.greeting');
        const rakhiDisplay = document.querySelector('.rakhi-display');
        const message = document.querySelector('.message');
        const decorationLines = document.querySelectorAll('.decoration-line');

        // Animate greeting
        if (greeting) {
            greeting.style.animation = 'greetingAppear 1s ease-out both';
        }

        // Animate decoration lines
        decorationLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.animation = 'lineExpand 1s ease-out both';
            }, index * 200);
        });

        // Animate rakhi display
        if (rakhiDisplay) {
            setTimeout(() => {
                rakhiDisplay.style.animation = 'rakhiAppear 1s ease-out both';
            }, 500);
        }

        // Animate message
        if (message) {
            setTimeout(() => {
                message.style.animation = 'messageAppear 1s ease-out both';
            }, 1000);
        }
    }

    // Reset card content animations
    function resetCardContent() {
        const elements = document.querySelectorAll('.greeting, .rakhi-display, .message, .decoration-line');
        elements.forEach(element => {
            element.style.animation = 'none';
        });
    }

    // Open card function
    function openCard() {
        console.log('Opening card...');
        card.classList.add('opened');
        
        // Ensure the transform is applied correctly
        card.style.transform = 'rotateY(180deg)';
        
        // Add opening sound effect (optional)
        playCardSound('open');
        
        // Trigger additional animations
        setTimeout(() => {
            animateCardContent();
        }, 750);

        // Add floating hearts effect
        createFloatingHearts();
        
        // Add sparkle effect
        createSparkles();

        // Add particle effect
        setTimeout(() => {
            createParticleEffect();
        }, 500);
    }

    // Close card function
    function closeCard() {
        console.log('Closing card...');
        card.classList.remove('opened');
        
        // Ensure the transform is reset correctly
        card.style.transform = 'rotateY(0deg)';
        
        // Add closing sound effect (optional)
        playCardSound('close');
        
        // Reset animations
        resetCardContent();
    }

    // Add a fallback click handler for better compatibility
    card.addEventListener('mousedown', function(e) {
        e.preventDefault();
    });

    card.addEventListener('mouseup', function(e) {
        e.preventDefault();
        if (!card.classList.contains('opened')) {
            openCard();
        } else {
            closeCard();
        }
    });

    // Add hover effects
    card.addEventListener('mouseenter', function() {
        if (!card.classList.contains('opened')) {
            card.style.transform = 'scale(1.05)';
            card.style.transition = 'transform 0.3s ease';
        }
    });

    card.addEventListener('mouseleave', function() {
        if (!card.classList.contains('opened')) {
            card.style.transform = 'scale(1)';
        } else {
            card.style.transform = 'rotateY(180deg)';
        }
    });

    // Add keyboard support
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space' || event.code === 'Enter') {
            event.preventDefault();
            if (!card.classList.contains('opened')) {
                openCard();
            } else {
                closeCard();
            }
        }
    });

    // Add touch support for mobile devices
    let touchStartY = 0;
    let touchEndY = 0;

    card.addEventListener('touchstart', function(event) {
        touchStartY = event.touches[0].clientY;
    });

    card.addEventListener('touchend', function(event) {
        touchEndY = event.changedTouches[0].clientY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchEndY - touchStartY;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance < 0 && !card.classList.contains('opened')) {
                // Swipe up to open
                openCard();
            } else if (swipeDistance > 0 && card.classList.contains('opened')) {
                // Swipe down to close
                closeCard();
            }
        }
    }

    // Add CSS animations for floating effects
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 0;
                transform: translateY(0) scale(0);
            }
            20% {
                opacity: 1;
                transform: translateY(-20px) scale(1);
            }
            80% {
                opacity: 1;
                transform: translateY(-200px) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-300px) scale(0);
            }
        }

        @keyframes sparkleFloat {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            20% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            80% {
                opacity: 1;
                transform: scale(1) rotate(360deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(720deg);
            }
        }

        @keyframes particleExplode {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0) translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px);
            }
        }

        .floating-heart-effect {
            animation: floatUp 4s ease-out forwards;
        }

        .sparkle-effect {
            animation: sparkleFloat 3s ease-out forwards;
        }
    `;
    document.head.appendChild(style);

    // Add smooth scrolling and prevent default behaviors
    document.addEventListener('scroll', function(event) {
        event.preventDefault();
    }, { passive: false });

    // Add loading screen effect
    window.addEventListener('load', function() {
        setTimeout(() => {
            document.body.style.opacity = '1';
            document.body.style.transition = 'opacity 1s ease-in-out';
        }, 100);
    });

    // Initialize with loading state
    document.body.style.opacity = '0';
}); 