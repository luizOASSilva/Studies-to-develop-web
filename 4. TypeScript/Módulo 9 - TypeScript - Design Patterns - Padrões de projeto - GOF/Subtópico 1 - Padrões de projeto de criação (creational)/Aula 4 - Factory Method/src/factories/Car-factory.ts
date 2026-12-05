import { Car } from "../classes/Car"
import { Vehicle } from "../interfaces/Vehicle"
import { VehicleFactory } from "./Vehicle-factory"

export class CarFactory extends VehicleFactory {
  getVehicle(vehicleName: string): Vehicle {
    return new Car(vehicleName);
  }
}
