import { deliveryContext } from "./classes/Delivery-context";
import { DeliveryFactory } from "./classes/Delivery-factory";

const factory = new DeliveryFactory();
deliveryContext(factory, 'Luiz', '20A', 'Rua Padre Lincoln Leme', 'Bragança Paulista');
deliveryContext(factory, 'Júlia', '20A', 'Rua Padre Lincoln Leme', 'Bragança Paulista');

console.log()
console.log(factory.getLocations());
