import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Acrobatics extends Move {
  constructor() {
    super({
      id: 512,
      name: 'acrobatics',
      type: FLYING,
      category: PHYSICAL,
      power: 55,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful instruct.',
    });
  }
}
