import { MyDatabaseClassic } from "./database/my-database-classic";

const myDatabaseClassic = MyDatabaseClassic.getInstance();

myDatabaseClassic.add({ name: 'Luiz', age: 21 });
myDatabaseClassic.add({ name: 'Júlia', age: 18 });
myDatabaseClassic.add({ name: 'Márcio', age: 60 });
