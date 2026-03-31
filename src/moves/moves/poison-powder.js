import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class PoisonPowder extends Move {
  constructor() {
    super({
      id: 77,
      name: 'poison powder',
      type: POISON,
      category: CATEGORY_STATUS,
      accuracy: 75,
      pp: 35,
      gen: 1,
      description: 'Scatters a poisonous powder that poisons the foe.',
    });
    this.onEffect = primaryStatus(STATUS.POISON);
  }
}
