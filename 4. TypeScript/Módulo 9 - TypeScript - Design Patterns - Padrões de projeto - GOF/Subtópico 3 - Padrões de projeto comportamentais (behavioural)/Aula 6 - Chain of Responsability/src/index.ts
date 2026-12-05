import { CEOBudgetHandler } from "./classes/CEOBudgetHandler";
import { CustomerBudget } from "./classes/CustomerBudget";
import { DirectorBudgetHandler } from "./classes/DirectorBudgetHandler";
import { ManagerBudgetHandler } from "./classes/ManagerBudgetHandler";
import { SellerBudgetHandler } from "./classes/SellerBudgetHandler";


const customerBudget = new CustomerBudget(50001);

const seller = new SellerBudgetHandler();
seller
  .setNextHandler(new ManagerBudgetHandler())
  .setNextHandler(new DirectorBudgetHandler())
  .setNextHandler(new CEOBudgetHandler());

seller.handle(customerBudget);
console.log(customerBudget);
