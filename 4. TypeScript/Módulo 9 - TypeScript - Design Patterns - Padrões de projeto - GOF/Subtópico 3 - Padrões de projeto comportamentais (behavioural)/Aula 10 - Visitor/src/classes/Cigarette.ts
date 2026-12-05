import { taxVisitorProtocol } from "../interfaces/TaxVisitorProtocol";
import { VisitableProduct } from "./VisitableProduct";

export class Cigarette extends VisitableProduct {
  constructor(protected price: number) {
    super("Cigarette", price);
  }

  getPriceWithTaxes(visitor: taxVisitorProtocol): number {
    return visitor.calculateTaxesForCigarette(this);
  }
}
