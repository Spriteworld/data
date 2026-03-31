import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class AnchorShot extends Move {
  constructor() {
    super({
      id: 677,
      name: 'anchor shot',
      type: STEEL,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 20,
      gen: 7,
    });
  }
}
