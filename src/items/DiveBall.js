import BallItem from './BallItem.js';

export default class DiveBall extends BallItem {
  constructor() {
    super({
      name: 'Dive Ball',
      description: 'Works well on Pokémon encountered while diving.',
      price: 1000,
      multiplier: 3.5,
    });
  }
}
