interface User {
  name: string;
  age: number;
}

export class MyDatabaseModern {
  private static _instance: MyDatabaseModern | null = null;
  private users: User[] = []

  private constructor() {}

  public static get instance(): MyDatabaseModern {
    if(this._instance === null) {
      this._instance = new MyDatabaseModern();
    }

    return this._instance;
  }

  add(user: User) : void {
    this.users.push(user);
  }

  remove(index: number): void {
    this.users.splice(index, 1);
  }

  show(): void {
    for (const user of this.users) {
      console.log(user);
    }
  }
}
