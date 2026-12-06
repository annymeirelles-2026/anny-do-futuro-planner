(function (root, factory) {
  const core = factory();
  if (typeof module === "object" && module.exports) module.exports = core;
  if (root) root.ProsaCore = core;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const phases = [
    { start: "2026-12-07", end: "2026-12-08", name: "Verão · Ovulatória", message: "Semana de Progressão! Dê o seu máximo.", food: "Omelete pós-movimento.", juice: "Abacaxi, hortelã e gengibre.", color: "#a77a1c", pale: "#f7f0dc" },
    { start: "2026-12-09", end: "2026-12-20", name: "Outono · Lútea", message: "Maré Baixa. Drenagem e Acolhimento.", food: "Panqueca de banana com whey.", juice: "Pepino, aipo/salsão, limão e gengibre.", color: "#a65d45", pale: "#f7eae4" },
    { start: "2026-12-21", end: "2026-12-25", name: "Inverno · Menstrual", message: "Feito é melhor que perfeito. Reduza a carga.", food: "Panqueca de banana com whey.", juice: "Beterraba, gengibre e limão.", color: "#536c93", pale: "#eaf0f8" },
    { start: "2026-12-26", end: "2027-01-02", name: "Primavera · Folicular", message: "Energia subindo! Foco nos estudos.", food: "Omelete ou suco verde.", juice: "Couve, cenoura, maçã verde e limão.", color: "#58745b", pale: "#eaf1e9" }
  ];

  const studyPlans = {
    1: {
      subject: "n8n Webhook e contrato de entrada",
      title: "Entenda a entrada antes de construir o fluxo",
      objective: "Mapear como uma mensagem fictícia chegaria ao robô, quais campos são necessários e como rejeitar uma entrada incompleta sem responder ao WhatsApp.",
      concepts: ["Webhook de teste no n8n: método, caminho e diferença entre URL de teste e produção.", "Contrato de evento mínimo: remoteJid sintético, texto fictício e horário.", "Validação, duplicidade e resposta de erro antes de qualquer agente."],
      steps: ["Desenhe: mensagem de teste → webhook → validação → registro local.", "No n8n, explore um Webhook em modo de teste e envie apenas um JSON fictício.", "Teste um payload válido e outro sem texto; anote o resultado sem conectar a WhatsApp."],
      deliverable: "Um fluxo de teste que recebe e valida um evento fictício, sem enviar mensagens.",
      links: ["n8n", "n8nDocs"],
      search: "n8n Webhook test URL JSON payload"
    },
    2: {
      subject: "Gemini AI Agent, instruções e base de conhecimento",
      title: "Ensine o agente a responder sem inventar",
      objective: "Transformar as regras de atendimento em instruções claras, limitar as respostas à base oficial e reconhecer quando o agente deve parar e pedir ajuda humana.",
      concepts: ["System prompt: papel, tom curto de WhatsApp e uma pergunta por vez.", "Respostas fundamentadas em conteúdo oficial; lacunas devem virar encaminhamento, não suposição.", "Promessas sobre preço, prazo ou agenda exigem ferramenta validada."],
      steps: ["Leia as regras em ARQUITETURA.md e separe fatos, limites e ações proibidas.", "Adicione ARQUITETURA.md manualmente ao NotebookLM e peça uma lista de fatos, lacunas e decisões em aberto.", "No Gemini, critique o prompt com casos inventados; teste FAQ conhecida, preço ausente e pedido fora do escopo."],
      deliverable: "Uma tabela privada de 3 cenários e respostas esperadas, com lacunas sinalizadas.",
      links: ["gemini", "notebooklm", "architecture"],
      search: "Gemini prompt grounded answers hallucination guardrails"
    },
    3: {
      subject: "Memória PostgreSQL por conversa",
      title: "Desenhe memória com isolamento e retenção",
      objective: "Entender a Window Buffer Memory proposta e separar o histórico de cada conversa por um identificador fictício, sem guardar informação desnecessária.",
      concepts: ["Chave de sessão por remoteJid e isolamento entre duas conversas.", "Janela de contexto: o que permanece disponível e o que fica de fora.", "Minimização, prazo de retenção e remoção de dados como requisitos de desenho."],
      steps: ["Desenhe a relação conversation → session key → janela de mensagens.", "Use dois IDs sintéticos (demo-001 e demo-002) para explicar como a memória não se mistura.", "Consulte a documentação do PostgreSQL e anote quais decisões ainda exigem aprovação da empresa."],
      deliverable: "Um diagrama ou esquema conceitual com duas conversas fictícias e regra de retenção em aberto.",
      links: ["postgresDocs", "n8nDocs", "architecture"],
      search: "n8n Postgres Chat Memory session key window buffer"
    },
    4: {
      subject: "Qualificação, guardrails e handoff humano",
      title: "Defina quando o bot deve parar e encaminhar",
      objective: "Traduzir o fluxo de qualificação e os critérios de transbordo do prompt em estados explícitos, sem prometer que um encaminhamento real aconteceu.",
      concepts: ["Acolhimento → diagnóstico com uma pergunta → resposta baseada na base → próximo passo.", "Handoff imediato: pedido por humano, reclamação/urgência, orçamento personalizado ou baixa confiança.", "Nunca confirmar agenda, desconto ou prazo sem retorno validado de ferramenta."],
      steps: ["Crie estados: recebida, entendida, respondida com fonte ou aguardando humano.", "Escreva payload de handoff fictício com resumo e motivo, sem telefone ou nome real.", "Teste os critérios de handoff com exemplos inventados e confirme que o bot não diz que enviou algo."],
      deliverable: "Uma tabela de roteamento privado com motivo, estado seguinte e frase segura.",
      links: ["n8nDocs", "gemini", "architecture"],
      search: "n8n human handoff AI agent routing guardrails"
    },
    5: {
      subject: "Evolution API: eventos e integração isolada",
      title: "Leia o formato de evento sem conectar uma conta real",
      objective: "Reconhecer a estrutura de um evento de WhatsApp e o limite entre estudar a API e operar um canal real.",
      concepts: ["Webhook de entrada e estrutura geral do evento.", "Mapeamento de remoteJid e conteúdo com validação; ignorar eventos incompatíveis.", "Credenciais, instâncias e envio são recursos de produção: não usar durante o afastamento."],
      steps: ["Leia a documentação da Evolution API sem criar ou conectar uma instância de produção.", "Desenhe um evento JSON fictício e marque os campos que o n8n precisaria validar.", "Registre como credenciais seriam armazenadas com segurança, sem gerar, copiar ou inserir chaves."],
      deliverable: "Um exemplo de payload inventado e um mapa de campos sem credenciais nem dados pessoais.",
      links: ["evolutionDocs", "n8nDocs", "architecture"],
      search: "Evolution API webhook WhatsApp event payload documentation"
    },
    6: {
      subject: "Laboratório de testes ponta a ponta",
      title: "Prove o comportamento antes de pensar em produção",
      objective: "Testar as regras do agente com cenários sintéticos e registrar o que deveria acontecer em cada etapa do fluxo.",
      concepts: ["Casos positivos, dados ausentes, repetição e entradas fora do escopo.", "Critérios de aceite observáveis para cada resposta.", "Falha segura: não inventar, não confirmar e sinalizar revisão humana."],
      steps: ["Monte casos fictícios: FAQ conhecida, preço ausente, pedido por atendente e reclamação urgente.", "Para cada caso, escreva resposta esperada, decisão de roteamento e resultado que não pode ocorrer.", "Execute apenas simulações locais/de teste e marque divergências para corrigir depois."],
      deliverable: "Uma matriz de pelo menos quatro cenários, resultados esperados e pendências.",
      links: ["n8n", "gemini", "notebooklm", "architecture"],
      search: "AI agent chatbot test cases hallucination human handoff"
    },
    0: {
      subject: "Revisão leve e documentação",
      title: "Feche a semana sem abrir novas frentes",
      objective: "Consolidar o que aprendeu, registrar dúvidas e parar por aí. Revisão e descanso também fazem parte do plano.",
      concepts: ["O que já está confirmado na arquitetura e o que ainda é hipótese.", "Pendências que dependem de aprovação ou informação oficial da empresa.", "Nenhuma credencial, dado real, publicação ou contato deve entrar na revisão."],
      steps: ["Revise suas notas e escolha um único aprendizado para guardar.", "Atualize a lista local de dúvidas e dependências, sem criar prazo de entrega.", "Se estiver cansada, pule a revisão; não há tarefa de recuperação obrigatória."],
      deliverable: "Uma nota privada com aprendizado, dúvida principal e próximo tema de estudo.",
      links: ["architecture", "notebooklm"],
      search: "software architecture decision log study review"
    }
  };

  function getPhase(date) {
    return phases.find((phase) => date >= phase.start && date <= phase.end) || null;
  }

  function defaultWeather(date) {
    return date >= "2026-12-07" && date <= "2026-12-11";
  }

  function getStudyPlan(date) {
    const weekday = new Date(date + "T12:00:00").getDay();
    return studyPlans[weekday];
  }

  function escapeIcs(value) {
    return String(value || "").replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  }

  function utcStamp(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function foldLine(line) {
    let result = "";
    let segment = "";
    let bytes = 0;
    for (const character of line) {
      const size = new TextEncoder().encode(character).length;
      if (bytes + size > 73) {
        result += segment + "\r\n ";
        segment = "";
        bytes = 0;
      }
      segment += character;
      bytes += size;
    }
    return result + segment;
  }

  function buildIcs(date, events, now) {
    const stamp = utcStamp(now || new Date());
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Prosa Ai//Anny do Futuro//PT-BR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH"
    ];
    events.filter((event) => event.start && event.end && event.end <= "21:00").forEach((event) => {
      const start = new Date(date + "T" + event.start + ":00");
      const end = new Date(date + "T" + event.end + ":00");
      lines.push(
        "BEGIN:VEVENT",
        "UID:" + date.replace(/-/g, "") + "-" + escapeIcs(event.id) + "@prosaai.local",
        "DTSTAMP:" + stamp,
        "DTSTART:" + utcStamp(start),
        "DTEND:" + utcStamp(end),
        "SUMMARY:" + escapeIcs(event.title),
        "DESCRIPTION:" + escapeIcs(event.description),
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    return lines.map(foldLine).join("\r\n") + "\r\n";
  }

  return { getPhase, defaultWeather, getStudyPlan, buildIcs };
});
