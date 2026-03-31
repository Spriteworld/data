import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IronTail extends Move {
  constructor() {
    super({
      id: 231,
      name: 'iron tail',
      type: STEEL,
      category: PHYSICAL,
      power: 100,
      accuracy: 75,
      pp: 15,
      gen: 2,
      description: 'Attacks with a rock-hard, steel-like tail. May lower the foe\'s Defense.',
    });
    this.onEffect = secondaryStageChange(30, [{ target: 'foe', stat: STATS.DEFENSE, delta: -1 }]);
  }
}
