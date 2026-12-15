import { cp, mkdir, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const pages = (await readdir(root)).filter((file) => file.endsWith('.html'));

await mkdir(output, { recursive: true });
for (const item of [...pages, 'styles.css', 'editorial.css', 'cinematic.css', 'site.js', 'assets', 'programmes']) {
  await cp(new URL(item, root), new URL(item, output), { recursive: true });
}
