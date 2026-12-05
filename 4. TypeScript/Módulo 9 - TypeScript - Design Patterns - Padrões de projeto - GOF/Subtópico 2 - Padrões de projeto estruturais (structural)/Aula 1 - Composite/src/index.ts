import { ProductComposite, ProductLeaf } from "./composite/product-composite";
import { ValidateEmailLeaf, ValidateStringLeaf, ValidationComponent, ValidationCompositeLeaf } from "./composite/validation-composite";

const pen = new ProductLeaf('Camiseta', 1);
const smartphone = new ProductLeaf('Bicicleta', 1_000);
const tShirt = new ProductLeaf('Camiseta', 40);

const productBox = new ProductComposite();
productBox.add(pen, smartphone, tShirt);

console.log(productBox);
console.log(productBox.getPrice());

const tablet = new ProductLeaf('Tablet', 1_000);
const kindle = new ProductLeaf('Kindle', 300);

const anotherProductBox = new ProductComposite();

anotherProductBox.add(tablet, kindle);

productBox.add(anotherProductBox);

console.log(productBox);
console.log(productBox.getPrice);

const validateEmail = new ValidateEmailLeaf();
const validateString = new ValidateStringLeaf();

const validationCompositeLeaf = new ValidationCompositeLeaf();

validationCompositeLeaf.add(validateEmail, validateString);

console.log(validationCompositeLeaf.validate(1));
