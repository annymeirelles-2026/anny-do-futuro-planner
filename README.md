# Anny do Futuro — Planner privado

> **Radar de tempestades:** [Abrir Windy em -22.547, -42.642 (zoom 9)](https://www.windy.com/pt/-Menu/menu?thunder,-22.547,-42.642,9)

Planner estático e privado para estudar a arquitetura do agente B2B da Prosa Aí, guardar protótipos sem dados reais e apoiar a rotina pessoal.

## Painel de configuração

| Indicador | Configuração |
| --- | --- |
| Repositório | Privado |
| Afastamento informado | Até 02/02/2027 |
| Uso permitido no período | Estudo e protótipos privados com dados fictícios |
| Prazo de entrega | Não informado; não estimar nem inventar |
| Previsão | Open-Meteo para -22.547, -42.642; revisar no Windy |
| Limiar CAPE | 1000 J/kg, heurística ajustável, não é alerta oficial |
| Escrita automática no GitHub | Desativada: sem criação diária de Issues ou commits |

O workflow climático roda às 06:30 em `America/Sao_Paulo` (09:30 UTC) e publica uma síntese somente no resumo da execução do GitHub Actions. Ele não cria Issues, não faz commits, não envia mensagens e usa somente permissões de leitura. O planner também busca a previsão da data selecionada ao ser aberto e sugere uma janela externa opcional entre 08:00 e 09:00 quando os dados atendem aos limites configurados. Datas fora do horizonte de previsão aparecem como desconhecidas, nunca como seguras. A previsão é indicativa: confira avisos oficiais e o radar antes de decidir atividades externas.

## Abrir e testar

Sirva os arquivos por HTTP local (necessário para carregar a configuração da previsão; abrir `index.html` via `file://` pode ser bloqueado pelo navegador):

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`. O painel abre no dia local atual, com 07/12/2026 como data inicial mínima. Checklist e anotações ficam no `localStorage` do navegador. A previsão envia apenas data e coordenadas públicas ao Open-Meteo; Gemini e NotebookLM são links manuais e não recebem dados pelo app.

Execute os testes de previsão e segurança do fluxo de demonstração:

```powershell
python -m unittest discover -s tests -v
```

O teste JavaScript opcional usa o runner nativo do Node:

```powershell
node --test tests/app-core.test.js
```

## Estrutura

- `.github/copilot-instructions.md`: contexto e limites do repositório.
- `.github/prompts/`: revisão de prazo e auditoria estática de fluxos.
- `.github/ISSUE_TEMPLATE/daily-planner.yml`: registro manual de estudo, sem prazos ou tarefas de cliente.
- `.github/workflows/weather-planner-sync.yml`: previsão somente leitura, diária às 06:30 local.
- `prompts/`: system prompt versionado, ainda não aprovado para produção.
- `workflows/`: exportações de estudo desativadas e sem credenciais.
- `docs/`: trilha técnica e runbook de contingência.
- `config/weather.json`: coordenadas e limiares meteorológicos ajustáveis.

## Limites atuais

CPA está concluída; não há certificação nova definida. Não foram fornecidas propostas específicas nem um prazo comercial, então a caixa de propostas do planner começa vazia e a revisão de sprint deve apontar o prazo como não informado. Até nova autorização, não conecte WhatsApp real, não contate clientes, não publique demo, não ofereça serviços, não crie Issues diárias nem imponha rotina de commits. O fim do afastamento não ativa produção automaticamente.

## Materiais

- [Arquitetura do agente B2B](ARQUITETURA.md)
- [Roadmap de estudos](docs/roadmap-estudos.md)
- [Runbook operacional](docs/runbook-operacional.md)
- [Arquivo de exemplo n8n sanitizado](workflows/b2b-demo-sanitized.json)
