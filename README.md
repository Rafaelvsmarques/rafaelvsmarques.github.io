# Rafael Marques — Portfólio profissional

Site bilíngue estático, responsivo e acessível por design, hospedável no GitHub Pages. Inclui catálogo de 20 projetos educacionais, pesquisa, filtros, tema claro/escuro, verificador de contraste WCAG e calculadora demonstrativa FAROL.

## Executar localmente
```sh
python -m http.server 8000
```
Acesse http://localhost:8000. O site usa HTML semântico, CSS responsivo e JavaScript ES moderno, sem dependências externas. O catálogo é gerado por `python build.py`. Não há servidor Back-end no GitHub Pages.

## Validação
```sh
python -m unittest discover -s tests -v
node --check app.js
```
As validações estruturais não equivalem a uma auditoria completa WCAG. Projetos de estudo têm escopo e limitações em seus próprios repositórios. Não são experiência comercial comprovada.

## Autoria e privacidade
Identidade visual, fotografia e capa FAROL fornecidas e autorizadas por Rafael Marques para esta publicação. Fotos, marca e obra editorial não são oferecidas sob licença de reutilização. O currículo público não contém contatos privados, clientes ou dados de processos. Implementação e documentação elaboradas com assistência de IA e revisão técnica demonstrável; não atribuir autoria exclusivamente humana. Project data are synthetic; no private case data are included.

English interface: [en.html](en.html). Professional profile: [LinkedIn](https://www.linkedin.com/in/rafaelvsmarques33/).
