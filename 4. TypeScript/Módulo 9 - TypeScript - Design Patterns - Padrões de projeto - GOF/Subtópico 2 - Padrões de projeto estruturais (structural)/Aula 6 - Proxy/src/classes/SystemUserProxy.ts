import { Address, IUser } from "../interfaces/IUser";
import { AdminUser } from "./AdminUser";

export class SystemUserProxy implements IUser {
  private realUser: IUser | null = null;
  private realUserAddresess: Address[] | null = null;

  constructor(public firstName: string, public userName: string) {}

  private createUser(): IUser {
    if(this.realUser == null) {
      this.realUser = new AdminUser(this.userName, this.firstName);
    }

    return this.realUser;
  }

  async getLazyLoadAddresses(): Promise<Address[]> {
    this.realUser = this.createUser();

    if(this.realUserAddresess === null) {
      this.realUserAddresess = await this.realUser.getLazyLoadAddresses();
    }

    return this.realUserAddresess;
  }

}
