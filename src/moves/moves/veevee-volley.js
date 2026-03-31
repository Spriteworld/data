import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class VeeveeVolley extends Move {
  constructor() {
    super({
      id: 741,
      name: 'veevee volley',
      type: NORMAL,
      category: PHYSICAL,
      pp: 20,
      gen: 7,
    });
  }
}
