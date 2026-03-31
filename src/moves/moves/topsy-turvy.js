import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TopsyTurvy extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 576,
      name: 'topsy-turvy',
      type: DARK,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful electrify. Changes the foe\'s move to Electric.',
    });
  }
}
