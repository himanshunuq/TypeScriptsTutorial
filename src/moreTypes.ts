let response: any = "42";

// force full type assertion
let numericLength: number = (response as string).length;

type Book = {
  BookName: string;
  BookPrice: number;
};

let BookString = `{"BookName":"Guliver Travel","BookPrice": 550}`;

// { BookName: "Gulliver's Travels", BookPrice: 550 }
// यहाँ as Book को Type Assertion कहते हैं।
// "TypeScript, मैं तुम्हें बता रहा हूँ कि इस data को Book type का मानकर चलो।"
let bookObject = JSON.parse(BookString) as Book; // yaha par ham ne force kar diye hai book type ke data type ho ge yaha pe right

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
let userInputElement = document.getElementById("username") as HTMLInputElement;

// Let see one example of any unknow
let value: any;
value = "chai";
value = 123.5;
value = [1, 2, 3];

value.toUpperCase();

// Now
let Newvalue: unknown;

Newvalue = "chai";
Newvalue = 123.5;
Newvalue = [11, 22, 33];

// Newvalue.toUpperCase();   <--- not allowed

if (typeof Newvalue === "string") {
  Newvalue.toUpperCase();
}

// Now let see try-catch in prodution level

try {
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
  console.log("Error", error);
}

// Now let check role based example

type Role = "admin" | "user" | "superadmin";

function LoginAs(roleCheck: Role): void {
  if (roleCheck === "admin") {
    return console.log("Redirected to admin Dashboard");
  }
  if (roleCheck === "user") {
    return console.log("Welcome to Public Dashboard");
  }
  roleCheck;
}

// example
function neverReturn(): never {
  while (true) {}
}
