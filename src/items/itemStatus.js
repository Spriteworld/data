import { hasStatus } from '../mechanics/util.js';

/**
 * Status helpers for medicine items. A target's status may be a string ('POISONED',
 * 'poison', 'PSN' …, any alias known to mechanics/util hasStatus) or BasePokemon's
 * counter object ({ SLEEP: 0, POISONED: 2, … }, where a counter > 0 means active).
 */

/** Status keys currently active on the target, as given (strings or object keys). */
function activeKeys(status) {
  if (!status) return [];
  if (typeof status === 'object') return Object.keys(status).filter(k => status[k] > 0);
  return hasStatus(status) ? [status] : [];
}

/**
 * Whether the target has a status of one of `kinds` (mechanics/util kinds: BURN, POISON,
 * PARALYZE, SLEEP, FREEZE, TOXIC). With no kinds, whether it has any status.
 * @param {object} target
 * @param {string[]} [kinds]
 */
export function targetHasStatus(target, kinds) {
  return activeKeys(target.status).some(k => !kinds || kinds.some(kind => hasStatus(k, kind)));
}

/**
 * Remove statuses of `kinds` (all when omitted). Counter objects keep their shape with the
 * matching counters set to 0; string statuses become null.
 * @param {object} target
 * @param {string[]} [kinds]
 */
export function cureStatus(target, kinds) {
  const status = target.status;
  if (status && typeof status === 'object') {
    for (const k of activeKeys(status)) {
      if (!kinds || kinds.some(kind => hasStatus(k, kind))) status[k] = 0;
    }
    return;
  }
  target.status = null;
}
