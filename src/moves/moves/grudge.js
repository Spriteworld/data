import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { grudge } from '../effects/index.js';

export default class Grudge extends Move {
  constructor() {
    super({
      id: 288,
      name: 'grudge',
      type: GHOST,
      category: STATUS,
      pp: 5,
      gen: 3,
      description: 'If the user is knocked out, the foe loses all PP in the move it used.',
    });
    this.onEffect = grudge();
  }
}
