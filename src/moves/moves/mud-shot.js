import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { GROUND } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MudShot extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 341,
      name: 'mud shot',
      type: GROUND,
      category: category,
      power: 55,
      accuracy: 95,
      pp: 15,
      gen: 3,
      description: 'Hurls mud at the foe to inflict damage and lower its Speed.',
    });
    this.onEffect = secondaryStageChange(100, [{ target: 'foe', stat: STATS.SPEED, delta: -1 }]);
  }
}
