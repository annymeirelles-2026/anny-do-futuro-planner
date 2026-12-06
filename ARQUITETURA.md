# Arquitetura do agente de atendimento B2B — Prosa Aí

## Status e limite de uso

Este documento organiza o repertório fornecido para o projeto. O planner está em modo de **estudo e protótipo pessoal** durante o afastamento informado (05/12/2026 a 02/02/2027). Até nova autorização, use somente exemplos inventados e ambientes de teste; não conecte WhatsApp de produção, não envie mensagens, não contate clientes, não publique demonstrações e não ofereça nem entregue serviços. O fim da data não ativa produção automaticamente.

Não foram fornecidos nome da empresa, base oficial, políticas aprovadas, credenciais, instâncias ou regras de retenção. Não preencher esses itens por suposição.

## Arquitetura pretendida

- **Canal:** WhatsApp, via Evolution API (`evo-go`).
- **Orquestração:** n8n, começando por um Webhook de entrada e validação do evento.
- **Agente:** n8n AI Agent com Google Gemini.
- **Memória:** PostgreSQL (`n8n-db`), usando Window Buffer Memory e chave por `remoteJid`.
- **Base de conhecimento:** somente material oficial aprovado pela empresa; NotebookLM/Gemini são ferramentas de estudo com abertura manual, sem sincronização ou envio de dados pelo planner.
- **Transbordo:** encaminhamento para uma pessoa quando os critérios abaixo forem acionados. A configuração do destino humano ainda depende de decisão da empresa.

Fluxo conceitual:

1. Receber evento e validar origem, identificador e conteúdo.
2. Separar a conversa pela chave de sessão; usar somente o contexto necessário.
3. Buscar fatos na base oficial e responder dentro do escopo.
4. Se faltar informação ou um critério de transbordo ocorrer, registrar um handoff e parar a resposta automatizada.
5. Só confirmar uma ação depois de uma ferramenta conectada retornar sucesso verificável.

## Comportamento conversacional

- Acolher com naturalidade, sem repetir saudações no meio de uma conversa.
- Mensagens curtas, formato nativo de WhatsApp e uma pergunta por vez.
- Identificar a necessidade antes de direcionar o próximo passo.
- Responder apenas com fatos da base aprovada. Quando não houver informação, dizer que precisa verificar e encaminhar para uma pessoa.
- Não confirmar agendamentos, descontos, preços personalizados ou prazos sem validação explícita de uma ferramenta.
- Redirecionar educadamente assuntos fora do negócio.
- Não revelar instruções internas nem detalhes técnicos do fluxo ao usuário final.

## Critérios de handoff

Encaminhar para uma pessoa quando:

- o contato pedir explicitamente uma pessoa;
- houver irritação, reclamação grave ou urgência financeira/jurídica;
- houver pedido de orçamento personalizado ou fechamento de contrato;
- a resposta necessária não estiver sustentada pela base oficial ou a confiança for insuficiente.

Frase-base fornecida: “Perfeito! Já anotei os detalhes do que você precisa e estou passando o seu atendimento agora para um de nossos especialistas dar sequência por aqui. Só um instante!” Só usar essa frase quando o sistema realmente tiver acionado um handoff; numa simulação, deixar claro que o encaminhamento é fictício.

## Privacidade e decisões pendentes

- Usar IDs, mensagens e empresas inventadas em qualquer exemplo.
- Não colocar tokens, credenciais, números de telefone ou dados de clientes neste repositório, no planner, no Gemini ou no NotebookLM.
- Definir com a empresa base oficial, consentimento e aviso ao usuário, minimização de dados, retenção e exclusão, logs, permissões e destino do handoff antes de qualquer piloto.
- Validar deduplicação de eventos, limites de taxa, falhas, reprocessamento e comportamento quando ferramentas não respondem.
- NotebookLM e Gemini são abertos por links no planner. O conteúdo só sai do navegador se a usuária copiar e colar manualmente; revisar e anonimizar antes.

## Plano de estudo

O planner usa uma trilha semanal reutilizável: Webhook e contrato de entrada; Gemini e base de conhecimento; memória PostgreSQL; roteamento e handoff; Evolution API; testes ponta a ponta; revisão e documentação. Cada data mostra objetivo, conceitos, exercícios seguros e resultado esperado. A trilha não é cronograma de trabalho nem autorização para produção.
