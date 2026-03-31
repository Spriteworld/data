import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FireLash extends Move {
  constructor() {
    super({
      id: 680,
      name: 'fire lash',
      type: FIRE,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
