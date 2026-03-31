import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SteamEruption extends Move {
  constructor() {
    super({
      id: 592,
      name: 'steam eruption',
      type: WATER,
      category: SPECIAL,
      power: 110,
      accuracy: 95,
      pp: 5,
      gen: 6,
      description: 'Attacks with a powerful eerie impulse. Sharply lowers Sp. Atk.',
    });
  }
}
