import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Inferno extends Move {
  constructor() {
    super({
      id: 517,
      name: 'inferno',
      type: FIRE,
      category: SPECIAL,
      power: 100,
      accuracy: 50,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful roar of time.',
    });
  }
}
