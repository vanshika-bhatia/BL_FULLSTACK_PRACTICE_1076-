//Q2-->Strict Mode & Variable Declaration
"use strict";
x = 10;
console.log(x);   /*--> when I run this code in strict mode it will display ReferenceError: x is not defined
because JavaScript does not allow us to use a variable without declaring it first
In the above code, x is assigned a value without using let, const, or var.
 Because of this, JavaScript throws a ReferenceError saying that x is not defined.
 Strict mode helps us avoid accidental mistakes like creating global variables by mistake and makes our code more secure and easier to debug.
*/

//Fixed Code
"use strict";
let x = 10;
console.log(x);   // will give 10 as output