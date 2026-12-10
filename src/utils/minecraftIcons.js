/**
 * Formats a Minecraft item slug for human-readable tooltips.
 */
export function formatSlotName(slug) {
  return slug ? slug.replace(/_/g, ' ') : '';
}
