---
mode: 'agent'
description: 'Audita estaticamente um export sanitizado de n8n e o prompt associado.'
---
Faça revisão estática dos arquivos JSON em `/workflows` e dos prompts em `/prompts`. Não importe, execute ou ative fluxos.

Para cada fluxo, verifique:
- credenciais, tokens, números, dados pessoais ou nomes de cliente que deveriam ter sido removidos; nunca reproduza o valor encontrado;
- risco de falha silenciosa, validação ausente, reprocessamento e idempotência de webhooks;
- regras do agente: fatos sem fonte, promessa de preço/prazo/agendamento sem ferramenta, pergunta múltipla, ausência de handoff ou falsa confirmação;
- chamadas desnecessárias de LLM, tamanho de contexto, tokens e latência;
- se o fluxo está desativado e usa somente dados fictícios.

Retorne achados por severidade, arquivo/nó, evidência sanitizada, consequência e correção segura. Inclua (a) risco de falha silenciosa, (b) otimização de tokens/latência e (c) um próximo passo de estudo executável em menos de 30 minutos, sem transformar isso em prazo de entrega.

Não compartilhe segredos, não execute chamadas externas, não altere arquivos sem pedido e não recomende produção durante o afastamento informado. Se encontrar possível credencial, reporte apenas o nome do arquivo/nó e recomende remoção e rotação pelo responsável autorizado.
