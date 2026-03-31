import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class NoRetreat extends Move {
  constructor() {
    super({
      id: 748,
      name: 'no retreat',
      type: FIGHTING,
      category: STATUS,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful pyro ball. May inflict a burn.',
    });
  }
}
