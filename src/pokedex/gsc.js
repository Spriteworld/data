import { GENDERS, STATS, COLORS } from '../index';
import { GROWTH } from '../pokemon/index';
import * as TYPES from '../types/definitions';

export const POKEDEX = {
    CHIKORITA: {
        "id": 0,
        "nat_dex_id": 152,
        "species": "chikorita",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 49,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 49,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 6.4,
        "base_exp_yield": 64,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "BAYLEEF"
            }
        ]
    },
    BAYLEEF: {
        "id": 1,
        "nat_dex_id": 153,
        "species": "bayleef",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 62,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 63,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 15.8,
        "base_exp_yield": 141,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "MEGANIUM"
            }
        ]
    },
    MEGANIUM: {
        "id": 2,
        "nat_dex_id": 154,
        "species": "meganium",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 82,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 83,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 1.8,
        "weight": 100.5,
        "base_exp_yield": 208,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CYNDAQUIL: {
        "id": 3,
        "nat_dex_id": 155,
        "species": "cyndaquil",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 39,
            [STATS.ATTACK]: 52,
            [STATS.DEFENSE]: 43,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 7.9,
        "base_exp_yield": 65,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "14",
                "species": "QUILAVA"
            }
        ]
    },
    QUILAVA: {
        "id": 4,
        "nat_dex_id": 156,
        "species": "quilava",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 58,
            [STATS.ATTACK]: 64,
            [STATS.DEFENSE]: 58,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 19,
        "base_exp_yield": 142,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "TYPHLOSION"
            }
        ]
    },
    TYPHLOSION: {
        "id": 5,
        "nat_dex_id": 157,
        "species": "typhlosion",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 78,
            [STATS.ATTACK]: 84,
            [STATS.DEFENSE]: 78,
            [STATS.SPECIAL_ATTACK]: 109,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 70,
        "height": 1.7,
        "weight": 79.5,
        "base_exp_yield": 209,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    TOTODILE: {
        "id": 6,
        "nat_dex_id": 158,
        "species": "totodile",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 64,
            [STATS.SPECIAL_ATTACK]: 44,
            [STATS.SPECIAL_DEFENSE]: 48,
            [STATS.SPEED]: 43
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 9.5,
        "base_exp_yield": 66,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "CROCONAW"
            }
        ]
    },
    CROCONAW: {
        "id": 7,
        "nat_dex_id": 159,
        "species": "croconaw",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 59,
            [STATS.SPECIAL_DEFENSE]: 63,
            [STATS.SPEED]: 58
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 25,
        "base_exp_yield": 143,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "FERALIGATR"
            }
        ]
    },
    FERALIGATR: {
        "id": 8,
        "nat_dex_id": 160,
        "species": "feraligatr",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 85,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 79,
            [STATS.SPECIAL_DEFENSE]: 83,
            [STATS.SPEED]: 78
        },
        "color": "",
        "happiness": 70,
        "height": 2.3,
        "weight": 88.8,
        "base_exp_yield": 210,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PIDGEY: {
        "id": 9,
        "nat_dex_id": 16,
        "species": "pidgey",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 56
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 1.8,
        "base_exp_yield": 55,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "PIDGEOTTO"
            }
        ]
    },
    PIDGEOTTO: {
        "id": 10,
        "nat_dex_id": 17,
        "species": "pidgeotto",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 63,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 71
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 30,
        "base_exp_yield": 113,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "PIDGEOT"
            }
        ]
    },
    PIDGEOT: {
        "id": 11,
        "nat_dex_id": 18,
        "species": "pidgeot",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 83,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 91
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 39.5,
        "base_exp_yield": 172,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SPEAROW: {
        "id": 12,
        "nat_dex_id": 21,
        "species": "spearow",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 31,
            [STATS.SPECIAL_DEFENSE]: 31,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 2,
        "base_exp_yield": 58,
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
                "value": "20",
                "species": "FEAROW"
            }
        ]
    },
    FEAROW: {
        "id": 13,
        "nat_dex_id": 22,
        "species": "fearow",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 61,
            [STATS.SPECIAL_DEFENSE]: 61,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 38,
        "base_exp_yield": 162,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HOOTHOOT: {
        "id": 14,
        "nat_dex_id": 163,
        "species": "hoothoot",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 36,
            [STATS.SPECIAL_DEFENSE]: 56,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 21.2,
        "base_exp_yield": 58,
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
                "value": "20",
                "species": "NOCTOWL"
            }
        ]
    },
    NOCTOWL: {
        "id": 15,
        "nat_dex_id": 164,
        "species": "noctowl",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 76,
            [STATS.SPECIAL_DEFENSE]: 96,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.6,
        "weight": 40.8,
        "base_exp_yield": 162,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    RATTATA: {
        "id": 16,
        "nat_dex_id": 19,
        "species": "rattata",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 56,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 72
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 3.5,
        "base_exp_yield": 57,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "RATICATE"
            }
        ]
    },
    RATICATE: {
        "id": 17,
        "nat_dex_id": 20,
        "species": "raticate",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 81,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 97
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 18.5,
        "base_exp_yield": 116,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 127,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SENTRET: {
        "id": 18,
        "nat_dex_id": 161,
        "species": "sentret",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 46,
            [STATS.DEFENSE]: 34,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 20
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 6,
        "base_exp_yield": 57,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "15",
                "species": "FURRET"
            }
        ]
    },
    FURRET: {
        "id": 19,
        "nat_dex_id": 162,
        "species": "furret",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 85,
            [STATS.ATTACK]: 76,
            [STATS.DEFENSE]: 64,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 1.8,
        "weight": 32.5,
        "base_exp_yield": 116,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PICHU: {
        "id": 20,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 2,
        "base_exp_yield": 42,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 2560,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "PIKACHU"
            }
        ]
    },
    PIKACHU: {
        "id": 21,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 90
        },
        "color": "",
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
        "id": 22,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 100
        },
        "color": "",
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
    CATERPIE: {
        "id": 23,
        "nat_dex_id": 10,
        "species": "caterpie",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 2.9,
        "base_exp_yield": 53,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "7",
                "species": "METAPOD"
            }
        ]
    },
    METAPOD: {
        "id": 24,
        "nat_dex_id": 11,
        "species": "metapod",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 9.9,
        "base_exp_yield": 72,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "10",
                "species": "BUTTERFREE"
            }
        ]
    },
    BUTTERFREE: {
        "id": 25,
        "nat_dex_id": 12,
        "species": "butterfree",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 32,
        "base_exp_yield": 160,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    WEEDLE: {
        "id": 26,
        "nat_dex_id": 13,
        "species": "weedle",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 3.2,
        "base_exp_yield": 52,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "7",
                "species": "KAKUNA"
            }
        ]
    },
    KAKUNA: {
        "id": 27,
        "nat_dex_id": 14,
        "species": "kakuna",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 25,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 10,
        "base_exp_yield": 71,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 120,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "10",
                "species": "BEEDRILL"
            }
        ]
    },
    BEEDRILL: {
        "id": 28,
        "nat_dex_id": 15,
        "species": "beedrill",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 75
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 29.5,
        "base_exp_yield": 159,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    LEDYBA: {
        "id": 29,
        "nat_dex_id": 165,
        "species": "ledyba",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 10.8,
        "base_exp_yield": 54,
        "growth": GROWTH.FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "LEDIAN"
            }
        ]
    },
    LEDIAN: {
        "id": 30,
        "nat_dex_id": 166,
        "species": "ledian",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 35.6,
        "base_exp_yield": 134,
        "growth": GROWTH.FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SPINARAK: {
        "id": 31,
        "nat_dex_id": 167,
        "species": "spinarak",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 8.5,
        "base_exp_yield": 54,
        "growth": GROWTH.FAST,
        "capture_rate": 255,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "22",
                "species": "ARIADOS"
            }
        ]
    },
    ARIADOS: {
        "id": 32,
        "nat_dex_id": 168,
        "species": "ariados",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 33.5,
        "base_exp_yield": 134,
        "growth": GROWTH.FAST,
        "capture_rate": 90,
        "base_egg_steps": 3840,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    GEODUDE: {
        "id": 33,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 20
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "GRAVELER"
            }
        ]
    },
    GRAVELER: {
        "id": 34,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 115,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 35
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE",
                "value": null,
                "species": "GOLEM"
            }
        ]
    },
    GOLEM: {
        "id": 35,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 130,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 45
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": []
    },
    ZUBAT: {
        "id": 36,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 55
        },
        "color": "",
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
        "id": 37,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 90
        },
        "color": "",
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
                "species": "KINGLER"
            }
        ]
    },
    CROBAT: {
        "id": 38,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 85,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 130
        },
        "color": "",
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
    CLEFFA: {
        "id": 39,
        "nat_dex_id": 173,
        "species": "cleffa",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 25,
            [STATS.DEFENSE]: 28,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 15
        },
        "color": "",
        "happiness": 140,
        "height": 0.3,
        "weight": 3,
        "base_exp_yield": 37,
        "growth": GROWTH.FAST,
        "capture_rate": 150,
        "base_egg_steps": 2560,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "CLEFAIRY"
            }
        ]
    },
    CLEFAIRY: {
        "id": 40,
        "nat_dex_id": 35,
        "species": "clefairy",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 48,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 140,
        "height": 0.6,
        "weight": 7.5,
        "base_exp_yield": 68,
        "growth": GROWTH.FAST,
        "capture_rate": 150,
        "base_egg_steps": 2560,
        "egg_groups": [
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "MOON_STONE",
                "species": "CLEFABLE"
            }
        ]
    },
    CLEFABLE: {
        "id": 41,
        "nat_dex_id": 36,
        "species": "clefable",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 73,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 140,
        "height": 1.3,
        "weight": 40,
        "base_exp_yield": 129,
        "growth": GROWTH.FAST,
        "capture_rate": 25,
        "base_egg_steps": 2560,
        "egg_groups": [
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    IGGLYBUFF: {
        "id": 42,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 15
        },
        "color": "",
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
                "species": "WIGGLYTUFF"
            }
        ]
    },
    JIGGLYPUFF: {
        "id": 43,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 115,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 20,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 20
        },
        "color": "",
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
        "id": 44,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 140,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 45
        },
        "color": "",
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
    TOGEPI: {
        "id": 45,
        "nat_dex_id": 175,
        "species": "togepi",
        "types": [
            TYPES.NORMAL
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 20
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 1.5,
        "base_exp_yield": 74,
        "growth": GROWTH.FAST,
        "capture_rate": 190,
        "base_egg_steps": 2560,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "TOGETIC"
            }
        ]
    },
    TOGETIC: {
        "id": 46,
        "nat_dex_id": 176,
        "species": "togetic",
        "types": [
            TYPES.NORMAL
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 105,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 3.2,
        "base_exp_yield": 114,
        "growth": GROWTH.FAST,
        "capture_rate": 75,
        "base_egg_steps": 2560,
        "egg_groups": [
            "flying",
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SANDSHREW: {
        "id": 47,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 40
        },
        "color": "",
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
        "id": 48,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 110,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 65
        },
        "color": "",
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
    EKANS: {
        "id": 49,
        "nat_dex_id": 23,
        "species": "ekans",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 44,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 54,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 2,
        "weight": 6.9,
        "base_exp_yield": 62,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "22",
                "species": "ARBOK"
            }
        ]
    },
    ARBOK: {
        "id": 50,
        "nat_dex_id": 24,
        "species": "arbok",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 69,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 79,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 3.5,
        "weight": 65,
        "base_exp_yield": 143,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    DUNSPARCE: {
        "id": 51,
        "nat_dex_id": 206,
        "species": "dunsparce",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 14,
        "base_exp_yield": 75,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MAREEP: {
        "id": 52,
        "nat_dex_id": 179,
        "species": "mareep",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 7.8,
        "base_exp_yield": 59,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 235,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "15",
                "species": "FLAAFFY"
            }
        ]
    },
    FLAAFFY: {
        "id": 53,
        "nat_dex_id": 180,
        "species": "flaaffy",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 13.3,
        "base_exp_yield": 117,
        "growth": GROWTH.MEDIUM_SLOW,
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
                "value": "30",
                "species": "AMPHAROS"
            }
        ]
    },
    AMPHAROS: {
        "id": 54,
        "nat_dex_id": 181,
        "species": "ampharos",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 115,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 61.5,
        "base_exp_yield": 194,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    WOOPER: {
        "id": 55,
        "nat_dex_id": 194,
        "species": "wooper",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 15
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 8.5,
        "base_exp_yield": 52,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 255,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "QUAGSIRE"
            }
        ]
    },
    QUAGSIRE: {
        "id": 56,
        "nat_dex_id": 195,
        "species": "quagsire",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 75,
        "base_exp_yield": 137,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    GASTLY: {
        "id": 57,
        "nat_dex_id": 92,
        "species": "gastly",
        "types": [
            TYPES.GHOST,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 0.1,
        "base_exp_yield": 95,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "HAUNTER"
            }
        ]
    },
    HAUNTER: {
        "id": 58,
        "nat_dex_id": 93,
        "species": "haunter",
        "types": [
            TYPES.GHOST,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 115,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 1.6,
        "weight": 0.1,
        "base_exp_yield": 126,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE",
                "value": null,
                "species": "GENGAR"
            }
        ]
    },
    GENGAR: {
        "id": 59,
        "nat_dex_id": 94,
        "species": "gengar",
        "types": [
            TYPES.GHOST,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 130,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 110
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 40.5,
        "base_exp_yield": 190,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    UNOWN: {
        "id": 60,
        "nat_dex_id": 201,
        "species": "unown",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 48,
            [STATS.ATTACK]: 72,
            [STATS.DEFENSE]: 48,
            [STATS.SPECIAL_ATTACK]: 72,
            [STATS.SPECIAL_DEFENSE]: 48,
            [STATS.SPEED]: 48
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 5,
        "base_exp_yield": 61,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 225,
        "base_egg_steps": 10240,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ONIX: {
        "id": 61,
        "nat_dex_id": 95,
        "species": "onix",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 160,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 8.8,
        "weight": 210,
        "base_exp_yield": 108,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE_ITEM",
                "value": "METAL_COAT",
                "species": "LANTURN"
            }
        ]
    },
    STEELIX: {
        "id": 62,
        "nat_dex_id": 208,
        "species": "steelix",
        "types": [
            TYPES.STEEL,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 200,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 9.2,
        "weight": 400,
        "base_exp_yield": 196,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 25,
        "base_egg_steps": 6400,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    BELLSPROUT: {
        "id": 63,
        "nat_dex_id": 69,
        "species": "bellsprout",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 4,
        "base_exp_yield": 84,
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
                "species": "WEEPINBELL"
            }
        ]
    },
    WEEPINBELL: {
        "id": 64,
        "nat_dex_id": 70,
        "species": "weepinbell",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 6.4,
        "base_exp_yield": 151,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "",
                "value": null,
                "species": "VICTREEBEL"
            }
        ]
    },
    VICTREEBEL: {
        "id": 65,
        "nat_dex_id": 71,
        "species": "victreebel",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.7,
        "weight": 15.5,
        "base_exp_yield": 191,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HOPPIP: {
        "id": 66,
        "nat_dex_id": 187,
        "species": "hoppip",
        "types": [
            TYPES.GRASS,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 0.5,
        "base_exp_yield": 74,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 5120,
        "egg_groups": [
            "fairy",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "18",
                "species": "SKIPLOOM"
            }
        ]
    },
    SKIPLOOM: {
        "id": 67,
        "nat_dex_id": 188,
        "species": "skiploom",
        "types": [
            TYPES.GRASS,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 1,
        "base_exp_yield": 136,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "fairy",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "27",
                "species": "JUMPLUFF"
            }
        ]
    },
    JUMPLUFF: {
        "id": 68,
        "nat_dex_id": 189,
        "species": "jumpluff",
        "types": [
            TYPES.GRASS,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 110
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 3,
        "base_exp_yield": 176,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "fairy",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PARAS: {
        "id": 69,
        "nat_dex_id": 46,
        "species": "paras",
        "types": [
            TYPES.BUG,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 25
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 5.4,
        "base_exp_yield": 70,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "24",
                "species": "PARASECT"
            }
        ]
    },
    PARASECT: {
        "id": 70,
        "nat_dex_id": 47,
        "species": "parasect",
        "types": [
            TYPES.BUG,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 29.5,
        "base_exp_yield": 128,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    POLIWAG: {
        "id": 71,
        "nat_dex_id": 60,
        "species": "poliwag",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 12.4,
        "base_exp_yield": 77,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 255,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "POLIWHIRL"
            }
        ]
    },
    POLIWHIRL: {
        "id": 72,
        "nat_dex_id": 61,
        "species": "poliwhirl",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 20,
        "base_exp_yield": 131,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "WATER_STONE",
                "species": "POLIWRATH"
            },
            {
                "type": "TRADE_ITEM",
                "value": "KINGS_ROCK",
                "species": "SKARMORY"
            }
        ]
    },
    POLIWRATH: {
        "id": 73,
        "nat_dex_id": 62,
        "species": "poliwrath",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 54,
        "base_exp_yield": 185,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    POLITOED: {
        "id": 74,
        "nat_dex_id": 186,
        "species": "politoed",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 33.9,
        "base_exp_yield": 185,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MAGIKARP: {
        "id": 75,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 10,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 15,
            [STATS.SPECIAL_DEFENSE]: 20,
            [STATS.SPEED]: 80
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "20",
                "species": "GYARADOS"
            }
        ]
    },
    GYARADOS: {
        "id": 76,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 79,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 81
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": []
    },
    GOLDEEN: {
        "id": 77,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 67,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 63
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "33",
                "species": "SEAKING"
            }
        ]
    },
    SEAKING: {
        "id": 78,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 92,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 68
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": []
    },
    SLOWPOKE: {
        "id": 79,
        "nat_dex_id": 79,
        "species": "slowpoke",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 15
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 36,
        "base_exp_yield": 99,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "37",
                "species": "SLOWBRO"
            },
            {
                "type": "TRADE_ITEM",
                "value": "KINGS_ROCK",
                "species": "DODRIO"
            }
        ]
    },
    SLOWBRO: {
        "id": 80,
        "nat_dex_id": 80,
        "species": "slowbro",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 110,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 1.6,
        "weight": 78.5,
        "base_exp_yield": 164,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 70,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SLOWKING: {
        "id": 81,
        "nat_dex_id": 199,
        "species": "slowking",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 2,
        "weight": 79.5,
        "base_exp_yield": 164,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 70,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ODDISH: {
        "id": 82,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 30
        },
        "color": "",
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
        "id": 83,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 40
        },
        "color": "",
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
                "species": "KABUTO"
            }
        ]
    },
    VILEPLUME: {
        "id": 84,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 50
        },
        "color": "",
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
    BELLOSSOM: {
        "id": 85,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 50
        },
        "color": "",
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
    DROWZEE: {
        "id": 86,
        "nat_dex_id": 96,
        "species": "drowzee",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 48,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 43,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 42
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 32.4,
        "base_exp_yield": 102,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "26",
                "species": "HYPNO"
            }
        ]
    },
    HYPNO: {
        "id": 87,
        "nat_dex_id": 97,
        "species": "hypno",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 85,
            [STATS.ATTACK]: 73,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 73,
            [STATS.SPECIAL_DEFENSE]: 115,
            [STATS.SPEED]: 67
        },
        "color": "",
        "happiness": 70,
        "height": 1.6,
        "weight": 75.6,
        "base_exp_yield": 165,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ABRA: {
        "id": 88,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 25,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 90
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "KADABRA"
            }
        ]
    },
    KADABRA: {
        "id": 89,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 120,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 105
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE",
                "value": null,
                "species": "ALAKAZAM"
            }
        ]
    },
    ALAKAZAM: {
        "id": 90,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 135,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 120
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": []
    },
    DITTO: {
        "id": 91,
        "nat_dex_id": 132,
        "species": "ditto",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 48,
            [STATS.ATTACK]: 48,
            [STATS.DEFENSE]: 48,
            [STATS.SPECIAL_ATTACK]: 48,
            [STATS.SPECIAL_DEFENSE]: 48,
            [STATS.SPEED]: 48
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 4,
        "base_exp_yield": 61,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 35,
        "base_egg_steps": 5120,
        "egg_groups": [
            "ditto"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PINECO: {
        "id": 92,
        "nat_dex_id": 204,
        "species": "pineco",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 15
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 7.2,
        "base_exp_yield": 60,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "31",
                "species": "FORRETRESS"
            }
        ]
    },
    FORRETRESS: {
        "id": 93,
        "nat_dex_id": 205,
        "species": "forretress",
        "types": [
            TYPES.BUG,
            TYPES.STEEL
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 140,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 125.8,
        "base_exp_yield": 118,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    NIDORAN_F: {
        "id": 94,
        "nat_dex_id": 29,
        "species": "nidoran (f)",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 47,
            [STATS.DEFENSE]: 52,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 41
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 7,
        "base_exp_yield": 59,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 235,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "NIDORINA"
            }
        ]
    },
    NIDORINA: {
        "id": 95,
        "nat_dex_id": 30,
        "species": "nidorina",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 62,
            [STATS.DEFENSE]: 67,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 56
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 20,
        "base_exp_yield": 117,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "MOON_STONE",
                "species": "NIDOQUEEN"
            }
        ]
    },
    NIDOQUEEN: {
        "id": 96,
        "nat_dex_id": 31,
        "species": "nidoqueen",
        "types": [
            TYPES.POISON,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 82,
            [STATS.DEFENSE]: 87,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 76
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 60,
        "base_exp_yield": 194,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    NIDORAN_M: {
        "id": 97,
        "nat_dex_id": 32,
        "species": "nidoran (m)",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 46,
            [STATS.ATTACK]: 57,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 9,
        "base_exp_yield": 60,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 235,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": null,
                "species": "NIDORINO"
            }
        ]
    },
    NIDORINO: {
        "id": 98,
        "nat_dex_id": 33,
        "species": "nidorino",
        "types": [
            TYPES.POISON
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 61,
            [STATS.ATTACK]: 72,
            [STATS.DEFENSE]: 57,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 19.5,
        "base_exp_yield": 118,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "MOON_STONE",
                "species": "NIDOKING"
            }
        ]
    },
    NIDOKING: {
        "id": 99,
        "nat_dex_id": 34,
        "species": "nidoking",
        "types": [
            TYPES.POISON,
            TYPES.GROUND
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 81,
            [STATS.ATTACK]: 92,
            [STATS.DEFENSE]: 77,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 62,
        "base_exp_yield": 195,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    YANMA: {
        "id": 100,
        "nat_dex_id": 193,
        "species": "yanma",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 38,
        "base_exp_yield": 147,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SUNKERN: {
        "id": 101,
        "nat_dex_id": 191,
        "species": "sunkern",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 1.8,
        "base_exp_yield": 52,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 235,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "SUN_STONE",
                "species": "SUNFLORA"
            }
        ]
    },
    SUNFLORA: {
        "id": 102,
        "nat_dex_id": 192,
        "species": "sunflora",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 8.5,
        "base_exp_yield": 146,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    EXEGGCUTE: {
        "id": 103,
        "nat_dex_id": 102,
        "species": "exeggcute",
        "types": [
            TYPES.GRASS,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 2.5,
        "base_exp_yield": 98,
        "growth": GROWTH.SLOW,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "EXEGGUTOR"
            }
        ]
    },
    EXEGGUTOR: {
        "id": 104,
        "nat_dex_id": 103,
        "species": "exeggutor",
        "types": [
            TYPES.GRASS,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 125,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 2,
        "weight": 120,
        "base_exp_yield": 212,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SUDOWOODO: {
        "id": 105,
        "nat_dex_id": 185,
        "species": "sudowoodo",
        "types": [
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 115,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 38,
        "base_exp_yield": 135,
        "growth": GROWTH.MEDIUIM_FAST,
        "capture_rate": 65,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    WOBBUFFET: {
        "id": 106,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 190,
            [STATS.ATTACK]: 33,
            [STATS.DEFENSE]: 58,
            [STATS.SPECIAL_ATTACK]: 33,
            [STATS.SPECIAL_DEFENSE]: 58,
            [STATS.SPEED]: 33
        },
        "color": "",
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
    VENONAT: {
        "id": 107,
        "nat_dex_id": 48,
        "species": "venonat",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 30,
        "base_exp_yield": 75,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "31",
                "species": "VENOMOTH"
            }
        ]
    },
    VENOMOTH: {
        "id": 108,
        "nat_dex_id": 49,
        "species": "venomoth",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 12.5,
        "base_exp_yield": 138,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SCYTHER: {
        "id": 109,
        "nat_dex_id": 123,
        "species": "scyther",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 105
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 56,
        "base_exp_yield": 187,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE_ITEM",
                "value": "METAL_COAT",
                "species": "DODUO"
            }
        ]
    },
    SCIZOR: {
        "id": 110,
        "nat_dex_id": 212,
        "species": "scizor",
        "types": [
            TYPES.BUG,
            TYPES.STEEL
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 1.8,
        "weight": 118,
        "base_exp_yield": 200,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 25,
        "base_egg_steps": 6400,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PINSIR: {
        "id": 111,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 85
        },
        "color": "",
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
    HERACROSS: {
        "id": 112,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 125,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 85
        },
        "color": "",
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
    KOFFING: {
        "id": 113,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 35
        },
        "color": "",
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
        "id": 114,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 60
        },
        "color": "",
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
    GRIMER: {
        "id": 115,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 25
        },
        "color": "",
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
        "id": 116,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 105,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 50
        },
        "color": "",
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
    MAGNEMITE: {
        "id": 117,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 25,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 45
        },
        "color": "",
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
        "id": 118,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 120,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": "",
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
    VOLTORB: {
        "id": 119,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 100
        },
        "color": "",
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
        "id": 120,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 140
        },
        "color": "",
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
    AIPOM: {
        "id": 121,
        "nat_dex_id": 190,
        "species": "aipom",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 11.5,
        "base_exp_yield": 94,
        "growth": GROWTH.FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SNUBBULL: {
        "id": 122,
        "nat_dex_id": 209,
        "species": "snubbull",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 7.8,
        "base_exp_yield": 63,
        "growth": GROWTH.FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field",
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "23",
                "species": "GRANBULL"
            }
        ]
    },
    GRANBULL: {
        "id": 123,
        "nat_dex_id": 210,
        "species": "granbull",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 48.7,
        "base_exp_yield": 178,
        "growth": GROWTH.FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field",
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    VULPIX: {
        "id": 124,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 38,
            [STATS.ATTACK]: 41,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 65
        },
        "color": "",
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
        "id": 125,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 73,
            [STATS.ATTACK]: 76,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 81,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 100
        },
        "color": "",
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
    GROWLITHE: {
        "id": 126,
        "nat_dex_id": 58,
        "species": "growlithe",
        "types": [
            TYPES.FIRE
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 19,
        "base_exp_yield": 91,
        "growth": GROWTH.SLOW,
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
                "species": "ARCANINE"
            }
        ]
    },
    ARCANINE: {
        "id": 127,
        "nat_dex_id": 59,
        "species": "arcanine",
        "types": [
            TYPES.FIRE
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 1.9,
        "weight": 155,
        "base_exp_yield": 213,
        "growth": GROWTH.SLOW,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    STANTLER: {
        "id": 128,
        "nat_dex_id": 234,
        "species": "stantler",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 73,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 62,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 71.2,
        "base_exp_yield": 165,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MARILL: {
        "id": 129,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 40
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": [
            {
                "type": "FRIENDSHIP",
                "value": null,
                "species": "AZUMARILL"
            }
        ]
    },
    AZUMARILL: {
        "id": 130,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 50
        },
        "color": "",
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
        "effort_yield": [],
        "evolutions": []
    },
    DIGLETT: {
        "id": 131,
        "nat_dex_id": 50,
        "species": "diglett",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 10,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 25,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 0.2,
        "weight": 0.8,
        "base_exp_yield": 81,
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
                "value": "26",
                "species": "DUGTRIO"
            }
        ]
    },
    DUGTRIO: {
        "id": 132,
        "nat_dex_id": 51,
        "species": "dugtrio",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 120
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 33.3,
        "base_exp_yield": 153,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 50,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MANKEY: {
        "id": 133,
        "nat_dex_id": 56,
        "species": "mankey",
        "types": [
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 28,
        "base_exp_yield": 74,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "28",
                "species": "PRIMEAPE"
            }
        ]
    },
    PRIMEAPE: {
        "id": 134,
        "nat_dex_id": 57,
        "species": "primeape",
        "types": [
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 32,
        "base_exp_yield": 149,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MEOWTH: {
        "id": 135,
        "nat_dex_id": 52,
        "species": "meowth",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 4.2,
        "base_exp_yield": 69,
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
                "value": "28",
                "species": "PERSIAN"
            }
        ]
    },
    PERSIAN: {
        "id": 136,
        "nat_dex_id": 53,
        "species": "persian",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 115
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 32,
        "base_exp_yield": 148,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 90,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PSYDUCK: {
        "id": 137,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 52,
            [STATS.DEFENSE]: 48,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 55
        },
        "color": "",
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
        "id": 138,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 82,
            [STATS.DEFENSE]: 78,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 85
        },
        "color": "",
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
    MACHOP: {
        "id": 139,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 35
        },
        "color": "",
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
        "id": 140,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 45
        },
        "color": "",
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
        "id": 141,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 55
        },
        "color": "",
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
    TYROGUE: {
        "id": 142,
        "nat_dex_id": 236,
        "species": "tyrogue",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 35,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 21,
        "base_exp_yield": 91,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 6400,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL_ATK_GT_DEF",
                "value": null,
                "species": "HITMONLEE"
            },
            {
                "type": "LEVEL_ATK_EQ_DEF",
                "value": null,
                "species": "HITMONTOP"
            },
            {
                "type": "LEVEL_ATK_LT_DEF",
                "value": null,
                "species": "HITMONCHAN"
            }
        ]
    },
    HITMONLEE: {
        "id": 143,
        "nat_dex_id": 106,
        "species": "hitmonlee",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 53,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 87
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 49.8,
        "base_exp_yield": 139,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HITMONCHAN: {
        "id": 144,
        "nat_dex_id": 107,
        "species": "hitmonchan",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 79,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 76
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 50.2,
        "base_exp_yield": 140,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HITMONTOP: {
        "id": 145,
        "nat_dex_id": 237,
        "species": "hitmontop",
        "types": [
            TYPES.FIGHTING
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 48,
        "base_exp_yield": 138,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    GIRAFARIG: {
        "id": 146,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 85
        },
        "color": "",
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
    TAUROS: {
        "id": 147,
        "nat_dex_id": 128,
        "species": "tauros",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.MALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 110
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 88.4,
        "base_exp_yield": 211,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MILTANK: {
        "id": 148,
        "nat_dex_id": 241,
        "species": "miltank",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 105,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 75.5,
        "base_exp_yield": 200,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MAGBY: {
        "id": 149,
        "nat_dex_id": 240,
        "species": "magby",
        "types": [
            TYPES.FIRE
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 37,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 83
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 21.4,
        "base_exp_yield": 117,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "GOLEM"
            }
        ]
    },
    MAGMAR: {
        "id": 150,
        "nat_dex_id": 126,
        "species": "magmar",
        "types": [
            TYPES.FIRE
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 57,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 93
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 44.5,
        "base_exp_yield": 167,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SMOOCHUM: {
        "id": 151,
        "nat_dex_id": 238,
        "species": "smoochum",
        "types": [
            TYPES.ICE,
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 30,
            [STATS.DEFENSE]: 15,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 6,
        "base_exp_yield": 87,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "GOLBAT"
            }
        ]
    },
    JYNX: {
        "id": 152,
        "nat_dex_id": 124,
        "species": "jynx",
        "types": [
            TYPES.ICE,
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 115,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 1.4,
        "weight": 40.6,
        "base_exp_yield": 137,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ELEKID: {
        "id": 153,
        "nat_dex_id": 239,
        "species": "elekid",
        "types": [
            TYPES.ELECTRIC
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 63,
            [STATS.DEFENSE]: 37,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 23.5,
        "base_exp_yield": 106,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "31",
                "species": "CLEFFA"
            }
        ]
    },
    ELECTABUZZ: {
        "id": 154,
        "nat_dex_id": 125,
        "species": "electabuzz",
        "types": [
            TYPES.ELECTRIC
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 83,
            [STATS.DEFENSE]: 57,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 105
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 30,
        "base_exp_yield": 156,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MRMIME: {
        "id": 155,
        "nat_dex_id": 122,
        "species": "mr. mime",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 120,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 54.5,
        "base_exp_yield": 136,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "human_like"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SMEARGLE: {
        "id": 156,
        "nat_dex_id": 235,
        "species": "smeargle",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 20,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 20,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 75
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 58,
        "base_exp_yield": 106,
        "growth": GROWTH.FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    FARFETCHD: {
        "id": 157,
        "nat_dex_id": 83,
        "species": "farfetchd",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 52,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 58,
            [STATS.SPECIAL_DEFENSE]: 62,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 15,
        "base_exp_yield": 94,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "flying",
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    NATU: {
        "id": 158,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 70
        },
        "color": "",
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
        "id": 159,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 95
        },
        "color": "",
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
    QWILFISH: {
        "id": 160,
        "nat_dex_id": 211,
        "species": "qwilfish",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 3.9,
        "base_exp_yield": 100,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_2"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    TENTACOOL: {
        "id": 161,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 70
        },
        "color": "",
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
        "id": 162,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 120,
            [STATS.SPEED]: 100
        },
        "color": "",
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
    KRABBY: {
        "id": 163,
        "nat_dex_id": 98,
        "species": "krabby",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 25,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 6.5,
        "base_exp_yield": 115,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 225,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "28",
                "species": "KINGLER"
            }
        ]
    },
    KINGLER: {
        "id": 164,
        "nat_dex_id": 99,
        "species": "kingler",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 115,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 75
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 60,
        "base_exp_yield": 206,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SHUCKLE: {
        "id": 165,
        "nat_dex_id": 213,
        "species": "shuckle",
        "types": [
            TYPES.BUG,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 20,
            [STATS.ATTACK]: 10,
            [STATS.DEFENSE]: 230,
            [STATS.SPECIAL_ATTACK]: 10,
            [STATS.SPECIAL_DEFENSE]: 230,
            [STATS.SPEED]: 5
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 20.5,
        "base_exp_yield": 80,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    STARYU: {
        "id": 166,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 85
        },
        "color": "",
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
        "id": 167,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 115
        },
        "color": "",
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
    SHELLDER: {
        "id": 168,
        "nat_dex_id": 90,
        "species": "shellder",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 4,
        "base_exp_yield": 97,
        "growth": GROWTH.SLOW,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "WATER_STONE",
                "species": "CLOYSTER"
            }
        ]
    },
    CLOYSTER: {
        "id": 169,
        "nat_dex_id": 91,
        "species": "cloyster",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 180,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.5,
        "weight": 132.5,
        "base_exp_yield": 203,
        "growth": GROWTH.SLOW,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CORSOLA: {
        "id": 170,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 35
        },
        "color": "",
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
    REMORAID: {
        "id": 171,
        "nat_dex_id": 223,
        "species": "remoraid",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 35,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 12,
        "base_exp_yield": 78,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "water_2"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "25",
                "species": "OCTILLERY"
            }
        ]
    },
    OCTILLERY: {
        "id": 172,
        "nat_dex_id": 224,
        "species": "octillery",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 28.5,
        "base_exp_yield": 164,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_2",
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CHINCHOU: {
        "id": 173,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 38,
            [STATS.DEFENSE]: 38,
            [STATS.SPECIAL_ATTACK]: 56,
            [STATS.SPECIAL_DEFENSE]: 56,
            [STATS.SPEED]: 67
        },
        "color": "",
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
        "id": 174,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 125,
            [STATS.ATTACK]: 58,
            [STATS.DEFENSE]: 58,
            [STATS.SPECIAL_ATTACK]: 76,
            [STATS.SPECIAL_DEFENSE]: 76,
            [STATS.SPEED]: 67
        },
        "color": "",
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
    SEEL: {
        "id": 175,
        "nat_dex_id": 86,
        "species": "seel",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 45,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 90,
        "base_exp_yield": 100,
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
                "value": "34",
                "species": "DEWGONG"
            }
        ]
    },
    DEWGONG: {
        "id": 176,
        "nat_dex_id": 87,
        "species": "dewgong",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 70,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 1.7,
        "weight": 120,
        "base_exp_yield": 176,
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
    LICKITUNG: {
        "id": 177,
        "nat_dex_id": 108,
        "species": "lickitung",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 1.2,
        "weight": 65.5,
        "base_exp_yield": 127,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    TANGELA: {
        "id": 178,
        "nat_dex_id": 114,
        "species": "tangela",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 115,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 35,
        "base_exp_yield": 166,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    EEVEE: {
        "id": 179,
        "nat_dex_id": 133,
        "species": "eevee",
        "types": [
            TYPES.NORMAL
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 0.3,
        "weight": 6.5,
        "base_exp_yield": 92,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "ITEM",
                "value": "WATER_STONE",
                "species": "VAPOREON"
            },
            {
                "type": "ITEM",
                "value": "THUNDER_STONE",
                "species": "JOLTEON"
            },
            {
                "type": "ITEM",
                "value": "FIRE_STONE",
                "species": "FLAREON"
            },
            {
                "type": "FRIENDSHIP_DAY",
                "value": null,
                "species": "ESPEON"
            },
            {
                "type": "FRIENDSHIP_NIGHT",
                "value": null,
                "species": "UMBREON"
            }
        ]
    },
    VAPOREON: {
        "id": 180,
        "nat_dex_id": 134,
        "species": "vaporeon",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 130,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 29,
        "base_exp_yield": 196,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    JOLTEON: {
        "id": 181,
        "nat_dex_id": 135,
        "species": "jolteon",
        "types": [
            TYPES.ELECTRIC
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 130
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 24.5,
        "base_exp_yield": 197,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    FLAREON: {
        "id": 182,
        "nat_dex_id": 136,
        "species": "flareon",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 25,
        "base_exp_yield": 198,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ESPEON: {
        "id": 183,
        "nat_dex_id": 196,
        "species": "espeon",
        "types": [
            TYPES.PSYCHIC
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 130,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 110
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 26.5,
        "base_exp_yield": 197,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    UMBREON: {
        "id": 184,
        "nat_dex_id": 197,
        "species": "umbreon",
        "types": [
            TYPES.DARK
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 95,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 110,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 130,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 35,
        "height": 1,
        "weight": 27,
        "base_exp_yield": 197,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HORSEA: {
        "id": 185,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 25,
            [STATS.SPEED]: 60
        },
        "color": "",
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
        "id": 186,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 65,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 85
        },
        "color": "",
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
                "species": "KINGDRA"
            }
        ]
    },
    KINGDRA: {
        "id": 187,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 85
        },
        "color": "",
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
    GLIGAR: {
        "id": 188,
        "nat_dex_id": 207,
        "species": "gligar",
        "types": [
            TYPES.GROUND,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 105,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 64.8,
        "base_exp_yield": 108,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "bug"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    DELIBIRD: {
        "id": 189,
        "nat_dex_id": 225,
        "species": "delibird",
        "types": [
            TYPES.ICE,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 55,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 75
        },
        "color": "",
        "happiness": 70,
        "height": 0.9,
        "weight": 16,
        "base_exp_yield": 183,
        "growth": GROWTH.FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "water_1",
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SWINUB: {
        "id": 190,
        "nat_dex_id": 220,
        "species": "swinub",
        "types": [
            TYPES.ICE,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 6.5,
        "base_exp_yield": 78,
        "growth": GROWTH.SLOW,
        "capture_rate": 225,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "33",
                "species": "PILOSWINE"
            }
        ]
    },
    PILOSWINE: {
        "id": 191,
        "nat_dex_id": 221,
        "species": "piloswine",
        "types": [
            TYPES.ICE,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 55.8,
        "base_exp_yield": 160,
        "growth": GROWTH.SLOW,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    TEDDIURSA: {
        "id": 192,
        "nat_dex_id": 216,
        "species": "teddiursa",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 8.8,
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
                "value": "30",
                "species": "URSARING"
            }
        ]
    },
    URSARING: {
        "id": 193,
        "nat_dex_id": 217,
        "species": "ursaring",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 1.8,
        "weight": 125.8,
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
    PHANPY: {
        "id": 194,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 40
        },
        "color": "",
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
        "id": 195,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 120,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 50
        },
        "color": "",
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
    MANTINE: {
        "id": 196,
        "nat_dex_id": 226,
        "species": "mantine",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 140,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 70,
        "height": 2.1,
        "weight": 220,
        "base_exp_yield": 168,
        "growth": GROWTH.SLOW,
        "capture_rate": 25,
        "base_egg_steps": 6400,
        "egg_groups": [
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SKARMORY: {
        "id": 197,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 140,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": "",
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
    DODUO: {
        "id": 198,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 35,
            [STATS.SPEED]: 75
        },
        "color": "",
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
        "id": 199,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 60,
            [STATS.SPEED]: 100
        },
        "color": "",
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
    PONYTA: {
        "id": 200,
        "nat_dex_id": 77,
        "species": "ponyta",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 30,
        "base_exp_yield": 152,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "RAPIDASH"
            }
        ]
    },
    RAPIDASH: {
        "id": 201,
        "nat_dex_id": 78,
        "species": "rapidash",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 105
        },
        "color": "",
        "happiness": 70,
        "height": 1.7,
        "weight": 95,
        "base_exp_yield": 192,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CUBONE: {
        "id": 202,
        "nat_dex_id": 104,
        "species": "cubone",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 6.5,
        "base_exp_yield": 87,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 190,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "28",
                "species": "MAROWAK"
            }
        ]
    },
    MAROWAK: {
        "id": 203,
        "nat_dex_id": 105,
        "species": "marowak",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 110,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 45,
        "base_exp_yield": 124,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 75,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    KANGASKHAN: {
        "id": 204,
        "nat_dex_id": 115,
        "species": "kangaskhan",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 105,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 40,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 70,
        "height": 2.2,
        "weight": 80,
        "base_exp_yield": 175,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    RHYHORN: {
        "id": 205,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 30,
            [STATS.SPECIAL_DEFENSE]: 30,
            [STATS.SPEED]: 25
        },
        "color": "",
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
        "id": 206,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 105,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 40
        },
        "color": "",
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
    MURKROW: {
        "id": 207,
        "nat_dex_id": 198,
        "species": "murkrow",
        "types": [
            TYPES.DARK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 42,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 42,
            [STATS.SPEED]: 91
        },
        "color": "",
        "happiness": 35,
        "height": 0.5,
        "weight": 2.1,
        "base_exp_yield": 107,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 30,
        "base_egg_steps": 5120,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    HOUNDOUR: {
        "id": 208,
        "nat_dex_id": 228,
        "species": "houndour",
        "types": [
            TYPES.DARK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 30,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 35,
        "height": 0.6,
        "weight": 10.8,
        "base_exp_yield": 114,
        "growth": GROWTH.SLOW,
        "capture_rate": 120,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "24",
                "species": "HOUNDOOM"
            }
        ]
    },
    HOUNDOOM: {
        "id": 209,
        "nat_dex_id": 229,
        "species": "houndoom",
        "types": [
            TYPES.DARK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 75,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 95
        },
        "color": "",
        "happiness": 35,
        "height": 1.4,
        "weight": 35,
        "base_exp_yield": 204,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SLUGMA: {
        "id": 210,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 40,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 40,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 40,
            [STATS.SPEED]: 20
        },
        "color": "",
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
        "id": 211,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 50,
            [STATS.DEFENSE]: 120,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 30
        },
        "color": "",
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
    SNEASEL: {
        "id": 212,
        "nat_dex_id": 215,
        "species": "sneasel",
        "types": [
            TYPES.DARK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 55,
            [STATS.ATTACK]: 95,
            [STATS.DEFENSE]: 55,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 115
        },
        "color": "",
        "happiness": 35,
        "height": 0.9,
        "weight": 28,
        "base_exp_yield": 132,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 60,
        "base_egg_steps": 5120,
        "egg_groups": [
            "field"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    MISDREAVUS: {
        "id": 213,
        "nat_dex_id": 200,
        "species": "misdreavus",
        "types": [
            TYPES.GHOST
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 60,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 35,
        "height": 0.7,
        "weight": 1,
        "base_exp_yield": 147,
        "growth": GROWTH.FAST,
        "capture_rate": 45,
        "base_egg_steps": 6400,
        "egg_groups": [
            "amorphous"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    PORYGON: {
        "id": 214,
        "nat_dex_id": 137,
        "species": "porygon",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 65,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 40
        },
        "color": "",
        "happiness": 70,
        "height": 0.8,
        "weight": 36.5,
        "base_exp_yield": 130,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "TRADE_ITEM",
                "value": "UPGRADE",
                "species": "PORYGON2"
            }
        ]
    },
    PORYGON2: {
        "id": 215,
        "nat_dex_id": 233,
        "species": "porygon2",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 85,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 105,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 32.5,
        "base_exp_yield": 180,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "mineral"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CHANSEY: {
        "id": 216,
        "nat_dex_id": 113,
        "species": "chansey",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 250,
            [STATS.ATTACK]: 5,
            [STATS.DEFENSE]: 5,
            [STATS.SPECIAL_ATTACK]: 35,
            [STATS.SPECIAL_DEFENSE]: 105,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 140,
        "height": 1.1,
        "weight": 34.6,
        "base_exp_yield": 255,
        "growth": GROWTH.FAST,
        "capture_rate": 30,
        "base_egg_steps": 10240,
        "egg_groups": [
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    BLISSEY: {
        "id": 217,
        "nat_dex_id": 242,
        "species": "blissey",
        "types": [
            TYPES.NORMAL
        ],
        "gender": [
            {
                "name": GENDERS.FEMALE,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 255,
            [STATS.ATTACK]: 10,
            [STATS.DEFENSE]: 10,
            [STATS.SPECIAL_ATTACK]: 75,
            [STATS.SPECIAL_DEFENSE]: 135,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 140,
        "height": 1.5,
        "weight": 46.8,
        "base_exp_yield": 255,
        "growth": GROWTH.FAST,
        "capture_rate": 30,
        "base_egg_steps": 10240,
        "egg_groups": [
            "fairy"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    LAPRAS: {
        "id": 218,
        "nat_dex_id": 131,
        "species": "lapras",
        "types": [
            TYPES.WATER,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 130,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 95,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 2.5,
        "weight": 220,
        "base_exp_yield": 219,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    OMANYTE: {
        "id": 219,
        "nat_dex_id": 138,
        "species": "omanyte",
        "types": [
            TYPES.ROCK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 35,
            [STATS.ATTACK]: 40,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 55,
            [STATS.SPEED]: 35
        },
        "color": "",
        "happiness": 70,
        "height": 0.4,
        "weight": 7.5,
        "base_exp_yield": 120,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 7680,
        "egg_groups": [
            "water_1",
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "OMASTAR"
            }
        ]
    },
    OMASTAR: {
        "id": 220,
        "nat_dex_id": 139,
        "species": "omastar",
        "types": [
            TYPES.ROCK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 60,
            [STATS.DEFENSE]: 125,
            [STATS.SPECIAL_ATTACK]: 115,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 35,
        "base_exp_yield": 199,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 7680,
        "egg_groups": [
            "water_1",
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    KABUTO: {
        "id": 221,
        "nat_dex_id": 140,
        "species": "kabuto",
        "types": [
            TYPES.ROCK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 30,
            [STATS.ATTACK]: 80,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 55,
            [STATS.SPECIAL_DEFENSE]: 45,
            [STATS.SPEED]: 55
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 11.5,
        "base_exp_yield": 119,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 7680,
        "egg_groups": [
            "water_1",
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "40",
                "species": "KABUTOPS"
            }
        ]
    },
    KABUTOPS: {
        "id": 222,
        "nat_dex_id": 141,
        "species": "kabutops",
        "types": [
            TYPES.ROCK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 115,
            [STATS.DEFENSE]: 105,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 1.3,
        "weight": 40.5,
        "base_exp_yield": 201,
        "growth": GROWTH.MEDIUM_FAST,
        "capture_rate": 45,
        "base_egg_steps": 7680,
        "egg_groups": [
            "water_1",
            "water_3"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    AERODACTYL: {
        "id": 223,
        "nat_dex_id": 142,
        "species": "aerodactyl",
        "types": [
            TYPES.ROCK,
            TYPES.FLYING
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 105,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 130
        },
        "color": "",
        "happiness": 70,
        "height": 1.8,
        "weight": 59,
        "base_exp_yield": 202,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 8960,
        "egg_groups": [
            "flying"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SNORLAX: {
        "id": 224,
        "nat_dex_id": 143,
        "species": "snorlax",
        "types": [
            TYPES.NORMAL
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 160,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 110,
            [STATS.SPEED]: 30
        },
        "color": "",
        "happiness": 70,
        "height": 2.1,
        "weight": 460,
        "base_exp_yield": 154,
        "growth": GROWTH.SLOW,
        "capture_rate": 25,
        "base_egg_steps": 10240,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    BULBASAUR: {
        "id": 225,
        "nat_dex_id": 1,
        "species": "bulbasaur",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 45,
            [STATS.ATTACK]: 49,
            [STATS.DEFENSE]: 49,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 45
        },
        "color": "",
        "happiness": 70,
        "height": 0.7,
        "weight": 6.9,
        "base_exp_yield": 64,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "IVYSAUR"
            }
        ]
    },
    IVYSAUR: {
        "id": 226,
        "nat_dex_id": 2,
        "species": "ivysaur",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 60,
            [STATS.ATTACK]: 62,
            [STATS.DEFENSE]: 63,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 60
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 13,
        "base_exp_yield": 141,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "32",
                "species": "VENUSAUR"
            }
        ]
    },
    VENUSAUR: {
        "id": 227,
        "nat_dex_id": 3,
        "species": "venusaur",
        "types": [
            TYPES.GRASS,
            TYPES.POISON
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 80,
            [STATS.ATTACK]: 82,
            [STATS.DEFENSE]: 83,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 2,
        "weight": 100,
        "base_exp_yield": 208,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "grass"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    CHARMANDER: {
        "id": 228,
        "nat_dex_id": 4,
        "species": "charmander",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 39,
            [STATS.ATTACK]: 52,
            [STATS.DEFENSE]: 43,
            [STATS.SPECIAL_ATTACK]: 60,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 65
        },
        "color": "",
        "happiness": 70,
        "height": 0.6,
        "weight": 8.5,
        "base_exp_yield": 65,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "CHARMELEON"
            }
        ]
    },
    CHARMELEON: {
        "id": 229,
        "nat_dex_id": 5,
        "species": "charmeleon",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 58,
            [STATS.ATTACK]: 64,
            [STATS.DEFENSE]: 58,
            [STATS.SPECIAL_ATTACK]: 80,
            [STATS.SPECIAL_DEFENSE]: 65,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 70,
        "height": 1.1,
        "weight": 19,
        "base_exp_yield": 142,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "CHARIZARD"
            }
        ]
    },
    CHARIZARD: {
        "id": 230,
        "nat_dex_id": 6,
        "species": "charizard",
        "types": [
            TYPES.FIRE,
            TYPES.FLYING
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 78,
            [STATS.ATTACK]: 84,
            [STATS.DEFENSE]: 78,
            [STATS.SPECIAL_ATTACK]: 109,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 70,
        "height": 1.7,
        "weight": 90.5,
        "base_exp_yield": 209,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    SQUIRTLE: {
        "id": 231,
        "nat_dex_id": 7,
        "species": "squirtle",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 44,
            [STATS.ATTACK]: 48,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 64,
            [STATS.SPEED]: 43
        },
        "color": "",
        "happiness": 70,
        "height": 0.5,
        "weight": 9,
        "base_exp_yield": 66,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "16",
                "species": "WARTORTLE"
            }
        ]
    },
    WARTORTLE: {
        "id": 232,
        "nat_dex_id": 8,
        "species": "wartortle",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 59,
            [STATS.ATTACK]: 63,
            [STATS.DEFENSE]: 80,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 80,
            [STATS.SPEED]: 58
        },
        "color": "",
        "happiness": 70,
        "height": 1,
        "weight": 22.5,
        "base_exp_yield": 143,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "36",
                "species": "BLASTOISE"
            }
        ]
    },
    BLASTOISE: {
        "id": 233,
        "nat_dex_id": 9,
        "species": "blastoise",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 79,
            [STATS.ATTACK]: 83,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 85,
            [STATS.SPECIAL_DEFENSE]: 105,
            [STATS.SPEED]: 78
        },
        "color": "",
        "happiness": 70,
        "height": 1.6,
        "weight": 85.5,
        "base_exp_yield": 210,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 5120,
        "egg_groups": [
            "monster",
            "water_1"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    ARTICUNO: {
        "id": 234,
        "nat_dex_id": 144,
        "species": "articuno",
        "types": [
            TYPES.ICE,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 125,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 35,
        "height": 1.7,
        "weight": 55.4,
        "base_exp_yield": 215,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 20480,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ZAPDOS: {
        "id": 235,
        "nat_dex_id": 145,
        "species": "zapdos",
        "types": [
            TYPES.ELECTRIC,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 125,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 35,
        "height": 1.6,
        "weight": 52.6,
        "base_exp_yield": 216,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 20480,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    MOLTRES: {
        "id": 236,
        "nat_dex_id": 146,
        "species": "moltres",
        "types": [
            TYPES.FIRE,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 125,
            [STATS.SPECIAL_DEFENSE]: 85,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 35,
        "height": 2,
        "weight": 60,
        "base_exp_yield": 217,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 20480,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    RAIKOU: {
        "id": 237,
        "nat_dex_id": 243,
        "species": "raikou",
        "types": [
            TYPES.ELECTRIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 90,
            [STATS.ATTACK]: 85,
            [STATS.DEFENSE]: 75,
            [STATS.SPECIAL_ATTACK]: 115,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 115
        },
        "color": "",
        "happiness": 35,
        "height": 1.9,
        "weight": 178,
        "base_exp_yield": 216,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 20480,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    ENTEI: {
        "id": 238,
        "nat_dex_id": 244,
        "species": "entei",
        "types": [
            TYPES.FIRE
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 115,
            [STATS.ATTACK]: 115,
            [STATS.DEFENSE]: 85,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 75,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 35,
        "height": 2.1,
        "weight": 198,
        "base_exp_yield": 217,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 20480,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    SUICUNE: {
        "id": 239,
        "nat_dex_id": 245,
        "species": "suicune",
        "types": [
            TYPES.WATER
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 75,
            [STATS.DEFENSE]: 115,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 115,
            [STATS.SPEED]: 85
        },
        "color": "",
        "happiness": 35,
        "height": 2,
        "weight": 187,
        "base_exp_yield": 215,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 20480,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    DRATINI: {
        "id": 240,
        "nat_dex_id": 147,
        "species": "dratini",
        "types": [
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 41,
            [STATS.ATTACK]: 64,
            [STATS.DEFENSE]: 45,
            [STATS.SPECIAL_ATTACK]: 50,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 50
        },
        "color": "",
        "happiness": 35,
        "height": 1.8,
        "weight": 3.3,
        "base_exp_yield": 67,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "water_1",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "DRAGONAIR"
            }
        ]
    },
    DRAGONAIR: {
        "id": 241,
        "nat_dex_id": 148,
        "species": "dragonair",
        "types": [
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 61,
            [STATS.ATTACK]: 84,
            [STATS.DEFENSE]: 65,
            [STATS.SPECIAL_ATTACK]: 70,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 70
        },
        "color": "",
        "happiness": 35,
        "height": 4,
        "weight": 16.5,
        "base_exp_yield": 144,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "water_1",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "55",
                "species": "DRAGONITE"
            }
        ]
    },
    DRAGONITE: {
        "id": 242,
        "nat_dex_id": 149,
        "species": "dragonite",
        "types": [
            TYPES.DRAGON,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 91,
            [STATS.ATTACK]: 134,
            [STATS.DEFENSE]: 95,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 80
        },
        "color": "",
        "happiness": 35,
        "height": 2.2,
        "weight": 210,
        "base_exp_yield": 218,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "water_1",
            "dragon"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    LARVITAR: {
        "id": 243,
        "nat_dex_id": 246,
        "species": "larvitar",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 50,
            [STATS.ATTACK]: 64,
            [STATS.DEFENSE]: 50,
            [STATS.SPECIAL_ATTACK]: 45,
            [STATS.SPECIAL_DEFENSE]: 50,
            [STATS.SPEED]: 41
        },
        "color": "",
        "happiness": 35,
        "height": 0.6,
        "weight": 72,
        "base_exp_yield": 67,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "30",
                "species": "PUPITAR"
            }
        ]
    },
    PUPITAR: {
        "id": 244,
        "nat_dex_id": 247,
        "species": "pupitar",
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 70,
            [STATS.ATTACK]: 84,
            [STATS.DEFENSE]: 70,
            [STATS.SPECIAL_ATTACK]: 65,
            [STATS.SPECIAL_DEFENSE]: 70,
            [STATS.SPEED]: 51
        },
        "color": "",
        "happiness": 35,
        "height": 1.2,
        "weight": 152,
        "base_exp_yield": 144,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": [
            {
                "type": "LEVEL",
                "value": "55",
                "species": "TYRANITAR"
            }
        ]
    },
    TYRANITAR: {
        "id": 245,
        "nat_dex_id": 248,
        "species": "tyranitar",
        "types": [
            TYPES.ROCK,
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
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 134,
            [STATS.DEFENSE]: 110,
            [STATS.SPECIAL_ATTACK]: 95,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 61
        },
        "color": "",
        "happiness": 35,
        "height": 2,
        "weight": 202,
        "base_exp_yield": 218,
        "growth": GROWTH.SLOW,
        "capture_rate": 45,
        "base_egg_steps": 10240,
        "egg_groups": [
            "monster"
        ],
        "effort_yield": [],
        "evolutions": []
    },
    LUGIA: {
        "id": 246,
        "nat_dex_id": 249,
        "species": "lugia",
        "types": [
            TYPES.PSYCHIC,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 106,
            [STATS.ATTACK]: 90,
            [STATS.DEFENSE]: 130,
            [STATS.SPECIAL_ATTACK]: 90,
            [STATS.SPECIAL_DEFENSE]: 154,
            [STATS.SPEED]: 110
        },
        "color": "",
        "happiness": 0,
        "height": 5.2,
        "weight": 216,
        "base_exp_yield": 220,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 30720,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    HOOH: {
        "id": 247,
        "nat_dex_id": 250,
        "species": "ho-oh",
        "types": [
            TYPES.FIRE,
            TYPES.FLYING
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 106,
            [STATS.ATTACK]: 130,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 110,
            [STATS.SPECIAL_DEFENSE]: 154,
            [STATS.SPEED]: 90
        },
        "color": "",
        "happiness": 0,
        "height": 3.8,
        "weight": 199,
        "base_exp_yield": 220,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 30720,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    MEWTWO: {
        "id": 248,
        "nat_dex_id": 150,
        "species": "mewtwo",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 106,
            [STATS.ATTACK]: 110,
            [STATS.DEFENSE]: 90,
            [STATS.SPECIAL_ATTACK]: 154,
            [STATS.SPECIAL_DEFENSE]: 90,
            [STATS.SPEED]: 130
        },
        "color": "",
        "happiness": 0,
        "height": 2,
        "weight": 122,
        "base_exp_yield": 220,
        "growth": GROWTH.SLOW,
        "capture_rate": 3,
        "base_egg_steps": 30720,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    MEW: {
        "id": 249,
        "nat_dex_id": 151,
        "species": "mew",
        "types": [
            TYPES.PSYCHIC
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 100,
        "height": 0.4,
        "weight": 4,
        "base_exp_yield": 64,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 3,
        "base_egg_steps": 30720,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    },
    CELEBI: {
        "id": 250,
        "nat_dex_id": 251,
        "species": "celebi",
        "types": [
            TYPES.PSYCHIC,
            TYPES.GRASS
        ],
        "gender": [
            {
                "name": GENDERS.GENDERLESS,
                "ratio": 100
            }
        ],
        "abilities": [],
        "form": "",
        "base_stats": {
            [STATS.HP]: 100,
            [STATS.ATTACK]: 100,
            [STATS.DEFENSE]: 100,
            [STATS.SPECIAL_ATTACK]: 100,
            [STATS.SPECIAL_DEFENSE]: 100,
            [STATS.SPEED]: 100
        },
        "color": "",
        "happiness": 100,
        "height": 0.6,
        "weight": 5,
        "base_exp_yield": 64,
        "growth": GROWTH.MEDIUM_SLOW,
        "capture_rate": 45,
        "base_egg_steps": 30720,
        "egg_groups": [],
        "effort_yield": [],
        "evolutions": []
    }
}