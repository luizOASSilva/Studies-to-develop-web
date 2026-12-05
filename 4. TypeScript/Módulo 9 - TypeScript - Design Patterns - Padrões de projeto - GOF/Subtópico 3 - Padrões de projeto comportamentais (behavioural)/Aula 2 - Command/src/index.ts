import { LightIntensityCommand } from "./classes/lightIntensityCommand";
import { LightPowerCommand } from "./classes/LightPowerCommand";
import { SmartHouseApp } from "./classes/SmartHouseApp";
import { SmartHouseLight } from "./classes/SmartHouseLight";

// receiver
const bedroomLght = new SmartHouseLight('Luz Quarto')
const bathroomLight = new SmartHouseLight('Luz do banheiro')

// command
const bedroomLightPowerCommand = new LightPowerCommand(bedroomLght);
const bathroomLightPowerCommand = new LightPowerCommand(bathroomLight);
const bedroomIntensityCommand = new LightIntensityCommand(bedroomLght);

// controle - invoker
const smartHouseApp = new SmartHouseApp();

smartHouseApp.addCommand('btn-1', bedroomLightPowerCommand);
smartHouseApp.addCommand('btn-2', bathroomLightPowerCommand);
smartHouseApp.addCommand('btn-3', bedroomIntensityCommand);

smartHouseApp.executeCommand('btn-1');
smartHouseApp.undoCommand('btn-1');

smartHouseApp.executeCommand('btn-2');
smartHouseApp.undoCommand('btn-2');

smartHouseApp.executeCommand('btn-3');
smartHouseApp.undoCommand('btn-3');

for (let i = 0; i < 200; i++) {
  smartHouseApp.executeCommand('btn-3');
}

for (let i = 0; i < 200; i++) {
  smartHouseApp.undoCommand('btn-3');
}
