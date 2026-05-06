import BallItem from './BallItem.js';

export default class NetBall extends BallItem {
  constructor() {
    super({
      name: 'Net Ball',
      description: 'Works well on Water- and Bug-type Pokémon.',
      price: 1000,
      multiplier: 3,
    });
  }
}
