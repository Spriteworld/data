import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ChipAway extends Move {
  constructor() {
    super({
      id: 498,
      name: 'chip away',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful searing shot.',
    });
  }
}
