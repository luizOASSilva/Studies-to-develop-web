import { EnterpriseCustomer } from "../classes/Enterprise-customer";
import { EnterpriseVehicle } from "../classes/Enterprise-vehicle";
import { Customer } from "../interfaces/Customer";
import { Vehicle } from "../interfaces/Vehicle";

export class EnterpriseCustomerVehicleFactory {
  createCostumer(customerName: string): Customer {
    return new EnterpriseCustomer(customerName);
  }

  createVehicle(vehicleName: string,  customerName: string): Vehicle {
    const customer = this.createCostumer(customerName);
    return new EnterpriseVehicle(vehicleName, customer);
  }
}
