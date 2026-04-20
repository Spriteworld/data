import { COLORS } from './colors';
import { GENERATIONS, GENERATION_RANGES, GEN_1, GEN_2, GEN_3, GEN_4, GEN_5, GEN_6 } from './generations';
import { EVOLUTION_METHOD, Evolution } from './evolution';
import { GEN_1_EVOLUTIONS, GEN_2_EVOLUTIONS, GEN_3_EVOLUTIONS } from './pokemon/evolutions/index.js';
import { FORMS } from './forms';
import * as GAMES from './games';
import { GENDERS } from './genders';
import { STATS } from './stats';
import { STATUS } from './status';
import { WEATHER } from './weather';

import * as TYPES from './types/definitions';
import {
  GROWTH, NATURES, EXPERIENCE_TABLES,

  BasePokemon, CalcDamage,
  calcLevel, calcStat, calcEscape,

  buildMon, buildMovePool, buildMovesFromLearnset, resolveSpecies,
  STAT_KEYS, NATURE_LIST,
  getSpeciesDisplayName,
} from './pokemon';
import * as Utilities from './utilities';
import { RNG } from './utilities/rng.js';
import { parseTeam, parsePokemon } from './utilities/showdown.js';
import * as Abilities from './abilities';
import { Pokedex, getPokedexByGameId, getPokedexByGeneration } from './pokedex/index.js';
import * as Moves from './moves';
import { FRLG_LEARNSETS } from './learnsets/frlg.js';
import { RBY_LEARNSETS } from './learnsets/rby.js';
import { GSC_LEARNSETS } from './learnsets/gsc.js';
import { calcTypeEffectiveness } from './types';
import Items, { BaseItem } from './items/index.js';

export {
  COLORS,
  EVOLUTION_METHOD,
  Evolution,
  GEN_1_EVOLUTIONS,
  GEN_2_EVOLUTIONS,
  GEN_3_EVOLUTIONS,
  FORMS,
  GAMES,
  GENDERS,
  GROWTH,
  NATURES,
  STATS,
  STATUS,
  WEATHER,
  EXPERIENCE_TABLES,
  TYPES,

  BasePokemon,
  Utilities,
  RNG,
  Abilities,
  Pokedex, 
  Moves,

  CalcDamage,
  calcLevel,
  calcEscape,
  calcStat,
  calcTypeEffectiveness,

  GENERATIONS,
  GENERATION_RANGES,
  GEN_1,
  GEN_2,
  GEN_3,
  GEN_4,
  GEN_5,
  GEN_6,

  getPokedexByGameId,
  getPokedexByGeneration,

  FRLG_LEARNSETS,
  RBY_LEARNSETS,
  GSC_LEARNSETS,

  Items,
  BaseItem,

  parseTeam,
  parsePokemon,

  buildMon,
  buildMovePool,
  buildMovesFromLearnset,
  resolveSpecies,
  STAT_KEYS,
  NATURE_LIST,
  getSpeciesDisplayName,
};
