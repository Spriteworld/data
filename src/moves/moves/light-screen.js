import Move from '../Move.js';
import { lightScreen } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LightScreen extends Move {
  constructor() {
    super({
      id: 113,
      name: 'light screen',
      type: PSYCHIC,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Sets up a light screen for 5 turns that halves Sp. Atk damage taken.',
    });
    this.onEffect = lightScreen();
  }
}
