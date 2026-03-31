import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { imprison } from '../effects/index.js';

export default class Imprison extends Move {
  constructor() {
    super({
      id: 286,
      name: 'imprison',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Prevents the foe from using moves that the user also knows.',
    });
    this.onEffect = imprison();
  }
}
