// Política fictícia: não substitui análise jurídica nem pesquisa de vulnerabilidades.
const licensePolicy = new Set(['MIT', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause']);
const validName = /^(?:[a-zA-Z0-9][a-zA-Z0-9@/._-]*|@[a-zA-Z0-9][a-zA-Z0-9._-]*\/[a-zA-Z0-9][a-zA-Z0-9._-]*)$/;
const explicitVersion = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

function isPinnedVersion(version) {
  const parsed = explicitVersion.exec(version);
  // Identificadores numéricos de pré-lançamento não aceitam zeros à esquerda.
  return Boolean(parsed && !(parsed[1] ?? '').split('.').some(id => /^0\d+$/.test(id)));
}

export function reviewDependencies(packages) {
  if (!Array.isArray(packages) || !packages.length || packages.length > 300) {
    throw new Error('Informe uma lista de 1 a 300 dependências fictícias.');
  }
  const identities = new Set();
  const rows = packages.map(pkg => {
    if (!pkg || typeof pkg !== 'object' || Array.isArray(pkg) ||
        typeof pkg.name !== 'string' || pkg.name.length > 120 || !validName.test(pkg.name) ||
        typeof pkg.version !== 'string' || pkg.version.length > 100 ||
        typeof pkg.license !== 'string' || pkg.license.length > 100 ||
        typeof pkg.direct !== 'boolean') {
      throw new Error('Registro inválido. Informe name, version, license e direct.');
    }
    const qualified = pkg.name + '@' + pkg.version;
    if (identities.has(qualified)) throw new Error('Componente duplicado: ' + qualified);
    identities.add(qualified);
    const issues = [];
    // Restringir o exemplo a uma versão semver explícita, sem curingas ou intervalos.
    if (!isPinnedVersion(pkg.version)) {
      issues.push('Versão não fixada no formato aceito pelo laboratório');
    }
    if (!licensePolicy.has(pkg.license)) issues.push('Licença requer revisão manual');
    return { component: qualified, dependency: pkg.direct ? 'Direta' : 'Transitiva',
      license: pkg.license || 'Não informada', issues, eligible: issues.length === 0 };
  });
  return { total: rows.length, review: rows.filter(x => !x.eligible).length, rows };
}
