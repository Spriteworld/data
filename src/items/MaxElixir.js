import BaseItem from './BaseItem.js';

export default class MaxElixir extends BaseItem {
  constructor() {
    super({
      name: 'Max Elixir',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 4500,
      description: 'Fully restores the PP of all moves.',
      onUse: (target, action) => {
        const moves = target.getMoves ? target.getMoves() : [];
        let totalRestored = 0;
        for (const move of moves) {
          const restored = move.pp.max - move.pp.current;
          move.pp.current = move.pp.max;
          totalRestored += restored;
        }
        if (totalRestored === 0) {
          return { message: `${target.getName()}'s moves are already at full PP.` };
        }
        return {
          player:  action.player.getName(),
          message: `${target.getName()}'s PP was fully restored!`,
        };
      },
    });
  }
}
