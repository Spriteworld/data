/**
 * Base class for all Pokémon moves.
 *
 * Subclasses set their default stats in the constructor. Gen files may pass an
 * override config for gen-specific differences, e.g. Bite was Normal-type in
 * Gen 1 but Dark-type from Gen 2 onwards.
 *
 * @property {number}   id
 * @property {string}   name       Lowercase move name
 * @property {string}   type       Type constant (e.g. 'FIRE')
 * @property {string}   category   'PHYSICAL' | 'SPECIAL' | 'STATUS'
 * @property {number|null} power
 * @property {number|null} accuracy  null = always hits
 * @property {number}   pp         Base max PP
 * @property {number}   gen        Generation that introduced this move
 * @property {function|null} onEffect  Post-damage side effect
 * @property {function|null} onAttack  Custom damage override (replaces CalcDamage)
 * @property {{ minHits: number, maxHits: number, powers?: number[] }|null} multiHit
 * @property {{ chargeMessage: string, invulnerable: boolean }|null} multiTurn
 * @property {number}   priority      Priority tier; 0 is normal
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
    onEffect    = null,
    onAttack    = null,
    multiHit    = null,
    multiTurn   = null,
    priority    = 0,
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
    this.onEffect    = onEffect;
    this.onAttack    = onAttack;
    this.multiHit    = multiHit;
    this.multiTurn   = multiTurn;
    this.priority    = priority;
    this.implemented = implemented;
    this.selfTarget  = selfTarget;
    this.description = description;
  }

  getName() {
    return this.name;
  }
}
