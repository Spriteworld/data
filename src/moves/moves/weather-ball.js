import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';
import { weatherBallAttack } from '../overrides/index.js';

export default class WeatherBall extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 311,
      name: 'weather ball',
      type: NORMAL,
      category: category,
      power: 50,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Varies in type and power depending on the current weather conditions.',
    });
    this.onAttack = weatherBallAttack();
  }
}
