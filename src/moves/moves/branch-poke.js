import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BranchPoke extends Move {
  constructor() {
    super({
      id: 785,
      name: 'branch poke',
      type: GRASS,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 40,
      gen: 8,
      description: 'Attacks with a powerful wicked blow. Always lands a critical hit.',
    });
  }
}
