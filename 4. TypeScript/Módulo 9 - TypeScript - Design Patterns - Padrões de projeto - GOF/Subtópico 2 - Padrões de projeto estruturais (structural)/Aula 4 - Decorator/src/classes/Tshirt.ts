import { ProductProtocol } from "../interfaces/product-protocol";

export class Tshirt implements ProductProtocol {
  constructor(private name: string, private price: number) {}

  getName(): string {
    return this.name;
  }

  getPrice(): number {
    return this.price;
  }
}
