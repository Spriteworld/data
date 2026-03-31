import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Pound extends Move {
  constructor() {
    super({
      id: 1,
      name: 'pound',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Pounds the foe with forelegs or tail.',
    });
  }
}
