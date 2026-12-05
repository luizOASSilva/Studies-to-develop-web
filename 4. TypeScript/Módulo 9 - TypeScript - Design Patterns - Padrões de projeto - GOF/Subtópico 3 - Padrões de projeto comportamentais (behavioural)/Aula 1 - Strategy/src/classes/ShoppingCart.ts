import { ECommerceProductProtocol } from "../interfaces/Product";
import { DiscountStrategy } from "./DiscountStategy";

export class EcommerceShoppingCart {
  private products: ECommerceProductProtocol[] = [];
  private discountStrategy: DiscountStrategy = new DiscountStrategy();

  addProduct(...products: ECommerceProductProtocol[]): void {
    products.map(product => this.products.push(product));
  }

  getProducts(): ECommerceProductProtocol[] {
    return this.products;
  }

  getTotal(): number {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }

  getTotalWithDiscount(): number {
    return this.discountStrategy.getDiscount(this);
  }

  set discount(discount: DiscountStrategy) {
    this.discountStrategy = discount;
  }
}
