# CSV Release Guard

Exportação estrita de registros sintéticos. Lista fixa de campos e domínios, identificadores únicos, células entre aspas e diagnóstico sem conteúdo rejeitado. Arquivo gerado localmente após aprovação de todos os registros. Não constitui garantia universal contra formula injection ou mecanismo de anonimização.

## Execução
Abra o site por GitHub Pages ou execute `python -m http.server 8000` na raiz do portfólio e acesse `/labs/csv-release-guard/`.

## Testes
```sh
node --test labs/csv-release-guard/model.test.mjs
```

## Escopo e autoria
Laboratório de aprendizagem independente em JavaScript moderno, HTML e CSS compartilhado. Utiliza dados sintéticos. Implementação com assistência de IA, documentação e testes unitários; revisão visual e de acessibilidade completa não são alegadas.
