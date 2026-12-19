# Rafael Marques — Portfólio profissional

Portfólio bilíngue, responsivo, com interface React e TypeScript (Vite) e versão HTML estática de segurança, hospedável no GitHub Pages. Inclui catálogo de 37 projetos educacionais (23 repositórios independentes e 14 laboratórios web independentes neste repositório), pesquisa, filtros, tema claro/escuro, verificador de contraste WCAG e calculadora demonstrativa FAROL.

## Executar localmente
```sh
python -m http.server 8000
```
Acesse http://localhost:8000. A interface React usa o catálogo único de `build.py`. Sem JavaScript ou se a melhoria React falhar, a página HTML original continua disponível. Não há servidor Back-end no GitHub Pages.

## Validação
```sh
python -m unittest discover -s tests -v
node --check app.js
node --test labs/*/*.test.mjs
```
As validações estruturais não equivalem a uma auditoria completa WCAG. Projetos de estudo têm escopo e limitações em seus próprios repositórios. Não são experiência comercial comprovada.

## Autoria e privacidade
Identidade visual, fotografia e capa FAROL fornecidas e autorizadas por Rafael Marques para esta publicação. Fotos, marca e obra editorial não são oferecidas sob licença de reutilização. O currículo público não contém contatos privados, clientes ou dados de processos. Implementação e documentação elaboradas com assistência de IA e revisão técnica demonstrável; não atribuir autoria exclusivamente humana. Project data are synthetic; no private case data are included.

English interface: [en.html](en.html). Professional profile: [LinkedIn](https://www.linkedin.com/in/rafaelvsmarques33/).

## Laboratórios web / Web labs
- [Workflow DAG Lab](labs/workflow-dag-lab/) — planejamento de etapas e caminho crítico.
- [Access Review Desk](labs/access-review-desk/) — revisão simulada de acesso.
- [SLO Budget](labs/slo-budget/) — orçamento de erros.
- [Data Quality Studio](labs/data-quality-studio/) — validação de registros.

[Pesquisa de código aberto](OPEN_SOURCE_RADAR.md): candidatos para aprendizagem, não forks efetuados.

- [Subnet Plan](labs/subnet-plan/) — planejamento IPv4.
- [CSV Release Guard](labs/csv-release-guard/) — validação de exportações de dados.
- [Retention Calendar](labs/retention-calendar/) — política de retenção fictícia.
- [Accessible Service Form](labs/accessible-service-form/) — formulário acessível de demonstração.

## Back-end Full Stack — execução local
- [API Contract Watch](https://github.com/Rafaelvsmarques/api-contract-watch)
- [Durable Task Queue](https://github.com/Rafaelvsmarques/durable-task-queue)
- [Retrieval Eval Bench](https://github.com/Rafaelvsmarques/retrieval-eval-bench)

Os três repositórios incluem FastAPI, interface web, testes e documentação; não são serviços públicos hospedados pelo Pages.

## Laboratórios complementares de IA
- [Model Router Lab](labs/model-router-lab/) — seleção de modelos simulados.
- [Prompt Contract Lab](labs/prompt-contract-lab/) — testes determinísticos de contratos.
- [RAG Chunk Planner](labs/rag-chunk-planner/) — planejamento de segmentos de texto.

## Evolução V5
- [Dependency Review Desk](labs/dependency-review-desk/) — versões e revisão de licenças fictícias.
- [Capacity Planner](labs/capacity-planner/) — simulação de capacidade e backlog.
- [Change Risk Register](labs/change-risk-register/) — revisão de mudanças e controles simulados.

[Auditoria incremental](AUDITORIA_V5.md) · [Estudos históricos hospedados](historico/README.md), sem contagem duplicada.

## Interface React — desenvolvimento e manutenção

```sh
python build.py
npm ci --prefix frontend
npm test --prefix frontend
npm run build --prefix frontend
python build.py
python -m unittest discover -s tests -v
node --test site-model.test.mjs labs/*/*.test.mjs historico/service-desk/metrics.test.mjs
```

`frontend/src/catalog.json` é gerado pelo catálogo Python; não editar manualmente. O bundle de produção em `frontend-dist/` é incluído no Pages. React/TypeScript são tecnologias de aprendizagem, não evidência de atuação profissional comercial. A interface mantém os 37 projetos, 14 demos e exercícios históricos, com dados sintéticos.

## Evolução orientada por qualidade / Quality-led evolution

O catálogo evolui por relevância técnica e evidências de aprendizado, sem meta de quantidade. Consulte o [checkpoint V6](EVOLUCAO_V6.md) com pesquisa, decisões, testes e próximos ciclos. / The portfolio prioritizes demonstrated quality and learning, rather than a numeric project target.

## Atualização V12 — interface e avaliação
React 19.3.1, TypeScript 7.1.2, Vite 8.4.4 (Rolldown), Lucide e Simple Icons; dependências travadas em package-lock. Interface com ícones locais, grupos de competências por evidência, seis destaques de projetos, avaliação interativa de respostas simuladas e metadados bilíngues. Nenhum serviço de LLM é chamado pela página. Consulte [avaliação opcional local](tools/README.md) e seu escopo. 
A ilustração de tecnologias `branding/stack.svg` usa ícones Simple Icons (CC0; marcas pertencem aos titulares) e composição original. Pode ser regenerada com `cd frontend && node make-branding.mjs`.
