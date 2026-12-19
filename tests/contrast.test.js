'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { contrast, passesNormalText } = require('../contrast.js');
test('known black/white and identical pairs', () => {
  assert.equal(contrast('#000000', '#ffffff'), 21);
  assert.equal(contrast('#123abc', '#123abc'), 1);
});
test('contrast is symmetric and rejects malformed values', () => {
  assert.equal(contrast('#ff0000', '#ffffff'), contrast('#ffffff', '#ff0000'));
  assert.throws(() => contrast('#123', '#ffffff'), TypeError);
});
test('normal-text result uses the unrounded ratio', () => {
  assert.equal(passesNormalText(4.499), false);
  assert.equal(passesNormalText(4.5), true);
  assert.equal(passesNormalText(contrast('#a29c92', '#f7f4ed')), false);
  assert.equal(passesNormalText(contrast('#202a4b', '#f7f4ed')), true);
});