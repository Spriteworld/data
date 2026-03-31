import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FishiousRend extends Move {
  constructor() {
    super({
      id: 755,
      name: 'fishious rend',
      type: WATER,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful apple acid. Lowers Sp. Def.',
    });
  }
}
