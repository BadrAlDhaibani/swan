/**
 * A config value is "set" when it is non-empty and not a TODO placeholder.
 * Empty values hide a feature; TODO values render as a visible placeholder.
 */
export function isSet(value: string | null | undefined): value is string {
  if (!value) return false;
  const v = value.trim();
  return v.length > 0 && !v.toUpperCase().startsWith("TODO");
}

export function isTodo(value: string | null | undefined): boolean {
  return !!value && value.trim().toUpperCase().startsWith("TODO");
}
