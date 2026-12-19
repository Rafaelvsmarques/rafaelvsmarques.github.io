# Optional local-model evaluation | Avaliação opcional com modelo local

Reproduza três casos sintéticos de geração fundamentada em uma resposta estruturada. A interface de avaliação no portfólio usa esses mesmos casos; o script Python permite avaliação **opcional** com um modelo que você já instalou no Ollama, sem chaves ou serviços externos. O script não baixa modelos. Não use dados pessoais ou informações de clientes.

```sh
python tools/ollama_grounding_eval.py --fixture
python -m unittest discover -s tests -v
# Apenas se o Ollama estiver em execução com um modelo local instalado:
python tools/ollama_grounding_eval.py --model NOME_DO_MODELO_LOCAL
```

A opção `--fixture` ensaia respostas conhecidas, **não mede um LLM**. O modo `--model` usa apenas o endpoint loopback 127.0.0.1:11434, sem proxy ou redirecionamento. Modelos cloud e URLs são rejeitados. O resultado é uma checagem restrita de contrato JSON, IDs de fonte, igualdade textual e abstenção. Não certifica factualidade geral, segurança, qualidade de LLM, nem prevê desempenho empresarial.

Source: [Ollama Generate API](https://docs.ollama.com/api/generate). Code developed with documented AI assistance. Verify the actual model separately; no model benchmark is claimed by the published page.
