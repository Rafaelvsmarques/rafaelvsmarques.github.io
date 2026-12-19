# Rafael Marques — Portfólio profissional

Site bilíngue estático, responsivo e acessível por design, hospedável no GitHub Pages. Inclui catálogo de 37 projetos educacionais (23 repositórios independentes e 14 laboratórios web independentes neste repositório), pesquisa, filtros, tema claro/escuro, verificador de contraste WCAG e calculadora demonstrativa FAROL.

## Executar localmente
```sh
python -m http.server 8000
```
Acesse http://localhost:8000. O site usa HTML semântico, CSS responsivo e JavaScript ES moderno, sem dependências externas. O catálogo é gerado por `python build.py`. Não há servidor Back-end no GitHub Pages.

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
