"use strict";
// 1. मान लो API से यह data आ रहा है
Object.defineProperty(exports, "__esModule", { value: true });
const apiResponse = {
    type: "masala",
    name: "Special Masala Chai",
    price: 20,
    sugar: 2
};
// 3. Custom Type Guard बनाओ
function isChai(data) {
    if (typeof data !== "object" || data === null) {
        return false;
    }
    const chai = data;
    return (typeof chai.type === "string" &&
        typeof chai.name === "string" &&
        typeof chai.price === "number" &&
        typeof chai.sugar === "number");
}
/*
यहाँ ध्यान दो:

data is Chai का मतलब है कि अगर function true return करता है,
तो TypeScript इस data को Chai type मान सकता है।
*/
//4. API response को handle करो
function displayChai(response) {
    if (isChai(response)) {
        return `Name: ${response.name},
                Price: ₹${response.price},
                Sugar: ${response.sugar}`;
    }
    return "Invalid Chai Data";
}
console.log(displayChai(apiResponse));
//# sourceMappingURL=TypeNarrowAPIExample.js.map