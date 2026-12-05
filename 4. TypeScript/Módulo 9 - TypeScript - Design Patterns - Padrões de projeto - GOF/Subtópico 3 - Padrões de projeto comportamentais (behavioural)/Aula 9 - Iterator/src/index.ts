import { MyDataStructure } from "./classes/MyDataStructure";

const dataStructure = new MyDataStructure();
dataStructure.addItem('A', 'B', 'C', 'D', 'E', 'F');
console.log(dataStructure);

// Destructuring consome os dois primeiros valores ('A' e 'B')
const [a, b] = dataStructure;
console.log('ROUBADOS:', a, b);

// Como o iterador guarda o estado (index = 2), o for...of continua de onde parou ('C' até 'F')
for (const data of dataStructure) {
  console.log(data);
}
