import { MyDatabaseClassic } from "./database/my-database-classic";
import './module_a'

const myDatabaseClassic = MyDatabaseClassic.getInstance();

myDatabaseClassic.add({ name: 'João', age: 21 });
myDatabaseClassic.add({ name: 'José', age: 18 });
myDatabaseClassic.add({ name: 'Michel', age: 60 });
