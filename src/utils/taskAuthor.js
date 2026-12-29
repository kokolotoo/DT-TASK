export function authorNameFromClaims(claims) {
  const name = claims.name;
  return typeof name === 'string' && name.length > 0 && [...name].length <= 160
    ? name
    : 'Потребител';
}
