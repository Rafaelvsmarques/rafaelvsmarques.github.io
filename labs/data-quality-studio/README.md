# Data Quality Studio

Examine registros JSON fictícios para encontrar campos ausentes, tipos inválidos e IDs duplicados antes de uma importação.

## Problema e solução / Problem and solution
Importações de CRM, serviços ou contabilidade podem comprometer relatórios quando campos chegam vazios, duplicados ou com tipos incorretos. O verificador sinaliza ocorrências sem enviar registros para fora do navegador.
A small dataset profiler checks a fixed synthetic schema and includes both repeated rows in failure counts. It is not an ETL engine.
## Arquitetura
JSON validado → regras por campo → índice Map de IDs → agrupar registros inválidos → relatório. Não altera ou exporta dados.
Reference: [Great Expectations](https://github.com/great-expectations/great_expectations).

## Executar / Run
From the website repository root: `python -m http.server 8000`. Open `http://localhost:8000/labs/data-quality-studio/`. Test: `node --test labs/data-quality-studio/model.test.mjs`. Zero runtime dependencies.

## Autoria / Attribution
Projeto educacional original de portfólio, desenvolvido com assistência de IA; não representa produto em operação ou trabalho comercial comprovado. Dados sintéticos, sem credenciais. Shared stylesheet is part of the RM portfolio.
