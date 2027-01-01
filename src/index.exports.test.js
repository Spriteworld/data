import * as data from './index.js';

// The public surface that battle and character import. Trim this list
// only together with the consumer code that stops using a name.
const CONSUMED = [
  'EVOLUTION_METHOD', 'getEvolutions', 'getLevelUpEvolution', 'getItemEvolution', 'isEvolutionItem', 'GAMES', 'GENDERS', 'GROWTH', 'NATURES', 'STATS',
  'STATUS', 'WEATHER', 'EXPERIENCE_TABLES', 'RNG', 'Abilities', 'Pokedex', 'Moves', 'calcStat', 'GEN_3',
  'PHYSICAL_TYPES_GEN1_3', 'getLevelUpMoves', 'isHmMove', 'Items', 'BaseItem', 'ITEM_IDS', 'itemIdFromName',
  'getHeldItem', 'getBattleItemEffect', 'battleItemOutcome', 'battleItemFails', 'bagItemName', 'getBall', 'ballIds',
  'normalizeItemId', 'holdEffectOf', 'heldItemName', 'heldItemRunsOn', 'applyHeldItem', 'restoredHp', 'buildStoredMon',
  'buildMovePool', 'getMoveMaxPP', 'resolveSpecies', 'getSpeciesDisplayName', 'isShiny', 'NATURE_ORDER',
  'toStoredMove', 'maxPp', 'applyVitamin', 'applyPpUp', 'VITAMIN_STATS', 'hadPokerus', 'pokerusState',
  'givePokerusRandomly', 'blackoutMoneyLoss', 'spreadPokerus', 'pokerusDayTick', 'generationForGame', 'storedStats', 'calcStats', 'gen12Dvs',
  'Mechanics', 'calcMoveDamage', 'rollDamageRandom', 'applyDamageRandom', 'getMoveDef', 'getAllMoveDefs',
  'normalizeMoveKey', 'hiddenPowerOf', 'userMoveType', 'GEN_DIFFERENCES', 'substituteBlock', 'MOVE_TARGET', 'MOVE_FLAG', 'hasFlag', 'applyMoveAttrs',
  'PROTECT_STREAK', 'metronomeMoves', 'escapeBlocker', 'VOLATILE', 'SIDE_CONDITION', 'BATTLE_TERRAIN',
  'FORMAT_LAYOUT', 'formatLayout', 'SIDE', 'battlerIndexOf', 'sideOfIndex', 'slotOfIndex', 'positionOf', 'compareFieldIndex',
  'isAdjacentIndex', 'getBattleSpecies', 'getSpeciesPassive', 'createDex', 'DEX_HABITATS',
];

describe('package exports', () => {
  test.each(CONSUMED)('%s is exported', k => {
    expect(data[k]).toBeDefined();
  });
  test('Moves namespace keeps the per-game movedex', () => {
    expect(typeof data.Moves.getMovesByGameId).toBe('function');
    expect(typeof data.Moves.getAllMoves).toBe('function');
  });
  test('Mechanics keeps the battle feature table', () => {
    expect(data.Mechanics.BATTLE_FEATURES).toBeDefined();
  });
});
