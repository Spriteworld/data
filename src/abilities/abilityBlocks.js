import { getAbility } from './abilityDefs.js';
import { statusKind } from './attrs/immunityAttrs.js';
import { weatherIs } from '../weather.js';

/**
 * Whether an ability would stop an effect, read from its attrs without a battle (no ctx, nothing announced).
 * For callers that look ahead, such as the battle AI choosing a move; the battle itself runs the attrs.
 *
 * - `status`: a STATUS value (Limber, Insomnia, Immunity …; StatusImmunityAbAttr)
 * - `tag`: a VOLATILE key (Own Tempo, Oblivious, Inner Focus; TagImmunityAbAttr)
 * - `moveType`: a move of this type aimed at the holder is absorbed (Volt / Water Absorb on damaging moves, status
 *   moves too in later gens, Flash Fire unless frozen before abilityGen 5, Lightning Rod / Storm Drain from abilityGen 5,
 *   Motor Drive, Sap Sipper); `damaging` says the move has power
 * - `sound`: a sound move (Soundproof)
 * - `statDrop`: a stage key another battler lowers (Clear Body, Hyper Cutter, Keen Eye, Big Pecks)
 * - `weatherDamage`: a WEATHER key whose end-of-turn damage the holder ignores (Sand Veil from abilityGen 4,
 *   Ice Body, Snow Cloak, Sand Rush, Sand Force, Overcoat, Magic Guard)
 * - `weather` with `status`: the field weather, for Leaf Guard (no status in sun)
 * - `allyMove`: with `damaging`, an ally's move aimed at the holder (Telepathy)
 *
 * @param {string|null|Array<string|null>} ability - a key, or a list (an ability and its PokeRogue passive)
 * @param {{status?: string, tag?: string, moveType?: string, damaging?: boolean, sound?: boolean,
 *   statDrop?: string, holderStatus?: string|null, weatherDamage?: string, weather?: string|null,
 *   allyMove?: boolean}} effect
 * @param {number|object} [generation=3]
 * @returns {boolean}
 */
export function abilityBlocks(ability, effect, generation = 3) {
  if (Array.isArray(ability)) return ability.some(a => abilityBlocks(a, effect, generation));
  const def = getAbility(ability, generation);
  if (!def) return false;
  const kind = effect.status ? statusKind(effect.status) : null;
  return def.attrs.some(a => {
    if (!a.appliesIn(generation)) return false;
    switch (a.constructor.key) {
      case 'StatusImmunityAbAttr': return !!kind && a.kinds.has(kind);
      case 'TagImmunityAbAttr': return !!effect.tag && a.tag === effect.tag;
      case 'SoundBlockAbAttr': return !!effect.sound;
      case 'StatDropImmunityAbAttr': return !!effect.statDrop && (!a.stats || a.stats.has(effect.statDrop));
      case 'TypeAbsorbHealAbAttr': return (!!effect.damaging || a.statusMoves) && effect.moveType === a.type;
      case 'TypeAbsorbStatAbAttr': return effect.moveType === a.type;
      case 'FlashFireAbAttr':
        return effect.moveType === 'FIRE' && (a.whileFrozen || statusKind(effect.holderStatus) !== 'FREEZE');
      case 'WeatherDamageImmunityAbAttr': return !!effect.weatherDamage && a.blocks(effect.weatherDamage);
      case 'WeatherStatusImmunityAbAttr': return !!kind && weatherIs(effect.weather, a.weather);
      case 'TelepathyAbAttr': return !!effect.allyMove && !!effect.damaging;
      default: return false;
    }
  });
}
