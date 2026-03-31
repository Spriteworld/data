import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Avalanche extends Move {
  constructor() {
    super({
      id: 419,
      name: 'avalanche',
      type: ICE,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful flying slash. High critical-hit ratio.',
    });
  }
}
