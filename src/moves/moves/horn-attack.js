import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HornAttack extends Move {
  constructor() {
    super({
      id: 30,
      name: 'horn attack',
      type: NORMAL,
      category: PHYSICAL,
      power: 65,
      accuracy: 100,
      pp: 25,
      gen: 1,
      description: 'Jabs the foe with sharp horns.',
    });
  }
}
