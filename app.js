const billAmountInput = document.getElementById('billAmount');
const tipPercentageInput = document.getElementById('tipPercentage');
const calculateButton = document.querySelector('.tipForm');
const resultParagraph = document.querySelector('.result');
const resetButton = document.getElementById('resetButton');

// Format bill amount to 2 decimal places
billAmountInput.addEventListener('blur', () => {
    if (billAmountInput.value) {
        billAmountInput.value = parseFloat(billAmountInput.value).toFixed(2);
    }
});

calculateButton.addEventListener('submit', (event) => {
    event.preventDefault();

    const billAmount = parseFloat(billAmountInput.value);
    const tipPercentage = parseFloat(tipPercentageInput.value);

    if (Number.isNaN(billAmount) || Number.isNaN(tipPercentage) || billAmount < 0 || tipPercentage < 0) {
        resultParagraph.textContent = 'Please enter valid positive numbers for bill amount and tip percentage.';
        return;
    }

    const tipAmount = billAmount * (tipPercentage / 100);
    const totalAmount = billAmount + tipAmount;

    resultParagraph.textContent = `Total: $${totalAmount.toFixed(2)}`;
});

// Reset form and result
resetButton.addEventListener('click', () => {
    billAmountInput.value = '';
    tipPercentageInput.value = '';
    resultParagraph.textContent = 'Total: $0.00';
});