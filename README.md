# Rafael Marques — Portfólio profissional

[Visitar o portfólio](https://rafaelvsmarques.github.io/) · [English](https://rafaelvsmarques.github.io/en.html) · [简体中文](https://rafaelvsmarques.github.io/zh.html) · [Laboratórios](labs/) · [Testes](tests/)

Organizei meus projetos em torno de problemas que encontro em suporte, desenvolvimento e perícia digital. Use a busca do site para explorar um tema ou comece por uma destas perguntas.

| Pergunta | Projeto |
| --- | --- |
| Como investigar uma integração instável? | [API Incident Lab](https://github.com/Rafaelvsmarques/api-incident-lab) |
| Como acompanhar a custódia de um arquivo? | [Evidence Ledger](https://github.com/Rafaelvsmarques/evidence-ledger) |
| Quando encaminhar um chamado para revisão humana? | [Trilha MG](https://github.com/Rafaelvsmarques/trilha-mg) · [Triagem e custos](https://rafaelvsmarques.github.io/labs/trilha-mg/) · [Integração corporativa](https://rafaelvsmarques.github.io/labs/trilha-mg/enterprise.html) |
| Como organizar mudanças de TI e validar critérios de aceite? | [Mudança em Fluxo](https://rafaelvsmarques.github.io/mudanca-em-fluxo/) · [Código](https://github.com/Rafaelvsmarques/mudanca-em-fluxo) |

A interface usa React, TypeScript e Vite. As páginas em HTML mantêm o conteúdo acessível quando o JavaScript está desativado.

## Cinco simulações para experimentar

Escolha um cenário e altere um valor para conferir o resultado. Os exemplos usam dados fictícios. As confirmações ficam na sessão do navegador.

| Projeto e código | O que experimentar | Abrir a demonstração |
| --- | --- | --- |
| [RotaPonte Mobility](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/demos/rotaponte-mobility) | Veja o preço de um passeio com desconto. | [Português](https://rafaelvsmarques.github.io/demos/rotaponte-mobility/?lang=pt-BR) · [English](https://rafaelvsmarques.github.io/demos/rotaponte-mobility/?lang=en) · [简体中文](https://rafaelvsmarques.github.io/demos/rotaponte-mobility/?lang=zh-Hans) |
| [CircularLink](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/demos/circularlink) | Calcule quanto de um lote foi recuperado. | [Português](https://rafaelvsmarques.github.io/demos/circularlink/?lang=pt-BR) · [English](https://rafaelvsmarques.github.io/demos/circularlink/?lang=en) · [简体中文](https://rafaelvsmarques.github.io/demos/circularlink/?lang=zh-Hans) |
| [PonteComex](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/demos/pontecomex) | Confira o valor de uma fatura com frete. | [Português](https://rafaelvsmarques.github.io/demos/pontecomex/?lang=pt-BR) · [English](https://rafaelvsmarques.github.io/demos/pontecomex/?lang=en) · [简体中文](https://rafaelvsmarques.github.io/demos/pontecomex/?lang=zh-Hans) |
| [ComputeBridge](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/demos/computebridge) | Compare capacidade, custo e prazo. | [Português](https://rafaelvsmarques.github.io/demos/computebridge/?lang=pt-BR) · [English](https://rafaelvsmarques.github.io/demos/computebridge/?lang=en) · [简体中文](https://rafaelvsmarques.github.io/demos/computebridge/?lang=zh-Hans) |
| [TrustBridge](https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/demos/trustbridge) | Confira se uma credencial foi revogada. | [Português](https://rafaelvsmarques.github.io/demos/trustbridge/?lang=pt-BR) · [English](https://rafaelvsmarques.github.io/demos/trustbridge/?lang=en) · [简体中文](https://rafaelvsmarques.github.io/demos/trustbridge/?lang=zh-Hans) |

## Executar localmente
```sh
python -m http.server 8000
```
Acesse http://localhost:8000. A interface React usa o catálogo único de `build.py`. Sem JavaScript ou se a melhoria React falhar, a página HTML original continua disponível. Não há servidor Back-end no GitHub Pages.

## Validação
```sh
python -m unittest discover -s tests -v
node --check app.js
node --test site-model.test.mjs labs/*/*.test.mjs historico/service-desk/metrics.test.mjs
npm test --prefix frontend
```
Para executar os testes de navegação com Chromium:

```sh
python -m pip install playwright==1.62.0
python -m playwright install chromium
python frontend/tests/browser_smoke.py
```

A verificação cobre pesquisa, filtros, idioma, simuladores, visualização móvel, fallback HTML e carregamento dos laboratórios. O GitHub Actions reproduz os testes em ambiente Linux. 

As validações estruturais não equivalem a uma auditoria completa WCAG. Projetos de estudo têm escopo e limitações em seus próprios repositórios. São exercícios e demonstrações, não sistemas em produção.

## Autoria e privacidade
Identidade visual, fotografia e capa FAROL fornecidas e autorizadas por Rafael Marques para esta publicação. Fotos, marca e obra editorial não são oferecidas sob licença de reutilização. O currículo público não contém contatos privados, clientes ou dados de processos. A implementação e a documentação contam com assistência de IA. Project data are synthetic; no private case data are included.

English interface: [en.html](en.html). Professional profile: [LinkedIn](https://www.linkedin.com/in/rafaelvsmarques33/).

## Laboratórios web / Web labs
- [Workflow DAG Lab](labs/workflow-dag-lab/) — planejamento de etapas e caminho crítico.
- [Access Review Desk](labs/access-review-desk/) — revisão simulada de acesso.
- [SLO Budget](labs/slo-budget/) — orçamento de erros.
- [Data Quality Studio](labs/data-quality-studio/) — validação de registros.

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

## Segurança, suporte e governança
- [Dependency Review Desk](labs/dependency-review-desk/) — versões e revisão de licenças fictícias.
- [Capacity Planner](labs/capacity-planner/) — simulação de capacidade e backlog.
- [Change Risk Register](labs/change-risk-register/) — revisão de mudanças e controles simulados.

[Estudos históricos hospedados](historico/README.md)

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

`frontend/src/catalog.json` é gerado pelo catálogo Python; não editar manualmente. O bundle de produção em `frontend-dist/` é incluído no Pages. React/TypeScript são tecnologias de aprendizagem, não evidência de atuação profissional comercial. O catálogo reúne 46 projetos, incluindo 20 demonstrações interativas. Os exercícios históricos permanecem disponíveis.

## Interface e avaliação
React 19.3.1, TypeScript 7.1.2, Vite 8.4.4 (Rolldown), Lucide e Simple Icons; dependências travadas em package-lock. Interface com ícones locais, grupos de competências por evidência, seis destaques de projetos, avaliação interativa de respostas simuladas e metadados bilíngues. Nenhum serviço de LLM é chamado pela página. Consulte [avaliação opcional local](tools/README.md) e seu escopo. 
A ilustração de tecnologias `branding/stack.svg` usa ícones Simple Icons (CC0; marcas pertencem aos titulares) e composição original. Pode ser regenerada com `cd frontend && node make-branding.mjs`.
