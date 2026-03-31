import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ShadowSneak extends Move {
  constructor() {
    super({
      id: 425,
      name: 'shadow sneak',
      type: GHOST,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 4,
      description: 'Attacks the foe with a ghostly shadow force.',
    });
  }
}
