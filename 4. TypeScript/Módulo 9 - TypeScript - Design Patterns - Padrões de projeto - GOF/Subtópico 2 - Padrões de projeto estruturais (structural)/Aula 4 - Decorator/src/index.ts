import { ProductDecorator } from "./classes/ProductDecorator";
import { ProductStampDecorator } from "./classes/ProductStampDecorator";
import { Tshirt } from "./classes/Tshirt";

const tShirt = new Tshirt('Black tshirt', 75);
const decoratedTshirt = new ProductDecorator(tShirt);
const stampedTshirt = new ProductStampDecorator(tShirt);
console.log(decoratedTshirt.getPrice());
console.log(tShirt.getPrice());
console.log(stampedTshirt.getPrice())
