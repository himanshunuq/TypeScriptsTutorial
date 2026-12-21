const chai = {
  name: "masala chia",
  price: 20,
  isHot: true,
};

let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = {
  name: "Ginder Tea",
  price: 25,
  isHot: true,
};

// alis object

type TeaTime = {
  name: string;
  price: number;
  ingredients: string[];
};

const chaiBanawo: TeaTime = {
  name: "Adrak chai",
  price: 25,
  ingredients: ["lemon", "tea lover"],
};

type Cup = { size: string };

let smallCup: Cup = { size: "200ml" };

let bigCup = { size: "500ml", material: "steel" };

smallCup = bigCup;

type User = {
  userName: string;
  password: string;
};

const obj: User = {
  userName: "himanshu shekhar",
  password: "123fdsr",
};

// separation

type Item = {
  name: string;
  quantity: number;
};
type Address = {
  street: string;
  pincode: number;
};

type order = {
  id: string;
  item: Item[];
  address: Address[];
};

const obj2: order = {
  id: "A101",
  item: [{ name: "loosfit", quantity: 2 }],
  address: [{ street: "blr", pincode: 1234 }],
};

// partially

type cloths = {
  name: string;
  price: number;
  color: string;
  size: string;
};

const purchase = (ordering: Partial<cloths>) => {
  console.log(`checking the cloths by user ${ordering}`);
};

purchase({ size: "medium" });
purchase({ color: "Green" });
purchase({});

type cloths22 = {
  name?: string;
  price?: number;
  color: string;
  size: string;
};

const purchase22 = (ordering22: Required<cloths22>) => {
  console.log(`checking the cloths by user ${ordering22}`);
};

purchase22({ name: "cho", price: 200, color: "red", size: "L" });

type pickkking = {
  name: string;
  price: number;
  isHot: boolean;
};

type BasicChaiInfo = Pick<pickkking, "isHot" | "price">;

const chaiInfo: BasicChaiInfo = {
  isHot: true,
  price: 34,
};

type chaiNew = {
  name: string;
  price: number;
  isHot: boolean;
  secretIngredients: string;
};

type PublicChai = Omit<chaiNew, "secretIngredients">;

const printing = (u: PublicChai) => {
  console.log("checking printing", u); // yaha pe name, price, ishot hi aaye ga due to omit
};
