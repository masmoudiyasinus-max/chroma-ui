import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, '../src/styles/styles.css');
const dest = resolve(__dirname, '../dist/styles.css');

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log('Copied styles.css to dist/styles.css');
