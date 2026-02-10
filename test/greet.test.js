import { describe, it } from 'node:test';
import assert from 'node:assert';
import { greet, farewell } from '../index.js';

describe('greet', () => {
  it('should return a greeting with the given name', () => {
    assert.strictEqual(greet('World'), 'Hello, World!');
  });

  it('should handle different names', () => {
    assert.strictEqual(greet('Alice'), 'Hello, Alice!');
  });
});

describe('farewell', () => {
  it('should return a farewell with the given name', () => {
    assert.strictEqual(farewell('World'), 'Goodbye, World!');
  });

  it('should handle different names', () => {
    assert.strictEqual(farewell('Alice'), 'Goodbye, Alice!');
  });
});
