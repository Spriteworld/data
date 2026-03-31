import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Synchronoise extends Move {
  constructor({ pp = 10, power = 120 } = {}) {
    super({
      id: 485,
      name: 'synchronoise',
      type: PSYCHIC,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 5,
      description: 'Attacks with a powerful fire pledge.',
    });
  }
}
