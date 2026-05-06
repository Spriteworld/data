import BallItem from './BallItem.js';

export default class TimerBall extends BallItem {
  constructor() {
    super({
      name: 'Timer Ball',
      description: 'Works well the more turns that have passed in battle.',
      price: 1000,
      multiplier: 1,
    });
  }
}
