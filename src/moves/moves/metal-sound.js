import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { STEEL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MetalSound extends Move {
  constructor() {
    super({
      id: 319,
      name: 'metal sound',
      type: STEEL,
      category: STATUS,
      accuracy: 85,
      pp: 40,
      gen: 3,
      description: 'Scrapes the foe with harsh metallic sound waves to sharply lower Sp. Def.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.SPECIAL_DEFENSE, delta: -2 }]);
  }
}
