import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DizzyPunch extends Move {
  constructor() {
    super({
      id: 146,
      name: 'dizzy punch',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'Punches the foe in a dizzying flurry. May cause confusion.',
    });
  }
}
