import BallItem from './BallItem.js';

export default class NestBall extends BallItem {
  constructor() {
    super({
      name: 'Nest Ball',
      description: 'Works well on weaker Pokémon.',
      price: 1000,
      multiplier: 1,
    });
  }
}
