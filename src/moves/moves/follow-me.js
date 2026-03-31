import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FollowMe extends Move {
  constructor() {
    super({
      id: 266,
      name: 'follow me',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'In double battles, draws all attacks to the user to protect its partner.',
    });
  }
}
