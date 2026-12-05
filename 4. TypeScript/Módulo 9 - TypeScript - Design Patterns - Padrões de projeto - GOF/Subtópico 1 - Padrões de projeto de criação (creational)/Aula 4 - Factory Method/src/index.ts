import { Car } from "./classes/Car";
import { CarFactory } from "./factories/Car-factory";


const carFactory = new CarFactory();

const fusca = carFactory.getVehicle('Fusca');
fusca.pickUp('Luiz');
