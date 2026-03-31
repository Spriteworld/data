import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BoltStrike extends Move {
  constructor() {
    super({
      id: 550,
      name: 'bolt strike',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 130,
      accuracy: 85,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful x-scissor.',
    });
  }
}
