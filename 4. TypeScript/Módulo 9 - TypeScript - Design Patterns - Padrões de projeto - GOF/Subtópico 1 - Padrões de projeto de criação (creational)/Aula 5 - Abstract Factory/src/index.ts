import { EnterpriseCustomerVehicleFactory } from "./abstract-factories/enterprise-customer-vehicle-factory";
import { IndividualCustomerVehicleFacotry } from "./abstract-factories/individual-customer-vehcile-factory.ts";

const enterpriseFactory = new EnterpriseCustomerVehicleFactory();
const individualFactory = new IndividualCustomerVehicleFacotry();

const enterpriseC3 = enterpriseFactory.createVehicle('C3(enterpriseFactory)', 'Márcio');
const individualNewFiesta = individualFactory.createVehicle('New Fiesta(individual)', 'José');

enterpriseC3.pickUp();
individualNewFiesta.pickUp();
