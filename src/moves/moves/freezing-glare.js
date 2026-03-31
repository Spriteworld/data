import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FreezingGlare extends Move {
  constructor() {
    super({
      id: 821,
      name: 'freezing glare',
      type: PSYCHIC,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful axe kick. May cause confusion.',
    });
  }
}
