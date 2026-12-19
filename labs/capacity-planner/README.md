# Capacity Planner

## Problema de estudo

Simule o estoque de chamados de uma equipe de atendimento com capacidade diária, demanda e tempo médio.

## Limitações

Simulação de capacidade agregada com hipóteses constantes, não avaliação de produtividade individual. Não considera distribuição de tempos, ausências, pausas adicionais ou prioridades reais.

## Executar

Abra a demonstração do GitHub Pages ou execute `python -m http.server 8000` na raiz do portfólio e visite `/labs/capacity-planner/`. Não requer APIs ou dependências externas.

## Reproduzir testes

```sh
node --test labs/capacity-planner/model.test.mjs
```

O módulo `model.mjs` concentra as regras e `app.mjs` cuida da apresentação, permitindo testar a lógica sem depender do navegador. Dados sintéticos, código com assistência de IA, revisão técnica e testes; não se afirma autoria exclusivamente humana nem uso empresarial.

## English

Educational, browser-based simulation using synthetic inputs and deterministic rules. No paid services, real data or production deployment.
