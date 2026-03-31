import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Scald extends Move {
  constructor() {
    super({
      id: 503,
      name: 'scald',
      type: WATER,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful land\'s wrath.',
    });
  }
}
