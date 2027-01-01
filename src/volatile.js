/**
 * Volatile (battler-tag) conditions. These clear on switch-out unless Baton Passed.
 * Names follow PokeRogue's BattlerTagType where one exists.
 */
export const VOLATILE = Object.freeze({
  CONFUSED: 'CONFUSED',
  FLINCHED: 'FLINCHED',
  INFATUATED: 'INFATUATED',
  SEEDED: 'SEEDED',
  NIGHTMARE: 'NIGHTMARE',
  CURSED: 'CURSED',
  TRAPPED: 'TRAPPED',            // Mean Look / Block / Spider Web
  BOUND: 'BOUND',                // Wrap / Bind / Fire Spin / Clamp / Whirlpool / Sand Tomb
  BINDING: 'BINDING',            // Gen 1: the user of a partial-trapping move (locked in; the foe can't move)
  RECHARGING: 'RECHARGING',
  CHARGING: 'CHARGING',          // two-turn move first turn
  SEMI_INVULNERABLE: 'SEMI_INVULNERABLE', // Fly / Dig / Dive / Bounce
  RAMPAGE: 'RAMPAGE',            // Thrash / Petal Dance / Outrage
  RAGE: 'RAGE',
  BIDE: 'BIDE',
  UPROAR: 'UPROAR',
  ROLLOUT: 'ROLLOUT',
  FURY_CUTTER: 'FURY_CUTTER',    // consecutive-use counter
  SUBSTITUTE: 'SUBSTITUTE',
  PROTECTED: 'PROTECTED',
  ENDURING: 'ENDURING',
  FOCUS_ENERGY: 'FOCUS_ENERGY',
  DISABLED: 'DISABLED',
  ENCORE: 'ENCORE',
  TAUNT: 'TAUNT',
  TORMENT: 'TORMENT',
  IMPRISON: 'IMPRISON',
  PERISH_SONG: 'PERISH_SONG',
  LOCK_ON: 'LOCK_ON',            // Lock-On / Mind Reader
  FORESIGHT: 'FORESIGHT',        // Foresight / Odor Sleuth
  DESTINY_BOND: 'DESTINY_BOND',
  GRUDGE: 'GRUDGE',
  INGRAIN: 'INGRAIN',
  CHARGED: 'CHARGED',            // Charge
  DEFENSE_CURL: 'DEFENSE_CURL',
  MINIMIZED: 'MINIMIZED',
  TRANSFORMED: 'TRANSFORMED',
  MIMIC: 'MIMIC',
  CONVERSION: 'CONVERSION',
  STOCKPILE: 'STOCKPILE',
  YAWN: 'DROWSY',
  MAGIC_COAT: 'MAGIC_COAT',
  SNATCH: 'SNATCH',
  HELPING_HAND: 'HELPING_HAND',
  FOLLOW_ME: 'CENTER_OF_ATTENTION',
  MUD_SPORT: 'MUD_SPORT',
  WATER_SPORT: 'WATER_SPORT',
  FLASH_FIRE: 'FLASH_FIRE',
  TRUANT: 'TRUANT',
  LOAFING: 'LOAFING',
  MIST_GEN1: 'MIST_GEN1',
  X_ACCURACY: 'X_ACCURACY',      // Gen 1/2 X Accuracy: the user's moves skip the accuracy roll        // Gen 1 Mist is a volatile, not a side condition
  LIGHT_SCREEN_GEN1: 'LIGHT_SCREEN_GEN1',
  REFLECT_GEN1: 'REFLECT_GEN1',
  TOXIC_COUNTER: 'TOXIC_COUNTER',
  CHOICE_LOCKED: 'CHOICE_LOCKED',  // Choice Band: { moveId } while the holder keeps the band
  SLOW_START: 'SLOW_START',      // Slow Start: { turns } left with Attack and Speed halved
  ILLUSION: 'ILLUSION',          // Illusion: { species, name } the holder is disguised as
  // ─── Gen 4+ moves ─────────────────────────────────────────────────────────
  AQUA_RING: 'AQUA_RING',
  MAGNET_RISE: 'MAGNET_RISE',    // { turns }
  EMBARGO: 'EMBARGO',            // { turns }
  HEAL_BLOCK: 'HEAL_BLOCK',      // { turns }
  GASTRO_ACID: 'GASTRO_ACID',    // the ability is suppressed
  POWER_TRICK: 'POWER_TRICK',
  MIRACLE_EYE: 'MIRACLE_EYE',
  TELEKINESIS: 'TELEKINESIS',    // { turns }
  SMACKED_DOWN: 'SMACKED_DOWN',
  ROOSTING: 'ROOSTING',          // { types }: Flying type lost until the turn ends
  LASER_FOCUS: 'LASER_FOCUS',    // { turns }
  THROAT_CHOP: 'THROAT_CHOP',    // { turns }: no sound moves
  TAR_SHOT: 'TAR_SHOT',
  OCTOLOCK: 'OCTOLOCK',          // { sourceIndex }: trapped, Def and Sp. Def fall each turn
  NO_RETREAT: 'NO_RETREAT',
  POWDER: 'POWDER',
  ELECTRIFIED: 'ELECTRIFIED',
  AUTOTOMIZED: 'AUTOTOMIZED',    // { layers }: 100 kg lighter each
  BEAK_BLAST: 'BEAK_BLAST',      // heating its beak: contact burns
  SHELL_TRAP: 'SHELL_TRAP',      // { sprung }
  SKY_DROPPED: 'SKY_DROPPED',    // { sourceIndex }: held in the air, can't act
  UNBURDEN: 'UNBURDEN',          // Unburden: the holder lost its held item (Speed ×2)
  SALT_CURED: 'SALT_CURED',      // loses HP every turn, more as a Water or Steel type
  SYRUP_BOMB: 'SYRUP_BOMB',      // { turns, sourceIndex }: Speed falls every turn
  GLAIVE_RUSH: 'GLAIVE_RUSH',    // until its next move, hits on it can't miss and do double damage
  DRAGON_CHEER: 'DRAGON_CHEER',  // { stages }: critical-hit stages
});
