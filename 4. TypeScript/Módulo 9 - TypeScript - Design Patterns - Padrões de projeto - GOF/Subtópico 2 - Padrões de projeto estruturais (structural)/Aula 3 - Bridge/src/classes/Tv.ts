import { DeviceImplementation } from "../interfaces/Device-implementation";

export class Tv implements DeviceImplementation {
  private volume = 10;
  private power = false;
  private name = 'TV';

  getName(): string {
    return this.name;
  }

  setPower(powerSatus: boolean): void {
    this.power = powerSatus;
  }

  getPower(): boolean {
    return this.power;
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(volumeStatus: number): void {
    if (volumeStatus < 0) return;
    if (volumeStatus > 100) return;
    this.volume = volumeStatus;
  }
}
