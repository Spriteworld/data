import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FreezeDry extends Move {
  constructor() {
    super({
      id: 573,
      name: 'freeze-dry',
      type: ICE,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful flower shield. Raises Defense of Grass types.',
    });
  }
}
