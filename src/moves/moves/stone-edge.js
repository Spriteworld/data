import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class StoneEdge extends Move {
  constructor() {
    super({
      id: 444,
      name: 'stone edge',
      type: ROCK,
      category: PHYSICAL,
      power: 100,
      accuracy: 80,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful dark-type gnash.',
    });
  }
}
