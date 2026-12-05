import { SellerProduct } from "../interfaces/SellerProduct";

export class Seller {
  private products: SellerProduct[] = [];

  showProducts(): void {
    this.products.forEach((product) => console.log(`ID: ${product.id}, NOME: ${product.name}, ${product.price}`))
  }

  addProduct(...products: SellerProduct[]): void {
    products.map((product) => this.products.push(product));
  }

  sell(id: string): SellerProduct | void {
    const productIndex = this.products.findIndex((product) => product.id === id);

    if(productIndex === -1) return;

    const product = this.products.splice(productIndex, 1);
    return product[0];
  }
}
