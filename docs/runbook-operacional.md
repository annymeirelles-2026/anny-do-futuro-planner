# Runbook de contingência — protótipo privado

Este runbook descreve como interpretar a previsão e estudar falhas do protótipo. Não é um procedimento autorizado de operação comercial. O workflow climático tem apenas permissão `contents: read` e publica um resumo na execução do Actions; não cria Issues nem altera arquivos.

## Previsão e modo interno

- Local: latitude `-22.547`, longitude `-42.642`, timezone `America/Sao_Paulo`.
- Radar visual: [Windy — camada de tempestades, zoom 9](https://www.windy.com/pt/-Menu/menu?thunder,-22.547,-42.642,9).
- O planner sugere **Modo Bunker Indoor** se o código WMO for `>=95` ou CAPE atingir `1000 J/kg`. Esse valor de CAPE é uma heurística configurável, não um alerta oficial.
- Sem sinal de tempestade, a janela externa opcional é alinhada ao bloco de movimento das 08:00 e só aparece quando UV, precipitação e vento atendem aos limites configurados. Movimento depende de conforto, orientação de saúde e condições observadas.
- Previsões podem errar ou ficar indisponíveis. CAPE ausente, falha da API ou dados antigos não significam tempo seguro: confira o Windy e alertas oficiais locais antes de qualquer saída.

## Quando houver sinal de tempestade

1. Use uma alternativa dentro de casa e mantenha qualquer estudo privado opcional; não crie tarefa de trabalho nem obrigação de commit.
2. Confira o radar Windy e orientações oficiais de Defesa Civil; o limiar do planner não substitui alertas.
3. Evite atividade ao ar livre durante trovoadas. Siga orientações locais e do fabricante para proteger equipamentos elétricos; não manuseie cabos ou tomadas expostos a condições inseguras.
4. O planner não agenda exercício intenso, não modifica medicação e não fornece orientação clínica.

## Falhas do serviço meteorológico

- Se Open-Meteo falhar, exiba o erro no painel e mantenha a previsão como **desconhecida**; não afirme que o dia está seguro.
- Use o link Windy como conferência manual. O modo chuva/sol pode ser alterado manualmente e fica salvo localmente por data.
- O workflow deve falhar visivelmente se a resposta HTTP ou o JSON forem inválidos; não criar resumo de sucesso com dados faltantes.
- Não adicionar token ou API key: a consulta configurada usa endpoint público sem autenticação.

## Falhas do agente (somente estudo)

- Sem fato na base: não completar com suposição; registrar a lacuna e preparar handoff fictício.
- Ferramenta indisponível: não confirmar agenda, mensagem ou encaminhamento; registrar que a simulação falhou.
- Memória misturada: parar o teste, usar IDs sintéticos distintos e revisar a chave de sessão.
- Possível segredo em export: remover o arquivo do commit e pedir rotação ao responsável autorizado; não copiar o valor para Issues ou logs.
