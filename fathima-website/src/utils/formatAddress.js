/**
 * Formats an Indian delivery address cleanly into a single readable line,
 * avoiding duplicate "Near Near ..." prefixes on landmarks.
 */
export function formatIndianAddress(addr = {}, { pinPrefix = '- ' } = {}) {
  if (!addr || typeof addr !== 'object') return '';

  const landmarkRaw = String(addr.landmark || '').trim();
  const landmarkText = landmarkRaw
    ? /^near\s+/i.test(landmarkRaw)
      ? landmarkRaw
      : `Near ${landmarkRaw}`
    : '';

  const cityState = [addr.city, addr.state].filter(Boolean).join(', ');
  const cityStatePin = addr.pinCode
    ? `${cityState}${cityState ? ' ' : ''}${pinPrefix}${addr.pinCode}`
    : cityState;

  return [addr.house, addr.street, addr.area, landmarkText, cityStatePin]
    .filter(Boolean)
    .join(', ');
}
