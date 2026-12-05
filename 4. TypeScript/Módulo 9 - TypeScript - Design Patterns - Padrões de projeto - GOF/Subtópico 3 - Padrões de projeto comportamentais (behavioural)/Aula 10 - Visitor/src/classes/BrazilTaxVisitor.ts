import { taxVisitorProtocol } from "../interfaces/TaxVisitorProtocol";
import { AlcoholicDrink } from "./AlcoholicDrink";
import { Cigarette } from "./Cigarette";
import { Food } from "./Food";

export class BrazilTaxVisitor implements taxVisitorProtocol {
  calculateTaxesForFood(food: Food): number {
    return food.getPrice() + food.getPrice() * 0.05;
  }

  calculateTaxesForCigarette(cigarette: Cigarette): number {
    return cigarette.getPrice() + cigarette.getPrice() * 1.5;
  }

  calculateTaxesForAlcoholicDrink(alcoholicDrink: AlcoholicDrink): number {
    return alcoholicDrink.getPrice() + alcoholicDrink.getPrice() * 0.5;
  }
}
