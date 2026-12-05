import { CustomerData } from "../interfaces/Customer";

export abstract class CustomerDataParser {
  protected customerData: CustomerData[] = [];

  constructor(protected filePath: string) {}

  getCustomerData(): CustomerData[] {
    return this.customerData;
  }

  readonly fixCustomerData = async (): Promise<void> => {
    this.customerData = await this.parseDate();
    this.customerData = this.fixCpf();
  };

  private fixCpf(): CustomerData[] {
    return this.customerData.map(customer => ({
      ...customer,
      cpf: customer.cpf.replace(/\D/g, '')
    }));
  }

  protected abstract parseDate(): Promise<CustomerData[]>;
}
