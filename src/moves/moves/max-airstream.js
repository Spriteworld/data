import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';

export default class MaxAirstream extends Move {
  constructor() {
    super({
      id: 766,
      name: 'max airstream',
      type: FLYING,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful steel roller. Destroys terrain.',
    });
  }
}
