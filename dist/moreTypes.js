"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
// force full type assertion
let numericLength = response.length;
let BookString = `{"BookName":"Guliver Travel","BookPrice": 550}`;
// { BookName: "Gulliver's Travels", BookPrice: 550 }
// यहाँ as Book को Type Assertion कहते हैं।
// "TypeScript, मैं तुम्हें बता रहा हूँ कि इस data को Book type का मानकर चलो।"
let bookObject = JSON.parse(BookString); // yaha par ham ne force kar diye hai book type ke data type ho ge yaha pe right
console.log(bookObject);
/*
Interview में यह सवाल आ सकता है
Q. What is the difference between Type Assertion and Type Guard?

Type Assertion	      vs      Type Guard

TypeScript को type बताते हैं।	  Runtime पर type check करते हैं।
as Book	                     typeof, instanceof, custom guard
Data validate नहीं करता।	    Data validate कर सकता है।
*/
// Let see the example of userInputElement
let userInputElement = document.getElementById("username");
// Let see one example of any unknow
let value;
value = "chai";
value = 123.5;
value = [1, 2, 3];
value.toUpperCase();
// Now
let Newvalue;
Newvalue = "chai";
Newvalue = 123.5;
Newvalue = [11, 22, 33];
// Newvalue.toUpperCase();   <--- not allowed
if (typeof Newvalue === "string") {
    Newvalue.toUpperCase();
}
// Now let see try-catch in prodution level
try {
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
    console.log("Error", error);
}
function LoginAs(roleCheck) {
    if (roleCheck === "admin") {
        return console.log("Redirected to admin Dashboard");
    }
    if (roleCheck === "user") {
        return console.log("Welcome to Public Dashboard");
    }
    roleCheck;
}
// example
function neverReturn() {
    while (true) { }
}
//# sourceMappingURL=moreTypes.js.map