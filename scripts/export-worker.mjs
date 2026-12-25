import { readFile, writeFile } from 'node:fs/promises';

const [buildId, template] = await Promise.all([
  readFile(new URL('../.next/BUILD_ID', import.meta.url), 'utf8'),
  readFile(new URL('./offline-worker.js', import.meta.url), 'utf8'),
]);

await writeFile(
  new URL('../out/sw.js', import.meta.url),
  template.replace('__BUILD_ID__', buildId.trim()),
);
