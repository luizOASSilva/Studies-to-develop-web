import { promises } from 'fs';
import { CustomerData } from "../interfaces/Customer";
import { CustomerDataParser } from "./CustomerDataParser";

export class CustomerDataParserJson extends CustomerDataParser {
  protected async parseDate(): Promise<CustomerData[]> {
    const rawData = await promises.readFile(this.filePath, 'utf-8');

    const customerData: CustomerData[] = JSON.parse(rawData);

    return customerData;
  }
}
