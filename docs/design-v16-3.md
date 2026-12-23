# Navegação editorial / Editorial navigation

## Decisão

O portfólio mantém a melhoria React da página inicial e as âncoras existentes para não quebrar referências divulgadas. Novas páginas estáticas dedicadas apresentam os projetos, laboratórios e competências, em português e inglês. Links reais permitem navegação, histórico e acesso direto; os dados de projetos e cursos são gerados por `build.py` e a busca usa o próprio conteúdo, sem API.

A identidade visual usa a fotografia original, cores associadas às áreas e contraste entre tema claro e escuro. Os ícones da aba do navegador derivam do logotipo existente. A transição local de entrada e as microinterações respeitam a preferência por movimento reduzido. A primeira tentativa com View Transition entre documentos provocou cancelamento reportado no Chromium durante troca de idioma; foi substituída por animação CSS de entrada, sem capturar ou ignorar o erro.

## Verificação

- `python build.py` regenera as páginas.
- `python -m unittest discover -s tests -v` valida os arquivos gerados, catálogo e referências locais.
- `npm test --prefix frontend` valida os modelos existentes.
- `python frontend/tests/browser_smoke.py` testa navegação e filtros no navegador.
- Não há mudança nos laboratórios existentes ou em outros repositórios.
