import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Slash extends Move {
  constructor() {
    super({
      id: 163,
      name: 'slash',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Slashes with sharp claws or blades. High critical-hit ratio.',
    });
  }
}
