const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const R = require('../lib.js');

test('an ideal mixture adds each component vapour pressure times its mole fraction', () => {
  const r = R.mixture({ purePressure1: 100, moleFraction1: 0.4, purePressure2: 50 });
  assert.strictEqual(r.totalPressure, 70);
  assert.strictEqual(r.partial1, 40);
  assert.strictEqual(r.partial2, 30);
});

test('the vapour is richer in the more volatile component than the liquid', () => {
  const r = R.mixture({ purePressure1: 100, moleFraction1: 0.4, purePressure2: 50 });
  assert.ok(Math.abs(r.vapourFraction1 - 40 / 70) < 1e-12, 'vapour fraction ' + r.vapourFraction1);
  assert.ok(r.vapourFraction1 > 0.4, 'the vapour carries more of the volatile one');
  assert.ok(Math.abs(r.vapourFraction1 + r.vapourFraction2 - 1) < 1e-12);
});

test('a mole fraction of one half sits halfway between the two pure pressures', () => {
  const r = R.mixture({ purePressure1: 120, moleFraction1: 0.5, purePressure2: 40 });
  assert.strictEqual(r.totalPressure, 80);
  assert.ok(Math.abs(r.vapourFraction1 - 0.75) < 1e-12);
});

test('the relative lowering of vapour pressure is the mole fraction of the solute', () => {
  const r = R.lowering({ purePressure: 100, solutionPressure: 98 });
  assert.ok(Math.abs(r.relativeLowering - 0.02) < 1e-12, 'lowering ' + r.relativeLowering);
  assert.strictEqual(r.moleFractionSolute, r.relativeLowering);
  assert.strictEqual(r.drop, 2);
});

test('the molar mass of a solute comes back from the lowering it causes', () => {
  const r = R.soluteMolarMass({ purePressure: 100, solutionPressure: 90.9, soluteMassG: 180, solventMassG: 180 });
  assert.ok(Math.abs(r.molarMass - 180) < 0.2, 'molar mass ' + r.molarMass);
  assert.ok(Math.abs(r.soluteMoles - 1) < 0.002, 'solute moles ' + r.soluteMoles);
});

test('a bigger lowering means a smaller molar mass for the same masses', () => {
  const small = R.soluteMolarMass({ purePressure: 100, solutionPressure: 99, soluteMassG: 10, solventMassG: 100 });
  const big = R.soluteMolarMass({ purePressure: 100, solutionPressure: 90, soluteMassG: 10, solventMassG: 100 });
  assert.ok(big.molarMass < small.molarMass, 'more particles means a lighter solute');
});

test('another solvent molar mass can be given', () => {
  const water = R.soluteMolarMass({ purePressure: 100, solutionPressure: 95, soluteMassG: 10, solventMassG: 100 });
  const other = R.soluteMolarMass({ purePressure: 100, solutionPressure: 95, soluteMassG: 10, solventMassG: 100, solventMolarMass: 60 });
  assert.ok(other.molarMass > water.molarMass, 'a heavier solvent molecule means more solute for the same fraction');
});

test('bad input is refused with an Arabic message', () => {
  assert.throws(() => R.mixture({ purePressure1: 0, moleFraction1: 0.4, purePressure2: 50 }), /أكبر من صفر/);
  assert.throws(() => R.mixture({ purePressure1: 100, moleFraction1: 1, purePressure2: 50 }), /بين صفر وواحد/);
  assert.throws(() => R.lowering({ purePressure: 100, solutionPressure: 100 }), /أقل من/);
  assert.throws(() => R.lowering({ purePressure: 100, solutionPressure: 105 }), /أقل من/);
  assert.throws(() => R.soluteMolarMass({ purePressure: 100, solutionPressure: 98, soluteMassG: 0, solventMassG: 100 }), /أكبر من صفر/);
  assert.throws(() => R.mixture({ purePressure1: 'abc', moleFraction1: 0.4, purePressure2: 50 }), /رقم/);
});

test('the library works in a bare context with no module object', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lib.js'), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  assert.strictEqual(typeof ctx.Raoult.mixture, 'function');
  assert.strictEqual(ctx.Raoult.mixture({ purePressure1: 100, moleFraction1: 0.5, purePressure2: 60 }).totalPressure, 80);
});

test('the page loads the same library the tests run', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.includes('lib.js'), 'the page must load lib.js');
  assert.ok(/Raoult\.(mixture|lowering|soluteMolarMass)/.test(html), 'the page must call the library');
});