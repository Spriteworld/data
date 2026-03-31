import Move from '../Move.js';
import { secondaryConfuse } from '../effects/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DynamicPunch extends Move {
  constructor() {
    super({
      id: 223,
      name: 'dynamic punch',
      type: FIGHTING,
      category: PHYSICAL,
      power: 100,
      accuracy: 50,
      pp: 5,
      gen: 2,
      description: 'Punches the foe with full, focused power. Always causes confusion if it hits.',
    });
    this.onEffect = secondaryConfuse(100);
  }
}
