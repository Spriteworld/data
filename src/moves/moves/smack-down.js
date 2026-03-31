import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SmackDown extends Move {
  constructor() {
    super({
      id: 479,
      name: 'smack down',
      type: ROCK,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful mach punch. Priority +1.',
    });
  }
}
