import { AlcoholicDrink } from "../classes/AlcoholicDrink";
import { Cigarette } from "../classes/Cigarette";
import { Food } from "../classes/Food";

export interface taxVisitorProtocol {
  calculateTaxesForFood(food: Food): number;
  calculateTaxesForCigarette(cigarette: Cigarette): number;
  calculateTaxesForAlcoholicDrink(alcoholicDrink: AlcoholicDrink): number;
}
