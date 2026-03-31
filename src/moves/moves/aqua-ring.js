import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class AquaRing extends Move {
  constructor() {
    super({
      id: 392,
      name: 'aqua ring',
      type: WATER,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'Wraps the user in a veil of water that restores HP each turn.',
    });
  }
}
