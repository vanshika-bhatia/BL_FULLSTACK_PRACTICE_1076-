/*Q7->String Primitive Methods 
function slugify(sentence) that converts a sentence into a URL-friendly slug:*/
function slugify(sentence) {
    sentence = sentence.trim();    // Remove extra spaces
    sentence = sentence.toLowerCase();       // Convert to lowercase
    let result = "";
    let prevHyphen = false;
    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];

        // Keep letters and numbers
        if (
            (ch >= "a" && ch <= "z") ||
            (ch >= "0" && ch <= "9")
        ) {
            result += ch;
            prevHyphen = false;
        }
        // Replace spaces with a single hyphen
        else if (ch === " ") {
            if (!prevHyphen) {
                result += "-";
                prevHyphen = true;
            }
        }
        // Keep existing hyphens
        else if (ch === "-") {
            result += "-";
            prevHyphen = true;
        }
        // Ignore special characters
    }

    // Remove trailing hyphen if present
    if (result.endsWith("-")) {
        result = result.slice(0, -1);
    }

    return result;
}

// Test Cases
console.log(slugify(" Hello World!! "));
console.log(slugify("JavaScript is Awesome!"));
console.log(slugify(" Front-End Development "));

