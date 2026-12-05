import { SellerProduct } from "../interfaces/SellerProduct";
import { Seller } from "./Seller";

export class Mediator {
  private sellers: Seller[] = [];

  addSeller(...sellers: Seller[]): void {
    sellers.forEach((seller) => this.sellers.push(seller));
  }

  buy(id: string): SellerProduct | undefined {
    for (const seller of this.sellers) {
      const product = seller.sell(id);

      if (product) {
        console.log('Aqui está o produto', product.id, product.name, product.price);
        return product;
      }
    }

    console.log('Não encontrei nenhum produto com id', id);
    return undefined;
  }

  showProducts(): void {
    this.sellers.forEach((seller) => seller.showProducts());
  }
}
