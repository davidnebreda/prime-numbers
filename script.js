// Prime Number Checker JavaScript

// Get DOM elements
const numberInput = document.getElementById('numberInput');
const checkButton = document.getElementById('checkButton');
const resultSection = document.getElementById('resultSection');
const resultDisplay = document.getElementById('resultDisplay');
const explanation = document.getElementById('explanation');

// Add event listeners
checkButton.addEventListener('click', checkPrime);
numberInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPrime();
    }
});

// Focus on input when page loads
window.addEventListener('load', function() {
    numberInput.focus();
});

// Main function to check if a number is prime
function checkPrime() {
    const input = numberInput.value.trim();
    
    // Reset previous animations
    resultDisplay.className = 'result-display';
    explanation.className = 'explanation';
    
    // Validate input
    if (input === '') {
        showResult('Please enter a number', 'Enter a number to check if it\'s prime.', 'invalid');
        return;
    }
    
    const number = parseInt(input);
    
    // Check for invalid numbers
    if (isNaN(number) || number < 1) {
        showResult('Invalid number', 'Please enter a positive integer greater than 0.', 'invalid');
        return;
    }
    
    // Add loading effect
    checkButton.classList.add('loading');
    checkButton.disabled = true;
    
    // Simulate a small delay for better UX
    setTimeout(() => {
        const result = isPrime(number);
        displayResult(number, result);
        
        // Remove loading effect
        checkButton.classList.remove('loading');
        checkButton.disabled = false;
    }, 500);
}

// Function to check if a number is prime
function isPrime(num) {
    // Handle special cases
    if (num === 1) {
        return {
            isPrime: false,
            reason: '1 is not considered a prime number by definition.',
            factors: [1]
        };
    }
    
    if (num === 2) {
        return {
            isPrime: true,
            reason: '2 is the only even prime number.',
            factors: [1, 2]
        };
    }
    
    if (num % 2 === 0) {
        return {
            isPrime: false,
            reason: `${num} is even and greater than 2, so it's divisible by 2.`,
            factors: [1, 2, num]
        };
    }
    
    // Check for odd divisors up to sqrt(num)
    const sqrt = Math.sqrt(num);
    const factors = [1];
    
    for (let i = 3; i <= sqrt; i += 2) {
        if (num % i === 0) {
            factors.push(i);
            if (i !== num / i) {
                factors.push(num / i);
            }
            factors.push(num);
            factors.sort((a, b) => a - b);
            
            return {
                isPrime: false,
                reason: `${num} is divisible by ${i} (${num} ÷ ${i} = ${num / i}).`,
                factors: factors
            };
        }
    }
    
    factors.push(num);
    return {
        isPrime: true,
        reason: `${num} has no divisors other than 1 and itself.`,
        factors: factors
    };
}

// Function to display the result
function displayResult(number, result) {
    let message, explanationText, className;
    
    if (result.isPrime) {
        message = `${number} is a PRIME number! 🎉`;
        className = 'prime';
        explanationText = `${result.reason}\n\nFactors: ${result.factors.join(', ')}\n\nPrime numbers are special because they can only be divided evenly by 1 and themselves.`;
    } else {
        message = `${number} is NOT a prime number`;
        className = 'not-prime';
        explanationText = `${result.reason}\n\nFactors: ${result.factors.join(', ')}\n\nSince ${number} has more than two factors, it's called a composite number.`;
    }
    
    showResult(message, explanationText, className);
}

// Function to show result with animation
function showResult(message, explanationText, className) {
    resultDisplay.textContent = message;
    resultDisplay.className = `result-display ${className}`;
    
    explanation.textContent = explanationText;
    explanation.className = 'explanation';
    
    // Trigger animations
    setTimeout(() => {
        resultDisplay.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        explanation.classList.add('show');
    }, 300);
}

// Function to generate random prime for demonstration
function getRandomPrime() {
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
    return primes[Math.floor(Math.random() * primes.length)];
}

// Add some interactive features
numberInput.addEventListener('input', function() {
    if (this.value < 0) {
        this.value = '';
    }
    
    // Limit to reasonable numbers to prevent browser freeze
    if (this.value > 1000000) {
        this.value = 1000000;
        showResult('Number too large', 'For performance reasons, please enter a number less than 1,000,000.', 'invalid');
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl + R for random prime
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        numberInput.value = getRandomPrime();
        checkPrime();
    }
    
    // Escape to clear
    if (e.key === 'Escape') {
        numberInput.value = '';
        numberInput.focus();
        resultDisplay.className = 'result-display';
        explanation.className = 'explanation';
    }
});

// Add helpful tooltip
numberInput.setAttribute('title', 'Enter a positive integer (Press Ctrl+R for random prime, Esc to clear)');
checkButton.setAttribute('title', 'Click to check if the number is prime');