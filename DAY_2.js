/*Q1. Number Precision 
In JavaScript, numbers are stored using the IEEE 754 floating-point format.
Some decimal numbers like 0.1 and 0.2 cannot be represented exactly in binary.
Because of this, JavaScript stores them as very close approximations instead of exact values.
So when we add 0.1 + 0.2, the actual result becomes: 0.30000000000000004 which is not equal to 0.3 so it return false when compared
Instead of checking if two floating-point numbers are exactly equal, we compare the difference between them with a very small
 value called epsilon. If the difference is smaller than epsilon, we treat the numbers as equal.
*/
// Function 
function areFloatsEqual(a, b, epsilon = 1e-10) {
    return Math.abs(a - b) < epsilon;
}
//TestCases
console.log(areFloatsEqual(0.1 + 0.2, 0.3)); // true
console.log(areFloatsEqual(0.5 + 0.1, 0.6)); // true





// Q2. Number Parsing
 function parseNumber(input) {
    const value = String(input).trim();                // Convert input to string and remove extra spaces  
    if (value === "")  return NaN;                    // Reject empty strings
    const result = Number(value);                     // Convert to number
    return Number.isNaN(result) ? NaN : result;       // Return number if valid, otherwise NaN
 }

 /*
 Comparison
parseNumber()->Accepts only valid numbers, ignores extra spaces, supports hexadecimal (0xFF), and returns NaN for empty or invalid input.
Number()-> Converts the whole string into a number. Returns NaN for invalid input, but converts an empty string ("") to 0.
parseInt()->Reads only the integer part and stops when it finds a non-numeric character.
parseFloat()->Reads decimal numbers and also stops at the first invalid character. It does not correctly handle hexadecimal values.


 */   


  
// Q3. Math Object Methods
function generateRandomNumbers() {
    let numbers = [];
     while (numbers.length < 10) {
        let randomNum = Math.floor(Math.random() * 100) + 1;
       if (!numbers.includes(randomNum)) {
            numbers.push(randomNum);
        }
    }
    numbers.sort((a, b) => a - b);
     return numbers;
}

console.log(generateRandomNumbers());
/*
Explanation:
Math.random() generates a random decimal number between 0 and 1.
Math.floor() removes the decimal part and gives a whole number.
+1 makes the range 1 to 100.
includes() checks if the number already exists in the array to avoid duplicates.
sort((a, b) => a - b) sorts the array in ascending order.
*/



//Q4. String Immutability 
let str = "JavaScript";
str[0] = "j";
console.log(str); //--> output of this is JavaScript because Strings in JavaScript are immutable, which means they cannot be changed after they are created.
//So, str[0] = "j" does not change the first character. The original string remains the same.

/*function
The replaceAt() function does not modify the original string. Instead, it creates and returns a new string by:
Taking the part before the index.
Adding the new character.
Adding the remaining part of the string.
*/
function replaceAt(str, index, char) {
    return str.slice(0, index) + char + str.slice(index + 1);
}
console.log(replaceAt("JavaScript", 0, "j"));





// Q5. String Methods Challenge
function extractDomain(email) {
    email = email.trim();                   // Remove extra spaces
    if (email.indexOf("@") === -1 || email.indexOf("@") !== email.lastIndexOf("@")) {            // Check if there is exactly one @ symbl
        return "Invalid Email";
    }
    let domain = email.slice(email.indexOf("@") + 1);          // Get the domain after @     
    if (domain === "") {                                       // Check if domain is empty
        return "Invalid Email";
    }

    return domain;
}

// Examples
console.log(extractDomain(" john.doe@example.com ")); // example.com
console.log(extractDomain("john@@example.com"));      // Invalid Email
console.log(extractDomain("johndoeexample.com"));     // Invalid Email
console.log(extractDomain("john@"));                  // Invalid Email





//Q6. Template Literals & Tagged Templates
function highlight(strings, ...values) {
    let result = "";
    for (let i = 0; i < values.length; i++) {
        result += strings[i] + "[[" + values[i] + "]]";
    }
    result += strings[strings.length - 1];
    return result;
}

// Example
const name = "Alice";
const age = 25;

console.log(highlight`Name: ${name}, Age: ${age}`);   // output is--> Name: [[Alice]], Age: [[25]]
/*
Explanation:
strings contains the text parts of the template.
values contains the values inside ${}.
The function joins the text with each value wrapped in [[ ]].
Finally, it returns the new formatted string
 */







//Q7. Array Creation & Access Patterns
//Using Array Literal
const matrix1 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
console.log(matrix1[1][2]); // 0

//Using Array.from()
const matrix2 = Array.from({ length: 3 }, (_, row) =>
    Array.from({ length: 3 }, (_, col) => (row === col ? 1 : 0))
);
console.log(matrix2[1][2]); // 0

//Using new Array() with a Loop
const matrix3 = new Array(3);
for (let i = 0; i < 3; i++) {
    matrix3[i] = new Array(3);
    for (let j = 0; j < 3; j++) {
        matrix3[i][j] = (i === j) ? 1 : 0;
    }
}
console.log(matrix3[1][2]); // 0






//Q8. Array Mutability
const arr = [1, 2, 3];
arr.push(4);
arr = [5, 6, 7]; /*will give error beacuse:
arr.push(4) works because const allows us to change the contents of the array.
arr = [5, 6, 7] throws an error because const does not allow us to assign a new array to the same variable.
*/

// Function: freezeArray()
function freezeArray(arr) {
    return Object.freeze(arr);
}

// Example
const numbers = freezeArray([1, 2, 3]);
numbers.push(4);   // Error
numbers[0] = 10;   // No change
console.log(numbers);    // [1, 2, 3] 





//Q9. Array Methods – splice() vs slice()
let arr = [10, 20, 30, 40, 50];
let sliced = arr.slice(1, 3);
let spliced = arr.splice(1, 3);
console.log(arr);                //[10, 50]
console.log(sliced);            //[20, 30]
console.log(spliced);           //[20, 30, 40]
/*
Explanation:
slice(start, end) does not change the original array. It returns a new array containing elements from the start index up to (but not including) the end index.
splice(start, count) changes the original array by removing the specified number of elements. It returns the removed elements as a new array.
 */





//Q10. Multi-dimensional Array Operations
function flattenAndSum(matrix) {
    let flatArray = [];
    let sum = 0;
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            flatArray.push(matrix[i][j]);
            sum += matrix[i][j];
        }
    }
    console.log(flatArray); // Flattened array
    return sum;
}
// Example
const matrix = [[1, 2], [3, 4], [5, 6]];      //[1, 2, 3, 4, 5, 6]
console.log(flattenAndSum(matrix));            //21




//Q11. String Array Conversion
function reverseWords(sentence) {
    sentence = sentence.trim();                   // Remove extra spaces
    let words = sentence.split(" ");              // Convert string to array
    words.reverse();                               // Reverse the array
    return words.join(" ");                        // Convert array back to string
}
// Example
console.log(reverseWords("The quick brown fox"));     // output is-->"fox brown quick The"
/* 
Explanation:
trim() removes extra spaces from the beginning and end.
split(" ") converts the sentence into an array of words.
reverse() reverses the order of the words.
join(" ") converts the array back into a sentence.
 */







//Q12. Interview Puzzle – Array-like Objects
function test() {
    console.log(Array.isArray(arguments));        //false
    console.log(arguments.length);                //3
    console.log(arguments[0]);                    //1
    const argsArray = Array.from(arguments);      // Convert arguments into an array
    console.log(Array.isArray(argsArray));
}
test(1, 2, 3);
/*
Explanation:
Array.isArray(arguments) → false because arguments is not an array.
arguments.length → 3 because three arguments are passed.
arguments[0] → 1 because it is the first argument.
Array.from(arguments) converts the arguments object into a real array.
Array.isArray(argsArray) → true because argsArray is now an actual array.
 */



