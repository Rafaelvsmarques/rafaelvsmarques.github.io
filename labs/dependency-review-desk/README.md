# Dependency Review Desk

## Problema de estudo

Revise versões e licenças declaradas em um inventário fictício de dependências. A ferramenta sinaliza o que precisa de revisão humana.

## Limitações

Este exercício verifica apenas os dados informados e uma política de laboratório. Não consulta CVEs, não atesta licenças reais e não substitui análise jurídica ou inventário SBOM completo.

## Executar

Abra a demonstração do GitHub Pages ou execute `python -m http.server 8000` na raiz do portfólio e visite `/labs/dependency-review-desk/`. Não requer APIs ou dependências externas.

## Reproduzir testes

```sh
node --test labs/dependency-review-desk/model.test.mjs
```

O módulo `model.mjs` concentra as regras e `app.mjs` cuida da apresentação, permitindo testar a lógica sem depender do navegador. Dados sintéticos, código com assistência de IA, revisão técnica e testes; não se afirma autoria exclusivamente humana nem uso empresarial.

## English

Educational, browser-based simulation using synthetic inputs and deterministic rules. No paid services, real data or production deployment.
