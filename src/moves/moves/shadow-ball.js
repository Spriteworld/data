import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ShadowBall extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 247,
      name: 'shadow ball',
      type: GHOST,
      category: category,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Hurls a shadowy blob at the foe. May lower the foe\'s Sp. Def.',
    });
    this.onEffect = secondaryStageChange(20, [{ target: 'foe', stat: STATS.SPECIAL_DEFENSE, delta: -1 }]);
  }
}
