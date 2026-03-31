import Move from '../Move.js';
import { aromatherapy } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Aromatherapy extends Move {
  constructor() {
    super({
      id: 312,
      name: 'aromatherapy',
      type: GRASS,
      category: STATUS,
      pp: 5,
      gen: 3,
      description: 'Releases a healing fragrance that cures all status conditions in the party.',
    });
    this.onEffect = aromatherapy();
  }
}
