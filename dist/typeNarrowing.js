"use strict";
// Type Narrowing meand intially we never know which of data is coming but base of data coming we return the response okay with some restriction 
Object.defineProperty(exports, "__esModule", { value: true });
function getChai(kind) {
    if (typeof kind === "string") {
        return `Making ${kind} Chai...`;
    }
    return `Chai order: ${kind} `;
}
function serverChai(msg) {
    if (msg) {
        return `Serving ${msg}`;
    }
    return `Serving default Ginger Tea default`;
}
function orderChai(size) {
    if (size === "small") {
        "small size hai ginger";
    }
    if (size === 'medium' || size === "large") {
        `your chai is ${size}`;
    }
    return `chai order is ${size}`;
}
// Now see below we have same method in two class
class kulhadChai {
    serve() {
        return `severving Kulhad chai`;
    }
}
class cuttingChai {
    serve() {
        return `severving cutting  chai`;
    }
}
function serve(chai) {
    if (chai instanceof kulhadChai) {
        return chai.serve();
    }
}
function isChaiOder(obj) {
    return (typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string"
        && typeof obj.type === "number");
}
function serveOrder(item) {
    if (isChaiOder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} sugar`;
    }
    return `Serving custom chai: ${item}`;
}
function CustomerOderChai(imVariable) {
    switch (imVariable.type) {
        case "masala":
            return 'I am masla bhai';
            break;
        case "elachi":
            return "I am elachi Tea";
            break;
        case "ginder":
            return "I am ginder Tea";
            break;
        default:
            return "out of stock due wrong order";
    }
}
// eg of array let intially we dont knwo why dataype is coming on array 
function arrayCheck(arr) {
    return (false);
}
//# sourceMappingURL=typeNarrowing.js.map