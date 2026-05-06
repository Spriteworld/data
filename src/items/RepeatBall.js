import BallItem from './BallItem.js';

export default class RepeatBall extends BallItem {
  constructor() {
    super({
      name: 'Repeat Ball',
      description: 'Works well on Pokémon you\'ve caught before.',
      price: 1000,
      multiplier: 3,
    });
  }
}
