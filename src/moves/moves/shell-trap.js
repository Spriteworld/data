import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ShellTrap extends Move {
  constructor() {
    super({
      id: 704,
      name: 'shell trap',
      type: FIRE,
      category: SPECIAL,
      power: 150,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
