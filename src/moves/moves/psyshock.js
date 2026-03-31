import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Psyshock extends Move {
  constructor() {
    super({
      id: 473,
      name: 'psyshock',
      type: PSYCHIC,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful shell blade.',
    });
  }
}
