import BaseItem from './BaseItem.js';

export default class Awakening extends BaseItem {
  constructor() {
    super({
      name: 'Awakening',
      category: 'medicine',
      price: 250,
      description: 'Wakes up a sleeping Pokémon.',
      onUse: (target, action) => {
        if (target.status !== 'sleep') {
          return { message: `It won't have any effect.` };
        }
        target.status = null;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} woke up!`,
        };
      },
    });
  }
}
