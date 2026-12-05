import { Memento } from "../interfaces/Memento";
import { ImageEditor } from "./imageEditor";

export class ImageEditorBackupManager {
  private mementos: Memento[] = [];

  constructor(private readonly imageEditor: ImageEditor) {}

  backup(): void {
    console.log(`BACKUP: salvando o estado de ImageEditor`);
    this.mementos.push(this.imageEditor.save());
  }

  undo(): void {
    const memento = this.mementos.pop();

    if(!memento) {
      console.log('BACKUP: sem mementos');
      return;
    }

    this.imageEditor.restore(memento);
    console.log(`BACKUP: ${memento.getName()} foi restaurado com sucesso`);
  }

  showMementos(): void {
    for (const memento of this.mementos) {
      console.log(memento);
    }
  }
}
