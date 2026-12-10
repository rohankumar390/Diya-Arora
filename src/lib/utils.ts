export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}

export function formatLocation(
  city: string,
  state?: string | null,
  country?: string | null
): string {
  return [city, state, country].filter(Boolean).join(', ');
}
