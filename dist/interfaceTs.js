"use strict";
// here same signature below that is not good way
Object.defineProperty(exports, "__esModule", { value: true });
function makeChai(order) {
    console.log(order);
}
function serveChai(order) {
    console.log(order);
}
class chai {
    size = "large";
}
function orderChai(t) {
    console.log(t);
}
orderChai("Ginder"); // yaha par we not able to take coffee
const cup = {
    teaLeaves: 2,
    masalaSpoon: 1,
};
const cfg = {
    appName: "Data Dynamic",
    version: 11,
};
cfg.version = 12;
// cfg.appName="DD stage" .  <--- not allow due to readonly only one time assign
//# sourceMappingURL=interfaceTs.js.map