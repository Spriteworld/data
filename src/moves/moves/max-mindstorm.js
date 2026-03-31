import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';

export default class MaxMindstorm extends Move {
  constructor() {
    super({
      id: 769,
      name: 'max mindstorm',
      type: PSYCHIC,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful shell side arm. May poison.',
    });
  }
}
