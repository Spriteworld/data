import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HeartStamp extends Move {
  constructor() {
    super({
      id: 531,
      name: 'heart stamp',
      type: PSYCHIC,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 25,
      gen: 5,
      description: 'Attacks with a quick guard that protects against priority moves.',
    });
  }
}
