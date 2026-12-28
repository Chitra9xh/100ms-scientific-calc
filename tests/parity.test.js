import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate, fitsFractionDisplay, countSteps} from '../src/engine.js';
import {evaluateStatements, parseDataset} from '../src/advanced.js';
import {deleteStep} from '../src/hardware.js';

test('three-place Ran# leaves full precision random functions available', t => {
  const sample = t.mock.method(Math, 'random', () => .1239876);
  assert.equal(evaluate('random()'), .1239876);
  assert.equal(evaluate('rand()'), .1239876);
  assert.equal(evaluate('1000*ran3()'), 123);
  sample.mock.mockImplementation(() => .99999999);
  assert.equal(evaluate('ran3()'), .999);
  sample.mock.mockImplementation(() => 0);
  assert.equal(evaluate('ran3()'), 0);
});

test('errors retain the offending position and distinguish arity and data capacity', () => {
  assert.throws(() => evaluateStatements('2+*4'), {position:2});
  assert.throws(() => evaluateStatements('A=1:2+*4'), {position:6});
  assert.throws(() => evaluateStatements('sin(1,2)'), {code:'ARG',position:0});
  assert.throws(() => evaluateStatements('integral(X,2)'), {code:'ARG'});
  assert.throws(() => parseDataset('1;5001'), {code:'DATA_FULL'});
  assert.equal(parseDataset('1;5000').length,5000);
});

test('DEL removes a function or multi-character key as a single step', () => {
  for (const key of ['sin(', 'acos(', 'sinh(', 'integral(', 'diff(', 'exp(', '10^(', 'ran3()', 'Ans', 'pi', '⁻¹', 'ⁿ√', ' nCr ', '*10^']) {
    assert.deepEqual(deleteStep('2+' + key,2 + key.length), ['2+',2], key);
  }
  assert.deepEqual(deleteStep('2+sin(30)',4),['2+30)',2]);
  assert.deepEqual(deleteStep('A(',2),['A',1]);
  assert.deepEqual(deleteStep('123',1),['13',1]);
  assert.deepEqual(deleteStep('',0),['',0]);
});

test('fraction layout and wider calculation limits remain independent', () => {
  assert.equal(fitsFractionDisplay('-12 345/678'),true);
  assert.equal(fitsFractionDisplay('12 345/6789'),false);
  assert.equal(countSteps('1+'.repeat(39)+'1'),79);
  assert.ok(Number.isFinite(evaluate('170!')));
  assert.equal(evaluate('10^100'),1e100);
  assert.equal(evaluate('sum(1,1,10000)'),10000);
  assert.equal(evaluate('mod(17,5)'),2);
});
