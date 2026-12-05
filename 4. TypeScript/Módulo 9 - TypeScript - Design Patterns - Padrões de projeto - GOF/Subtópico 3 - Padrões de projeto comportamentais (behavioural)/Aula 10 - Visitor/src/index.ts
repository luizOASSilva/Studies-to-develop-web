import { AlcoholicDrink } from "./classes/AlcoholicDrink";
import { BrazilTaxVisitor } from "./classes/BrazilTaxVisitor";
import { Cigarette } from "./classes/Cigarette";
import { Food } from "./classes/Food";

const food = new Food(10);
const cigarette = new Cigarette(5);
const alcoholicDrink = new AlcoholicDrink(5);

const brazilTaxVisitor = new BrazilTaxVisitor();

const cart = [food, cigarette, alcoholicDrink];

const total = cart.reduce((sum, item) => sum + item.getPrice(), 0);
console.log(total); // 20

const totalWithTaxes = cart.reduce(
  (sum, item) => sum + item.getPriceWithTaxes(brazilTaxVisitor),
  0
);
console.log(totalWithTaxes); // 30.5
