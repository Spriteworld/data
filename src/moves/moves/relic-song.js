import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class RelicSong extends Move {
  constructor() {
    super({
      id: 547,
      name: 'relic song',
      type: NORMAL,
      category: SPECIAL,
      power: 75,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful aqua tail.',
    });
  }
}
