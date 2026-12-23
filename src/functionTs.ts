function makeChai(type: string, cups: number) {
  console.log(`Making ${cups} of ${type}`);
}

makeChai("Ginger Tea", 2);

function getChaiPrice(): number {
  return 25; // in return expected number not integer
}

function MakeOrder(order: string) {
  if (!order) return null;
  return order;
}

function logChai(): void {
  console.log("chai is ready");
}

//optional
function orderChai(type?: string) {}

// default
function orderChai1(type: string = "masala") {}

function createChai(order: {
  type: string;
  sugar: number;
  size: "small" | "larger";
}): number {
  return 4;
}
