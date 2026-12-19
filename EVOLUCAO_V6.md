# Evolução V6 — portfólio estratégico

Data do checkpoint: 19/12/2026. O objetivo agora é melhorar profundidade, relevância profissional, reprodutibilidade e qualidade comprovada, sem meta fixa de quantidade. O inventário publicado no checkpoint é de 37 projetos próprios educacionais (23 repositórios independentes e 14 laboratórios web), sem duplicar exercícios nem forks. O número é um retrato histórico, não uma meta a atingir. [Auditoria anterior](AUDITORIA_V5.md) e [histórico V4](PORTFOLIO_V4.md) preservados.

## Pesquisa de mercado e seleção do trabalho

Anúncios públicos consultados em 19/12/2026 como sinais de demanda, não como feedback de recrutador, confirmação de vaga ativa, experiência comercial ou vínculo com empresas:

| Sinal consultado | Competências técnicas a praticar | Evidência e evolução |
|---|---|---|
| [Robbu — suporte N2](https://robbu.vagas.solides.com.br/vaga/935103) | Diagnóstico estruturado, logs, SQL, APIs, testes REST, documentação e escalonamento | API Incident Lab: investigação de registros, coleção REST e roteiro N2 |
| [Simples Dental — suporte N2 (publicação anterior, fonte secundária)](https://remotar.com.br/job/167225/vagas-simples-dental/analista-de-suporte-pleno-n2) | SaaS, análise de tickets, logs, SQL, APIs, base de conhecimento | Reforçar API Incident Lab e SupportOps; verificar disponibilidade e requisitos diretos antes de considerar candidatura |
| [Printi — segurança defensiva](https://printi.pandape.infojobs.com.br/Detail/3953829) | SIEM, EDR/XDR, triagem de incidentes, vulnerabilidades | Evoluir SOC Triage, Patch Priority e evidências sintéticas; experiência real nessas ferramentas não é afirmada |

## Entrega técnica desta rodada

- [API Incident Lab — commit](https://github.com/Rafaelvsmarques/api-incident-lab/commit/2ae023b075e282a76588a711e4e4f113e3888c8a): acrescentados exercício SQLite com quatro chamados e seis eventos, correlação, agregação, LEFT JOIN, consulta parametrizada, base somente leitura após inicialização e classificação heurística de próximos passos.
- [Coleção REST](https://github.com/Rafaelvsmarques/api-incident-lab/blob/main/collections/api-incident-lab.postman_collection.json): cinco requisições em formato Postman v2.1; validação HTTP com servidor próprio local por Python. O runtime Postman e as asserções JavaScript não foram executados.
- [Roteiro N2 bilíngue](https://github.com/Rafaelvsmarques/api-incident-lab/blob/main/docs/SUPPORT_N2_RUNBOOK.md): documentação com evidências, limitações, reprodução, identificação de hipótese e escalonamento.
- 24 testes locais aprovados (15 anteriores, 8 SQL e 1 integração com cinco requisições da coleção). O cenário LAB-103 retornou 503→200 na linha do tempo fictícia e recomendação de investigar recorrência. Os seis arquivos publicados coincidiram com o conteúdo local. [CI](https://github.com/Rafaelvsmarques/api-incident-lab/actions/runs/50488877652) concluída com sucesso.
- A evolução amplia projeto existente, sem inflar a quantidade. Os dados HTTP e SQL são exercícios independentes; não há telemetria de produção nem garantia de identificação de causa raiz.
- A modernização React/TypeScript do site já constava no [commit anterior](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/commit/e5ef796d3d923163ff35b815c7f8cef6cfc33169), com [CI aprovada](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/actions/runs/50486993518); não foi uma alteração feita nesta rodada e não houve nova validação ao vivo dessa interface neste checkpoint.

## Referências selecionadas no GitHub

Consulta autenticada de 19/12/2026: `topic:api-testing stars:>1000`, oito candidatos retornados. Não foi obtida contagem exata de estrelas ou ranking global. Os arquivos LICENSE da raiz nos quatro projetos indicados foram consultados; conferir termos de subcomponentes e releases antes de adoção. Nenhum fork novo é necessário para esta entrega.

| Referência | Possibilidade de aplicação | Licença raiz observada |
|---|---|---|
| [Hoppscotch](https://github.com/hoppscotch/hoppscotch) | Cliente de API e referência de testes | MIT |
| [Bruno](https://github.com/usebruno/bruno) | Coleções versionáveis e execução local | Não confirmada nesta rodada |
| [Schemathesis](https://github.com/schemathesis/schemathesis) | Testes baseados em contratos OpenAPI | MIT |
| [Hurl](https://github.com/Orange-OpenSource/hurl) | Requisições e asserções HTTP versionadas | Apache-2.0 |
| [OpenTelemetry Python](https://github.com/open-telemetry/opentelemetry-python) | Instrumentação e observabilidade | Apache-2.0 |

Outros resultados desta consulta: httpie/cli, MobSF/Mobile-Security-Framework-MobSF, keploy/keploy, metersphere/metersphere e httpie/http-prompt. Candidatos apenas; não há afirmação de licença ou adoção. [Radar anterior](OPEN_SOURCE_RADAR.md).

## Próximos ciclos, sujeitos a novas evidências

1. Aumentar profundidade dos projetos existentes, com teste de dependências em ambiente limpo, cobertura e análise de código aprovadas, sem publicar dados reais.
2. Construir observabilidade local em uma integração própria e explorar segurança defensiva com regras, auditoria e dados sintéticos.
3. Avaliar ferramentas de IA com resultados reproduzíveis (modelos locais se suportados), RAG com fontes, revisão humana e proteção de dados.
4. Testar a interface React em navegador, inclusive mobile e teclado, e conferir acessibilidade manual e automatizada. GitHub Pages é hospedagem estática.
5. Reavaliar evidências conforme os sinais de mercado e retorno real, documentar lacunas sem inventar competências profissionais. Evitar projetos e forks redundantes. Não presumir serviços pagos ou carga de trabalho em segundo plano.

Aprovado/testado não significa auditado integralmente. Adoção de Ruff, scanners, ferramentas de IA, Postman, Playwright e demais utilitários requer execução e documentação própria; não foi concluída nesta rodada.

## Piloto de análise estática Ruff

- Pipeline limitado a `api_incident_lab` e `tests`, Ruff 0.17.8 (versão fixada, regras E9 e F; Python 3.10 como alvo, execução CI 3.12), permissões de conteúdo somente leitura. [Workflow](https://github.com/Rafaelvsmarques/api-incident-lab/blob/main/.github/workflows/quality.yml).
- A primeira execução, em branch de ensaio, falhou sem iniciar jobs por configuração YAML do comando; corrigida com escalar em bloco. Não ocultamos a falha ([execução inicial](https://github.com/Rafaelvsmarques/api-incident-lab/actions/runs/50489193844)).
- [Análise estática](https://github.com/Rafaelvsmarques/api-incident-lab/actions/runs/50489240377) e [testes Python](https://github.com/Rafaelvsmarques/api-incident-lab/actions/runs/50489240380) passaram antes da promoção em fast-forward do [commit](https://github.com/Rafaelvsmarques/api-incident-lab/commit/eec428804aa170cae45ce1568934f2f71441e8a6) para a branch principal. Não alteramos comportamento do aplicativo; análise estática limitada não equivale a auditoria completa de segurança, estilo ou tipos.
