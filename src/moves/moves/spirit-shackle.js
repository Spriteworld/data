import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SpiritShackle extends Move {
  constructor() {
    super({
      id: 662,
      name: 'spirit shackle',
      type: GHOST,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
