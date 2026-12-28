import test from 'node:test';
import assert from 'node:assert/strict';
import * as task from '../tasks/required.js';

test('task-00: helloWorld returns and logs greeting', () => {
  const original = console.log;
  let logged;
  console.log = (value) => { logged = value; };
  try { assert.equal(task.helloWorld(), 'Hello, World!'); assert.equal(logged, 'Hello, World!'); }
  finally { console.log = original; }
});
test('task-01: getString returns input', () => assert.equal(task.getString('abc'), 'abc'));
test('task-02: array helpers', () => {
  assert.equal(task.getLength([1, 2]), 2); assert.equal(task.getFirst([1, 2]), 1);
  assert.equal(task.getLast([1, 2]), 2); const arr = [1]; assert.equal(task.pushElement(arr, 2), arr);
  assert.deepEqual(arr, [1, 2]); assert.equal(task.popElement(arr), 2);
});
test('task-03: animal description', () => assert.equal(task.getAnimalDescription({ animal: 'cat', legs: 4, color: 'white' }), 'The white cat has 4 legs'));
test('task-04: object keys and values', () => {
  assert.deepEqual(task.getObjKeys({ a: 1, b: 2 }), ['a', 'b']);
  assert.deepEqual(task.getObjValues({ a: 1, b: 2 }), [1, 2]);
});
test('task-05: patchObj creates merged object without mutating source', () => {
  const source = { a: 1, b: 2 }; const result = task.patchObj(source, { b: 3, c: 4 });
  assert.deepEqual(result, { a: 1, b: 3, c: 4 }); assert.deepEqual(source, { a: 1, b: 2 }); assert.notEqual(result, source);
});
test('task-06: deleteItem returns filtered copy', () => {
  const source = [1, 2, 2, 3]; const result = task.deleteItem(source, 2);
  assert.deepEqual(result, [1, 3]); assert.deepEqual(source, [1, 2, 2, 3]); assert.notEqual(result, source);
});
test('task-07: multiplyByTwo', () => assert.deepEqual(task.multiplyByTwo([1, -2, 3]), [2, -4, 6]));
test('task-08: getAssessments', () => assert.deepEqual(task.getAssessments([10, 5, 9, 3, 7, 7, 4, 8, 0, 5]), { 5: 1, 4: 2, 3: 4, 2: 3 }));
test('task-09: boolean and string array checks', () => {
  assert.equal(task.hasBoolean([1, false]), true); assert.equal(task.hasBoolean([1, 'true']), false);
  assert.equal(task.isStringArray(['a', 'b']), true); assert.equal(task.isStringArray(['a', 2]), false);
  assert.equal(task.isStringArray([]), false);
});
test('task-10: return2007', () => assert.equal(task.return2007('Всех Люблю!'), 'ФсЕх лЮбЛю!:*'));
