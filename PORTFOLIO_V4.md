# Evolução V4 / V4 progress
Data de referência: 2026-12-19.

## Rodada inicial da V4
- Baseline: 20 protótipos educacionais independentes no GitHub (índice no perfil).
- 4 aplicações web com código independente, testes e README próprios em `labs/`: Workflow DAG Lab, Access Review Desk, SLO Budget, Data Quality Studio.
- Catálogo: 24 projetos distintos / meta 80, não 24 repositórios separados. Os quatro novos compartilham o repositório do site e o estilo, mas têm modelos e interfaces separados.
- 30 testes unitários de modelos aprovados localmente com Node 24. Seis verificações estruturais do site aprovadas após a atualização dos cursos localmente com Python 3.12. Não equivalem a auditoria integral de acessibilidade, segurança ou implantação empresarial.
- Pesquisa: [115 repositórios candidatos](OPEN_SOURCE_RADAR.md), seis tópicos. Não equivale a 115 forks nem a ranking global.
- Curso de IA em andamento. Cursos registrados com nomes apenas, conforme arquivos profissionais; LinkedIn consultado na sessão autenticada em 19/12/2026: 28 registros de certificação, incluindo um título duplicado; 27 nomes distintos consolidados com os arquivos profissionais, sem instituições, datas, horas ou identificadores. Nenhuma alteração no LinkedIn.

## Verificações públicas / Public checks
- Commit inicial: [93427b5](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/commit/93427b509a17e3b57e4cedc2bb68d8fbddd43d7e).
- [CI](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/actions/runs/50460095136) concluída com sucesso.
- GitHub Pages: catálogo com 24 cards, 9 cursos na primeira publicação, depois ampliados para 27 e CSS com retrato circular confirmado no navegador. Cada demonstração testada com amostra padrão e cenário adicional: ciclo, privilégio de administrador, violação de SLO, registro correto.
- 3 novos forks MIT: OpenAI Agents SDK, CrewAI e Microsoft Agent Framework; origem conferida no GitHub. [Catálogo de estudos](https://github.com/Rafaelvsmarques/rafaelvsmarques/blob/main/STUDY_FORKS.md).

## Evidências de demanda técnica / Market signals
Consultadas em 2026-12-19. Referências de problemas e competências, não projetos contratados, ofertas garantidas ou comprovação de qualificação:
- [Infor – Development Support Engineer](https://careers.infor.com/en/postings/d080f4ee-68b9-4f1a-a1dc-93bc04d7ca62): diagnóstico de integrações, API, logs, documentação e monitoramento.
- [Datadog – Technical Support Engineer](https://careers.datadoghq.com/detail/8096181/?gh_jid=8096181): reprodução de falhas de configuração, integração, diagnóstico e documentação. A posição pesquisada é híbrida; fonte de competências, não indicação de vaga alinhada ao remoto.
- [OWASP – Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/): controle de privilégio, políticas de ferramentas e riscos em orquestração de agentes.
- [Temporal](https://github.com/temporalio/temporal): conceitos de workflows resilientes. O laboratório DAG simula planejamento, não executa uma instância Temporal.
- [Playwright – accessibility testing](https://github.com/microsoft/playwright/blob/main/docs/src/accessibility-testing-js.md): referência para a próxima etapa de auditoria automatizada e testes manuais.

## Next
1. Testar visualmente e evoluir demonstrações para teclado, dispositivos móveis e idiomas.
2. Priorizar APIs integradas e projetos de Full Stack, IA local, acessibilidade e governança.
3. Revisar licenças, atividade e segurança dos candidatos a fork; manter inventário separado.
4. Verificar qualidade e documentação dos projetos anteriores antes de ampliar contagem.
5. Não expor clientes, evidências reais ou contatos privados; utilizar dados sintéticos, testes e commits reais.

## Segunda rodada — aplicações Full Stack e laboratórios web
- Catálogo: 31 projetos próprios, sendo 23 repositórios independentes e 8 aplicações web com código e testes separados. Não inclui forks.
- [API Contract Watch](https://github.com/Rafaelvsmarques/api-contract-watch): comparação de contratos OpenAPI, 11 testes locais; [commit](https://github.com/Rafaelvsmarques/api-contract-watch/commit/e9c83896a37679f5625367ecd4f3723333d8fa92).
- [Durable Task Queue](https://github.com/Rafaelvsmarques/durable-task-queue): fila SQLite com lease, idempotência, retentativa e concorrência, 11 testes locais; [commit](https://github.com/Rafaelvsmarques/durable-task-queue/commit/9d78305dc2cb6a34460b1f58ad17f941b411a7bb).
- [Retrieval Eval Bench](https://github.com/Rafaelvsmarques/retrieval-eval-bench): avaliação de recuperação, ranking e referências de RAG sem serviço externo, 10 testes locais; [commit](https://github.com/Rafaelvsmarques/retrieval-eval-bench/commit/37897db7c713c913ae1ecdbdae9bb3d8cee255e0).
- Novos laboratórios: Subnet Plan (6 testes), CSV Release Guard (7), Retention Calendar (7), Accessible Service Form (6). Total de 26 novos testes de modelos JavaScript.
- Os back-ends FastAPI são executáveis localmente; GitHub Pages serve as demonstrações estáticas, não hospeda os servidores. Os projetos não são produtos empresariais nem auditorias completas.
- Referências técnicas: [OpenAPI](https://spec.openapis.org/oas/latest.html), [SQLite transactions](https://sqlite.org/lang_transaction.html), [OWASP CSV injection](https://owasp.org/www-community/attacks/CSV_Injection), [W3C accessible form notifications](https://www.w3.org/WAI/tutorials/forms/notifications/), [RFC 3021](https://www.rfc-editor.org/rfc/rfc3021), [FastAPI testing](https://fastapi.tiangolo.com/tutorial/testing/).

## Verificação da segunda rodada
- Site publicado com 31 projetos e quatro novos laboratórios; testes de navegador confirmaram /31, bloqueio de exportação CSV insegura, preservação sob hold, foco do resumo de erros e validação do formulário fictício.
- GitHub Actions: [API Contract Watch](https://github.com/Rafaelvsmarques/api-contract-watch/actions/runs/50462797128), [Durable Task Queue](https://github.com/Rafaelvsmarques/durable-task-queue/actions/runs/50462803450), [Retrieval Eval Bench](https://github.com/Rafaelvsmarques/retrieval-eval-bench/actions/runs/50462802730) e [site](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/actions/runs/50463078597) concluídos com sucesso.

## Terceira rodada — estudos de IA
- Model Router Lab: seleção/fallback de modelos fictícios por restrições, 7 testes.
- Prompt Contract Lab: avaliação determinística de contratos JSON e referências, 7 testes.
- RAG Chunk Planner: segmentação por palavras e orçamento; não é contagem real de tokens, 7 testes.
- Catálogo atualizado para 34 projetos: 23 repositórios independentes e 11 aplicações web independentes. 21 novos testes JavaScript. Sem chamadas de modelos pagos ou uso de dados reais.

## Verificação da terceira rodada
- [Commit do catálogo](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/commit/b5572cd00a6cd9213276b3d137585e8861907593); [CI](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/actions/runs/50463376727) concluída com sucesso: 77 testes JavaScript e seis verificações estruturais locais, mais 32 testes Python das três novas aplicações Full Stack.
- [Página principal](https://rafaelvsmarques.github.io/index.html) confirmou 34 projetos. Demonstrações verificadas no navegador: escolha local e fallback de roteamento, contrato com falha prevista e segmentos fora do orçamento de palavras.
- 69 repositórios na conta, incluindo os dois forks novos: Temporal e Playwright. [Registro de forks](https://github.com/Rafaelvsmarques/rafaelvsmarques/blob/main/STUDY_FORKS.md).
- Pendências: 46 projetos próprios para a meta de 80, revisão humana integral dos protótipos e auditorias completas de acessibilidade, segurança e implantação. Sem alegações de autoria exclusivamente humana ou experiência empresarial.


## V5 — nova meta e auditoria incremental
- Nova meta: 83 projetos próprios, sem contar forks. Catálogo publicado com 37, com 23 repositórios de protótipos e 14 aplicações web; três estudos históricos hospedados sem contagem duplicada.
- Rodada: 349 testes Python aprovados, 23 smoke tests, 110 testes JavaScript e 8 verificações estruturais após regressões. [Auditoria V5](AUDITORIA_V5.md) registra evidências, correções, limitações e próximos passos. A revisão profunda não está concluída.

- Publicação e execução no navegador confirmadas para as três novas aplicações e os três estudos históricos. Evidência de CI e paridade de 139 arquivos no relatório V5.
