import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IceFang extends Move {
  constructor() {
    super({
      id: 423,
      name: 'ice fang',
      type: ICE,
      category: PHYSICAL,
      power: 65,
      accuracy: 95,
      pp: 15,
      gen: 4,
      description: 'Attacks with a burst of earthy energy.',
    });
  }
}
