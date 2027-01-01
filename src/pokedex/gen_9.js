import * as TYPES from '../types/definitions.js';
import { STATS } from '../stats.js';
import { GENDERS } from '../genders.js';
import { GROWTH } from '../pokemon/experience/growth.js';

export const POKEDEX = {
  BULBASAUR: {
    nat_dex_id: 1,
    species: 'bulbasaur',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 49,
      [STATS.DEFENSE]: 49,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  IVYSAUR: {
    nat_dex_id: 2,
    species: 'ivysaur',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 62,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  VENUSAUR: {
    nat_dex_id: 3,
    species: 'venusaur',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 83,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  CHARMANDER: {
    nat_dex_id: 4,
    species: 'charmander',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 39,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 43,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
  },
  CHARMELEON: {
    nat_dex_id: 5,
    species: 'charmeleon',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
  },
  CHARIZARD: {
    nat_dex_id: 6,
    species: 'charizard',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 84,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 109,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
  },
  SQUIRTLE: {
    nat_dex_id: 7,
    species: 'squirtle',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 64,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  WARTORTLE: {
    nat_dex_id: 8,
    species: 'wartortle',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  BLASTOISE: {
    nat_dex_id: 9,
    species: 'blastoise',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 79,
      [STATS.ATTACK]: 83,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 78,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  CATERPIE: {
    nat_dex_id: 10,
    species: 'caterpie',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  METAPOD: {
    nat_dex_id: 11,
    species: 'metapod',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
  },
  BUTTERFREE: {
    nat_dex_id: 12,
    species: 'butterfree',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
  },
  WEEDLE: {
    nat_dex_id: 13,
    species: 'weedle',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  KAKUNA: {
    nat_dex_id: 14,
    species: 'kakuna',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
  },
  BEEDRILL: {
    nat_dex_id: 15,
    species: 'beedrill',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  PIDGEY: {
    nat_dex_id: 16,
    species: 'pidgey',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 56,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
  },
  PIDGEOTTO: {
    nat_dex_id: 17,
    species: 'pidgeotto',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 63,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 71,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
  },
  PIDGEOT: {
    nat_dex_id: 18,
    species: 'pidgeot',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 83,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
  },
  RATTATA: {
    nat_dex_id: 19,
    species: 'rattata',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 56,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  RATICATE: {
    nat_dex_id: 20,
    species: 'raticate',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 81,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  SPEAROW: {
    nat_dex_id: 21,
    species: 'spearow',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 31,
      [STATS.SPECIAL_DEFENSE]: 31,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  FEAROW: {
    nat_dex_id: 22,
    species: 'fearow',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 61,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  EKANS: {
    nat_dex_id: 23,
    species: 'ekans',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 44,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 54,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  ARBOK: {
    nat_dex_id: 24,
    species: 'arbok',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 69,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  PIKACHU: {
    nat_dex_id: 25,
    species: 'pikachu',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
  },
  RAICHU: {
    nat_dex_id: 26,
    species: 'raichu',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
  },
  SANDSHREW: {
    nat_dex_id: 27,
    species: 'sandshrew',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'SAND_RUSH',
      },
    ],
  },
  SANDSLASH: {
    nat_dex_id: 28,
    species: 'sandslash',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'SAND_RUSH',
      },
    ],
  },
  NIDORAN_F: {
    nat_dex_id: 29,
    species: 'nidoran_f',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 47,
      [STATS.DEFENSE]: 52,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 41,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    displayName: 'Nidoran♀',
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
  },
  NIDORINA: {
    nat_dex_id: 30,
    species: 'nidorina',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 62,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 56,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  NIDOQUEEN: {
    nat_dex_id: 31,
    species: 'nidoqueen',
    types: [TYPES.POISON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 87,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 76,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  NIDORAN_M: {
    nat_dex_id: 32,
    species: 'nidoran_m',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 46,
      [STATS.ATTACK]: 57,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    displayName: 'Nidoran♂',
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
  },
  NIDORINO: {
    nat_dex_id: 33,
    species: 'nidorino',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 57,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  NIDOKING: {
    nat_dex_id: 34,
    species: 'nidoking',
    types: [TYPES.POISON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 81,
      [STATS.ATTACK]: 102,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  CLEFAIRY: {
    nat_dex_id: 35,
    species: 'clefairy',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  CLEFABLE: {
    nat_dex_id: 36,
    species: 'clefable',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 73,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
  },
  VULPIX: {
    nat_dex_id: 37,
    species: 'vulpix',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 41,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'DROUGHT',
      },
    ],
  },
  NINETALES: {
    nat_dex_id: 38,
    species: 'ninetales',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 73,
      [STATS.ATTACK]: 76,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'DROUGHT',
      },
    ],
  },
  JIGGLYPUFF: {
    nat_dex_id: 39,
    species: 'jigglypuff',
    types: [TYPES.NORMAL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  WIGGLYTUFF: {
    nat_dex_id: 40,
    species: 'wigglytuff',
    types: [TYPES.NORMAL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 140,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  ZUBAT: {
    nat_dex_id: 41,
    species: 'zubat',
    types: [TYPES.POISON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  GOLBAT: {
    nat_dex_id: 42,
    species: 'golbat',
    types: [TYPES.POISON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  ODDISH: {
    nat_dex_id: 43,
    species: 'oddish',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  GLOOM: {
    nat_dex_id: 44,
    species: 'gloom',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'STENCH',
      },
    ],
  },
  VILEPLUME: {
    nat_dex_id: 45,
    species: 'vileplume',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'EFFECT_SPORE',
      },
    ],
  },
  PARAS: {
    nat_dex_id: 46,
    species: 'paras',
    types: [TYPES.BUG, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  PARASECT: {
    nat_dex_id: 47,
    species: 'parasect',
    types: [TYPES.BUG, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  VENONAT: {
    nat_dex_id: 48,
    species: 'venonat',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  VENOMOTH: {
    nat_dex_id: 49,
    species: 'venomoth',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
  },
  DIGLETT: {
    nat_dex_id: 50,
    species: 'diglett',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 10,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 25,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: false,
        name: 'ARENA_TRAP',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  DUGTRIO: {
    nat_dex_id: 51,
    species: 'dugtrio',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: false,
        name: 'ARENA_TRAP',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  MEOWTH: {
    nat_dex_id: 52,
    species: 'meowth',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  PERSIAN: {
    nat_dex_id: 53,
    species: 'persian',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  PSYDUCK: {
    nat_dex_id: 54,
    species: 'psyduck',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'CLOUD_NINE',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  GOLDUCK: {
    nat_dex_id: 55,
    species: 'golduck',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'CLOUD_NINE',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  MANKEY: {
    nat_dex_id: 56,
    species: 'mankey',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: false,
        name: 'ANGER_POINT',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  PRIMEAPE: {
    nat_dex_id: 57,
    species: 'primeape',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: false,
        name: 'ANGER_POINT',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  GROWLITHE: {
    nat_dex_id: 58,
    species: 'growlithe',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
  },
  ARCANINE: {
    nat_dex_id: 59,
    species: 'arcanine',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
  },
  POLIWAG: {
    nat_dex_id: 60,
    species: 'poliwag',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  POLIWHIRL: {
    nat_dex_id: 61,
    species: 'poliwhirl',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  POLIWRATH: {
    nat_dex_id: 62,
    species: 'poliwrath',
    types: [TYPES.WATER, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  ABRA: {
    nat_dex_id: 63,
    species: 'abra',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 25,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 15,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MAGIC_GUARD',
      },
    ],
  },
  KADABRA: {
    nat_dex_id: 64,
    species: 'kadabra',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MAGIC_GUARD',
      },
    ],
  },
  ALAKAZAM: {
    nat_dex_id: 65,
    species: 'alakazam',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MAGIC_GUARD',
      },
    ],
  },
  MACHOP: {
    nat_dex_id: 66,
    species: 'machop',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'NO_GUARD',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  MACHOKE: {
    nat_dex_id: 67,
    species: 'machoke',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'NO_GUARD',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  MACHAMP: {
    nat_dex_id: 68,
    species: 'machamp',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'NO_GUARD',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  BELLSPROUT: {
    nat_dex_id: 69,
    species: 'bellsprout',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  WEEPINBELL: {
    nat_dex_id: 70,
    species: 'weepinbell',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  VICTREEBEL: {
    nat_dex_id: 71,
    species: 'victreebel',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  TENTACOOL: {
    nat_dex_id: 72,
    species: 'tentacool',
    types: [TYPES.WATER, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  TENTACRUEL: {
    nat_dex_id: 73,
    species: 'tentacruel',
    types: [TYPES.WATER, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  GEODUDE: {
    nat_dex_id: 74,
    species: 'geodude',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  GRAVELER: {
    nat_dex_id: 75,
    species: 'graveler',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  GOLEM: {
    nat_dex_id: 76,
    species: 'golem',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  PONYTA: {
    nat_dex_id: 77,
    species: 'ponyta',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
  },
  RAPIDASH: {
    nat_dex_id: 78,
    species: 'rapidash',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
  },
  SLOWPOKE: {
    nat_dex_id: 79,
    species: 'slowpoke',
    types: [TYPES.WATER, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  SLOWBRO: {
    nat_dex_id: 80,
    species: 'slowbro',
    types: [TYPES.WATER, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  MAGNEMITE: {
    nat_dex_id: 81,
    species: 'magnemite',
    types: [TYPES.ELECTRIC, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 25,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  MAGNETON: {
    nat_dex_id: 82,
    species: 'magneton',
    types: [TYPES.ELECTRIC, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  FARFETCHD: {
    nat_dex_id: 83,
    species: 'farfetchd',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 62,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    displayName: 'Farfetch\'d',
  },
  DODUO: {
    nat_dex_id: 84,
    species: 'doduo',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'TANGLED_FEET',
      },
    ],
  },
  DODRIO: {
    nat_dex_id: 85,
    species: 'dodrio',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'TANGLED_FEET',
      },
    ],
  },
  SEEL: {
    nat_dex_id: 86,
    species: 'seel',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
  },
  DEWGONG: {
    nat_dex_id: 87,
    species: 'dewgong',
    types: [TYPES.WATER, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
  },
  GRIMER: {
    nat_dex_id: 88,
    species: 'grimer',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
  },
  MUK: {
    nat_dex_id: 89,
    species: 'muk',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
  },
  SHELLDER: {
    nat_dex_id: 90,
    species: 'shellder',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  CLOYSTER: {
    nat_dex_id: 91,
    species: 'cloyster',
    types: [TYPES.WATER, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 180,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  GASTLY: {
    nat_dex_id: 92,
    species: 'gastly',
    types: [TYPES.GHOST, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  HAUNTER: {
    nat_dex_id: 93,
    species: 'haunter',
    types: [TYPES.GHOST, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  GENGAR: {
    nat_dex_id: 94,
    species: 'gengar',
    types: [TYPES.GHOST, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'CURSED_BODY',
      },
    ],
  },
  ONIX: {
    nat_dex_id: 95,
    species: 'onix',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 160,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  DROWZEE: {
    nat_dex_id: 96,
    species: 'drowzee',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 43,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  HYPNO: {
    nat_dex_id: 97,
    species: 'hypno',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 73,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 67,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  KRABBY: {
    nat_dex_id: 98,
    species: 'krabby',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  KINGLER: {
    nat_dex_id: 99,
    species: 'kingler',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  VOLTORB: {
    nat_dex_id: 100,
    species: 'voltorb',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
  },
  ELECTRODE: {
    nat_dex_id: 101,
    species: 'electrode',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 150,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
  },
  EXEGGCUTE: {
    nat_dex_id: 102,
    species: 'exeggcute',
    types: [TYPES.GRASS, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
  },
  EXEGGUTOR: {
    nat_dex_id: 103,
    species: 'exeggutor',
    types: [TYPES.GRASS, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
  },
  CUBONE: {
    nat_dex_id: 104,
    species: 'cubone',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: true,
        name: 'BATTLE_ARMOR',
      },
    ],
  },
  MAROWAK: {
    nat_dex_id: 105,
    species: 'marowak',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: true,
        name: 'BATTLE_ARMOR',
      },
    ],
  },
  HITMONLEE: {
    nat_dex_id: 106,
    species: 'hitmonlee',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 87,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: false,
        name: 'RECKLESS',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  HITMONCHAN: {
    nat_dex_id: 107,
    species: 'hitmonchan',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 79,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 76,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  LICKITUNG: {
    nat_dex_id: 108,
    species: 'lickitung',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
  },
  KOFFING: {
    nat_dex_id: 109,
    species: 'koffing',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
      {
        hidden: false,
        name: 'NEUTRALIZING_GAS',
      },
      {
        hidden: true,
        name: 'STENCH',
      },
    ],
  },
  WEEZING: {
    nat_dex_id: 110,
    species: 'weezing',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
      {
        hidden: false,
        name: 'NEUTRALIZING_GAS',
      },
      {
        hidden: true,
        name: 'STENCH',
      },
    ],
  },
  RHYHORN: {
    nat_dex_id: 111,
    species: 'rhyhorn',
    types: [TYPES.GROUND, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  RHYDON: {
    nat_dex_id: 112,
    species: 'rhydon',
    types: [TYPES.GROUND, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  CHANSEY: {
    nat_dex_id: 113,
    species: 'chansey',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 250,
      [STATS.ATTACK]: 5,
      [STATS.DEFENSE]: 5,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: true,
        name: 'HEALER',
      },
    ],
  },
  TANGELA: {
    nat_dex_id: 114,
    species: 'tangela',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  KANGASKHAN: {
    nat_dex_id: 115,
    species: 'kangaskhan',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: false,
        name: 'SCRAPPY',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  HORSEA: {
    nat_dex_id: 116,
    species: 'horsea',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  SEADRA: {
    nat_dex_id: 117,
    species: 'seadra',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  GOLDEEN: {
    nat_dex_id: 118,
    species: 'goldeen',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 67,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 63,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
  },
  SEAKING: {
    nat_dex_id: 119,
    species: 'seaking',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
  },
  STARYU: {
    nat_dex_id: 120,
    species: 'staryu',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  STARMIE: {
    nat_dex_id: 121,
    species: 'starmie',
    types: [TYPES.WATER, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  MR_MIME: {
    nat_dex_id: 122,
    species: 'mr_mime',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: false,
        name: 'FILTER',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    displayName: 'Mr. Mime',
  },
  SCYTHER: {
    nat_dex_id: 123,
    species: 'scyther',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  JYNX: {
    nat_dex_id: 124,
    species: 'jynx',
    types: [TYPES.ICE, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'DRY_SKIN',
      },
    ],
  },
  ELECTABUZZ: {
    nat_dex_id: 125,
    species: 'electabuzz',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 83,
      [STATS.DEFENSE]: 57,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  MAGMAR: {
    nat_dex_id: 126,
    species: 'magmar',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 57,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 93,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  PINSIR: {
    nat_dex_id: 127,
    species: 'pinsir',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  TAUROS: {
    nat_dex_id: 128,
    species: 'tauros',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'ANGER_POINT',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  MAGIKARP: {
    nat_dex_id: 129,
    species: 'magikarp',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 20,
      [STATS.ATTACK]: 10,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 15,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  GYARADOS: {
    nat_dex_id: 130,
    species: 'gyarados',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 79,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 81,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  LAPRAS: {
    nat_dex_id: 131,
    species: 'lapras',
    types: [TYPES.WATER, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 130,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  DITTO: {
    nat_dex_id: 132,
    species: 'ditto',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 48,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'IMPOSTER',
      },
    ],
  },
  EEVEE: {
    nat_dex_id: 133,
    species: 'eevee',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'ADAPTABILITY',
      },
      {
        hidden: true,
        name: 'ANTICIPATION',
      },
    ],
  },
  VAPOREON: {
    nat_dex_id: 134,
    species: 'vaporeon',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 130,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  JOLTEON: {
    nat_dex_id: 135,
    species: 'jolteon',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
  },
  FLAREON: {
    nat_dex_id: 136,
    species: 'flareon',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'GUTS',
      },
    ],
  },
  PORYGON: {
    nat_dex_id: 137,
    species: 'porygon',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'TRACE',
      },
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  OMANYTE: {
    nat_dex_id: 138,
    species: 'omanyte',
    types: [TYPES.ROCK, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  OMASTAR: {
    nat_dex_id: 139,
    species: 'omastar',
    types: [TYPES.ROCK, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  KABUTO: {
    nat_dex_id: 140,
    species: 'kabuto',
    types: [TYPES.ROCK, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  KABUTOPS: {
    nat_dex_id: 141,
    species: 'kabutops',
    types: [TYPES.ROCK, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  AERODACTYL: {
    nat_dex_id: 142,
    species: 'aerodactyl',
    types: [TYPES.ROCK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  SNORLAX: {
    nat_dex_id: 143,
    species: 'snorlax',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 160,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'IMMUNITY',
      },
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  ARTICUNO: {
    nat_dex_id: 144,
    species: 'articuno',
    types: [TYPES.ICE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 125,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'SNOW_CLOAK',
      },
    ],
  },
  ZAPDOS: {
    nat_dex_id: 145,
    species: 'zapdos',
    types: [TYPES.ELECTRIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'STATIC',
      },
    ],
  },
  MOLTRES: {
    nat_dex_id: 146,
    species: 'moltres',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
  },
  DRATINI: {
    nat_dex_id: 147,
    species: 'dratini',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 41,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'MARVEL_SCALE',
      },
    ],
  },
  DRAGONAIR: {
    nat_dex_id: 148,
    species: 'dragonair',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 84,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'MARVEL_SCALE',
      },
    ],
  },
  DRAGONITE: {
    nat_dex_id: 149,
    species: 'dragonite',
    types: [TYPES.DRAGON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 91,
      [STATS.ATTACK]: 134,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MULTISCALE',
      },
    ],
  },
  MEWTWO: {
    nat_dex_id: 150,
    species: 'mewtwo',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 106,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 154,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  MEW: {
    nat_dex_id: 151,
    species: 'mew',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
    ],
  },
  CHIKORITA: {
    nat_dex_id: 152,
    species: 'chikorita',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 49,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 49,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  BAYLEEF: {
    nat_dex_id: 153,
    species: 'bayleef',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 62,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  MEGANIUM: {
    nat_dex_id: 154,
    species: 'meganium',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  CYNDAQUIL: {
    nat_dex_id: 155,
    species: 'cyndaquil',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 39,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 43,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
  },
  QUILAVA: {
    nat_dex_id: 156,
    species: 'quilava',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
  },
  TYPHLOSION: {
    nat_dex_id: 157,
    species: 'typhlosion',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 84,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 109,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
  },
  TOTODILE: {
    nat_dex_id: 158,
    species: 'totodile',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 64,
      [STATS.SPECIAL_ATTACK]: 44,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  CROCONAW: {
    nat_dex_id: 159,
    species: 'croconaw',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 59,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  FERALIGATR: {
    nat_dex_id: 160,
    species: 'feraligatr',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 79,
      [STATS.SPECIAL_DEFENSE]: 83,
      [STATS.SPEED]: 78,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  SENTRET: {
    nat_dex_id: 161,
    species: 'sentret',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 46,
      [STATS.DEFENSE]: 34,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  FURRET: {
    nat_dex_id: 162,
    species: 'furret',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 76,
      [STATS.DEFENSE]: 64,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  HOOTHOOT: {
    nat_dex_id: 163,
    species: 'hoothoot',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 36,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
  },
  NOCTOWL: {
    nat_dex_id: 164,
    species: 'noctowl',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 86,
      [STATS.SPECIAL_DEFENSE]: 96,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
  },
  LEDYBA: {
    nat_dex_id: 165,
    species: 'ledyba',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  LEDIAN: {
    nat_dex_id: 166,
    species: 'ledian',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  SPINARAK: {
    nat_dex_id: 167,
    species: 'spinarak',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  ARIADOS: {
    nat_dex_id: 168,
    species: 'ariados',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  CROBAT: {
    nat_dex_id: 169,
    species: 'crobat',
    types: [TYPES.POISON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  CHINCHOU: {
    nat_dex_id: 170,
    species: 'chinchou',
    types: [TYPES.WATER, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 38,
      [STATS.DEFENSE]: 38,
      [STATS.SPECIAL_ATTACK]: 56,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 67,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  LANTURN: {
    nat_dex_id: 171,
    species: 'lanturn',
    types: [TYPES.WATER, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 125,
      [STATS.ATTACK]: 58,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 76,
      [STATS.SPECIAL_DEFENSE]: 76,
      [STATS.SPEED]: 67,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  PICHU: {
    nat_dex_id: 172,
    species: 'pichu',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 20,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 15,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
  },
  CLEFFA: {
    nat_dex_id: 173,
    species: 'cleffa',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 28,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  IGGLYBUFF: {
    nat_dex_id: 174,
    species: 'igglybuff',
    types: [TYPES.NORMAL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 15,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  TOGEPI: {
    nat_dex_id: 175,
    species: 'togepi',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: true,
        name: 'SUPER_LUCK',
      },
    ],
  },
  TOGETIC: {
    nat_dex_id: 176,
    species: 'togetic',
    types: [TYPES.FAIRY, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: true,
        name: 'SUPER_LUCK',
      },
    ],
  },
  NATU: {
    nat_dex_id: 177,
    species: 'natu',
    types: [TYPES.PSYCHIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
  },
  XATU: {
    nat_dex_id: 178,
    species: 'xatu',
    types: [TYPES.PSYCHIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
  },
  MAREEP: {
    nat_dex_id: 179,
    species: 'mareep',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'PLUS',
      },
    ],
  },
  FLAAFFY: {
    nat_dex_id: 180,
    species: 'flaaffy',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'PLUS',
      },
    ],
  },
  AMPHAROS: {
    nat_dex_id: 181,
    species: 'ampharos',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'PLUS',
      },
    ],
  },
  BELLOSSOM: {
    nat_dex_id: 182,
    species: 'bellossom',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'HEALER',
      },
    ],
  },
  MARILL: {
    nat_dex_id: 183,
    species: 'marill',
    types: [TYPES.WATER, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HUGE_POWER',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  AZUMARILL: {
    nat_dex_id: 184,
    species: 'azumarill',
    types: [TYPES.WATER, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HUGE_POWER',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  SUDOWOODO: {
    nat_dex_id: 185,
    species: 'sudowoodo',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  POLITOED: {
    nat_dex_id: 186,
    species: 'politoed',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: true,
        name: 'DRIZZLE',
      },
    ],
  },
  HOPPIP: {
    nat_dex_id: 187,
    species: 'hoppip',
    types: [TYPES.GRASS, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  SKIPLOOM: {
    nat_dex_id: 188,
    species: 'skiploom',
    types: [TYPES.GRASS, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  JUMPLUFF: {
    nat_dex_id: 189,
    species: 'jumpluff',
    types: [TYPES.GRASS, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  AIPOM: {
    nat_dex_id: 190,
    species: 'aipom',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
  },
  SUNKERN: {
    nat_dex_id: 191,
    species: 'sunkern',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'SOLAR_POWER',
      },
      {
        hidden: true,
        name: 'EARLY_BIRD',
      },
    ],
  },
  SUNFLORA: {
    nat_dex_id: 192,
    species: 'sunflora',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'SOLAR_POWER',
      },
      {
        hidden: true,
        name: 'EARLY_BIRD',
      },
    ],
  },
  YANMA: {
    nat_dex_id: 193,
    species: 'yanma',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'SPEED_BOOST',
      },
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  WOOPER: {
    nat_dex_id: 194,
    species: 'wooper',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
  },
  QUAGSIRE: {
    nat_dex_id: 195,
    species: 'quagsire',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
  },
  ESPEON: {
    nat_dex_id: 196,
    species: 'espeon',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
  },
  UMBREON: {
    nat_dex_id: 197,
    species: 'umbreon',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  MURKROW: {
    nat_dex_id: 198,
    species: 'murkrow',
    types: [TYPES.DARK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 42,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 42,
      [STATS.SPEED]: 91,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  SLOWKING: {
    nat_dex_id: 199,
    species: 'slowking',
    types: [TYPES.WATER, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  MISDREAVUS: {
    nat_dex_id: 200,
    species: 'misdreavus',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  UNOWN: {
    nat_dex_id: 201,
    species: 'unown',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 72,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  WOBBUFFET: {
    nat_dex_id: 202,
    species: 'wobbuffet',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 190,
      [STATS.ATTACK]: 33,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 33,
      [STATS.SPECIAL_DEFENSE]: 58,
      [STATS.SPEED]: 33,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHADOW_TAG',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  GIRAFARIG: {
    nat_dex_id: 203,
    species: 'girafarig',
    types: [TYPES.NORMAL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  PINECO: {
    nat_dex_id: 204,
    species: 'pineco',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  FORRETRESS: {
    nat_dex_id: 205,
    species: 'forretress',
    types: [TYPES.BUG, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  DUNSPARCE: {
    nat_dex_id: 206,
    species: 'dunsparce',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  GLIGAR: {
    nat_dex_id: 207,
    species: 'gligar',
    types: [TYPES.GROUND, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'IMMUNITY',
      },
    ],
  },
  STEELIX: {
    nat_dex_id: 208,
    species: 'steelix',
    types: [TYPES.STEEL, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 200,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  SNUBBULL: {
    nat_dex_id: 209,
    species: 'snubbull',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  GRANBULL: {
    nat_dex_id: 210,
    species: 'granbull',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  QWILFISH: {
    nat_dex_id: 211,
    species: 'qwilfish',
    types: [TYPES.WATER, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  SCIZOR: {
    nat_dex_id: 212,
    species: 'scizor',
    types: [TYPES.BUG, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
  },
  SHUCKLE: {
    nat_dex_id: 213,
    species: 'shuckle',
    types: [TYPES.BUG, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 20,
      [STATS.ATTACK]: 10,
      [STATS.DEFENSE]: 230,
      [STATS.SPECIAL_ATTACK]: 10,
      [STATS.SPECIAL_DEFENSE]: 230,
      [STATS.SPEED]: 5,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  HERACROSS: {
    nat_dex_id: 214,
    species: 'heracross',
    types: [TYPES.BUG, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  SNEASEL: {
    nat_dex_id: 215,
    species: 'sneasel',
    types: [TYPES.DARK, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  TEDDIURSA: {
    nat_dex_id: 216,
    species: 'teddiursa',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'HONEY_GATHER',
      },
    ],
  },
  URSARING: {
    nat_dex_id: 217,
    species: 'ursaring',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  SLUGMA: {
    nat_dex_id: 218,
    species: 'slugma',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGMA_ARMOR',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  MAGCARGO: {
    nat_dex_id: 219,
    species: 'magcargo',
    types: [TYPES.FIRE, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGMA_ARMOR',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  SWINUB: {
    nat_dex_id: 220,
    species: 'swinub',
    types: [TYPES.ICE, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
  },
  PILOSWINE: {
    nat_dex_id: 221,
    species: 'piloswine',
    types: [TYPES.ICE, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
  },
  CORSOLA: {
    nat_dex_id: 222,
    species: 'corsola',
    types: [TYPES.WATER, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  REMORAID: {
    nat_dex_id: 223,
    species: 'remoraid',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  OCTILLERY: {
    nat_dex_id: 224,
    species: 'octillery',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  DELIBIRD: {
    nat_dex_id: 225,
    species: 'delibird',
    types: [TYPES.ICE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: true,
        name: 'INSOMNIA',
      },
    ],
  },
  MANTINE: {
    nat_dex_id: 226,
    species: 'mantine',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 140,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  SKARMORY: {
    nat_dex_id: 227,
    species: 'skarmory',
    types: [TYPES.STEEL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  HOUNDOUR: {
    nat_dex_id: 228,
    species: 'houndour',
    types: [TYPES.DARK, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  HOUNDOOM: {
    nat_dex_id: 229,
    species: 'houndoom',
    types: [TYPES.DARK, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  KINGDRA: {
    nat_dex_id: 230,
    species: 'kingdra',
    types: [TYPES.WATER, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  PHANPY: {
    nat_dex_id: 231,
    species: 'phanpy',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  DONPHAN: {
    nat_dex_id: 232,
    species: 'donphan',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  PORYGON2: {
    nat_dex_id: 233,
    species: 'porygon2',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TRACE',
      },
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  STANTLER: {
    nat_dex_id: 234,
    species: 'stantler',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 73,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  SMEARGLE: {
    nat_dex_id: 235,
    species: 'smeargle',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  TYROGUE: {
    nat_dex_id: 236,
    species: 'tyrogue',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  HITMONTOP: {
    nat_dex_id: 237,
    species: 'hitmontop',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  SMOOCHUM: {
    nat_dex_id: 238,
    species: 'smoochum',
    types: [TYPES.ICE, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 15,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  ELEKID: {
    nat_dex_id: 239,
    species: 'elekid',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 37,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  MAGBY: {
    nat_dex_id: 240,
    species: 'magby',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 37,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 83,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  MILTANK: {
    nat_dex_id: 241,
    species: 'miltank',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'SCRAPPY',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  BLISSEY: {
    nat_dex_id: 242,
    species: 'blissey',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 255,
      [STATS.ATTACK]: 10,
      [STATS.DEFENSE]: 10,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 135,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: true,
        name: 'HEALER',
      },
    ],
  },
  RAIKOU: {
    nat_dex_id: 243,
    species: 'raikou',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  ENTEI: {
    nat_dex_id: 244,
    species: 'entei',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  SUICUNE: {
    nat_dex_id: 245,
    species: 'suicune',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  LARVITAR: {
    nat_dex_id: 246,
    species: 'larvitar',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 41,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  PUPITAR: {
    nat_dex_id: 247,
    species: 'pupitar',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 84,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 51,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
  },
  TYRANITAR: {
    nat_dex_id: 248,
    species: 'tyranitar',
    types: [TYPES.ROCK, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 134,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 61,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_STREAM',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  LUGIA: {
    nat_dex_id: 249,
    species: 'lugia',
    types: [TYPES.PSYCHIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 106,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 154,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'MULTISCALE',
      },
    ],
  },
  HO_OH: {
    nat_dex_id: 250,
    species: 'ho_oh',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 106,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 154,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    displayName: 'Ho-Oh',
  },
  CELEBI: {
    nat_dex_id: 251,
    species: 'celebi',
    types: [TYPES.PSYCHIC, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
  },
  TREECKO: {
    nat_dex_id: 252,
    species: 'treecko',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  GROVYLE: {
    nat_dex_id: 253,
    species: 'grovyle',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  SCEPTILE: {
    nat_dex_id: 254,
    species: 'sceptile',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  TORCHIC: {
    nat_dex_id: 255,
    species: 'torchic',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  COMBUSKEN: {
    nat_dex_id: 256,
    species: 'combusken',
    types: [TYPES.FIRE, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  BLAZIKEN: {
    nat_dex_id: 257,
    species: 'blaziken',
    types: [TYPES.FIRE, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  MUDKIP: {
    nat_dex_id: 258,
    species: 'mudkip',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  MARSHTOMP: {
    nat_dex_id: 259,
    species: 'marshtomp',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  SWAMPERT: {
    nat_dex_id: 260,
    species: 'swampert',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  POOCHYENA: {
    nat_dex_id: 261,
    species: 'poochyena',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  MIGHTYENA: {
    nat_dex_id: 262,
    species: 'mightyena',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  ZIGZAGOON: {
    nat_dex_id: 263,
    species: 'zigzagoon',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 41,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 41,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
  },
  LINOONE: {
    nat_dex_id: 264,
    species: 'linoone',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 61,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 61,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
  },
  WURMPLE: {
    nat_dex_id: 265,
    species: 'wurmple',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  SILCOON: {
    nat_dex_id: 266,
    species: 'silcoon',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
  },
  BEAUTIFLY: {
    nat_dex_id: 267,
    species: 'beautifly',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'RIVALRY',
      },
    ],
  },
  CASCOON: {
    nat_dex_id: 268,
    species: 'cascoon',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
  },
  DUSTOX: {
    nat_dex_id: 269,
    species: 'dustox',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'COMPOUND_EYES',
      },
    ],
  },
  LOTAD: {
    nat_dex_id: 270,
    species: 'lotad',
    types: [TYPES.WATER, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'RAIN_DISH',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
  },
  LOMBRE: {
    nat_dex_id: 271,
    species: 'lombre',
    types: [TYPES.WATER, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'RAIN_DISH',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
  },
  LUDICOLO: {
    nat_dex_id: 272,
    species: 'ludicolo',
    types: [TYPES.WATER, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'RAIN_DISH',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
  },
  SEEDOT: {
    nat_dex_id: 273,
    species: 'seedot',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  NUZLEAF: {
    nat_dex_id: 274,
    species: 'nuzleaf',
    types: [TYPES.GRASS, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  SHIFTRY: {
    nat_dex_id: 275,
    species: 'shiftry',
    types: [TYPES.GRASS, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'WIND_RIDER',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  TAILLOW: {
    nat_dex_id: 276,
    species: 'taillow',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  SWELLOW: {
    nat_dex_id: 277,
    species: 'swellow',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 125,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  WINGULL: {
    nat_dex_id: 278,
    species: 'wingull',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  PELIPPER: {
    nat_dex_id: 279,
    species: 'pelipper',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'DRIZZLE',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  RALTS: {
    nat_dex_id: 280,
    species: 'ralts',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 28,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 25,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'TRACE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  KIRLIA: {
    nat_dex_id: 281,
    species: 'kirlia',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'TRACE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  GARDEVOIR: {
    nat_dex_id: 282,
    species: 'gardevoir',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'TRACE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  SURSKIT: {
    nat_dex_id: 283,
    species: 'surskit',
    types: [TYPES.BUG, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 32,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 52,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  MASQUERAIN: {
    nat_dex_id: 284,
    species: 'masquerain',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  SHROOMISH: {
    nat_dex_id: 285,
    species: 'shroomish',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: false,
        name: 'POISON_HEAL',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
  },
  BRELOOM: {
    nat_dex_id: 286,
    species: 'breloom',
    types: [TYPES.GRASS, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: false,
        name: 'POISON_HEAL',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  SLAKOTH: {
    nat_dex_id: 287,
    species: 'slakoth',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'TRUANT',
      },
    ],
  },
  VIGOROTH: {
    nat_dex_id: 288,
    species: 'vigoroth',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  SLAKING: {
    nat_dex_id: 289,
    species: 'slaking',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 150,
      [STATS.ATTACK]: 160,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'TRUANT',
      },
    ],
  },
  NINCADA: {
    nat_dex_id: 290,
    species: 'nincada',
    types: [TYPES.BUG, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 31,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  NINJASK: {
    nat_dex_id: 291,
    species: 'ninjask',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 160,
    },
    abilities: [
      {
        hidden: false,
        name: 'SPEED_BOOST',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  SHEDINJA: {
    nat_dex_id: 292,
    species: 'shedinja',
    types: [TYPES.BUG, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 1,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'WONDER_GUARD',
      },
    ],
  },
  WHISMUR: {
    nat_dex_id: 293,
    species: 'whismur',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 64,
      [STATS.ATTACK]: 51,
      [STATS.DEFENSE]: 23,
      [STATS.SPECIAL_ATTACK]: 51,
      [STATS.SPECIAL_DEFENSE]: 23,
      [STATS.SPEED]: 28,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  LOUDRED: {
    nat_dex_id: 294,
    species: 'loudred',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 84,
      [STATS.ATTACK]: 71,
      [STATS.DEFENSE]: 43,
      [STATS.SPECIAL_ATTACK]: 71,
      [STATS.SPECIAL_DEFENSE]: 43,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  EXPLOUD: {
    nat_dex_id: 295,
    species: 'exploud',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 104,
      [STATS.ATTACK]: 91,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 91,
      [STATS.SPECIAL_DEFENSE]: 73,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  MAKUHITA: {
    nat_dex_id: 296,
    species: 'makuhita',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  HARIYAMA: {
    nat_dex_id: 297,
    species: 'hariyama',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 144,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  AZURILL: {
    nat_dex_id: 298,
    species: 'azurill',
    types: [TYPES.NORMAL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HUGE_POWER',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  NOSEPASS: {
    nat_dex_id: 299,
    species: 'nosepass',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 135,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  SKITTY: {
    nat_dex_id: 300,
    species: 'skitty',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'NORMALIZE',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
  },
  DELCATTY: {
    nat_dex_id: 301,
    species: 'delcatty',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'NORMALIZE',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
  },
  SABLEYE: {
    nat_dex_id: 302,
    species: 'sableye',
    types: [TYPES.DARK, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'STALL',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  MAWILE: {
    nat_dex_id: 303,
    species: 'mawile',
    types: [TYPES.STEEL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  ARON: {
    nat_dex_id: 304,
    species: 'aron',
    types: [TYPES.STEEL, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  LAIRON: {
    nat_dex_id: 305,
    species: 'lairon',
    types: [TYPES.STEEL, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  AGGRON: {
    nat_dex_id: 306,
    species: 'aggron',
    types: [TYPES.STEEL, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 180,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  MEDITITE: {
    nat_dex_id: 307,
    species: 'meditite',
    types: [TYPES.FIGHTING, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'PURE_POWER',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  MEDICHAM: {
    nat_dex_id: 308,
    species: 'medicham',
    types: [TYPES.FIGHTING, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'PURE_POWER',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  ELECTRIKE: {
    nat_dex_id: 309,
    species: 'electrike',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: true,
        name: 'MINUS',
      },
    ],
  },
  MANECTRIC: {
    nat_dex_id: 310,
    species: 'manectric',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: true,
        name: 'MINUS',
      },
    ],
  },
  PLUSLE: {
    nat_dex_id: 311,
    species: 'plusle',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'PLUS',
      },
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
  },
  MINUN: {
    nat_dex_id: 312,
    species: 'minun',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'MINUS',
      },
      {
        hidden: true,
        name: 'VOLT_ABSORB',
      },
    ],
  },
  VOLBEAT: {
    nat_dex_id: 313,
    species: 'volbeat',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 47,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  ILLUMISE: {
    nat_dex_id: 314,
    species: 'illumise',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 47,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 73,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  ROSELIA: {
    nat_dex_id: 315,
    species: 'roselia',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  GULPIN: {
    nat_dex_id: 316,
    species: 'gulpin',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 43,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 43,
      [STATS.SPECIAL_DEFENSE]: 53,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  SWALOT: {
    nat_dex_id: 317,
    species: 'swalot',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 83,
      [STATS.SPECIAL_ATTACK]: 73,
      [STATS.SPECIAL_DEFENSE]: 83,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  CARVANHA: {
    nat_dex_id: 318,
    species: 'carvanha',
    types: [TYPES.WATER, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROUGH_SKIN',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  SHARPEDO: {
    nat_dex_id: 319,
    species: 'sharpedo',
    types: [TYPES.WATER, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROUGH_SKIN',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  WAILMER: {
    nat_dex_id: 320,
    species: 'wailmer',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 130,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
  },
  WAILORD: {
    nat_dex_id: 321,
    species: 'wailord',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 170,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
  },
  NUMEL: {
    nat_dex_id: 322,
    species: 'numel',
    types: [TYPES.FIRE, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'SIMPLE',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
  },
  CAMERUPT: {
    nat_dex_id: 323,
    species: 'camerupt',
    types: [TYPES.FIRE, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGMA_ARMOR',
      },
      {
        hidden: false,
        name: 'SOLID_ROCK',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
  },
  TORKOAL: {
    nat_dex_id: 324,
    species: 'torkoal',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'WHITE_SMOKE',
      },
      {
        hidden: false,
        name: 'DROUGHT',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  SPOINK: {
    nat_dex_id: 325,
    species: 'spoink',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  GRUMPIG: {
    nat_dex_id: 326,
    species: 'grumpig',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  SPINDA: {
    nat_dex_id: 327,
    species: 'spinda',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  TRAPINCH: {
    nat_dex_id: 328,
    species: 'trapinch',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 10,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'ARENA_TRAP',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  VIBRAVA: {
    nat_dex_id: 329,
    species: 'vibrava',
    types: [TYPES.GROUND, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  FLYGON: {
    nat_dex_id: 330,
    species: 'flygon',
    types: [TYPES.GROUND, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  CACNEA: {
    nat_dex_id: 331,
    species: 'cacnea',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  CACTURNE: {
    nat_dex_id: 332,
    species: 'cacturne',
    types: [TYPES.GRASS, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  SWABLU: {
    nat_dex_id: 333,
    species: 'swablu',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
  },
  ALTARIA: {
    nat_dex_id: 334,
    species: 'altaria',
    types: [TYPES.DRAGON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
  },
  ZANGOOSE: {
    nat_dex_id: 335,
    species: 'zangoose',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 73,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'IMMUNITY',
      },
      {
        hidden: true,
        name: 'TOXIC_BOOST',
      },
    ],
  },
  SEVIPER: {
    nat_dex_id: 336,
    species: 'seviper',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 73,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  LUNATONE: {
    nat_dex_id: 337,
    species: 'lunatone',
    types: [TYPES.ROCK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  SOLROCK: {
    nat_dex_id: 338,
    species: 'solrock',
    types: [TYPES.ROCK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  BARBOACH: {
    nat_dex_id: 339,
    species: 'barboach',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 43,
      [STATS.SPECIAL_ATTACK]: 46,
      [STATS.SPECIAL_DEFENSE]: 41,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  WHISCASH: {
    nat_dex_id: 340,
    species: 'whiscash',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 78,
      [STATS.DEFENSE]: 73,
      [STATS.SPECIAL_ATTACK]: 76,
      [STATS.SPECIAL_DEFENSE]: 71,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  CORPHISH: {
    nat_dex_id: 341,
    species: 'corphish',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 43,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  CRAWDAUNT: {
    nat_dex_id: 342,
    species: 'crawdaunt',
    types: [TYPES.WATER, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 63,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  BALTOY: {
    nat_dex_id: 343,
    species: 'baltoy',
    types: [TYPES.GROUND, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  CLAYDOL: {
    nat_dex_id: 344,
    species: 'claydol',
    types: [TYPES.GROUND, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  LILEEP: {
    nat_dex_id: 345,
    species: 'lileep',
    types: [TYPES.ROCK, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 66,
      [STATS.ATTACK]: 41,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 87,
      [STATS.SPEED]: 23,
    },
    abilities: [
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
  },
  CRADILY: {
    nat_dex_id: 346,
    species: 'cradily',
    types: [TYPES.ROCK, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 86,
      [STATS.ATTACK]: 81,
      [STATS.DEFENSE]: 97,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 107,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
  },
  ANORITH: {
    nat_dex_id: 347,
    species: 'anorith',
    types: [TYPES.ROCK, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  ARMALDO: {
    nat_dex_id: 348,
    species: 'armaldo',
    types: [TYPES.ROCK, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  FEEBAS: {
    nat_dex_id: 349,
    species: 'feebas',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 20,
      [STATS.ATTACK]: 15,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 10,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  MILOTIC: {
    nat_dex_id: 350,
    species: 'milotic',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 79,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 125,
      [STATS.SPEED]: 81,
    },
    abilities: [
      {
        hidden: false,
        name: 'MARVEL_SCALE',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'CUTE_CHARM',
      },
    ],
  },
  CASTFORM: {
    nat_dex_id: 351,
    species: 'castform',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'FORECAST',
      },
    ],
  },
  KECLEON: {
    nat_dex_id: 352,
    species: 'kecleon',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'COLOR_CHANGE',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
  },
  SHUPPET: {
    nat_dex_id: 353,
    species: 'shuppet',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 33,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  BANETTE: {
    nat_dex_id: 354,
    species: 'banette',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 64,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  DUSKULL: {
    nat_dex_id: 355,
    species: 'duskull',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 20,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  DUSCLOPS: {
    nat_dex_id: 356,
    species: 'dusclops',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  TROPIUS: {
    nat_dex_id: 357,
    species: 'tropius',
    types: [TYPES.GRASS, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 99,
      [STATS.ATTACK]: 68,
      [STATS.DEFENSE]: 83,
      [STATS.SPECIAL_ATTACK]: 72,
      [STATS.SPECIAL_DEFENSE]: 87,
      [STATS.SPEED]: 51,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'SOLAR_POWER',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
  },
  CHIMECHO: {
    nat_dex_id: 358,
    species: 'chimecho',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  ABSOL: {
    nat_dex_id: 359,
    species: 'absol',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
  },
  WYNAUT: {
    nat_dex_id: 360,
    species: 'wynaut',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 23,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 23,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 23,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHADOW_TAG',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  SNORUNT: {
    nat_dex_id: 361,
    species: 'snorunt',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  GLALIE: {
    nat_dex_id: 362,
    species: 'glalie',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  SPHEAL: {
    nat_dex_id: 363,
    species: 'spheal',
    types: [TYPES.ICE, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
  },
  SEALEO: {
    nat_dex_id: 364,
    species: 'sealeo',
    types: [TYPES.ICE, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
  },
  WALREIN: {
    nat_dex_id: 365,
    species: 'walrein',
    types: [TYPES.ICE, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
  },
  CLAMPERL: {
    nat_dex_id: 366,
    species: 'clamperl',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 32,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  HUNTAIL: {
    nat_dex_id: 367,
    species: 'huntail',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 104,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 94,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 52,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  GOREBYSS: {
    nat_dex_id: 368,
    species: 'gorebyss',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 84,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 114,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 52,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  RELICANTH: {
    nat_dex_id: 369,
    species: 'relicanth',
    types: [TYPES.WATER, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  LUVDISC: {
    nat_dex_id: 370,
    species: 'luvdisc',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 43,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  BAGON: {
    nat_dex_id: 371,
    species: 'bagon',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  SHELGON: {
    nat_dex_id: 372,
    species: 'shelgon',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  SALAMENCE: {
    nat_dex_id: 373,
    species: 'salamence',
    types: [TYPES.DRAGON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  BELDUM: {
    nat_dex_id: 374,
    species: 'beldum',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
  },
  METANG: {
    nat_dex_id: 375,
    species: 'metang',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
  },
  METAGROSS: {
    nat_dex_id: 376,
    species: 'metagross',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
  },
  REGIROCK: {
    nat_dex_id: 377,
    species: 'regirock',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 200,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  REGICE: {
    nat_dex_id: 378,
    species: 'regice',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 200,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
  },
  REGISTEEL: {
    nat_dex_id: 379,
    species: 'registeel',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 150,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 150,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
  },
  LATIAS: {
    nat_dex_id: 380,
    species: 'latias',
    types: [TYPES.DRAGON, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  LATIOS: {
    nat_dex_id: 381,
    species: 'latios',
    types: [TYPES.DRAGON, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  KYOGRE: {
    nat_dex_id: 382,
    species: 'kyogre',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 140,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'DRIZZLE',
      },
    ],
  },
  GROUDON: {
    nat_dex_id: 383,
    species: 'groudon',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 150,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'DROUGHT',
      },
    ],
  },
  RAYQUAZA: {
    nat_dex_id: 384,
    species: 'rayquaza',
    types: [TYPES.DRAGON, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 150,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'AIR_LOCK',
      },
    ],
  },
  JIRACHI: {
    nat_dex_id: 385,
    species: 'jirachi',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
  },
  DEOXYS: {
    nat_dex_id: 386,
    species: 'deoxys',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 150,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 150,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
  },
  TURTWIG: {
    nat_dex_id: 387,
    species: 'turtwig',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 68,
      [STATS.DEFENSE]: 64,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 31,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  GROTLE: {
    nat_dex_id: 388,
    species: 'grotle',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 89,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  TORTERRA: {
    nat_dex_id: 389,
    species: 'torterra',
    types: [TYPES.GRASS, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 109,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 56,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  CHIMCHAR: {
    nat_dex_id: 390,
    species: 'chimchar',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 58,
      [STATS.DEFENSE]: 44,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 44,
      [STATS.SPEED]: 61,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  MONFERNO: {
    nat_dex_id: 391,
    species: 'monferno',
    types: [TYPES.FIRE, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 64,
      [STATS.ATTACK]: 78,
      [STATS.DEFENSE]: 52,
      [STATS.SPECIAL_ATTACK]: 78,
      [STATS.SPECIAL_DEFENSE]: 52,
      [STATS.SPEED]: 81,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  INFERNAPE: {
    nat_dex_id: 392,
    species: 'infernape',
    types: [TYPES.FIRE, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 76,
      [STATS.ATTACK]: 104,
      [STATS.DEFENSE]: 71,
      [STATS.SPECIAL_ATTACK]: 104,
      [STATS.SPECIAL_DEFENSE]: 71,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  PIPLUP: {
    nat_dex_id: 393,
    species: 'piplup',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 53,
      [STATS.ATTACK]: 51,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'COMPETITIVE',
      },
    ],
  },
  PRINPLUP: {
    nat_dex_id: 394,
    species: 'prinplup',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 64,
      [STATS.ATTACK]: 66,
      [STATS.DEFENSE]: 68,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 76,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'COMPETITIVE',
      },
    ],
  },
  EMPOLEON: {
    nat_dex_id: 395,
    species: 'empoleon',
    types: [TYPES.WATER, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 84,
      [STATS.ATTACK]: 86,
      [STATS.DEFENSE]: 88,
      [STATS.SPECIAL_ATTACK]: 111,
      [STATS.SPECIAL_DEFENSE]: 101,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'COMPETITIVE',
      },
    ],
  },
  STARLY: {
    nat_dex_id: 396,
    species: 'starly',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  STARAVIA: {
    nat_dex_id: 397,
    species: 'staravia',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  STARAPTOR: {
    nat_dex_id: 398,
    species: 'staraptor',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  BIDOOF: {
    nat_dex_id: 399,
    species: 'bidoof',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 31,
    },
    abilities: [
      {
        hidden: false,
        name: 'SIMPLE',
      },
      {
        hidden: false,
        name: 'UNAWARE',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  BIBAREL: {
    nat_dex_id: 400,
    species: 'bibarel',
    types: [TYPES.NORMAL, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 79,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 71,
    },
    abilities: [
      {
        hidden: false,
        name: 'SIMPLE',
      },
      {
        hidden: false,
        name: 'UNAWARE',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
  },
  KRICKETOT: {
    nat_dex_id: 401,
    species: 'kricketot',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 37,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 41,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 41,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  KRICKETUNE: {
    nat_dex_id: 402,
    species: 'kricketune',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 77,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 51,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 51,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  SHINX: {
    nat_dex_id: 403,
    species: 'shinx',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 34,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 34,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'GUTS',
      },
    ],
  },
  LUXIO: {
    nat_dex_id: 404,
    species: 'luxio',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 49,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 49,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'GUTS',
      },
    ],
  },
  LUXRAY: {
    nat_dex_id: 405,
    species: 'luxray',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 79,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: true,
        name: 'GUTS',
      },
    ],
  },
  BUDEW: {
    nat_dex_id: 406,
    species: 'budew',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  ROSERADE: {
    nat_dex_id: 407,
    species: 'roserade',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  CRANIDOS: {
    nat_dex_id: 408,
    species: 'cranidos',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  RAMPARDOS: {
    nat_dex_id: 409,
    species: 'rampardos',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 97,
      [STATS.ATTACK]: 165,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  SHIELDON: {
    nat_dex_id: 410,
    species: 'shieldon',
    types: [TYPES.ROCK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 42,
      [STATS.DEFENSE]: 118,
      [STATS.SPECIAL_ATTACK]: 42,
      [STATS.SPECIAL_DEFENSE]: 88,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
  },
  BASTIODON: {
    nat_dex_id: 411,
    species: 'bastiodon',
    types: [TYPES.ROCK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 168,
      [STATS.SPECIAL_ATTACK]: 47,
      [STATS.SPECIAL_DEFENSE]: 138,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
  },
  BURMY: {
    nat_dex_id: 412,
    species: 'burmy',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 29,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 29,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  WORMADAM: {
    nat_dex_id: 413,
    species: 'wormadam',
    types: [TYPES.BUG, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 59,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 79,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  MOTHIM: {
    nat_dex_id: 414,
    species: 'mothim',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 94,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 94,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 66,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
  },
  COMBEE: {
    nat_dex_id: 415,
    species: 'combee',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 42,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 42,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'HONEY_GATHER',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  VESPIQUEN: {
    nat_dex_id: 416,
    species: 'vespiquen',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 102,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 102,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  PACHIRISU: {
    nat_dex_id: 417,
    species: 'pachirisu',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'VOLT_ABSORB',
      },
    ],
  },
  BUIZEL: {
    nat_dex_id: 418,
    species: 'buizel',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  FLOATZEL: {
    nat_dex_id: 419,
    species: 'floatzel',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  CHERUBI: {
    nat_dex_id: 420,
    species: 'cherubi',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 53,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  CHERRIM: {
    nat_dex_id: 421,
    species: 'cherrim',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 87,
      [STATS.SPECIAL_DEFENSE]: 78,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLOWER_GIFT',
      },
    ],
  },
  SHELLOS: {
    nat_dex_id: 422,
    species: 'shellos',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 76,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 57,
      [STATS.SPECIAL_DEFENSE]: 62,
      [STATS.SPEED]: 34,
    },
    abilities: [
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: false,
        name: 'STORM_DRAIN',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  GASTRODON: {
    nat_dex_id: 423,
    species: 'gastrodon',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 111,
      [STATS.ATTACK]: 83,
      [STATS.DEFENSE]: 68,
      [STATS.SPECIAL_ATTACK]: 92,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 39,
    },
    abilities: [
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: false,
        name: 'STORM_DRAIN',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  AMBIPOM: {
    nat_dex_id: 424,
    species: 'ambipom',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 66,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 66,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
  },
  DRIFLOON: {
    nat_dex_id: 425,
    species: 'drifloon',
    types: [TYPES.GHOST, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 34,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 44,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'AFTERMATH',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'FLARE_BOOST',
      },
    ],
  },
  DRIFBLIM: {
    nat_dex_id: 426,
    species: 'drifblim',
    types: [TYPES.GHOST, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 150,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 44,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 54,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'AFTERMATH',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'FLARE_BOOST',
      },
    ],
  },
  BUNEARY: {
    nat_dex_id: 427,
    species: 'buneary',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 66,
      [STATS.DEFENSE]: 44,
      [STATS.SPECIAL_ATTACK]: 44,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'LIMBER',
      },
    ],
  },
  LOPUNNY: {
    nat_dex_id: 428,
    species: 'lopunny',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 76,
      [STATS.DEFENSE]: 84,
      [STATS.SPECIAL_ATTACK]: 54,
      [STATS.SPECIAL_DEFENSE]: 96,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'LIMBER',
      },
    ],
  },
  MISMAGIUS: {
    nat_dex_id: 429,
    species: 'mismagius',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  HONCHKROW: {
    nat_dex_id: 430,
    species: 'honchkrow',
    types: [TYPES.DARK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 52,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 52,
      [STATS.SPEED]: 71,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  GLAMEOW: {
    nat_dex_id: 431,
    species: 'glameow',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 49,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 42,
      [STATS.SPECIAL_ATTACK]: 42,
      [STATS.SPECIAL_DEFENSE]: 37,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
  },
  PURUGLY: {
    nat_dex_id: 432,
    species: 'purugly',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 64,
      [STATS.SPECIAL_ATTACK]: 64,
      [STATS.SPECIAL_DEFENSE]: 59,
      [STATS.SPEED]: 112,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  CHINGLING: {
    nat_dex_id: 433,
    species: 'chingling',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  STUNKY: {
    nat_dex_id: 434,
    species: 'stunky',
    types: [TYPES.POISON, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 63,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 47,
      [STATS.SPECIAL_ATTACK]: 41,
      [STATS.SPECIAL_DEFENSE]: 41,
      [STATS.SPEED]: 74,
    },
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'AFTERMATH',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
  },
  SKUNTANK: {
    nat_dex_id: 435,
    species: 'skuntank',
    types: [TYPES.POISON, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 103,
      [STATS.ATTACK]: 93,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 71,
      [STATS.SPECIAL_DEFENSE]: 61,
      [STATS.SPEED]: 84,
    },
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'AFTERMATH',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
  },
  BRONZOR: {
    nat_dex_id: 436,
    species: 'bronzor',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 57,
      [STATS.ATTACK]: 24,
      [STATS.DEFENSE]: 86,
      [STATS.SPECIAL_ATTACK]: 24,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 23,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
      {
        hidden: false,
        name: 'HEATPROOF',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  BRONZONG: {
    nat_dex_id: 437,
    species: 'bronzong',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 89,
      [STATS.DEFENSE]: 116,
      [STATS.SPECIAL_ATTACK]: 79,
      [STATS.SPECIAL_DEFENSE]: 116,
      [STATS.SPEED]: 33,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
      {
        hidden: false,
        name: 'HEATPROOF',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  BONSLY: {
    nat_dex_id: 438,
    species: 'bonsly',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 10,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 10,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  MIME_JR: {
    nat_dex_id: 439,
    species: 'mime jr.',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 20,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: false,
        name: 'FILTER',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  HAPPINY: {
    nat_dex_id: 440,
    species: 'happiny',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 5,
      [STATS.DEFENSE]: 5,
      [STATS.SPECIAL_ATTACK]: 15,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  CHATOT: {
    nat_dex_id: 441,
    species: 'chatot',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 76,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 92,
      [STATS.SPECIAL_DEFENSE]: 42,
      [STATS.SPEED]: 91,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
  },
  SPIRITOMB: {
    nat_dex_id: 442,
    species: 'spiritomb',
    types: [TYPES.GHOST, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 108,
      [STATS.SPECIAL_ATTACK]: 92,
      [STATS.SPECIAL_DEFENSE]: 108,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  GIBLE: {
    nat_dex_id: 443,
    species: 'gible',
    types: [TYPES.DRAGON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'ROUGH_SKIN',
      },
    ],
  },
  GABITE: {
    nat_dex_id: 444,
    species: 'gabite',
    types: [TYPES.DRAGON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 82,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'ROUGH_SKIN',
      },
    ],
  },
  GARCHOMP: {
    nat_dex_id: 445,
    species: 'garchomp',
    types: [TYPES.DRAGON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 108,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 102,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'ROUGH_SKIN',
      },
    ],
  },
  MUNCHLAX: {
    nat_dex_id: 446,
    species: 'munchlax',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 135,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 5,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  RIOLU: {
    nat_dex_id: 447,
    species: 'riolu',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  LUCARIO: {
    nat_dex_id: 448,
    species: 'lucario',
    types: [TYPES.FIGHTING, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
  },
  HIPPOPOTAS: {
    nat_dex_id: 449,
    species: 'hippopotas',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 38,
      [STATS.SPECIAL_DEFENSE]: 42,
      [STATS.SPEED]: 32,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_STREAM',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  HIPPOWDON: {
    nat_dex_id: 450,
    species: 'hippowdon',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 108,
      [STATS.ATTACK]: 112,
      [STATS.DEFENSE]: 118,
      [STATS.SPECIAL_ATTACK]: 68,
      [STATS.SPECIAL_DEFENSE]: 72,
      [STATS.SPEED]: 47,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_STREAM',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  SKORUPI: {
    nat_dex_id: 451,
    species: 'skorupi',
    types: [TYPES.POISON, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
  },
  DRAPION: {
    nat_dex_id: 452,
    species: 'drapion',
    types: [TYPES.POISON, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
  },
  CROAGUNK: {
    nat_dex_id: 453,
    species: 'croagunk',
    types: [TYPES.POISON, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 61,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
  },
  TOXICROAK: {
    nat_dex_id: 454,
    species: 'toxicroak',
    types: [TYPES.POISON, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 83,
      [STATS.ATTACK]: 106,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 86,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
  },
  CARNIVINE: {
    nat_dex_id: 455,
    species: 'carnivine',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 72,
      [STATS.SPEED]: 46,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  FINNEON: {
    nat_dex_id: 456,
    species: 'finneon',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 49,
      [STATS.ATTACK]: 49,
      [STATS.DEFENSE]: 56,
      [STATS.SPECIAL_ATTACK]: 49,
      [STATS.SPECIAL_DEFENSE]: 61,
      [STATS.SPEED]: 66,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'STORM_DRAIN',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  LUMINEON: {
    nat_dex_id: 457,
    species: 'lumineon',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 69,
      [STATS.ATTACK]: 69,
      [STATS.DEFENSE]: 76,
      [STATS.SPECIAL_ATTACK]: 69,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 91,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'STORM_DRAIN',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  MANTYKE: {
    nat_dex_id: 458,
    species: 'mantyke',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
  },
  SNOVER: {
    nat_dex_id: 459,
    species: 'snover',
    types: [TYPES.GRASS, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 62,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SNOW_WARNING',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
  },
  ABOMASNOW: {
    nat_dex_id: 460,
    species: 'abomasnow',
    types: [TYPES.GRASS, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 92,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'SNOW_WARNING',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
  },
  WEAVILE: {
    nat_dex_id: 461,
    species: 'weavile',
    types: [TYPES.DARK, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 125,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  MAGNEZONE: {
    nat_dex_id: 462,
    species: 'magnezone',
    types: [TYPES.ELECTRIC, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  LICKILICKY: {
    nat_dex_id: 463,
    species: 'lickilicky',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
  },
  RHYPERIOR: {
    nat_dex_id: 464,
    species: 'rhyperior',
    types: [TYPES.GROUND, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 140,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'SOLID_ROCK',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  TANGROWTH: {
    nat_dex_id: 465,
    species: 'tangrowth',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  ELECTIVIRE: {
    nat_dex_id: 466,
    species: 'electivire',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 123,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOTOR_DRIVE',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  MAGMORTAR: {
    nat_dex_id: 467,
    species: 'magmortar',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 83,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
  },
  TOGEKISS: {
    nat_dex_id: 468,
    species: 'togekiss',
    types: [TYPES.FAIRY, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: true,
        name: 'SUPER_LUCK',
      },
    ],
  },
  YANMEGA: {
    nat_dex_id: 469,
    species: 'yanmega',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 86,
      [STATS.ATTACK]: 76,
      [STATS.DEFENSE]: 86,
      [STATS.SPECIAL_ATTACK]: 116,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'SPEED_BOOST',
      },
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  LEAFEON: {
    nat_dex_id: 470,
    species: 'leafeon',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  GLACEON: {
    nat_dex_id: 471,
    species: 'glaceon',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
  },
  GLISCOR: {
    nat_dex_id: 472,
    species: 'gliscor',
    types: [TYPES.GROUND, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'POISON_HEAL',
      },
    ],
  },
  MAMOSWINE: {
    nat_dex_id: 473,
    species: 'mamoswine',
    types: [TYPES.ICE, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
  },
  PORYGON_Z: {
    nat_dex_id: 474,
    species: 'porygon-z',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'ADAPTABILITY',
      },
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    displayName: 'Porygon-Z',
  },
  GALLADE: {
    nat_dex_id: 475,
    species: 'gallade',
    types: [TYPES.PSYCHIC, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: false,
        name: 'SHARPNESS',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
  },
  PROBOPASS: {
    nat_dex_id: 476,
    species: 'probopass',
    types: [TYPES.ROCK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 145,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 150,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  DUSKNOIR: {
    nat_dex_id: 477,
    species: 'dusknoir',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 135,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 135,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
  },
  FROSLASS: {
    nat_dex_id: 478,
    species: 'froslass',
    types: [TYPES.ICE, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  ROTOM: {
    nat_dex_id: 479,
    species: 'rotom',
    types: [TYPES.ELECTRIC, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 77,
      [STATS.SPEED]: 91,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  UXIE: {
    nat_dex_id: 480,
    species: 'uxie',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  MESPRIT: {
    nat_dex_id: 481,
    species: 'mesprit',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  AZELF: {
    nat_dex_id: 482,
    species: 'azelf',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  DIALGA: {
    nat_dex_id: 483,
    species: 'dialga',
    types: [TYPES.STEEL, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  PALKIA: {
    nat_dex_id: 484,
    species: 'palkia',
    types: [TYPES.WATER, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  HEATRAN: {
    nat_dex_id: 485,
    species: 'heatran',
    types: [TYPES.FIRE, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 91,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 106,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 106,
      [STATS.SPEED]: 77,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
  },
  REGIGIGAS: {
    nat_dex_id: 486,
    species: 'regigigas',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 160,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'SLOW_START',
      },
    ],
  },
  GIRATINA: {
    nat_dex_id: 487,
    species: 'giratina',
    types: [TYPES.GHOST, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 150,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  CRESSELIA: {
    nat_dex_id: 488,
    species: 'cresselia',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  PHIONE: {
    nat_dex_id: 489,
    species: 'phione',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYDRATION',
      },
    ],
  },
  MANAPHY: {
    nat_dex_id: 490,
    species: 'manaphy',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYDRATION',
      },
    ],
  },
  DARKRAI: {
    nat_dex_id: 491,
    species: 'darkrai',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 125,
    },
    abilities: [
      {
        hidden: false,
        name: 'BAD_DREAMS',
      },
    ],
  },
  SHAYMIN: {
    nat_dex_id: 492,
    species: 'shaymin',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
  },
  ARCEUS: {
    nat_dex_id: 493,
    species: 'arceus',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'MULTITYPE',
      },
    ],
  },
  VICTINI: {
    nat_dex_id: 494,
    species: 'victini',
    types: [TYPES.PSYCHIC, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'VICTORY_STAR',
      },
    ],
  },
  SNIVY: {
    nat_dex_id: 495,
    species: 'snivy',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 63,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  SERVINE: {
    nat_dex_id: 496,
    species: 'servine',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 83,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  SERPERIOR: {
    nat_dex_id: 497,
    species: 'serperior',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 113,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  TEPIG: {
    nat_dex_id: 498,
    species: 'tepig',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
  },
  PIGNITE: {
    nat_dex_id: 499,
    species: 'pignite',
    types: [TYPES.FIRE, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 93,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
  },
  EMBOAR: {
    nat_dex_id: 500,
    species: 'emboar',
    types: [TYPES.FIRE, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 123,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  OSHAWOTT: {
    nat_dex_id: 501,
    species: 'oshawott',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  DEWOTT: {
    nat_dex_id: 502,
    species: 'dewott',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  SAMUROTT: {
    nat_dex_id: 503,
    species: 'samurott',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 108,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  PATRAT: {
    nat_dex_id: 504,
    species: 'patrat',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 39,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 39,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  WATCHOG: {
    nat_dex_id: 505,
    species: 'watchog',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 69,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 69,
      [STATS.SPEED]: 77,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  LILLIPUP: {
    nat_dex_id: 506,
    species: 'lillipup',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
  },
  HERDIER: {
    nat_dex_id: 507,
    species: 'herdier',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  STOUTLAND: {
    nat_dex_id: 508,
    species: 'stoutland',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  PURRLOIN: {
    nat_dex_id: 509,
    species: 'purrloin',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 41,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 37,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 37,
      [STATS.SPEED]: 66,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  LIEPARD: {
    nat_dex_id: 510,
    species: 'liepard',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 64,
      [STATS.ATTACK]: 88,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 88,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 106,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  PANSAGE: {
    nat_dex_id: 511,
    species: 'pansage',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 64,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'OVERGROW',
      },
    ],
  },
  SIMISAGE: {
    nat_dex_id: 512,
    species: 'simisage',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 98,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 98,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'OVERGROW',
      },
    ],
  },
  PANSEAR: {
    nat_dex_id: 513,
    species: 'pansear',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 64,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'BLAZE',
      },
    ],
  },
  SIMISEAR: {
    nat_dex_id: 514,
    species: 'simisear',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 98,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 98,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'BLAZE',
      },
    ],
  },
  PANPOUR: {
    nat_dex_id: 515,
    species: 'panpour',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 64,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'TORRENT',
      },
    ],
  },
  SIMIPOUR: {
    nat_dex_id: 516,
    species: 'simipour',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 98,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 98,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'TORRENT',
      },
    ],
  },
  MUNNA: {
    nat_dex_id: 517,
    species: 'munna',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 76,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 67,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 24,
    },
    abilities: [
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  MUSHARNA: {
    nat_dex_id: 518,
    species: 'musharna',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 116,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 107,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 29,
    },
    abilities: [
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  PIDOVE: {
    nat_dex_id: 519,
    species: 'pidove',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 36,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'RIVALRY',
      },
    ],
  },
  TRANQUILL: {
    nat_dex_id: 520,
    species: 'tranquill',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 77,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 42,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'RIVALRY',
      },
    ],
  },
  UNFEZANT: {
    nat_dex_id: 521,
    species: 'unfezant',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 93,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'RIVALRY',
      },
    ],
  },
  BLITZLE: {
    nat_dex_id: 522,
    species: 'blitzle',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 32,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 32,
      [STATS.SPEED]: 76,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'MOTOR_DRIVE',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  ZEBSTRIKA: {
    nat_dex_id: 523,
    species: 'zebstrika',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 116,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'MOTOR_DRIVE',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  ROGGENROLA: {
    nat_dex_id: 524,
    species: 'roggenrola',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  BOLDORE: {
    nat_dex_id: 525,
    species: 'boldore',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  GIGALITH: {
    nat_dex_id: 526,
    species: 'gigalith',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'SAND_STREAM',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
  },
  WOOBAT: {
    nat_dex_id: 527,
    species: 'woobat',
    types: [TYPES.PSYCHIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 43,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 43,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNAWARE',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'SIMPLE',
      },
    ],
  },
  SWOOBAT: {
    nat_dex_id: 528,
    species: 'swoobat',
    types: [TYPES.PSYCHIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 57,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 77,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 114,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNAWARE',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'SIMPLE',
      },
    ],
  },
  DRILBUR: {
    nat_dex_id: 529,
    species: 'drilbur',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_RUSH',
      },
      {
        hidden: false,
        name: 'SAND_FORCE',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  EXCADRILL: {
    nat_dex_id: 530,
    species: 'excadrill',
    types: [TYPES.GROUND, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 88,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_RUSH',
      },
      {
        hidden: false,
        name: 'SAND_FORCE',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  AUDINO: {
    nat_dex_id: 531,
    species: 'audino',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 103,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 86,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: false,
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'KLUTZ',
      },
    ],
  },
  TIMBURR: {
    nat_dex_id: 532,
    species: 'timburr',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  GURDURR: {
    nat_dex_id: 533,
    species: 'gurdurr',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  CONKELDURR: {
    nat_dex_id: 534,
    species: 'conkeldurr',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 140,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
  },
  TYMPOLE: {
    nat_dex_id: 535,
    species: 'tympole',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 64,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  PALPITOAD: {
    nat_dex_id: 536,
    species: 'palpitoad',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 69,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  SEISMITOAD: {
    nat_dex_id: 537,
    species: 'seismitoad',
    types: [TYPES.WATER, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 74,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  THROH: {
    nat_dex_id: 538,
    species: 'throh',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  SAWK: {
    nat_dex_id: 539,
    species: 'sawk',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  SEWADDLE: {
    nat_dex_id: 540,
    species: 'sewaddle',
    types: [TYPES.BUG, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  SWADLOON: {
    nat_dex_id: 541,
    species: 'swadloon',
    types: [TYPES.BUG, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  LEAVANNY: {
    nat_dex_id: 542,
    species: 'leavanny',
    types: [TYPES.BUG, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 103,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 92,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  VENIPEDE: {
    nat_dex_id: 543,
    species: 'venipede',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 59,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 39,
      [STATS.SPEED]: 57,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  WHIRLIPEDE: {
    nat_dex_id: 544,
    species: 'whirlipede',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 99,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 47,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  SCOLIPEDE: {
    nat_dex_id: 545,
    species: 'scolipede',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 89,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 69,
      [STATS.SPEED]: 112,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
  },
  COTTONEE: {
    nat_dex_id: 546,
    species: 'cottonee',
    types: [TYPES.GRASS, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 27,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 37,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 66,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  WHIMSICOTT: {
    nat_dex_id: 547,
    species: 'whimsicott',
    types: [TYPES.GRASS, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 67,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 77,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 116,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
  },
  PETILIL: {
    nat_dex_id: 548,
    species: 'petilil',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  LILLIGANT: {
    nat_dex_id: 549,
    species: 'lilligant',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
  },
  BASCULIN: {
    nat_dex_id: 550,
    species: 'basculin',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 98,
    },
    abilities: [
      {
        hidden: false,
        name: 'RECKLESS',
      },
      {
        hidden: false,
        name: 'ADAPTABILITY',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  SANDILE: {
    nat_dex_id: 551,
    species: 'sandile',
    types: [TYPES.GROUND, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
  },
  KROKOROK: {
    nat_dex_id: 552,
    species: 'krokorok',
    types: [TYPES.GROUND, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 74,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
  },
  KROOKODILE: {
    nat_dex_id: 553,
    species: 'krookodile',
    types: [TYPES.GROUND, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 117,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 92,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
  },
  DARUMAKA: {
    nat_dex_id: 554,
    species: 'darumaka',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 15,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  DARMANITAN: {
    nat_dex_id: 555,
    species: 'darmanitan',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 140,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'ZEN_MODE',
      },
    ],
  },
  MARACTUS: {
    nat_dex_id: 556,
    species: 'maractus',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 86,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 106,
      [STATS.SPECIAL_DEFENSE]: 67,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
  },
  DWEBBLE: {
    nat_dex_id: 557,
    species: 'dwebble',
    types: [TYPES.BUG, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  CRUSTLE: {
    nat_dex_id: 558,
    species: 'crustle',
    types: [TYPES.BUG, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  SCRAGGY: {
    nat_dex_id: 559,
    species: 'scraggy',
    types: [TYPES.DARK, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  SCRAFTY: {
    nat_dex_id: 560,
    species: 'scrafty',
    types: [TYPES.DARK, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  SIGILYPH: {
    nat_dex_id: 561,
    species: 'sigilyph',
    types: [TYPES.PSYCHIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 58,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 103,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'WONDER_SKIN',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
  },
  YAMASK: {
    nat_dex_id: 562,
    species: 'yamask',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'MUMMY',
      },
    ],
  },
  COFAGRIGUS: {
    nat_dex_id: 563,
    species: 'cofagrigus',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 145,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'MUMMY',
      },
    ],
  },
  TIRTOUGA: {
    nat_dex_id: 564,
    species: 'tirtouga',
    types: [TYPES.WATER, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 54,
      [STATS.ATTACK]: 78,
      [STATS.DEFENSE]: 103,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 22,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOLID_ROCK',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  CARRACOSTA: {
    nat_dex_id: 565,
    species: 'carracosta',
    types: [TYPES.WATER, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 108,
      [STATS.DEFENSE]: 133,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 32,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOLID_ROCK',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  ARCHEN: {
    nat_dex_id: 566,
    species: 'archen',
    types: [TYPES.ROCK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 112,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'DEFEATIST',
      },
    ],
  },
  ARCHEOPS: {
    nat_dex_id: 567,
    species: 'archeops',
    types: [TYPES.ROCK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 140,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 112,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'DEFEATIST',
      },
    ],
  },
  TRUBBISH: {
    nat_dex_id: 568,
    species: 'trubbish',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 62,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
  },
  GARBODOR: {
    nat_dex_id: 569,
    species: 'garbodor',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 82,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
  },
  ZORUA: {
    nat_dex_id: 570,
    species: 'zorua',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUSION',
      },
    ],
  },
  ZOROARK: {
    nat_dex_id: 571,
    species: 'zoroark',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUSION',
      },
    ],
  },
  MINCCINO: {
    nat_dex_id: 572,
    species: 'minccino',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
  },
  CINCCINO: {
    nat_dex_id: 573,
    species: 'cinccino',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 115,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
  },
  GOTHITA: {
    nat_dex_id: 574,
    species: 'gothita',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'SHADOW_TAG',
      },
    ],
  },
  GOTHORITA: {
    nat_dex_id: 575,
    species: 'gothorita',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'SHADOW_TAG',
      },
    ],
  },
  GOTHITELLE: {
    nat_dex_id: 576,
    species: 'gothitelle',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'SHADOW_TAG',
      },
    ],
  },
  SOLOSIS: {
    nat_dex_id: 577,
    species: 'solosis',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  DUOSION: {
    nat_dex_id: 578,
    species: 'duosion',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  REUNICLUS: {
    nat_dex_id: 579,
    species: 'reuniclus',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  DUCKLETT: {
    nat_dex_id: 580,
    species: 'ducklett',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 44,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 44,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  SWANNA: {
    nat_dex_id: 581,
    species: 'swanna',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 87,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 87,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 98,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
  },
  VANILLITE: {
    nat_dex_id: 582,
    species: 'vanillite',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 36,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 44,
    },
    abilities: [
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  VANILLISH: {
    nat_dex_id: 583,
    species: 'vanillish',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 51,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 59,
    },
    abilities: [
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  VANILLUXE: {
    nat_dex_id: 584,
    species: 'vanilluxe',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 79,
    },
    abilities: [
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: false,
        name: 'SNOW_WARNING',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  DEERLING: {
    nat_dex_id: 585,
    species: 'deerling',
    types: [TYPES.NORMAL, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'SERENE_GRACE',
      },
    ],
  },
  SAWSBUCK: {
    nat_dex_id: 586,
    species: 'sawsbuck',
    types: [TYPES.NORMAL, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'SERENE_GRACE',
      },
    ],
  },
  EMOLGA: {
    nat_dex_id: 587,
    species: 'emolga',
    types: [TYPES.ELECTRIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 103,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'MOTOR_DRIVE',
      },
    ],
  },
  KARRABLAST: {
    nat_dex_id: 588,
    species: 'karrablast',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'NO_GUARD',
      },
    ],
  },
  ESCAVALIER: {
    nat_dex_id: 589,
    species: 'escavalier',
    types: [TYPES.BUG, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  FOONGUS: {
    nat_dex_id: 590,
    species: 'foongus',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 69,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  AMOONGUSS: {
    nat_dex_id: 591,
    species: 'amoonguss',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 114,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  FRILLISH: {
    nat_dex_id: 592,
    species: 'frillish',
    types: [TYPES.WATER, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'CURSED_BODY',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  JELLICENT: {
    nat_dex_id: 593,
    species: 'jellicent',
    types: [TYPES.WATER, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'CURSED_BODY',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
  },
  ALOMOMOLA: {
    nat_dex_id: 594,
    species: 'alomomola',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 165,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  JOLTIK: {
    nat_dex_id: 595,
    species: 'joltik',
    types: [TYPES.BUG, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 47,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 57,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
  },
  GALVANTULA: {
    nat_dex_id: 596,
    species: 'galvantula',
    types: [TYPES.BUG, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 77,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 97,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
  },
  FERROSEED: {
    nat_dex_id: 597,
    species: 'ferroseed',
    types: [TYPES.GRASS, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 91,
      [STATS.SPECIAL_ATTACK]: 24,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 10,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_BARBS',
      },
    ],
  },
  FERROTHORN: {
    nat_dex_id: 598,
    species: 'ferrothorn',
    types: [TYPES.GRASS, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 94,
      [STATS.DEFENSE]: 131,
      [STATS.SPECIAL_ATTACK]: 54,
      [STATS.SPECIAL_DEFENSE]: 116,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_BARBS',
      },
      {
        hidden: true,
        name: 'ANTICIPATION',
      },
    ],
  },
  KLINK: {
    nat_dex_id: 599,
    species: 'klink',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'PLUS',
      },
      {
        hidden: false,
        name: 'MINUS',
      },
      {
        hidden: true,
        name: 'CLEAR_BODY',
      },
    ],
  },
  KLANG: {
    nat_dex_id: 600,
    species: 'klang',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'PLUS',
      },
      {
        hidden: false,
        name: 'MINUS',
      },
      {
        hidden: true,
        name: 'CLEAR_BODY',
      },
    ],
  },
  KLINKLANG: {
    nat_dex_id: 601,
    species: 'klinklang',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'PLUS',
      },
      {
        hidden: false,
        name: 'MINUS',
      },
      {
        hidden: true,
        name: 'CLEAR_BODY',
      },
    ],
  },
  TYNAMO: {
    nat_dex_id: 602,
    species: 'tynamo',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  EELEKTRIK: {
    nat_dex_id: 603,
    species: 'eelektrik',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  EELEKTROSS: {
    nat_dex_id: 604,
    species: 'eelektross',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  ELGYEM: {
    nat_dex_id: 605,
    species: 'elgyem',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'TELEPATHY',
      },
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  BEHEEYEM: {
    nat_dex_id: 606,
    species: 'beheeyem',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'TELEPATHY',
      },
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
  },
  LITWICK: {
    nat_dex_id: 607,
    species: 'litwick',
    types: [TYPES.GHOST, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  LAMPENT: {
    nat_dex_id: 608,
    species: 'lampent',
    types: [TYPES.GHOST, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  CHANDELURE: {
    nat_dex_id: 609,
    species: 'chandelure',
    types: [TYPES.GHOST, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 145,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  AXEW: {
    nat_dex_id: 610,
    species: 'axew',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 46,
      [STATS.ATTACK]: 87,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 57,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  FRAXURE: {
    nat_dex_id: 611,
    species: 'fraxure',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 66,
      [STATS.ATTACK]: 117,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 67,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  HAXORUS: {
    nat_dex_id: 612,
    species: 'haxorus',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 76,
      [STATS.ATTACK]: 147,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  CUBCHOO: {
    nat_dex_id: 613,
    species: 'cubchoo',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: false,
        name: 'SLUSH_RUSH',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  BEARTIC: {
    nat_dex_id: 614,
    species: 'beartic',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: false,
        name: 'SLUSH_RUSH',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  CRYOGONAL: {
    nat_dex_id: 615,
    species: 'cryogonal',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 135,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  SHELMET: {
    nat_dex_id: 616,
    species: 'shelmet',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  ACCELGOR: {
    nat_dex_id: 617,
    species: 'accelgor',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 145,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  STUNFISK: {
    nat_dex_id: 618,
    species: 'stunfisk',
    types: [TYPES.GROUND, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 109,
      [STATS.ATTACK]: 66,
      [STATS.DEFENSE]: 84,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 99,
      [STATS.SPEED]: 32,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  MIENFOO: {
    nat_dex_id: 619,
    species: 'mienfoo',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  MIENSHAO: {
    nat_dex_id: 620,
    species: 'mienshao',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
  },
  DRUDDIGON: {
    nat_dex_id: 621,
    species: 'druddigon',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 77,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'ROUGH_SKIN',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  GOLETT: {
    nat_dex_id: 622,
    species: 'golett',
    types: [TYPES.GROUND, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 74,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'NO_GUARD',
      },
    ],
  },
  GOLURK: {
    nat_dex_id: 623,
    species: 'golurk',
    types: [TYPES.GROUND, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 89,
      [STATS.ATTACK]: 124,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'NO_GUARD',
      },
    ],
  },
  PAWNIARD: {
    nat_dex_id: 624,
    species: 'pawniard',
    types: [TYPES.DARK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'DEFIANT',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
  },
  BISHARP: {
    nat_dex_id: 625,
    species: 'bisharp',
    types: [TYPES.DARK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'DEFIANT',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
  },
  BOUFFALANT: {
    nat_dex_id: 626,
    species: 'bouffalant',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'RECKLESS',
      },
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
  },
  RUFFLET: {
    nat_dex_id: 627,
    species: 'rufflet',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 83,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 37,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  BRAVIARY: {
    nat_dex_id: 628,
    species: 'braviary',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 123,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 57,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  VULLABY: {
    nat_dex_id: 629,
    species: 'vullaby',
    types: [TYPES.DARK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  MANDIBUZZ: {
    nat_dex_id: 630,
    species: 'mandibuzz',
    types: [TYPES.DARK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
  },
  HEATMOR: {
    nat_dex_id: 631,
    species: 'heatmor',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 97,
      [STATS.DEFENSE]: 66,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 66,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'WHITE_SMOKE',
      },
    ],
  },
  DURANT: {
    nat_dex_id: 632,
    species: 'durant',
    types: [TYPES.BUG, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 109,
      [STATS.DEFENSE]: 112,
      [STATS.SPECIAL_ATTACK]: 48,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 109,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: true,
        name: 'TRUANT',
      },
    ],
  },
  DEINO: {
    nat_dex_id: 633,
    species: 'deino',
    types: [TYPES.DARK, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 38,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
    ],
  },
  ZWEILOUS: {
    nat_dex_id: 634,
    species: 'zweilous',
    types: [TYPES.DARK, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
    ],
  },
  HYDREIGON: {
    nat_dex_id: 635,
    species: 'hydreigon',
    types: [TYPES.DARK, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 92,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 98,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  LARVESTA: {
    nat_dex_id: 636,
    species: 'larvesta',
    types: [TYPES.BUG, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
  },
  VOLCARONA: {
    nat_dex_id: 637,
    species: 'volcarona',
    types: [TYPES.BUG, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
  },
  COBALION: {
    nat_dex_id: 638,
    species: 'cobalion',
    types: [TYPES.STEEL, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 91,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 129,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 72,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
  },
  TERRAKION: {
    nat_dex_id: 639,
    species: 'terrakion',
    types: [TYPES.ROCK, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 91,
      [STATS.ATTACK]: 129,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 72,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
  },
  VIRIZION: {
    nat_dex_id: 640,
    species: 'virizion',
    types: [TYPES.GRASS, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 91,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 129,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
  },
  TORNADUS: {
    nat_dex_id: 641,
    species: 'tornadus',
    types: [TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 79,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 111,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  THUNDURUS: {
    nat_dex_id: 642,
    species: 'thundurus',
    types: [TYPES.ELECTRIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 79,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 111,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  RESHIRAM: {
    nat_dex_id: 643,
    species: 'reshiram',
    types: [TYPES.DRAGON, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'TURBOBLAZE',
      },
    ],
  },
  ZEKROM: {
    nat_dex_id: 644,
    species: 'zekrom',
    types: [TYPES.DRAGON, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 150,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'TERAVOLT',
      },
    ],
  },
  LANDORUS: {
    nat_dex_id: 645,
    species: 'landorus',
    types: [TYPES.GROUND, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 89,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_FORCE',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  KYUREM: {
    nat_dex_id: 646,
    species: 'kyurem',
    types: [TYPES.DRAGON, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 125,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
  },
  KELDEO: {
    nat_dex_id: 647,
    species: 'keldeo',
    types: [TYPES.WATER, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 91,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 129,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
  },
  MELOETTA: {
    nat_dex_id: 648,
    species: 'meloetta',
    types: [TYPES.NORMAL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 77,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 128,
      [STATS.SPECIAL_DEFENSE]: 128,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
  },
  GENESECT: {
    nat_dex_id: 649,
    species: 'genesect',
    types: [TYPES.BUG, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 99,
    },
    abilities: [
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
    ],
  },
  CHESPIN: {
    nat_dex_id: 650,
    species: 'chespin',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 56,
      [STATS.ATTACK]: 61,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 48,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 38,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
  },
  QUILLADIN: {
    nat_dex_id: 651,
    species: 'quilladin',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 78,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 56,
      [STATS.SPECIAL_DEFENSE]: 58,
      [STATS.SPEED]: 57,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
  },
  CHESNAUGHT: {
    nat_dex_id: 652,
    species: 'chesnaught',
    types: [TYPES.GRASS, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 107,
      [STATS.DEFENSE]: 122,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 64,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
  },
  FENNEKIN: {
    nat_dex_id: 653,
    species: 'fennekin',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
  },
  BRAIXEN: {
    nat_dex_id: 654,
    species: 'braixen',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 59,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 73,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
  },
  DELPHOX: {
    nat_dex_id: 655,
    species: 'delphox',
    types: [TYPES.FIRE, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 69,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 114,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 104,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
  },
  FROAKIE: {
    nat_dex_id: 656,
    species: 'froakie',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 41,
      [STATS.ATTACK]: 56,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 44,
      [STATS.SPEED]: 71,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
  },
  FROGADIER: {
    nat_dex_id: 657,
    species: 'frogadier',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 54,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 52,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
  },
  GRENINJA: {
    nat_dex_id: 658,
    species: 'greninja',
    types: [TYPES.WATER, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 103,
      [STATS.SPECIAL_DEFENSE]: 71,
      [STATS.SPEED]: 122,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
  },
  BUNNELBY: {
    nat_dex_id: 659,
    species: 'bunnelby',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 36,
      [STATS.DEFENSE]: 38,
      [STATS.SPECIAL_ATTACK]: 32,
      [STATS.SPECIAL_DEFENSE]: 36,
      [STATS.SPEED]: 57,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'HUGE_POWER',
      },
    ],
  },
  DIGGERSBY: {
    nat_dex_id: 660,
    species: 'diggersby',
    types: [TYPES.NORMAL, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 56,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 77,
      [STATS.SPEED]: 78,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'HUGE_POWER',
      },
    ],
  },
  FLETCHLING: {
    nat_dex_id: 661,
    species: 'fletchling',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 43,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 38,
      [STATS.SPEED]: 62,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: true,
        name: 'GALE_WINGS',
      },
    ],
  },
  FLETCHINDER: {
    nat_dex_id: 662,
    species: 'fletchinder',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 56,
      [STATS.SPECIAL_DEFENSE]: 52,
      [STATS.SPEED]: 84,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'GALE_WINGS',
      },
    ],
  },
  TALONFLAME: {
    nat_dex_id: 663,
    species: 'talonflame',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 81,
      [STATS.DEFENSE]: 71,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 69,
      [STATS.SPEED]: 126,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'GALE_WINGS',
      },
    ],
  },
  SCATTERBUG: {
    nat_dex_id: 664,
    species: 'scatterbug',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 27,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  SPEWPA: {
    nat_dex_id: 665,
    species: 'spewpa',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 22,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 27,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 29,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  VIVILLON: {
    nat_dex_id: 666,
    species: 'vivillon',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 89,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
  },
  LITLEO: {
    nat_dex_id: 667,
    species: 'litleo',
    types: [TYPES.FIRE, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 73,
      [STATS.SPECIAL_DEFENSE]: 54,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  PYROAR: {
    nat_dex_id: 668,
    species: 'pyroar',
    types: [TYPES.FIRE, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 86,
      [STATS.ATTACK]: 68,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 109,
      [STATS.SPECIAL_DEFENSE]: 66,
      [STATS.SPEED]: 106,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
  },
  FLABEBE: {
    nat_dex_id: 669,
    species: 'flabébé',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 38,
      [STATS.DEFENSE]: 39,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLOWER_VEIL',
      },
      {
        hidden: true,
        name: 'SYMBIOSIS',
      },
    ],
  },
  FLOETTE: {
    nat_dex_id: 670,
    species: 'floette',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 54,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 47,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 98,
      [STATS.SPEED]: 52,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLOWER_VEIL',
      },
      {
        hidden: true,
        name: 'SYMBIOSIS',
      },
    ],
  },
  FLORGES: {
    nat_dex_id: 671,
    species: 'florges',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 68,
      [STATS.SPECIAL_ATTACK]: 112,
      [STATS.SPECIAL_DEFENSE]: 154,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLOWER_VEIL',
      },
      {
        hidden: true,
        name: 'SYMBIOSIS',
      },
    ],
  },
  SKIDDO: {
    nat_dex_id: 672,
    species: 'skiddo',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 66,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 57,
      [STATS.SPEED]: 52,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'GRASS_PELT',
      },
    ],
  },
  GOGOAT: {
    nat_dex_id: 673,
    species: 'gogoat',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 123,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 97,
      [STATS.SPECIAL_DEFENSE]: 81,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'GRASS_PELT',
      },
    ],
  },
  PANCHAM: {
    nat_dex_id: 674,
    species: 'pancham',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 46,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  PANGORO: {
    nat_dex_id: 675,
    species: 'pangoro',
    types: [TYPES.FIGHTING, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 124,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 69,
      [STATS.SPECIAL_DEFENSE]: 71,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  FURFROU: {
    nat_dex_id: 676,
    species: 'furfrou',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 102,
    },
    abilities: [
      {
        hidden: false,
        name: 'FUR_COAT',
      },
    ],
  },
  ESPURR: {
    nat_dex_id: 677,
    species: 'espurr',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 54,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
  },
  MEOWSTIC: {
    nat_dex_id: 678,
    species: 'meowstic',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 76,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 81,
      [STATS.SPEED]: 104,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
  },
  HONEDGE: {
    nat_dex_id: 679,
    species: 'honedge',
    types: [TYPES.STEEL, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 37,
      [STATS.SPEED]: 28,
    },
    abilities: [
      {
        hidden: false,
        name: 'NO_GUARD',
      },
    ],
  },
  DOUBLADE: {
    nat_dex_id: 680,
    species: 'doublade',
    types: [TYPES.STEEL, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 150,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 49,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'NO_GUARD',
      },
    ],
  },
  AEGISLASH: {
    nat_dex_id: 681,
    species: 'aegislash',
    types: [TYPES.STEEL, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 140,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'STANCE_CHANGE',
      },
    ],
  },
  SPRITZEE: {
    nat_dex_id: 682,
    species: 'spritzee',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 23,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
  },
  AROMATISSE: {
    nat_dex_id: 683,
    species: 'aromatisse',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 101,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 99,
      [STATS.SPECIAL_DEFENSE]: 89,
      [STATS.SPEED]: 29,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
  },
  SWIRLIX: {
    nat_dex_id: 684,
    species: 'swirlix',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 48,
      [STATS.DEFENSE]: 66,
      [STATS.SPECIAL_ATTACK]: 59,
      [STATS.SPECIAL_DEFENSE]: 57,
      [STATS.SPEED]: 49,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWEET_VEIL',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  SLURPUFF: {
    nat_dex_id: 685,
    species: 'slurpuff',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 82,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 86,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWEET_VEIL',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
  },
  INKAY: {
    nat_dex_id: 686,
    species: 'inkay',
    types: [TYPES.DARK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 53,
      [STATS.ATTACK]: 54,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 37,
      [STATS.SPECIAL_DEFENSE]: 46,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'CONTRARY',
      },
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  MALAMAR: {
    nat_dex_id: 687,
    species: 'malamar',
    types: [TYPES.DARK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 86,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 88,
      [STATS.SPECIAL_ATTACK]: 68,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 73,
    },
    abilities: [
      {
        hidden: false,
        name: 'CONTRARY',
      },
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
  },
  BINACLE: {
    nat_dex_id: 688,
    species: 'binacle',
    types: [TYPES.ROCK, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 42,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 39,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOUGH_CLAWS',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  BARBARACLE: {
    nat_dex_id: 689,
    species: 'barbaracle',
    types: [TYPES.ROCK, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 54,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOUGH_CLAWS',
      },
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  SKRELP: {
    nat_dex_id: 690,
    species: 'skrelp',
    types: [TYPES.POISON, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  DRAGALGE: {
    nat_dex_id: 691,
    species: 'dragalge',
    types: [TYPES.POISON, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 97,
      [STATS.SPECIAL_DEFENSE]: 123,
      [STATS.SPEED]: 44,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  CLAUNCHER: {
    nat_dex_id: 692,
    species: 'clauncher',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 44,
    },
    abilities: [
      {
        hidden: false,
        name: 'MEGA_LAUNCHER',
      },
    ],
  },
  CLAWITZER: {
    nat_dex_id: 693,
    species: 'clawitzer',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 88,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 89,
      [STATS.SPEED]: 59,
    },
    abilities: [
      {
        hidden: false,
        name: 'MEGA_LAUNCHER',
      },
    ],
  },
  HELIOPTILE: {
    nat_dex_id: 694,
    species: 'helioptile',
    types: [TYPES.ELECTRIC, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 38,
      [STATS.DEFENSE]: 33,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 43,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
  },
  HELIOLISK: {
    nat_dex_id: 695,
    species: 'heliolisk',
    types: [TYPES.ELECTRIC, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 52,
      [STATS.SPECIAL_ATTACK]: 109,
      [STATS.SPECIAL_DEFENSE]: 94,
      [STATS.SPEED]: 109,
    },
    abilities: [
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
  },
  TYRUNT: {
    nat_dex_id: 696,
    species: 'tyrunt',
    types: [TYPES.ROCK, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 89,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  TYRANTRUM: {
    nat_dex_id: 697,
    species: 'tyrantrum',
    types: [TYPES.ROCK, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 82,
      [STATS.ATTACK]: 121,
      [STATS.DEFENSE]: 119,
      [STATS.SPECIAL_ATTACK]: 69,
      [STATS.SPECIAL_DEFENSE]: 59,
      [STATS.SPEED]: 71,
    },
    abilities: [
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'ROCK_HEAD',
      },
    ],
  },
  AMAURA: {
    nat_dex_id: 698,
    species: 'amaura',
    types: [TYPES.ROCK, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 77,
      [STATS.ATTACK]: 59,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 67,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 46,
    },
    abilities: [
      {
        hidden: false,
        name: 'REFRIGERATE',
      },
      {
        hidden: true,
        name: 'SNOW_WARNING',
      },
    ],
  },
  AURORUS: {
    nat_dex_id: 699,
    species: 'aurorus',
    types: [TYPES.ROCK, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 123,
      [STATS.ATTACK]: 77,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 99,
      [STATS.SPECIAL_DEFENSE]: 92,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'REFRIGERATE',
      },
      {
        hidden: true,
        name: 'SNOW_WARNING',
      },
    ],
  },
  SYLVEON: {
    nat_dex_id: 700,
    species: 'sylveon',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: true,
        name: 'PIXILATE',
      },
    ],
  },
  HAWLUCHA: {
    nat_dex_id: 701,
    species: 'hawlucha',
    types: [TYPES.FIGHTING, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 118,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  DEDENNE: {
    nat_dex_id: 702,
    species: 'dedenne',
    types: [TYPES.ELECTRIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 58,
      [STATS.DEFENSE]: 57,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 67,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'PLUS',
      },
    ],
  },
  CARBINK: {
    nat_dex_id: 703,
    species: 'carbink',
    types: [TYPES.ROCK, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 150,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 150,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  GOOMY: {
    nat_dex_id: 704,
    species: 'goomy',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'GOOEY',
      },
    ],
  },
  SLIGGOO: {
    nat_dex_id: 705,
    species: 'sliggoo',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 83,
      [STATS.SPECIAL_DEFENSE]: 113,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'GOOEY',
      },
    ],
  },
  GOODRA: {
    nat_dex_id: 706,
    species: 'goodra',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 150,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'GOOEY',
      },
    ],
  },
  KLEFKI: {
    nat_dex_id: 707,
    species: 'klefki',
    types: [TYPES.STEEL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 57,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 91,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 87,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
  },
  PHANTUMP: {
    nat_dex_id: 708,
    species: 'phantump',
    types: [TYPES.GHOST, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 43,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 38,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
  },
  TREVENANT: {
    nat_dex_id: 709,
    species: 'trevenant',
    types: [TYPES.GHOST, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 76,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 56,
    },
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
  },
  PUMPKABOO: {
    nat_dex_id: 710,
    species: 'pumpkaboo',
    types: [TYPES.GHOST, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 49,
      [STATS.ATTACK]: 66,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 44,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 51,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'INSOMNIA',
      },
    ],
  },
  GOURGEIST: {
    nat_dex_id: 711,
    species: 'gourgeist',
    types: [TYPES.GHOST, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 122,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 84,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'INSOMNIA',
      },
    ],
  },
  BERGMITE: {
    nat_dex_id: 712,
    species: 'bergmite',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 69,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 32,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 28,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  AVALUGG: {
    nat_dex_id: 713,
    species: 'avalugg',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 117,
      [STATS.DEFENSE]: 184,
      [STATS.SPECIAL_ATTACK]: 44,
      [STATS.SPECIAL_DEFENSE]: 46,
      [STATS.SPEED]: 28,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  NOIBAT: {
    nat_dex_id: 714,
    species: 'noibat',
    types: [TYPES.FLYING, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  NOIVERN: {
    nat_dex_id: 715,
    species: 'noivern',
    types: [TYPES.FLYING, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 97,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 123,
    },
    abilities: [
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  XERNEAS: {
    nat_dex_id: 716,
    species: 'xerneas',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 126,
      [STATS.ATTACK]: 131,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 131,
      [STATS.SPECIAL_DEFENSE]: 98,
      [STATS.SPEED]: 99,
    },
    abilities: [
      {
        hidden: false,
        name: 'FAIRY_AURA',
      },
    ],
  },
  YVELTAL: {
    nat_dex_id: 717,
    species: 'yveltal',
    types: [TYPES.DARK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 126,
      [STATS.ATTACK]: 131,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 131,
      [STATS.SPECIAL_DEFENSE]: 98,
      [STATS.SPEED]: 99,
    },
    abilities: [
      {
        hidden: false,
        name: 'DARK_AURA',
      },
    ],
  },
  ZYGARDE: {
    nat_dex_id: 718,
    species: 'zygarde',
    types: [TYPES.DRAGON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 108,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 121,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'AURA_BREAK',
      },
    ],
  },
  DIANCIE: {
    nat_dex_id: 719,
    species: 'diancie',
    types: [TYPES.ROCK, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 150,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 150,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
  },
  HOOPA: {
    nat_dex_id: 720,
    species: 'hoopa',
    types: [TYPES.PSYCHIC, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 150,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGICIAN',
      },
    ],
  },
  VOLCANION: {
    nat_dex_id: 721,
    species: 'volcanion',
    types: [TYPES.FIRE, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
    ],
  },
  ROWLET: {
    nat_dex_id: 722,
    species: 'rowlet',
    types: [TYPES.GRASS, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'LONG_REACH',
      },
    ],
  },
  DARTRIX: {
    nat_dex_id: 723,
    species: 'dartrix',
    types: [TYPES.GRASS, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 52,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'LONG_REACH',
      },
    ],
  },
  DECIDUEYE: {
    nat_dex_id: 724,
    species: 'decidueye',
    types: [TYPES.GRASS, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 107,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'LONG_REACH',
      },
    ],
  },
  LITTEN: {
    nat_dex_id: 725,
    species: 'litten',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  TORRACAT: {
    nat_dex_id: 726,
    species: 'torracat',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  INCINEROAR: {
    nat_dex_id: 727,
    species: 'incineroar',
    types: [TYPES.FIRE, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  POPPLIO: {
    nat_dex_id: 728,
    species: 'popplio',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 54,
      [STATS.DEFENSE]: 54,
      [STATS.SPECIAL_ATTACK]: 66,
      [STATS.SPECIAL_DEFENSE]: 56,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'LIQUID_VOICE',
      },
    ],
  },
  BRIONNE: {
    nat_dex_id: 729,
    species: 'brionne',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 69,
      [STATS.DEFENSE]: 69,
      [STATS.SPECIAL_ATTACK]: 91,
      [STATS.SPECIAL_DEFENSE]: 81,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'LIQUID_VOICE',
      },
    ],
  },
  PRIMARINA: {
    nat_dex_id: 730,
    species: 'primarina',
    types: [TYPES.WATER, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 74,
      [STATS.DEFENSE]: 74,
      [STATS.SPECIAL_ATTACK]: 126,
      [STATS.SPECIAL_DEFENSE]: 116,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'LIQUID_VOICE',
      },
    ],
  },
  PIKIPEK: {
    nat_dex_id: 731,
    species: 'pikipek',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'PICKUP',
      },
    ],
  },
  TRUMBEAK: {
    nat_dex_id: 732,
    species: 'trumbeak',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'PICKUP',
      },
    ],
  },
  TOUCANNON: {
    nat_dex_id: 733,
    species: 'toucannon',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
  },
  YUNGOOS: {
    nat_dex_id: 734,
    species: 'yungoos',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'STAKEOUT',
      },
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  GUMSHOOS: {
    nat_dex_id: 735,
    species: 'gumshoos',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'STAKEOUT',
      },
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
  },
  GRUBBIN: {
    nat_dex_id: 736,
    species: 'grubbin',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 47,
      [STATS.ATTACK]: 62,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 46,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
    ],
  },
  CHARJABUG: {
    nat_dex_id: 737,
    species: 'charjabug',
    types: [TYPES.BUG, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 57,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTERY',
      },
    ],
  },
  VIKAVOLT: {
    nat_dex_id: 738,
    species: 'vikavolt',
    types: [TYPES.BUG, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 77,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 145,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
  },
  CRABRAWLER: {
    nat_dex_id: 739,
    species: 'crabrawler',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 47,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 57,
      [STATS.SPECIAL_ATTACK]: 42,
      [STATS.SPECIAL_DEFENSE]: 47,
      [STATS.SPEED]: 63,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
  },
  CRABOMINABLE: {
    nat_dex_id: 740,
    species: 'crabominable',
    types: [TYPES.FIGHTING, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 97,
      [STATS.ATTACK]: 132,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 67,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
  },
  ORICORIO: {
    nat_dex_id: 741,
    species: 'oricorio',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 98,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 93,
    },
    abilities: [
      {
        hidden: false,
        name: 'DANCER',
      },
    ],
  },
  CUTIEFLY: {
    nat_dex_id: 742,
    species: 'cutiefly',
    types: [TYPES.BUG, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 84,
    },
    abilities: [
      {
        hidden: false,
        name: 'HONEY_GATHER',
      },
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'SWEET_VEIL',
      },
    ],
  },
  RIBOMBEE: {
    nat_dex_id: 743,
    species: 'ribombee',
    types: [TYPES.BUG, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 124,
    },
    abilities: [
      {
        hidden: false,
        name: 'HONEY_GATHER',
      },
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'SWEET_VEIL',
      },
    ],
  },
  ROCKRUFF: {
    nat_dex_id: 744,
    species: 'rockruff',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  LYCANROC: {
    nat_dex_id: 745,
    species: 'lycanroc',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 112,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
  },
  WISHIWASHI: {
    nat_dex_id: 746,
    species: 'wishiwashi',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SCHOOLING',
      },
    ],
  },
  MAREANIE: {
    nat_dex_id: 747,
    species: 'mareanie',
    types: [TYPES.POISON, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 43,
      [STATS.SPECIAL_DEFENSE]: 52,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'MERCILESS',
      },
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  TOXAPEX: {
    nat_dex_id: 748,
    species: 'toxapex',
    types: [TYPES.POISON, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 152,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 142,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'MERCILESS',
      },
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
  },
  MUDBRAY: {
    nat_dex_id: 749,
    species: 'mudbray',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'STAMINA',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  MUDSDALE: {
    nat_dex_id: 750,
    species: 'mudsdale',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'STAMINA',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
  },
  DEWPIDER: {
    nat_dex_id: 751,
    species: 'dewpider',
    types: [TYPES.WATER, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 52,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 72,
      [STATS.SPEED]: 27,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_BUBBLE',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  ARAQUANID: {
    nat_dex_id: 752,
    species: 'araquanid',
    types: [TYPES.WATER, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 92,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 132,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_BUBBLE',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
  },
  FOMANTIS: {
    nat_dex_id: 753,
    species: 'fomantis',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  LURANTIS: {
    nat_dex_id: 754,
    species: 'lurantis',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  MORELULL: {
    nat_dex_id: 755,
    species: 'morelull',
    types: [TYPES.GRASS, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  SHIINOTIC: {
    nat_dex_id: 756,
    species: 'shiinotic',
    types: [TYPES.GRASS, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
  },
  SALANDIT: {
    nat_dex_id: 757,
    species: 'salandit',
    types: [TYPES.POISON, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 44,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 71,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 77,
    },
    abilities: [
      {
        hidden: false,
        name: 'CORROSION',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
  },
  SALAZZLE: {
    nat_dex_id: 758,
    species: 'salazzle',
    types: [TYPES.POISON, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 111,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 117,
    },
    abilities: [
      {
        hidden: false,
        name: 'CORROSION',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
  },
  STUFFUL: {
    nat_dex_id: 759,
    species: 'stufful',
    types: [TYPES.NORMAL, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLUFFY',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'CUTE_CHARM',
      },
    ],
  },
  BEWEAR: {
    nat_dex_id: 760,
    species: 'bewear',
    types: [TYPES.NORMAL, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLUFFY',
      },
      {
        hidden: false,
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  BOUNSWEET: {
    nat_dex_id: 761,
    species: 'bounsweet',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 42,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 38,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 38,
      [STATS.SPEED]: 32,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'SWEET_VEIL',
      },
    ],
  },
  STEENEE: {
    nat_dex_id: 762,
    species: 'steenee',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 48,
      [STATS.SPEED]: 62,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'SWEET_VEIL',
      },
    ],
  },
  TSAREENA: {
    nat_dex_id: 763,
    species: 'tsareena',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 98,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 98,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: false,
        name: 'QUEENLY_MAJESTY',
      },
      {
        hidden: true,
        name: 'SWEET_VEIL',
      },
    ],
  },
  COMFEY: {
    nat_dex_id: 764,
    species: 'comfey',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 51,
      [STATS.ATTACK]: 52,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 82,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLOWER_VEIL',
      },
      {
        hidden: false,
        name: 'TRIAGE',
      },
      {
        hidden: true,
        name: 'NATURAL_CURE',
      },
    ],
  },
  ORANGURU: {
    nat_dex_id: 765,
    species: 'oranguru',
    types: [TYPES.NORMAL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'TELEPATHY',
      },
      {
        hidden: true,
        name: 'SYMBIOSIS',
      },
    ],
  },
  PASSIMIAN: {
    nat_dex_id: 766,
    species: 'passimian',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'RECEIVER',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  WIMPOD: {
    nat_dex_id: 767,
    species: 'wimpod',
    types: [TYPES.BUG, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 25,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'WIMP_OUT',
      },
    ],
  },
  GOLISOPOD: {
    nat_dex_id: 768,
    species: 'golisopod',
    types: [TYPES.BUG, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 140,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'EMERGENCY_EXIT',
      },
    ],
  },
  SANDYGAST: {
    nat_dex_id: 769,
    species: 'sandygast',
    types: [TYPES.GHOST, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_COMPACTION',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  PALOSSAND: {
    nat_dex_id: 770,
    species: 'palossand',
    types: [TYPES.GHOST, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_COMPACTION',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  PYUKUMUKU: {
    nat_dex_id: 771,
    species: 'pyukumuku',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 5,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNARDS_OUT',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
  },
  TYPE_NULL: {
    nat_dex_id: 772,
    species: 'type: null',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 59,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
    ],
  },
  SILVALLY: {
    nat_dex_id: 773,
    species: 'silvally',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'RKS_SYSTEM',
      },
    ],
  },
  MINIOR: {
    nat_dex_id: 774,
    species: 'minior',
    types: [TYPES.ROCK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELDS_DOWN',
      },
    ],
  },
  KOMALA: {
    nat_dex_id: 775,
    species: 'komala',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMATOSE',
      },
    ],
  },
  TURTONATOR: {
    nat_dex_id: 776,
    species: 'turtonator',
    types: [TYPES.FIRE, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 78,
      [STATS.DEFENSE]: 135,
      [STATS.SPECIAL_ATTACK]: 91,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
  },
  TOGEDEMARU: {
    nat_dex_id: 777,
    species: 'togedemaru',
    types: [TYPES.ELECTRIC, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 98,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 73,
      [STATS.SPEED]: 96,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_BARBS',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
  },
  MIMIKYU: {
    nat_dex_id: 778,
    species: 'mimikyu',
    types: [TYPES.GHOST, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 96,
    },
    abilities: [
      {
        hidden: false,
        name: 'DISGUISE',
      },
    ],
  },
  BRUXISH: {
    nat_dex_id: 779,
    species: 'bruxish',
    types: [TYPES.WATER, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 92,
    },
    abilities: [
      {
        hidden: false,
        name: 'DAZZLING',
      },
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
  },
  DRAMPA: {
    nat_dex_id: 780,
    species: 'drampa',
    types: [TYPES.NORMAL, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 91,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'BERSERK',
      },
      {
        hidden: false,
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
  },
  DHELMISE: {
    nat_dex_id: 781,
    species: 'dhelmise',
    types: [TYPES.GHOST, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 131,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 86,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEELWORKER',
      },
    ],
  },
  JANGMO_O: {
    nat_dex_id: 782,
    species: 'jangmo-o',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'BULLETPROOF',
      },
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  HAKAMO_O: {
    nat_dex_id: 783,
    species: 'hakamo-o',
    types: [TYPES.DRAGON, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'BULLETPROOF',
      },
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  KOMMO_O: {
    nat_dex_id: 784,
    species: 'kommo-o',
    types: [TYPES.DRAGON, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'BULLETPROOF',
      },
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
  },
  TAPU_KOKO: {
    nat_dex_id: 785,
    species: 'tapu koko',
    types: [TYPES.ELECTRIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'ELECTRIC_SURGE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  TAPU_LELE: {
    nat_dex_id: 786,
    species: 'tapu lele',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'PSYCHIC_SURGE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  TAPU_BULU: {
    nat_dex_id: 787,
    species: 'tapu bulu',
    types: [TYPES.GRASS, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'GRASSY_SURGE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  TAPU_FINI: {
    nat_dex_id: 788,
    species: 'tapu fini',
    types: [TYPES.WATER, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'MISTY_SURGE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  COSMOG: {
    nat_dex_id: 789,
    species: 'cosmog',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 43,
      [STATS.ATTACK]: 29,
      [STATS.DEFENSE]: 31,
      [STATS.SPECIAL_ATTACK]: 29,
      [STATS.SPECIAL_DEFENSE]: 31,
      [STATS.SPEED]: 37,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNAWARE',
      },
    ],
  },
  COSMOEM: {
    nat_dex_id: 790,
    species: 'cosmoem',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 43,
      [STATS.ATTACK]: 29,
      [STATS.DEFENSE]: 131,
      [STATS.SPECIAL_ATTACK]: 29,
      [STATS.SPECIAL_DEFENSE]: 131,
      [STATS.SPEED]: 37,
    },
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
  },
  SOLGALEO: {
    nat_dex_id: 791,
    species: 'solgaleo',
    types: [TYPES.PSYCHIC, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 137,
      [STATS.ATTACK]: 137,
      [STATS.DEFENSE]: 107,
      [STATS.SPECIAL_ATTACK]: 113,
      [STATS.SPECIAL_DEFENSE]: 89,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'FULL_METAL_BODY',
      },
    ],
  },
  LUNALA: {
    nat_dex_id: 792,
    species: 'lunala',
    types: [TYPES.PSYCHIC, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 137,
      [STATS.ATTACK]: 113,
      [STATS.DEFENSE]: 89,
      [STATS.SPECIAL_ATTACK]: 137,
      [STATS.SPECIAL_DEFENSE]: 107,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHADOW_SHIELD',
      },
    ],
  },
  NIHILEGO: {
    nat_dex_id: 793,
    species: 'nihilego',
    types: [TYPES.ROCK, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 109,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 47,
      [STATS.SPECIAL_ATTACK]: 127,
      [STATS.SPECIAL_DEFENSE]: 131,
      [STATS.SPEED]: 103,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  BUZZWOLE: {
    nat_dex_id: 794,
    species: 'buzzwole',
    types: [TYPES.BUG, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 107,
      [STATS.ATTACK]: 139,
      [STATS.DEFENSE]: 139,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 53,
      [STATS.SPEED]: 79,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  PHEROMOSA: {
    nat_dex_id: 795,
    species: 'pheromosa',
    types: [TYPES.BUG, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 137,
      [STATS.DEFENSE]: 37,
      [STATS.SPECIAL_ATTACK]: 137,
      [STATS.SPECIAL_DEFENSE]: 37,
      [STATS.SPEED]: 151,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  XURKITREE: {
    nat_dex_id: 796,
    species: 'xurkitree',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 83,
      [STATS.ATTACK]: 89,
      [STATS.DEFENSE]: 71,
      [STATS.SPECIAL_ATTACK]: 173,
      [STATS.SPECIAL_DEFENSE]: 71,
      [STATS.SPEED]: 83,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  CELESTEELA: {
    nat_dex_id: 797,
    species: 'celesteela',
    types: [TYPES.STEEL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 97,
      [STATS.ATTACK]: 101,
      [STATS.DEFENSE]: 103,
      [STATS.SPECIAL_ATTACK]: 107,
      [STATS.SPECIAL_DEFENSE]: 101,
      [STATS.SPEED]: 61,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  KARTANA: {
    nat_dex_id: 798,
    species: 'kartana',
    types: [TYPES.GRASS, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 181,
      [STATS.DEFENSE]: 131,
      [STATS.SPECIAL_ATTACK]: 59,
      [STATS.SPECIAL_DEFENSE]: 31,
      [STATS.SPEED]: 109,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  GUZZLORD: {
    nat_dex_id: 799,
    species: 'guzzlord',
    types: [TYPES.DARK, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 223,
      [STATS.ATTACK]: 101,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 97,
      [STATS.SPECIAL_DEFENSE]: 53,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  NECROZMA: {
    nat_dex_id: 800,
    species: 'necrozma',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 97,
      [STATS.ATTACK]: 107,
      [STATS.DEFENSE]: 101,
      [STATS.SPECIAL_ATTACK]: 127,
      [STATS.SPECIAL_DEFENSE]: 89,
      [STATS.SPEED]: 79,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRISM_ARMOR',
      },
    ],
  },
  MAGEARNA: {
    nat_dex_id: 801,
    species: 'magearna',
    types: [TYPES.STEEL, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SOUL_HEART',
      },
    ],
  },
  MARSHADOW: {
    nat_dex_id: 802,
    species: 'marshadow',
    types: [TYPES.FIGHTING, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 125,
    },
    abilities: [
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
    ],
  },
  POIPOLE: {
    nat_dex_id: 803,
    species: 'poipole',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 67,
      [STATS.SPECIAL_ATTACK]: 73,
      [STATS.SPECIAL_DEFENSE]: 67,
      [STATS.SPEED]: 73,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  NAGANADEL: {
    nat_dex_id: 804,
    species: 'naganadel',
    types: [TYPES.POISON, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 73,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 73,
      [STATS.SPECIAL_ATTACK]: 127,
      [STATS.SPECIAL_DEFENSE]: 73,
      [STATS.SPEED]: 121,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  STAKATAKA: {
    nat_dex_id: 805,
    species: 'stakataka',
    types: [TYPES.ROCK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 131,
      [STATS.DEFENSE]: 211,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 101,
      [STATS.SPEED]: 13,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  BLACEPHALON: {
    nat_dex_id: 806,
    species: 'blacephalon',
    types: [TYPES.FIRE, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 53,
      [STATS.ATTACK]: 127,
      [STATS.DEFENSE]: 53,
      [STATS.SPECIAL_ATTACK]: 151,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 107,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
  },
  ZERAORA: {
    nat_dex_id: 807,
    species: 'zeraora',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 112,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 102,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 143,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
    ],
  },
  MELTAN: {
    nat_dex_id: 808,
    species: 'meltan',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 46,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 34,
    },
    abilities: [
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
    ],
  },
  MELMETAL: {
    nat_dex_id: 809,
    species: 'melmetal',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 135,
      [STATS.ATTACK]: 143,
      [STATS.DEFENSE]: 143,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 34,
    },
    abilities: [
      {
        hidden: false,
        name: 'IRON_FIST',
      },
    ],
  },
  GROOKEY: {
    nat_dex_id: 810,
    species: 'grookey',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'GRASSY_SURGE',
      },
    ],
  },
  THWACKEY: {
    nat_dex_id: 811,
    species: 'thwackey',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'GRASSY_SURGE',
      },
    ],
  },
  RILLABOOM: {
    nat_dex_id: 812,
    species: 'rillaboom',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'GRASSY_SURGE',
      },
    ],
  },
  SCORBUNNY: {
    nat_dex_id: 813,
    species: 'scorbunny',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 71,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 69,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'LIBERO',
      },
    ],
  },
  RABOOT: {
    nat_dex_id: 814,
    species: 'raboot',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 86,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 94,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'LIBERO',
      },
    ],
  },
  CINDERACE: {
    nat_dex_id: 815,
    species: 'cinderace',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 116,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 119,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'LIBERO',
      },
    ],
  },
  SOBBLE: {
    nat_dex_id: 816,
    species: 'sobble',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  DRIZZILE: {
    nat_dex_id: 817,
    species: 'drizzile',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  INTELEON: {
    nat_dex_id: 818,
    species: 'inteleon',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
  },
  SKWOVET: {
    nat_dex_id: 819,
    species: 'skwovet',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  GREEDENT: {
    nat_dex_id: 820,
    species: 'greedent',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
  },
  ROOKIDEE: {
    nat_dex_id: 821,
    species: 'rookidee',
    types: [TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 47,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 33,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 57,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
  },
  CORVISQUIRE: {
    nat_dex_id: 822,
    species: 'corvisquire',
    types: [TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 67,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 43,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 77,
    },
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
  },
  CORVIKNIGHT: {
    nat_dex_id: 823,
    species: 'corviknight',
    types: [TYPES.FLYING, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 98,
      [STATS.ATTACK]: 87,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 67,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'MIRROR_ARMOR',
      },
    ],
  },
  BLIPBUG: {
    nat_dex_id: 824,
    species: 'blipbug',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 25,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 25,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  DOTTLER: {
    nat_dex_id: 825,
    species: 'dottler',
    types: [TYPES.BUG, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  ORBEETLE: {
    nat_dex_id: 826,
    species: 'orbeetle',
    types: [TYPES.BUG, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
  },
  NICKIT: {
    nat_dex_id: 827,
    species: 'nickit',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 28,
      [STATS.DEFENSE]: 28,
      [STATS.SPECIAL_ATTACK]: 47,
      [STATS.SPECIAL_DEFENSE]: 52,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'STAKEOUT',
      },
    ],
  },
  THIEVUL: {
    nat_dex_id: 828,
    species: 'thievul',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 58,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 87,
      [STATS.SPECIAL_DEFENSE]: 92,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'STAKEOUT',
      },
    ],
  },
  GOSSIFLEUR: {
    nat_dex_id: 829,
    species: 'gossifleur',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 10,
    },
    abilities: [
      {
        hidden: false,
        name: 'COTTON_DOWN',
      },
      {
        hidden: false,
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'EFFECT_SPORE',
      },
    ],
  },
  ELDEGOSS: {
    nat_dex_id: 830,
    species: 'eldegoss',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'COTTON_DOWN',
      },
      {
        hidden: false,
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'EFFECT_SPORE',
      },
    ],
  },
  WOOLOO: {
    nat_dex_id: 831,
    species: 'wooloo',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 42,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 48,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLUFFY',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
  },
  DUBWOOL: {
    nat_dex_id: 832,
    species: 'dubwool',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 88,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLUFFY',
      },
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
  },
  CHEWTLE: {
    nat_dex_id: 833,
    species: 'chewtle',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 38,
      [STATS.SPECIAL_DEFENSE]: 38,
      [STATS.SPEED]: 44,
    },
    abilities: [
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  DREDNAW: {
    nat_dex_id: 834,
    species: 'drednaw',
    types: [TYPES.WATER, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 48,
      [STATS.SPECIAL_DEFENSE]: 68,
      [STATS.SPEED]: 74,
    },
    abilities: [
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
  },
  YAMPER: {
    nat_dex_id: 835,
    species: 'yamper',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 59,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 26,
    },
    abilities: [
      {
        hidden: false,
        name: 'BALL_FETCH',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
  },
  BOLTUND: {
    nat_dex_id: 836,
    species: 'boltund',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 69,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 121,
    },
    abilities: [
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'COMPETITIVE',
      },
    ],
  },
  ROLYCOLY: {
    nat_dex_id: 837,
    species: 'rolycoly',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEAM_ENGINE',
      },
      {
        hidden: false,
        name: 'HEATPROOF',
      },
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
  },
  CARKOL: {
    nat_dex_id: 838,
    species: 'carkol',
    types: [TYPES.ROCK, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEAM_ENGINE',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
  },
  COALOSSAL: {
    nat_dex_id: 839,
    species: 'coalossal',
    types: [TYPES.ROCK, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEAM_ENGINE',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
  },
  APPLIN: {
    nat_dex_id: 840,
    species: 'applin',
    types: [TYPES.GRASS, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIPEN',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
  },
  FLAPPLE: {
    nat_dex_id: 841,
    species: 'flapple',
    types: [TYPES.GRASS, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIPEN',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
  },
  APPLETUN: {
    nat_dex_id: 842,
    species: 'appletun',
    types: [TYPES.GRASS, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'RIPEN',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
  },
  SILICOBRA: {
    nat_dex_id: 843,
    species: 'silicobra',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 57,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 46,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_SPIT',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  SANDACONDA: {
    nat_dex_id: 844,
    species: 'sandaconda',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 107,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 71,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_SPIT',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
  },
  CRAMORANT: {
    nat_dex_id: 845,
    species: 'cramorant',
    types: [TYPES.FLYING, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'GULP_MISSILE',
      },
    ],
  },
  ARROKUDA: {
    nat_dex_id: 846,
    species: 'arrokuda',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 41,
      [STATS.ATTACK]: 63,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 66,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'PROPELLER_TAIL',
      },
    ],
  },
  BARRASKEWDA: {
    nat_dex_id: 847,
    species: 'barraskewda',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 123,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 136,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'PROPELLER_TAIL',
      },
    ],
  },
  TOXEL: {
    nat_dex_id: 848,
    species: 'toxel',
    types: [TYPES.ELECTRIC, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 38,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 54,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'RATTLED',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'KLUTZ',
      },
    ],
  },
  TOXTRICITY: {
    nat_dex_id: 849,
    species: 'toxtricity',
    types: [TYPES.ELECTRIC, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 98,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 114,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'PUNK_ROCK',
      },
      {
        hidden: false,
        name: 'PLUS',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  SIZZLIPEDE: {
    nat_dex_id: 850,
    species: 'sizzlipede',
    types: [TYPES.FIRE, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: false,
        name: 'WHITE_SMOKE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
  },
  CENTISKORCH: {
    nat_dex_id: 851,
    species: 'centiskorch',
    types: [TYPES.FIRE, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: false,
        name: 'WHITE_SMOKE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
  },
  CLOBBOPUS: {
    nat_dex_id: 852,
    species: 'clobbopus',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 68,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 32,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  GRAPPLOCT: {
    nat_dex_id: 853,
    species: 'grapploct',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 118,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 42,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
  },
  SINISTEA: {
    nat_dex_id: 854,
    species: 'sinistea',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 54,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  POLTEAGEIST: {
    nat_dex_id: 855,
    species: 'polteageist',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 134,
      [STATS.SPECIAL_DEFENSE]: 114,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  HATENNA: {
    nat_dex_id: 856,
    species: 'hatenna',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 42,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 56,
      [STATS.SPECIAL_DEFENSE]: 53,
      [STATS.SPEED]: 39,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
  },
  HATTREM: {
    nat_dex_id: 857,
    species: 'hattrem',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 57,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 86,
      [STATS.SPECIAL_DEFENSE]: 73,
      [STATS.SPEED]: 49,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
  },
  HATTERENE: {
    nat_dex_id: 858,
    species: 'hatterene',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 57,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 136,
      [STATS.SPECIAL_DEFENSE]: 103,
      [STATS.SPEED]: 29,
    },
    abilities: [
      {
        hidden: false,
        name: 'HEALER',
      },
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
  },
  IMPIDIMP: {
    nat_dex_id: 859,
    species: 'impidimp',
    types: [TYPES.DARK, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  MORGREM: {
    nat_dex_id: 860,
    species: 'morgrem',
    types: [TYPES.DARK, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  GRIMMSNARL: {
    nat_dex_id: 861,
    species: 'grimmsnarl',
    types: [TYPES.DARK, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRANKSTER',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
  },
  OBSTAGOON: {
    nat_dex_id: 862,
    species: 'obstagoon',
    types: [TYPES.DARK, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 93,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 101,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 81,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'RECKLESS',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  PERRSERKER: {
    nat_dex_id: 863,
    species: 'perrserker',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: false,
        name: 'TOUGH_CLAWS',
      },
      {
        hidden: true,
        name: 'STEELY_SPIRIT',
      },
    ],
  },
  CURSOLA: {
    nat_dex_id: 864,
    species: 'cursola',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 145,
      [STATS.SPECIAL_DEFENSE]: 130,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'PERISH_BODY',
      },
    ],
  },
  SIRFETCHD: {
    nat_dex_id: 865,
    species: 'sirfetch\'d',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 62,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 68,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
  },
  MR_RIME: {
    nat_dex_id: 866,
    species: 'mr. rime',
    types: [TYPES.ICE, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: false,
        name: 'SCREEN_CLEANER',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
  },
  RUNERIGUS: {
    nat_dex_id: 867,
    species: 'runerigus',
    types: [TYPES.GROUND, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 145,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'WANDERING_SPIRIT',
      },
    ],
  },
  MILCERY: {
    nat_dex_id: 868,
    species: 'milcery',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 61,
      [STATS.SPEED]: 34,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWEET_VEIL',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
  },
  ALCREMIE: {
    nat_dex_id: 869,
    species: 'alcremie',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 121,
      [STATS.SPEED]: 64,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWEET_VEIL',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
  },
  FALINKS: {
    nat_dex_id: 870,
    species: 'falinks',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
  },
  PINCURCHIN: {
    nat_dex_id: 871,
    species: 'pincurchin',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 101,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 91,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 15,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: true,
        name: 'ELECTRIC_SURGE',
      },
    ],
  },
  SNOM: {
    nat_dex_id: 872,
    species: 'snom',
    types: [TYPES.ICE, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'ICE_SCALES',
      },
    ],
  },
  FROSMOTH: {
    nat_dex_id: 873,
    species: 'frosmoth',
    types: [TYPES.ICE, TYPES.BUG],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
      {
        hidden: true,
        name: 'ICE_SCALES',
      },
    ],
  },
  STONJOURNER: {
    nat_dex_id: 874,
    species: 'stonjourner',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 135,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'POWER_SPOT',
      },
    ],
  },
  EISCUE: {
    nat_dex_id: 875,
    species: 'eiscue',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'ICE_FACE',
      },
    ],
  },
  INDEEDEE: {
    nat_dex_id: 876,
    species: 'indeedee',
    types: [TYPES.PSYCHIC, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'PSYCHIC_SURGE',
      },
    ],
  },
  MORPEKO: {
    nat_dex_id: 877,
    species: 'morpeko',
    types: [TYPES.ELECTRIC, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 58,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 58,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 58,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'HUNGER_SWITCH',
      },
    ],
  },
  CUFANT: {
    nat_dex_id: 878,
    species: 'cufant',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 49,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 49,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  COPPERAJAH: {
    nat_dex_id: 879,
    species: 'copperajah',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 122,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 69,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 69,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
  },
  DRACOZOLT: {
    nat_dex_id: 880,
    species: 'dracozolt',
    types: [TYPES.ELECTRIC, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: true,
        name: 'SAND_RUSH',
      },
    ],
  },
  ARCTOZOLT: {
    nat_dex_id: 881,
    species: 'arctozolt',
    types: [TYPES.ELECTRIC, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'SLUSH_RUSH',
      },
    ],
  },
  DRACOVISH: {
    nat_dex_id: 882,
    species: 'dracovish',
    types: [TYPES.WATER, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'SAND_RUSH',
      },
    ],
  },
  ARCTOVISH: {
    nat_dex_id: 883,
    species: 'arctovish',
    types: [TYPES.WATER, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'SLUSH_RUSH',
      },
    ],
  },
  DURALUDON: {
    nat_dex_id: 884,
    species: 'duraludon',
    types: [TYPES.STEEL, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'LIGHT_METAL',
      },
      {
        hidden: false,
        name: 'HEAVY_METAL',
      },
      {
        hidden: true,
        name: 'STALWART',
      },
    ],
  },
  DREEPY: {
    nat_dex_id: 885,
    species: 'dreepy',
    types: [TYPES.DRAGON, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 28,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 82,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  DRAKLOAK: {
    nat_dex_id: 886,
    species: 'drakloak',
    types: [TYPES.DRAGON, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 102,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  DRAGAPULT: {
    nat_dex_id: 887,
    species: 'dragapult',
    types: [TYPES.DRAGON, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 142,
    },
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
  },
  ZACIAN: {
    nat_dex_id: 888,
    species: 'zacian',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 92,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 138,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTREPID_SWORD',
      },
    ],
  },
  ZAMAZENTA: {
    nat_dex_id: 889,
    species: 'zamazenta',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 92,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 138,
    },
    abilities: [
      {
        hidden: false,
        name: 'DAUNTLESS_SHIELD',
      },
    ],
  },
  ETERNATUS: {
    nat_dex_id: 890,
    species: 'eternatus',
    types: [TYPES.POISON, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 140,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 145,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
  },
  KUBFU: {
    nat_dex_id: 891,
    species: 'kubfu',
    types: [TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
  },
  URSHIFU: {
    nat_dex_id: 892,
    species: 'urshifu',
    types: [TYPES.FIGHTING, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 97,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNSEEN_FIST',
      },
    ],
  },
  ZARUDE: {
    nat_dex_id: 893,
    species: 'zarude',
    types: [TYPES.DARK, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
    ],
  },
  REGIELEKI: {
    nat_dex_id: 894,
    species: 'regieleki',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 200,
    },
    abilities: [
      {
        hidden: false,
        name: 'TRANSISTOR',
      },
    ],
  },
  REGIDRAGO: {
    nat_dex_id: 895,
    species: 'regidrago',
    types: [TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 200,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'DRAGONS_MAW',
      },
    ],
  },
  GLASTRIER: {
    nat_dex_id: 896,
    species: 'glastrier',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 145,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHILLING_NEIGH',
      },
    ],
  },
  SPECTRIER: {
    nat_dex_id: 897,
    species: 'spectrier',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 145,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 130,
    },
    abilities: [
      {
        hidden: false,
        name: 'GRIM_NEIGH',
      },
    ],
  },
  CALYREX: {
    nat_dex_id: 898,
    species: 'calyrex',
    types: [TYPES.PSYCHIC, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNNERVE',
      },
    ],
  },
  WYRDEER: {
    nat_dex_id: 899,
    species: 'wyrdeer',
    types: [TYPES.NORMAL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 103,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
  },
  KLEAVOR: {
    nat_dex_id: 900,
    species: 'kleavor',
    types: [TYPES.BUG, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'SHARPNESS',
      },
    ],
  },
  URSALUNA: {
    nat_dex_id: 901,
    species: 'ursaluna',
    types: [TYPES.GROUND, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 130,
      [STATS.ATTACK]: 140,
      [STATS.DEFENSE]: 105,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
      {
        hidden: false,
        name: 'BULLETPROOF',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
  },
  BASCULEGION: {
    nat_dex_id: 902,
    species: 'basculegion',
    types: [TYPES.WATER, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 112,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 78,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'ADAPTABILITY',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
  },
  SNEASLER: {
    nat_dex_id: 903,
    species: 'sneasler',
    types: [TYPES.FIGHTING, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
  },
  OVERQWIL: {
    nat_dex_id: 904,
    species: 'overqwil',
    types: [TYPES.DARK, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
  },
  ENAMORUS: {
    nat_dex_id: 905,
    species: 'enamorus',
    types: [TYPES.FAIRY, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 106,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
  },
  SPRIGATITO: {
    nat_dex_id: 906,
    species: 'Sprigatito',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 61,
      [STATS.DEFENSE]: 54,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 4.1,
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  FLORAGATO: {
    nat_dex_id: 907,
    species: 'Floragato',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 83,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    happiness: 50,
    height: 0.9,
    weight: 12.2,
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  MEOWSCARADA: {
    nat_dex_id: 908,
    species: 'Meowscarada',
    types: [TYPES.GRASS, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 76,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 81,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 123,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    happiness: 50,
    height: 1.5,
    weight: 31.2,
    base_exp_yield: 265,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  FUECOCO: {
    nat_dex_id: 909,
    species: 'Fuecoco',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 67,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 59,
      [STATS.SPECIAL_ATTACK]: 63,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 36,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 9.8,
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  CROCALOR: {
    nat_dex_id: 910,
    species: 'Crocalor',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 81,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 58,
      [STATS.SPEED]: 49,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    happiness: 50,
    height: 1,
    weight: 30.7,
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  SKELEDIRGE: {
    nat_dex_id: 911,
    species: 'Skeledirge',
    types: [TYPES.FIRE, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 104,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 66,
    },
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    happiness: 50,
    height: 1.6,
    weight: 326.5,
    base_exp_yield: 265,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  QUAXLY: {
    nat_dex_id: 912,
    species: 'Quaxly',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    happiness: 50,
    height: 0.5,
    weight: 6.1,
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  QUAXWELL: {
    nat_dex_id: 913,
    species: 'Quaxwell',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 21.5,
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  QUAQUAVAL: {
    nat_dex_id: 914,
    species: 'Quaquaval',
    types: [TYPES.WATER, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    happiness: 50,
    height: 1.8,
    weight: 61.9,
    base_exp_yield: 265,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  LECHONK: {
    nat_dex_id: 915,
    species: 'Lechonk',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 54,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'AROMA_VEIL',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    happiness: 50,
    height: 0.5,
    weight: 10.2,
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
  },
  OINKOLOGNE: {
    nat_dex_id: 916,
    species: 'Oinkologne',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 59,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'LINGERING_AROMA',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    happiness: 50,
    height: 1,
    weight: 120,
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
  },
  TAROUNTULA: {
    nat_dex_id: 917,
    species: 'Tarountula',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 41,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 29,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: true,
        name: 'STAKEOUT',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 4,
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
  },
  SPIDOPS: {
    nat_dex_id: 918,
    species: 'Spidops',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 79,
      [STATS.DEFENSE]: 92,
      [STATS.SPECIAL_ATTACK]: 52,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: true,
        name: 'STAKEOUT',
      },
    ],
    happiness: 50,
    height: 1,
    weight: 16.5,
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
  },
  NYMBLE: {
    nat_dex_id: 919,
    species: 'Nymble',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 33,
      [STATS.ATTACK]: 46,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 21,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
    happiness: 50,
    height: 0.2,
    weight: 1,
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  LOKIX: {
    nat_dex_id: 920,
    species: 'Lokix',
    types: [TYPES.BUG, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 102,
      [STATS.DEFENSE]: 78,
      [STATS.SPECIAL_ATTACK]: 52,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 92,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
    happiness: 50,
    height: 1,
    weight: 17.5,
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
  },
  PAWMI: {
    nat_dex_id: 921,
    species: 'Pawmi',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 2.5,
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  PAWMO: {
    nat_dex_id: 922,
    species: 'Pawmo',
    types: [TYPES.ELECTRIC, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 6.5,
    base_exp_yield: 140,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 80,
  },
  PAWMOT: {
    nat_dex_id: 923,
    species: 'Pawmot',
    types: [TYPES.ELECTRIC, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    happiness: 50,
    height: 0.9,
    weight: 41,
    base_exp_yield: 245,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  TANDEMAUS: {
    nat_dex_id: 924,
    species: 'Tandemaus',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 18,
    base_exp_yield: 61,
    growth: GROWTH.FAST,
    capture_rate: 150,
  },
  MAUSHOLD: {
    nat_dex_id: 925,
    species: 'Maushold',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 111,
    },
    abilities: [
      {
        hidden: false,
        name: 'FRIEND_GUARD',
      },
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 2.3,
    base_exp_yield: 168,
    growth: GROWTH.FAST,
    capture_rate: 75,
  },
  FIDOUGH: {
    nat_dex_id: 926,
    species: 'Fidough',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 37,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'KLUTZ',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 10.9,
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  DACHSBUN: {
    nat_dex_id: 927,
    species: 'Dachsbun',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 57,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'WELL_BAKED_BODY',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
    happiness: 50,
    height: 0.5,
    weight: 14.9,
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
  },
  SMOLIV: {
    nat_dex_id: 928,
    species: 'Smoliv',
    types: [TYPES.GRASS, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 41,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 51,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 6.5,
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
  },
  DOLLIV: {
    nat_dex_id: 929,
    species: 'Dolliv',
    types: [TYPES.GRASS, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 53,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 78,
      [STATS.SPECIAL_DEFENSE]: 78,
      [STATS.SPEED]: 33,
    },
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 11.9,
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
  },
  ARBOLIVA: {
    nat_dex_id: 930,
    species: 'Arboliva',
    types: [TYPES.GRASS, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 78,
      [STATS.ATTACK]: 69,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 109,
      [STATS.SPEED]: 39,
    },
    abilities: [
      {
        hidden: false,
        name: 'SEED_SOWER',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    happiness: 50,
    height: 1.4,
    weight: 48.2,
    base_exp_yield: 246,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  SQUAWKABILLY: {
    nat_dex_id: 931,
    species: 'Squawkabilly',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 82,
      [STATS.ATTACK]: 96,
      [STATS.DEFENSE]: 51,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 51,
      [STATS.SPEED]: 92,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: true,
        name: 'GUTS',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 2.4,
    base_exp_yield: 146,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  NACLI: {
    nat_dex_id: 932,
    species: 'Nacli',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 25,
    },
    abilities: [
      {
        hidden: false,
        name: 'PURIFYING_SALT',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'CLEAR_BODY',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 16,
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
  },
  NACLSTACK: {
    nat_dex_id: 933,
    species: 'Naclstack',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'PURIFYING_SALT',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'CLEAR_BODY',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 105,
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
  },
  GARGANACL: {
    nat_dex_id: 934,
    species: 'Garganacl',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'PURIFYING_SALT',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'CLEAR_BODY',
      },
    ],
    happiness: 50,
    height: 2.3,
    weight: 240,
    base_exp_yield: 250,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  CHARCADET: {
    nat_dex_id: 935,
    species: 'Charcadet',
    types: [TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 10.5,
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 90,
  },
  ARMAROUGE: {
    nat_dex_id: 936,
    species: 'Armarouge',
    types: [TYPES.FIRE, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    happiness: 50,
    height: 1.5,
    weight: 85,
    base_exp_yield: 251,
    growth: GROWTH.SLOW,
    capture_rate: 10,
  },
  CERULEDGE: {
    nat_dex_id: 937,
    species: 'Ceruledge',
    types: [TYPES.FIRE, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 125,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    happiness: 50,
    height: 1.6,
    weight: 62,
    base_exp_yield: 251,
    growth: GROWTH.SLOW,
    capture_rate: 10,
  },
  TADBULB: {
    nat_dex_id: 938,
    species: 'Tadbulb',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 61,
      [STATS.ATTACK]: 31,
      [STATS.DEFENSE]: 41,
      [STATS.SPECIAL_ATTACK]: 59,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 2.7,
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  BELLIBOLT: {
    nat_dex_id: 939,
    species: 'Bellibolt',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 109,
      [STATS.ATTACK]: 64,
      [STATS.DEFENSE]: 91,
      [STATS.SPECIAL_ATTACK]: 103,
      [STATS.SPECIAL_DEFENSE]: 83,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'ELECTROMORPHOSIS',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 113,
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 50,
  },
  WATTREL: {
    nat_dex_id: 940,
    species: 'Wattrel',
    types: [TYPES.ELECTRIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'WIND_POWER',
      },
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: true,
        name: 'COMPETITIVE',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 3.6,
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
  },
  KILOWATTREL: {
    nat_dex_id: 941,
    species: 'Kilowattrel',
    types: [TYPES.ELECTRIC, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 125,
    },
    abilities: [
      {
        hidden: false,
        name: 'WIND_POWER',
      },
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: true,
        name: 'COMPETITIVE',
      },
    ],
    happiness: 50,
    height: 1.4,
    weight: 38.6,
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  MASCHIFF: {
    nat_dex_id: 942,
    species: 'Maschiff',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 78,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 51,
      [STATS.SPEED]: 51,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: true,
        name: 'STAKEOUT',
      },
    ],
    happiness: 50,
    height: 0.5,
    weight: 16,
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 150,
  },
  MABOSSTIFF: {
    nat_dex_id: 943,
    species: 'Mabosstiff',
    types: [TYPES.DARK],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'GUARD_DOG',
      },
      {
        hidden: true,
        name: 'STAKEOUT',
      },
    ],
    happiness: 50,
    height: 1.1,
    weight: 61,
    base_exp_yield: 178,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
  },
  SHROODLE: {
    nat_dex_id: 944,
    species: 'Shroodle',
    types: [TYPES.POISON, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: false,
        name: 'PICKPOCKET',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    happiness: 50,
    height: 0.2,
    weight: 0.7,
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  GRAFAIAI: {
    nat_dex_id: 945,
    species: 'Grafaiai',
    types: [TYPES.POISON, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 63,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 72,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: false,
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    happiness: 50,
    height: 0.7,
    weight: 27.2,
    base_exp_yield: 178,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
  },
  BRAMBLIN: {
    nat_dex_id: 946,
    species: 'Bramblin',
    types: [TYPES.GRASS, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'WIND_RIDER',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 0.6,
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  BRAMBLEGHAST: {
    nat_dex_id: 947,
    species: 'Brambleghast',
    types: [TYPES.GRASS, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'WIND_RIDER',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 6,
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  TOEDSCOOL: {
    nat_dex_id: 948,
    species: 'Toedscool',
    types: [TYPES.GROUND, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'MYCELIUM_MIGHT',
      },
    ],
    happiness: 50,
    height: 0.9,
    weight: 33,
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  TOEDSCRUEL: {
    nat_dex_id: 949,
    species: 'Toedscruel',
    types: [TYPES.GROUND, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'MYCELIUM_MIGHT',
      },
    ],
    happiness: 50,
    height: 1.9,
    weight: 220,
    base_exp_yield: 182,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  KLAWF: {
    nat_dex_id: 950,
    species: 'Klawf',
    types: [TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'ANGER_SHELL',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    happiness: 50,
    height: 1.3,
    weight: 79,
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
  },
  CAPSAKID: {
    nat_dex_id: 951,
    species: 'Capsakid',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 62,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 62,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: true,
        name: 'KLUTZ',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 3,
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  SCOVILLAIN: {
    nat_dex_id: 952,
    species: 'Scovillain',
    types: [TYPES.GRASS, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 108,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 108,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
    happiness: 50,
    height: 0.9,
    weight: 15,
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
  },
  RELLOR: {
    nat_dex_id: 953,
    species: 'Rellor',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 41,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 31,
      [STATS.SPECIAL_DEFENSE]: 58,
      [STATS.SPEED]: 30,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'SHED_SKIN',
      },
    ],
    happiness: 50,
    height: 0.2,
    weight: 1,
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  RABSCA: {
    nat_dex_id: 954,
    species: 'Rabsca',
    types: [TYPES.BUG, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 3.5,
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  FLITTLE: {
    nat_dex_id: 955,
    species: 'Flittle',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 30,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 30,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    happiness: 50,
    height: 0.2,
    weight: 1.5,
    base_exp_yield: 48,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
  },
  ESPATHRA: {
    nat_dex_id: 956,
    species: 'Espathra',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 101,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 105,
    },
    abilities: [
      {
        hidden: false,
        name: 'OPPORTUNIST',
      },
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    happiness: 50,
    height: 1.9,
    weight: 90,
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
  },
  TINKATINK: {
    nat_dex_id: 957,
    species: 'Tinkatink',
    types: [TYPES.FAIRY, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 64,
      [STATS.SPEED]: 58,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 8.9,
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
  },
  TINKATUFF: {
    nat_dex_id: 958,
    species: 'Tinkatuff',
    types: [TYPES.FAIRY, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 78,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    happiness: 50,
    height: 0.7,
    weight: 59.1,
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
  },
  TINKATON: {
    nat_dex_id: 959,
    species: 'Tinkaton',
    types: [TYPES.FAIRY, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 94,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    happiness: 50,
    height: 0.7,
    weight: 112.8,
    base_exp_yield: 253,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  WIGLETT: {
    nat_dex_id: 960,
    species: 'Wiglett',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 10,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 25,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 95,
    },
    abilities: [
      {
        hidden: false,
        name: 'GOOEY',
      },
      {
        hidden: false,
        name: 'RATTLED',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 1.8,
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
  },
  WUGTRIO: {
    nat_dex_id: 961,
    species: 'Wugtrio',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 120,
    },
    abilities: [
      {
        hidden: false,
        name: 'GOOEY',
      },
      {
        hidden: false,
        name: 'RATTLED',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 5.4,
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 50,
  },
  BOMBIRDIER: {
    nat_dex_id: 962,
    species: 'Bombirdier',
    types: [TYPES.FLYING, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 103,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 82,
    },
    abilities: [
      {
        hidden: false,
        name: 'BIG_PECKS',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: true,
        name: 'ROCKY_PAYLOAD',
      },
    ],
    happiness: 50,
    height: 1.5,
    weight: 42.9,
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
  },
  FINIZEN: {
    nat_dex_id: 963,
    species: 'Finizen',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
    ],
    happiness: 50,
    height: 1.3,
    weight: 60.2,
    base_exp_yield: 68,
    growth: GROWTH.SLOW,
    capture_rate: 200,
  },
  PALAFIN: {
    nat_dex_id: 964,
    species: 'Palafin',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 72,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 62,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'ZERO_TO_HERO',
      },
    ],
    happiness: 50,
    height: 1.3,
    weight: 60.2,
    base_exp_yield: 160,
    growth: GROWTH.SLOW,
    capture_rate: 45,
  },
  VAROOM: {
    nat_dex_id: 965,
    species: 'Varoom',
    types: [TYPES.STEEL, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 63,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 47,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: true,
        name: 'SLOW_START',
      },
    ],
    happiness: 50,
    height: 1,
    weight: 35,
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  REVAVROOM: {
    nat_dex_id: 966,
    species: 'Revavroom',
    types: [TYPES.STEEL, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 119,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 54,
      [STATS.SPECIAL_DEFENSE]: 67,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'OVERCOAT',
      },
      {
        hidden: true,
        name: 'FILTER',
      },
    ],
    happiness: 50,
    height: 1.8,
    weight: 120,
    base_exp_yield: 176,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
  },
  CYCLIZAR: {
    nat_dex_id: 967,
    species: 'Cyclizar',
    types: [TYPES.DRAGON, TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 121,
    },
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    happiness: 50,
    height: 1.6,
    weight: 59,
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
  },
  ORTHWORM: {
    nat_dex_id: 968,
    species: 'Orthworm',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 145,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 65,
    },
    abilities: [
      {
        hidden: false,
        name: 'EARTH_EATER',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    happiness: 50,
    height: 2.5,
    weight: 310,
    base_exp_yield: 167,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
  },
  GLIMMET: {
    nat_dex_id: 969,
    species: 'Glimmet',
    types: [TYPES.ROCK, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 48,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 42,
      [STATS.SPECIAL_ATTACK]: 105,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOXIC_DEBRIS',
      },
      {
        hidden: true,
        name: 'CORROSION',
      },
    ],
    happiness: 50,
    height: 0.7,
    weight: 8,
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 70,
  },
  GLIMMORA: {
    nat_dex_id: 970,
    species: 'Glimmora',
    types: [TYPES.ROCK, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 83,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 81,
      [STATS.SPEED]: 86,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOXIC_DEBRIS',
      },
      {
        hidden: true,
        name: 'CORROSION',
      },
    ],
    happiness: 50,
    height: 1.5,
    weight: 45,
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 25,
  },
  GREAVARD: {
    nat_dex_id: 971,
    species: 'Greavard',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 61,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 34,
    },
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'FLUFFY',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 35,
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
  },
  HOUNDSTONE: {
    nat_dex_id: 972,
    species: 'Houndstone',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 72,
      [STATS.ATTACK]: 101,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 97,
      [STATS.SPEED]: 68,
    },
    abilities: [
      {
        hidden: false,
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'FLUFFY',
      },
    ],
    happiness: 50,
    height: 2,
    weight: 15,
    base_exp_yield: 171,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
  },
  FLAMIGO: {
    nat_dex_id: 973,
    species: 'Flamigo',
    types: [TYPES.FLYING, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 82,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 74,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 64,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'SCRAPPY',
      },
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'COSTAR',
      },
    ],
    happiness: 50,
    height: 1.6,
    weight: 37,
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
  },
  CETODDLE: {
    nat_dex_id: 974,
    species: 'Cetoddle',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 108,
      [STATS.ATTACK]: 68,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 30,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 43,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 45,
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 150,
  },
  CETITAN: {
    nat_dex_id: 975,
    species: 'Cetitan',
    types: [TYPES.ICE],
    base_stats: {
      [STATS.HP]: 170,
      [STATS.ATTACK]: 113,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 73,
    },
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'SLUSH_RUSH',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    happiness: 50,
    height: 4.5,
    weight: 700,
    base_exp_yield: 182,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 50,
  },
  VELUZA: {
    nat_dex_id: 976,
    species: 'Veluza',
    types: [TYPES.WATER, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 102,
      [STATS.DEFENSE]: 73,
      [STATS.SPECIAL_ATTACK]: 78,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SHARPNESS',
      },
    ],
    happiness: 50,
    height: 2.5,
    weight: 90,
    base_exp_yield: 167,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
  },
  DONDOZO: {
    nat_dex_id: 977,
    species: 'Dondozo',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 150,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 35,
    },
    abilities: [
      {
        hidden: false,
        name: 'UNAWARE',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    happiness: 50,
    height: 12,
    weight: 220,
    base_exp_yield: 185,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
  },
  TATSUGIRI: {
    nat_dex_id: 978,
    species: 'Tatsugiri',
    types: [TYPES.DRAGON, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 95,
      [STATS.SPEED]: 82,
    },
    abilities: [
      {
        hidden: false,
        name: 'COMMANDER',
      },
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 8,
    base_exp_yield: 179,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 50,
  },
  ANNIHILAPE: {
    nat_dex_id: 979,
    species: 'Annihilape',
    types: [TYPES.FIGHTING, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 110,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 90,
    },
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 56,
    base_exp_yield: 268,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  CLODSIRE: {
    nat_dex_id: 980,
    species: 'Clodsire',
    types: [TYPES.POISON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 130,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 20,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    happiness: 50,
    height: 1.8,
    weight: 223,
    base_exp_yield: 176,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
  },
  FARIGIRAF: {
    nat_dex_id: 981,
    species: 'Farigiraf',
    types: [TYPES.NORMAL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 90,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'CUD_CHEW',
      },
      {
        hidden: false,
        name: 'ARMOR_TAIL',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    happiness: 50,
    height: 3.2,
    weight: 160,
    base_exp_yield: 260,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  DUDUNSPARCE: {
    nat_dex_id: 982,
    species: 'Dudunsparce',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 125,
      [STATS.ATTACK]: 100,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    happiness: 50,
    height: 3.6,
    weight: 39.2,
    base_exp_yield: 182,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
  },
  KINGAMBIT: {
    nat_dex_id: 983,
    species: 'Kingambit',
    types: [TYPES.DARK, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'DEFIANT',
      },
      {
        hidden: false,
        name: 'SUPREME_OVERLORD',
      },
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
    happiness: 50,
    height: 2,
    weight: 120,
    base_exp_yield: 285,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 10,
  },
  GREAT_TUSK: {
    nat_dex_id: 984,
    species: 'Great Tusk',
    types: [TYPES.GROUND, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 131,
      [STATS.DEFENSE]: 131,
      [STATS.SPECIAL_ATTACK]: 53,
      [STATS.SPECIAL_DEFENSE]: 53,
      [STATS.SPEED]: 87,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 2.2,
    weight: 320,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  SCREAM_TAIL: {
    nat_dex_id: 985,
    species: 'Scream Tail',
    types: [TYPES.FAIRY, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 99,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 111,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 8,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  BRUTE_BONNET: {
    nat_dex_id: 986,
    species: 'Brute Bonnet',
    types: [TYPES.GRASS, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 111,
      [STATS.ATTACK]: 127,
      [STATS.DEFENSE]: 99,
      [STATS.SPECIAL_ATTACK]: 79,
      [STATS.SPECIAL_DEFENSE]: 99,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 21.5,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  FLUTTER_MANE: {
    nat_dex_id: 987,
    species: 'Flutter Mane',
    types: [TYPES.GHOST, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 135,
      [STATS.SPEED]: 135,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 1.4,
    weight: 4,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  SLITHER_WING: {
    nat_dex_id: 988,
    species: 'Slither Wing',
    types: [TYPES.BUG, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 79,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 81,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 3.2,
    weight: 92,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  SANDY_SHOCKS: {
    nat_dex_id: 989,
    species: 'Sandy Shocks',
    types: [TYPES.ELECTRIC, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 81,
      [STATS.DEFENSE]: 97,
      [STATS.SPECIAL_ATTACK]: 121,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 101,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 2.3,
    weight: 60,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  IRON_TREADS: {
    nat_dex_id: 990,
    species: 'Iron Treads',
    types: [TYPES.GROUND, TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 112,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 72,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 106,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 0.9,
    weight: 240,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  IRON_BUNDLE: {
    nat_dex_id: 991,
    species: 'Iron Bundle',
    types: [TYPES.ICE, TYPES.WATER],
    base_stats: {
      [STATS.HP]: 56,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 114,
      [STATS.SPECIAL_ATTACK]: 124,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 136,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 0.6,
    weight: 11,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  IRON_HANDS: {
    nat_dex_id: 992,
    species: 'Iron Hands',
    types: [TYPES.FIGHTING, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 154,
      [STATS.ATTACK]: 140,
      [STATS.DEFENSE]: 108,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 68,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 1.8,
    weight: 380.7,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  IRON_JUGULIS: {
    nat_dex_id: 993,
    species: 'Iron Jugulis',
    types: [TYPES.DARK, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 94,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 86,
      [STATS.SPECIAL_ATTACK]: 122,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 108,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 1.3,
    weight: 111,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  IRON_MOTH: {
    nat_dex_id: 994,
    species: 'Iron Moth',
    types: [TYPES.FIRE, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 140,
      [STATS.SPECIAL_DEFENSE]: 110,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 36,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  IRON_THORNS: {
    nat_dex_id: 995,
    species: 'Iron Thorns',
    types: [TYPES.ROCK, TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 134,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 84,
      [STATS.SPEED]: 72,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 1.6,
    weight: 303,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 30,
  },
  FRIGIBAX: {
    nat_dex_id: 996,
    species: 'Frigibax',
    types: [TYPES.DRAGON, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 35,
      [STATS.SPECIAL_DEFENSE]: 45,
      [STATS.SPEED]: 55,
    },
    abilities: [
      {
        hidden: false,
        name: 'THERMAL_EXCHANGE',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    happiness: 50,
    height: 0.5,
    weight: 17,
    base_exp_yield: 65,
    growth: GROWTH.SLOW,
    capture_rate: 45,
  },
  ARCTIBAX: {
    nat_dex_id: 997,
    species: 'Arctibax',
    types: [TYPES.DRAGON, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 66,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 62,
    },
    abilities: [
      {
        hidden: false,
        name: 'THERMAL_EXCHANGE',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    happiness: 50,
    height: 0.8,
    weight: 30,
    base_exp_yield: 144,
    growth: GROWTH.SLOW,
    capture_rate: 45,
  },
  BAXCALIBUR: {
    nat_dex_id: 998,
    species: 'Baxcalibur',
    types: [TYPES.DRAGON, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 145,
      [STATS.DEFENSE]: 92,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 87,
    },
    abilities: [
      {
        hidden: false,
        name: 'THERMAL_EXCHANGE',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    happiness: 50,
    height: 2.1,
    weight: 210,
    base_exp_yield: 265,
    growth: GROWTH.SLOW,
    capture_rate: 10,
  },
  GIMMIGHOUL: {
    nat_dex_id: 999,
    species: 'Gimmighoul',
    types: [TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 45,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 10,
    },
    abilities: [
      {
        hidden: false,
        name: 'RATTLED',
      },
    ],
    happiness: 50,
    height: 0.3,
    weight: 5,
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 45,
  },
  GHOLDENGO: {
    nat_dex_id: 1000,
    species: 'Gholdengo',
    types: [TYPES.STEEL, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 87,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 133,
      [STATS.SPECIAL_DEFENSE]: 91,
      [STATS.SPEED]: 84,
    },
    abilities: [
      {
        hidden: false,
        name: 'GOOD_AS_GOLD',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 30,
    base_exp_yield: 275,
    growth: GROWTH.SLOW,
    capture_rate: 45,
  },
  WO_CHIEN: {
    nat_dex_id: 1001,
    species: 'Wo-Chien',
    types: [TYPES.DARK, TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 135,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'TABLETS_OF_RUIN',
      },
    ],
    happiness: 0,
    height: 1.5,
    weight: 74.2,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  CHIEN_PAO: {
    nat_dex_id: 1002,
    species: 'Chien-Pao',
    types: [TYPES.DARK, TYPES.ICE],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 135,
    },
    abilities: [
      {
        hidden: false,
        name: 'SWORD_OF_RUIN',
      },
    ],
    happiness: 0,
    height: 1.9,
    weight: 152.2,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  TING_LU: {
    nat_dex_id: 1003,
    species: 'Ting-Lu',
    types: [TYPES.DARK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 155,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 125,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 45,
    },
    abilities: [
      {
        hidden: false,
        name: 'VESSEL_OF_RUIN',
      },
    ],
    happiness: 0,
    height: 2.7,
    weight: 699.7,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  CHI_YU: {
    nat_dex_id: 1004,
    species: 'Chi-Yu',
    types: [TYPES.DARK, TYPES.FIRE],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 100,
    },
    abilities: [
      {
        hidden: false,
        name: 'BEADS_OF_RUIN',
      },
    ],
    happiness: 0,
    height: 0.4,
    weight: 4.9,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  ROARING_MOON: {
    nat_dex_id: 1005,
    species: 'Roaring Moon',
    types: [TYPES.DRAGON, TYPES.DARK],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 139,
      [STATS.DEFENSE]: 71,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 101,
      [STATS.SPEED]: 119,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 50,
    height: 2,
    weight: 380,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 10,
  },
  IRON_VALIANT: {
    nat_dex_id: 1006,
    species: 'Iron Valiant',
    types: [TYPES.FAIRY, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 74,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 116,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 50,
    height: 1.4,
    weight: 35,
    base_exp_yield: 281,
    growth: GROWTH.SLOW,
    capture_rate: 10,
  },
  KORAIDON: {
    nat_dex_id: 1007,
    species: 'Koraidon',
    types: [TYPES.FIGHTING, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 135,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 135,
    },
    abilities: [
      {
        hidden: false,
        name: 'ORICHALCUM_PULSE',
      },
    ],
    happiness: 0,
    height: 2.5,
    weight: 303,
    base_exp_yield: 335,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  MIRAIDON: {
    nat_dex_id: 1008,
    species: 'Miraidon',
    types: [TYPES.ELECTRIC, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 135,
    },
    abilities: [
      {
        hidden: false,
        name: 'HADRON_ENGINE',
      },
    ],
    happiness: 0,
    height: 3.5,
    weight: 240,
    base_exp_yield: 335,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  WALKING_WAKE: {
    nat_dex_id: 1009,
    species: 'Walking Wake',
    types: [TYPES.WATER, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 99,
      [STATS.ATTACK]: 83,
      [STATS.DEFENSE]: 91,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 83,
      [STATS.SPEED]: 109,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 0,
    height: 3.5,
    weight: 280,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  IRON_LEAVES: {
    nat_dex_id: 1010,
    species: 'Iron Leaves',
    types: [TYPES.GRASS, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 88,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 108,
      [STATS.SPEED]: 104,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 0,
    height: 1.5,
    weight: 60,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  DIPPLIN: {
    nat_dex_id: 1011,
    species: 'Dipplin',
    types: [TYPES.GRASS, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 40,
    },
    abilities: [
      {
        hidden: false,
        name: 'SUPERSWEET_SYRUP',
      },
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'STICKY_HOLD',
      },
    ],
    happiness: 50,
    height: 0.4,
    weight: 4.4,
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  POLTCHAGEIST: {
    nat_dex_id: 1012,
    species: 'Poltchageist',
    types: [TYPES.GRASS, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 74,
      [STATS.SPECIAL_DEFENSE]: 54,
      [STATS.SPEED]: 50,
    },
    abilities: [
      {
        hidden: false,
        name: 'HOSPITALITY',
      },
      {
        hidden: true,
        name: 'HEATPROOF',
      },
    ],
    happiness: 50,
    height: 0.1,
    weight: 1.1,
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
  },
  SINISTCHA: {
    nat_dex_id: 1013,
    species: 'Sinistcha',
    types: [TYPES.GRASS, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 71,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 106,
      [STATS.SPECIAL_ATTACK]: 121,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 70,
    },
    abilities: [
      {
        hidden: false,
        name: 'HOSPITALITY',
      },
      {
        hidden: true,
        name: 'HEATPROOF',
      },
    ],
    happiness: 50,
    height: 0.2,
    weight: 2.2,
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
  },
  OKIDOGI: {
    nat_dex_id: 1014,
    species: 'Okidogi',
    types: [TYPES.POISON, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 128,
      [STATS.DEFENSE]: 115,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 86,
      [STATS.SPEED]: 80,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOXIC_CHAIN',
      },
      {
        hidden: true,
        name: 'GUARD_DOG',
      },
    ],
    happiness: 0,
    height: 1.7,
    weight: 92.2,
    base_exp_yield: 276,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  MUNKIDORI: {
    nat_dex_id: 1015,
    species: 'Munkidori',
    types: [TYPES.POISON, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 66,
      [STATS.SPECIAL_ATTACK]: 130,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 106,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOXIC_CHAIN',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    happiness: 0,
    height: 1,
    weight: 12.2,
    base_exp_yield: 276,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  FEZANDIPITI: {
    nat_dex_id: 1016,
    species: 'Fezandipiti',
    types: [TYPES.POISON, TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 91,
      [STATS.DEFENSE]: 82,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 125,
      [STATS.SPEED]: 99,
    },
    abilities: [
      {
        hidden: false,
        name: 'TOXIC_CHAIN',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    happiness: 0,
    height: 1.4,
    weight: 30.1,
    base_exp_yield: 276,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
  OGERPON: {
    nat_dex_id: 1017,
    species: 'Ogerpon',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 84,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 96,
      [STATS.SPEED]: 110,
    },
    abilities: [
      {
        hidden: false,
        name: 'DEFIANT',
      },
    ],
    happiness: 50,
    height: 1.2,
    weight: 39.8,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  ARCHALUDON: {
    nat_dex_id: 1018,
    species: 'Archaludon',
    types: [TYPES.STEEL, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 105,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 85,
    },
    abilities: [
      {
        hidden: false,
        name: 'STAMINA',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'STALWART',
      },
    ],
    happiness: 50,
    height: 2,
    weight: 60,
    base_exp_yield: 270,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 10,
  },
  HYDRAPPLE: {
    nat_dex_id: 1019,
    species: 'Hydrapple',
    types: [TYPES.GRASS, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 106,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 110,
      [STATS.SPECIAL_ATTACK]: 120,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 44,
    },
    abilities: [
      {
        hidden: false,
        name: 'SUPERSWEET_SYRUP',
      },
      {
        hidden: false,
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'STICKY_HOLD',
      },
    ],
    happiness: 50,
    height: 1.8,
    weight: 93,
    base_exp_yield: 277,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 10,
  },
  GOUGING_FIRE: {
    nat_dex_id: 1020,
    species: 'Gouging Fire',
    types: [TYPES.FIRE, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 105,
      [STATS.ATTACK]: 115,
      [STATS.DEFENSE]: 121,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 93,
      [STATS.SPEED]: 91,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 0,
    height: 3.5,
    weight: 590,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  RAGING_BOLT: {
    nat_dex_id: 1021,
    species: 'Raging Bolt',
    types: [TYPES.ELECTRIC, TYPES.DRAGON],
    base_stats: {
      [STATS.HP]: 125,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 91,
      [STATS.SPECIAL_ATTACK]: 137,
      [STATS.SPECIAL_DEFENSE]: 89,
      [STATS.SPEED]: 75,
    },
    abilities: [
      {
        hidden: false,
        name: 'PROTOSYNTHESIS',
      },
    ],
    happiness: 0,
    height: 5.2,
    weight: 480,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  IRON_BOULDER: {
    nat_dex_id: 1022,
    species: 'Iron Boulder',
    types: [TYPES.ROCK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 68,
      [STATS.SPECIAL_DEFENSE]: 108,
      [STATS.SPEED]: 124,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 0,
    height: 1.5,
    weight: 162.5,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  IRON_CROWN: {
    nat_dex_id: 1023,
    species: 'Iron Crown',
    types: [TYPES.STEEL, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 72,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 122,
      [STATS.SPECIAL_DEFENSE]: 108,
      [STATS.SPEED]: 98,
    },
    abilities: [
      {
        hidden: false,
        name: 'QUARK_DRIVE',
      },
    ],
    happiness: 0,
    height: 1.4,
    weight: 156,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  TERAPAGOS: {
    nat_dex_id: 1024,
    species: 'Terapagos',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 60,
    },
    abilities: [
      {
        hidden: false,
        name: 'TERA_SHIFT',
      },
    ],
    happiness: 50,
    height: 0.2,
    weight: 6.5,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 5,
  },
  PECHARUNT: {
    nat_dex_id: 1025,
    species: 'Pecharunt',
    types: [TYPES.POISON, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 88,
      [STATS.ATTACK]: 88,
      [STATS.DEFENSE]: 160,
      [STATS.SPECIAL_ATTACK]: 88,
      [STATS.SPECIAL_DEFENSE]: 88,
      [STATS.SPEED]: 88,
    },
    abilities: [
      {
        hidden: false,
        name: 'POISON_PUPPETEER',
      },
    ],
    happiness: 0,
    height: 0.3,
    weight: 0.3,
    base_exp_yield: 290,
    growth: GROWTH.SLOW,
    capture_rate: 3,
  },
};
