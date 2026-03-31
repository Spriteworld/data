import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FusionFlare extends Move {
  constructor() {
    super({
      id: 558,
      name: 'fusion flare',
      type: FIRE,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful energy ball. May lower Sp. Def.',
    });
  }
}
