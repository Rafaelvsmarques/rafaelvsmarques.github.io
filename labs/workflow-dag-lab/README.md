# Workflow DAG Lab

Planeje fluxos de automação, detecte ciclos e visualize tarefas liberadas por dependências. Simula agendamento, sem chamar agentes ou executar comandos.

## Problema e solução / Problem and solution
Fluxos empresariais podem falhar quando uma etapa depende de outra que ainda não terminou. Este planejador valida um grafo direcionado, gera uma agenda por início/fim mais cedo e calcula a folga para destacar o caminho crítico.
A dependency-aware scheduler computes earliest finish times and identifies zero-slack tasks. Inspired by orchestration concepts; it is **not** Temporal, Airflow or an AI agent.
## Arquitetura
JSON → validação → ordenação topológica → passagem reversa de folga → tabela. Cenário determinístico, recursos ilimitados, durações inteiras ou fracionárias; sem execução de tarefas.
Reference: [Temporal](https://github.com/temporalio/temporal).

## Executar / Run
From the website repository root: `python -m http.server 8000`. Open `http://localhost:8000/labs/workflow-dag-lab/`. Test: `node --test labs/workflow-dag-lab/model.test.mjs`. Zero runtime dependencies.

## Autoria / Attribution
Projeto educacional original de portfólio, desenvolvido com assistência de IA; não representa produto em operação ou trabalho comercial comprovado. Dados sintéticos, sem credenciais. Shared stylesheet is part of the RM portfolio.
