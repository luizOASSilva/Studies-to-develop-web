import { DeviceImplementation } from "../interfaces/Device-implementation";

export class Radio implements DeviceImplementation {
  private volume = 10;
  private power = false;
  private name = 'radio 2000s';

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
