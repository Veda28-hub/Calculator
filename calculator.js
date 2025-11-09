const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let previousInput = '';
let operator = null;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (!isNaN(value)) {
      currentInput += value;
      display.textContent = currentInput;
    }

    else if (value === '.') {
      if (!currentInput.includes('.')) {
        currentInput += '.';
        display.textContent = currentInput;
      }
    }

    else if (value === 'C') {
      currentInput = '';
      previousInput = '';
      operator = null;
      display.textContent = '0';
    }

    else if (['+', '-', '*', '/'].includes(value)) {
      if (currentInput === '') return; 
      previousInput = currentInput;
      operator = value;
      display.textContent = `${previousInput} ${operator}`;
      currentInput = '';
    }

    else if (value === '=') {
      if (currentInput === '' || previousInput === '' || operator === null) return;
      const num1 = parseFloat(previousInput);
      const num2 = parseFloat(currentInput);
      let result = 0;
      switch (operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': 
          result = num2 === 0 ? 'Error' : num1 / num2; 
          break;
      }

      if (typeof result === 'number') {
        result = Math.round(result * 1000) / 1000;
      }
      
      display.textContent = result;
      currentInput = result.toString();
      previousInput = '';
      operator = null;
    }
  });
});
