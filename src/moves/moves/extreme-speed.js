import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ExtremeSpeed extends Move {
  constructor() {
    super({
      id: 245,
      name: 'extreme speed',
      type: NORMAL,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 5,
      gen: 2,
      priority: 2,
      description: 'Charges at blinding speed. Priority +2.',
    });
  }
}
