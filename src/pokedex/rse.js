import { GENDERS, STATS, COLORS } from '../index';
import { GROWTH } from '../pokemon/index';
import * as TYPES from '../types/definitions';

export const POKEDEX = {
    PIKACHU: {
        "id": 0,
        "nat_dex_id": 25,
        "species": "pikachu",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "STATIC"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 90
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 0.4,
        "weight": 6,
        "base_exp_yield": 82,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 2560,
        "egg_groups": [
            "field",
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "THUNDER_STONE",
                "species": "RAICHU"
            }
        ]
    },
    RAICHU: {
        "id": 1,
        "nat_dex_id": 26,
        "species": "raichu",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "STATIC"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 100
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 0.8,
        "weight": 30,
        "base_exp_yield": 122,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 2560,
        "egg_groups": [
            "field",
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SANDSHREW: {
        "id": 2,
        "nat_dex_id": 27,
        "species": "sandshrew",
        "types": [
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SAND_VEIL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 40
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 0.6,
        "weight": 12,
        "base_exp_yield": 93,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "22",
                "species": "SANDSLASH"
            }
        ]
    },
    SANDSLASH: {
        "id": 3,
        "nat_dex_id": 28,
        "species": "sandslash",
        "types": [
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SAND_VEIL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 110,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 65
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 1,
        "weight": 29.5,
        "base_exp_yield": 163,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    VULPIX: {
        "id": 4,
        "nat_dex_id": 37,
        "species": "vulpix",
        "types": [
            TYPES.FIRE
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "FLASH_FIRE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 38,
            [STATS.ATTACK]: 41,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 65
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 0.6,
        "weight": 9.9,
        "base_exp_yield": 63,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "FIRE_STONE",
                "species": "NINETALES"
            }
        ]
    },
    NINETALES: {
        "id": 5,
        "nat_dex_id": 38,
        "species": "ninetales",
        "types": [
            TYPES.FIRE
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "FLASH_FIRE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 73,
            [STATS.ATTACK]: 76,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 81,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 100
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 1.1,
        "weight": 19.9,
        "base_exp_yield": 178,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    JIGGLYPUFF: {
        "id": 6,
        "nat_dex_id": 39,
        "species": "jigglypuff",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CUTE_CHARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 115,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 20,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 20
        },
        "color": COLORS.PINK,
        "happiness": 70,
        "height": 0.5,
        "weight": 5.5,
        "base_exp_yield": 76,
        "growth": GROWTH.FAST,
        "capture_rate": 170,
        "base_egg_steps": 2560,
        "egg_groups": [
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "MOON_STONE",
                "species": "WIGGLYTUFF"
            }
        ]
    },
    WIGGLYTUFF: {
        "id": 7,
        "nat_dex_id": 40,
        "species": "wigglytuff",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CUTE_CHARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 140,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 45
        },
        "color": COLORS.PINK,
        "happiness": 70,
        "height": 1,
        "weight": 12,
        "base_exp_yield": 109,
        "growth": GROWTH.FAST,
        "capture_rate": 50,
        "base_egg_steps": 2560,
        "egg_groups": [
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ZUBAT: {
        "id": 8,
        "nat_dex_id": 41,
        "species": "zubat",
        "types": [
            TYPES.POISON,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 55
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 0.8,
        "weight": 7.5,
        "base_exp_yield": 54,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "22",
                "species": "GOLBAT"
            }
        ]
    },
    GOLBAT: {
        "id": 9,
        "nat_dex_id": 42,
        "species": "golbat",
        "types": [
            TYPES.POISON,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 90
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 1.6,
        "weight": 55,
        "base_exp_yield": 171,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "CROBAT"
            }
        ]
    },
    ODDISH: {
        "id": 10,
        "nat_dex_id": 43,
        "species": "oddish",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 30
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.5,
        "weight": 5.4,
        "base_exp_yield": 78,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "21",
                "species": "GLOOM"
            }
        ]
    },
    GLOOM: {
        "id": 11,
        "nat_dex_id": 44,
        "species": "gloom",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 40
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.8,
        "weight": 8.6,
        "base_exp_yield": 132,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "LEAF_STONE",
                "species": "VILEPLUME"
            },
            {
                "type": "ITEM",
                "value": "SUN_STONE",
                "species": "PSYDUCK"
            }
        ]
    },
    VILEPLUME: {
        "id": 12,
        "nat_dex_id": 45,
        "species": "vileplume",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 50
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 1.2,
        "weight": 18.6,
        "base_exp_yield": 184,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PSYDUCK: {
        "id": 13,
        "nat_dex_id": 54,
        "species": "psyduck",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "DAMP"
            },
            {
                "hidden": false,
                "name": "CLOUD_NINE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 52,
            [STATS.DEFENSE]: 48,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 55
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 0.8,
        "weight": 19.6,
        "base_exp_yield": 80,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "33",
                "species": "GOLDUCK"
            }
        ]
    },
    GOLDUCK: {
        "id": 14,
        "nat_dex_id": 55,
        "species": "golduck",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "DAMP"
            },
            {
                "hidden": false,
                "name": "CLOUD_NINE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 82,
            [STATS.DEFENSE]: 78,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.7,
        "weight": 76.6,
        "base_exp_yield": 174,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ABRA: {
        "id": 15,
        "nat_dex_id": 63,
        "species": "abra",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 25,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 90
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 0.9,
        "weight": 19.5,
        "base_exp_yield": 73,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 200,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "KADABRA"
            }
        ]
    },
    KADABRA: {
        "id": 16,
        "nat_dex_id": 64,
        "species": "kadabra",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 120,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 105
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1.3,
        "weight": 56.5,
        "base_exp_yield": 145,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 100,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "TRADE",
                "value": null,
                "species": "ALAKAZAM"
            }
        ]
    },
    ALAKAZAM: {
        "id": 17,
        "nat_dex_id": 65,
        "species": "alakazam",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 135,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 120
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1.5,
        "weight": 48,
        "base_exp_yield": 186,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 50,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 3
            }
        ],
        "evolutions": []
    },
    MACHOP: {
        "id": 18,
        "nat_dex_id": 66,
        "species": "machop",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 35
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 0.8,
        "weight": 19.5,
        "base_exp_yield": 88,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 180,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "28",
                "species": "MACHOKE"
            }
        ]
    },
    MACHOKE: {
        "id": 19,
        "nat_dex_id": 67,
        "species": "machoke",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 45
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1.5,
        "weight": 70.5,
        "base_exp_yield": 146,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE",
                "value": null,
                "species": "MACHAMP"
            }
        ]
    },
    MACHAMP: {
        "id": 20,
        "nat_dex_id": 68,
        "species": "machamp",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 55
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1.6,
        "weight": 130,
        "base_exp_yield": 193,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    TENTACOOL: {
        "id": 21,
        "nat_dex_id": 72,
        "species": "tentacool",
        "types": [
            TYPES.WATER,
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            },
            {
                "hidden": false,
                "name": "LIQUID_OOZE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 70
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.9,
        "weight": 45.5,
        "base_exp_yield": 105,
        "growth": GROWTH.SLOW,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "TENTACRUEL"
            }
        ]
    },
    TENTACRUEL: {
        "id": 22,
        "nat_dex_id": 73,
        "species": "tentacruel",
        "types": [
            TYPES.WATER,
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            },
            {
                "hidden": false,
                "name": "LIQUID_OOZE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 120,
            [STATS.SPEED]: 100
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.6,
        "weight": 55,
        "base_exp_yield": 205,
        "growth": GROWTH.SLOW,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    GEODUDE: {
        "id": 23,
        "nat_dex_id": 74,
        "species": "geodude",
        "types": [
            TYPES.ROCK,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 20
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 0.4,
        "weight": 20,
        "base_exp_yield": 86,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "GRAVELER"
            }
        ]
    },
    GRAVELER: {
        "id": 24,
        "nat_dex_id": 75,
        "species": "graveler",
        "types": [
            TYPES.ROCK,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 115,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 35
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1,
        "weight": 105,
        "base_exp_yield": 134,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "TRADE",
                "value": null,
                "species": "GOLEM"
            }
        ]
    },
    GOLEM: {
        "id": 25,
        "nat_dex_id": 76,
        "species": "golem",
        "types": [
            TYPES.ROCK,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 130,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 45
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1.4,
        "weight": 300,
        "base_exp_yield": 117,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 3
            }
        ],
        "evolutions": []
    },
    MAGNEMITE: {
        "id": 26,
        "nat_dex_id": 81,
        "species": "magnemite",
        "types": [
            TYPES.ELECTRIC,
            TYPES.STEEL
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "MAGNET_PULL"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 25,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 45
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 0.3,
        "weight": 6,
        "base_exp_yield": 89,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "MAGNETON"
            }
        ]
    },
    MAGNETON: {
        "id": 27,
        "nat_dex_id": 82,
        "species": "magneton",
        "types": [
            TYPES.ELECTRIC,
            TYPES.STEEL
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "MAGNET_PULL"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 120,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1,
        "weight": 60,
        "base_exp_yield": 161,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    DODUO: {
        "id": 28,
        "nat_dex_id": 84,
        "species": "doduo",
        "types": [
            TYPES.NORMAL,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "RUN_AWAY"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 75
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1.4,
        "weight": 39.2,
        "base_exp_yield": 96,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "31",
                "species": "DODRIO"
            }
        ]
    },
    DODRIO: {
        "id": 29,
        "nat_dex_id": 85,
        "species": "dodrio",
        "types": [
            TYPES.NORMAL,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "RUN_AWAY"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 100
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1.8,
        "weight": 85.2,
        "base_exp_yield": 158,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    GRIMER: {
        "id": 30,
        "nat_dex_id": 88,
        "species": "grimer",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "STENCH"
            },
            {
                "hidden": false,
                "name": "STICKY_HOLD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 25
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 0.9,
        "weight": 30,
        "base_exp_yield": 90,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "38",
                "species": "MUK"
            }
        ]
    },
    MUK: {
        "id": 31,
        "nat_dex_id": 89,
        "species": "muk",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "STENCH"
            },
            {
                "hidden": false,
                "name": "STICKY_HOLD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 105,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 50
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 1.2,
        "weight": 30,
        "base_exp_yield": 157,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    VOLTORB: {
        "id": 32,
        "nat_dex_id": 100,
        "species": "voltorb",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SOUNDPROOF"
            },
            {
                "hidden": false,
                "name": "STATIC"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 100
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 0.5,
        "weight": 10.4,
        "base_exp_yield": 103,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "ELECTRODE"
            }
        ]
    },
    ELECTRODE: {
        "id": 33,
        "nat_dex_id": 101,
        "species": "electrode",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SOUNDPROOF"
            },
            {
                "hidden": false,
                "name": "STATIC"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 140
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 1.2,
        "weight": 66.6,
        "base_exp_yield": 150,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    KOFFING: {
        "id": 34,
        "nat_dex_id": 109,
        "species": "koffing",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 35
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 0.6,
        "weight": 1,
        "base_exp_yield": 114,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "35",
                "species": "WEEZING"
            }
        ]
    },
    WEEZING: {
        "id": 35,
        "nat_dex_id": 110,
        "species": "weezing",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 60
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 1.2,
        "weight": 9.5,
        "base_exp_yield": 173,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    RHYHORN: {
        "id": 36,
        "nat_dex_id": 111,
        "species": "rhyhorn",
        "types": [
            TYPES.GROUND,
            TYPES.ROCK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "LIGHTNING_ROD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 25
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1,
        "weight": 115,
        "base_exp_yield": 135,
        "growth": GROWTH.SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "42",
                "species": "RHYDON"
            }
        ]
    },
    RHYDON: {
        "id": 37,
        "nat_dex_id": 112,
        "species": "rhydon",
        "types": [
            TYPES.GROUND,
            TYPES.ROCK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "LIGHTNING_ROD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 105,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 40
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1.9,
        "weight": 120,
        "base_exp_yield": 204,
        "growth": GROWTH.SLOW,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HORSEA: {
        "id": 38,
        "nat_dex_id": 116,
        "species": "horsea",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.4,
        "weight": 8,
        "base_exp_yield": 83,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 225,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "SEADRA"
            }
        ]
    },
    SEADRA: {
        "id": 39,
        "nat_dex_id": 117,
        "species": "seadra",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "POISON_POINT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.2,
        "weight": 25,
        "base_exp_yield": 155,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE_ITEM",
                "value": "DRAGON_SCALE",
                "species": "GOLDEEN"
            }
        ]
    },
    GOLDEEN: {
        "id": 40,
        "nat_dex_id": 118,
        "species": "goldeen",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            },
            {
                "hidden": false,
                "name": "WATER_VEIL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 67,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 63
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 0.6,
        "weight": 15,
        "base_exp_yield": 111,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 225,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_2"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "33",
                "species": "SEAKING"
            }
        ]
    },
    SEAKING: {
        "id": 41,
        "nat_dex_id": 119,
        "species": "seaking",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            },
            {
                "hidden": false,
                "name": "WATER_VEIL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 92,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 68
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 1.3,
        "weight": 39,
        "base_exp_yield": 170,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_2"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 2
            }
        ],
        "evolutions": []
    },
    STARYU: {
        "id": 42,
        "nat_dex_id": 120,
        "species": "staryu",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ILLUMINATE"
            },
            {
                "hidden": false,
                "name": "NATURAL_CURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 0.8,
        "weight": 34.5,
        "base_exp_yield": 106,
        "growth": GROWTH.SLOW,
        "capture_rate": 225,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "WATER_STONE",
                "species": "STARMIE"
            }
        ]
    },
    STARMIE: {
        "id": 43,
        "nat_dex_id": 121,
        "species": "starmie",
        "types": [
            TYPES.WATER,
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "ILLUMINATE"
            },
            {
                "hidden": false,
                "name": "NATURAL_CURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 115
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 1.1,
        "weight": 80,
        "base_exp_yield": 207,
        "growth": GROWTH.SLOW,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PINSIR: {
        "id": 44,
        "nat_dex_id": 127,
        "species": "pinsir",
        "types": [
            TYPES.BUG
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "HYPER_CUTTER"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 1.5,
        "weight": 55,
        "base_exp_yield": 200,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MAGIKARP: {
        "id": 45,
        "nat_dex_id": 129,
        "species": "magikarp",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 10,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 15,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 80
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 0.9,
        "weight": 10,
        "base_exp_yield": 20,
        "growth": GROWTH.SLOW,
        "capture_rate": 225,
        "base_egg_steps": 1280,
        "egg_groups": [
            "water_2",
            "dragon"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "GYARADOS"
            }
        ]
    },
    GYARADOS: {
        "id": 46,
        "nat_dex_id": 130,
        "species": "gyarados",
        "types": [
            TYPES.WATER,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INTIMIDATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 79,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 81
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 6.5,
        "weight": 235,
        "base_exp_yield": 214,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 1280,
        "egg_groups": [
            "water_3",
            "dragon"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 2
            }
        ],
        "evolutions": []
    },
    CROBAT: {
        "id": 47,
        "nat_dex_id": 169,
        "species": "crobat",
        "types": [
            TYPES.POISON,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 85,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 130
        },
        "color": COLORS.PURPLE,
        "happiness": 70,
        "height": 1.8,
        "weight": 75,
        "base_exp_yield": 204,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CHINCHOU: {
        "id": 48,
        "nat_dex_id": 170,
        "species": "chinchou",
        "types": [
            TYPES.WATER,
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "VOLT_ABSORB"
            },
            {
                "hidden": false,
                "name": "ILLUMINATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 38,
            [STATS.DEFENSE]: 38,
            [STATS.SPECIAL_ATTACK]: 56,
            [STATS.SPECIAL_DEFENSE]: 56,
            [STATS.SPEED]: 67
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.5,
        "weight": 12,
        "base_exp_yield": 90,
        "growth": GROWTH.SLOW,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_2"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "27",
                "species": "LANTURN"
            }
        ]
    },
    LANTURN: {
        "id": 49,
        "nat_dex_id": 171,
        "species": "lanturn",
        "types": [
            TYPES.WATER,
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "VOLT_ABSORB"
            },
            {
                "hidden": false,
                "name": "ILLUMINATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 125,
            [STATS.ATTACK]: 58,
            [STATS.DEFENSE]: 58,
            [STATS.SPECIAL_ATTACK]: 76,
            [STATS.SPECIAL_DEFENSE]: 76,
            [STATS.SPEED]: 67
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.2,
        "weight": 22.5,
        "base_exp_yield": 156,
        "growth": GROWTH.SLOW,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_2"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PICHU: {
        "id": 50,
        "nat_dex_id": 172,
        "species": "pichu",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "STATIC"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 60
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 0.3,
        "weight": 2,
        "base_exp_yield": 42,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 2560,
        "egg_groups": [],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "PIKACHU"
            }
        ]
    },
    IGGLYBUFF: {
        "id": 51,
        "nat_dex_id": 174,
        "species": "igglybuff",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CUTE_CHARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 15
        },
        "color": COLORS.PINK,
        "happiness": 70,
        "height": 0.3,
        "weight": 1,
        "base_exp_yield": 39,
        "growth": GROWTH.FAST,
        "capture_rate": 170,
        "base_egg_steps": 2560,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "JIGGLYPUFF"
            }
        ]
    },
    NATU: {
        "id": 52,
        "nat_dex_id": 177,
        "species": "natu",
        "types": [
            TYPES.PSYCHIC,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GREEN,
        "happiness": 70,
        "height": 0.2,
        "weight": 2,
        "base_exp_yield": 73,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "XATU"
            }
        ]
    },
    XATU: {
        "id": 53,
        "nat_dex_id": 178,
        "species": "xatu",
        "types": [
            TYPES.PSYCHIC,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 95
        },
        "color": COLORS.GREEN,
        "happiness": 70,
        "height": 1.5,
        "weight": 15,
        "base_exp_yield": 171,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    BELLOSSOM: {
        "id": 54,
        "nat_dex_id": 182,
        "species": "bellossom",
        "types": [
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 50
        },
        "color": COLORS.GREEN,
        "happiness": 70,
        "height": 0.4,
        "weight": 5.8,
        "base_exp_yield": 184,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MARILL: {
        "id": 55,
        "nat_dex_id": 183,
        "species": "marill",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "HUGE_POWER"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 40
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.4,
        "weight": 8.5,
        "base_exp_yield": 58,
        "growth": GROWTH.FAST,
        "capture_rate": 190,
        "base_egg_steps": 2560,
        "egg_groups": [
            "water_1",
            "fairy"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "AZUMARILL"
            }
        ]
    },
    AZUMARILL: {
        "id": 56,
        "nat_dex_id": 184,
        "species": "azumarill",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "HUGE_POWER"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.8,
        "weight": 28.5,
        "base_exp_yield": 153,
        "growth": GROWTH.FAST,
        "capture_rate": 75,
        "base_egg_steps": 2560,
        "egg_groups": [
            "water_1",
            "fairy"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 3
            }
        ],
        "evolutions": []
    },
    WOBBUFFET: {
        "id": 57,
        "nat_dex_id": 202,
        "species": "wobbuffet",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SHADOW_TAG"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 190,
            [STATS.ATTACK]: 33,
            [STATS.DEFENSE]: 58,
            [STATS.SPECIAL_ATTACK]: 33,
            [STATS.SPECIAL_DEFENSE]: 58,
            [STATS.SPEED]: 33
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.3,
        "weight": 28.5,
        "base_exp_yield": 177,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    GIRAFARIG: {
        "id": 58,
        "nat_dex_id": 203,
        "species": "girafarig",
        "types": [
            TYPES.NORMAL,
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 85
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 1.5,
        "weight": 41.5,
        "base_exp_yield": 149,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HERACROSS: {
        "id": 59,
        "nat_dex_id": 214,
        "species": "heracross",
        "types": [
            TYPES.BUG,
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWARM"
            },
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.5,
        "weight": 54,
        "base_exp_yield": 200,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SLUGMA: {
        "id": 60,
        "nat_dex_id": 218,
        "species": "slugma",
        "types": [
            TYPES.FIRE
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "MAGMA_ARMOR"
            },
            {
                "hidden": false,
                "name": "FLAME_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 20
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 0.7,
        "weight": 35,
        "base_exp_yield": 78,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "38",
                "species": "MAGCARGO"
            }
        ]
    },
    MAGCARGO: {
        "id": 61,
        "nat_dex_id": 219,
        "species": "magcargo",
        "types": [
            TYPES.FIRE,
            TYPES.ROCK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "MAGMA_ARMOR"
            },
            {
                "hidden": false,
                "name": "FLAME_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 30
        },
        "color": COLORS.RED,
        "happiness": 70,
        "height": 0.8,
        "weight": 55,
        "base_exp_yield": 154,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CORSOLA: {
        "id": 62,
        "nat_dex_id": 222,
        "species": "corsola",
        "types": [
            TYPES.WATER,
            TYPES.ROCK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "HUSTLE"
            },
            {
                "hidden": false,
                "name": "NATURAL_CURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 35
        },
        "color": COLORS.PINK,
        "happiness": 70,
        "height": 0.6,
        "weight": 5,
        "base_exp_yield": 113,
        "growth": GROWTH.FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SKARMORY: {
        "id": 63,
        "nat_dex_id": 227,
        "species": "skarmory",
        "types": [
            TYPES.STEEL,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "KEEN_EYE"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 140,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1.7,
        "weight": 50.5,
        "base_exp_yield": 168,
        "growth": GROWTH.SLOW,
        "capture_rate": 25,
        "base_egg_steps": 6400,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    KINGDRA: {
        "id": 64,
        "nat_dex_id": 230,
        "species": "kingdra",
        "types": [
            TYPES.WATER,
            TYPES.DRAGON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.8,
        "weight": 152,
        "base_exp_yield": 207,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PHANPY: {
        "id": 65,
        "nat_dex_id": 231,
        "species": "phanpy",
        "types": [
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "PICKUP"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 40
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.5,
        "weight": 33.5,
        "base_exp_yield": 124,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "DONPHAN"
            }
        ]
    },
    DONPHAN: {
        "id": 66,
        "nat_dex_id": 232,
        "species": "donphan",
        "types": [
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 50
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 1.1,
        "weight": 120,
        "base_exp_yield": 189,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    TREECKO: {
        "id": 67,
        "nat_dex_id": 252,
        "species": "treecko",
        "types": [
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "OVERGROW"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 0.5,
        "weight": 5,
        "base_exp_yield": 62,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "dragon"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "GROVYLE"
            }
        ]
    },
    GROVYLE: {
        "id": 68,
        "nat_dex_id": 253,
        "species": "grovyle",
        "types": [
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "OVERGROW"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 95
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 0.9,
        "weight": 21.6,
        "base_exp_yield": 142,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "dragon"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "SCEPTILE"
            }
        ]
    },
    SCEPTILE: {
        "id": 69,
        "nat_dex_id": 254,
        "species": "sceptile",
        "types": [
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "OVERGROW"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 120
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 1.7,
        "weight": 52.2,
        "base_exp_yield": 239,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "dragon"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 3
            }
        ],
        "evolutions": []
    },
    TORCHIC: {
        "id": 70,
        "nat_dex_id": 255,
        "species": "torchic",
        "types": [
            TYPES.FIRE
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "BLAZE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 45
        },
        "color": COLORS.RED,
        "happiness": 50,
        "height": 0.4,
        "weight": 2.5,
        "base_exp_yield": 62,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "COMBUSKEN"
            }
        ]
    },
    COMBUSKEN: {
        "id": 71,
        "nat_dex_id": 256,
        "species": "combusken",
        "types": [
            TYPES.FIRE,
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "BLAZE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 55
        },
        "color": COLORS.RED,
        "happiness": 50,
        "height": 0.9,
        "weight": 19.5,
        "base_exp_yield": 142,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 1
            },
            {
                "type": [STATS.ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "BLAZIKEN"
            }
        ]
    },
    BLAZIKEN: {
        "id": 72,
        "nat_dex_id": 257,
        "species": "blaziken",
        "types": [
            TYPES.FIRE,
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "BLAZE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 80
        },
        "color": COLORS.RED,
        "happiness": 50,
        "height": 1.9,
        "weight": 52,
        "base_exp_yield": 239,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 3
            }
        ],
        "evolutions": []
    },
    MUDKIP: {
        "id": 73,
        "nat_dex_id": 258,
        "species": "mudkip",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "TORRENT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 40
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 0.4,
        "weight": 7.6,
        "base_exp_yield": 62,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "MARSHTOMP"
            }
        ]
    },
    MARSHTOMP: {
        "id": 74,
        "nat_dex_id": 259,
        "species": "marshtomp",
        "types": [
            TYPES.WATER,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "TORRENT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 0.7,
        "weight": 28,
        "base_exp_yield": 42,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "SWAMPERT"
            }
        ]
    },
    SWAMPERT: {
        "id": 75,
        "nat_dex_id": 260,
        "species": "swampert",
        "types": [
            TYPES.WATER,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 87
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 12
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "TORRENT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 1.5,
        "weight": 81.9,
        "base_exp_yield": 241,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 3
            }
        ],
        "evolutions": []
    },
    POOCHYENA: {
        "id": 76,
        "nat_dex_id": 261,
        "species": "poochyena",
        "types": [
            TYPES.DARK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "RUN_AWAY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 35
        },
        "color": COLORS.GRAY,
        "happiness": 50,
        "height": 0.5,
        "weight": 13.6,
        "base_exp_yield": 56,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "ground"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "MIGHTYENA"
            }
        ]
    },
    MIGHTYENA: {
        "id": 77,
        "nat_dex_id": 262,
        "species": "mightyena",
        "types": [
            TYPES.DARK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INTIMIDATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GRAY,
        "happiness": 50,
        "height": 1,
        "weight": 37,
        "base_exp_yield": 147,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 127,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 2
            }
        ],
        "evolutions": []
    },
    ZIGZAGOON: {
        "id": 78,
        "nat_dex_id": 263,
        "species": "zigzagoon",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "PICKUP"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 38,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 41,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 41,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 0.4,
        "weight": 17.5,
        "base_exp_yield": 56,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "LINOONE"
            }
        ]
    },
    LINOONE: {
        "id": 79,
        "nat_dex_id": 264,
        "species": "linoone",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "PICKUP"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 78,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 61,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 61,
            [STATS.SPEED]: 100
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 0.5,
        "weight": 32.5,
        "base_exp_yield": 147,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 2
            }
        ],
        "evolutions": []
    },
    WURMPLE: {
        "id": 80,
        "nat_dex_id": 265,
        "species": "wurmple",
        "types": [
            TYPES.BUG
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SHIELD_DUST"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 20
        },
        "color": COLORS.RED,
        "happiness": 50,
        "height": 0.3,
        "weight": 3.6,
        "base_exp_yield": 56,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL_SILCOON",
                "value": "7",
                "species": "SILCOON"
            },
            {
                "type": "LEVEL_CASCOON",
                "value": "7",
                "species": "CASCOON"
            }
        ]
    },
    SILCOON: {
        "id": 81,
        "nat_dex_id": 266,
        "species": "silcoon",
        "types": [
            TYPES.BUG
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SHED_SKIN"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 15
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 0.6,
        "weight": 10,
        "base_exp_yield": 72,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "10",
                "species": "BEAUTIFLY"
            }
        ]
    },
    BEAUTIFLY: {
        "id": 82,
        "nat_dex_id": 267,
        "species": "beautifly",
        "types": [
            TYPES.BUG,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 65
        },
        "color": COLORS.YELLOW,
        "happiness": 50,
        "height": 1,
        "weight": 28.4,
        "base_exp_yield": 178,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 3
            }
        ],
        "evolutions": []
    },
    CASCOON: {
        "id": 83,
        "nat_dex_id": 268,
        "species": "cascoon",
        "types": [
            TYPES.BUG
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SHED_SKIN"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 15
        },
        "color": COLORS.PURPLE,
        "happiness": 50,
        "height": 0.7,
        "weight": 11.5,
        "base_exp_yield": 72,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "10",
                "species": "DUSTOX"
            }
        ]
    },
    DUSTOX: {
        "id": 84,
        "nat_dex_id": 269,
        "species": "dustox",
        "types": [
            TYPES.BUG,
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SHIELD_DUST"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 65
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 1.2,
        "weight": 31.6,
        "base_exp_yield": 173,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_DEFENSE],
                "value": 3
            }
        ],
        "evolutions": []
    },
    LOTAD: {
        "id": 85,
        "nat_dex_id": 270,
        "species": "lotad",
        "types": [
            TYPES.WATER,
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            },
            {
                "hidden": false,
                "name": "RAIN_DISH"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 30
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 0.5,
        "weight": 2.6,
        "base_exp_yield": 44,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "grass",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_DEFENSE],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "14",
                "species": "LOMBRE"
            }
        ]
    },
    LOMBRE: {
        "id": 86,
        "nat_dex_id": 271,
        "species": "lombre",
        "types": [
            TYPES.WATER,
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            },
            {
                "hidden": false,
                "name": "RAIN_DISH"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 50
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 1.2,
        "weight": 32.5,
        "base_exp_yield": 119,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "grass",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_DEFENSE],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "WATER_STONE",
                "species": "LUDICOLO"
            }
        ]
    },
    LUDICOLO: {
        "id": 87,
        "nat_dex_id": 272,
        "species": "ludicolo",
        "types": [
            TYPES.WATER,
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            },
            {
                "hidden": false,
                "name": "RAIN_DISH"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 135,
        "weight": 55,
        "base_exp_yield": 216,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "grass",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_DEFENSE],
                "value": 3
            }
        ],
        "evolutions": []
    },
    SEEDOT: {
        "id": 88,
        "nat_dex_id": 273,
        "species": "seedot",
        "types": [
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 30
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 0.5,
        "weight": 4,
        "base_exp_yield": 44,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field",
            "grass"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "14",
                "species": "NUZLEAF"
            }
        ]
    },
    NUZLEAF: {
        "id": 89,
        "nat_dex_id": 274,
        "species": "nuzleaf",
        "types": [
            TYPES.GRASS,
            TYPES.DARK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 1,
        "weight": 28,
        "base_exp_yield": 119,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field",
            "grass"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "LEAF_STONE",
                "species": "SHIFTRY"
            }
        ]
    },
    SHIFTRY: {
        "id": 90,
        "nat_dex_id": 275,
        "species": "shiftry",
        "types": [
            TYPES.GRASS,
            TYPES.DARK
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            },
            {
                "hidden": false,
                "name": "EARLY_BIRD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 80
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 1.3,
        "weight": 59.6,
        "base_exp_yield": 216,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field",
            "grass"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 3
            }
        ],
        "evolutions": []
    },
    TAILLOW: {
        "id": 91,
        "nat_dex_id": 276,
        "species": "taillow",
        "types": [
            TYPES.NORMAL,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 85
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 0.3,
        "weight": 2.3,
        "base_exp_yield": 54,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 200,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "22",
                "species": "SWELLOW"
            }
        ]
    },
    SWELLOW: {
        "id": 92,
        "nat_dex_id": 277,
        "species": "swellow",
        "types": [
            TYPES.NORMAL,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 125
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 0.7,
        "weight": 19.8,
        "base_exp_yield": 159,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 2
            }
        ],
        "evolutions": []
    },
    WINGULL: {
        "id": 93,
        "nat_dex_id": 278,
        "species": "wingull",
        "types": [
            TYPES.WATER,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "KEEN_EYE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 85
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 0.6,
        "weight": 9.5,
        "base_exp_yield": 54,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "PELIPPER"
            }
        ]
    },
    PELIPPER: {
        "id": 94,
        "nat_dex_id": 279,
        "species": "pelipper",
        "types": [
            TYPES.WATER,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "KEEN_EYE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 65
        },
        "color": COLORS.YELLOW,
        "happiness": 50,
        "height": 1.2,
        "weight": 28,
        "base_exp_yield": 154,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 2
            }
        ],
        "evolutions": []
    },
    RALTS: {
        "id": 95,
        "nat_dex_id": 280,
        "species": "ralts",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "TRACE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 28,
            [STATS.ATTACK]: 25,
            [STATS.DEFENSE]: 25,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 40
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 0.4,
        "weight": 6.6,
        "base_exp_yield": 40,
        "growth": GROWTH.SLOW,
        "capture_rate": 235,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous",
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "KIRLIA"
            }
        ]
    },
    KIRLIA: {
        "id": 96,
        "nat_dex_id": 281,
        "species": "kirlia",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "TRACE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 38,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 50
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 0.8,
        "weight": 20.2,
        "base_exp_yield": 97,
        "growth": GROWTH.SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous",
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "GARDEVOIR"
            }
        ]
    },
    GARDEVOIR: {
        "id": 97,
        "nat_dex_id": 282,
        "species": "gardevoir",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SYNCHRONIZE"
            },
            {
                "hidden": false,
                "name": "TRACE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 68,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 125,
            [STATS.SPECIAL_DEFENSE]: 115,
            [STATS.SPEED]: 80
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 1.6,
        "weight": 48.4,
        "base_exp_yield": 233,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous",
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 3
            }
        ],
        "evolutions": []
    },
    SURSKIT: {
        "id": 98,
        "nat_dex_id": 283,
        "species": "surskit",
        "types": [
            TYPES.BUG,
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 32,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 52,
            [STATS.SPEED]: 65
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 0.5,
        "weight": 1.7,
        "base_exp_yield": 54,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 200,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "22",
                "species": "MASQUERAIN"
            }
        ]
    },
    MASQUERAIN: {
        "id": 99,
        "nat_dex_id": 284,
        "species": "masquerain",
        "types": [
            TYPES.BUG,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "INTIMIDATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 62,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 82,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 50,
        "height": 0.8,
        "weight": 3.6,
        "base_exp_yield": 159,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug",
            "water_1"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPECIAL_ATTACK],
                "value": 1
            },
            {
                "type": [STATS.SPECIAL_DEFENSE],
                "value": 1
            }
        ],
        "evolutions": []
    },
    SHROOMISH: {
        "id": 100,
        "nat_dex_id": 285,
        "species": "shroomish",
        "types": [
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "EFFECT_SPORE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 35
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 0.4,
        "weight": 4.5,
        "base_exp_yield": 59,
        "growth": GROWTH.FLUCTUATING,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "fairy",
            "grass"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "23",
                "species": "BRELOOM"
            }
        ]
    },
    BRELOOM: {
        "id": 101,
        "nat_dex_id": 286,
        "species": "breloom",
        "types": [
            TYPES.GRASS,
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "EFFECT_SPORE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GREEN,
        "happiness": 50,
        "height": 1.2,
        "weight": 39.2,
        "base_exp_yield": 161,
        "growth": GROWTH.FLUCTUATING,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "fairy",
            "grass"
        ],
        "effort_yield": [
            {
                "type": [STATS.ATTACK],
                "value": 2
            }
        ],
        "evolutions": []
    },
    SLAKOTH: {
        "id": 102,
        "nat_dex_id": 287,
        "species": "slakoth",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "TRUANT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 30
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 0.8,
        "weight": 24,
        "base_exp_yield": 56,
        "growth": GROWTH.SLOW,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "VIGOROTH"
            }
        ]
    },
    VIGOROTH: {
        "id": 103,
        "nat_dex_id": 288,
        "species": "vigoroth",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "VITAL_SPIRIT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 90
        },
        "color": COLORS.WHITE,
        "happiness": 50,
        "height": 1.4,
        "weight": 46.5,
        "base_exp_yield": 154,
        "growth": GROWTH.SLOW,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "SLAKING"
            }
        ]
    },
    SLAKING: {
        "id": 104,
        "nat_dex_id": 289,
        "species": "slaking",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "TRUANT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 150,
            [STATS.ATTACK]: 160,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 100
        },
        "color": COLORS.BROWN,
        "happiness": 50,
        "height": 2,
        "weight": 130.5,
        "base_exp_yield": 252,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 5
            }
        ],
        "evolutions": []
    },
    NINCADA: {
        "id": 105,
        "nat_dex_id": 290,
        "species": "nincada",
        "types": [
            TYPES.BUG,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "COMPOUND_EYES"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 31,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 40
        },
        "color": COLORS.GRAY,
        "happiness": 70,
        "height": 0.5,
        "weight": 5.5,
        "base_exp_yield": 65,
        "growth": GROWTH.ERRATIC,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.DEFENSE],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL_NINJASK",
                "value": null,
                "species": "NINJASK"
            },
            {
                "type": "LEVEL_SHEDINJA",
                "value": null,
                "species": "SHEDINJA"
            }
        ]
    },
    NINJASK: {
        "id": 106,
        "nat_dex_id": 291,
        "species": "ninjask",
        "types": [
            TYPES.BUG,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SPEED_BOOST"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 61,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 160
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 0.8,
        "weight": 12,
        "base_exp_yield": 155,
        "growth": GROWTH.ERRATIC,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.SPEED],
                "value": 2
            }
        ],
        "evolutions": []
    },
    SHEDINJA: {
        "id": 107,
        "nat_dex_id": 292,
        "species": "shedinja",
        "types": [
            TYPES.BUG,
            TYPES.GHOST
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "WONDER_GUARD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 1,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 40
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 0.8,
        "weight": 1.2,
        "base_exp_yield": 95,
        "growth": GROWTH.ERRATIC,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 2
            }
        ],
        "evolutions": []
    },
    WHISMUR: {
        "id": 108,
        "nat_dex_id": 293,
        "species": "whismur",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SOUNDPROOF"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 64,
            [STATS.ATTACK]: 51,
            [STATS.DEFENSE]: 23,
            [STATS.SPECIAL_ATTACK]: 51,
            [STATS.SPECIAL_DEFENSE]: 23,
            [STATS.SPEED]: 28
        },
        "color": COLORS.PINK,
        "happiness": 70,
        "height": 0.6,
        "weight": 16.3,
        "base_exp_yield": 68,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "LOUDRED"
            }
        ]
    },
    LOUDRED: {
        "id": 109,
        "nat_dex_id": 294,
        "species": "loudred",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SOUNDPROOF"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 84,
            [STATS.ATTACK]: 71,
            [STATS.DEFENSE]: 43,
            [STATS.SPECIAL_ATTACK]: 71,
            [STATS.SPECIAL_DEFENSE]: 43,
            [STATS.SPEED]: 48
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1,
        "weight": 40.5,
        "base_exp_yield": 126,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 2
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "EXPLOUD"
            }
        ]
    },
    EXPLOUD: {
        "id": 110,
        "nat_dex_id": 295,
        "species": "exploud",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "SOUNDPROOF"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 104,
            [STATS.ATTACK]: 91,
            [STATS.DEFENSE]: 63,
            [STATS.SPECIAL_ATTACK]: 91,
            [STATS.SPECIAL_DEFENSE]: 63,
            [STATS.SPEED]: 68
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 1.5,
        "weight": 84,
        "base_exp_yield": 184,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 3
            }
        ],
        "evolutions": []
    },
    MAKUHITA: {
        "id": 111,
        "nat_dex_id": 296,
        "species": "makuhita",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 72,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 25
        },
        "color": COLORS.YELLOW,
        "happiness": 70,
        "height": 1,
        "weight": 86.4,
        "base_exp_yield": 87,
        "growth": GROWTH.FLUCTUATING,
        "capture_rate": 180,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "24",
                "species": "HARIYAMA"
            }
        ]
    },
    HARIYAMA: {
        "id": 112,
        "nat_dex_id": 297,
        "species": "hariyama",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 75
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 25
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 144,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BROWN,
        "happiness": 70,
        "height": 2.3,
        "weight": 253.8,
        "base_exp_yield": 184,
        "growth": GROWTH.FLUCTUATING,
        "capture_rate": 200,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 2
            }
        ],
        "evolutions": []
    },
    AZURILL: {
        "id": 113,
        "nat_dex_id": 298,
        "species": "azurill",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 25
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 75
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "GUTS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 20
        },
        "color": COLORS.BLUE,
        "happiness": 70,
        "height": 0.2,
        "weight": 2,
        "base_exp_yield": 33,
        "growth": GROWTH.FAST,
        "capture_rate": 150,
        "base_egg_steps": 2560,
        "egg_groups": [],
        "effort_yield": [
            {
                "type": [STATS.HP],
                "value": 1
            }
        ],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "NOSEPASS"
            }
        ]
    },
    NOSEPASS: {
        "id": 114,
        "nat_dex_id": 299,
        "species": "nosepass",
        "types": [
            TYPES.ROCK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "STURDY"
            },
            {
                "hidden": false,
                "name": "MAGNET_PULL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 135,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 30
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SKITTY: {
        "id": 115,
        "nat_dex_id": 300,
        "species": "skitty",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CUTE_CHARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 50
        },
        "color": COLORS.PINK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "MOON_STONE",
                "species": "DELCATTY"
            }
        ]
    },
    DELCATTY: {
        "id": 116,
        "nat_dex_id": 301,
        "species": "delcatty",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CUTE_CHARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 70
        },
        "color": COLORS.PURPLE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SABLEYE: {
        "id": 117,
        "nat_dex_id": 302,
        "species": "sableye",
        "types": [
            TYPES.DARK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "KEEN_EYE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 50
        },
        "color": COLORS.PURPLE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    MAWILE: {
        "id": 118,
        "nat_dex_id": 303,
        "species": "mawile",
        "types": [
            TYPES.STEEL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "HYPER_CUTTER"
            },
            {
                "hidden": false,
                "name": "INTIMIDATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ARON: {
        "id": 119,
        "nat_dex_id": 304,
        "species": "aron",
        "types": [
            TYPES.STEEL,
            TYPES.ROCK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 30
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "LAIRON"
            }
        ]
    },
    LAIRON: {
        "id": 120,
        "nat_dex_id": 305,
        "species": "lairon",
        "types": [
            TYPES.STEEL,
            TYPES.ROCK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 140,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 40
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "42",
                "species": "AGGRON"
            }
        ]
    },
    AGGRON: {
        "id": 121,
        "nat_dex_id": 306,
        "species": "aggron",
        "types": [
            TYPES.STEEL,
            TYPES.ROCK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            },
            {
                "hidden": false,
                "name": "STURDY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 180,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 50
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    MEDITITE: {
        "id": 122,
        "nat_dex_id": 307,
        "species": "meditite",
        "types": [
            TYPES.FIGHTING,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PURE_POWER"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "37",
                "species": "MEDICHAM"
            }
        ]
    },
    MEDICHAM: {
        "id": 123,
        "nat_dex_id": 308,
        "species": "medicham",
        "types": [
            TYPES.FIGHTING,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PURE_POWER"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 80
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ELECTRIKE: {
        "id": 124,
        "nat_dex_id": 309,
        "species": "electrike",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "STATIC"
            },
            {
                "hidden": false,
                "name": "LIGHTNING_ROD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 65
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "26",
                "species": "MANECTRIC"
            }
        ]
    },
    MANECTRIC: {
        "id": 125,
        "nat_dex_id": 310,
        "species": "manectric",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "STATIC"
            },
            {
                "hidden": false,
                "name": "LIGHTNING_ROD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 105
        },
        "color": COLORS.YELLOW,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    PLUSLE: {
        "id": 126,
        "nat_dex_id": 311,
        "species": "plusle",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PLUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 95
        },
        "color": COLORS.YELLOW,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    MINUN: {
        "id": 127,
        "nat_dex_id": 312,
        "species": "minun",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "MINUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 95
        },
        "color": COLORS.YELLOW,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    VOLBEAT: {
        "id": 128,
        "nat_dex_id": 313,
        "species": "volbeat",
        "types": [
            TYPES.BUG
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ILLUMINATE"
            },
            {
                "hidden": false,
                "name": "SWARM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 73,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 47,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 85
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ILLUMISE: {
        "id": 129,
        "nat_dex_id": 314,
        "species": "illumise",
        "types": [
            TYPES.BUG
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "OBLIVIOUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 47,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 73,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 85
        },
        "color": COLORS.PURPLE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ROSELIA: {
        "id": 130,
        "nat_dex_id": 315,
        "species": "roselia",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "NATURAL_CURE"
            },
            {
                "hidden": false,
                "name": "POISON_POINT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 65
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    GULPIN: {
        "id": 131,
        "nat_dex_id": 316,
        "species": "gulpin",
        "types": [
            TYPES.POISON
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LIQUID_OOZE"
            },
            {
                "hidden": false,
                "name": "STICKY_HOLD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 43,
            [STATS.DEFENSE]: 53,
            [STATS.SPECIAL_ATTACK]: 43,
            [STATS.SPECIAL_DEFENSE]: 53,
            [STATS.SPEED]: 40
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "26",
                "species": "SWALOT"
            }
        ]
    },
    SWALOT: {
        "id": 132,
        "nat_dex_id": 317,
        "species": "swalot",
        "types": [
            TYPES.POISON
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LIQUID_OOZE"
            },
            {
                "hidden": false,
                "name": "STICKY_HOLD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 73,
            [STATS.DEFENSE]: 83,
            [STATS.SPECIAL_ATTACK]: 73,
            [STATS.SPECIAL_DEFENSE]: 83,
            [STATS.SPEED]: 55
        },
        "color": COLORS.PURPLE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CARVANHA: {
        "id": 133,
        "nat_dex_id": 318,
        "species": "carvanha",
        "types": [
            TYPES.WATER,
            TYPES.DARK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROUGH_SKIN"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 20,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 65
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "SHARPEDO"
            }
        ]
    },
    SHARPEDO: {
        "id": 134,
        "nat_dex_id": 319,
        "species": "sharpedo",
        "types": [
            TYPES.WATER,
            TYPES.DARK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROUGH_SKIN"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 95
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    WAILMER: {
        "id": 135,
        "nat_dex_id": 320,
        "species": "wailmer",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "WATER_VEIL"
            },
            {
                "hidden": false,
                "name": "OBLIVIOUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 130,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "WAILORD"
            }
        ]
    },
    WAILORD: {
        "id": 136,
        "nat_dex_id": 321,
        "species": "wailord",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "WATER_VEIL"
            },
            {
                "hidden": false,
                "name": "OBLIVIOUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 170,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    NUMEL: {
        "id": 137,
        "nat_dex_id": 322,
        "species": "numel",
        "types": [
            TYPES.FIRE,
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "OBLIVIOUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 35
        },
        "color": COLORS.YELLOW,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "33",
                "species": "CAMERUPT"
            }
        ]
    },
    CAMERUPT: {
        "id": 138,
        "nat_dex_id": 323,
        "species": "camerupt",
        "types": [
            TYPES.FIRE,
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "MAGMA_ARMOR"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 40
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    TORKOAL: {
        "id": 139,
        "nat_dex_id": 324,
        "species": "torkoal",
        "types": [
            TYPES.FIRE
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "WHITE_SMOKE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 140,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 20
        },
        "color": COLORS.BROWN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SPOINK: {
        "id": 140,
        "nat_dex_id": 325,
        "species": "spoink",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "OWN_TEMPO"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 25,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "GRUMPIG"
            }
        ]
    },
    GRUMPIG: {
        "id": 141,
        "nat_dex_id": 326,
        "species": "grumpig",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            },
            {
                "hidden": false,
                "name": "OWN_TEMPO"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 80
        },
        "color": COLORS.PURPLE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SPINDA: {
        "id": 142,
        "nat_dex_id": 327,
        "species": "spinda",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "OWN_TEMPO"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BROWN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    TRAPINCH: {
        "id": 143,
        "nat_dex_id": 328,
        "species": "trapinch",
        "types": [
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "HYPER_CUTTER"
            },
            {
                "hidden": false,
                "name": "ARENA_TRAP"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 10
        },
        "color": COLORS.BROWN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "35",
                "species": "VIBRAVA"
            }
        ]
    },
    VIBRAVA: {
        "id": 144,
        "nat_dex_id": 329,
        "species": "vibrava",
        "types": [
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 70
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "45",
                "species": "FLYGON"
            }
        ]
    },
    FLYGON: {
        "id": 145,
        "nat_dex_id": 330,
        "species": "flygon",
        "types": [
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 100
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CACNEA: {
        "id": 146,
        "nat_dex_id": 331,
        "species": "cacnea",
        "types": [
            TYPES.GRASS
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SAND_VEIL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 35
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "CACTURNE"
            }
        ]
    },
    CACTURNE: {
        "id": 147,
        "nat_dex_id": 332,
        "species": "cacturne",
        "types": [
            TYPES.GRASS
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SAND_VEIL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 115,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 115,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 55
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SWABLU: {
        "id": 148,
        "nat_dex_id": 333,
        "species": "swablu",
        "types": [
            TYPES.NORMAL,
            TYPES.FLYING
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "NATURAL_CURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "35",
                "species": "ALTARIA"
            }
        ]
    },
    ALTARIA: {
        "id": 149,
        "nat_dex_id": 334,
        "species": "altaria",
        "types": [
            TYPES.DRAGON,
            TYPES.FLYING
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "NATURAL_CURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 105,
            [STATS.SPEED]: 80
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ZANGOOSE: {
        "id": 150,
        "nat_dex_id": 335,
        "species": "zangoose",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "IMMUNITY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 73,
            [STATS.ATTACK]: 115,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 90
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SEVIPER: {
        "id": 151,
        "nat_dex_id": 336,
        "species": "seviper",
        "types": [
            TYPES.POISON
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SHED_SKIN"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 73,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 65
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    LUNATONE: {
        "id": 152,
        "nat_dex_id": 337,
        "species": "lunatone",
        "types": [
            TYPES.ROCK,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 70
        },
        "color": COLORS.YELLOW,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SOLROCK: {
        "id": 153,
        "nat_dex_id": 338,
        "species": "solrock",
        "types": [
            TYPES.ROCK,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 70
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    BARBOACH: {
        "id": 154,
        "nat_dex_id": 339,
        "species": "barboach",
        "types": [
            TYPES.WATER,
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "OBLIVIOUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 48,
            [STATS.DEFENSE]: 43,
            [STATS.SPECIAL_ATTACK]: 46,
            [STATS.SPECIAL_DEFENSE]: 41,
            [STATS.SPEED]: 60
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "WHISCASH"
            }
        ]
    },
    WHISCASH: {
        "id": 155,
        "nat_dex_id": 340,
        "species": "whiscash",
        "types": [
            TYPES.WATER,
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "OBLIVIOUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 110,
            [STATS.ATTACK]: 78,
            [STATS.DEFENSE]: 73,
            [STATS.SPECIAL_ATTACK]: 76,
            [STATS.SPECIAL_DEFENSE]: 71,
            [STATS.SPEED]: 60
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CORPHISH: {
        "id": 156,
        "nat_dex_id": 341,
        "species": "corphish",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "HYPER_CUTTER"
            },
            {
                "hidden": false,
                "name": "SHELL_ARMOR"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 43,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 35
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "CRAWDAUNT"
            }
        ]
    },
    CRAWDAUNT: {
        "id": 157,
        "nat_dex_id": 342,
        "species": "crawdaunt",
        "types": [
            TYPES.WATER,
            TYPES.DARK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "HYPER_CUTTER"
            },
            {
                "hidden": false,
                "name": "SHELL_ARMOR"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 63,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 55
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    BALTOY: {
        "id": 158,
        "nat_dex_id": 343,
        "species": "baltoy",
        "types": [
            TYPES.GROUND,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 55
        },
        "color": COLORS.BROWN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "CLAYDOL"
            }
        ]
    },
    CLAYDOL: {
        "id": 159,
        "nat_dex_id": 344,
        "species": "claydol",
        "types": [
            TYPES.GROUND,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 105,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 120,
            [STATS.SPEED]: 75
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    LILEEP: {
        "id": 160,
        "nat_dex_id": 345,
        "species": "lileep",
        "types": [
            TYPES.ROCK,
            TYPES.GRASS
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SUCTION_CUPS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 66,
            [STATS.ATTACK]: 41,
            [STATS.DEFENSE]: 77,
            [STATS.SPECIAL_ATTACK]: 61,
            [STATS.SPECIAL_DEFENSE]: 87,
            [STATS.SPEED]: 23
        },
        "color": COLORS.PURPLE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "CRADILY"
            }
        ]
    },
    CRADILY: {
        "id": 161,
        "nat_dex_id": 346,
        "species": "cradily",
        "types": [
            TYPES.ROCK,
            TYPES.GRASS
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SUCTION_CUPS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 86,
            [STATS.ATTACK]: 81,
            [STATS.DEFENSE]: 97,
            [STATS.SPECIAL_ATTACK]: 81,
            [STATS.SPECIAL_DEFENSE]: 107,
            [STATS.SPEED]: 43
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ANORITH: {
        "id": 162,
        "nat_dex_id": 347,
        "species": "anorith",
        "types": [
            TYPES.ROCK,
            TYPES.BUG
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "BATTLE_ARMOR"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 75
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "ARMALDO"
            }
        ]
    },
    ARMALDO: {
        "id": 163,
        "nat_dex_id": 348,
        "species": "armaldo",
        "types": [
            TYPES.ROCK,
            TYPES.BUG
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "BATTLE_ARMOR"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 45
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    FEEBAS: {
        "id": 164,
        "nat_dex_id": 349,
        "species": "feebas",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 15,
            [STATS.DEFENSE]: 20,
            [STATS.SPECIAL_ATTACK]: 10,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 80
        },
        "color": COLORS.BROWN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "BEAUTY",
                "value": null,
                "species": "MILOTIC"
            }
        ]
    },
    MILOTIC: {
        "id": 165,
        "nat_dex_id": 350,
        "species": "milotic",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "MARVEL_SCALE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 79,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 125,
            [STATS.SPEED]: 81
        },
        "color": COLORS.PINK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CASTFORM: {
        "id": 166,
        "nat_dex_id": 351,
        "species": "castform",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "FORECAST"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CASTFORM_SUNNY: {
        "id": 167,
        "nat_dex_id": 351,
        "species": "castform",
        "types": [
            TYPES.FIRE
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "FORECAST"
            }
        ],
        "form": "Sunny",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CASTFORM_RAIN: {
        "id": 168,
        "nat_dex_id": 351,
        "species": "castform",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "FORECAST"
            }
        ],
        "form": "Rain",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CASTFORM_HAIL: {
        "id": 169,
        "nat_dex_id": 351,
        "species": "castform",
        "types": [
            TYPES.ICE
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 50
            },
            {
                "name": GENDERS.FEMALE,
                "ratio": 50
            }
        ],
        "abilities": [
            {
                "hidden": false,
                "name": "FORECAST"
            }
        ],
        "form": "Hail",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    KECLEON: {
        "id": 170,
        "nat_dex_id": 352,
        "species": "kecleon",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "COLOR_CHANGE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 120,
            [STATS.SPEED]: 40
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SHUPPET: {
        "id": 171,
        "nat_dex_id": 353,
        "species": "shuppet",
        "types": [
            TYPES.GHOST
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "INSOMNIA"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 44,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 63,
            [STATS.SPECIAL_DEFENSE]: 33,
            [STATS.SPEED]: 45
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "37",
                "species": "BANETTE"
            }
        ]
    },
    BANETTE: {
        "id": 172,
        "nat_dex_id": 354,
        "species": "banette",
        "types": [
            TYPES.GHOST
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "INSOMNIA"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 64,
            [STATS.ATTACK]: 115,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 83,
            [STATS.SPECIAL_DEFENSE]: 63,
            [STATS.SPEED]: 65
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    DUSKULL: {
        "id": 173,
        "nat_dex_id": 355,
        "species": "duskull",
        "types": [
            TYPES.GHOST
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 25
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "37",
                "species": "DUSCLOPS"
            }
        ]
    },
    DUSCLOPS: {
        "id": 174,
        "nat_dex_id": 356,
        "species": "dusclops",
        "types": [
            TYPES.GHOST
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PRESSURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 130,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 130,
            [STATS.SPEED]: 25
        },
        "color": COLORS.BLACK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    TROPIUS: {
        "id": 175,
        "nat_dex_id": 357,
        "species": "tropius",
        "types": [
            TYPES.GRASS,
            TYPES.FLYING
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CHLOROPHYLL"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 99,
            [STATS.ATTACK]: 68,
            [STATS.DEFENSE]: 83,
            [STATS.SPECIAL_ATTACK]: 72,
            [STATS.SPECIAL_DEFENSE]: 87,
            [STATS.SPEED]: 51
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CHIMECHO: {
        "id": 176,
        "nat_dex_id": 358,
        "species": "chimecho",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 65
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ABSOL: {
        "id": 177,
        "nat_dex_id": 359,
        "species": "absol",
        "types": [
            TYPES.DARK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PRESSURE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 75
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    WYNAUT: {
        "id": 178,
        "nat_dex_id": 360,
        "species": "wynaut",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SHADOW_TAG"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 23,
            [STATS.DEFENSE]: 48,
            [STATS.SPECIAL_ATTACK]: 23,
            [STATS.SPECIAL_DEFENSE]: 48,
            [STATS.SPEED]: 23
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "15",
                "species": "WOBBUFFET"
            }
        ]
    },
    SNORUNT: {
        "id": 179,
        "nat_dex_id": 361,
        "species": "snorunt",
        "types": [
            TYPES.ICE
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 50
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "42",
                "species": "GLALIE"
            }
        ]
    },
    GLALIE: {
        "id": 180,
        "nat_dex_id": 362,
        "species": "glalie",
        "types": [
            TYPES.ICE
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "INNER_FOCUS"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 80
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SPHEAL: {
        "id": 181,
        "nat_dex_id": 363,
        "species": "spheal",
        "types": [
            TYPES.ICE,
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 25
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "SEALEO"
            }
        ]
    },
    SEALEO: {
        "id": 182,
        "nat_dex_id": 364,
        "species": "sealeo",
        "types": [
            TYPES.ICE,
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 45
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "44",
                "species": "WALREIN"
            }
        ]
    },
    WALREIN: {
        "id": 183,
        "nat_dex_id": 365,
        "species": "walrein",
        "types": [
            TYPES.ICE,
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "THICK_FAT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 110,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 65
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CLAMPERL: {
        "id": 184,
        "nat_dex_id": 366,
        "species": "clamperl",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SHELL_ARMOR"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 64,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 74,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 32
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE_ITEM",
                "value": "DEEPSEATOOTH",
                "species": "HUNTAIL"
            },
            {
                "type": "TRADE_ITEM",
                "value": "DEEPSEASCALE",
                "species": "GOREBYSS"
            }
        ]
    },
    HUNTAIL: {
        "id": 185,
        "nat_dex_id": 367,
        "species": "huntail",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 104,
            [STATS.DEFENSE]: 105,
            [STATS.SPECIAL_ATTACK]: 94,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 52
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    GOREBYSS: {
        "id": 186,
        "nat_dex_id": 368,
        "species": "gorebyss",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 84,
            [STATS.DEFENSE]: 105,
            [STATS.SPECIAL_ATTACK]: 114,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 52
        },
        "color": COLORS.PINK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    RELICANTH: {
        "id": 187,
        "nat_dex_id": 369,
        "species": "relicanth",
        "types": [
            TYPES.WATER,
            TYPES.ROCK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            },
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 130,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 55
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    LUVDISC: {
        "id": 188,
        "nat_dex_id": 370,
        "species": "luvdisc",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SWIFT_SWIM"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 43,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 97
        },
        "color": COLORS.PINK,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    BAGON: {
        "id": 189,
        "nat_dex_id": 371,
        "species": "bagon",
        "types": [
            TYPES.DRAGON
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL30",
                "value": null,
                "species": "SHELGON"
            }
        ]
    },
    SHELGON: {
        "id": 190,
        "nat_dex_id": 372,
        "species": "shelgon",
        "types": [
            TYPES.DRAGON
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "ROCK_HEAD"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 50
        },
        "color": COLORS.WHITE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "50",
                "species": "SALAMENCE"
            }
        ]
    },
    SALAMENCE: {
        "id": 191,
        "nat_dex_id": 373,
        "species": "salamence",
        "types": [
            TYPES.DRAGON,
            TYPES.FLYING
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "INTIMIDATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 135,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 100
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    BELDUM: {
        "id": 192,
        "nat_dex_id": 374,
        "species": "beldum",
        "types": [
            TYPES.STEEL,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 30
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "METANG"
            }
        ]
    },
    METANG: {
        "id": 193,
        "nat_dex_id": 375,
        "species": "metang",
        "types": [
            TYPES.STEEL,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "45",
                "species": "METAGROSS"
            }
        ]
    },
    METAGROSS: {
        "id": 194,
        "nat_dex_id": 376,
        "species": "metagross",
        "types": [
            TYPES.STEEL,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 135,
            [STATS.DEFENSE]: 130,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 70
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    REGIROCK: {
        "id": 195,
        "nat_dex_id": 377,
        "species": "regirock",
        "types": [
            TYPES.ROCK
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 200,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BROWN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    REGICE: {
        "id": 196,
        "nat_dex_id": 378,
        "species": "regice",
        "types": [
            TYPES.ICE
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 200,
            [STATS.SPEED]: 50
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    REGISTEEL: {
        "id": 197,
        "nat_dex_id": 379,
        "species": "registeel",
        "types": [
            TYPES.STEEL
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "CLEAR_BODY"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 150,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 150,
            [STATS.SPEED]: 50
        },
        "color": COLORS.GRAY,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    LATIAS: {
        "id": 198,
        "nat_dex_id": 380,
        "species": "latias",
        "types": [
            TYPES.DRAGON,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 130,
            [STATS.SPEED]: 110
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    LATIOS: {
        "id": 199,
        "nat_dex_id": 381,
        "species": "latios",
        "types": [
            TYPES.DRAGON,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "LEVITATE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 130,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 110
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    KYOGRE: {
        "id": 200,
        "nat_dex_id": 382,
        "species": "kyogre",
        "types": [
            TYPES.WATER
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "DRIZZLE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 150,
            [STATS.SPECIAL_DEFENSE]: 140,
            [STATS.SPEED]: 90
        },
        "color": COLORS.BLUE,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    GROUDON: {
        "id": 201,
        "nat_dex_id": 383,
        "species": "groudon",
        "types": [
            TYPES.GROUND
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "DROUGHT"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 150,
            [STATS.DEFENSE]: 140,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 90
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    RAYQUAZA: {
        "id": 202,
        "nat_dex_id": 384,
        "species": "rayquaza",
        "types": [
            TYPES.DRAGON,
            TYPES.FLYING
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "AIR_LOCK"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 105,
            [STATS.ATTACK]: 150,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 150,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 95
        },
        "color": COLORS.GREEN,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    JIRACHI: {
        "id": 203,
        "nat_dex_id": 385,
        "species": "jirachi",
        "types": [
            TYPES.STEEL,
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "SERENE_GRACE"
            }
        ],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 100
        },
        "color": COLORS.YELLOW,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    DEOXYS: {
        "id": 204,
        "nat_dex_id": 386,
        "species": "deoxys",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PRESSURE"
            }
        ],
        "form": "Normal",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 150,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 150,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 150
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    DEOXYS_ATTACK: {
        "id": 205,
        "nat_dex_id": 386,
        "species": "deoxys",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PRESSURE"
            }
        ],
        "form": "Attack",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 180,
            [STATS.DEFENSE]: 20,
            [STATS.SPECIAL_ATTACK]: 180,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 150
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    DEOXYS_DEFENSE: {
        "id": 206,
        "nat_dex_id": 386,
        "species": "deoxys",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PRESSURE"
            }
        ],
        "form": "Defense",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 160,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 160,
            [STATS.SPEED]: 90
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    DEOXYS_SPEED: {
        "id": 207,
        "nat_dex_id": 386,
        "species": "deoxys",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [],
        "abilities": [
            {
                "hidden": false,
                "name": "PRESSURE"
            }
        ],
        "form": "Speed",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 180
        },
        "color": COLORS.RED,
        "happiness": 0,
        "height": 0,
        "weight": 0,
        "base_exp_yield": 0,
        "growth": "",
        "capture_rate": 0,
        "base_egg_steps": 0,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    }
}