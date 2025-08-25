// Matrix Rain Effect
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Matrix characters
const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
const matrixArray = matrix.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;

// Array to track the y position of each column
const drops = [];
for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

// Matrix rain animation
function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

// Floating elements
const floatingElements = ['★', '♦', '♠', '♣', '●', '◆', '■', '▲', '▼', '◄', '►'];
const floatingContainer = document.getElementById('floatingElements');

function createFloatingElement() {
    const element = document.createElement('div');
    element.className = 'floating-element';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + '%';
    element.style.top = Math.random() * 100 + '%';
    element.style.animationDelay = Math.random() * 6 + 's';
    element.style.animationDuration = (Math.random() * 3 + 3) + 's';
    
    floatingContainer.appendChild(element);
    
    // Remove element after animation
    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 10000);
}

// Create floating elements periodically
setInterval(createFloatingElement, 2000);

// Particle system
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 4 + 's';
    particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 6000);
}

// Create particles periodically
setInterval(createParticle, 100);

// Glitch effect for title (disabled for dizziness)
function addGlitchEffect() {
    // Disabled to prevent dizziness
    // const title = document.querySelector('.title');
    // setInterval(() => {
    //     title.classList.add('glitch-text');
    //     setTimeout(() => {
    //         title.classList.remove('glitch-text');
    //     }, 200);
    // }, 3000);
}

// Mouse trail effect
let mouseTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    mouseTrail.push({ x: e.clientX, y: e.clientY, timestamp: Date.now() });
    
    if (mouseTrail.length > maxTrailLength) {
        mouseTrail.shift();
    }
    
    // Remove old trail points
    mouseTrail = mouseTrail.filter(point => Date.now() - point.timestamp < 1000);
});

// Draw mouse trail
function drawMouseTrail() {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    
    for (let i = 0; i < mouseTrail.length; i++) {
        const point = mouseTrail[i];
        const age = (Date.now() - point.timestamp) / 1000;
        const alpha = 1 - age;
        const size = (1 - age) * 10;
        
        if (alpha > 0) {
            ctx.fillStyle = `rgba(0, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    ctx.restore();
}

// Enter Matrix function
function enterMatrix() {
    const button = document.querySelector('.cyber-button');
    button.textContent = 'ACCESSING...';
    button.style.animation = 'none';
    
    // Create explosion effect
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createParticle();
        }, i * 50);
    }
    
    // Add glitch effect to entire page
    document.body.style.animation = 'glitch 0.1s infinite';
    
    setTimeout(() => {
        document.body.style.animation = '';
        button.textContent = 'MATRIX ACCESSED!';
        button.style.background = 'linear-gradient(45deg, #00ff00, #00ffff)';
        
        // Create more intense effects
        setInterval(() => {
            createFloatingElement();
        }, 500);
        
        setTimeout(() => {
            button.textContent = 'ENTER THE MATRIX';
            button.style.background = 'linear-gradient(45deg, #ff0066, #ff00ff)';
            button.style.animation = 'buttonPulse 2s ease-in-out infinite';
        }, 3000);
    }, 2000);
}

// Keyboard effects
document.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
        e.preventDefault();
        enterMatrix();
    }
    
    // Create explosion on any key press
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createParticle();
        }, i * 100);
    }
});

// Click effects
document.addEventListener('click', (e) => {
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.left = (e.clientX - 25) + 'px';
    ripple.style.top = (e.clientY - 25) + 'px';
    ripple.style.width = '50px';
    ripple.style.height = '50px';
    ripple.style.border = '2px solid #00ff00';
    ripple.style.borderRadius = '50%';
    ripple.style.animation = 'ripple 1s ease-out';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1000';
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 1000);
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(4); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Main animation loop
function animate() {
    drawMatrix();
    drawMouseTrail();
    requestAnimationFrame(animate);
}

// Start animations
animate();
addGlitchEffect();

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Activate epic mode
        document.body.style.animation = 'gradientShift 1s ease-in-out infinite';
        setInterval(() => {
            createFloatingElement();
        }, 100);
        
        setTimeout(() => {
            document.body.style.animation = 'gradientShift 8s ease-in-out infinite';
        }, 5000);
    }
});

// Cyberpunk activation function
function activateCyberpunk() {
    const trigger = document.querySelector('.cyberpunk-trigger');
    const overlay = document.getElementById('cyberpunkOverlay');
    const computer = document.getElementById('animatedComputer');
    const screenContent = document.getElementById('screenContent');
    
    // Add active class to trigger
    trigger.classList.add('active');
    
    // Activate overlay
    overlay.classList.add('active');
    
    // Show computer with bootup animation
    computer.classList.add('active', 'computer-bootup');
    
    // Computer bootup sequence
    const bootupText = [
        'INITIALIZING CYBERPUNK SYSTEM...',
        'LOADING NEURAL INTERFACE...',
        'CONNECTING TO MATRIX...',
        'ACCESSING MAINFRAME...',
        'SYSTEM ONLINE',
        'WELCOME TO THE FUTURE',
        'CYBERPUNK MODE ACTIVATED',
        '',
        '> Ready for commands...',
        '> Type "help" for options',
        '> Type "matrix" to enter',
        '> Type "exit" to close'
    ];
    
    let textIndex = 0;
    const bootupInterval = setInterval(() => {
        if (textIndex < bootupText.length) {
            screenContent.textContent = bootupText[textIndex];
            textIndex++;
        } else {
            clearInterval(bootupInterval);
            // Add glitch effect to screen (disabled for dizziness)
            // screenContent.classList.add('screen-glitch');
        }
    }, 500);
    
    // Create intense particle explosion
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createParticle();
        }, i * 20);
    }
    
    // Create cyberpunk floating elements
    const cyberpunkElements = ['⚡', '🔮', '💎', '🌟', '⚔️', '🛡️', '🔱', '⚜️'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.textContent = cyberpunkElements[Math.floor(Math.random() * cyberpunkElements.length)];
            element.style.left = Math.random() * 100 + '%';
            element.style.top = Math.random() * 100 + '%';
            element.style.color = Math.random() > 0.5 ? '#ff00ff' : '#00ffff';
            element.style.textShadow = `0 0 20px ${element.style.color}`;
            element.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            floatingContainer.appendChild(element);
            
            setTimeout(() => {
                if (element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            }, 8000);
        }, i * 200);
    }
    
    // Change background to cyberpunk colors
    document.body.style.background = 'linear-gradient(45deg, #1a0033, #330066, #660099, #9900cc)';
    document.body.style.backgroundSize = '400% 400%';
    document.body.style.animation = 'gradientShift 2s ease-in-out infinite';
    
    // Add glitch effect to entire page (disabled for dizziness)
    // document.body.style.animation += ', glitch 0.1s infinite';
    
    // Create hologram data streams
    createHologramStreams();
    
    // Add keyboard input functionality
    addComputerInput();
    
    // Reset after 15 seconds (longer for computer interaction)
    setTimeout(() => {
        trigger.classList.remove('active');
        overlay.classList.remove('active');
        computer.classList.remove('active');
        // screenContent.classList.remove('screen-glitch');
        document.body.style.background = 'linear-gradient(45deg, #000033, #000066, #000099, #0000cc)';
        document.body.style.backgroundSize = '400% 400%';
        document.body.style.animation = 'gradientShift 8s ease-in-out infinite';
    }, 15000);
}

// Create hologram data streams
function createHologramStreams() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const stream = document.createElement('div');
            stream.style.position = 'fixed';
            stream.style.left = Math.random() * 100 + '%';
            stream.style.top = '-50px';
            stream.style.width = '2px';
            stream.style.height = '100px';
            stream.style.background = 'linear-gradient(to bottom, transparent, #00ffff, transparent)';
            stream.style.animation = 'hologramStream 3s linear infinite';
            stream.style.pointerEvents = 'none';
            stream.style.zIndex = '9998';
            
            document.body.appendChild(stream);
            
            setTimeout(() => {
                if (stream.parentNode) {
                    stream.parentNode.removeChild(stream);
                }
            }, 3000);
        }, i * 600);
    }
}

// Add hologram stream animation
const hologramStyle = document.createElement('style');
hologramStyle.textContent = `
    @keyframes hologramStream {
        0% { transform: translateY(-100px); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(100vh); opacity: 0; }
    }
`;
document.head.appendChild(hologramStyle);

// Computer input functionality
function addComputerInput() {
    let isComputerActive = true;
    
    document.addEventListener('keydown', function handleComputerInput(e) {
        if (!isComputerActive) return;
        
        const screenContent = document.getElementById('screenContent');
        
        if (e.key === 'Enter') {
            const currentText = screenContent.textContent;
            const lines = currentText.split('\n');
            const lastLine = lines[lines.length - 1];
            
            if (lastLine.includes('> ')) {
                const command = lastLine.substring(2).toLowerCase().trim();
                
                switch(command) {
                    case 'help':
                        screenContent.textContent += '\n\nAvailable commands:';
                        screenContent.textContent += '\n- help: Show this help';
                        screenContent.textContent += '\n- matrix: Enter the matrix';
                        screenContent.textContent += '\n- status: System status';
                        screenContent.textContent += '\n- clear: Clear screen';
                        screenContent.textContent += '\n- exit: Close terminal';
                        screenContent.textContent += '\n\n> ';
                        break;
                        
                    case 'matrix':
                        screenContent.textContent += '\n\nENTERING THE MATRIX...';
                        screenContent.textContent += '\nACCESS GRANTED';
                        screenContent.textContent += '\nWELCOME TO THE DIGITAL REALM';
                        screenContent.textContent += '\n\n> ';
                        // Create extra matrix effects
                        for (let i = 0; i < 50; i++) {
                            setTimeout(() => createParticle(), i * 100);
                        }
                        break;
                        
                    case 'status':
                        screenContent.textContent += '\n\nSYSTEM STATUS:';
                        screenContent.textContent += '\n- CPU: 99.9%';
                        screenContent.textContent += '\n- MEMORY: OPTIMAL';
                        screenContent.textContent += '\n- NEURAL LINK: ACTIVE';
                        screenContent.textContent += '\n- MATRIX CONNECTION: STABLE';
                        screenContent.textContent += '\n\n> ';
                        break;
                        
                    case 'clear':
                        screenContent.textContent = '> ';
                        break;
                        
                    case 'exit':
                        screenContent.textContent += '\n\nSHUTTING DOWN...';
                        screenContent.textContent += '\nGOODBYE';
                        isComputerActive = false;
                        setTimeout(() => {
                            document.getElementById('animatedComputer').classList.remove('active');
                        }, 2000);
                        break;
                        
                    default:
                        screenContent.textContent += '\n\nUnknown command: ' + command;
                        screenContent.textContent += '\nType "help" for available commands';
                        screenContent.textContent += '\n\n> ';
                }
            }
        } else if (e.key === 'Backspace') {
            const currentText = screenContent.textContent;
            const lines = currentText.split('\n');
            const lastLine = lines[lines.length - 1];
            
            if (lastLine.length > 2) { // Keep the "> " prompt
                lines[lines.length - 1] = lastLine.slice(0, -1);
                screenContent.textContent = lines.join('\n');
            }
        } else if (e.key.length === 1) {
            const currentText = screenContent.textContent;
            const lines = currentText.split('\n');
            const lastLine = lines[lines.length - 1];
            
            if (lastLine.includes('> ')) {
                lines[lines.length - 1] = lastLine + e.key;
                screenContent.textContent = lines.join('\n');
            }
        }
    });
}

// Welcome message
console.log('%cANIMAGENT 2000 - EPIC RETRO ANIMATIONS', 'color: #00ff00; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to the Matrix!', 'color: #ffff00; font-size: 16px;');
console.log('%cTry the Konami code for a surprise!', 'color: #ff00ff; font-size: 14px;');
console.log('%cClick "CYBERPUNK STYLE" for epic effects!', 'color: #00ffff; font-size: 14px;');
