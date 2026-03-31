import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class WoodHammer extends Move {
  constructor() {
    super({
      id: 452,
      name: 'wood hammer',
      type: GRASS,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with sharp, icy fangs. May freeze or flinch.',
    });
  }
}
