import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GlitzyGlow extends Move {
  constructor() {
    super({
      id: 736,
      name: 'glitzy glow',
      type: PSYCHIC,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
