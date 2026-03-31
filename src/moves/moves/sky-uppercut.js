import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SkyUppercut extends Move {
  constructor() {
    super({
      id: 327,
      name: 'sky uppercut',
      type: FIGHTING,
      category: PHYSICAL,
      power: 85,
      accuracy: 90,
      pp: 15,
      gen: 3,
      description: 'Delivers an uppercut that can also strike Pokémon using Fly or Bounce.',
    });
  }
}
