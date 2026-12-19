/** Funções puras da página inicial: podem ser verificadas sem um navegador. */
export function formatProjectCount(count, labels) {
  if (count === 0) return labels.no;
  return `${count} ${count === 1 ? labels.resultOne : labels.results}`;
}

function luminance(hex) {
  if (typeof hex !== "string" || !/^#[0-9a-f]{6}$/i.test(hex)) {
    throw new RangeError("Use uma cor hexadecimal de seis dígitos.");
  }
  const channels = hex.slice(1).match(/../g).map(token => parseInt(token, 16) / 255);
  // Converter de sRGB para valores lineares antes de aplicar a luminância relativa.
  return channels.reduce((sum, channel, index) =>
    sum + [0.2126, 0.7152, 0.0722][index] *
    (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4), 0);
}

export function contrastRatio(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

export function campaignMetrics(spend, revenue, clicks, sales) {
  const validMoney = value => Number.isFinite(value) && value >= 0;
  const validCount = value => Number.isSafeInteger(value) && value >= 0;
  const rawRoas = validMoney(spend) && spend > 0 && validMoney(revenue) ? revenue / spend : null;
  const rate = validCount(clicks) && clicks > 0 && validCount(sales) && sales <= clicks
    ? (sales / clicks) * 100 : null;
  return { roas: Number.isFinite(rawRoas) ? rawRoas : null, rate };
}
