import { MyIteratorProtocol } from "../interfaces/MyIteratorProtocol";
import { MyDataStructure } from "./MyDataStructure";

export class MyDefaultIterator implements MyIteratorProtocol<string> {
  private index = 0;

  constructor(private readonly dataStructure: MyDataStructure) {}

  reset(): void {
    this.index = 0;
  }

  next(): IteratorResult<string> {
    if (this.index >= this.dataStructure.size()) {
      return { value: undefined, done: true };
    }

    const returnValue = this.makeValue(this.dataStructure.Items[this.index]);
    this.index++;
    return returnValue;
  }

  private makeValue(value: string): IteratorResult<string> {
    return { value, done: false };
  }
}
