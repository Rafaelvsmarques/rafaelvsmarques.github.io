// Unsigned arithmetic lets us include network /0 and the final IPv4 address.
function parseAddress(address) {
  const octets = address.split('.');
  if (octets.length !== 4 || octets.some(part => !/^(0|[1-9]\d{0,2})$/.test(part) || Number(part) > 255)) {
    throw new Error('Use um endereço IPv4 válido, sem zeros à esquerda.');
  }
  return octets.reduce((number, part) => number * 256 + Number(part), 0);
}

function formatAddress(number) {
  return [24, 16, 8, 0].map(shift => Math.floor(number / 2 ** shift) % 256).join('.');
}

export function planSubnet(cidr) {
  if (typeof cidr !== 'string') throw new Error('Informe o endereço e o prefixo.');
  const parts = cidr.trim().split('/');
  if (parts.length !== 2 || !/^(0|[1-9]|[12]\d|3[0-2])$/.test(parts[1])) {
    throw new Error('Informe um prefixo de /0 a /32.');
  }
  const address = parseAddress(parts[0]);
  const prefix = Number(parts[1]);
  const total = 2 ** (32 - prefix);
  const network = Math.floor(address / total) * total;
  const last = network + total - 1;
  // RFC 3021: /31 point-to-point links use both addresses; /32 is a host route.
  const firstHost = prefix >= 31 ? network : network + 1;
  const lastHost = prefix >= 31 ? last : last - 1;
  return {
    canonical: formatAddress(network) + '/' + prefix,
    mask: formatAddress(2 ** 32 - total),
    network: formatAddress(network),
    lastAddress: formatAddress(last),
    broadcast: prefix < 31 ? formatAddress(last) : null,
    firstHost: formatAddress(firstHost),
    lastHost: formatAddress(lastHost),
    usable: prefix >= 31 ? total : total - 2,
    total,
    interpretation: prefix === 31 ? 'Enlace ponto a ponto' : prefix === 32 ? 'Rota de host' : 'Sub-rede IPv4 convencional',
  };
}
