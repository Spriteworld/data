import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class NaturalGift extends Move {
  constructor() {
    super({
      id: 363,
      name: 'natural gift',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'The user concentrates to boost the power of its next special move.',
    });
  }
}
