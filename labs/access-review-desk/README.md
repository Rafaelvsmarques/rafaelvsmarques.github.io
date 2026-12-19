# Access Review Desk

Revise permissões fictícias segundo menor privilégio e segregação de funções, com motivos explícitos e revisão humana.

## Problema e solução / Problem and solution
Excesso de privilégios e concessões indefinidas dificultam governança. O motor aplica uma matriz fictícia de permissões e sinaliza aprovações sensíveis, renovações e prazos longos.
Rules-based least-privilege and access-expiry review. No identity provider or actual access changes.
## Arquitetura
Formulário → normalização → regras de política → justificativas → decisão humana. As regras de exemplo não substituem políticas reais de uma organização.
Reference: [OWASP identity and privilege abuse](https://genai.owasp.org/agentic-applications-2026/asi03-identity-and-privilege-abuse/).

## Executar / Run
From the website repository root: `python -m http.server 8000`. Open `http://localhost:8000/labs/access-review-desk/`. Test: `node --test labs/access-review-desk/model.test.mjs`. Zero runtime dependencies.

## Autoria / Attribution
Projeto educacional original de portfólio, desenvolvido com assistência de IA; não representa produto em operação ou trabalho comercial comprovado. Dados sintéticos, sem credenciais. Shared stylesheet is part of the RM portfolio.
