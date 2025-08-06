// Get display and history elements
const display = document.getElementById('display');
const history = document.getElementById('history');
// Get all calculator buttons
const buttons = document.querySelectorAll('button');

// Initialize input, history, and clear click counter
let currentInput = '';
let currentHistory = '';
let cClickCount = 0;

// Add click event listener to each button
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the button value
        const value = button.textContent;
        // Prepare input with spaces for history display
        const clearedInput = currentInput.split('').join(' ');

        // Handle clear button logic
        if (value === 'C') {
            cClickCount++; // Increment clear click counter
            if (cClickCount === 1) {
                // First click: clear only current input
                currentInput = '';
                display.textContent = '0';
            } else if (cClickCount === 2) {
                // Second consecutive click: clear all history and input
                currentHistory = '';
                history.textContent = '';
                cClickCount = 0; // Reset clear click counter
            }
        } else if (value === '=') {
            // Handle equals button: evaluate expression
            // Replace percent: turn "number %" into "(number/100)"
            let expression = currentInput.replace(/x/g, '*').replace(/÷/g, '/');
            expression = expression.replace(/(\d+(\.\d+)?)\s*%/g, '($1/100)');
            const result = eval(expression);
            display.textContent = result; // Show result
            // Add calculation to history
            currentHistory += clearedInput + '\n' + ' = ' + result + '\n';
            history.textContent = currentHistory; // Update history display
            history.scrollTop = history.scrollHeight; // Scroll to bottom
            currentInput = result.toString(); // Set input to result for further calculations
        } else if (value === '⌫') {
            // Handle backspace: remove last character
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput || '0'; // Show input or zero if empty
        } else {
            // Handle number and operator input
            const operators = ['+', '-', 'x', '÷', '*', '/'];
            if (operators.includes(value)) {
                // Add spaces around normal operators
                const trimmedInput = currentInput.trim();
                const lastChar = trimmedInput[trimmedInput.length - 1];
                if (!operators.includes(lastChar) && lastChar !== '%') {
                    currentInput += ' ' + value + ' ';
                }
            } else if (value === '%') {
                // Add percent directly, no spaces
                const trimmedInput = currentInput.trim();
                const lastChar = trimmedInput[trimmedInput.length - 1];
                if (!operators.includes(lastChar) && lastChar !== '%') {
                    currentInput += '%';
                }
            } else {
                // Add number or other character to input
                currentInput += value;
            }
            // Update display with current input
            display.textContent = currentInput;
        }
    });
});