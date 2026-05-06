import BallItem from './BallItem.js';

export default class LuxuryBall extends BallItem {
  constructor() {
    super({
      name: 'Luxury Ball',
      description: 'A comfortable Ball that makes a Pokémon more friendly.',
      price: 1000,
      multiplier: 1,
    });
  }
}
