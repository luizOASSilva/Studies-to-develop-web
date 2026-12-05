import { Vehicle } from "../interfaces/Vehicle";

export class Bicycle implements Vehicle {
  constructor(private _name: string) {}

  get name(): string {
    return this._name;
  }

  set name(name: string) {
    this._name = name;
  }

  pickUp(customerName: string): void {
    console.log(`${this._name} está buscando ${customerName}`);
  }

  stop(): void {
    console.log(`${this._name} parou`);
  }

}
