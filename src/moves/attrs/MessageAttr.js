import MoveAttr from './MoveAttr.js';

/** Shows a ctx message and does nothing else (Splash: "But nothing happened!"). */
export default class MessageAttr extends MoveAttr {
  static key = 'MessageAttr';

  constructor(key, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.key = key;
  }

  apply(p) {
    p.ctx.message(this.key, { pokemon: p.user });
    return true;
  }
}
