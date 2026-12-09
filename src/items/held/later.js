// Hand-written: held items from Gen 4 on that the battle knows, each from the generation it came in.
// id → { name, holdEffect (pokeemerald-expansion vocabulary), param, gen }; see items/held/heldItems.js.
// The weather ones only so far (battle-pr docs/ImplementationPlan.md, "Later-generation weather"). Their effects are
// read by the formulas and the engine (data weather.js), so they have no HeldItemAttr.

export const HELD_ITEMS_LATER = Object.freeze({
  damp_rock: { name: 'DAMP ROCK', holdEffect: 'DAMP_ROCK', param: 0, gen: 4 },
  heat_rock: { name: 'HEAT ROCK', holdEffect: 'HEAT_ROCK', param: 0, gen: 4 },
  smooth_rock: { name: 'SMOOTH ROCK', holdEffect: 'SMOOTH_ROCK', param: 0, gen: 4 },
  icy_rock: { name: 'ICY ROCK', holdEffect: 'ICY_ROCK', param: 0, gen: 4 },
  safety_goggles: { name: 'SAFETY GOGGLES', holdEffect: 'SAFETY_GOGGLES', param: 0, gen: 6 },
  utility_umbrella: { name: 'UTILITY UMBRELLA', holdEffect: 'UTILITY_UMBRELLA', param: 0, gen: 8 },
});
