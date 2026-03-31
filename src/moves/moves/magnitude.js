import Move from '../Move.js';
import { magnitude } from '../overrides/index.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Magnitude extends Move {
  constructor() {
    super({
      id: 222,
      name: 'magnitude',
      type: GROUND,
      category: PHYSICAL,
      accuracy: 100,
      pp: 30,
      gen: 2,
      description: 'Attacks with a seismic force of variable power.',
    });
    this.onAttack = magnitude().bind(this);
  }
}
