import { GEN_3, PHYSICAL_TYPES_GEN1_3 } from './pokedex/generations.js';
import { EVOLUTION_METHOD } from './evolution';
import { getEvolutions, getLevelUpEvolution, getItemEvolution, getTradeEvolution, isEvolutionItem, abilitySlotOf, evolvedAbility, outgrownAbility } from './pokemon/evolutions/index.js';
import * as GAMES from './games';
import { GENDERS } from './genders';
import { STATS } from './stats';
import { STATUS } from './status';
import { WEATHER } from './weather';

import {
  GROWTH, NATURES, EXPERIENCE_TABLES,
  calcStat,
  buildStoredMon, buildMovePool, resolveSpecies, getMoveMaxPP,
  getSpeciesDisplayName,
  isShiny, NATURE_ORDER, toStoredMove, maxPp, applyVitamin, applyPpUp, VITAMIN_STATS,
  storedStats, calcStats, gen12Dvs,
} from './pokemon';
import { RNG } from './utilities/rng.js';
import * as Abilities from './abilities';
import { Pokedex } from './pokedex/pokedex.js';
import * as Moves from './moves';
import { getLevelUpMoves } from './learnsets/levelUp/index.js';
import { getMachineLearnset, canLearnMachine, machineMove } from './learnsets/machines/index.js';
import { getTutorLearnset, canLearnFromTutor } from './learnsets/tutors/index.js';
import { getEggMoves } from './learnsets/eggMoves/index.js';
import { isHmMove } from './moves/hmMoves.js';
import Items, { BaseItem, ITEM_IDS, itemIdFromName, ITEM_CATALOG_GEN3, catalogItem, catalogItems } from './items/index.js';
import { getBattleItemEffect, battleItemOutcome, battleItemFails, bagItemName } from './items/battle/battleEffects.js';
import { getBall, ballIds } from './items/battle/balls.js';
import { rollWildHeldItem } from './items/wild/index.js';
import { getHeldItem, normalizeItemId, holdEffectOf, heldItemName, heldItemRunsOn, applyHeldItem, restoredHp } from './items/held/index.js';
import * as Mechanics from './mechanics/index.js';
import { generationForGame } from './pokedex/utilities/games.js';
import { hadPokerus, pokerusState, givePokerusRandomly, spreadPokerus, pokerusDayTick } from './mechanics/pokerus.js';
import { blackoutMoneyLoss } from './mechanics/blackout.js';
import { calcMoveDamage, rollDamageRandom, applyDamageRandom } from './pokemon/utilities/calcDamage.js';
import { getMoveDef, getAllMoveDefs, normalizeMoveKey } from './moves/moveDefs.js';
import { hiddenPowerOf } from './moves/hiddenPowerOf.js';
import { userMoveType } from './moves/attrs/gen9Effects.js';
import { GEN_DIFFERENCES } from './moves/genDifferences.js';
import { passesSubstitute, substituteBlock } from './moves/substitute.js';
import { MOVE_TARGET } from './moves/targets.js';
import { MOVE_FLAG, hasFlag } from './moves/flags.js';
import { applyMoveAttrs, PROTECT_STREAK, metronomeMoves, escapeBlocker } from './moves/attrs/index.js';
import { VOLATILE } from './volatile.js';
import { SIDE_CONDITION } from './sideConditions.js';
import { FIELD_CONDITION, TERRAINS } from './fieldConditions.js';
import { BATTLE_TERRAIN } from './terrain.js';
import {
  FORMAT_LAYOUT, formatLayout, SIDE,
  battlerIndexOf, sideOfIndex, slotOfIndex, positionOf, compareFieldIndex, isAdjacentIndex,
} from './battleEnums.js';
import { getBattleSpecies } from './pokedex/battleSpecies.js';
import { getSpeciesPassive } from './pokedex/passives.js';
import { createDex } from './dex/dex.js';
import { findForme, formeArt } from './dex/formeLookup.js';
import { DEX_HABITATS } from './dex/dexHabitats.js';

export {
  EVOLUTION_METHOD,
  getEvolutions,
  getLevelUpEvolution,
  getItemEvolution,
  getTradeEvolution,
  isEvolutionItem,
  GAMES,
  GENDERS,
  GROWTH,
  NATURES,
  STATS,
  STATUS,
  WEATHER,
  EXPERIENCE_TABLES,

  RNG,
  Abilities,
  Pokedex,
  Moves,

  calcStat,

  GEN_3,
  PHYSICAL_TYPES_GEN1_3,

  getLevelUpMoves,
  getMachineLearnset,
  canLearnMachine,
  machineMove,
  getTutorLearnset,
  canLearnFromTutor,
  getEggMoves,
  isHmMove,

  Items,
  BaseItem,
  ITEM_IDS,
  itemIdFromName,
  ITEM_CATALOG_GEN3,
  catalogItem,
  catalogItems,
  getHeldItem,
  rollWildHeldItem,
  restoredHp,
  getBattleItemEffect,
  battleItemOutcome,
  battleItemFails,
  bagItemName,
  getBall,
  ballIds,
  normalizeItemId,
  holdEffectOf,
  heldItemName,
  heldItemRunsOn,
  applyHeldItem,

  buildStoredMon,
  buildMovePool,
  getMoveMaxPP,
  resolveSpecies,
  getSpeciesDisplayName,
  isShiny,
  NATURE_ORDER,
  toStoredMove,
  maxPp,
  applyVitamin,
  applyPpUp,
  VITAMIN_STATS,
  hadPokerus,
  pokerusState,
  givePokerusRandomly,
  blackoutMoneyLoss,
  spreadPokerus,
  pokerusDayTick,
  generationForGame,
  storedStats,
  calcStats,
  gen12Dvs,

  Mechanics,
  calcMoveDamage,
  rollDamageRandom,
  applyDamageRandom,
  getMoveDef,
  getAllMoveDefs,
  normalizeMoveKey,
  hiddenPowerOf,
  userMoveType,
  GEN_DIFFERENCES,
  passesSubstitute,
  substituteBlock,
  MOVE_TARGET,
  MOVE_FLAG,
  hasFlag,
  applyMoveAttrs,
  PROTECT_STREAK,
  metronomeMoves,
  escapeBlocker,
  VOLATILE,
  SIDE_CONDITION,
  FIELD_CONDITION,
  TERRAINS,
  BATTLE_TERRAIN,
  FORMAT_LAYOUT,
  formatLayout,
  SIDE,
  battlerIndexOf,
  sideOfIndex,
  slotOfIndex,
  positionOf,
  compareFieldIndex,
  isAdjacentIndex,
  getBattleSpecies,
  getSpeciesPassive,
  createDex,
  findForme,
  formeArt,
  abilitySlotOf,
  evolvedAbility,
  outgrownAbility,
  DEX_HABITATS,
};
export { SNOWED_IN as BIKE_SNOWED_IN } from './items/Bicycle.js';
