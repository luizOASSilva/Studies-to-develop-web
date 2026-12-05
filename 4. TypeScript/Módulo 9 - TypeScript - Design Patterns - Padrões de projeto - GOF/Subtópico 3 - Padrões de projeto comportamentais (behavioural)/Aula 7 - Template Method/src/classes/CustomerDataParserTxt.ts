import { promises } from 'fs';
import { CustomerData } from "../interfaces/Customer";
import { CustomerDataParser } from "./CustomerDataParser";

export class CustomerDataParserTxt extends CustomerDataParser {
  protected async parseDate(): Promise<CustomerData[]> {
    const rawData = await promises.readFile(this.filePath, 'utf-8');

    const lines = rawData.split(/\r?\n/);

    const customerData: CustomerData[] = [];

    for (const line of lines) {
      if (!line.trim()) continue;

      const [name, age, cpf] = line.split('\t');

      if (!name || !age || !cpf) continue;

      customerData.push({
        name: name.trim(),
        age: age.trim(),
        cpf: cpf.trim()
      });
    }

    return customerData;
  }
}
