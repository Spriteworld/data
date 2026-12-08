import * as definitions from './definitions';
import { chartFromMatchups } from './chartFromMatchups.js';

export const TYPES = {
  [definitions.NORMAL]: definitions.NORMAL,
  [definitions.FIRE]: definitions.FIRE,
  [definitions.WATER]: definitions.WATER,
  [definitions.ELECTRIC]: definitions.ELECTRIC,
  [definitions.GRASS]: definitions.GRASS,
  [definitions.ICE]: definitions.ICE,
  [definitions.FIGHTING]: definitions.FIGHTING,
  [definitions.POISON]: definitions.POISON,
  [definitions.GROUND]: definitions.GROUND,
  [definitions.FLYING]: definitions.FLYING,
  [definitions.PSYCHIC]: definitions.PSYCHIC,
  [definitions.BUG]: definitions.BUG,
  [definitions.ROCK]: definitions.ROCK,
  [definitions.GHOST]: definitions.GHOST,
  [definitions.DRAGON]: definitions.DRAGON
};

// <generated> by scripts/gen-type-matchups.mjs from pokered data/types/type_matchups.asm — do not edit by hand.
/** Type matchups in the order the game applies them: [attackingType, defendingType, multiplier×10]. */
export const MATCHUPS = [
  ['WATER', 'FIRE', 20],
  ['FIRE', 'GRASS', 20],
  ['FIRE', 'ICE', 20],
  ['GRASS', 'WATER', 20],
  ['ELECTRIC', 'WATER', 20],
  ['WATER', 'ROCK', 20],
  ['GROUND', 'FLYING', 0],
  ['WATER', 'WATER', 5],
  ['FIRE', 'FIRE', 5],
  ['ELECTRIC', 'ELECTRIC', 5],
  ['ICE', 'ICE', 5],
  ['GRASS', 'GRASS', 5],
  ['PSYCHIC', 'PSYCHIC', 5],
  ['FIRE', 'WATER', 5],
  ['GRASS', 'FIRE', 5],
  ['WATER', 'GRASS', 5],
  ['ELECTRIC', 'GRASS', 5],
  ['NORMAL', 'ROCK', 5],
  ['NORMAL', 'GHOST', 0],
  ['GHOST', 'GHOST', 20],
  ['FIRE', 'BUG', 20],
  ['FIRE', 'ROCK', 5],
  ['WATER', 'GROUND', 20],
  ['ELECTRIC', 'GROUND', 0],
  ['ELECTRIC', 'FLYING', 20],
  ['GRASS', 'GROUND', 20],
  ['GRASS', 'BUG', 5],
  ['GRASS', 'POISON', 5],
  ['GRASS', 'ROCK', 20],
  ['GRASS', 'FLYING', 5],
  ['ICE', 'WATER', 5],
  ['ICE', 'GRASS', 20],
  ['ICE', 'GROUND', 20],
  ['ICE', 'FLYING', 20],
  ['FIGHTING', 'NORMAL', 20],
  ['FIGHTING', 'POISON', 5],
  ['FIGHTING', 'FLYING', 5],
  ['FIGHTING', 'PSYCHIC', 5],
  ['FIGHTING', 'BUG', 5],
  ['FIGHTING', 'ROCK', 20],
  ['FIGHTING', 'ICE', 20],
  ['FIGHTING', 'GHOST', 0],
  ['POISON', 'GRASS', 20],
  ['POISON', 'POISON', 5],
  ['POISON', 'GROUND', 5],
  ['POISON', 'BUG', 20],
  ['POISON', 'ROCK', 5],
  ['POISON', 'GHOST', 5],
  ['GROUND', 'FIRE', 20],
  ['GROUND', 'ELECTRIC', 20],
  ['GROUND', 'GRASS', 5],
  ['GROUND', 'BUG', 5],
  ['GROUND', 'ROCK', 20],
  ['GROUND', 'POISON', 20],
  ['FLYING', 'ELECTRIC', 5],
  ['FLYING', 'FIGHTING', 20],
  ['FLYING', 'BUG', 20],
  ['FLYING', 'GRASS', 20],
  ['FLYING', 'ROCK', 5],
  ['PSYCHIC', 'FIGHTING', 20],
  ['PSYCHIC', 'POISON', 20],
  ['BUG', 'FIRE', 5],
  ['BUG', 'GRASS', 20],
  ['BUG', 'FIGHTING', 5],
  ['BUG', 'FLYING', 5],
  ['BUG', 'PSYCHIC', 20],
  ['BUG', 'GHOST', 5],
  ['BUG', 'POISON', 20],
  ['ROCK', 'FIRE', 20],
  ['ROCK', 'FIGHTING', 5],
  ['ROCK', 'GROUND', 5],
  ['ROCK', 'FLYING', 20],
  ['ROCK', 'BUG', 20],
  ['ROCK', 'ICE', 20],
  ['GHOST', 'NORMAL', 0],
  ['GHOST', 'PSYCHIC', 0],
  ['FIRE', 'DRAGON', 5],
  ['WATER', 'DRAGON', 5],
  ['ELECTRIC', 'DRAGON', 5],
  ['GRASS', 'DRAGON', 5],
  ['ICE', 'DRAGON', 20],
  ['DRAGON', 'DRAGON', 20],
];

/** Index of the first row ignored under Foresight (rows.length when none). */
export const FORESIGHT_INDEX = 82;
// </generated>

const chart = chartFromMatchups(TYPES, MATCHUPS);

// [TYPE] has no effect on [TYPE(S)] (x0)
export const IMMUNITY = chart.IMMUNITY;
// [TYPE] is not very effective against [TYPE(S)] (x0.5)
export const RESIST = chart.RESIST;
// [TYPE] is super effective against [TYPE(S)] (x2)
export const STRENGTH = chart.STRENGTH;
