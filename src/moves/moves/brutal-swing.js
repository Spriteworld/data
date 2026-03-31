import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BrutalSwing extends Move {
  constructor() {
    super({
      id: 693,
      name: 'brutal swing',
      type: DARK,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 7,
    });
  }
}
