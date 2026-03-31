import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IcicleCrash extends Move {
  constructor() {
    super({
      id: 556,
      name: 'icicle crash',
      type: ICE,
      category: PHYSICAL,
      power: 85,
      accuracy: 90,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful vacuum wave. Priority +1.',
    });
  }
}
