const assert = require('assert');
const { validate } = require('./form');
assert.deepStrictEqual(validate({ name: 'A', email: 'a@b.co', message: 'long enough text' }), {});
assert.deepStrictEqual(Object.keys(validate({ name: ' ', email: 'x', message: 'short' })).sort(), ['email', 'message', 'name']);
assert.ok(validate({ name: 'A', email: 'a@b', message: 'long enough text' }).email);
assert.ok(validate({}).name);
console.log('tests passed');
