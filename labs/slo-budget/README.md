# SLO Budget

Calcule disponibilidade observada, orçamento de erros e taxa de consumo com base em requisições fictícias.

## Problema e solução / Problem and solution
Equipes de suporte e confiabilidade precisam interpretar metas de sucesso antes de decidir se investigam incidentes. O cálculo por contagem de requisições mostra saldo e consumo, sem inferir disponibilidade temporal.
Request-based SLO simulation with integer failure allowance, remaining error budget and normalized burn rate. A 100% target is handled explicitly.
## Arquitetura
Entradas numéricas → cálculo puro → indicadores e visualização. Para SLO real, definir janela, SLIs, política e instrumentação.
Reference: [Google SRE workbook – Implementing SLOs](https://sre.google/workbook/implementing-slos/).

## Executar / Run
From the website repository root: `python -m http.server 8000`. Open `http://localhost:8000/labs/slo-budget/`. Test: `node --test labs/slo-budget/model.test.mjs`. Zero runtime dependencies.

## Autoria / Attribution
Projeto educacional original de portfólio, desenvolvido com assistência de IA; não representa produto em operação ou trabalho comercial comprovado. Dados sintéticos, sem credenciais. Shared stylesheet is part of the RM portfolio.
