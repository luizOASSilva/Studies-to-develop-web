export interface DeviceImplementation {
  getName(): string;
  setPower(powerSatus: boolean): void;
  getPower(): boolean;
  setVolume(volumeStatus: number): void;
  getVolume(): number;
}
