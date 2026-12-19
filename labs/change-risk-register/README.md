# Change Risk Register

## Problema de estudo

Simule a revisão de mudanças de TI com pontuação qualitativa, backup, reversão, testes e aprovação.

## Limitações

O escore qualitativo usa impacto × probabilidade. Nenhuma mudança é aprovada ou executada automaticamente; mesmo uma entrada elegível exige revisão final.

## Executar

Abra a demonstração do GitHub Pages ou execute `python -m http.server 8000` na raiz do portfólio e visite `/labs/change-risk-register/`. Não requer APIs ou dependências externas.

## Reproduzir testes

```sh
node --test labs/change-risk-register/model.test.mjs
```

O módulo `model.mjs` concentra as regras e `app.mjs` cuida da apresentação, permitindo testar a lógica sem depender do navegador. Dados sintéticos, código com assistência de IA, revisão técnica e testes; não se afirma autoria exclusivamente humana nem uso empresarial.

## English

Educational, browser-based simulation using synthetic inputs and deterministic rules. No paid services, real data or production deployment.
