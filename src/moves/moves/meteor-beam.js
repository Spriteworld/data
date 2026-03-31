import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MeteorBeam extends Move {
  constructor() {
    super({
      id: 800,
      name: 'meteor beam',
      type: ROCK,
      category: SPECIAL,
      power: 120,
      accuracy: 90,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful mystical power. Raises Sp. Atk.',
    });
  }
}
