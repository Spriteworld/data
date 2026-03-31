import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Megahorn extends Move {
  constructor() {
    super({
      id: 224,
      name: 'megahorn',
      type: BUG,
      category: PHYSICAL,
      power: 120,
      accuracy: 85,
      pp: 10,
      gen: 2,
      description: 'Gouges the foe with a tough, hardened horn.',
    });
  }
}
