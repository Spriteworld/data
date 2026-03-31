import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PowerSplit extends Move {
  constructor() {
    super({
      id: 471,
      name: 'power split',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Strikes the foe repeatedly at blinding speed.',
    });
  }
}
