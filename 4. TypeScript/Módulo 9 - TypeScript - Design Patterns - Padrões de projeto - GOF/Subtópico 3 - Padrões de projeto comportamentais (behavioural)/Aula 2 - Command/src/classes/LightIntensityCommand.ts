import { SmartHouseCommand } from "../interfaces/Command";
import { SmartHouseLight } from "./SmartHouseLight";

export class LightIntensityCommand implements SmartHouseCommand {

  constructor(private readonly light: SmartHouseLight) {}

  execute(): void {
    const intensity = this.light.increaseIntesity();
    console.log(`Intensidade de ${this.light.name} é ${intensity}`);
  }

  undo(): void {
    const intensity = this.light.decreaseIntensity();
    console.log(`Intensidade de ${this.light.name} é ${intensity}`);
  }
}
