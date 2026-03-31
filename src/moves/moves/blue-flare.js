import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BlueFlare extends Move {
  constructor() {
    super({
      id: 551,
      name: 'blue flare',
      type: FIRE,
      category: SPECIAL,
      power: 130,
      accuracy: 85,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful bug buzz. May lower Sp. Def.',
    });
  }
}
