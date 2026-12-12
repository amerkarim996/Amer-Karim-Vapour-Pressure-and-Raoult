// Amer Karim Vapour Pressure and Raoult - the vapour pressure of an ideal mixture, the composition of its vapour, the
// relative lowering of vapour pressure and the molar mass it gives for an unknown solute (no DOM)
(function (root) {
  'use strict';

  var WATER = 18.015;

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }
  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // an ideal mixture: each component contributes its own vapour pressure times its mole fraction
  function mixture(opts) {
    var o = opts || {};
    var p1 = positive(o.purePressure1, 'ضغط المكوّن الأول');
    var p2 = positive(o.purePressure2, 'ضغط المكوّن التاني');
    var x1 = num(o.moleFraction1, 'الكسر المولي للمكوّن الأول');
    if (x1 <= 0 || x1 >= 1) throw new Error('الكسر المولي لازم يكون بين صفر وواحد');
    var total = x1 * p1 + (1 - x1) * p2;
    return {
      totalPressure: total,
      partial1: x1 * p1,
      partial2: (1 - x1) * p2,
      vapourFraction1: x1 * p1 / total,
      vapourFraction2: (1 - x1) * p2 / total
    };
  }

  // a non volatile solute pulls the vapour pressure down by its own mole fraction
  function lowering(opts) {
    var o = opts || {};
    var pure = positive(o.purePressure, 'ضغط المذيب النقي');
    var solution = positive(o.solutionPressure, 'ضغط المحلول');
    if (solution >= pure) throw new Error('ضغط المحلول لازم يكون أقل من ضغط المذيب النقي');
    var relative = (pure - solution) / pure;
    return {
      relativeLowering: relative,
      moleFractionSolute: relative,
      drop: pure - solution
    };
  }

  // the same relation turned round to weigh an unknown solute
  function soluteMolarMass(opts) {
    var o = opts || {};
    var pure = positive(o.purePressure, 'ضغط المذيب النقي');
    var solution = positive(o.solutionPressure, 'ضغط المحلول');
    var soluteMass = positive(o.soluteMassG, 'كتلة المذاب');
    var solventMass = positive(o.solventMassG, 'كتلة المذيب');
    var solventMolarMass = o.solventMolarMass === undefined ? WATER : positive(o.solventMolarMass, 'الكتلة المولية للمذيب');
    if (solution >= pure) throw new Error('ضغط المحلول لازم يكون أقل من ضغط المذيب النقي');
    var xB = (pure - solution) / pure;
    if (xB >= 1) throw new Error('الانخفاض كبير لدرجة إن الكسر المولي للصفر مش منطقي: راجع القياس');
    var solventMoles = solventMass / solventMolarMass;
    var soluteMoles = xB * solventMoles / (1 - xB);
    return {
      molarMass: soluteMass / soluteMoles,
      soluteMoles: soluteMoles,
      solventMoles: solventMoles,
      moleFractionSolute: xB
    };
  }

  var api = { WATER: WATER, mixture: mixture, lowering: lowering, soluteMolarMass: soluteMolarMass };
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Raoult = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);