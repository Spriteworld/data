import * as TYPES from '../types/definitions.js';
import { STATS } from '../stats.js';
import { GENDERS } from '../genders.js';
import { GROWTH } from '../pokemon/experience/growth.js';
import { COLORS } from '../colors.js';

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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.7,
    weight: 6.9,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1,
    weight: 13,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 208,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 2,
    weight: 100,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.6,
    weight: 8.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.1,
    weight: 19,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 209,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.7,
    weight: 90.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.5,
    weight: 9,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 143,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1,
    weight: 22.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 210,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.6,
    weight: 85.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
    ],
    base_exp_yield: 53,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.3,
    weight: 2.9,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.7,
    weight: 9.9,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
  },
  BUTTERFREE: {
    nat_dex_id: 12,
    species: 'butterfree',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
    ],
    base_exp_yield: 160,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 1.1,
    weight: 32,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
    ],
    base_exp_yield: 52,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.3,
    weight: 3.2,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.6,
    weight: 10,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
  },
  BEEDRILL: {
    nat_dex_id: 15,
    species: 'beedrill',
    types: [TYPES.BUG, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 75,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 29.5,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.3,
    weight: 1.8,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 113,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.1,
    weight: 30,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
      [STATS.SPEED]: 91,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.5,
    weight: 39.5,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 57,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.3,
    weight: 3.5,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 116,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.7,
    weight: 18.5,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.3,
    weight: 2,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 162,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.2,
    weight: 38,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 2,
    weight: 6.9,
    base_egg_steps: 5120,
    egg_groups: ['field', 'dragon'],
  },
  ARBOK: {
    nat_dex_id: 24,
    species: 'arbok',
    types: [TYPES.POISON],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 69,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 80,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 3.5,
    weight: 65,
    base_egg_steps: 5120,
    egg_groups: ['field', 'dragon'],
  },
  PIKACHU: {
    nat_dex_id: 25,
    species: 'pikachu',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 30,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 90,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 82,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.4,
    weight: 6,
    base_egg_steps: 2560,
    egg_groups: ['field', 'fairy'],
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
      [STATS.SPEED]: 100,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 122,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.8,
    weight: 30,
    base_egg_steps: 2560,
    egg_groups: ['field', 'fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 93,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.6,
    weight: 12,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 29.5,
    base_egg_steps: 5120,
    egg_groups: ['field'],
  },
  NIDORAN_F: {
    nat_dex_id: 29,
    species: 'nidoran_f',
    displayName: 'Nidoran♀',
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 7,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
    ],
    base_exp_yield: 117,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.8,
    weight: 20,
    base_egg_steps: 5120,
    egg_groups: [],
  },
  NIDOQUEEN: {
    nat_dex_id: 31,
    species: 'nidoqueen',
    types: [TYPES.POISON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 82,
      [STATS.DEFENSE]: 87,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 76,
    },
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
    ],
    base_exp_yield: 194,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.3,
    weight: 60,
    base_egg_steps: 5120,
    egg_groups: [],
  },
  NIDORAN_M: {
    nat_dex_id: 32,
    species: 'nidoran_m',
    displayName: 'Nidoran♂',
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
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
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.5,
    weight: 9,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
    ],
    base_exp_yield: 118,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.9,
    weight: 19.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
  },
  NIDOKING: {
    nat_dex_id: 34,
    species: 'nidoking',
    types: [TYPES.POISON, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 81,
      [STATS.ATTACK]: 92,
      [STATS.DEFENSE]: 77,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 85,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
    ],
    base_exp_yield: 195,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.4,
    weight: 62,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
  },
  CLEFAIRY: {
    nat_dex_id: 35,
    species: 'clefairy',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 48,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 35,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 68,
    growth: GROWTH.FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 140,
    height: 0.6,
    weight: 7.5,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
  },
  CLEFABLE: {
    nat_dex_id: 36,
    species: 'clefable',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 95,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 73,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 60,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 129,
    growth: GROWTH.FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.PINK,
    happiness: 140,
    height: 1.3,
    weight: 40,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.6,
    weight: 9.9,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 178,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.1,
    weight: 19.9,
    base_egg_steps: 5120,
    egg_groups: ['field'],
  },
  JIGGLYPUFF: {
    nat_dex_id: 39,
    species: 'jigglypuff',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 115,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 20,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 25,
      [STATS.SPEED]: 20,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 76,
    growth: GROWTH.FAST,
    capture_rate: 170,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.5,
    weight: 5.5,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
  },
  WIGGLYTUFF: {
    nat_dex_id: 40,
    species: 'wigglytuff',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 140,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 45,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 45,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 109,
    growth: GROWTH.FAST,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 1,
    weight: 12,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.8,
    weight: 7.5,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 171,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.6,
    weight: 55,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 78,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.5,
    weight: 5.4,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 132,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.8,
    weight: 8.6,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
  },
  VILEPLUME: {
    nat_dex_id: 45,
    species: 'vileplume',
    types: [TYPES.GRASS, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 50,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.2,
    weight: 18.6,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.3,
    weight: 5.4,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1,
    weight: 29.5,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
    ],
    base_exp_yield: 75,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1,
    weight: 30,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
    ],
    base_exp_yield: 138,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.5,
    weight: 12.5,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: false,
        name: 'ARENA_TRAP',
      },
    ],
    base_exp_yield: 81,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.2,
    weight: 0.8,
    base_egg_steps: 5120,
    egg_groups: ['field'],
  },
  DUGTRIO: {
    nat_dex_id: 51,
    species: 'dugtrio',
    types: [TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 120,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
      {
        hidden: false,
        name: 'ARENA_TRAP',
      },
    ],
    base_exp_yield: 153,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.7,
    weight: 33.3,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 69,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.4,
    weight: 4.2,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
    ],
    base_exp_yield: 148,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 32,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'CLOUD_NINE',
      },
    ],
    base_exp_yield: 80,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.8,
    weight: 19.6,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'CLOUD_NINE',
      },
    ],
    base_exp_yield: 174,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.7,
    weight: 76.6,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.5,
    weight: 28,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 149,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1,
    weight: 32,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 91,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.7,
    weight: 19,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 213,
    growth: GROWTH.SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.9,
    weight: 155,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 77,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.6,
    weight: 12.4,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 131,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1,
    weight: 20,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
  },
  POLIWRATH: {
    nat_dex_id: 62,
    species: 'poliwrath',
    types: [TYPES.WATER, TYPES.FIGHTING],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 95,
      [STATS.SPECIAL_ATTACK]: 70,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 185,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.3,
    weight: 54,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 73,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.9,
    weight: 19.5,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 100,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.3,
    weight: 56.5,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 120,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 186,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.5,
    weight: 48,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 88,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.8,
    weight: 19.5,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 146,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.5,
    weight: 70.5,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 193,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.6,
    weight: 130,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 84,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.7,
    weight: 4,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 151,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1,
    weight: 6.4,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 191,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.7,
    weight: 15.5,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
    ],
    base_exp_yield: 105,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.9,
    weight: 45.5,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
    ],
    base_exp_yield: 205,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.6,
    weight: 55,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 86,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.4,
    weight: 20,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 134,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1,
    weight: 105,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
  },
  GOLEM: {
    nat_dex_id: 76,
    species: 'golem',
    types: [TYPES.ROCK, TYPES.GROUND],
    base_stats: {
      [STATS.HP]: 80,
      [STATS.ATTACK]: 110,
      [STATS.DEFENSE]: 130,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 45,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.4,
    weight: 300,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 152,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 30,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 192,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.7,
    weight: 95,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 99,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 1.2,
    weight: 36,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 1.6,
    weight: 78.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 89,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.3,
    weight: 6,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1,
    weight: 60,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
  },
  FARFETCHD: {
    nat_dex_id: 83,
    species: 'farfetchd',
    displayName: 'Farfetch\'d',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 58,
      [STATS.SPECIAL_DEFENSE]: 62,
      [STATS.SPEED]: 60,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 94,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.8,
    weight: 15,
    base_egg_steps: 5120,
    egg_groups: ['flying', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 96,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.4,
    weight: 39.2,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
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
      [STATS.SPEED]: 100,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.8,
    weight: 85.2,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 100,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 1.1,
    weight: 90,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 176,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 1.7,
    weight: 120,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
    ],
    base_exp_yield: 90,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.9,
    weight: 30,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STENCH',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
    ],
    base_exp_yield: 157,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.2,
    weight: 30,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 97,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.3,
    weight: 4,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 203,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.5,
    weight: 132.5,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 95,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.3,
    weight: 0.1,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 126,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.6,
    weight: 0.1,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 190,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.5,
    weight: 40.5,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 108,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 8.8,
    weight: 210,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 102,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 32.4,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.6,
    weight: 75.6,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 115,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.4,
    weight: 6.5,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 206,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.3,
    weight: 60,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 103,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.5,
    weight: 10.4,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
      [STATS.SPEED]: 140,
    },
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 150,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.2,
    weight: 66.6,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 98,
    growth: GROWTH.SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.4,
    weight: 2.5,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 55,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 212,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 2,
    weight: 120,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 87,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.4,
    weight: 6.5,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 124,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1,
    weight: 45,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
    ],
    base_exp_yield: 139,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.5,
    weight: 49.8,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.4,
    weight: 50.2,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 127,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 1.2,
    weight: 65.5,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 114,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.6,
    weight: 1,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.2,
    weight: 9.5,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 135,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1,
    weight: 115,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 204,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.9,
    weight: 120,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 255,
    growth: GROWTH.FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 140,
    height: 1.1,
    weight: 34.6,
    base_egg_steps: 10240,
    egg_groups: ['fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1,
    weight: 35,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 2.2,
    weight: 80,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 83,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 8,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
    ],
    base_exp_yield: 155,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.2,
    weight: 25,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 111,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.6,
    weight: 15,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.3,
    weight: 39,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
    base_exp_yield: 106,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.8,
    weight: 34.5,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
    base_exp_yield: 207,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.1,
    weight: 80,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
  },
  MR_MIME: {
    nat_dex_id: 122,
    species: 'mr_mime',
    displayName: 'Mr. Mime',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 40,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 100,
      [STATS.SPECIAL_DEFENSE]: 120,
      [STATS.SPEED]: 90,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 136,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 1.3,
    weight: 54.5,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 187,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.5,
    weight: 56,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.4,
    weight: 40.6,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 156,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.1,
    weight: 30,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 167,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.3,
    weight: 44.5,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
    ],
    base_exp_yield: 200,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.5,
    weight: 55,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 211,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.4,
    weight: 88.4,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 20,
    growth: GROWTH.SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.9,
    weight: 10,
    base_egg_steps: 1280,
    egg_groups: ['water_2', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 214,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 6.5,
    weight: 235,
    base_egg_steps: 1280,
    egg_groups: ['water_2', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 219,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 2.5,
    weight: 220,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIMBER',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 35,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.3,
    weight: 4,
    base_egg_steps: 5120,
    egg_groups: ['ditto'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 92,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.3,
    weight: 6.5,
    base_egg_steps: 8960,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 196,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1,
    weight: 29,
    base_egg_steps: 8960,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
    ],
    base_exp_yield: 197,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.8,
    weight: 24.5,
    base_egg_steps: 8960,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 198,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.9,
    weight: 25,
    base_egg_steps: 8960,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TRACE',
      },
    ],
    base_exp_yield: 130,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.8,
    weight: 36.5,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 120,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 7.5,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 199,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1,
    weight: 35,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 119,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.5,
    weight: 11.5,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 201,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.3,
    weight: 40.5,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 202,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.8,
    weight: 59,
    base_egg_steps: 8960,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'IMMUNITY',
      },
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 154,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLACK,
    happiness: 70,
    height: 2.1,
    weight: 460,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 215,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.7,
    weight: 55.4,
    base_egg_steps: 20480,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 35,
    height: 1.6,
    weight: 52.6,
    base_egg_steps: 20480,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 217,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 35,
    height: 2,
    weight: 60,
    base_egg_steps: 20480,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.8,
    weight: 3.3,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 4,
    weight: 16.5,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 35,
    height: 2.2,
    weight: 210,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 220,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 0,
    height: 2,
    weight: 122,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.PINK,
    happiness: 100,
    height: 0.4,
    weight: 4,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
    height: 0.9,
    weight: 6.4,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
    height: 1.2,
    weight: 15.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 208,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
    height: 1.8,
    weight: 100.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
    height: 0.5,
    weight: 7.9,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
    height: 0.9,
    weight: 19,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 209,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
    height: 1.7,
    weight: 79.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
    height: 0.6,
    weight: 9.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 143,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
    height: 1.1,
    weight: 25,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 210,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
    height: 2.3,
    weight: 88.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 57,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 0.8,
    weight: 6,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 116,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 1.8,
    weight: 32.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
    height: 0.7,
    weight: 21.2,
  },
  NOCTOWL: {
    nat_dex_id: 164,
    species: 'noctowl',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 76,
      [STATS.SPECIAL_DEFENSE]: 96,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 162,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
    height: 1.6,
    weight: 40.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
    height: 1,
    weight: 10.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 134,
    growth: GROWTH.FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
    height: 1.4,
    weight: 35.6,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
    height: 0.5,
    weight: 8.5,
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
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 40,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 134,
    growth: GROWTH.FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
    height: 1.1,
    weight: 33.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 204,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.8,
    weight: 75,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
    ],
    base_exp_yield: 90,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.5,
    weight: 12,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
    ],
    base_exp_yield: 156,
    growth: GROWTH.SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.2,
    weight: 22.5,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 42,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.3,
    weight: 2,
    base_egg_steps: 2560,
    egg_groups: [],
  },
  CLEFFA: {
    nat_dex_id: 173,
    species: 'cleffa',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 28,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 15,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 37,
    growth: GROWTH.FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 140,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.PINK,
    height: 0.3,
    weight: 3,
  },
  IGGLYBUFF: {
    nat_dex_id: 174,
    species: 'igglybuff',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 30,
      [STATS.DEFENSE]: 15,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 20,
      [STATS.SPEED]: 15,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 39,
    growth: GROWTH.FAST,
    capture_rate: 170,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.3,
    weight: 1,
    base_egg_steps: 2560,
    egg_groups: [],
  },
  TOGEPI: {
    nat_dex_id: 175,
    species: 'togepi',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 35,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 20,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.WHITE,
    height: 0.3,
    weight: 1.5,
  },
  TOGETIC: {
    nat_dex_id: 176,
    species: 'togetic',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 105,
      [STATS.SPEED]: 40,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 114,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['flying', 'fairy'],
    color: COLORS.WHITE,
    height: 0.6,
    weight: 3.2,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 73,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.2,
    weight: 2,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 171,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.5,
    weight: 15,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.WHITE,
    height: 0.6,
    weight: 7.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 117,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.PINK,
    height: 0.8,
    weight: 13.3,
  },
  AMPHAROS: {
    nat_dex_id: 181,
    species: 'ampharos',
    types: [TYPES.ELECTRIC],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 75,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 115,
      [STATS.SPECIAL_DEFENSE]: 90,
      [STATS.SPEED]: 55,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 194,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.YELLOW,
    height: 1.4,
    weight: 61.5,
  },
  BELLOSSOM: {
    nat_dex_id: 182,
    species: 'bellossom',
    types: [TYPES.GRASS],
    base_stats: {
      [STATS.HP]: 75,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 100,
      [STATS.SPEED]: 50,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.4,
    weight: 5.8,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
  },
  MARILL: {
    nat_dex_id: 183,
    species: 'marill',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 40,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HUGE_POWER',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 8.5,
    base_egg_steps: 2560,
    egg_groups: ['water_1', 'fairy'],
  },
  AZUMARILL: {
    nat_dex_id: 184,
    species: 'azumarill',
    types: [TYPES.WATER],
    base_stats: {
      [STATS.HP]: 100,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 80,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 50,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HUGE_POWER',
      },
    ],
    base_exp_yield: 153,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.8,
    weight: 28.5,
    base_egg_steps: 2560,
    egg_groups: ['water_1', 'fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 135,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 65,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
    height: 1.2,
    weight: 38,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
      {
        hidden: false,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 185,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.GREEN,
    height: 1.1,
    weight: 33.9,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.PINK,
    height: 0.4,
    weight: 0.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 136,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.GREEN,
    height: 0.6,
    weight: 1,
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
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 110,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 176,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.BLUE,
    height: 0.8,
    weight: 3,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
      {
        hidden: false,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 94,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
    height: 0.8,
    weight: 11.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 52,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.YELLOW,
    height: 0.3,
    weight: 1.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 146,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.YELLOW,
    height: 0.8,
    weight: 8.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SPEED_BOOST',
      },
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.RED,
    height: 1.2,
    weight: 38,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 52,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
    height: 0.4,
    weight: 8.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DAMP',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
    height: 1.4,
    weight: 75,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
    ],
    base_exp_yield: 197,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
    height: 0.9,
    weight: 26.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
    ],
    base_exp_yield: 197,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.BLACK,
    height: 1,
    weight: 27,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 107,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
    height: 0.5,
    weight: 2.1,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 70,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.PINK,
    height: 2,
    weight: 79.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.GRAY,
    height: 0.7,
    weight: 1,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: [],
    color: COLORS.BLACK,
    height: 0.5,
    weight: 5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHADOW_TAG',
      },
    ],
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.3,
    weight: 28.5,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 149,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.5,
    weight: 41.5,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
    height: 0.6,
    weight: 7.2,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 118,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
    height: 1.2,
    weight: 125.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 75,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
    height: 1.5,
    weight: 14,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 108,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
    height: 1.1,
    weight: 64.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 196,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
    height: 9.2,
    weight: 400,
  },
  SNUBBULL: {
    nat_dex_id: 209,
    species: 'snubbull',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 40,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 30,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
    color: COLORS.PINK,
    height: 0.6,
    weight: 7.8,
  },
  GRANBULL: {
    nat_dex_id: 210,
    species: 'granbull',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 90,
      [STATS.ATTACK]: 120,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 60,
      [STATS.SPECIAL_DEFENSE]: 60,
      [STATS.SPEED]: 45,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 178,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
    color: COLORS.PURPLE,
    height: 1.4,
    weight: 48.7,
  },
  QWILFISH: {
    nat_dex_id: 211,
    species: 'qwilfish',
    types: [TYPES.WATER, TYPES.POISON],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 75,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 85,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'POISON_POINT',
      },
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 100,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.GRAY,
    height: 0.5,
    weight: 3.9,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 200,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
    color: COLORS.RED,
    height: 1.8,
    weight: 118,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 80,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
    height: 0.6,
    weight: 20.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 200,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.5,
    weight: 54,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 132,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
    height: 0.9,
    weight: 28,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 124,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 0.6,
    weight: 8.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 1.8,
    weight: 125.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MAGMA_ARMOR',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 78,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.7,
    weight: 35,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
  },
  MAGCARGO: {
    nat_dex_id: 219,
    species: 'magcargo',
    types: [TYPES.FIRE, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 30,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MAGMA_ARMOR',
      },
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.8,
    weight: 55,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 78,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 0.4,
    weight: 6.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 160,
    growth: GROWTH.SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 1.1,
    weight: 55.8,
  },
  CORSOLA: {
    nat_dex_id: 222,
    species: 'corsola',
    types: [TYPES.WATER, TYPES.ROCK],
    base_stats: {
      [STATS.HP]: 55,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 35,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
    base_exp_yield: 113,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.6,
    weight: 5,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 78,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.GRAY,
    height: 0.6,
    weight: 12,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.RED,
    height: 0.9,
    weight: 28.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: false,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 183,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.RED,
    height: 0.9,
    weight: 16,
  },
  MANTINE: {
    nat_dex_id: 226,
    species: 'mantine',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 40,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 140,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['water_1'],
    color: COLORS.PURPLE,
    height: 2.1,
    weight: 220,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.7,
    weight: 50.5,
    base_egg_steps: 6400,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 114,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
    height: 0.6,
    weight: 10.8,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
      {
        hidden: false,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 204,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
    height: 1.4,
    weight: 35,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 207,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.8,
    weight: 152,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 124,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.5,
    weight: 33.5,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.1,
    weight: 120,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TRACE',
      },
    ],
    base_exp_yield: 180,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.RED,
    height: 0.6,
    weight: 32.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
    height: 1.4,
    weight: 71.2,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 106,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
    height: 1.2,
    weight: 58,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 91,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.PURPLE,
    height: 0.7,
    weight: 21,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 138,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
    height: 1.4,
    weight: 48,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 87,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.PINK,
    height: 0.4,
    weight: 6,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 106,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.YELLOW,
    height: 0.6,
    weight: 23.5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 117,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.RED,
    height: 0.7,
    weight: 21.4,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 200,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PINK,
    height: 1.2,
    weight: 75.5,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 255,
    growth: GROWTH.FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    happiness: 140,
    base_egg_steps: 10240,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
    height: 1.5,
    weight: 46.8,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.YELLOW,
    height: 1.9,
    weight: 178,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 217,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BROWN,
    height: 2.1,
    weight: 198,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 215,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BLUE,
    height: 2,
    weight: 187,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.GREEN,
    height: 0.6,
    weight: 72,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
    height: 1.2,
    weight: 152,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_STREAM',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.GREEN,
    height: 2,
    weight: 202,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 220,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
    height: 5.2,
    weight: 216,
  },
  HO_OH: {
    nat_dex_id: 250,
    species: 'ho_oh',
    displayName: 'Ho-Oh',
    types: [TYPES.FIRE, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 106,
      [STATS.ATTACK]: 130,
      [STATS.DEFENSE]: 90,
      [STATS.SPECIAL_ATTACK]: 110,
      [STATS.SPECIAL_DEFENSE]: 154,
      [STATS.SPEED]: 90,
    },
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 220,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
    height: 3.8,
    weight: 199,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
    height: 0.6,
    weight: 5,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.5,
    weight: 5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.9,
    weight: 21.6,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 208,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.7,
    weight: 52.2,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.4,
    weight: 2.5,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.9,
    weight: 19.5,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 209,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.9,
    weight: 52,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 7.6,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 143,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.7,
    weight: 28,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 210,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.5,
    weight: 81.9,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.5,
    weight: 13.6,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1,
    weight: 37,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.4,
    weight: 17.5,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 0.5,
    weight: 32.5,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.3,
    weight: 3.6,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 0.6,
    weight: 10,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
  },
  BEAUTIFLY: {
    nat_dex_id: 267,
    species: 'beautifly',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 90,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 65,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 28.4,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.7,
    weight: 11.5,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHIELD_DUST',
      },
    ],
    base_exp_yield: 160,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.2,
    weight: 31.6,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.5,
    weight: 2.6,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.2,
    weight: 32.5,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 181,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.5,
    weight: 55,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.5,
    weight: 4,
    base_egg_steps: 3840,
    egg_groups: ['field', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 141,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1,
    weight: 28,
    base_egg_steps: 3840,
    egg_groups: ['field', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
      {
        hidden: false,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 181,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.3,
    weight: 59.6,
    base_egg_steps: 3840,
    egg_groups: ['field', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.3,
    weight: 2.3,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
  },
  SWELLOW: {
    nat_dex_id: 277,
    species: 'swellow',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 60,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 50,
      [STATS.SPEED]: 125,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 162,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.7,
    weight: 19.8,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 0.6,
    weight: 9.5,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'flying'],
  },
  PELIPPER: {
    nat_dex_id: 279,
    species: 'pelipper',
    types: [TYPES.WATER, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 100,
      [STATS.SPECIAL_ATTACK]: 85,
      [STATS.SPECIAL_DEFENSE]: 70,
      [STATS.SPEED]: 65,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.2,
    weight: 28,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'flying'],
  },
  RALTS: {
    nat_dex_id: 280,
    species: 'ralts',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 28,
      [STATS.ATTACK]: 25,
      [STATS.DEFENSE]: 25,
      [STATS.SPECIAL_ATTACK]: 45,
      [STATS.SPECIAL_DEFENSE]: 35,
      [STATS.SPEED]: 40,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'TRACE',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.WHITE,
    happiness: 35,
    height: 0.4,
    weight: 6.6,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
  },
  KIRLIA: {
    nat_dex_id: 281,
    species: 'kirlia',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 38,
      [STATS.ATTACK]: 35,
      [STATS.DEFENSE]: 35,
      [STATS.SPECIAL_ATTACK]: 65,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 50,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'TRACE',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 35,
    height: 0.8,
    weight: 20.2,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
  },
  GARDEVOIR: {
    nat_dex_id: 282,
    species: 'gardevoir',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 68,
      [STATS.ATTACK]: 65,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 125,
      [STATS.SPECIAL_DEFENSE]: 115,
      [STATS.SPEED]: 80,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SYNCHRONIZE',
      },
      {
        hidden: false,
        name: 'TRACE',
      },
    ],
    base_exp_yield: 208,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.WHITE,
    happiness: 35,
    height: 1.6,
    weight: 48.4,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.5,
    weight: 1.7,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'bug'],
  },
  MASQUERAIN: {
    nat_dex_id: 284,
    species: 'masquerain',
    types: [TYPES.BUG, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 60,
      [STATS.DEFENSE]: 62,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 82,
      [STATS.SPEED]: 60,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.8,
    weight: 3.6,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.4,
    weight: 4.5,
    base_egg_steps: 3840,
    egg_groups: ['fairy', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'EFFECT_SPORE',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.2,
    weight: 39.2,
    base_egg_steps: 3840,
    egg_groups: ['fairy', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TRUANT',
      },
    ],
    base_exp_yield: 83,
    growth: GROWTH.SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.8,
    weight: 24,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 126,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 1.4,
    weight: 46.5,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TRUANT',
      },
    ],
    base_exp_yield: 210,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 2,
    weight: 130.5,
    base_egg_steps: 3840,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.5,
    weight: 5.5,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 155,
    growth: GROWTH.ERRATIC,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.8,
    weight: 12,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WONDER_GUARD',
      },
    ],
    base_exp_yield: 95,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.8,
    weight: 1.2,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.6,
    weight: 16.3,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 126,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1,
    weight: 40.5,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
      [STATS.SPECIAL_DEFENSE]: 63,
      [STATS.SPEED]: 68,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.5,
    weight: 84,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 87,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 86.4,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 75,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 25,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 2.3,
    weight: 253.8,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
  },
  AZURILL: {
    nat_dex_id: 298,
    species: 'azurill',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 20,
      [STATS.DEFENSE]: 40,
      [STATS.SPECIAL_ATTACK]: 20,
      [STATS.SPECIAL_DEFENSE]: 40,
      [STATS.SPEED]: 20,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'HUGE_POWER',
      },
    ],
    base_exp_yield: 33,
    growth: GROWTH.FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.2,
    weight: 2,
    base_egg_steps: 2560,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'MAGNET_PULL',
      },
    ],
    base_exp_yield: 108,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1,
    weight: 97,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.6,
    weight: 11,
    base_egg_steps: 3840,
    egg_groups: ['field', 'fairy'],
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
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 138,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.1,
    weight: 32.6,
    base_egg_steps: 3840,
    egg_groups: ['field', 'fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 98,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 35,
    height: 0.5,
    weight: 11,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
  },
  MAWILE: {
    nat_dex_id: 303,
    species: 'mawile',
    types: [TYPES.STEEL],
    base_stats: {
      [STATS.HP]: 50,
      [STATS.ATTACK]: 85,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 55,
      [STATS.SPEED]: 50,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 98,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLACK,
    happiness: 70,
    height: 0.6,
    weight: 11.5,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 96,
    growth: GROWTH.SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 35,
    height: 0.4,
    weight: 60,
    base_egg_steps: 8960,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 152,
    growth: GROWTH.SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 35,
    height: 0.9,
    weight: 120,
    base_egg_steps: 8960,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 205,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.GRAY,
    happiness: 35,
    height: 2.1,
    weight: 360,
    base_egg_steps: 8960,
    egg_groups: ['monster'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PURE_POWER',
      },
    ],
    base_exp_yield: 91,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.6,
    weight: 11.2,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PURE_POWER',
      },
    ],
    base_exp_yield: 153,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.3,
    weight: 31.5,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 104,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.6,
    weight: 15.2,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STATIC',
      },
      {
        hidden: false,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1.5,
    weight: 40.2,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PLUS',
      },
    ],
    base_exp_yield: 120,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.4,
    weight: 4.2,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MINUS',
      },
    ],
    base_exp_yield: 120,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.4,
    weight: 4.2,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
  },
  VOLBEAT: {
    nat_dex_id: 313,
    species: 'volbeat',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 73,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 47,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 85,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ILLUMINATE',
      },
      {
        hidden: false,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 146,
    growth: GROWTH.ERRATIC,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.7,
    weight: 17.7,
    base_egg_steps: 3840,
    egg_groups: ['bug', 'human_like'],
  },
  ILLUMISE: {
    nat_dex_id: 314,
    species: 'illumise',
    types: [TYPES.BUG],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 47,
      [STATS.DEFENSE]: 55,
      [STATS.SPECIAL_ATTACK]: 73,
      [STATS.SPECIAL_DEFENSE]: 75,
      [STATS.SPEED]: 85,
    },
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 146,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.6,
    weight: 17.7,
    base_egg_steps: 3840,
    egg_groups: ['bug', 'human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
      {
        hidden: false,
        name: 'POISON_POINT',
      },
    ],
    base_exp_yield: 152,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.3,
    weight: 2,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
    ],
    base_exp_yield: 75,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 0.4,
    weight: 10.3,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LIQUID_OOZE',
      },
      {
        hidden: false,
        name: 'STICKY_HOLD',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1.7,
    weight: 80,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROUGH_SKIN',
      },
    ],
    base_exp_yield: 88,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 35,
    height: 0.8,
    weight: 20.8,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROUGH_SKIN',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.8,
    weight: 88.8,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 125,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 2,
    weight: 130,
    base_egg_steps: 10240,
    egg_groups: ['field', 'water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_VEIL',
      },
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 206,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 14.5,
    weight: 398,
    base_egg_steps: 10240,
    egg_groups: ['field', 'water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 88,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 0.7,
    weight: 24,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MAGMA_ARMOR',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.9,
    weight: 220,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WHITE_SMOKE',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.5,
    weight: 80.4,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 89,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLACK,
    happiness: 70,
    height: 0.7,
    weight: 30.6,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 0.9,
    weight: 71.5,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 85,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 1.1,
    weight: 5,
    base_egg_steps: 3840,
    egg_groups: ['field', 'human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'ARENA_TRAP',
      },
    ],
    base_exp_yield: 73,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.7,
    weight: 15,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 126,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.1,
    weight: 15.3,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 197,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 2,
    weight: 82,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 97,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 35,
    height: 0.4,
    weight: 51.3,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 35,
    height: 1.3,
    weight: 77.4,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'human_like'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 1.2,
    base_egg_steps: 5120,
    egg_groups: ['flying', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'NATURAL_CURE',
      },
    ],
    base_exp_yield: 188,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.1,
    weight: 20.6,
    base_egg_steps: 5120,
    egg_groups: ['flying', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'IMMUNITY',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.ERRATIC,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 1.3,
    weight: 40.3,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHED_SKIN',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLACK,
    happiness: 70,
    height: 2.7,
    weight: 52.5,
    base_egg_steps: 5120,
    egg_groups: ['field', 'dragon'],
  },
  LUNATONE: {
    nat_dex_id: 337,
    species: 'lunatone',
    types: [TYPES.ROCK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 55,
      [STATS.DEFENSE]: 65,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 85,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 150,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 70,
    height: 1,
    weight: 168,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
  },
  SOLROCK: {
    nat_dex_id: 338,
    species: 'solrock',
    types: [TYPES.ROCK, TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 70,
      [STATS.ATTACK]: 95,
      [STATS.DEFENSE]: 85,
      [STATS.SPECIAL_ATTACK]: 55,
      [STATS.SPECIAL_DEFENSE]: 65,
      [STATS.SPEED]: 70,
    },
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 150,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.2,
    weight: 154,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 92,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.4,
    weight: 1.9,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.9,
    weight: 23.6,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 111,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 205,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 0.6,
    weight: 11.5,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYPER_CUTTER',
      },
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 155,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.RED,
    happiness: 70,
    height: 1.1,
    weight: 32.8,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'water_3'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.5,
    weight: 21.5,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BLACK,
    happiness: 70,
    height: 1.5,
    weight: 108,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
    ],
    base_exp_yield: 121,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.PURPLE,
    happiness: 70,
    height: 1,
    weight: 23.8,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SUCTION_CUPS',
      },
    ],
    base_exp_yield: 201,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1.5,
    weight: 60.4,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 119,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.7,
    weight: 12.5,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 200,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.5,
    weight: 68.2,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.BROWN,
    happiness: 70,
    height: 0.6,
    weight: 7.4,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MARVEL_SCALE',
      },
    ],
    base_exp_yield: 213,
    growth: GROWTH.ERRATIC,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 6.2,
    weight: 162,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FORECAST',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.WHITE,
    happiness: 70,
    height: 0.3,
    weight: 0.8,
    base_egg_steps: 6400,
    egg_groups: ['fairy', 'amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'COLOR_CHANGE',
      },
    ],
    base_exp_yield: 132,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 1,
    weight: 22,
    base_egg_steps: 5120,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 97,
    growth: GROWTH.FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLACK,
    happiness: 35,
    height: 0.6,
    weight: 2.3,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.BLACK,
    happiness: 35,
    height: 1.1,
    weight: 12.5,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 97,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLACK,
    happiness: 35,
    height: 0.8,
    weight: 15,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BLACK,
    happiness: 35,
    height: 1.6,
    weight: 30.6,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 169,
    growth: GROWTH.SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.GREEN,
    happiness: 70,
    height: 2,
    weight: 100,
    base_egg_steps: 6400,
    egg_groups: ['monster', 'grass'],
  },
  CHIMECHO: {
    nat_dex_id: 358,
    species: 'chimecho',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 65,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 95,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 65,
    },
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.6,
    weight: 1,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 174,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 35,
    height: 1.2,
    weight: 47,
    base_egg_steps: 6400,
    egg_groups: ['field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHADOW_TAG',
      },
    ],
    base_exp_yield: 44,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 125,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.6,
    weight: 14,
    base_egg_steps: 5120,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 74,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 0.7,
    weight: 16.8,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 187,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1.5,
    weight: 256.5,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'mineral'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 75,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.8,
    weight: 39.5,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.1,
    weight: 87.6,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 192,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.4,
    weight: 150.6,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 0.4,
    weight: 52.5,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 178,
    growth: GROWTH.ERRATIC,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 70,
    height: 1.7,
    weight: 27,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 178,
    growth: GROWTH.ERRATIC,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 1.8,
    weight: 22.6,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 87.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 12.5,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 198,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 70,
    height: 1,
    weight: 23.4,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 25,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 75,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 110,
    growth: GROWTH.FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    color: COLORS.PINK,
    happiness: 70,
    height: 0.6,
    weight: 8.7,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 89,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 0.6,
    weight: 42.1,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.WHITE,
    happiness: 35,
    height: 1.1,
    weight: 110.5,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 50,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 50,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.5,
    weight: 102.6,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
    base_exp_yield: 103,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 0.6,
    weight: 95.2,
    base_egg_steps: 10240,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
    base_exp_yield: 153,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.2,
    weight: 202.5,
    base_egg_steps: 10240,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
    base_exp_yield: 210,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.6,
    weight: 550,
    base_egg_steps: 10240,
    egg_groups: ['mineral'],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
    base_exp_yield: 217,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BROWN,
    happiness: 35,
    height: 1.7,
    weight: 230,
    base_egg_steps: 20480,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 35,
    height: 1.8,
    weight: 175,
    base_egg_steps: 20480,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'CLEAR_BODY',
      },
    ],
    base_exp_yield: 215,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    color: COLORS.GRAY,
    happiness: 35,
    height: 1.9,
    weight: 205,
    base_egg_steps: 20480,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 211,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    color: COLORS.RED,
    happiness: 90,
    height: 1.4,
    weight: 40,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 211,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 90,
    height: 2,
    weight: 60,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DRIZZLE',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.SLOW,
    capture_rate: 5,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    color: COLORS.BLUE,
    happiness: 0,
    height: 4.5,
    weight: 352,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DROUGHT',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.SLOW,
    capture_rate: 5,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    color: COLORS.RED,
    happiness: 0,
    height: 3.5,
    weight: 950,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'AIR_LOCK',
      },
    ],
    base_exp_yield: 220,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    color: COLORS.GREEN,
    happiness: 0,
    height: 7,
    weight: 206.5,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 215,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    color: COLORS.YELLOW,
    happiness: 100,
    height: 0.3,
    weight: 1.1,
    base_egg_steps: 30720,
    egg_groups: [],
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 215,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
    height: 1.7,
    weight: 60.8,
  },
};
