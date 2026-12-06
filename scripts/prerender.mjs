import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = process.cwd();
const outputPath = resolve(root, 'dist/index.html');
const rootPlaceholder = '<div id="root"></div>';
const vite = await createServer({
  root,
  mode: 'production',
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true }
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const appMarkup = renderToString(React.createElement(App));
  const html = await readFile(outputPath, 'utf8');

  if (!html.includes(rootPlaceholder)) {
    throw new Error('Could not find ' + rootPlaceholder + ' in ' + outputPath);
  }

  await writeFile(outputPath, html.replace(rootPlaceholder, '<div id="root">' + appMarkup + '</div>'));
  console.log('Prerendered Camera V2 documentation into dist/index.html');
} finally {
  await vite.close();
}
