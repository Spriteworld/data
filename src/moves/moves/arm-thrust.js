import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ArmThrust extends Move {
  constructor() {
    super({
      id: 292,
      name: 'arm thrust',
      type: FIGHTING,
      category: PHYSICAL,
      power: 15,
      accuracy: 100,
      pp: 20,
      gen: 3,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Pushes the foe with straight-arm jabs that hit 2–5 times.',
    });
  }
}
