import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class TropKick extends Move {
  constructor() {
    super({
      id: 688,
      name: 'trop kick',
      type: GRASS,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
