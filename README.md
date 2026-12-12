# Amer Karim - Vapour Pressure and Raoult

An Arabic study tool for the solutions chapter of the Thanawiya Amma chemistry course: the vapour pressure of a mixture of two volatile liquids, the lowering a non volatile solute causes, and the molar mass that lowering gives for an unknown solute.

**Live page:** https://amerkarim996.github.io/Amer-Karim-Vapour-Pressure-and-Raoult/

## What it does

- **A mixture of two liquids.** Each pure vapour pressure and the mole fraction of the first component give the partial pressures, the total pressure and the composition of the vapour above the liquid.
- **The relative lowering.** The pure solvent pressure and the solution pressure give the relative lowering and the mole fraction of the solute.
- **An unknown solute.** The same two pressures plus the masses give the moles of solute and its molar mass.

## The chemistry

Raoult's law for an ideal mixture:

    p(total) = x1 p1 + x2 p2

The vapour above the liquid is richer in the more volatile component, which is why distillation works, and the tool shows that composition as x1 p1 over the total.

For a non volatile solute the relative lowering of the vapour pressure is the mole fraction of the solute:

    (p(pure) - p(solution)) / p(pure) = n(solute) / (n(solute) + n(solvent))

Turning that round is how a molar mass is measured: the fraction gives the moles of solute from the moles of solvent, and the mass of the solute over those moles is its molar mass. Glucose at 180 g/mol in the same mass of water lowers the pressure by about nine percent.

## Running it

Open `index.html` in a browser. Nothing to install, no network calls, no tracking. The formulas live in `lib.js` and run unchanged in the browser and in Node.

```bash
npm test
```

## Tests

Ten tests in `test/raoult.test.js` with the built-in `node:test` runner: an ideal mixture with its partial pressures, the vapour being richer in the volatile component and the two vapour fractions adding to one, a half and half mixture, the relative lowering as the solute mole fraction, a molar mass of 180 recovered for glucose from a 9.1 percent lowering, a bigger lowering giving a smaller molar mass, another solvent molar mass shifting the answer, the refusals for a zero pressure, a mole fraction at its limits, a solution pressure not below the pure one, a zero solute mass and text, the library loaded in a bare context with no `module` object, and that the page loads the same library the tests run.

## Licence

MIT, see `LICENSE`.