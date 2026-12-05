import { taxVisitorProtocol } from "../interfaces/TaxVisitorProtocol";
import { VisitableProduct } from "./VisitableProduct";

export class Food extends VisitableProduct {
  constructor(protected price: number) {
    super("Food", price);
  }

  getPriceWithTaxes(visitor: taxVisitorProtocol): number {
    return visitor.calculateTaxesForFood(this);
  }
}
