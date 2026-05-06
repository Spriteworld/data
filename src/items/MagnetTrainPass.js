import BaseItem from './BaseItem.js';

export default class MagnetTrainPass extends BaseItem {
  constructor() {
    super({
      name: 'Pass',
      category: 'key',
      description: 'A ticket for unlimited Magnet Train rides between Goldenrod and Saffron.',
    });
  }
}
