// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetButton = document.getElementById('greetButton');
    const greetingMessage = document.getElementById('greetingMessage');
    const inputSection = document.querySelector('.input-section');
    const animationManager = new AnimationManager();

    // Handle button click
    greetButton.addEventListener('click', () => {
        const name = nameInput.value.trim();
        
        if (name) {
            // Display greeting message
            greetingMessage.textContent = `Hello ${name}`;
            greetingMessage.style.display = 'block';
            
            // Play random animation around input box
            try {
                animationManager.playRandomAnimation(inputSection);
            } catch (error) {
                console.error('Error playing animation:', error);
            }
        } else {
            // Show error if name is empty
            greetingMessage.textContent = 'Please enter your name!';
            greetingMessage.style.color = '#ff6b6b';
            setTimeout(() => {
                greetingMessage.style.color = '#667eea';
            }, 2000);
        }
    });

    // Handle Enter key press
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            greetButton.click();
        }
    });

    // Focus on input when page loads
    nameInput.focus();
});
