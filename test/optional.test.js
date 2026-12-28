import test from 'node:test';
import assert from 'node:assert/strict';
import * as task from '../tasks/optional.js';

test('factorial', () => { assert.equal(task.factorial(0), 1); assert.equal(task.factorial(5), 120); });
test('fibonacci', () => { assert.equal(task.fibonacci(-1), -1); assert.equal(task.fibonacci(0), 0); assert.equal(task.fibonacci(1), 1); assert.equal(task.fibonacci(10), 55); });
test('isFalsy follows the task return convention', () => {
  assert.equal(task.isFalsy(0), false); assert.equal(task.isFalsy(''), false);
  assert.equal(task.isFalsy(null), false); assert.equal(task.isFalsy(false), false);
  assert.equal(task.isFalsy('hello'), true); assert.equal(task.isFalsy([]), true);
});
test('palindrome', () => { assert.equal(task.palindrome('abcba'), true); assert.equal(task.palindrome('abc'), false); assert.equal(task.palindrome(''), true); assert.equal(task.palindrome('x'), true); });
test('keepRepeated preserves original chars and order, ignoring case', () => {
  assert.equal(task.keepRepeated('aabbc'), 'aabb'); assert.equal(task.keepRepeated('Hello'), 'll');
  assert.equal(task.keepRepeated('AaBb'), 'AaBb'); assert.equal(task.keepRepeated('a1a11'), 'a1a11');
  assert.equal(task.keepRepeated('abcdef'), '');
});
test('uniqueChars preserves first occurrence and ignores case', () => {
  assert.equal(task.uniqueChars('aabbc'), 'abc'); assert.equal(task.uniqueChars('Hello'), 'Helo');
  assert.equal(task.uniqueChars('AaBb'), 'AB'); assert.equal(task.uniqueChars('12321'), '123');
  assert.equal(task.uniqueChars(''), '');
});
