import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class LusterPurge extends Move {
  constructor() {
    super({
      id: 295,
      name: 'luster purge',
      type: PSYCHIC,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Attacks with an emerald-green burst of energy. May lower Sp. Def.',
    });
    this.onEffect = secondaryStageChange(50, [{ target: 'foe', stat: STATS.SPECIAL_DEFENSE, delta: -1 }]);
  }
}
