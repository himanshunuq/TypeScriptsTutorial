// 1. मान लो API से यह data आ रहा है

const apiResponse: unknown = {
    type: "masala",
    name: "Special Masala Chai",
    price: 20,
    sugar: 2
};

/*
यहाँ unknown क्यों रखा?

क्योंकि API से आने वाले data पर हम पहले से भरोसा नहीं कर सकते।
2. अपना Type define करो

*/

type Chai = {
    type: string;
    name: string;
    price: number;
    sugar: number;
};

// 3. Custom Type Guard बनाओ

function isChai(data: unknown): data is Chai {

    if (typeof data !== "object" || data === null) {
        return false;
    }

    const chai = data as Record<string, unknown>;

    return (
        typeof chai.type === "string" &&
        typeof chai.name === "string" &&
        typeof chai.price === "number" &&
        typeof chai.sugar === "number"
    );
}

/*
यहाँ ध्यान दो:

data is Chai का मतलब है कि अगर function true return करता है, 
तो TypeScript इस data को Chai type मान सकता है।
*/

//4. API response को handle करो

function displayChai(response: unknown) {

    if (isChai(response)) {

        return `Name: ${response.name},
                Price: ₹${response.price},
                Sugar: ${response.sugar}`;

    }

    return "Invalid Chai Data";
}

console.log(displayChai(apiResponse));