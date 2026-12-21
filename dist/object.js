"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai = {
    name: "masala chia",
    price: 20,
    isHot: true,
};
let tea;
tea = {
    name: "Ginder Tea",
    price: 25,
    isHot: true,
};
const chaiBanawo = {
    name: "Adrak chai",
    price: 25,
    ingredients: ["lemon", "tea lover"],
};
let smallCup = { size: "200ml" };
let bigCup = { size: "500ml", material: "steel" };
smallCup = bigCup;
const obj = {
    userName: "himanshu shekhar",
    password: "123fdsr",
};
const obj2 = {
    id: "A101",
    item: [{ name: "loosfit", quantity: 2 }],
    address: [{ street: "blr", pincode: 1234 }],
};
const purchase = (ordering) => {
    console.log(`checking the cloths by user ${ordering}`);
};
purchase({ size: "medium" });
purchase({ color: "Green" });
purchase({});
const purchase22 = (ordering22) => {
    console.log(`checking the cloths by user ${ordering22}`);
};
purchase22({ name: "cho", price: 200, color: "red", size: "L" });
const chaiInfo = {
    isHot: true,
    price: 34,
};
const printing = (u) => {
    console.log("checking printing", u); // yaha pe name, price, ishot hi aaye ga due to omit
};
//# sourceMappingURL=object.js.map