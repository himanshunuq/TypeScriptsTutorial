let response : any = "42";

// force full type assertion 
let numericLength: number = (response as string).length

type Book={
   BookName:string;
   BookPrice:number;
}

let BookString = `{"BookName":"Guliver Travel","BookPrice": 550}`;

// { BookName: "Gulliver's Travels", BookPrice: 550 }
// यहाँ as Book को Type Assertion कहते हैं।
// "TypeScript, मैं तुम्हें बता रहा हूँ कि इस data को Book type का मानकर चलो।"
let bookObject = JSON.parse(BookString) as Book // yaha par ham ne force kar diye hai book type ke data type ho ge yaha pe right 

console.log(bookObject)

/*
Interview में यह सवाल आ सकता है
Q. What is the difference between Type Assertion and Type Guard?

Type Assertion	      vs      Type Guard

TypeScript को type बताते हैं।	  Runtime पर type check करते हैं।
as Book	                     typeof, instanceof, custom guard
Data validate नहीं करता।	    Data validate कर सकता है।
*/