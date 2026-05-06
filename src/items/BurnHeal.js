import BaseItem from './BaseItem.js';

export default class BurnHeal extends BaseItem {
  constructor() {
    super({
      name: 'Burn Heal',
      category: 'medicine',
      price: 250,
      description: 'Cures a burned Pokémon.',
      onUse: (target, action) => {
        if (target.status !== 'burn') {
          return { message: `It won't have any effect.` };
        }
        target.status = null;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was cured of its burn!`,
        };
      },
    });
  }
}
