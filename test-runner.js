// Node.js test runner for automated testing
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

let passCount = 0;
let failCount = 0;
const results = [];

function logTest(testName, passed, message) {
    results.push({ testName, passed, message });
    if (passed) {
        passCount++;
        console.log(`✓ PASS: ${testName}${message ? ' - ' + message : ''}`);
    } else {
        failCount++;
        console.error(`✗ FAIL: ${testName}${message ? ' - ' + message : ''}`);
    }
}

async function runTests() {
    console.log('='.repeat(60));
    console.log('Running Greeting App Test Suite');
    console.log('='.repeat(60));
    console.log('');

    // Test 1-5: HTML Structure
    try {
        const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        const dom = new JSDOM(html);
        const document = dom.window.document;

        const hasLabel = html.includes('Enter Your Name');
        const nameInput = document.getElementById('nameInput');
        const greetButton = document.getElementById('greetButton');
        const hasPlaceholder = nameInput && nameInput.getAttribute('placeholder') === 'Type your name here';
        const buttonText = greetButton && greetButton.textContent.trim() === 'Greet';

        logTest('Test 1: HTML Structure - Label exists', hasLabel, hasLabel ? 'Label "Enter Your Name" found' : 'Label not found');
        logTest('Test 2: HTML Structure - Input field exists', !!nameInput, nameInput ? 'Input field found' : 'Input field not found');
        logTest('Test 3: HTML Structure - Input placeholder', hasPlaceholder, hasPlaceholder ? 'Placeholder correct' : 'Placeholder incorrect or missing');
        logTest('Test 4: HTML Structure - Button exists', !!greetButton, greetButton ? 'Button found' : 'Button not found');
        logTest('Test 5: HTML Structure - Button text', buttonText, buttonText ? 'Button text "Greet" found' : 'Button text incorrect');
    } catch (error) {
        logTest('Test 1-5: HTML Structure', false, 'Error: ' + error.message);
    }

    // Test 6-8: CSS Styles
    try {
        const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
        const hasCenteredStyles = css.includes('justify-content: center') || css.includes('text-align: center');
        const hasAttractiveStyles = css.includes('border-radius') && css.includes('box-shadow');
        const hasAnimationStyles = css.includes('@keyframes') || css.includes('animation');

        logTest('Test 6: CSS - Centered layout', hasCenteredStyles, hasCenteredStyles ? 'Centered styles found' : 'Centered styles not found');
        logTest('Test 7: CSS - Attractive styling', hasAttractiveStyles, hasAttractiveStyles ? 'Attractive styles found' : 'Attractive styles not found');
        logTest('Test 8: CSS - Animation styles', hasAnimationStyles, hasAnimationStyles ? 'Animation styles found' : 'Animation styles not found');
    } catch (error) {
        logTest('Test 6-8: CSS Styles', false, 'Error: ' + error.message);
    }

    // Test 9-12: JavaScript Logic
    try {
        const appJs = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
        const animJs = fs.readFileSync(path.join(__dirname, 'animations.js'), 'utf8');

        const hasGreetingLogic = appJs.includes('Hello') && appJs.includes('greetingMessage');
        const hasAnimationManager = animJs.includes('AnimationManager');
        const hasRandomSelection = animJs.includes('random') || animJs.includes('Math.random');
        const hasClearLogic = animJs.includes('clearAnimations') || animJs.includes('innerHTML');

        logTest('Test 9: JavaScript - Greeting functionality', hasGreetingLogic, hasGreetingLogic ? 'Greeting logic found' : 'Greeting logic not found');
        logTest('Test 10: JavaScript - Animation manager exists', hasAnimationManager, hasAnimationManager ? 'Animation manager found' : 'Animation manager not found');
        logTest('Test 11: JavaScript - Random animation selection', hasRandomSelection, hasRandomSelection ? 'Random selection logic found' : 'Random selection not found');
        logTest('Test 12: JavaScript - Animation clearing logic', hasClearLogic, hasClearLogic ? 'Clear logic found' : 'Clear logic not found');
    } catch (error) {
        logTest('Test 9-12: JavaScript Logic', false, 'Error: ' + error.message);
    }

    // Test 13-15: Animation Types
    try {
        const animJs = fs.readFileSync(path.join(__dirname, 'animations.js'), 'utf8');
        const hasConfetti = animJs.includes('playConfetti');
        const hasPartyPopper = animJs.includes('playPartyPopper');
        const hasGlowingBurst = animJs.includes('playGlowingBurst');

        logTest('Test 13: Animations - Confetti animation', hasConfetti, hasConfetti ? 'Confetti animation found' : 'Confetti animation not found');
        logTest('Test 14: Animations - Party popper animation', hasPartyPopper, hasPartyPopper ? 'Party popper animation found' : 'Party popper animation not found');
        logTest('Test 15: Animations - Glowing burst animation', hasGlowingBurst, hasGlowingBurst ? 'Glowing burst animation found' : 'Glowing burst animation not found');
    } catch (error) {
        logTest('Test 13-15: Animation Types', false, 'Error: ' + error.message);
    }

    // Test 16: CSS Keyframes
    try {
        const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
        const hasConfettiKeyframes = css.includes('confettiFall') || css.includes('confetti');
        const hasPopperKeyframes = css.includes('popperBurst') || css.includes('popperParticle');
        const hasGlowKeyframes = css.includes('glowBurst') || css.includes('glowParticle');

        const allKeyframesPresent = hasConfettiKeyframes && hasPopperKeyframes && hasGlowKeyframes;
        logTest('Test 16: CSS Animations - All keyframes present', allKeyframesPresent,
            allKeyframesPresent ? 'All animation keyframes found' :
                `Missing: ${!hasConfettiKeyframes ? 'confetti ' : ''}${!hasPopperKeyframes ? 'popper ' : ''}${!hasGlowKeyframes ? 'glow ' : ''}`);
    } catch (error) {
        logTest('Test 16: CSS Keyframes', false, 'Error: ' + error.message);
    }

    // Test 17: Check for non-overlapping animation logic
    try {
        const animJs = fs.readFileSync(path.join(__dirname, 'animations.js'), 'utf8');
        const hasNonOverlap = animJs.includes('clearAnimations') && animJs.includes('isAnimating');
        logTest('Test 17: Animations - Non-overlapping logic', hasNonOverlap, hasNonOverlap ? 'Non-overlapping logic found' : 'Non-overlapping logic not found');
    } catch (error) {
        logTest('Test 17: Non-overlapping Logic', false, 'Error: ' + error.message);
    }

    // Summary
    console.log('');
    console.log('='.repeat(60));
    console.log(`Test Summary: ${results.length} tests | Passed: ${passCount} | Failed: ${failCount}`);
    console.log('='.repeat(60));

    if (failCount > 0) {
        console.error('\nSome tests failed. Please review the errors above.');
        process.exit(1);
    } else {
        console.log('\nAll tests passed! ✓');
        process.exit(0);
    }
}

runTests();
