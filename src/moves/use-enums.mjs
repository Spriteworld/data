#!/usr/bin/env bun
/**
 * Replaces string literals for type and category in move class files and gen files
 * with imports from the enum definition files.
 *
 * Move class files (moves/*.js):
 *   type: 'DARK'       → type: DARK       (import from ../../types/definitions.js)
 *   category: 'PHYSICAL' → category: PHYSICAL (import from ../definitions.js)
 *
 * Gen files (gen_N.js):
 *   Same replacements; imports from ../types/definitions.js and ./definitions.js
 *
 * Run once from data/src/moves/:
 *   bun use-enums.mjs
 */

import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));

const TYPE_NAMES = new Set([
  'NORMAL','FIRE','WATER','ELECTRIC','GRASS','ICE','FIGHTING','POISON',
  'GROUND','FLYING','PSYCHIC','BUG','ROCK','GHOST','DRAGON','DARK','STEEL','FAIRY',
]);
const CATEGORY_NAMES = new Set(['PHYSICAL', 'SPECIAL', 'STATUS']);

/**
 * Process one file: replace 'TYPE'/'CATEGORY' string literals in type/category
 * positions with bare identifiers and inject import lines.
 *
 * @param {string} filePath
 * @param {string} typesFrom   - import path for type constants
 * @param {string} catsFrom    - import path for category constants
 * @returns {boolean} true if the file was modified
 */
function processFile(filePath, typesFrom, catsFrom) {
  const original = readFileSync(filePath, 'utf8');
  let content = original;

  const usedTypes = new Set();
  const usedCats  = new Set();

  // Match `type: 'VALUE'` or `type = 'VALUE'` (object property or default param)
  content = content.replace(/(type|category)(:\s*|(\s*=\s*))'([A-Z_]+)'/g, (match, key, sep, _eq, value) => {
    if (key === 'type' && TYPE_NAMES.has(value)) {
      usedTypes.add(value);
      return `${key}${sep}${value}`;
    }
    if (key === 'category' && CATEGORY_NAMES.has(value)) {
      usedCats.add(value);
      return `${key}${sep}${value}`;
    }
    return match;
  });

  if (content === original) return false;

  // Build import lines for newly-referenced identifiers
  const toAdd = [];
  if (usedTypes.size > 0) {
    const names = [...usedTypes].sort().join(', ');
    toAdd.push(`import { ${names} } from '${typesFrom}';`);
  }
  if (usedCats.size > 0) {
    const names = [...usedCats].sort().join(', ');
    toAdd.push(`import { ${names} } from '${catsFrom}';`);
  }

  if (toAdd.length > 0) {
    // Insert after the last import line already in the file
    const importRe = /^import .+;$/gm;
    let lastMatch = null;
    for (const m of content.matchAll(importRe)) lastMatch = m;

    if (lastMatch) {
      const end = lastMatch.index + lastMatch[0].length;
      content = content.slice(0, end) + '\n' + toAdd.join('\n') + content.slice(end);
    } else {
      content = toAdd.join('\n') + '\n' + content;
    }
  }

  writeFileSync(filePath, content, 'utf8');
  return true;
}

// ── Individual move class files ──────────────────────────────────────────────
const movesDir = join(__dir, 'moves');
const moveFiles = readdirSync(movesDir).filter(f => f.endsWith('.js'));
let moveCount = 0;
for (const f of moveFiles) {
  if (processFile(join(movesDir, f), '../../types/definitions.js', '../definitions.js')) {
    moveCount++;
  }
}
console.log(`Move class files updated: ${moveCount} / ${moveFiles.length}`);

// ── Gen files ────────────────────────────────────────────────────────────────
const genFiles = readdirSync(__dir).filter(f => /^gen_\d+\.js$/.test(f));
let genCount = 0;
for (const f of genFiles) {
  if (processFile(join(__dir, f), '../types/definitions.js', './definitions.js')) {
    genCount++;
  }
}
console.log(`Gen files updated:        ${genCount} / ${genFiles.length}`);
