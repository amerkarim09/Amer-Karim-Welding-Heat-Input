# Amer Karim — Welding Heat Input (المدخلات الحرارية في اللحام)

An Arabic engineering page: the heat that a welding arc puts into each millimetre of seam, the travel speed and run time that a required heat input implies, and the mass of filler metal the joint needs. Sheet Metal Bend Allowance covers the formed part; the weld itself was the gap.

Live page: https://amerkarim09.github.io/Amer-Karim-Welding-Heat-Input/

## What it does

**Card 1 — heat input.** With arc voltage V, current I and travel speed v in mm/s,

    H = V I / (1000 v)  kJ/mm

The page reports the heat input, the arc power V I and the energy per millimetre in J/mm. The defaults, 24 V, 180 A and 3 mm/s, give 4320 W and 1.44 kJ/mm, which is a normal figure for a manual arc weld on plate.

**Card 2 — speed and run time.** Turned round, the same relation gives the speed that holds a stated heat input,

    v = V I / (1000 H)

and the time for a seam of length L is t = L/v. The defaults return 3 mm/s, and a 600 mm seam takes 200 s, just over three and a third minutes.

**Card 3 — filler metal.** The weld volume is the cross-section times the length and the mass follows from the density,

    m = A L ρ

Twenty square millimetres of weld over 1.2 m of steel at 7.85 g/cm³ is 0.1884 kg, that is 0.157 kg for every metre of seam.

## Refusals (all in Arabic)

- A voltage, a current, a travel speed, a heat input, a seam length, a cross-section or a density of zero or less.
- Anything that is not a number.

## Limits

- One pass, one arc. A multi-pass weld needs each pass worked out and added, and the page does not do that.
- The heat input is the arc's, not the plate's. No arc efficiency, no preheat, no heat-affected-zone width and no cooling rate: the page says how much energy goes in per millimetre, not what the metal does with it.
- The filler mass is the volume of the weld metal as drawn, with no spatter loss, no electrode coating, no stub end and no deposition efficiency. A real consumable order needs all four.
- No check against a welding procedure: the page does not say whether 1.44 kJ/mm is right for a given plate thickness or steel, and a heat input limit is a code question the page cannot answer.
- A single V or square butt section only, entered as an area. A fillet weld's throat, a U groove or a compound bevel needs its own area worked out first.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.