import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HeadSmash extends Move {
  constructor() {
    super({
      id: 457,
      name: 'head smash',
      type: ROCK,
      category: PHYSICAL,
      power: 150,
      accuracy: 80,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful natural power.',
    });
  }
}
