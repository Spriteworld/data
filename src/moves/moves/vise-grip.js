import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ViseGrip extends Move {
  constructor() {
    super({
      id: 11,
      name: 'vise grip',
      type: NORMAL,
      category: PHYSICAL,
      power: 55,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Grips the foe with pincers to inflict damage.',
    });
  }
}
