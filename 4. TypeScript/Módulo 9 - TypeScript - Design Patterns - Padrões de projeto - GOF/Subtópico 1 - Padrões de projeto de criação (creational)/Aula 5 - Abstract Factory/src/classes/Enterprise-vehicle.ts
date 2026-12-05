import { Customer } from "../interfaces/Customer";
import { Vehicle } from "../interfaces/Vehicle";

export class EnterpriseVehicle implements Vehicle {
  constructor (public name: string, public customer: Customer) {}

  pickUp(): void {
    console.log(`${this.name} está buscando ${this.customer.name}`)
  }
}
