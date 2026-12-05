import { EnterpriseVehicle } from "../classes/Enterprise-vehicle";
import { IndividualCustomer } from "../classes/Individual-customer";
import { IndividualVehicle } from "../classes/Individual-vehicle";
import { Customer } from "../interfaces/Customer";
import { Vehicle } from "../interfaces/Vehicle";

export class IndividualCustomerVehicleFacotry {
  createCustomer(customerName: string): Customer {
    return new IndividualCustomer(customerName);
  }

  createVehicle(vehicleName: string, customerName: string): Vehicle {
    const customer = this.createCustomer(customerName);
    return new IndividualVehicle(vehicleName, customer);
  }
}
