import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TrickRoom extends Move {
  constructor() {
    super({
      id: 433,
      name: 'trick room',
      type: PSYCHIC,
      category: STATUS,
      pp: 5,
      gen: 4,
      description: 'Emits a special ring tone that may raise all of the user\'s stats.',
    });
  }
}
