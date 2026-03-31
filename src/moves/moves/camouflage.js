import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Camouflage extends Move {
  constructor() {
    super({
      id: 293,
      name: 'camouflage',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Changes the user\'s type to match the environment.',
    });
  }
}
