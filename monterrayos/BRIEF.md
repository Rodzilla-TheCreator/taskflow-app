# MONTERRAYOS — Project Brief

Speculative-but-physically-grounded design for a lightning harvesting and
convection-anchoring installation. Scale is explicitly NOT a constraint.
Cost is NOT a constraint. Physics IS a constraint — the whole point of the
exercise is that every wild idea gets held to real atmospheric science.

Named for Monterroso + rayos. Also reads as "mountain of lightning."

---

## 1. Established design

### 1.1 Core concept

A ring of strike towers around a central hub, sitting in a bowl-shaped
turbine field. The field's geometry does two jobs at once: it generates
wind power at the rim, and it anchors a standing convection column at the
center where the strike towers are.

- **Torre Madre** — central hub. Collector platform, arc-transfer stage,
  supercapacitor bank, DC-DC conversion into the grid.
- **Monterrayo 1–12** — ring of strike towers around the hub. Blunt
  electrodes, not sharp points. A drifting cell hands off strike duty
  from tower to tower rather than hammering a single mast.
- **Turbine field** — φ-spaced rings of multi-rotor towers, deliberately
  yawed, forming a cone that descends toward the center.

Alternative names still on the table: Charon, Perpetua, Kelvin Spire,
Torre Rayo.

### 1.2 Plan geometry (horizontal)

Field outer radius `x` is the ONLY dimensioned parameter. Everything else
is a fraction of it, so the layout is scale-invariant.

Ring radii, golden ratio:

    r_k = x / φ^k          φ = 1.6180339887

As fractions of x: 1, 0.618, 0.382, 0.236, 0.146, 0.090, 0.056 …

Ring phase, golden angle:

    θ_k = k × 137.507°

Turbines per ring, Fibonacci descending inward:

    N_k = F_(K-k+n)        K = ring count, n = density offset

At density +3 with 7 rings: 21, 13, 8, 5, 3, 2, 1 going inward = 53 units.

**Why Fibonacci is the correct sequence here, not just decorative:** ring
radii shrink by φ per step, and consecutive Fibonacci numbers also shrink
by φ. Arc spacing between neighbours on a ring is 2πr_k / N_k, so both
terms fall at the same rate and the spacing stays near-constant across
every ring. Constant clearance with no manual tuning.

Ring count ceiling, from radial spacing vs rotor diameter D:

    k_max = log_φ ( 0.382 x / D )

For x = 10 km, D = 120 m: ~7 rings, innermost at r ≈ 0.09x = 900 m. The
geometry hands you the clear convection core for free.

Guardrail: minimum lateral neighbour spacing must stay above 3D. Below
that, rotors interfere directly rather than merely waking each other.
3–5D is tight but workable.

### 1.3 Vertical geometry

Tower heights use the same φ ratio:

    h_k = h_0 / φ^k

Because radius and height fall at the identical rate, h_k / r_k is
constant — the tower tops trace a **perfect cone** with one slope angle,
self-similar at any x.

Rotor floors per tower, Fibonacci descending inward: 5, 3, 2, 1, 1.
This is a multi-rotor array — a real concept, Vestas built a four-rotor
demonstrator. Smaller rotors mean less material per unit swept area and
faster wake recovery.

Three properties this buys:

1. **Free wake clearance.** Wakes expand ~7.5% per rotor diameter
   downstream. Every inner ring sits lower than the one outside it, so
   outer wakes pass over inner rotors. Holds automatically as long as
   cone slope exceeds wake expansion angle.
2. **Shelter effect.** The tall outer ring blocks upper-level flow from
   scouring the middle, so the convection column stays coherent.
3. **Crossing slopes.** Turbine cone descends inward while strike masts
   rise from the center. Nothing shades the collector, and the tallest
   thing on site is what you want struck.

### 1.4 Yaw and induced swirl

Turbines are deliberately mis-yawed, all tangential and same-handed, so
collective wake shear curls the inflow into rotation around the hub.

This is an extension of **wake steering**, which is real and commercially
deployed: sacrifice power at an upwind turbine to deflect its wake off the
turbine behind, and the farm total goes up. Here the objective is
different — vorticity instead of wake avoidance.

Cosine loss: `P ∝ cos³θ`. 20° off-axis costs ~17%; 30° costs ~35%.
Wake deflection is roughly 10–15% of rotor diameter at 20–25° yaw.

**OPEN QUESTION — unresolved.** At what yaw angle does induced swirl stop
being worth the cosine loss? Needs an actual objective function trading
farm power against circulation strength.

### 1.5 The bowl: trapping vs throughflow

Terrain-following vertical velocity over the cone:

    w = U · dh/dx

Air descends on the entry limb, rises on the exit limb. Push it far enough
and streamlines close into a recirculating rotor and parcels stop
transiting.

**The central tension, and the most important thing in this document:**

Turbines extract power from mass flux — air arriving with fresh kinetic
energy from upwind. A parcel trapped in closed recirculation has already
given its energy to the rotors it passed. Recirculating it gains nothing;
that's re-harvesting exhaust. Max trapping → throughflow collapses → power
collapses. The field becomes an obstacle the wind flows over, not through.

**But trapping is wrong for the turbines and right for the storm.** A
closed cell is where air stays put, accumulates surface heating and
moisture, and doesn't ventilate. That is exactly the condition for a
thermal to build.

Resolution: **split zones.** High throughflow at the rim where turbines
live, high trapping at the center where the strike mast lives. The cone
delivers both — steep outside, flat in the middle.

### 1.6 Lightning capture

- **Don't chase the return stroke.** The ~30 kA spike is ~50 μs and isn't
  where most of the charge lives. Target the **continuing current**:
  roughly 100–400 A sustained for tens to hundreds of milliseconds,
  transferring a large share of total coulombs at a level real hardware
  can handle.
- Chain: plasma-tolerant electrode → arc-transfer stage → supercapacitors
  (never batteries; no chemistry survives that C-rate) → DC-DC → grid.
- **Blunt electrodes beat sharp points.** Sharp tips bleed corona
  continuously, and that space charge shields the field enhancement you
  wanted. Moore's field studies found moderately rounded rods got struck
  more than needle points.
- **Triggering on demand:** rocket-and-wire (grounded wire vaporizes into
  a plasma channel — how Camp Blanding has measured lightning currents for
  decades) or laser filamentation (Säntis, 2021, guided real strikes
  ~50 m).
- **Rate ceiling is the cloud, not the collector.** A cell needs ~10–20 s
  to re-separate charge after a flash. Ring geometry distributes this: as
  a cell crosses the array, strike duty hands off between towers.

### 1.7 Convection anchoring

Can't rotate clouds — moving cells means moving the mid-level wind field
over hundreds of km³, several orders of magnitude past anything the
strikes return. What you CAN do is make cells form repeatedly over a fixed
point. Regeneration, not orbit.

- **Passive:** site in a basin where terrain forces a diurnal updraft
  cycle. Catatumbo (Lake Maracaibo) does this ~250–300 nights/year, up to
  28 flashes/minute in season — trade winds hit the Andes ring, lake feeds
  warm moist air below. Zero energy input. This is the version that works.
- **Active:** ring the platform with heat sources (solar chimneys, dark
  absorptive surface, burners) to anchor a persistent thermal. Same
  principle as the atmospheric vortex engine concept.
- Multicell clusters and mesoscale convective systems already solve the
  recharge-time problem naturally: new cells form along a gust front while
  mature cells decay behind. A squall line is a conveyor of cells.

### 1.8 Charge generation, active

Skip the cloud where possible — a thunderstorm is a very large Kelvin
water dropper. Falling, breaking spray separates charge via the **Lenard
effect** (why waterfalls have measurable potential gradients).

Design: mountainside spray tower pumping water through nozzles into
induction rings, feeding a top electrode. Fixed strike point, known
repetition rate, no meteorology in the loop.

**VOLTA's open proposal, not yet stress-tested:** put the spray tower
inside the trapped recirculation cell so the same air passes the sprayers
repeatedly, accumulating charge over many cycles instead of one updraft
pass. Line the basin floor with absorptive surface so it heats too.

Other levers, ranked:

1. Cloud seeding to increase graupel-ice collision cross-section — real,
   measurably shifts electrification rates.
2. Ground-level corona emitter array injecting space charge into the
   boundary layer for the updraft to lift — real literature exists,
   limited by how much space charge air holds before self-repulsion.

### 1.9 Sizing: nameplate, land area, and what actually binds

Reference case x = 10 km, D = 120 m, 7 rings, rotor floors 5, 3, 2, 1, 1, 1, 1.
Land area is fixed by x alone: π x² = **314 km²**. Rotor specific rating
taken as 354 W/m² of swept area (4.0 MW on a 120 m rotor); capacity
factor 0.40.

| density | ring counts | towers | rotors | nameplate | avg at CF 0.40 | W/m² | arc spacing |
|---|---|---|---|---|---|---|---|
| +3 | 21 13 8 5 3 2 1 | 53 | 171 | 685 MW | 274 MW | 0.87 | 25 D |
| +4 | 34 21 13 8 5 3 2 | 86 | 277 | 1109 MW | 444 MW | 1.41 | 15 D |
| +6 | 89 55 34 21 13 8 5 | 225 | 725 | 2903 MW | 1161 MW | 3.70 | 5.9 D |

The 1–2 W/m² entrainment ceiling of section 2 sets the answer, and it
lands between +3 and +4. Density +6 — the density you would pick if you
were reading the 3–5D lateral guardrail as a *target* — overshoots the
ceiling by 2–4×. Those 725 rotors cannot be fed; nameplate rises, output
does not, and the effective capacity factor collapses to 0.11–0.22.

Three consequences:

1. **Density +4 is the ceiling-matched design.** 86 towers, 277 rotors,
   ~1.1 GW nameplate, ~440 MW realistic average, 314 km², 1.41 W/m².
   Density +3 leaves ~40% of the entrainment budget unused.
2. **The 3–5D guardrail is a floor, not a target.** At the sizes that
   respect the ceiling, arc spacing sits at 15–25 D and the guardrail is
   never the active constraint. It only binds if x is shrunk toward
   ~2 km, where the ring-count ceiling k_max = log_φ(0.382x/D) has
   already dropped to ~4 rings anyway.
3. **The two ceilings are not independent.** k_max permits 7 rings at
   x = 10 km and the entrainment ceiling permits ~280 rotors there; both
   are satisfied at density +4, and there is no (x, D, density) that
   satisfies k_max = 7 while beating ~2 W/m². More rings is a geometry
   result; more power is not.

For scale against the other half of the plant: at a few hundred kWh
recoverable per strike, ~440 MW of wind average is worth roughly 1,500
strikes an hour, continuously. Even at Catatumbo's 28 flashes/minute the
lightning side contributes on the order of a percent of the wind side.
The honest line stands — the turbines are the power plant.

---

## 2. Hard ceilings (do not let anyone hand-wave these)

| Constraint | Number |
|---|---|
| Energy in a bolt | 1–5 GJ total, most lost to heat/light/thunder |
| Recoverable per strike | ~a few hundred kWh, roughly $20–100 of electricity |
| Delivery | ~50 μs at 30,000+ A → terawatt peak power to catch |
| Cloud recharge | ~10–20 s between flashes per cell |
| Global circuit | ~1,000–2,000 storms active worldwide, ~1,800 A total to ground; fair-weather return is a few pA/m² over the whole planet |
| Wind shear payoff | v ∝ z^0.14, P ∝ z^0.42 — doubling height buys ~34%, not 100% |
| Farm power density | ~1–2 W/m² of ground area regardless of turbine count — limited by kinetic energy entrained from above. More floors approach this ceiling faster; they do not raise it |
| Cosine loss | P ∝ cos³θ |

**Settled and closed — do not reopen:**

- Charging a cloud deliberately costs vastly more than the discharge
  returns. Terrible battery.
- A collector cannot create a recursive charge deficit. Earth is a
  conductor; local charge redistributes across the surface in ms–s. You
  cannot keep one spot "hungry."
- Stepped leaders respond to **field enhancement from geometry**, not
  charge accounting. Two identical towers, one with a collector and one
  plainly grounded, look identical to the sky.
- Tall-mast strike attraction saturates. Height extends the capture
  radius; it does not run away.
- The CN Tower does not harvest. Copper conductors dump strikes to a
  ground grid as fast as possible. It, Gaisberg, and Säntis are
  instrumented research sites — data collectors, not energy collectors.

---

## 3. Open questions

1. Optimal yaw angle: swirl gain vs cosine loss. Needs a real objective
   function.
2. Where exactly the rim/center zone boundary falls in the split-zone bowl.
3. Whether recirculating spray-tower charge accumulation survives contact
   with real charge-leakage rates.
4. ~~Nameplate capacity and land area at a given (x, D, density).~~
   Answered in 1.9 — manager arithmetic, pending beto's check of the
   354 W/m² specific rating and the CF 0.40 assumption.
5. Where the grid actually exports to.
6. Structural design of a multi-floor tower at the outer ring height.

---

## 4. The room

Four roles. The main session is the manager. Three subagents argue.

The subagent definitions live at the repo root so Claude Code discovers
them as project agents:

- `.claude/agents/volta.md` — blue-sky concept generation. Inversion is
  its move: the liability is the asset. Never use for feasibility.
- `.claude/agents/beto.md` — deep technical structuring. Mechanism,
  governing equation, binding constraint, ranked workarounds, stated
  uncertainty.
- `.claude/agents/cuervo.md` — failure and disaster analysis across the
  full lifecycle. Assumes it gets built. Offers no solutions.

Invoke by name, e.g. "Use the volta agent to push on the spray tower
idea."

Subagents start with a **fresh isolated context window** — they do not see
the manager's conversation. Paste or reference the relevant sections of
this brief in the delegating prompt. Multi-agent runs cost roughly 4–7x
the tokens of a single session.

### Manager (the main session)

Not a subagent. Runs the room:

- Route work. Volta opens, beto structures, cuervo attacks. Loop.
- Enforce section 2. Nobody gets past a hard ceiling by rhetoric.
- Resolve conflicts and record the decision back into this file.
- Distinguish what is established from what is proposed. Volta's output
  is a proposal until beto has specified it and cuervo has failed to
  kill it.
- Keep the honest line visible: this project is physically ungrounded as
  an energy source and interesting as an atmospheric engineering
  exercise. Do not let the room forget which one it is doing.

---

## 5. Working conventions

- `x` is the only dimensioned parameter. Express everything else as a
  fraction of it.
- φ = 1.6180339887 for ratios. 137.507° for phase. Fibonacci for counts.
- Flag anything that is a kinematic sketch rather than CFD. The swirl
  model built so far applies a tangential nudge per turbine and does not
  model momentum extraction — it is a shape indicator, not a number to
  quote.
- Update section 1 when something is settled, section 3 when something
  opens.
