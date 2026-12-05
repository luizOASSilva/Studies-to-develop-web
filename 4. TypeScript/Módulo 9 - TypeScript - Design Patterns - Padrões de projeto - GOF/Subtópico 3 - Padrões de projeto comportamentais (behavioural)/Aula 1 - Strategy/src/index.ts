import { DefaultDiscount, NewDiscount } from "./classes/DiscountStategy";
import { EcommerceShoppingCart } from "./classes/ShoppingCart";

const shoppingCart = new EcommerceShoppingCart();
// shoppingCart.discount = new DefaultDiscount();
shoppingCart.discount = new NewDiscount();
shoppingCart.addProduct({ name: 'Produto 1', price: 50 });
shoppingCart.addProduct({ name: 'Produto 1', price: 50 });
shoppingCart.addProduct({ name: 'Produto 1', price: 100 });
console.log(shoppingCart.getTotal());
console.log(shoppingCart.getTotalWithDiscount());
