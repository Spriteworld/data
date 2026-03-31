import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ThunderCage extends Move {
  constructor() {
    super({
      id: 819,
      name: 'thunder cage',
      type: ELECTRIC,
      category: SPECIAL,
      power: 80,
      accuracy: 90,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful tera blast. Type changes based on Tera Type.',
    });
  }
}
