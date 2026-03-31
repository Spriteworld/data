import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class IcyWind extends Move {
  constructor() {
    super({
      id: 196,
      name: 'icy wind',
      type: ICE,
      category: SPECIAL,
      power: 55,
      accuracy: 95,
      pp: 15,
      gen: 2,
      description: 'Attacks with a chilling gust of cold air that lowers the foe\'s Speed.',
    });
    this.onEffect = secondaryStageChange(100, [{ target: 'foe', stat: STATS.SPEED, delta: -1 }]);
  }
}
