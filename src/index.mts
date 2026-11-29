import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { Workbook } from 'exceljs';

const IMG_ROOT = './images';
const IMG_EXT = 'png';

const dirs = (await readdir(IMG_ROOT, { withFileTypes: true }))
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => dirent.name);
for (const dir of dirs) {
  const book = new Workbook();
  const sheet = book.addWorksheet(dir);

  const path = join(IMG_ROOT, dir);
  const files = (await readdir(path, { withFileTypes: true }))
    .filter((ent) => ent.isFile() && ent.name.endsWith(`.${IMG_EXT}`))
    .map((ent) => ent.name);
  console.log(dir, files);

  for (const file of files) {
    const imageId = book.addImage({
      extension: IMG_EXT,
      filename: join(path, file),
    });

    sheet.addImage(imageId, {
      tl: { col: 1, row: sheet.lastRow?.number - 1 },
      ext: { width: 100, height: 100 },
    });
  }

  await book.xlsx.writeFile(join(IMG_ROOT, dir, `${dir}.xlsx`));
}
