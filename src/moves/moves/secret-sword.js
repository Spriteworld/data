import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SecretSword extends Move {
  constructor() {
    super({
      id: 548,
      name: 'secret sword',
      type: FIGHTING,
      category: SPECIAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful seed bomb.',
    });
  }
}
