import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BeakBlast extends Move {
  constructor() {
    super({
      id: 690,
      name: 'beak blast',
      type: FLYING,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
