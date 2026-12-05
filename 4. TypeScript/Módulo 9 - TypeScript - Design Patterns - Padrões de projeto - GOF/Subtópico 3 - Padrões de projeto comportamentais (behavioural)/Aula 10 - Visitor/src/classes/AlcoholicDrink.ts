import { taxVisitorProtocol } from "../interfaces/TaxVisitorProtocol";
import { VisitableProduct } from "./VisitableProduct";

export class AlcoholicDrink extends VisitableProduct {
  constructor(protected price: number) {
    super("Alcoholic", price);
  }

  getPriceWithTaxes(visitor: taxVisitorProtocol): number {
    return visitor.calculateTaxesForAlcoholicDrink(this);
  }
}
