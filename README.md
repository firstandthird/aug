<h1 align="center">aug</h1>

<p align="center">
  <a href="https://github.com/firstandthird/aug/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/firstandthird/aug/test.yaml?branch=main&label=Tests&style=for-the-badge" alt="Test Status"/>
  </a>
  <a href="https://github.com/firstandthird/aug/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/firstandthird/aug/lint.yaml?branch=main&label=Lint&style=for-the-badge" alt="Lint Status"/>
  </a>
  <img src="https://img.shields.io/npm/v/aug.svg?label=NPM&style=for-the-badge" alt="NPM Version"/>
</p>

aug is simple augment/extend library. If you've used jQuery's `$.extend`, then you will be familiar with it.

## Installation

```sh
npm install aug
```

or

```sh
yarn add aug
```


## Usage

__Deep Merge__

```javascript
import aug from 'aug';

const person = { info: { first: 'bob', last: 'smith' } };
const address = { info: { last: 'jones', age: 5 }, address: '123 main st' };
const pet = { pet: { name: 'sparky' } };

const merged = aug(person, address, pet);

//merged == { info: { first: 'bob', last: 'jones', age: 5 }, address: '123 main st ', pet: { name: 'sparky } };
//person, address, pet objects stay the same
```

__Defaults__

Only merge if it exists in the first argument

```javascript
import aug from 'aug';

const person = { info: { first: 'bob', last: 'smith' } , pet: { name: '' } };
const address = { info: { last: 'jones', age: 5 }, address: '123 main st' };
const pet = { pet: { name: 'sparky' } };

const merged = aug.defaults(person, address, pet);

//merged == { info: { first: 'bob', last: 'jones' }, pet: { name: 'sparky' }}
//person, address, pet objects stay the same
```

## Development

Use Node.js 24 (`nvm use`) and npm. The development tools require Node.js
22.13+ on the 22.x line, 24.x, or 26+; this does not change the runtime
requirements of the built library.

```sh
npm ci --include=dev
npm run lint
npm test
npm run test:coverage
npm run test:watch
npm run dev
```

Vite builds CommonJS (`dist/aug.js`), ESM (`dist/aug.module.js`), and UMD
(`dist/aug.umd.js`, browser global `aug`). `npm test` rebuilds these artifacts
and checks their exports as well as the source behavior. `npm run test:watch`
focuses on source edits; run `npm run build` to refresh artifact tests.
Coverage is enforced at 100% for the source. Tagged releases run lint and tests
before publishing; `npm publish` also runs the verification via `prepublishOnly`.

Arrays are replaced, not merged. Unmerged nested objects and arrays retain their
input references; the result is not a deep clone. Defaults mode accepts only own,
defined keys from the first argument. Null property values are replaced rather
than recursively merged. An own `__proto__` key is copied as data without changing
the result's prototype. Inputs should be acyclic objects.

See [the modernization audit](MODERNIZATION.md) for compatibility notes and
future improvements.

---

<a href="https://firstandthird.com"><img src="https://firstandthird.com/_static/ui/images/safari-pinned-tab-62813db097.svg" height="32" width="32" align="right"></a>

_A [First + Third](https://firstandthird.com) Project_
