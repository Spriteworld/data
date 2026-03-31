import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CrushGrip extends Move {
  constructor() {
    super({
      id: 462,
      name: 'crush grip',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Captures and restrains the foe, preventing escape.',
    });
  }
}
