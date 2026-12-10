const FOOD_ICONS = {
  'minecraft-cake': '🎂',
  'suspicious-stew': '🍲',
  'pumpkin-pie': '🥧',
  'golden-apple': '🍏',
  'chocolate-cookie': '🍪',
  'villager-bread': '🍞',
  'rabbit-stew': '🥘',
  'beetroot-soup': '🥣',
  'golden-carrot': '🥕',
  'glistering-melon': '🍉'
};

const SLOT_ICONS = {
  milk_bucket: '🥛',
  sugar: '🍬',
  egg: '🥚',
  wheat: '🌾',
  bowl: '🥣',
  red_mushroom: '🍄',
  brown_mushroom: '🍄',
  cornflower: '🌸',
  apple: '🍎',
  gold_ingot: '🪙',
  gold_nugget: '✨',
  pumpkin: '🎃',
  cocoa_beans: '🫘',
  cooked_rabbit: '🍖',
  carrot: '🥕',
  baked_potato: '🥔',
  beetroot: '🍠',
  melon_slice: '🍉'
};

/**
 * Returns the display emoji for a recipe ID.
 */
export function getFoodIcon(id = '') {
  if (FOOD_ICONS[id]) return FOOD_ICONS[id];
  if (id.includes('cake')) return '🎂';
  if (id.includes('stew')) return '🍲';
  if (id.includes('pie')) return '🥧';
  if (id.includes('apple')) return '🍏';
  return '🍞';
}

/**
 * Returns the display emoji for a Minecraft crafting slot item slug.
 */
export function getSlotIcon(slug) {
  return SLOT_ICONS[slug] || '📦';
}

/**
 * Formats a Minecraft item slug for human-readable tooltips.
 */
export function formatSlotName(slug) {
  return slug ? slug.replace(/_/g, ' ') : '';
}
