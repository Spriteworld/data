import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FalseSurrender extends Move {
  constructor() {
    super({
      id: 793,
      name: 'false surrender',
      type: DARK,
      category: PHYSICAL,
      power: 80,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful astral barrage.',
    });
  }
}
