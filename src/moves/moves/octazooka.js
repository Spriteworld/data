import Move from '../Move.js';
import { secondaryStageChange } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Octazooka extends Move {
  constructor() {
    super({
      id: 190,
      name: 'octazooka',
      type: WATER,
      category: SPECIAL,
      power: 65,
      accuracy: 85,
      pp: 10,
      gen: 2,
      description: 'Blasts the foe with a mix of ink and water. May lower accuracy.',
    });
    this.onEffect = secondaryStageChange(50,  [{ target: 'foe', stat: 'ACCURACY', delta: -1 }]);
  }
}
