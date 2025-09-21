const display = document.getElementById('display');

let currentInput = '';
let previousInput = '';
let operation = null;

function handleClick(buttonValue) {
    if (buttonValue === '=') {
        evaluateExpression();
    } else if (buttonValue === 'C') {
        clearDisplay();
    } else if (['+', '-', '*', '/'].includes(buttonValue)) {
        handleOperation(buttonValue);
    } else if (buttonValue === 'DEL') {
        // Logika untuk tombol backspace
        currentInput = currentInput.toString().slice(0, -1);
        if (operation) {
            display.value = previousInput + ' ' + operation + ' ' + currentInput;
        } else {
            display.value = currentInput;
        }
    } else if (buttonValue === '.') {
        if (!currentInput.includes('.')) {
            currentInput += buttonValue;
            display.value = currentInput;
        }
    } else {
        // Logika untuk angka
        // Cek apakah input saat ini hanya '0', dan tombol yang diklik bukan '.'
        if (currentInput === '0' && buttonValue !== '.') {
            currentInput = buttonValue;
        } else {
            currentInput += buttonValue;
        }

        if (operation) {
            display.value = previousInput + ' ' + operation + ' ' + currentInput;
        } else {
            display.value = currentInput;
        }
    }
}

function evaluateExpression() {
    if (previousInput === '' || currentInput === '') return;

    const prevValue = parseFloat(previousInput);
    const curValue = parseFloat(currentInput);

    let result;
    if (operation === '+') {
        result = prevValue + curValue;
    } else if (operation === '-') {
        result = prevValue - curValue;
    } else if (operation === '*') {
        result = prevValue * curValue;
    } else if (operation === '/') {
        result = prevValue / curValue;
    }

    display.value = result;
    previousInput = result;
    currentInput = '';
    operation = null;
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operation = null;
    display.value = '';
}

function handleOperation(op) {
    // Pastikan ada angka yang sudah diinput sebelum operasi
    if (currentInput === '') return;
    
    // Jika ada operasi berturut-turut, evaluasi ekspresi sebelumnya
    if (previousInput !== '') {
        evaluateExpression();
    }

    operation = op; // Simpan operator yang dipilih
    previousInput = currentInput; // Pindahkan angka saat ini ke previousInput
    currentInput = ''; // Kosongkan input saat ini untuk angka berikutnya
    
    // Tampilkan angka pertama dan tanda operasi
    display.value = previousInput + ' ' + operation + ' ';
}

document.querySelectorAll('.buttons button').forEach(button => {
    button.addEventListener('click', () => handleClick(button.textContent));
});