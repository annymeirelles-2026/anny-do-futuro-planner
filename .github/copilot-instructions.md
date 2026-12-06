# Contexto do repositório — Anny do Futuro

Este repositório privado mantém o planner, os materiais de estudo e protótipos sanitizados do agente de atendimento B2B Prosa Aí. A arquitetura de referência está em `ARQUITETURA.md`.

## Situação e limites

- O afastamento informado vai até 02/02/2027. Até nova autorização, limite recomendações a estudo e protótipos pessoais com dados fictícios.
- Não proponha contato com clientes, prospecção, entrega comercial, serviço pago, publicação de demo, operação de WhatsApp real, produção ou obrigações diárias de commit/push.
- O término do afastamento não é autorização automática para produção.
- Não há prazo de entrega nem propostas específicas informados. Não invente datas, escopo de clientes ou metas de certificação. CPA foi concluída.
- O workflow de clima é somente leitura: não cria Issues, não faz commits e não envia mensagens.

## Stack e padrões

- Stack de estudo: n8n, PostgreSQL, Evolution API (`evo-go`), Python, GitHub Actions e Gemini.
- Mantenha prompts de agentes em `prompts/*.md`, com `# Papel`, `# Contexto`, `# Regras Rígidas`, `# Formato de Saída` e `# Exemplos (Few-Shot)`.
- Versione apenas exportações n8n desativadas e sanitizadas. Remova credenciais, tokens, números e dados pessoais; não substitua segredos por valores reais em exemplos.
- Use identidades, payloads, organizações e conversas fictícias nos testes.
- NotebookLM e Gemini são abertos manualmente; o planner não sincroniza nem envia dados para eles.
- Sinalize falhas silenciosas, impacto de tokens/latência e um próximo passo seguro de até 30 minutos, sem transformar isso em cobrança ou prazo.
- Preserve acessibilidade, persistência local e exportação ICS sem tarefas depois das 21h.

## Definition of done para protótipos

1. Comportamento e limitações documentados.
2. Testes reproduzíveis com dados fictícios.
3. Sem credenciais, chamadas de produção ou escrita externa não autorizada.
4. Erros explícitos e caminho de handoff humano descrito, nunca simulado como se tivesse ocorrido.
