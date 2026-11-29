import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

const IMG_ROOT = './images';
const IMG_EXT = 'png';

const dirs = (await readdir(IMG_ROOT, { withFileTypes: true }))
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => dirent.name);
for (const dir of dirs) {
  const path = join(IMG_ROOT, dir);
  const files = (await readdir(path, { withFileTypes: true }))
    .filter((ent) => ent.isFile() && ent.name.endsWith(`.${IMG_EXT}`))
    .map((ent) => ent.name);
  console.log(dir, files);
}
