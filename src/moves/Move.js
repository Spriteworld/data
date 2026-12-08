/**
 * Base class for all Pokémon moves.
 *
 * Instances are built by moveLists.js from a moveTable.js row (the move's latest-generation
 * values) plus the generation's genOverrides.js entry (only the fields that differ there), e.g.
 * Gen 1 Bite is the row plus `{ type: 'NORMAL', effectChance: 10, effectThreshold: 26 }`.
 * Battle meta (target, flags, critStage, effect, effectChance, effectThreshold, priority)
 * is written by scripts/gen-moves.mjs.
 *
 * @property {number}   id
 * @property {string}   name       Lowercase move name
 * @property {string}   type       Type constant (e.g. 'FIRE')
 * @property {string}   category   'PHYSICAL' | 'SPECIAL' | 'STATUS'
 * @property {number|null} power
 * @property {number|null} accuracy  null = always hits
 * @property {number}   pp         Base max PP
 * @property {number}   gen        Generation that introduced this move
 * @property {{ minHits: number, maxHits: number, powers?: number[] }|null} multiHit
 * @property {{ chargeMessage: string, invulnerable: boolean }|null} multiTurn
 * @property {number}   priority      Priority tier; 0 is normal
 * @property {string}   target        MOVE_TARGET key (e.g. 'NEAR_OTHER', 'USER')
 * @property {string[]} flags         MOVE_FLAG keys (e.g. ['CONTACT', 'PROTECT'])
 * @property {number}   critStage     0 normal, 1 high-crit move (mechanics/crit.js maps it per gen)
 * @property {string|null} effect     Battle effect name, pokeemerald vocabulary (e.g. 'FLINCH_HIT'); null = not yet sourced
 * @property {number}   effectChance  Secondary effect chance in percent (0 = none / always applies)
 * @property {number|null} effectThreshold  Gen 1/2 only: the secondary effect applies if rand(256) < threshold
 * @property {true|false|'partial'} implemented  true = fully implemented; false = not implemented; 'partial' = partial
 * @property {string}   description  Flavour text shown in menus
 */
export default class Move {
  constructor({
    id,
    name,
    type,
    category,
    power       = null,
    accuracy    = null,
    pp,
    gen,
    multiHit    = null,
    multiTurn   = null,
    priority    = 0,
    target      = 'NEAR_OTHER',
    flags       = [],
    critStage   = 0,
    effect      = null,
    effectChance = 0,
    effectThreshold = null,
    implemented = true,
    selfTarget  = false,
    description = '',
  }) {
    this.id          = id;
    this.name        = name;
    this.type        = type;
    this.category    = category;
    this.power       = power;
    this.accuracy    = accuracy;
    this.pp          = pp;
    this.gen         = gen;
    this.multiHit    = multiHit;
    this.multiTurn   = multiTurn;
    this.priority    = priority;
    this.target      = target;
    this.flags       = flags;
    this.critStage   = critStage;
    this.effect      = effect;
    this.effectChance = effectChance;
    this.effectThreshold = effectThreshold;
    this.implemented = implemented;
    this.selfTarget  = selfTarget;
    this.description = description;
  }

  getName() {
    return this.name;
  }
}
