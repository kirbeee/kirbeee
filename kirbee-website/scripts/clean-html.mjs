// React 18 streaming SSR can insert NUL padding inside multibyte text.
// Remove only literal NUL bytes in generated HTML, never source files or assets.
import {readdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

async function clean(directory) {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await clean(path);
    } else if (entry.isFile() && path.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      if (html.includes('\0')) await writeFile(path, html.replaceAll('\0', ''));
    }
  }
}

await clean('build');
