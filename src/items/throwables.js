// GENERATED from pokeemerald-expansion (src/data/items.h flingPower, src/berry.c naturalGift*): what Fling and
// Natural Gift do with each item. Berries all fling with power 10.

import { normalizeItemId } from './held/heldItems.js';
import { genNumber } from '../mechanics/util.js';

const FLING = {
  10: [
    'lonely_mint', 'adamant_mint', 'naughty_mint', 'brave_mint', 'bold_mint', 'impish_mint', 'lax_mint',
    'relaxed_mint', 'modest_mint', 'mild_mint', 'rash_mint', 'quiet_mint', 'calm_mint', 'gentle_mint', 'careful_mint',
    'sassy_mint', 'timid_mint', 'hasty_mint', 'jolly_mint', 'naive_mint', 'serious_mint', 'reaper_cloth',
    'strawberry_sweet', 'love_sweet', 'berry_sweet', 'clover_sweet', 'flower_sweet', 'star_sweet', 'ribbon_sweet',
    'red_nectar', 'yellow_nectar', 'pink_nectar', 'purple_nectar', 'metal_powder', 'quick_powder', 'sea_incense',
    'lax_incense', 'odd_incense', 'rock_incense', 'full_incense', 'wave_incense', 'rose_incense', 'luck_incense',
    'pure_incense', 'red_scarf', 'blue_scarf', 'pink_scarf', 'green_scarf', 'yellow_scarf', 'silk_scarf', 'soft_sand',
    'silver_powder', 'choice_band', 'choice_specs', 'choice_scarf', 'smooth_rock', 'electric_seed', 'psychic_seed',
    'misty_seed', 'grassy_seed', 'bright_powder', 'white_herb', 'soothe_bell', 'mental_herb', 'focus_band',
    'leftovers', 'wide_lens', 'muscle_band', 'wise_glasses', 'expert_belt', 'power_herb', 'focus_sash', 'zoom_lens',
    'lagging_tail', 'destiny_knot', 'shed_shell', 'big_root', 'air_balloon', 'red_card', 'ring_target',
    'enigma_berry_e_reader', 'berserk_gene', 'fairy_feather',
  ],
  20: [
    'health_feather', 'muscle_feather', 'resist_feather', 'genius_feather', 'clever_feather', 'swift_feather',
    'pretty_feather',
  ],
  30: [
    'potion', 'super_potion', 'hyper_potion', 'max_potion', 'full_restore', 'revive', 'max_revive', 'fresh_water',
    'soda_pop', 'lemonade', 'moomoo_milk', 'energy_powder', 'energy_root', 'heal_powder', 'revival_herb', 'antidote',
    'paralyze_heal', 'burn_heal', 'ice_heal', 'awakening', 'full_heal', 'ether', 'max_ether', 'elixir', 'max_elixir',
    'berry_juice', 'sacred_ash', 'sweet_heart', 'max_honey', 'pewter_crunchies', 'rage_candy_bar', 'lava_cookie',
    'old_gateau', 'casteliacone', 'lumiose_galette', 'shalour_sable', 'big_malasada', 'hp_up', 'protein', 'iron',
    'calcium', 'zinc', 'carbos', 'pp_up', 'pp_max', 'rare_candy', 'exp_candy_xs', 'exp_candy_s', 'exp_candy_m',
    'exp_candy_l', 'exp_candy_xl', 'dynamax_candy', 'blue_flute', 'yellow_flute', 'red_flute', 'black_flute',
    'white_flute', 'repel', 'super_repel', 'max_repel', 'lure', 'super_lure', 'max_lure', 'escape_rope', 'x_attack',
    'x_defense', 'x_sp_atk', 'x_sp_def', 'x_speed', 'x_accuracy', 'dire_hit', 'guard_spec', 'poke_doll',
    'fluffy_tail', 'poke_toy', 'max_mushrooms', 'bottle_cap', 'gold_bottle_cap', 'nugget', 'tiny_mushroom',
    'big_mushroom', 'balm_mushroom', 'pearl', 'big_pearl', 'pearl_string', 'stardust', 'star_piece', 'comet_shard',
    'shoal_salt', 'shoal_shell', 'red_shard', 'blue_shard', 'yellow_shard', 'green_shard', 'heart_scale', 'honey',
    'relic_copper', 'relic_silver', 'relic_gold', 'relic_vase', 'relic_band', 'relic_statue', 'relic_crown',
    'strange_souvenir', 'growth_mulch', 'damp_mulch', 'stable_mulch', 'gooey_mulch', 'rich_mulch', 'surprise_mulch',
    'boost_mulch', 'amaze_mulch', 'galarica_twig', 'armorite_ore', 'dynite_ore', 'fire_stone', 'water_stone',
    'thunder_stone', 'leaf_stone', 'ice_stone', 'sun_stone', 'moon_stone', 'shiny_stone', 'sweet_apple', 'tart_apple',
    'galarica_cuff', 'galarica_wreath', 'dragon_scale', 'upgrade', 'prism_scale', 'everstone', 'light_ball',
    'deep_sea_scale', 'soul_dew', 'charcoal', 'mystic_water', 'magnet', 'miracle_seed', 'never_melt_ice',
    'black_belt', 'twisted_spoon', 'spell_tag', 'black_glasses', 'metal_coat', 'flame_orb', 'toxic_orb',
    'absorb_bulb', 'cell_battery', 'luminous_moss', 'snowball', 'exp_share', 'kings_rock', 'amulet_coin',
    'cleanse_tag', 'smoke_ball', 'lucky_egg', 'scope_lens', 'shell_bell', 'light_clay', 'life_orb', 'metronome',
    'black_sludge', 'razor_fang', 'float_stone', 'binding_band', 'eject_button', 'adrenaline_orb', 'protective_pads',
    'throat_spray', 'ability_shield', 'clear_amulet', 'punching_glove', 'covert_cloak', 'loaded_dice',
    'auspicious_armor', 'booster_energy', 'big_bamboo_shoot', 'malicious_armor', 'mirror_herb', 'tiny_bamboo_shoot',
    'black_augurite', 'linking_cord', 'peat_block', 'syrupy_apple', 'health_mochi', 'muscle_mochi', 'resist_mochi',
    'genius_mochi', 'clever_mochi', 'swift_mochi', 'fresh_start_mochi', 'jubilife_muffin', 'remedy', 'fine_remedy',
    'superb_remedy',
  ],
  40: [
    'lucky_punch', 'icy_rock', 'eviolite',
  ],
  50: [
    'wishing_piece', 'dubious_disc', 'fire_memory', 'water_memory', 'electric_memory', 'grass_memory', 'ice_memory',
    'fighting_memory', 'poison_memory', 'ground_memory', 'flying_memory', 'psychic_memory', 'bug_memory',
    'rock_memory', 'ghost_memory', 'dragon_memory', 'dark_memory', 'steel_memory', 'fairy_memory', 'sharp_beak',
    'eject_pack',
  ],
  60: [
    'leek', 'adamant_orb', 'lustrous_orb', 'griseous_orb', 'macho_brace', 'damp_rock', 'heat_rock', 'rocky_helmet',
    'terrain_extender', 'utility_umbrella', 'adamant_crystal', 'griseous_core', 'lustrous_globe',
  ],
  70: [
    'douse_drive', 'shock_drive', 'burn_drive', 'chill_drive', 'power_weight', 'power_bracer', 'power_belt',
    'power_lens', 'power_band', 'power_anklet', 'poison_barb', 'dragon_fang',
  ],
  80: [
    'odd_keystone', 'dusk_stone', 'dawn_stone', 'cracked_pot', 'chipped_pot', 'protector', 'electirizer',
    'magmarizer', 'whipped_dream', 'sachet', 'oval_stone', 'venusaurite', 'charizardite_x', 'charizardite_y',
    'blastoisinite', 'beedrillite', 'pidgeotite', 'alakazite', 'slowbronite', 'gengarite', 'kangaskhanite',
    'pinsirite', 'gyaradosite', 'aerodactylite', 'mewtwonite_x', 'mewtwonite_y', 'ampharosite', 'steelixite',
    'scizorite', 'heracronite', 'houndoominite', 'tyranitarite', 'sceptilite', 'blazikenite', 'swampertite',
    'gardevoirite', 'sablenite', 'mawilite', 'aggronite', 'medichamite', 'manectite', 'sharpedonite', 'cameruptite',
    'altarianite', 'banettite', 'absolite', 'glalitite', 'salamencite', 'metagrossite', 'latiasite', 'latiosite',
    'lopunnite', 'garchompite', 'lucarionite', 'abomasite', 'galladite', 'audinite', 'diancite', 'clefablite',
    'victreebelite', 'starminite', 'dragoninite', 'meganiumite', 'feraligite', 'skarmorite', 'froslassite',
    'emboarite', 'excadrite', 'scolipite', 'scraftinite', 'eelektrossite', 'chandelurite', 'chesnaughtite',
    'delphoxite', 'greninjite', 'pyroarite', 'floettite', 'malamarite', 'barbaracite', 'dragalgite', 'hawluchanite',
    'zygardite', 'drampanite', 'falinksite', 'heatranite', 'darkranite', 'zeraorite', 'raichunite_x', 'raichunite_y',
    'chimechite', 'absolite_z', 'staraptite', 'garchompite_z', 'lucarionite_z', 'golurkite', 'meowsticite',
    'crabominite', 'golisopite', 'magearnite', 'scovillainite', 'baxcalibrite', 'tatsugirinite', 'glimmoranite',
    'quick_claw', 'sticky_barb', 'razor_claw', 'weakness_policy', 'assault_vest', 'safety_goggles',
    'heavy_duty_boots', 'blunder_policy', 'unremarkable_teacup', 'masterpiece_teacup',
  ],
  90: [
    'flame_plate', 'splash_plate', 'zap_plate', 'meadow_plate', 'icicle_plate', 'fist_plate', 'toxic_plate',
    'earth_plate', 'sky_plate', 'mind_plate', 'insect_plate', 'stone_plate', 'spooky_plate', 'draco_plate',
    'dread_plate', 'iron_plate', 'pixie_plate', 'thick_club', 'deep_sea_tooth', 'grip_claw',
  ],
  100: [
    'rare_bone', 'helix_fossil', 'dome_fossil', 'old_amber', 'root_fossil', 'claw_fossil', 'armor_fossil',
    'skull_fossil', 'cover_fossil', 'plume_fossil', 'jaw_fossil', 'sail_fossil', 'fossilized_bird', 'fossilized_fish',
    'fossilized_drake', 'fossilized_dino', 'hard_stone', 'room_service',
  ],
  130: [ 'big_nugget',
    'iron_ball',
  ],
};

/** Berry → [type, power] with the Gen 6+ power; it was 20 lower before. */
const NATURAL_GIFT = {
  cheri_berry: ['FIRE', 80],
  chesto_berry: ['WATER', 80],
  pecha_berry: ['ELECTRIC', 80],
  rawst_berry: ['GRASS', 80],
  aspear_berry: ['ICE', 80],
  leppa_berry: ['FIGHTING', 80],
  oran_berry: ['POISON', 80],
  persim_berry: ['GROUND', 80],
  lum_berry: ['FLYING', 80],
  sitrus_berry: ['PSYCHIC', 80],
  figy_berry: ['BUG', 80],
  wiki_berry: ['ROCK', 80],
  mago_berry: ['GHOST', 80],
  aguav_berry: ['DRAGON', 80],
  iapapa_berry: ['DARK', 80],
  razz_berry: ['STEEL', 80],
  bluk_berry: ['FIRE', 90],
  nanab_berry: ['WATER', 90],
  wepear_berry: ['ELECTRIC', 90],
  pinap_berry: ['GRASS', 90],
  pomeg_berry: ['ICE', 90],
  kelpsy_berry: ['FIGHTING', 90],
  qualot_berry: ['POISON', 90],
  hondew_berry: ['GROUND', 90],
  grepa_berry: ['FLYING', 90],
  tamato_berry: ['PSYCHIC', 90],
  cornn_berry: ['BUG', 90],
  magost_berry: ['ROCK', 90],
  rabuta_berry: ['GHOST', 90],
  nomel_berry: ['DRAGON', 90],
  spelon_berry: ['DARK', 90],
  pamtre_berry: ['STEEL', 90],
  watmel_berry: ['FIRE', 100],
  durin_berry: ['WATER', 100],
  belue_berry: ['ELECTRIC', 100],
  occa_berry: ['FIRE', 80],
  passho_berry: ['WATER', 80],
  wacan_berry: ['ELECTRIC', 80],
  rindo_berry: ['GRASS', 80],
  yache_berry: ['ICE', 80],
  chople_berry: ['FIGHTING', 80],
  kebia_berry: ['POISON', 80],
  shuca_berry: ['GROUND', 80],
  coba_berry: ['FLYING', 80],
  payapa_berry: ['PSYCHIC', 80],
  tanga_berry: ['BUG', 80],
  charti_berry: ['ROCK', 80],
  kasib_berry: ['GHOST', 80],
  haban_berry: ['DRAGON', 80],
  colbur_berry: ['DARK', 80],
  babiri_berry: ['STEEL', 80],
  chilan_berry: ['NORMAL', 80],
  liechi_berry: ['GRASS', 100],
  ganlon_berry: ['ICE', 100],
  salac_berry: ['FIGHTING', 100],
  petaya_berry: ['POISON', 100],
  apicot_berry: ['GROUND', 100],
  lansat_berry: ['FLYING', 100],
  starf_berry: ['PSYCHIC', 100],
  enigma_berry: ['BUG', 100],
  micle_berry: ['ROCK', 100],
  custap_berry: ['GHOST', 100],
  jaboca_berry: ['DRAGON', 100],
  rowap_berry: ['DARK', 100],
  roseli_berry: ['FAIRY', 80],
  kee_berry: ['FAIRY', 100],
  maranga_berry: ['DARK', 100],
};

const POWER = new Map(Object.entries(FLING).flatMap(([power, ids]) => ids.map(id => [id, Number(power)])));

/** Fling's power with `item`, 0 when it can't be thrown. */
export function flingPower(item) {
  const id = normalizeItemId(item);
  if (/_berry$/.test(id)) return 10;
  return POWER.get(id) ?? 0;
}

/** Natural Gift's type and power with `item`, or null when it isn't a Berry. */
export function naturalGift(item, generation) {
  const gift = NATURAL_GIFT[normalizeItemId(item)];
  if (!gift) return null;
  return { type: gift[0], power: gift[1] - (genNumber(generation) < 6 ? 20 : 0) };
}
