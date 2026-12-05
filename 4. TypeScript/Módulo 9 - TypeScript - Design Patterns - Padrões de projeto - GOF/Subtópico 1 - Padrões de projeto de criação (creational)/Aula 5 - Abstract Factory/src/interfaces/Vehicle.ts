import { Customer } from "./Customer";

export interface Vehicle {
  pickUp(): void;
}

export interface CreateVehicleCustomer {
  customer(customerName: string): Customer;
  createVehicle(vehicleName : string, customerName: string): Vehicle;
}


