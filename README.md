# Titanic Engine Motion

A dependency-free JavaScript model of the crank-and-slider motion used in the Titanic1912 project. This repository contains only the stand-alone motion model and its tests, not the game or its visual assets.

## Run

With Node.js installed:

```sh
node motion.cjs
```

The tests check 5,760 crank positions, fixed connecting-rod length, the 1.905 m piston stroke, and agreement across six simulation time steps.

## Use

```js
const engine = require('./motion.js');
const state = { phase: 0, angularSpeed: 0 };
engine.advance(state, 0.65, 1 / 60);
const pose = engine.linkage(state.phase, 0);
console.log(pose.slider); // metres
```

`advance(state, throttle, seconds)` updates the supplied state in place with a smoothed angular speed. `linkage(angleRadians, cylinderIndex)` returns the crank, slider and connecting-rod pose for a cylinder index of 0–3.

## Historical basis and limits

The cylinder bores and 75-inch stroke are documented in the [1912 British Wreck Commissioner's report, “Machinery”](https://www.gutenberg.org/files/39415/39415-h/39415-h.htm). Rod length, cylinder spacing, crank phasing and operating speed are modelling choices. This is a kinematic illustration, not an engineering reconstruction or a thermodynamic simulation.

Released under the MIT License; see [LICENSE](LICENSE).
