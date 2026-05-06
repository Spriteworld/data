import BaseItem from './BaseItem.js';

export default class Antidote extends BaseItem {
  constructor() {
    super({
      name: 'Antidote',
      category: 'medicine',
      price: 100,
      description: 'Cures a poisoned Pokémon.',
      onUse: (target, action) => {
        if (target.status !== 'poison' && target.status !== 'badly_poisoned') {
          return { message: `It won't have any effect.` };
        }
        target.status = null;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was cured of its poisoning!`,
        };
      },
    });
  }
}
