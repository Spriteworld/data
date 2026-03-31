import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MysticalFire extends Move {
  constructor({ power = 75 } = {}) {
    super({
      id: 595,
      name: 'mystical fire',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful geomancy. Sharply raises Sp. Atk, Sp. Def, Speed.',
    });
  }
}
