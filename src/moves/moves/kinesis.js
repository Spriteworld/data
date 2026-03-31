import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Kinesis extends Move {
  constructor() {
    super({
      id: 134,
      name: 'kinesis',
      type: PSYCHIC,
      category: STATUS,
      accuracy: 80,
      pp: 15,
      gen: 1,
      description: 'Distracts the foe by bending a spoon. Lowers its accuracy.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]);
  }
}
