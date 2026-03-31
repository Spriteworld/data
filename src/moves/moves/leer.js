import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Leer extends Move {
  constructor() {
    super({
      id: 43,
      name: 'leer',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Frightens the foe with a leer to lower its Defense stat.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.DEFENSE, delta: -1 }]);
  }
}
