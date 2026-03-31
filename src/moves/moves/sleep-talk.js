import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SleepTalk extends Move {
  constructor() {
    super({
      id: 214,
      name: 'sleep talk',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 2,
      description: 'Can be used while asleep. Randomly selects and uses one of the user\'s moves.',
    });
    // Logic handled in ApplyActions: if used while asleep, picks a random known move.
  }
}
