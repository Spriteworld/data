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
      {
        hidden: true,
        name: 'CHLOROPHYLL',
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
    height: 0.7,
    weight: 6.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'CHLOROPHYLL',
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
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 13,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 236,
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
    height: 2,
    weight: 100,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SOLAR_POWER',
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
    height: 1.1,
    weight: 19,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SOLAR_POWER',
      },
    ],
    base_exp_yield: 240,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 90.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 142,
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
    height: 1,
    weight: 22.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 85.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 39,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.9,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
    height: 0.7,
    weight: 9.9,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
    base_exp_yield: 178,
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
    height: 1.1,
    weight: 32,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 39,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.BROWN,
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
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 10,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
        hidden: true,
        name: 'SNIPER',
      },
    ],
    base_exp_yield: 178,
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
    height: 1,
    weight: 29.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
    base_exp_yield: 50,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
    base_exp_yield: 122,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 30,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 39.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 51,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 18.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SNIPER',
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
    height: 0.3,
    weight: 2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
    base_exp_yield: 155,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 38,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 2,
    weight: 6.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'dragon'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 157,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 3.5,
    weight: 65,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'dragon'],
    color: COLORS.PURPLE,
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
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 112,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.4,
    weight: 6,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['field', 'fairy'],
    color: COLORS.YELLOW,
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
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 0.8,
    weight: 30,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['field', 'fairy'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SAND_RUSH',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 12,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SAND_RUSH',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 29.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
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
    height: 0.8,
    weight: 20,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 227,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.3,
    weight: 60,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 19.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'RIVALRY',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 227,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 62,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 113,
    growth: GROWTH.FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 7.5,
    happiness: 140,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    base_exp_yield: 217,
    growth: GROWTH.FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.3,
    weight: 40,
    happiness: 140,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'DROUGHT',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 9.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'DROUGHT',
      },
    ],
    base_exp_yield: 177,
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
    height: 1.1,
    weight: 19.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 95,
    growth: GROWTH.FAST,
    capture_rate: 170,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 5.5,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 196,
    growth: GROWTH.FAST,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1,
    weight: 12,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 49,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 7.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 55,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 5.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'STENCH',
      },
    ],
    base_exp_yield: 138,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 8.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.BLUE,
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
        hidden: true,
        name: 'EFFECT_SPORE',
      },
    ],
    base_exp_yield: 221,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 18.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 57,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 5.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'grass'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'DRY_SKIN',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 142,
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
    height: 1,
    weight: 29.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'grass'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 30,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
    base_exp_yield: 158,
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
    height: 1.5,
    weight: 12.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 53,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 0.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 149,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 33.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'UNNERVE',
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
    height: 0.4,
    weight: 4.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1,
    weight: 32,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 19.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 76.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'ANGER_POINT',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 28,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'ANGER_POINT',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 32,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 19,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 194,
    growth: GROWTH.SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.9,
    weight: 155,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 12.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 135,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1,
    weight: 20,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 230,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 1.3,
    weight: 54,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'MAGIC_GUARD',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 19.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'MAGIC_GUARD',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 100,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 56.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'MAGIC_GUARD',
      },
    ],
    base_exp_yield: 225,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 48,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'NO_GUARD',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 19.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'NO_GUARD',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 70.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'NO_GUARD',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
    base_exp_yield: 227,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 130,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 6.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 221,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 15.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 45.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 180,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 55,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 20,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 105,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 223,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 300,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 82,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 1,
    weight: 30,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 95,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 1.2,
    weight: 36,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 78.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 60,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
  },
  FARFETCHD: {
    nat_dex_id: 83,
    species: 'farfetchd',
    displayName: 'Farfetch\'d',
    types: [TYPES.NORMAL, TYPES.FLYING],
    base_stats: {
      [STATS.HP]: 52,
      [STATS.ATTACK]: 90,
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
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 132,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 15,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying', 'field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'TANGLED_FEET',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1.4,
    weight: 39.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'TANGLED_FEET',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 85.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1.1,
    weight: 90,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.WHITE,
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
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 120,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 30,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'POISON_TOUCH',
      },
    ],
    base_exp_yield: 175,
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
    height: 1.2,
    weight: 30,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 132.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 1.3,
    weight: 0.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 0.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
        name: 'CURSED_BODY',
      },
    ],
    base_exp_yield: 225,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 40.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 77,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 8.8,
    weight: 210,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 32.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 169,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 75.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 6.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 60,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 10.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 66.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 2.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PINK,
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
        hidden: true,
        name: 'HARVEST',
      },
    ],
    base_exp_yield: 186,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 2,
    weight: 120,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 6.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 149,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 45,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'RECKLESS',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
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
    ],
    height: 1.5,
    weight: 49.8,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'IRON_FIST',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 50.2,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
    base_exp_yield: 77,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 65.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.PINK,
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
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 9.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 69,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 115,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.9,
    weight: 120,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'HEALER',
      },
    ],
    base_exp_yield: 395,
    growth: GROWTH.FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 34.6,
    happiness: 140,
    base_egg_steps: 10240,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 87,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 35,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'SCRAPPY',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 2.2,
    weight: 80,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 154,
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
    height: 1.2,
    weight: 25,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 15,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 39,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 68,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 34.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 182,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 80,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.PURPLE,
  },
  MR_MIME: {
    nat_dex_id: 122,
    species: 'mr_mime',
    displayName: 'Mr. Mime',
    types: [TYPES.PSYCHIC, TYPES.FAIRY],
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
      {
        hidden: false,
        name: 'FILTER',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 54.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'STEADFAST',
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
    height: 1.5,
    weight: 56,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'DRY_SKIN',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 40.6,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 30,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 44.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 55,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'ANGER_POINT',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 172,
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
    height: 1.4,
    weight: 88.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 40,
    growth: GROWTH.SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 10,
    happiness: 70,
    base_egg_steps: 1280,
    egg_groups: ['water_2', 'dragon'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 6.5,
    weight: 235,
    happiness: 70,
    base_egg_steps: 1280,
    egg_groups: ['water_2', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 187,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 2.5,
    weight: 220,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'IMPOSTER',
      },
    ],
    base_exp_yield: 101,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 35,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['ditto'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'ADAPTABILITY',
      },
      {
        hidden: true,
        name: 'ANTICIPATION',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 6.5,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1,
    weight: 29,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 24.5,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'GUTS',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 25,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 79,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 36.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 7.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 35,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 11.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 40.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 180,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 59,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['flying'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 2.1,
    weight: 460,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'SNOW_CLOAK',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 55.4,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'STATIC',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 52.6,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 2,
    weight: 60,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'MARVEL_SCALE',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1.8,
    weight: 3.3,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'MARVEL_SCALE',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 4,
    weight: 16.5,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'MULTISCALE',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2.2,
    weight: 210,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 2,
    weight: 122,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
    base_exp_yield: 270,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.4,
    weight: 4,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'LEAF_GUARD',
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
    height: 0.9,
    weight: 6.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
    base_exp_yield: 142,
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
    height: 1.2,
    weight: 15.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
    base_exp_yield: 236,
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
    height: 1.8,
    weight: 100.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 7.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'FLASH_FIRE',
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
    height: 0.9,
    weight: 19,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'FLASH_FIRE',
      },
    ],
    base_exp_yield: 240,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 79.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 9.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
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
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1.1,
    weight: 25,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 239,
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
    height: 2.3,
    weight: 88.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 43,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 32.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'TINTED_LENS',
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
    height: 0.7,
    weight: 21.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'TINTED_LENS',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 40.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 53,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 10.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 35.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
    base_exp_yield: 50,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SNIPER',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 33.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 241,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 75,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 12,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 22.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 41,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'MAGIC_GUARD',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 44,
    growth: GROWTH.FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3,
    happiness: 140,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 42,
    growth: GROWTH.FAST,
    capture_rate: 170,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'SUPER_LUCK',
      },
    ],
    base_exp_yield: 49,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.5,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'SUPER_LUCK',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 3.2,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['flying', 'fairy'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
    base_exp_yield: 165,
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
    height: 1.5,
    weight: 15,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'PLUS',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 7.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'PLUS',
      },
    ],
    base_exp_yield: 128,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 13.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.PINK,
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
        hidden: true,
        name: 'PLUS',
      },
    ],
    base_exp_yield: 230,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 61.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.YELLOW,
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
        hidden: true,
        name: 'HEALER',
      },
    ],
    base_exp_yield: 221,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 0.4,
    weight: 5.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 88,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.4,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['water_1', 'fairy'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.8,
    weight: 28.5,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['water_1', 'fairy'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 65,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 38,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'DRIZZLE',
      },
    ],
    base_exp_yield: 225,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.1,
    weight: 33.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.GREEN,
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
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 50,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 0.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 119,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.GREEN,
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
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 207,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 0.8,
    weight: 3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 11.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'SOLAR_POWER',
      },
      {
        hidden: true,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 36,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'SOLAR_POWER',
      },
      {
        hidden: true,
        name: 'EARLY_BIRD',
      },
    ],
    base_exp_yield: 149,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 78,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 1.2,
    weight: 38,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    base_exp_yield: 42,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    base_exp_yield: 151,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 75,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'MAGIC_BOUNCE',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 26.5,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 27,
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 81,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 2.1,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 70,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 2,
    weight: 79.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.PINK,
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
    base_exp_yield: 87,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 1,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.GRAY,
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
    base_exp_yield: 118,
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
    height: 0.5,
    weight: 5,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: [],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 28.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 41.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 7.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 125.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 1.5,
    weight: 14,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'IMMUNITY',
      },
    ],
    base_exp_yield: 86,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1.1,
    weight: 64.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 9.2,
    weight: 400,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 7.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
    color: COLORS.PINK,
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
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 48.7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 88,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 3.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 118,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 177,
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
    height: 0.6,
    weight: 20.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 54,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['bug'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    base_exp_yield: 86,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 28,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'HONEY_GATHER',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 8.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 125.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 50,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 35,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 151,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 55,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 50,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 6.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 158,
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
    height: 1.1,
    weight: 55.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 144,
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
    height: 0.6,
    weight: 5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 12,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
    base_exp_yield: 168,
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
    height: 0.9,
    weight: 28.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 116,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 16,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 2.1,
    weight: 220,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['water_1'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 50.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['flying'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 10.8,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 35,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
      {
        hidden: false,
        name: 'SNIPER',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 243,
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
    height: 1.8,
    weight: 152,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 33.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 175,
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
    height: 1.1,
    weight: 120,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
      {
        hidden: true,
        name: 'ANALYTIC',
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
    height: 0.6,
    weight: 32.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1.4,
    weight: 71.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
    base_exp_yield: 88,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 1.2,
    weight: 58,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 42,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 21,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 48,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'FOREWARN',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 6,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 23.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 73,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 21.4,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'SCRAPPY',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 75.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'HEALER',
      },
    ],
    base_exp_yield: 608,
    growth: GROWTH.FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 46.8,
    happiness: 140,
    base_egg_steps: 10240,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 261,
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
    height: 1.9,
    weight: 178,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 261,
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
    height: 2.1,
    weight: 198,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 261,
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
    height: 2,
    weight: 187,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 72,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.GREEN,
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
    height: 1.2,
    weight: 152,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2,
    weight: 202,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'MULTISCALE',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 5.2,
    weight: 216,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 3.8,
    weight: 199,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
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
    base_exp_yield: 270,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.6,
    weight: 5,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 21.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 52.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 2.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SPEED_BOOST',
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
    height: 0.9,
    weight: 19.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.9,
    weight: 52,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 7.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 28,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 241,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 81.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 13.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'QUICK_FEET',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 37,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 17.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 32.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 10,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.WHITE,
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
        hidden: true,
        name: 'RIVALRY',
      },
    ],
    base_exp_yield: 178,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1,
    weight: 28.4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
    height: 0.7,
    weight: 11.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'COMPOUND_EYES',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 31.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 44,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 2.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 119,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 32.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 55,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    base_exp_yield: 44,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'grass'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    base_exp_yield: 119,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 28,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'grass'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.3,
    weight: 59.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'grass'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 19.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 9.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'flying'],
    color: COLORS.WHITE,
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
        name: 'DRIZZLE',
      },
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 28,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'flying'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 40,
    growth: GROWTH.SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 6.6,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 97,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 20.2,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 233,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 48.4,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'RAIN_DISH',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 1.7,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'bug'],
    color: COLORS.BLUE,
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
        hidden: true,
        name: 'UNNERVE',
      },
    ],
    base_exp_yield: 159,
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
    height: 0.8,
    weight: 3.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'bug'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'POISON_HEAL',
      },
      {
        hidden: true,
        name: 'QUICK_FEET',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 4.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'POISON_HEAL',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 39.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.GREEN,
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
    base_exp_yield: 56,
    growth: GROWTH.SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 24,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 154,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 46.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
    base_exp_yield: 252,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 2,
    weight: 130.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 53,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 5.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 160,
    growth: GROWTH.ERRATIC,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 12,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 83,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 1.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 48,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 16.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'SCRAPPY',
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
    height: 1,
    weight: 40.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
    base_exp_yield: 221,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 84,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 47,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 1,
    weight: 86.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 2.3,
    weight: 253.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 38,
    growth: GROWTH.FAST,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 2,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 75,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 97,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'NORMALIZE',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
    base_exp_yield: 52,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 11,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'fairy'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'NORMALIZE',
      },
      {
        hidden: true,
        name: 'WONDER_SKIN',
      },
    ],
    base_exp_yield: 140,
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
    height: 1.1,
    weight: 32.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'fairy'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'STALL',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 133,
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
    height: 0.5,
    weight: 11,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 133,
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
    height: 0.6,
    weight: 11.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 60,
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
    base_exp_yield: 151,
    growth: GROWTH.SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 120,
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 2.1,
    weight: 360,
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 11.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 31.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'MINUS',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 15.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'MINUS',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 40.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'LIGHTNING_ROD',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 4.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'VOLT_ABSORB',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 4.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 151,
    growth: GROWTH.ERRATIC,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 17.7,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug', 'human_like'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 151,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 17.7,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug', 'human_like'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 150,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.3,
    weight: 2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 10.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 80,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 20.8,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 88.8,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 80,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 125,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 2,
    weight: 130,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['field', 'water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'PRESSURE',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 14.5,
    weight: 398,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['field', 'water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'SIMPLE',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 24,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'SOLID_ROCK',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
    base_exp_yield: 161,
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
    height: 1.9,
    weight: 220,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'DROUGHT',
      },
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 80.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 30.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'GLUTTONY',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 71.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 126,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 1.1,
    weight: 5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 15,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.BROWN,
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
    base_exp_yield: 119,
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
    height: 1.1,
    weight: 15.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
    base_exp_yield: 234,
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
    height: 2,
    weight: 82,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 51.3,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'human_like'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 166,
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
    height: 1.3,
    weight: 77.4,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'human_like'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 1.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 20.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying', 'dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'TOXIC_BOOST',
      },
    ],
    base_exp_yield: 160,
    growth: GROWTH.ERRATIC,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 40.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 160,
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
    height: 2.7,
    weight: 52.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'dragon'],
    color: COLORS.BLACK,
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
    base_exp_yield: 161,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 168,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 161,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 154,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 1.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'ANTICIPATION',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 23.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 205,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 11.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
    base_exp_yield: 164,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 155,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 32.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.RED,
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
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 21.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 108,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 23.8,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 60.4,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 12.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'SWIFT_SWIM',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 68.2,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_3'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'OBLIVIOUS',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
    base_exp_yield: 40,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 7.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'COMPETITIVE',
      },
      {
        hidden: true,
        name: 'CUTE_CHARM',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.ERRATIC,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 6.2,
    weight: 162,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.PINK,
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
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 0.8,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['fairy', 'amorphous'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 22,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 2.3,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'CURSED_BODY',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 12.5,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 15,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.FAST,
    capture_rate: 90,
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
    height: 1.6,
    weight: 30.6,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
      {
        hidden: false,
        name: 'SOLAR_POWER',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 2,
    weight: 100,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
    base_exp_yield: 159,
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
    height: 0.6,
    weight: 1,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 47,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 52,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 125,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 14,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 16.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'MOODY',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 256.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 39.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 87.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 150.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 69,
    growth: GROWTH.ERRATIC,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 52.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 170,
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
    height: 1.7,
    weight: 27,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.ERRATIC,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 22.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 170,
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
    height: 1,
    weight: 23.4,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 116,
    growth: GROWTH.FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 8.7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 42.1,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 110.5,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 102.6,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 95.2,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 202.5,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 550,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 230,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 175,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIGHT_METAL',
      },
    ],
    base_exp_yield: 261,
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
    height: 1.9,
    weight: 205,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.GRAY,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 40,
    happiness: 90,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 2,
    weight: 60,
    happiness: 90,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLUE,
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
    base_exp_yield: 302,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 4.5,
    weight: 352,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLUE,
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
    base_exp_yield: 302,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 3.5,
    weight: 950,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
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
    base_exp_yield: 306,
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
    height: 7,
    weight: 206.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.3,
    weight: 1.1,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.YELLOW,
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
    base_exp_yield: 270,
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
    height: 1.7,
    weight: 60.8,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 10.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SHELL_ARMOR',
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
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1.1,
    weight: 97,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 236,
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
    height: 2.2,
    weight: 310,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 6.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'IRON_FIST',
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
    height: 0.9,
    weight: 22,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 240,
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
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 1.2,
    weight: 55,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 23,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 84.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 49,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 119,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 15.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 24.9,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
    base_exp_yield: 50,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 20,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 31.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 39,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    base_exp_yield: 134,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 25.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
    base_exp_yield: 53,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
    base_exp_yield: 127,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 30.5,
    happiness: 100,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
    base_exp_yield: 235,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 42,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LEAF_GUARD',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 1.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: [],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    base_exp_yield: 232,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 0.9,
    weight: 14.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.GREEN,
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
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 31.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster'],
    color: COLORS.BLUE,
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
        name: 'MOLD_BREAKER',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 102.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster'],
    color: COLORS.BLUE,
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
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 57,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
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
        name: 'STURDY',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.ERRATIC,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 149.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 45,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 3.4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 148,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 6.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 148,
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
    ],
    height: 0.9,
    weight: 23.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
        name: 'HONEY_GATHER',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 49,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 5.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 166,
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
    height: 1.2,
    weight: 38.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'VOLT_ABSORB',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 3.9,
    happiness: 100,
    base_egg_steps: 2560,
    egg_groups: ['field', 'fairy'],
    color: COLORS.WHITE,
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
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 29.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BROWN,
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
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 33.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 3.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.PINK,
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
        name: 'FLOWER_GIFT',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 9.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'grass'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 6.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'amorphous'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 29.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'amorphous'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 169,
    growth: GROWTH.FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 20.3,
    happiness: 100,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 70,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 125,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 1.2,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 174,
    growth: GROWTH.FLUCTUATING,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 15,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
        name: 'KLUTZ',
      },
      {
        hidden: true,
        name: 'LIMBER',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5.5,
    happiness: 0,
    base_egg_steps: 5120,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BROWN,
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
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 33.3,
    happiness: 140,
    base_egg_steps: 5120,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BROWN,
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
    height: 0.9,
    weight: 4.4,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
        name: 'SUPER_LUCK',
      },
      {
        hidden: true,
        name: 'MOXIE',
      },
    ],
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 27.3,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
    base_exp_yield: 62,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 3.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
        name: 'OWN_TEMPO',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 158,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1,
    weight: 43.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
    base_exp_yield: 57,
    growth: GROWTH.FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 0.6,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.YELLOW,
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
        name: 'AFTERMATH',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 19.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
        name: 'AFTERMATH',
      },
      {
        hidden: true,
        name: 'KEEN_EYE',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1,
    weight: 38,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'HEATPROOF',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 60.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
      {
        hidden: false,
        name: 'HEATPROOF',
      },
      {
        hidden: true,
        name: 'HEAVY_METAL',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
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
    height: 1.3,
    weight: 187,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'RATTLED',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 15,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: [],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'FILTER',
      },
      {
        hidden: true,
        name: 'TECHNICIAN',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 145,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 13,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.PINK,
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
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 110,
    growth: GROWTH.FAST,
    capture_rate: 130,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 24.4,
    happiness: 140,
    base_egg_steps: 10240,
    egg_groups: [],
    color: COLORS.PINK,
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
        name: 'TANGLED_FEET',
      },
      {
        hidden: true,
        name: 'BIG_PECKS',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 1.9,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'INFILTRATOR',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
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
    height: 1,
    weight: 108,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['amorphous'],
    color: COLORS.PURPLE,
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
        hidden: true,
        name: 'ROUGH_SKIN',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 20.5,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.BLUE,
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
        hidden: true,
        name: 'ROUGH_SKIN',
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
    height: 1.4,
    weight: 56,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.BLUE,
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
        hidden: true,
        name: 'ROUGH_SKIN',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.9,
    weight: 95,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.BLUE,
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
    base_exp_yield: 78,
    growth: GROWTH.SLOW,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 105,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: [],
    color: COLORS.BLACK,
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
    base_exp_yield: 57,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 20.2,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.BLUE,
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
    base_exp_yield: 184,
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
    height: 1.2,
    weight: 54,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['field', 'human_like'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 140,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 49.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2,
    weight: 300,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 12,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'water_3'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 175,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 61.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'water_3'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 140,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 23,
    happiness: 100,
    base_egg_steps: 2560,
    egg_groups: ['human_like'],
    color: COLORS.BLUE,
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
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 44.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BLUE,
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
    base_exp_yield: 159,
    growth: GROWTH.SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 27,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
        name: 'STORM_DRAIN',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.ERRATIC,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
        name: 'STORM_DRAIN',
      },
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.ERRATIC,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 24,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'WATER_VEIL',
      },
    ],
    base_exp_yield: 69,
    growth: GROWTH.SLOW,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 65,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.BLUE,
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
        name: 'SNOW_WARNING',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1,
    weight: 50.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.WHITE,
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
        name: 'SNOW_WARNING',
      },
      {
        hidden: true,
        name: 'SOUNDPROOF',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.SLOW,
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
    height: 2.2,
    weight: 135.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'grass'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'PICKPOCKET',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.MEDIUM_SLOW,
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
    height: 1.1,
    weight: 34,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 241,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 180,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'CLOUD_NINE',
      },
    ],
    base_exp_yield: 180,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 140,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.PINK,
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
        name: 'SOLID_ROCK',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 241,
    growth: GROWTH.SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2.4,
    weight: 282.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'field'],
    color: COLORS.GRAY,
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
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 187,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2,
    weight: 128.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.BLUE,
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
        name: 'MOTOR_DRIVE',
      },
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 243,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 138.6,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'VITAL_SPIRIT',
      },
    ],
    base_exp_yield: 243,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 68,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SUPER_LUCK',
      },
    ],
    base_exp_yield: 245,
    growth: GROWTH.FAST,
    capture_rate: 30,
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
    height: 1.5,
    weight: 38,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['flying', 'fairy'],
    color: COLORS.WHITE,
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
        name: 'TINTED_LENS',
      },
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 180,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.9,
    weight: 51.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'CHLOROPHYLL',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 25.5,
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'ICE_BODY',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 25.9,
    happiness: 35,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'POISON_HEAL',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2,
    weight: 42.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.PURPLE,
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
        name: 'SNOW_CLOAK',
      },
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.SLOW,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2.5,
    weight: 291,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
  },
  PORYGON_Z: {
    nat_dex_id: 474,
    species: 'porygon-z',
    displayName: 'Porygon-Z',
    types: [TYPES.NORMAL],
    base_stats: {
      [STATS.HP]: 85,
      [STATS.ATTACK]: 80,
      [STATS.DEFENSE]: 70,
      [STATS.SPECIAL_ATTACK]: 135,
      [STATS.SPECIAL_DEFENSE]: 75,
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
    base_exp_yield: 241,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 0.9,
    weight: 34,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STEADFAST',
      },
      {
        hidden: true,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 233,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 52,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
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
    height: 1.4,
    weight: 340,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'FRISK',
      },
    ],
    base_exp_yield: 236,
    growth: GROWTH.FAST,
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
    height: 2.2,
    weight: 106.6,
    happiness: 35,
    base_egg_steps: 6400,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 26.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy', 'mineral'],
    color: COLORS.WHITE,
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
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_FAST,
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
    height: 0.3,
    weight: 0.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.RED,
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
    base_exp_yield: 261,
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
    height: 0.3,
    weight: 0.3,
    happiness: 140,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.YELLOW,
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
    base_exp_yield: 261,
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
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 0.3,
    happiness: 140,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.PINK,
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
    base_exp_yield: 261,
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
    height: 0.3,
    weight: 0.3,
    happiness: 140,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 5.4,
    weight: 683,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 4.2,
    weight: 336,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
        name: 'FLASH_FIRE',
      },
      {
        hidden: true,
        name: 'FLAME_BODY',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 430,
    happiness: 100,
    base_egg_steps: 2560,
    egg_groups: [],
    color: COLORS.BROWN,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SLOW_START',
      },
    ],
    base_exp_yield: 302,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 3.7,
    weight: 420,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'TELEPATHY',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 4.5,
    weight: 750,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLACK,
  },
  CRESSELIA: {
    nat_dex_id: 488,
    species: 'cresselia',
    types: [TYPES.PSYCHIC],
    base_stats: {
      [STATS.HP]: 120,
      [STATS.ATTACK]: 70,
      [STATS.DEFENSE]: 120,
      [STATS.SPECIAL_ATTACK]: 75,
      [STATS.SPECIAL_DEFENSE]: 130,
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
        name: 'LEVITATE',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 85.6,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.YELLOW,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 216,
    growth: GROWTH.SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 3.1,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'fairy'],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.3,
    weight: 1.4,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['water_1', 'fairy'],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BAD_DREAMS',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 1.5,
    weight: 50.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLACK,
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
    base_exp_yield: 270,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.2,
    weight: 2.1,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MULTITYPE',
      },
    ],
    base_exp_yield: 324,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 3.2,
    weight: 320,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VICTORY_STAR',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 0.4,
    weight: 4,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 8.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 16,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 238,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 3.3,
    weight: 63,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'grass'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'THICK_FAT',
      },
    ],
    base_exp_yield: 146,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 55.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 238,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 150,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 5.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 145,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 24.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'SHELL_ARMOR',
      },
    ],
    base_exp_yield: 238,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 94.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'ANALYTIC',
      },
    ],
    base_exp_yield: 51,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 11.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 27,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'PICKUP',
      },
      {
        hidden: true,
        name: 'RUN_AWAY',
      },
    ],
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 4.1,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
    base_exp_yield: 130,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 14.7,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'SCRAPPY',
      },
    ],
    base_exp_yield: 225,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 61,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 10.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 156,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 37.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PURPLE,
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
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'OVERGROW',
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
    height: 0.6,
    weight: 10.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'OVERGROW',
      },
    ],
    base_exp_yield: 174,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 30.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'BLAZE',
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
    height: 0.6,
    weight: 11,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'BLAZE',
      },
    ],
    base_exp_yield: 174,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1,
    weight: 28,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'TORRENT',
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
    height: 0.6,
    weight: 13.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
        name: 'GLUTTONY',
      },
      {
        hidden: true,
        name: 'TORRENT',
      },
    ],
    base_exp_yield: 174,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1,
    weight: 29,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
    base_exp_yield: 58,
    growth: GROWTH.FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 23.3,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
    base_exp_yield: 170,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 60.5,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
    base_exp_yield: 53,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.1,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.GRAY,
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
    base_exp_yield: 125,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 15,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.GRAY,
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
    base_exp_yield: 220,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 29,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.GRAY,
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
        name: 'MOTOR_DRIVE',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 29.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
        name: 'MOTOR_DRIVE',
      },
      {
        hidden: true,
        name: 'SAP_SIPPER',
      },
    ],
    base_exp_yield: 174,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 79.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLACK,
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
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 18,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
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
    height: 0.9,
    weight: 102,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
        name: 'SAND_STREAM',
      },
      {
        hidden: true,
        name: 'SAND_FORCE',
      },
    ],
    base_exp_yield: 232,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 260,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 2.1,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'flying'],
    color: COLORS.BLUE,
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
    base_exp_yield: 149,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 10.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'flying'],
    color: COLORS.BLUE,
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
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
    base_exp_yield: 178,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 40.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
    base_exp_yield: 390,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 31,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 12.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 40,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 227,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 87,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 4.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
        name: 'HYDRATION',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 134,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 17,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 229,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 62,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'INNER_FOCUS',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 55.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 51,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BLUE,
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
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 133,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 7.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 225,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 20.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 52,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 126,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 58.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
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
        name: 'SWARM',
      },
      {
        hidden: true,
        name: 'SPEED_BOOST',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 2.5,
    weight: 200.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 0.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'fairy'],
    color: COLORS.GREEN,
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
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 6.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'fairy'],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 6.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 16.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
    base_exp_yield: 161,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1,
    weight: 18,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['water_2'],
    color: COLORS.GREEN,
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
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 15.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
    base_exp_yield: 123,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 33.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
    base_exp_yield: 234,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 96.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 37.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'ZEN_MODE',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 92.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
        name: 'CHLOROPHYLL',
      },
      {
        hidden: true,
        name: 'STORM_DRAIN',
      },
    ],
    base_exp_yield: 161,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 28,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 14.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'mineral'],
    color: COLORS.RED,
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
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'WEAK_ARMOR',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 200,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'mineral'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 11.8,
    happiness: 35,
    base_egg_steps: 3840,
    egg_groups: ['field', 'dragon'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'MOXIE',
      },
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 171,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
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
    height: 1.1,
    weight: 30,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field', 'dragon'],
    color: COLORS.RED,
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
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 14,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
        name: 'MUMMY',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 1.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral', 'amorphous'],
    color: COLORS.BLACK,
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
        name: 'MUMMY',
      },
    ],
    base_exp_yield: 169,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 76.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral', 'amorphous'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 16.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BLUE,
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
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 81,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BLUE,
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
        name: 'DEFEATIST',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9.5,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['flying', 'water_3'],
    color: COLORS.YELLOW,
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
        name: 'DEFEATIST',
      },
    ],
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 32,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['flying', 'water_3'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 31,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
        name: 'WEAK_ARMOR',
      },
      {
        hidden: true,
        name: 'AFTERMATH',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.9,
    weight: 107.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
        name: 'ILLUSION',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 12.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
        name: 'ILLUSION',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 81.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
    base_exp_yield: 60,
    growth: GROWTH.FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
      {
        hidden: true,
        name: 'SKILL_LINK',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 7.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 137,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 100,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 18,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 221,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 44,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.GREEN,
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
    base_exp_yield: 130,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 100,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.GREEN,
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
    base_exp_yield: 221,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 50,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1,
    weight: 20.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.GREEN,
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
        name: 'BIG_PECKS',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 5.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'flying'],
    color: COLORS.BLUE,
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
        name: 'BIG_PECKS',
      },
      {
        hidden: true,
        name: 'HYDRATION',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 24.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'flying'],
    color: COLORS.WHITE,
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
    base_exp_yield: 61,
    growth: GROWTH.SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5.7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.WHITE,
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
    base_exp_yield: 138,
    growth: GROWTH.SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 41,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.WHITE,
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
    base_exp_yield: 241,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.3,
    weight: 57.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.WHITE,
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
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 19.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'SERENE_GRACE',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.9,
    weight: 92.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        hidden: true,
        name: 'MOTOR_DRIVE',
      },
    ],
    base_exp_yield: 150,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.4,
    weight: 5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
        name: 'SHED_SKIN',
      },
      {
        hidden: true,
        name: 'NO_GUARD',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 5.9,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.BLUE,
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
        name: 'SHELL_ARMOR',
      },
      {
        hidden: true,
        name: 'OVERCOAT',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 33,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 59,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.WHITE,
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
      {
        hidden: true,
        name: 'REGENERATOR',
      },
    ],
    base_exp_yield: 162,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 10.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.WHITE,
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
        name: 'CURSED_BODY',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 1.2,
    weight: 33,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
        name: 'CURSED_BODY',
      },
      {
        hidden: true,
        name: 'DAMP',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 2.2,
    weight: 135,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
    base_exp_yield: 165,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 31.6,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'SWARM',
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
    height: 0.1,
    weight: 0.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
      {
        hidden: false,
        name: 'UNNERVE',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 14.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.YELLOW,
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
        name: 'IRON_BARBS',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 18.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'mineral'],
    color: COLORS.GRAY,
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
        name: 'IRON_BARBS',
      },
      {
        hidden: true,
        name: 'ANTICIPATION',
      },
    ],
    base_exp_yield: 171,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 110,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'mineral'],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 130,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 21,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 51,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 234,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 0.6,
    weight: 81,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
    base_exp_yield: 55,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 0.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
    base_exp_yield: 142,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 22,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BLUE,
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
    base_exp_yield: 232,
    growth: GROWTH.SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2.1,
    weight: 80.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BLUE,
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
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BLUE,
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
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 34.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.BROWN,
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
    base_exp_yield: 55,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.WHITE,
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
    base_exp_yield: 130,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 13,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
    base_exp_yield: 234,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1,
    weight: 34.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BLACK,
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
    base_exp_yield: 64,
    growth: GROWTH.SLOW,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 18,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.GREEN,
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
    base_exp_yield: 144,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 36,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.GREEN,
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
    base_exp_yield: 243,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 105.5,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2.6,
    weight: 260,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
    base_exp_yield: 180,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.1,
    weight: 148,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.BLUE,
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
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 7.7,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 25.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.RED,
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
        name: 'LIMBER',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 11,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'amorphous'],
    color: COLORS.BROWN,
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
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 20,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['field', 'human_like'],
    color: COLORS.YELLOW,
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
        name: 'REGENERATOR',
      },
      {
        hidden: true,
        name: 'RECKLESS',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 35.5,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['field', 'human_like'],
    color: COLORS.PURPLE,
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
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 139,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['dragon', 'monster'],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1,
    weight: 92,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 169,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2.8,
    weight: 330,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 10.2,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 70,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.RED,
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
    base_exp_yield: 172,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.6,
    weight: 94.6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'HUSTLE',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 10.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.WHITE,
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
      {
        hidden: false,
        name: 'SHEER_FORCE',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 179,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 41,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 74,
    growth: GROWTH.SLOW,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 179,
    growth: GROWTH.SLOW,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 39.5,
    happiness: 35,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
    base_exp_yield: 169,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 58,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
        name: 'HUSTLE',
      },
      {
        hidden: true,
        name: 'TRUANT',
      },
    ],
    base_exp_yield: 169,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.3,
    weight: 33,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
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
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 17.3,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.BLUE,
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
    base_exp_yield: 147,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.4,
    weight: 50,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.BLUE,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 160,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.BLUE,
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
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1.1,
    weight: 28.8,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['bug'],
    color: COLORS.WHITE,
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
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'SWARM',
      },
    ],
    base_exp_yield: 248,
    growth: GROWTH.SLOW,
    capture_rate: 15,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 46,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['bug'],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 2.1,
    weight: 250,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.9,
    weight: 260,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 2,
    weight: 200,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 63,
    happiness: 90,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 61,
    happiness: 90,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TURBOBLAZE',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 3.2,
    weight: 330,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TERAVOLT',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2.9,
    weight: 345,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 68,
    happiness: 90,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BROWN,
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
    base_exp_yield: 297,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 3,
    weight: 325,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'JUSTIFIED',
      },
    ],
    base_exp_yield: 261,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.4,
    weight: 48.5,
    happiness: 35,
    base_egg_steps: 20480,
    egg_groups: [],
    color: COLORS.YELLOW,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 6.5,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DOWNLOAD',
      },
    ],
    base_exp_yield: 270,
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
    height: 1.5,
    weight: 82.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 29,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'BULLETPROOF',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 90,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GREEN,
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
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 9.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
    base_exp_yield: 143,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1,
    weight: 14.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
    base_exp_yield: 240,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 39,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    base_exp_yield: 63,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 10.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'PROTEAN',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 40,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'HUGE_POWER',
      },
    ],
    base_exp_yield: 47,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'CHEEK_POUCH',
      },
      {
        hidden: true,
        name: 'HUGE_POWER',
      },
    ],
    base_exp_yield: 148,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1,
    weight: 42.4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'BIG_PECKS',
      },
      {
        hidden: true,
        name: 'GALE_WINGS',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.7,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.RED,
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
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'GALE_WINGS',
      },
    ],
    base_exp_yield: 134,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 16,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.RED,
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
        name: 'FLAME_BODY',
      },
      {
        hidden: true,
        name: 'GALE_WINGS',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 24.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.RED,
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
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 40,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.BLACK,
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
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 75,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.3,
    weight: 8.4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.BLACK,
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
      {
        hidden: false,
        name: 'COMPOUND_EYES',
      },
      {
        hidden: true,
        name: 'FRIEND_GUARD',
      },
    ],
    base_exp_yield: 185,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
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
    height: 1.2,
    weight: 17,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 12.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 87.5,
      },
    ],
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
    base_exp_yield: 74,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 220,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 13.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    gender: [
      {
        name: GENDERS.MALE,
        ratio: 12.5,
      },
      {
        name: GENDERS.FEMALE,
        ratio: 87.5,
      },
    ],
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
    base_exp_yield: 177,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 65,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 81.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
  },
  FLABEBE: {
    nat_dex_id: 669,
    species: 'flabebe',
    displayName: 'Flabébé',
    types: [TYPES.FAIRY],
    base_stats: {
      [STATS.HP]: 44,
      [STATS.ATTACK]: 38,
      [STATS.DEFENSE]: 39,
      [STATS.SPECIAL_ATTACK]: 61,
      [STATS.SPECIAL_DEFENSE]: 79,
      [STATS.SPEED]: 42,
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
        name: 'FLOWER_VEIL',
      },
      {
        hidden: true,
        name: 'SYMBIOSIS',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.1,
    weight: 0.1,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 130,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.2,
    weight: 0.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 248,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.1,
    weight: 10,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.WHITE,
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
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'GRASS_PELT',
      },
    ],
    base_exp_yield: 70,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.9,
    weight: 31,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'SAP_SIPPER',
      },
      {
        hidden: true,
        name: 'GRASS_PELT',
      },
    ],
    base_exp_yield: 186,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 91,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 70,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 220,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 8,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['field', 'human_like'],
    color: COLORS.WHITE,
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
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 65,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2.1,
    weight: 136,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['field', 'human_like'],
    color: COLORS.WHITE,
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
        name: 'FUR_COAT',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 160,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 1.2,
    weight: 28,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'OWN_TEMPO',
      },
    ],
    base_exp_yield: 71,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.GRAY,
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
      {
        hidden: false,
        name: 'INFILTRATOR',
      },
      {
        hidden: true,
        name: 'PRANKSTER',
      },
    ],
    base_exp_yield: 163,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 8.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
        name: 'NO_GUARD',
      },
    ],
    base_exp_yield: 65,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
        name: 'NO_GUARD',
      },
    ],
    base_exp_yield: 157,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 4.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
  },
  AEGISLASH: {
    nat_dex_id: 681,
    species: 'aegislash',
    types: [TYPES.STEEL, TYPES.GHOST],
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 50,
      [STATS.DEFENSE]: 150,
      [STATS.SPECIAL_ATTACK]: 50,
      [STATS.SPECIAL_DEFENSE]: 150,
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
        name: 'STANCE_CHANGE',
      },
    ],
    base_exp_yield: 234,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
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
    height: 1.7,
    weight: 53,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
        name: 'HEALER',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 0.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
        name: 'HEALER',
      },
      {
        hidden: true,
        name: 'AROMA_VEIL',
      },
    ],
    base_exp_yield: 162,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 140,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 15.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.PINK,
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
        name: 'SWEET_VEIL',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 3.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.WHITE,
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
        name: 'SWEET_VEIL',
      },
      {
        hidden: true,
        name: 'UNBURDEN',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 140,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['fairy'],
    color: COLORS.WHITE,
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
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 3.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.BLUE,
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
    base_exp_yield: 169,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 80,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 47,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'water_2'],
    color: COLORS.BLUE,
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
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 31,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.BROWN,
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
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 96,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.BROWN,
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
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 7.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BROWN,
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
        name: 'POISON_TOUCH',
      },
      {
        hidden: true,
        name: 'ADAPTABILITY',
      },
    ],
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 55,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 81.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1', 'dragon'],
    color: COLORS.BROWN,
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
        name: 'MEGA_LAUNCHER',
      },
    ],
    base_exp_yield: 66,
    growth: GROWTH.SLOW,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 8.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BLUE,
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
        name: 'MEGA_LAUNCHER',
      },
    ],
    base_exp_yield: 100,
    growth: GROWTH.SLOW,
    capture_rate: 55,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 35.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'water_3'],
    color: COLORS.BLUE,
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
    base_exp_yield: 58,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 6,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 168,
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
    height: 1,
    weight: 21,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.YELLOW,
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
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.8,
    weight: 26,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.BROWN,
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
        name: 'STRONG_JAW',
      },
      {
        hidden: true,
        name: 'ROCK_HEAD',
      },
    ],
    base_exp_yield: 182,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2.5,
    weight: 270,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.RED,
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
        name: 'REFRIGERATE',
      },
      {
        hidden: true,
        name: 'SNOW_WARNING',
      },
    ],
    base_exp_yield: 72,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 1.3,
    weight: 25.2,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster'],
    color: COLORS.BLUE,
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
        name: 'REFRIGERATE',
      },
      {
        hidden: true,
        name: 'SNOW_WARNING',
      },
    ],
    base_exp_yield: 104,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 2.7,
    weight: 225,
    happiness: 70,
    base_egg_steps: 7680,
    egg_groups: ['monster'],
    color: COLORS.BLUE,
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
        name: 'CUTE_CHARM',
      },
      {
        hidden: true,
        name: 'PIXILATE',
      },
    ],
    base_exp_yield: 184,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 23.5,
    happiness: 70,
    base_egg_steps: 8960,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
      {
        hidden: false,
        name: 'UNBURDEN',
      },
      {
        hidden: true,
        name: 'MOLD_BREAKER',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 21.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['human_like'],
    color: COLORS.GREEN,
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
    base_exp_yield: 151,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.2,
    weight: 2.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field', 'fairy'],
    color: COLORS.YELLOW,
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
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 100,
    growth: GROWTH.SLOW,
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
    height: 0.3,
    weight: 5.7,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['fairy', 'mineral'],
    color: COLORS.GRAY,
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
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 2.8,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 158,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 17.5,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 2,
    weight: 150.5,
    happiness: 35,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.PURPLE,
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
        name: 'PRANKSTER',
      },
      {
        hidden: true,
        name: 'MAGICIAN',
      },
    ],
    base_exp_yield: 165,
    growth: GROWTH.FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['mineral'],
    color: COLORS.GRAY,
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
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    base_exp_yield: 62,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'amorphous'],
    color: COLORS.BROWN,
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
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'HARVEST',
      },
    ],
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 71,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass', 'amorphous'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'INSOMNIA',
      },
    ],
    base_exp_yield: 67,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BROWN,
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
      {
        hidden: false,
        name: 'FRISK',
      },
      {
        hidden: true,
        name: 'INSOMNIA',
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
    height: 0.9,
    weight: 12.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.BROWN,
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
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 1,
    weight: 99.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.BLUE,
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
        name: 'ICE_BODY',
      },
      {
        hidden: true,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 180,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 55,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2,
    weight: 505,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster'],
    color: COLORS.BLUE,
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
    base_exp_yield: 49,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 187,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 85,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FAIRY_AURA',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 3,
    weight: 215,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'DARK_AURA',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 5.8,
    weight: 203,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'AURA_BREAK',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 5,
    weight: 305,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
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
    base_exp_yield: 270,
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
    height: 0.7,
    weight: 8.8,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: [],
    color: COLORS.PINK,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'MAGICIAN',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 0.5,
    weight: 9,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.7,
    weight: 195,
    happiness: 100,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'LONG_REACH',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'LONG_REACH',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 16,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'LONG_REACH',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 36.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BROWN,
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
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 4.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 25,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'INTIMIDATE',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 83,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.RED,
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
      {
        hidden: true,
        name: 'LIQUID_VOICE',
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
    height: 0.4,
    weight: 7.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIQUID_VOICE',
      },
    ],
    base_exp_yield: 147,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 17.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
      {
        hidden: true,
        name: 'LIQUID_VOICE',
      },
    ],
    base_exp_yield: 239,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 44,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'field'],
    color: COLORS.BLUE,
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
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 53,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'PICKUP',
      },
    ],
    base_exp_yield: 124,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.6,
    weight: 14.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
        name: 'SKILL_LINK',
      },
      {
        hidden: true,
        name: 'SHEER_FORCE',
      },
    ],
    base_exp_yield: 218,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.1,
    weight: 26,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['flying'],
    color: COLORS.BLACK,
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
    base_exp_yield: 51,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 146,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 127,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 14.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
    base_exp_yield: 60,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 255,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 4.4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GRAY,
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
        name: 'BATTERY',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.5,
    weight: 10.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.GREEN,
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
    base_exp_yield: 225,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 45,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['bug'],
    color: COLORS.BLUE,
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
        name: 'IRON_FIST',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 225,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.PURPLE,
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
        name: 'IRON_FIST',
      },
      {
        hidden: true,
        name: 'ANGER_POINT',
      },
    ],
    base_exp_yield: 167,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 1.7,
    weight: 180,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_3'],
    color: COLORS.WHITE,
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
        name: 'DANCER',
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
    height: 0.6,
    weight: 3.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['flying'],
    color: COLORS.RED,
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
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.1,
    weight: 0.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'fairy'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 162,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.2,
    weight: 0.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'fairy'],
    color: COLORS.YELLOW,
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
        name: 'VITAL_SPIRIT',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
    base_exp_yield: 56,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 9.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'SAND_RUSH',
      },
      {
        hidden: true,
        name: 'STEADFAST',
      },
    ],
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.8,
    weight: 25,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'SCHOOLING',
      },
    ],
    base_exp_yield: 61,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 0.3,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_2'],
    color: COLORS.BLUE,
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
    base_exp_yield: 61,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.4,
    weight: 8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
    base_exp_yield: 173,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 14.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['water_1'],
    color: COLORS.BLUE,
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
        name: 'STAMINA',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 77,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 1,
    weight: 110,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'STAMINA',
      },
      {
        hidden: true,
        name: 'INNER_FOCUS',
      },
    ],
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2.5,
    weight: 920,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BROWN,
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
        name: 'WATER_BUBBLE',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 54,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 200,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 4,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'bug'],
    color: COLORS.GREEN,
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
        name: 'WATER_BUBBLE',
      },
      {
        hidden: true,
        name: 'WATER_ABSORB',
      },
    ],
    base_exp_yield: 159,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 100,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.8,
    weight: 82,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1', 'bug'],
    color: COLORS.GREEN,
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
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 50,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 1.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PINK,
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
        name: 'LEAF_GUARD',
      },
      {
        hidden: true,
        name: 'CONTRARY',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 18.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PINK,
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
    base_exp_yield: 57,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 190,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 1.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 142,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 75,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1,
    weight: 11.5,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PURPLE,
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
        name: 'CORROSION',
      },
      {
        hidden: true,
        name: 'OBLIVIOUS',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 4.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 22.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.BLACK,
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
    base_exp_yield: 68,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 140,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 6.8,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
    base_exp_yield: 175,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 70,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2.1,
    weight: 135,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['field'],
    color: COLORS.PINK,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 42,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 235,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.3,
    weight: 3.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 102,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 120,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 2,
      },
    ],
    height: 0.7,
    weight: 8.2,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.FEMALE,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 230,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 21.4,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.PURPLE,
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
    base_exp_yield: 170,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.1,
    weight: 0.3,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['grass'],
    color: COLORS.GREEN,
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
        name: 'TELEPATHY',
      },
      {
        hidden: true,
        name: 'SYMBIOSIS',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 1.5,
    weight: 76,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
        name: 'RECEIVER',
      },
      {
        hidden: true,
        name: 'DEFIANT',
      },
    ],
    base_exp_yield: 172,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 2,
    weight: 82.8,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.WHITE,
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
        name: 'WIMP_OUT',
      },
    ],
    base_exp_yield: 46,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 90,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 12,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'water_3'],
    color: COLORS.GRAY,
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
        name: 'EMERGENCY_EXIT',
      },
    ],
    base_exp_yield: 186,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2,
    weight: 108,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['bug', 'water_3'],
    color: COLORS.GRAY,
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
        name: 'WATER_COMPACTION',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 64,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 140,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.5,
    weight: 70,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['amorphous'],
    color: COLORS.BROWN,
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
        name: 'WATER_COMPACTION',
      },
      {
        hidden: true,
        name: 'SAND_VEIL',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.3,
    weight: 250,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['amorphous'],
    color: COLORS.BROWN,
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
        name: 'INNARDS_OUT',
      },
      {
        hidden: true,
        name: 'UNAWARE',
      },
    ],
    base_exp_yield: 144,
    growth: GROWTH.FAST,
    capture_rate: 60,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.3,
    weight: 1.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_1'],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BATTLE_ARMOR',
      },
    ],
    base_exp_yield: 107,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 2,
      },
    ],
    height: 1.9,
    weight: 120.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'RKS_SYSTEM',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 2.3,
    weight: 100.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHIELDS_DOWN',
      },
    ],
    base_exp_yield: 154,
    growth: GROWTH.MEDIUM_SLOW,
    capture_rate: 30,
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
    height: 0.3,
    weight: 40,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.BROWN,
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
        name: 'COMATOSE',
      },
    ],
    base_exp_yield: 168,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.4,
    weight: 19.9,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['field'],
    color: COLORS.BLUE,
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
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 70,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2,
    weight: 212,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.RED,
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
    base_exp_yield: 152,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 180,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.3,
    weight: 3.3,
    happiness: 70,
    base_egg_steps: 2560,
    egg_groups: ['field', 'fairy'],
    color: COLORS.GRAY,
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
        name: 'DISGUISE',
      },
    ],
    base_exp_yield: 167,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 2,
      },
    ],
    height: 0.2,
    weight: 0.7,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['amorphous'],
    color: COLORS.YELLOW,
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
    base_exp_yield: 166,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 80,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 0.9,
    weight: 19,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: ['water_2'],
    color: COLORS.PINK,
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
    base_exp_yield: 170,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 70,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 3,
    weight: 185,
    happiness: 70,
    base_egg_steps: 5120,
    egg_groups: ['monster', 'dragon'],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STEELWORKER',
      },
    ],
    base_exp_yield: 181,
    growth: GROWTH.MEDIUM_FAST,
    capture_rate: 25,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
    ],
    height: 3.9,
    weight: 210,
    happiness: 70,
    base_egg_steps: 6400,
    egg_groups: ['mineral'],
    color: COLORS.GREEN,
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
    base_exp_yield: 60,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 29.7,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.GRAY,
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
    base_exp_yield: 147,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 1.2,
    weight: 47,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.GRAY,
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
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 1.6,
    weight: 78.2,
    happiness: 70,
    base_egg_steps: 10240,
    egg_groups: ['dragon'],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 20.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: [],
    color: COLORS.YELLOW,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 18.6,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: [],
    color: COLORS.PINK,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 1.9,
    weight: 45.5,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: [],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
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
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.3,
    weight: 21.2,
    happiness: 70,
    base_egg_steps: 3840,
    egg_groups: [],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'UNAWARE',
      },
    ],
    base_exp_yield: 40,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 0.1,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'STURDY',
      },
    ],
    base_exp_yield: 140,
    growth: GROWTH.SLOW,
    capture_rate: 3,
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
    height: 0.1,
    weight: 999.9,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLUE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'FULL_METAL_BODY',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 3.4,
    weight: 230,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SHADOW_SHIELD',
      },
    ],
    base_exp_yield: 306,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 4,
    weight: 120,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_DEFENSE],
        value: 3,
      },
    ],
    height: 1.2,
    weight: 55.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.DEFENSE],
        value: 2,
      },
    ],
    height: 2.4,
    weight: 333.6,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.RED,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 25,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 3.8,
    weight: 100,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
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
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 1,
      },
    ],
    height: 9.2,
    weight: 999.9,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GREEN,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 0.3,
    weight: 0.1,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.HP],
        value: 3,
      },
    ],
    height: 5.5,
    weight: 888,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'PRISM_ARMOR',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 2,
      },
    ],
    height: 2.4,
    weight: 230,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.BLACK,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'SOUL_HEART',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1,
    weight: 80.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'TECHNICIAN',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 2,
      },
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.7,
    weight: 22.2,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 189,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 1,
      },
    ],
    height: 0.6,
    weight: 1.8,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 243,
    growth: GROWTH.SLOW,
    capture_rate: 45,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 3.6,
    weight: 150,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.PURPLE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.DEFENSE],
        value: 3,
      },
    ],
    height: 5.5,
    weight: 820,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'BEAST_BOOST',
      },
    ],
    base_exp_yield: 257,
    growth: GROWTH.SLOW,
    capture_rate: 30,
    effort_yield: [
      {
        type: [STATS.SPECIAL_ATTACK],
        value: 3,
      },
    ],
    height: 1.8,
    weight: 13,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.WHITE,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'VOLT_ABSORB',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.SPEED],
        value: 3,
      },
    ],
    height: 1.5,
    weight: 44.5,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.YELLOW,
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
    ],
    base_exp_yield: 135,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 1,
      },
    ],
    height: 0.2,
    weight: 8,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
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
    gender: [
      {
        name: GENDERS.GENDERLESS,
        ratio: 100,
      },
    ],
    abilities: [
      {
        hidden: false,
        name: 'IRON_FIST',
      },
    ],
    base_exp_yield: 270,
    growth: GROWTH.SLOW,
    capture_rate: 3,
    effort_yield: [
      {
        type: [STATS.ATTACK],
        value: 3,
      },
    ],
    height: 2.5,
    weight: 800,
    happiness: 0,
    base_egg_steps: 30720,
    egg_groups: [],
    color: COLORS.GRAY,
  },
};
