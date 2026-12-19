# Subnet Plan

Calcula CIDR IPv4 com aritmética exata e validação de entrada. Não testa conectividade, não acessa hosts e não substitui o planejamento de produção. /31 segue a interpretação de enlace ponto a ponto; /32 representa rota de host.

## Execução
Abra o site por GitHub Pages ou execute `python -m http.server 8000` na raiz do portfólio e acesse `/labs/subnet-plan/`.

## Testes
```sh
node --test labs/subnet-plan/model.test.mjs
```

## Escopo e autoria
Laboratório de aprendizagem independente em JavaScript moderno, HTML e CSS compartilhado. Utiliza dados sintéticos. Implementação com assistência de IA, documentação e testes unitários; revisão visual e de acessibilidade completa não são alegadas.
