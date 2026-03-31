import Move from '../Move.js';
import { rest } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Rest extends Move {
  constructor() {
    super({
      id: 156,
      name: 'rest',
      type: PSYCHIC,
      category:   STATUS,
      pp:         10,
      gen:        1,
      selfTarget: true,
      description: 'Sleeps for 2 turns to fully restore HP and cure any status condition.',
    });
    this.onEffect = rest();
  }
}
