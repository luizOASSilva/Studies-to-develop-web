import { resolve } from "path";
import { CustomerDataParserTxt } from "./classes/CustomerDataParserTxt";
import { CustomerDataParserJson } from "./classes/CustomerDataParserJson";

async function run() {
  // TXT
  const txtFilePath = resolve(__dirname, 'customers.txt');
  const customerDataParserTxt = new CustomerDataParserTxt(txtFilePath);

  await customerDataParserTxt.fixCustomerData();

  console.log('Customers TXT:');
  console.log(customerDataParserTxt.getCustomerData());

  // JSON
  const jsonFilePath = resolve(__dirname, 'customers.json');
  const customerDataParserJson = new CustomerDataParserJson(jsonFilePath);

  await customerDataParserJson.fixCustomerData();

  console.log('Customers JSON:');
  console.log(customerDataParserJson.getCustomerData());
}

run();
