import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';

export default class MaxFlare extends Move {
  constructor() {
    super({
      id: 757,
      name: 'max flare',
      type: FIRE,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful spirit break. Lowers Sp. Atk.',
    });
  }
}
