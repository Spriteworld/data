import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Crunch extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 242,
      name: 'crunch',
      type: DARK,
      category: category,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Crunches the foe with sharp fangs. May lower Sp. Def.',
    });
    this.onEffect = secondaryStageChange(20, [{ target: 'foe', stat: STATS.DEFENSE, delta: -1 }]);
  }
}
