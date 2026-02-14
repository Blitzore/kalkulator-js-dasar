const display = document.getElementById("display");
const keys = document.querySelector(".keys");

function handleInput(keyContent, action) {
    playSound();

    if (!action) {
        const operators = ['+', '-', '*', '/'];
        const lastChar = display.value.slice(-1)

        if (keyContent === '*') keyContent = '×';
        if (keyContent === '/') keyContent = '÷';
        
        if (keyContent === '.') {
            const parts = display.value.split(/[\+\-\×\÷]/);
            const currentNum = parts[parts.length -1];

            if (currentNum.includes('.')) {
                return;
            }

            if (currentNum === '') {
                display.value += '0.';

                updateFontSize();
                return;
            }
        }

        const displayOperators = ['+', '-', '×', '÷'];

        if (displayOperators.includes(keyContent) && displayOperators.includes(lastChar)) {
                display.value = display.value.slice(0,-1);
        }

        display.value += keyContent;
        updateFontSize();
    }

    // Tombol AC
    if (action === 'clear') {
        display.value = '';
        updateFontSize();
    }

    // Tombol DEL
    if (action === 'delete') {
        display.value = display.value.toString().slice(0, -1);
        updateFontSize();
    }

    // Tombol =
    if (action === 'calculate') {
        try {
            let expression = display.value;

            if (expression.includes('÷0') || expression.includes('/0')) {
                display.value = "Tidak Bisa Bagi 0";
                updateFontSize();
                setTimeout(() => display.value = "", 1500);
                return;
            }

            expression = expression.replaceAll('×', '*');
            expression = expression.replaceAll('÷', '/');

            let result = eval(expression);

            if (typeof result === 'number' && !Number.isInteger(result)) {
                result = parseFloat(result.toFixed(10));
            }

            if(!isFinite(result)) {
                display.value = "Error";
                setTimeout(() => display.value = "", 1500);
            } else {
                display.value = result;
                updateFontSize();
            }
        } catch (error) {
            display.value ="Error";
            setTimeout(() => display.value = "", 1000);
        }
    }
}

// Event ketika di click
keys.addEventListener("click", function(e) {
    if (e.target.matches("button")) {
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.dataset.val;
        handleInput(keyContent, action);
    }
})

// Event ketika menggunakan keyboard
document.addEventListener('keydown', function(e) {
    const key = e.key;

    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '.'];

    if (allowedKeys.includes(key)) {
        handleInput(key, null);
    }

    if (key === 'Enter') {
        e.preventDefault();
        handleInput(null, 'calculate');
    }

    if (key === 'Backspace') {
        handleInput(null, 'delete');
    }

    if (key === 'Escape') {
        handleInput(null, 'clear');
    }
})

// script untuk toggle light/dark theme
const themeToggler = document.querySelector('.theme-toggler');
const togglerIcon = document.querySelector(".toggler-icon");
const body = document.body;

themeToggler.addEventListener('click', () => {
    body.classList.toggle('light-theme');

    const isLight = body.classList.contains('light-theme');

    if (isLight) {
        togglerIcon.innerText = '🌑';
        localStorage.setItem('tema', 'light');
    } else {
        togglerIcon.innerText = '🔆';
        localStorage.setItem('tema', 'dark');
    }
})

// Fungsi Suara ketik
const clickSound = document.getElementById('click-sound');

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

// Fungsi mengubah ukuran font display
function updateFontSize() {
    const length = display.value.length;

    if (length < 6) {
        display.style.fontSize = "3.5rem";
    } else if (length < 9) {
        display.style.fontSize = "2.5rem";
    } else if (length < 12) {
        display.style.fontSize = "1.5rem";
    } else {
        display.style.fontSize = "1.2rem";
    } 
}

// Local Storage untuk Tema Web
const savedTheme = localStorage.getItem('tema');

if (savedTheme === 'light') {
    body.classList.add('light-theme');
    togglerIcon.innerText = '🌑';
}