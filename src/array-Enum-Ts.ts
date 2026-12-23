//Array

const chaiFlavours: string[] = ["ginder", "masal", "lemon"];

const chaiPrice: number[] = [20, 25, 30];

const rating: Array<number> = [4.5, 5.0, 3.5];

type chai = {
  name: string;
  price: number;
};

// array of object
const menu: chai[] = [
  { name: "masala", price: 4 },
  { name: "ginger", price: 5 },
];

const cites: readonly string[] = ["delhi", "Jaipur"];
// cites.push("pune")

// Multi-Dimensional Array

const Table: number[][] = [
  [1, 2, 3],
  [1, 22, 33],
];

// Tuples

let chaiTuple: [string, number];

chaiTuple = ["masala", 20]; // same formate allow only [20,"ginder"] not allow

let userInfo: [string, number, boolean?];
userInfo = ["himanshu", 100];
userInfo = ["shekhar", 200, true];

const location: readonly [number, number] = [28.66, 32.22];
const chaiIems: [name: string, price: number] = ["masal", 23];

//Enum
// enum is keyword use for restriction

enum chaiSize {
  small,
  medium,
  larger,
}

const size = chaiSize.larger;

enum Status {
  Pending = 100,
  severed, //101
  cancelled, // 102
}

enum ChaiTT {
  Masala = "masala",
  Ginger = "ginder",
  Leamon = "leamon",
}

function chaiBanaDe(order: string) {
  console.log("le beta chai", order);
}

chaiBanaDe(ChaiTT.Masala);

enum RandomEnum {
  id = 1,
  name = "chai",
}

const enum Sugar {
  low = 1,
  medium = 2,
  high = 3,
}

const s = Sugar.high;

const t: [string, number] = ["chai", 10];
t.push("extra");
