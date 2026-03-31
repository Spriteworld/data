import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class IceBurn extends Move {
  constructor() {
    super({
      id: 554,
      name: 'ice burn',
      type: ICE,
      category: SPECIAL,
      power: 140,
      accuracy: 90,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful power gem.',
    });
  }
}
