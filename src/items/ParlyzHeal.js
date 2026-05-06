import BaseItem from './BaseItem.js';

export default class ParlyzHeal extends BaseItem {
  constructor() {
    super({
      name: 'Parlyz Heal',
      category: 'medicine',
      price: 200,
      description: 'Cures a paralyzed Pokémon.',
      onUse: (target, action) => {
        if (target.status !== 'paralysis') {
          return { message: `It won't have any effect.` };
        }
        target.status = null;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was cured of paralysis!`,
        };
      },
    });
  }
}
