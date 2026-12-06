# Roadmap de estudos — agente B2B Prosa Aí

## Situação

CPA está concluída. Nenhuma certificação nova ou data de entrega foi informada; não criar metas de prova nem prazos fictícios. O foco atual é entender e prototipar privadamente o agente descrito em `ARQUITETURA.md`.

O afastamento informado segue até 02/02/2027. Cada atividade abaixo é estudo opcional com dados sintéticos, sem contato com cliente, produção, serviço, publicação ou entrega comercial. O ritmo pode ser pausado; não existe meta diária de commit.

## Ciclo semanal

| Dia | Matéria | Exercício seguro | Resultado de estudo |
| --- | --- | --- | --- |
| Segunda | n8n Webhook, método, payload e validação | Receber JSON fictício com `remoteJid=demo-001`; testar campo ausente | Contrato de evento mínimo |
| Terça | Gemini AI Agent, instruções e base oficial | Adicionar `ARQUITETURA.md` manualmente ao NotebookLM; testar prompt no Gemini com casos inventados | Matriz fato/lacuna/decisão e três respostas esperadas |
| Quarta | PostgreSQL, Window Buffer Memory, isolamento e retenção | Desenhar duas sessões `demo-*`, sem banco de produção | Diagrama de memória e perguntas de privacidade |
| Quinta | MERC/EDIRC, roteamento e handoff | Escrever critérios para pedido de humano, urgência e orçamento personalizado | Tabela estado → ação → resposta segura |
| Sexta | Evolution API e webhooks | Ler documentação e mapear um evento JSON inventado; não criar instância | Mapa de campos, sem credenciais |
| Sábado | Testes de conversa e falhas | Simular FAQ, preço ausente, reclamação e pedido fora do escopo | Casos e resultados esperados |
| Domingo | Revisão leve, documentação ou descanso | Registrar uma dúvida ou encerrar a semana | Nota privada opcional |

## Próximos ciclos

1. **Fundamentos:** compreender os componentes e mapear os limites desconhecidos.
2. **Protótipo isolado:** desenhar fluxo manual, payload sintético, contrato do agente e estados de handoff.
3. **Qualidade:** revisar validação, duplicidade, memória, falhas de ferramentas e casos de teste.
4. **Documentação:** atualizar diagrama, decisões e pendências para a empresa. Isso não é uma entrega aprovada.

O mesmo ciclo semanal pode ser repetido com mais profundidade. Nenhuma etapa libera automaticamente integrações reais. Produção depende de autorização posterior, aprovação da empresa, base oficial, destino de handoff, tratamento de dados e validação ponta a ponta.

## Critérios de aprendizagem

- Consigo explicar o papel de cada nó sem expor dados reais.
- O agente separa fato documentado de informação ausente.
- Preço, prazo e agenda não são prometidos sem ferramenta que confirme.
- Os testes cobrem handoff, erro, duplicidade e contexto separado.
- Todas as credenciais e identidades nos exemplos são fictícias.
