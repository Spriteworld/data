import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Constrict extends Move {
  constructor() {
    super({
      id: 132,
      name: 'constrict',
      type: NORMAL,
      category: PHYSICAL,
      power: 10,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Constricts the foe to inflict damage. May lower Speed.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'foe', stat: STATS.SPEED, delta: -1 }]);
  }
}
