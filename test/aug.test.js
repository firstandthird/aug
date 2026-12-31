import { expect, test } from 'vitest';
import aug from '../index.js';


test('should override', () => {
  const o1 = { a: 1 };
  const o2 = { a: 2 };
  const o = aug(o1, o2);
  expect(o.a).toBe(2);
  expect(o1).toEqual({ a: 1 });
});

test('should extend', () => {
  const o1 = { a: 1 };
  const o2 = { b: 2 };
  const o = aug(o1, o2);
  expect(o.a).toBe(1);
  expect(o.b).toBe(2);
  expect(o1).toEqual({ a: 1 });
});

test('should take N number of objects', () => {
  const o1 = { a: 1, d: 7 };
  const o2 = { a: 2, b: 4 };
  const o3 = { a: 3, b: 5, c: 1 };
  const merge = aug(o1, o2, o3);
  expect(merge.a).toBe(3);
  expect(merge.b).toBe(5);
  expect(merge.c).toBe(1);
  expect(merge.d).toBe(7);
});

test('supports deep extend', () => {
  const o1 = { a: { b: 1, c: 3 }, d: 1 };
  const o2 = { a: { b: 2 } };
  const merged = aug(o1, o2);
  expect(merged.a.b).toBe(2);
  expect(merged.a.c).toBe(3);
  expect(merged.d).toBe(1);
});

test('objects should override basic values', () => {
  const o1 = { a: { b: 1, c: 3 }, d: 1 };
  const o2 = { a: { b: { x: 1 } } };
  const merged = aug(o1, o2);
  expect({
    a: {
      b: {
        x: 1
      },
      c: 3
    },
    d: 1
  }).toEqual(merged);
});

test('should handle deep extends if root doesn\'t exist', () => {
  const o1 = { };
  const o2 = { a: { b: 2 } };
  const merged = aug(o1, o2);
  expect(merged.a.b).toBe(2);
  expect(o1).toEqual({});
});

test('should handled multiple levels', () => {
  const o1 = { a: { b: { c: 0, d: 1 } } };
  const o2 = { a: { b: { c: 1 } } };
  const merged = aug(o1, o2);
  expect(merged.a.b.c).toBe(1);
  expect(merged.a.b.d).toBe(1);
});

test('should overwrite arrays (not merge them)', () => {
  const o1 = {
    tasks: {
      default: ['initialize', ['stylesheets', 'scripts'], 'watcher'],
      dev: [['updates', 'initialize'], 'watcher'],
      prod: ['default', 'hash']
    }
  };
  const o2 = {
    tasks: {
      prod: ['initialize', ['scripts', 'stylesheets']]
    }
  };
  const r = aug(o1, o2);
  expect(r.tasks.prod[0]).toBe('initialize');
  expect(r.tasks.prod[1][0]).toBe('scripts');
  expect(o1).toEqual({
    tasks: {
      default: ['initialize', ['stylesheets', 'scripts'], 'watcher'],
      dev: [['updates', 'initialize'], 'watcher'],
      prod: ['default', 'hash']
    }
  });
});

test('somewhat real merge example', () => {
  const defaults = {
    plugins: {},
    env: 'production'
  };
  const env = {
    plugins: {
      loadStuff: {
        options: '123'
      }
    },
    env: 'stage'
  };
  const opts = aug(defaults, env);
  expect(opts).toEqual({
    env: 'stage',
    plugins: {
      loadStuff: {
        options: '123'
      }
    }
  });
});

test('should not change first param', () => {
  const o1 = { a: 1 };
  const o2 = { b: 2 };
  aug(o1, o2);
  expect(o1).toEqual({ a: 1 });
});

test('deep merge', () => {
  const person = { info: { first: 'bob', last: 'smith' } };
  const address = { info: { last: 'jones', age: 5 }, address: '123 main st' };
  const pet = { pet: { name: 'sparky' } };
  const merged = aug(person, address, pet);
  expect(person).toEqual({ info: { first: 'bob', last: 'smith' } });
  expect(address).toEqual({ info: { last: 'jones', age: 5 }, address: '123 main st' });
  expect(merged).toEqual({ info: { first: 'bob', last: 'jones', age: 5 }, address: '123 main st', pet: { name: 'sparky' } });
});

test('defaults should work with multiple objects', () => {
  const defaults = { debug: false, path: '/tmp/waat', enable: true };
  const o1 = { debug: true, path: '/tmp/woot', fakeThing: 123 };
  const o2 = { debug: false, path: '/tmp/woot2', fakeThing: 123 };
  const options = aug.defaults(defaults, o1, o2);
  expect(options.debug).toBe(false);
  expect(options.enable).toBe(true);
  expect(options.path).toBe('/tmp/woot2');
  expect(options.fakeThing).toBe(undefined);
});

test('should overwrite only whats existing in defaults', () => {
  const person = { info: { first: 'bob', last: 'smith' }, pet: { name: '' } };
  const address = { info: { last: 'jones', age: 5 }, address: '123 main st' };
  const pet = { pet: { name: 'sparky' } };
  const merged = aug.defaults(person, address, pet);
  expect(person).toEqual({ info: { first: 'bob', last: 'smith' }, pet: { name: '' } });
  expect(address).toEqual({ info: { last: 'jones', age: 5 }, address: '123 main st' });
  expect(merged).toEqual({ info: { first: 'bob', last: 'jones' }, pet: { name: 'sparky' } });
});

test('returns an empty object with no sources', () => {
  expect(aug()).toEqual({});
  expect(aug.defaults()).toEqual({});
});

test('replaces null values without trying to merge them', () => {
  expect(aug({ value: null }, { value: { a: 1 } })).toEqual({ value: { a: 1 } });
  expect(aug({ value: {} }, { value: null })).toEqual({ value: null });
  expect(aug({ value: null }, { value: null })).toEqual({ value: null });
});

test('copies __proto__ as data without changing the result prototype', () => {
  const source = JSON.parse('{"__proto__":{"polluted":true}}');
  const result = aug({}, source, source);
  expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
  expect(Object.hasOwn(result, '__proto__')).toBe(true);
  expect(result.__proto__).toEqual({ polluted: true });
  expect(result.polluted).toBe(undefined);
  expect({}.polluted).toBe(undefined);
});

test('defaults only accepts own defined keys from the first argument', () => {
  expect(aug.defaults({}, { toString: 'unexpected', constructor: 'unexpected' })).toEqual({});
  expect(aug.defaults({ value: undefined }, { value: 1 })).toEqual({});
});

test('ignores inherited source properties and preserves array references', () => {
  const source = Object.assign(Object.create({ inherited: true }), { own: 1 });
  const array = [1, 2];
  expect(aug(source)).toEqual({ own: 1 });
  expect(aug({ array }).array).toBe(array);
});
