// ─── Move behaviour that changes between generations ────────────────────────
// One entry per behaviour difference among Gen 1–3 moves. `moves` are getMoveDef names (the
// first is the key), `gens` the generations the difference spans (each must be tested), `rules`
// what each generation does. Stat differences (type, power, accuracy, PP) are not listed here:
// decompMoves.test.js checks those against the decomps for every move.
//
// Enforced by tests:
// - data genDifferences.test.js: every Gen 1–3 move whose attrs or priority differ between
//   generations is listed (behaviour that branches inside an attr is listed by hand).
// - battle phases/GenDifferences.test.js: a battle test for every entry and generation,
//   unless the entry is `pending` (not implemented yet; the milestone that adds it).

/**
 * @typedef {object} GenDifference
 * @property {string[]} moves
 * @property {number[]} gens
 * @property {Record<number,string>} rules
 * @property {string} [pending] - milestone that implements it; no battle tests needed until then
 */

/** @type {GenDifference[]} */
export const GEN_DIFFERENCES = [
  // ─── Damage reactions ─────────────────────────────────────────────────────
  {
    moves: ['Counter'],
    gens: [1, 2, 3],
    rules: {
      1: "2× the last damage dealt, if the foe's last move was a damaging Normal/Fighting move; ignores immunity; priority −1",
      2: "2× physical damage taken this turn; the foe's last move must be physical; priority −1",
      3: '2× physical damage taken this turn from a foe that still has HP; priority −5',
    },
  },
  {
    moves: ['Mirror Coat'],
    gens: [2, 3],
    rules: { 2: 'Special Counter; priority −1', 3: 'Special Counter; priority −5' },
  },
  {
    moves: ['Bide'],
    gens: [1, 2, 3],
    rules: { 1: 'Stores 2–3 turns, never misses', 2: 'Stores 2–3 turns, never misses', 3: 'Stores 2 turns; accuracy and immunity checked on release' },
  },
  {
    moves: ['Rage'],
    gens: [1, 2, 3],
    rules: { 1: 'Locks the user into Rage', 2: 'Ends when another move is chosen; being hit raises a counter (not Attack) and Rage does ×(counter + 1)', 3: 'Ends when another move is chosen' },
  },

  // ─── Restrictions ─────────────────────────────────────────────────────────
  {
    moves: ['Disable'],
    gens: [1, 2, 3],
    rules: { 1: 'Random move with PP, 1–8 turns, no last move needed; counts down on the target\'s own turns, before it moves', 2: 'Last move, 2–8 turns', 3: 'Last move, 2–5 turns' },
  },
  {
    moves: ['Spite'],
    gens: [2, 3],
    rules: { 2: '2–5 PP, works at 1 PP', 3: '2–5 PP, fails unless the move has more than 1 PP' },
  },

  // ─── Multi-turn ───────────────────────────────────────────────────────────
  {
    moves: ['Hyper Beam'],
    gens: [1, 2, 3],
    rules: { 1: 'No recharge after a KO', 2: 'Always recharges', 3: 'Always recharges' },
  },
  {
    moves: ['Thrash', 'Petal Dance', 'Outrage'],
    gens: [1, 2, 3],
    rules: { 1: '3–4 turns', 2: '2–3 turns', 3: '2–3 turns' },
  },
  {
    moves: ['Sky Attack'],
    gens: [1, 2, 3],
    rules: { 1: 'Charge, then hit', 2: 'Charge, then hit', 3: 'Charge, then hit with a 30% flinch' },
  },
  {
    moves: ['Skull Bash'],
    gens: [1, 2],
    rules: { 1: 'Charge turn only', 2: 'Charge turn raises Defense' },
  },
  {
    moves: ['Solar Beam'],
    gens: [1, 2],
    rules: { 1: 'Always charges', 2: 'Skips the charge turn in sun' },
  },
  {
    moves: ['Thunder'],
    gens: [2, 3],
    rules: { 2: 'Never misses in rain', 3: 'Never misses in rain; 50% accuracy in sun' },
  },
  {
    moves: ['Whirlwind', 'Roar'],
    gens: [1, 2, 3],
    rules: {
      1: 'Priority 0, never misses; ends wild battles ("ran away scared!"); "is unaffected!" against trainers',
      2: 'Priority −1; against trainers it fails unless the user moves last',
      3: 'Priority −6; level check against trainers too; Suction Cups and Ingrain hold the target',
    },
  },
  {
    moves: ['Teleport'],
    gens: [1, 2, 3, 8],
    rules: {
      1: 'Level check against the foe; "ran from battle!"',
      2: 'Fails while trapped; a wild user always gets away; "fled from battle!"',
      3: 'No level check; a foe\'s Shadow Tag / Arena Trap / Magnet Pull makes it ineffective',
      8: 'The user switches out, in any battle; only a wild Pokémon still flees',
    },
  },
  {
    moves: ['Pursuit'],
    gens: [2, 3],
    rules: {
      2: 'The hit on a switching target is a full turn (paralysis, accuracy …)',
      3: 'The hit on a switching target skips paralysis and accuracy; a sleeping pursuer waits',
    },
  },
  {
    moves: ['Beat Up'],
    gens: [2, 3],
    rules: {
      2: 'Accuracy for every strike; a miss skips only that strike',
      3: 'One accuracy check for the whole move',
    },
  },
  {
    moves: ['Wrap', 'Bind', 'Clamp', 'Fire Spin'],
    gens: [1, 2],
    rules: {
      1: 'The user repeats the move 2–5 times (3/8, 3/8, 1/8, 1/8), each repeat the first hit\'s damage with no PP or accuracy check; the target can\'t move meanwhile but can switch; a miss ends it',
      2: '1/16 damage at the end of each turn for 2–5 turns; the target can still attack but not switch',
    },
  },

  // ─── Recoil / crash ───────────────────────────────────────────────────────
  {
    moves: ['Double-Edge'],
    gens: [2, 3],
    rules: { 2: 'Recoil 1/4 of the damage dealt', 3: 'Recoil 1/3 of the damage dealt' },
  },
  {
    moves: ['Struggle'],
    gens: [1, 2],
    rules: { 1: 'Recoil 1/2 of the damage dealt', 2: 'Recoil 1/4 of the damage dealt' },
  },
  {
    moves: ['Jump Kick', 'High Jump Kick'],
    gens: [1, 2, 3],
    rules: { 1: 'Crash for 1 HP', 2: 'Crash for 1/8 of the damage it would have dealt', 3: 'Crash for 1/2 of the damage it would have dealt' },
  },

  // ─── Secondary effects added in Gen 2 / 3 ─────────────────────────────────
  {
    moves: ['Dizzy Punch'],
    gens: [1, 2],
    rules: { 1: 'No secondary effect', 2: '20% confusion' },
  },
  {
    moves: ['Rock Slide'],
    gens: [1, 2],
    rules: { 1: 'No secondary effect', 2: '30% flinch' },
  },
  {
    moves: ['Tri Attack'],
    gens: [1, 2],
    rules: { 1: 'No secondary effect', 2: '20% burn, freeze or paralysis' },
  },
  {
    moves: ['Low Kick'],
    gens: [2, 3],
    rules: { 2: '30% flinch, power 50', 3: 'Power from the target\'s weight, no flinch' },
  },
  {
    moves: ['Body Slam'],
    gens: [1, 2],
    rules: { 1: 'Cannot paralyze a Normal type', 2: 'Can paralyze a Normal type' },
  },

  // ─── Screens and field ────────────────────────────────────────────────────
  {
    moves: ['Reflect', 'Light Screen', 'Mist'],
    gens: [1, 2],
    rules: { 1: 'A volatile on the user, lasts until it switches out', 2: 'A side condition for 5 turns' },
  },
  {
    moves: ['Spikes'],
    gens: [2, 3],
    rules: { 2: 'One layer (1/8)', 3: 'Up to three layers (1/8, 1/6, 1/4)' },
  },
  {
    moves: ['Protect', 'Detect', 'Endure'],
    gens: [2, 3],
    rules: { 2: 'Priority +2; consecutive use out of 255', 3: 'Priority +3; consecutive use halves the chance' },
  },
  {
    moves: ['Vital Throw'],
    gens: [2, 3],
    rules: { 2: 'Never misses, priority 0', 3: 'Never misses, priority −1' },
  },

  // ─── Other formulas ───────────────────────────────────────────────────────
  {
    moves: ['Rest'],
    gens: [1, 2],
    rules: { 1: 'Sleeps 2 turns', 2: 'Sleeps 3 turns' },
  },
  {
    moves: ['Conversion'],
    gens: [1, 2],
    rules: { 1: "Copies the target's types", 2: 'Becomes the type of one of its moves' },
  },
  {
    moves: ['Pay Day'],
    gens: [1, 3],
    rules: { 1: 'Level × 2 coins (Gen 2 too)', 3: 'Level × 5 coins' },
  },
  {
    moves: ['Psywave'],
    gens: [1, 3],
    rules: { 1: '1 to 1.5 × level − 1 (Gen 2 too)', 3: 'Level × (50–150)%' },
  },
  {
    moves: ['Fissure', 'Horn Drill', 'Guillotine'],
    gens: [1, 2, 3],
    rules: { 1: 'Fails against a faster target', 2: 'Fails against a higher level target', 3: 'Fails against a higher level target or Sturdy' },
  },
  {
    moves: ['Morning Sun', 'Synthesis', 'Moonlight'],
    gens: [2, 3],
    rules: { 2: 'Sun: full HP; rain / sandstorm: 1/4', 3: 'Sun: 2/3; other weather: 1/4' },
  },
  {
    moves: ['Substitute'],
    gens: [1, 2],
    rules: {
      1: 'Costs maxHP/4 (no minimum) and fails only below that: at exactly 1/4 the user faints. Stops only poison, confusion and stat-lowering moves',
      2: 'Costs maxHP/4 (at least 1); fails at 1/4 or less. Stops most status moves aimed at the user',
    },
  },
  {
    moves: ['Hidden Power'],
    gens: [2, 3],
    rules: { 2: 'Type and power from DVs (power 31–70)', 3: 'Type and power from IVs (power 30–70)' },
  },
  {
    moves: ['Dream Eater', 'Absorb', 'Mega Drain', 'Giga Drain', 'Leech Life'],
    gens: [1, 2, 3],
    rules: {
      1: "Hit a Substitute (pokered MoveHitTest's check for them never works)",
      2: 'Misses a Substitute (pokecrystal BattleCommand_CheckHit .DrainSub)',
      3: "Dream Eater: the target wasn't affected; drain moves hit the Substitute and heal by the HP it lost",
    },
  },
  {
    moves: ['Future Sight'],
    gens: [2, 3],
    rules: {
      2: 'Kept per user side; lands first at the end of the turn, before weather: "X was hit by FUTURE SIGHT!"',
      3: 'Kept per target slot; lands after residual damage, before Perish Song: "X took the FUTURE SIGHT attack!"',
    },
  },
];
