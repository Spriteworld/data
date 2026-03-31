import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Cut extends Move {
  constructor() {
    super({
      id: 15,
      name: 'cut',
      type: NORMAL,
      category: PHYSICAL,
      power: 50,
      accuracy: 95,
      pp: 30,
      gen: 1,
      description: 'Cuts the foe with sharp claws or scissors.',
    });
  }
}
