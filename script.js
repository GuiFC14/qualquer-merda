const bottomText = document.getElementById('bottom-text');
const topText = document.getElementById('top-text');
const secretButton = document.getElementById('secret-button');
const flashOverlay = document.getElementById('flash-overlay');
const pyramid = document.querySelector('.pyramid');

const initialTopText = 'O Felipe é burro';
const initialBottomText = 'o matheus também :)';
const newText = 'MONTANA É BURRO :)';

function setTextSpans(element, text) {
    element.innerHTML = ''; // Clear existing text
    for (let i = 0; i < text.length; i++) {
        const span = document.createElement('span');
        span.textContent = text[i] === ' ' ? '\u00A0' : text[i]; // Use non-breaking space
        span.style.animationDelay = `${Math.random() * 2}s, 0s`;
        element.appendChild(span);
    }
}

function flashAndFade(callback) {
    flashOverlay.style.display = 'block';
    setTimeout(() => {
        flashOverlay.classList.add('fade-out');
        if (callback) callback();
        setTimeout(() => {
            flashOverlay.style.display = 'none';
            flashOverlay.classList.remove('fade-out');
        }, 1000);
    }, 1000);
}

bottomText.addEventListener('click', () => {
    secretButton.style.display = 'block';
});

secretButton.addEventListener('click', () => {
    flashAndFade(() => {
        setTextSpans(topText, newText);
        setTextSpans(bottomText, newText);
        bottomText.style.display = 'block'; // Ensure bottom text is visible
        secretButton.style.display = 'none';
    });
});

pyramid.addEventListener('click', () => {
    if (secretButton.style.display === 'block') {
        flashAndFade(() => {
            setTextSpans(topText, initialTopText);
            setTextSpans(bottomText, initialBottomText);
            bottomText.style.display = 'block'; // Show bottom text again
            secretButton.style.display = 'none';
        });
    }
});

// Initial text setup
setTextSpans(topText, initialTopText);
setTextSpans(bottomText, initialBottomText);