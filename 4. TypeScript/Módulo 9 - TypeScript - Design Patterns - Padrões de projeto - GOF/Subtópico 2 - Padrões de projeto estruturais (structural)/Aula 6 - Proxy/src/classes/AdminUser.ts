import { Address, IUser } from "../interfaces/IUser";

export class AdminUser implements IUser {
  constructor(
    public firstName: string,
    public userName: string
  ) {}

  async getLazyLoadAddresses(): Promise<Address[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { street: 'Av. Brasil', number: 10 },
          { street: 'Rua Padre Lincoln Leme', number: 50 },
        ]);
      }, 2000);
    });
  }
}
