import BallItem from './BallItem.js';

export default class PremierBall extends BallItem {
  constructor() {
    super({
      name: 'Premier Ball',
      description: 'A somewhat rare Ball made to commemorate an event.',
      price: 200,
      multiplier: 1,
    });
  }
}
