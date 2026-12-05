import { Bicycle } from "../classes/Bicycle";
import { Vehicle } from "../interfaces/Vehicle"
import { VehicleFactory } from "./Vehicle-factory"

export class bicycleFactory extends VehicleFactory {
  getVehicle(vehicleName: string): Vehicle {
    return new Bicycle(vehicleName);
  }
}
