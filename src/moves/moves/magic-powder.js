import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MagicPowder extends Move {
  constructor() {
    super({
      id: 750,
      name: 'magic powder',
      type: PSYCHIC,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 8,
      description: 'Attacks with a powerful behemoth bash.',
    });
  }
}
