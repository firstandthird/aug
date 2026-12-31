import { Buffer } from 'node:buffer';
import { URL } from 'node:url';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { expect, test } from 'vitest';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

function verify(aug) {
  expect(typeof aug).toBe('function');
  expect(aug({ nested: { a: 1 } }, { nested: { b: 2 } })).toEqual({ nested: { a: 1, b: 2 } });
  expect(aug.defaults({ a: 1 }, { a: 2, b: 3 })).toEqual({ a: 2 });
}

test('CommonJS package entry exports the function directly', () => {
  verify(require('../'));
});

test('ES module artifact has a default export', async () => {
  const source = readFileSync(new URL(`../${pkg.module}`, import.meta.url), 'utf8');
  const module = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
  verify(module.default);
});

test('UMD artifact exposes the browser global', () => {
  const context = {};
  runInNewContext(readFileSync(new URL(`../${pkg.unpkg}`, import.meta.url), 'utf8'), context);
  verify(context.aug);
});
