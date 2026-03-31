import Move from '../Move.js';
import { healHp } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MilkDrink extends Move {
  constructor() {
    super({
      id: 208,
      name: 'milk drink',
      type: NORMAL,
      category:   STATUS,
      pp:         10,
      gen:        2,
      selfTarget: true,
      description: 'Restores up to half of the user\'s maximum HP.',
    });
    this.onEffect = healHp(0.5);
  }
}
