import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IceHammer extends Move {
  constructor() {
    super({
      id: 665,
      name: 'ice hammer',
      type: ICE,
      category: PHYSICAL,
      power: 100,
      accuracy: 90,
      pp: 10,
      gen: 7,
    });
  }
}
