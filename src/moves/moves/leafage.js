import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Leafage extends Move {
  constructor() {
    super({
      id: 670,
      name: 'leafage',
      type: GRASS,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 40,
      gen: 7,
    });
  }
}
