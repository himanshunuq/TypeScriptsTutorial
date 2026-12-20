// here same signature below that is not good way

/* 
function makeChai(order: {
  typeChai: string;
  sugarSpoon: number;
  strong: boolean;
}) {
  console.log(order);
}

function serveChai(order: {
  typeChai: string;
  sugarSpoon: number;
  strong: boolean;
}) {
  console.log(order);
}

*/

// we use correct the above one by this way

type chaiOder = {
  typeChai: string;
  sugarSpoon: number;
  strong: boolean;
};

function makeChai(order: chaiOder) {
  console.log(order);
}

function serveChai(order: chaiOder) {
  console.log(order);
}

// Now see InterFace

interface cupSize {
  size: "small" | "medium" | "large";
}

class chai implements cupSize {
  size: "small" | "medium" | "large" = "large";
}

// eg: literal type
type TeaType = "masala" | "Ginder" | "leamon";

function orderChai(t: TeaType) {
  console.log(t);
}

orderChai("Ginder"); // yaha par we not able to take coffee

// intersection

type BaseChai = {
  teaLeaves: number;
};
type Extra = {
  masalaSpoon: number;
};

type MasalaChaiCreate = BaseChai & Extra;

const cup: MasalaChaiCreate = {
  teaLeaves: 2,
  masalaSpoon: 1,
};

// eg:

type config = {
  readonly appName: string;
  version: number;
};

const cfg: config = {
  appName: "Data Dynamic",
  version: 11,
};

cfg.version = 12;
// cfg.appName="DD stage" .  <--- not allow due to readonly only one time assign
