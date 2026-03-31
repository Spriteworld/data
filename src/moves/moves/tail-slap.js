import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class TailSlap extends Move {
  constructor() {
    super({
      id: 541,
      name: 'tail slap',
      type: NORMAL,
      category: PHYSICAL,
      power: 25,
      accuracy: 85,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful synchronoise. Hits Pokémon sharing the user\'s type.',
    });
  }
}
