import { ImageEditor } from "./classes/imageEditor";
import { ImageEditorBackupManager } from "./classes/ImageEditorBackupManager";

const imageEditor = new ImageEditor('/media/image.png', 'png');
const backupManager = new ImageEditorBackupManager(imageEditor);

backupManager.backup();
imageEditor.convertFormatTo('GIF');
console.log(imageEditor)

backupManager.undo();
console.log(`BACKUP RESTAURADO:`, imageEditor);

backupManager.backup();
imageEditor.convertFormatTo('JPG');
console.log(imageEditor)

backupManager.undo();
console.log(`BACKUP RESTAURADO:`, imageEditor);

backupManager.backup();
imageEditor.convertFormatTo('PNG');
console.log(imageEditor)

backupManager.undo();
console.log(`BACKUP RESTAURADO:`, imageEditor);
