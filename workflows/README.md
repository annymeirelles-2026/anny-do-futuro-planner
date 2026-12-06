# Exportações n8n

Guarde aqui somente backups exportados e sanitizados. Os exemplos devem continuar com `"active": false`, sem credenciais, tokens, números, dados pessoais ou endpoints de produção.

Antes de versionar:

1. Exporte o fluxo sem dados de execução fixados.
2. Remova configurações de credenciais e referências que revelem nomes/IDs privados.
3. Substitua organizações, mensagens e identificadores por exemplos `demo-*`.
4. Rode `python -m unittest discover -s tests -v` e peça uma revisão estática com `.github/prompts/agent-audit.prompt.md`.
5. Não importe ou ative um exemplo de estudo em uma instância de produção.

`b2b-demo-sanitized.json` é somente um fluxo manual de demonstração com um nó de dados fictícios.
