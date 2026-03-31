import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PlayRough extends Move {
  constructor() {
    super({
      id: 583,
      name: 'play rough',
      type: FAIRY,
      category: PHYSICAL,
      power: 90,
      accuracy: 90,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful play nice. Lowers the foe\'s Attack.',
    });
  }
}
