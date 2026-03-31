import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Acid extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 51,
      name: 'acid',
      type: POISON,
      category: category,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Sprays corrosive acid to inflict damage. May lower Sp. Def.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'foe', stat: STATS.SPECIAL_DEFENSE, delta: -1 }]);
  }
}
