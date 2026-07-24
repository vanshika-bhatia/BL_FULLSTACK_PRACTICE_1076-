// Q8 -->Number Primitive Methods
function formatCurrency(amount) {
    return amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Test Cases
console.log(formatCurrency(123456.789));   // 1,23,456.79
console.log(formatCurrency(-123456.789));  // -1,23,456.79
console.log(formatCurrency(1000));         // 1,000.00
console.log(formatCurrency(-500));         // -500.00

/*
In this function, I have used the toLocaleString() method of the Number primitive.
It automatically rounds the number to 2 decimal places.
By using "en-IN", it formats the number according to the Indian numbering system (for example, 1,23,456.79).
It also handles negative numbers automatically by keeping the minus (-) sign.
minimumFractionDigits: 2 ensures that two digits are always shown after the decimal point,
and maximumFractionDigits:2 rounds the number to two decimal places.     
*/