document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "anny_futuro_planner_v3";

  // 1. DADOS DAS 4 FASES DO CICLO MENSTRUAL & SUCOS FUNCIONAIS
  const CYCLE_PHASES = [
    {
      minDay: 1,
      maxDay: 5,
      name: "Fase Menstrual",
      season: "Inverno Interior • Recolhimento & Renovação",
      energy: "Energia introspectiva e baixa. Priorize descanso ativo, alongamento, mobilidade leve e preservação mental.",
      juiceName: "Suco de Sangue (Reposição de Ferro & Energia)",
      juiceRecipe: "1/2 beterraba crua pequena + 1 rodela de gengibre + suco de 1 limão + 200ml de água filtrada.",
      juiceBenefit: "Rico em nitratos naturais, ferro e vitamina C para oxigenação e vitalidade."
    },
    {
      minDay: 6,
      maxDay: 13,
      name: "Fase Folicular",
      season: "Primavera Interior • Construção & Clareza Cognitiva",
      energy: "Estrogênio em ascensão: foco alto para estudos técnicos (n8n, APIs, código) e progressão de carga nos treinos.",
      juiceName: "Suco Detox (Clareza & Vitalidade Hepática)",
      juiceRecipe: "1 folha de couve + 1/2 cenoura + 1/2 maçã verde + suco de 1 limão + 200ml de água.",
      juiceBenefit: "Favorece a metabolização hormonal, saciedade e foco mental sustentado."
    },
    {
      minDay: 14,
      maxDay: 16,
      name: "Fase Ovulatória",
      season: "Verão Interior • Alta Performance & Comunicação",
      energy: "Pico de energia física e verbal. Momento ideal para reuniões comerciais, prospecção da Prosa Aí e treinos intensos.",
      juiceName: "Suco Antioxidante (Proteção Celular & Vigor)",
      juiceRecipe: "2 fatias de abacaxi + folhas frescas de hortelã + 1 rodela de gengibre + 200ml de água gelada.",
      juiceBenefit: "Ação anti-inflamatória natural (bromelina) e refrescância pós-treino."
    },
    {
      minDay: 17,
      maxDay: 40,
      name: "Fase Lútea",
      season: "Outono Interior • Cadência Controlada & Drenagem",
      energy: "Progesterona dominante: mantenha cadência controlada nos treinos, priorize drenagem linfática e finalização de pendências.",
      juiceName: "Suco Drenagem (Desinchar & Equilíbrio Hídrico)",
      juiceRecipe: "1/3 de pepino com casca + 1 talo de aipo/salsão + suco de 1 limão + gengibre + 200ml de água.",
      juiceBenefit: "Auxilia na redução de retenção líquida e no conforto digestivo pré-menstrual."
    }
  ];

  // 2. REFLEXÕES DOS 5 ANÉIS (MUSASHI) + PRINCÍPIO HERMÉTICO DO RITMO
  const REFLECTIONS = [
    {
      ring: "⚔️ Anel da Terra • Constância",
      quote: "Conheça as coisas pequenas e as coisas grandes; pelo movimento constante e disciplinado da Terra, constrói-se o caminho inabalável."
    },
    {
      ring: "🌊 Anel da Água • Fluidez Cíclica",
      quote: "Como a água que assume a forma do recipiente sem perder sua essência, adapte o ritmo ao seu ciclo hormonal sem abandonar o propósito."
    },
    {
      ring: "🔥 Anel do Fogo • Ação Estratégica",
      quote: "No combate e nos negócios, perceba o instante decisivo. Aja com precisão no bloco de foco profundo e elimine o desperdício de energia."
    },
    {
      ring: "🍃 Anel do Vento • Discernimento",
      quote: "Observar outros caminhos serve para aprimorar o próprio. Mantenha o discernimento claro sobre o que merece seu tempo e o que é ruído."
    },
    {
      ring: "✨ Anel do Vazio • Silêncio & Clareza",
      quote: "Onde não há confusão nem excesso de telas, surge a verdadeira clareza. Honre o Ritual do Vazio às 21h30 para despertar inteira."
    }
  ];

  // 3. TREINOS (KB 10KG, CALISTENIA & 5KM)
  const WORKOUTS = {
    treinoA: {
      title: "Treino A — Glúteos, Pernas & Core (Kettlebell 10kg • Cadência Lenta)",
      note: "Execute cada repetição com 3 segundos na fase excêntrica (descida) para máxima firmeza e recrutamento muscular.",
      exercises: [
        { name: "Agachamento Goblet com Kettlebell 10kg (cadência 3-1-1)", sets: "4x 12–15" },
        { name: "Stiff / Levantamento Terra Romeno com Kettlebell 10kg", sets: "4x 12" },
        { name: "Elevação Pélvica Unilateral ou com KB 10kg no quadril", sets: "4x 15" },
        { name: "Afundo Recuo Alternado com Kettlebell 10kg", sets: "3x 10/lado" },
        { name: "Prancha Abdominal Isométrica + Dead Bug controlado", sets: "3x 45s" }
      ]
    },
    treinoB: {
      title: "Treino B — Braços, Costas, Postura & Abdômen (Kettlebell 10kg)",
      note: "Foco em firmeza de tríceps, sustentação escapular e estabilidade de core.",
      exercises: [
        { name: "Remada Unilateral Serrote com Kettlebell 10kg", sets: "4x 12/lado" },
        { name: "Flexão de Braços (Solo ou Inclinada controlada)", sets: "4x 8–12" },
        { name: "Desenvolvimento Unilateral de Ombro com KB 10kg", sets: "3x 10/lado" },
        { name: "Tríceps Francês com Kettlebell 10kg (duas mãos)", sets: "3x 12–15" },
        { name: "Halo com Kettlebell 10kg + Abdominal Infra", sets: "3x 10/lado" }
      ]
    },
    cardio5k: {
      title: "Cardio — Corrida 5 km na Orla (Praia do Forte)",
      note: "Ritmo aeróbico confortável (Zona 2) para saúde mitocondrial e drenagem natural.",
      exercises: [
        { name: "Aquecimento: mobilidade de tornozelos, quadril e trote leve", sets: "5 min" },
        { name: "Corrida contínua 5 km (respiração ritmada)", sets: "30–35 min" },
        { name: "Desaquecimento: caminhada + hidratação com eletrólitos/água", sets: "5 min" }
      ]
    }
  };

  // 4. LOGÍSTICA CÍCLICA DA SEMANA (CASA & MERCADO)
  const LOGISTICS_MODES = {
    casa: {
      badge: "🧹 Limpeza & Organização da Casa",
      banner: "Segundas, Quartas e Sextas: manutenção leve em 15 min para manter o lar sereno.",
      items: [
        { id: "casa_15", text: "Organizar 1 cômodo por 15 min com música" },
        { id: "casa_pia", text: "Deixar pia limpa e roupas recolhidas" },
        { id: "casa_mesa", text: "Manter mesa de trabalho livre para o dia seguinte" }
      ]
    },
    mercado: {
      badge: "🛒 Pós-Corrida: Fazer Mercado",
      banner: "Terças, Quintas e Sábados: aproveitar o retorno da corrida 5km para repor frescos.",
      items: [
        { id: "merc_prot", text: "Repor proteínas (ovos, sassami/frango, atum/sardinha)" },
        { id: "merc_suco", text: "Repor ingredientes dos sucos funcionais (limão, gengibre, folhas, frutas)" },
        { id: "merc_base", text: "Conferir itens básicos da semana (aveia, café, flocão)" }
      ]
    },
    domingo: {
      badge: "🌿 Descanso & Planejamento Leve",
      banner: "Domingo: descanso ativo, natureza e revisão serena da semana.",
      items: [
        { id: "dom_off", text: "Descanso físico e mental sem cobranças" },
        { id: "dom_plan", text: "Revisar prioridades da semana em 15 minutos" }
      ]
    }
  };

  const WEEK_DAYS = [
    { index: 1, short: "Seg", name: "Segunda-feira", mode: "casa" },
    { index: 2, short: "Ter", name: "Terça-feira", mode: "mercado" },
    { index: 3, short: "Qua", name: "Quarta-feira", mode: "casa" },
    { index: 4, short: "Qui", name: "Quinta-feira", mode: "mercado" },
    { index: 5, short: "Sex", name: "Sexta-feira", mode: "casa" },
    { index: 6, short: "Sáb", name: "Sábado", mode: "mercado" }
  ];

  // ESTADO PADRÃO PERSISTIDO NO LOCALSTORAGE
  const defaultState = {
    cycleStart: "2026-11-22",
    cycleLength: 28,
    checks: {},
    logisticsChecks: {},
    logisticsView: "today",
    waterLiters: 0,
    waterDay: "",
    activeWorkout: "treinoA",
    reflectionIndex: null,
    weeklyHistory: {},
    studyLog: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        checks: parsed.checks || {},
        logisticsChecks: parsed.logisticsChecks || {},
        weeklyHistory: parsed.weeklyHistory || {},
        studyLog: parsed.studyLog || {}
      };
    } catch (e) {
      return { ...defaultState };
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // DATA ATUAL (LOCAL)
  const now = new Date();
  const todayIso = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  // Água zera sozinha a cada novo dia
  if (state.waterDay !== todayIso) {
    state.waterLiters = 0;
    state.waterDay = todayIso;
    saveState();
  }

  const dateDisplay = document.getElementById("currentDateDisplay");
  if (dateDisplay) {
    dateDisplay.textContent = now.toLocaleDateString("pt-BR", {
      weekday: "short",
      day: "2-digit",
      month: "short"
    });
  }

  // =========================================================
  // MOTOR 1: CÁLCULO DO CICLO MENSTRUAL & SUCO FUNCIONAL
  // =========================================================
  function calculateCycleInfo() {
    const parts = (state.cycleStart || "2026-11-22").split("-").map(Number);
    const startLocal = new Date(parts[0], (parts[1] || 11) - 1, parts[2] || 22);
    const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const diffMs = todayLocal.getTime() - startLocal.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const length = Math.max(21, Math.min(40, Number(state.cycleLength) || 28));

    const cycleDay = (((diffDays % length) + length) % length) + 1;
    const phase =
      CYCLE_PHASES.find((p) => cycleDay >= p.minDay && cycleDay <= p.maxDay) ||
      CYCLE_PHASES[CYCLE_PHASES.length - 1];

    return { cycleDay, length, phase };
  }

  function renderCycleModule() {
    const { cycleDay, length, phase } = calculateCycleInfo();

    document.getElementById("cycleStartInput").value = state.cycleStart;
    document.getElementById("cycleLengthInput").value = length;

    document.getElementById("cycleSeasonTag").textContent = phase.season;
    document.getElementById("cycleDayTitle").textContent =
      "Dia " + cycleDay + " do Ciclo • " + phase.name;
    document.getElementById("cycleEnergyDesc").textContent = phase.energy;
    document.getElementById("cycleJuiceName").textContent = phase.juiceName;
    document.getElementById("cycleJuiceRecipe").textContent = phase.juiceRecipe;

    // Espelha o suco na Aba 2
    document.getElementById("tab2JuicePhase").textContent =
      "DIA " + cycleDay + " • " + phase.name.toUpperCase();
    document.getElementById("tab2JuiceName").textContent = phase.juiceName;
    document.getElementById("tab2JuiceIngredients").textContent = phase.juiceRecipe;
    document.getElementById("tab2JuiceBenefit").textContent = phase.juiceBenefit;

    // Espelha no resumo da Aba 4
    const sumCycleEl = document.getElementById("sumCycle");
    if (sumCycleEl) {
      sumCycleEl.textContent = "Dia " + cycleDay + " (" + phase.name + ")";
    }
  }

  document.getElementById("toggleCycleConfigBtn").addEventListener("click", (e) => {
    const panel = document.getElementById("cycleConfigPanel");
    const isHidden = panel.classList.toggle("hidden");
    e.currentTarget.setAttribute("aria-expanded", String(!isHidden));
  });

  document.getElementById("saveCycleBtn").addEventListener("click", () => {
    const newStart = document.getElementById("cycleStartInput").value;
    const newLen = parseInt(document.getElementById("cycleLengthInput").value, 10);
    if (newStart) state.cycleStart = newStart;
    if (!isNaN(newLen) && newLen >= 21 && newLen <= 40) state.cycleLength = newLen;
    saveState();
    renderCycleModule();
    document.getElementById("cycleConfigPanel").classList.add("hidden");
  });

  // =========================================================
  // MOTOR 2: BANNER FILOSÓFICO & RODA DO ANO (HEMISFÉRIO SUL)
  // =========================================================
  function getSouthernWheelMilestone(dateObj) {
    const m = dateObj.getMonth() + 1;
    const d = dateObj.getDate();

    if (m === 12 && d < 21) return "☀️ Roda do Ano: Rumo a Litha (Solstício de Verão • 21/Dez)";
    if ((m === 12 && d >= 21) || m === 1) return "☀️ Litha • Plenitude Solar (Hemisfério Sul)";
    if (m === 2 || (m === 3 && d < 20)) return "🌾 Lughnasadh • Primeira Colheita (Sul)";
    if ((m === 3 && d >= 20) || m === 4) return "🍂 Mabon • Equinócio de Outono (Sul)";
    if (m === 5 || (m === 6 && d < 21)) return "🕯️ Samhain • Recolhimento Ancestral (Sul)";
    if ((m === 6 && d >= 21) || m === 7) return "❄️ Yule • Solstício de Inverno (Sul)";
    if (m === 8 || (m === 9 && d < 22)) return "🌱 Imbolc • Despertar da Semente (Sul)";
    if ((m === 9 && d >= 22) || m === 10) return "🌸 Ostara • Equinócio de Primavera (Sul)";
    return "🔥 Beltane • Vitalidade & Florescimento (Sul)";
  }

  function renderCompassBanner() {
    const idx =
      typeof state.reflectionIndex === "number"
        ? state.reflectionIndex % REFLECTIONS.length
        : now.getDate() % REFLECTIONS.length;

    const item = REFLECTIONS[idx];
    document.getElementById("ringBadge").textContent = item.ring;
    document.getElementById("hermeticQuote").textContent = '"' + item.quote + '"';
    document.getElementById("wheelMilestone").textContent = getSouthernWheelMilestone(now);
  }

  document.getElementById("nextReflectionBtn").addEventListener("click", () => {
    const current =
      typeof state.reflectionIndex === "number"
        ? state.reflectionIndex
        : now.getDate() % REFLECTIONS.length;
    state.reflectionIndex = (current + 1) % REFLECTIONS.length;
    saveState();
    renderCompassBanner();
  });

  // =========================================================
  // MOTOR 3: NAVEGAÇÃO DAS 4 ABAS
  // =========================================================
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById("tab-" + target).classList.add("active");
    });
  });

  // =========================================================
  // CHECKBOXES, LOGÍSTICA SEMANAL, HIDRATAÇÃO & PROTEÍNA
  // =========================================================
  const allCheckboxes = document.querySelectorAll('input[type="checkbox"][data-key]');

  function syncCheckboxes() {
    allCheckboxes.forEach((cb) => {
      cb.checked = Boolean(state.checks[cb.dataset.key]);
    });
  }

  allCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      state.checks[cb.dataset.key] = cb.checked;
      saveState();
      updateAllMetrics();
    });
  });

  // Logística Semanal (Casa & Mercado)
  const logisticsDayTitle = document.getElementById("logisticsDayTitle");
  const logisticsContent = document.getElementById("logisticsContent");
  const logisticsViewButtons = document.querySelectorAll("[data-logistics-view]");

  function renderLogistics() {
    const dow = now.getDay();
    const view = state.logisticsView || "today";

    logisticsViewButtons.forEach((b) => {
      b.classList.toggle("active", b.dataset.logisticsView === view);
    });

    if (view === "today") {
      const dayObj = WEEK_DAYS.find((d) => d.index === dow);
      const modeKey = dow === 0 ? "domingo" : dayObj ? dayObj.mode : "casa";
      const label = dow === 0 ? "Domingo" : dayObj ? dayObj.name : "Hoje";
      const mode = LOGISTICS_MODES[modeKey];

      logisticsDayTitle.textContent = label + " • " + mode.badge;
      logisticsContent.innerHTML =
        '<div class="logistics-focus-banner">' +
        mode.banner +
        '</div><ul class="checklist">' +
        mode.items
          .map((item) => {
            const key = "d" + dow + "_" + item.id;
            const checked = state.logisticsChecks[key] ? "checked" : "";
            return (
              '<li><label class="check-item">' +
              '<input type="checkbox" data-log-key="' +
              key +
              '" ' +
              checked +
              " /><span>" +
              item.text +
              "</span></label></li>"
            );
          })
          .join("") +
        "</ul>";
    } else {
      logisticsDayTitle.textContent = "Ciclo Semanal Completo (Seg–Sáb)";
      logisticsContent.innerHTML =
        '<div class="week-schedule-grid">' +
        WEEK_DAYS.map((dayObj) => {
          const mode = LOGISTICS_MODES[dayObj.mode];
          const isToday = dayObj.index === dow;
          return (
            '<div class="week-day-box ' +
            (isToday ? "is-today" : "") +
            '">' +
            '<div class="week-day-header"><strong>' +
            dayObj.name +
            " — " +
            mode.badge +
            "</strong>" +
            (isToday ? '<span class="today-chip">HOJE</span>' : "") +
            '</div><ul class="checklist">' +
            mode.items
              .map((item) => {
                const key = "d" + dayObj.index + "_" + item.id;
                const checked = state.logisticsChecks[key] ? "checked" : "";
                return (
                  '<li><label class="check-item">' +
                  '<input type="checkbox" data-log-key="' +
                  key +
                  '" ' +
                  checked +
                  " /><span>" +
                  item.text +
                  "</span></label></li>"
                );
              })
              .join("") +
            "</ul></div>"
          );
        }).join("") +
        "</div>";
    }

    logisticsContent.querySelectorAll("[data-log-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.logisticsChecks[cb.dataset.logKey] = cb.checked;
        saveState();
      });
    });
  }

  logisticsViewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.logisticsView = btn.dataset.logisticsView;
      saveState();
      renderLogistics();
    });
  });

  // Água: 12 copos de 250 ml = 3 L
  const WATER_GOAL = 3;
  const GLASS_L = 0.25;
  const GLASSES = 12;
  const coposGrid = document.getElementById("coposGrid");

  function renderCopos() {
    const filled = Math.min(GLASSES, Math.round(state.waterLiters / GLASS_L));
    coposGrid.innerHTML = "";
    for (let i = 0; i < GLASSES; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "copo" + (i < filled ? " on" : "");
      b.setAttribute("aria-pressed", String(i < filled));
      b.setAttribute("aria-label", "Copo " + (i + 1) + " de " + GLASSES);
      b.textContent = "💧";
      b.addEventListener("click", () => {
        const cur = Math.round(state.waterLiters / GLASS_L);
        state.waterLiters = (cur === i + 1 ? i : i + 1) * GLASS_L;
        state.waterDay = todayIso;
        saveState();
        updateAllMetrics();
      });
      coposGrid.appendChild(b);
    }
  }

  // Seletor de Treinos
  const workoutTabs = document.querySelectorAll(".workout-tab");
  const workoutDetailCard = document.getElementById("workoutDetailCard");

  function renderWorkout(key) {
    const data = WORKOUTS[key] || WORKOUTS.treinoA;
    workoutTabs.forEach((t) => t.classList.toggle("active", t.dataset.workout === key));

    workoutDetailCard.innerHTML =
      "<h3>" +
      data.title +
      '</h3><p class="card-sub">' +
      data.note +
      '</p><ul class="exercise-list">' +
      data.exercises
        .map(
          (ex) =>
            '<li class="exercise-item"><span>' +
            ex.name +
            '</span><span class="exercise-sets">' +
            ex.sets +
            "</span></li>"
        )
        .join("") +
      "</ul>";
  }

  workoutTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeWorkout = btn.dataset.workout;
      saveState();
      renderWorkout(state.activeWorkout);
    });
  });

  // =========================================================
  // ATUALIZAÇÃO DE MÉTRICAS E RESUMO SEMANAL DE CONSTÂNCIA
  // =========================================================
  function renderWeeklyConsistencyRow(todayPct) {
    state.weeklyHistory[todayIso] = todayPct;
    saveState();

    const container = document.getElementById("weekConsistencyRow");
    if (!container) return;

    const labels = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const currentDow = now.getDay();
    const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - currentDow);

    const cells = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + i);
      const iso = [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0")
      ].join("-");
      const pct = state.weeklyHistory[iso] || 0;
      const isToday = iso === todayIso;
      const isActive = pct >= 50;

      cells.push(
        '<div class="day-badge ' +
          (isActive ? "active-day " : "") +
          (isToday ? "is-today" : "") +
          '">' +
          "<span>" +
          labels[i] +
          "</span>" +
          "<strong>" +
          pct +
          "%</strong>" +
          "</div>"
      );
    }
    container.innerHTML = cells.join("");
  }

  function updateAllMetrics() {
    // 1. Progresso dos 4 blocos diários
    const dailyBoxes = Array.from(allCheckboxes).filter((cb) =>
      /^b[1-4]_/.test(cb.dataset.key)
    );
    const dailyDone = dailyBoxes.filter((cb) => cb.checked).length;
    const dailyPct = dailyBoxes.length
      ? Math.round((dailyDone / dailyBoxes.length) * 100)
      : 0;

    document.getElementById("progressText").textContent =
      dailyPct + "% (" + dailyDone + "/" + dailyBoxes.length + ")";
    document.getElementById("progressBarFill").style.width = dailyPct + "%";
    document.getElementById("sumDaily").textContent =
      dailyPct + "% (" + dailyDone + "/" + dailyBoxes.length + ")";

    // 2. Água
    const waterPct = Math.min(100, Math.round((state.waterLiters / WATER_GOAL) * 100));
    const copos = Math.round(state.waterLiters / GLASS_L);
    document.getElementById("waterDisplay").textContent =
      copos + "/" + GLASSES + " • " + state.waterLiters.toFixed(2) + " L";
    document.getElementById("waterBarFill").style.width = waterPct + "%";
    document.getElementById("sumWater").textContent =
      state.waterLiters.toFixed(2) + " L / 3.00 L";
    renderCopos();

    // 3. Proteína (Meta 115g/dia)
    const protBoxes = Array.from(allCheckboxes).filter((cb) =>
      cb.dataset.key.startsWith("prot_")
    );
    const protGrams = protBoxes.reduce(
      (sum, cb) => sum + (cb.checked ? Number(cb.dataset.grams || 0) : 0),
      0
    );
    const protPct = Math.min(100, Math.round((protGrams / 115) * 100));
    document.getElementById("proteinDisplay").textContent = protGrams + "g / 115g";
    document.getElementById("proteinBarFill").style.width = protPct + "%";
    document.getElementById("sumProtein").textContent = protGrams + "g / 115g";

    // 4. Pilotos Prosa Aí
    const pilotBoxes = Array.from(allCheckboxes).filter((cb) =>
      /^p[1-3]_/.test(cb.dataset.key)
    );
    const pilotDone = pilotBoxes.filter((cb) => cb.checked).length;
    document.getElementById("sumPilots").textContent =
      pilotDone + "/" + pilotBoxes.length + " etapas";

    // 5. Visão 3 Anos
    const visionBoxes = Array.from(allCheckboxes).filter((cb) =>
      cb.dataset.key.startsWith("v3_")
    );
    const visionDone = visionBoxes.filter((cb) => cb.checked).length;
    document.getElementById("sumVision").textContent =
      visionDone + "/" + visionBoxes.length + " marcos";

    renderTrilhaProgress();
    renderWeeklyConsistencyRow(dailyPct);
  }

  // =========================================================
  // CLIMA DE CABO FRIO (OPEN-METEO)
  // =========================================================
  async function fetchCaboFrioWeather() {
    const tempEl = document.getElementById("weatherTemp");
    const descEl = document.getElementById("weatherDesc");
    const iconEl = document.getElementById("weatherIcon");
    const metaEl = document.getElementById("weatherMeta");

    try {
      const url =
        "https://api.open-meteo.com/v1/forecast?latitude=-22.8794&longitude=-42.0186&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=America%2FSao_Paulo";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erro de rede");
      const data = await res.json();
      const c = data.current;

      const temp = Math.round(c.temperature_2m);
      const wind = Math.round(c.wind_speed_10m);
      const hum = c.relative_humidity_2m;
      const code = c.weather_code;

      let label = "Céu parcialmente nublado";
      let icon = "⛅";
      if (code === 0) {
        label = "Céu limpo • Ideal para corrida na Praia do Forte";
        icon = "☀️";
      } else if (code >= 51 && code <= 67) {
        label = "Chuva leve • Priorize treino Kettlebell indoor";
        icon = "🌧️";
      } else if (code >= 80) {
        label = "Pancadas de chuva";
        icon = "🌦️";
      }

      tempEl.textContent = temp + "°C";
      descEl.textContent = label;
      iconEl.textContent = icon;
      metaEl.textContent =
        "Umidade: " + hum + "% • Vento: " + wind + " km/h — Cabo Frio, RJ.";
    } catch (e) {
      tempEl.textContent = "25°C";
      descEl.textContent = "Brisa costeira • Cabo Frio";
      iconEl.textContent = "🌊";
      metaEl.textContent = "Modo offline ativo. Ideal para movimento matinal.";
    }
  }

  // =========================================================
  // BOTÕES: RESETAR DIA & EXPORTAR BACKUP JSON
  // =========================================================
  document.getElementById("resetDayBtn").addEventListener("click", () => {
    const ok = window.confirm(
      "Deseja zerar os checklists diários, água e proteína de hoje? (Seu ciclo menstrual, Clientes-Piloto e Visão de 3 Anos serão preservados.)"
    );
    if (!ok) return;

    Object.keys(state.checks).forEach((k) => {
      if (!/^p[1-3]_/.test(k) && !k.startsWith("v3_")) {
        delete state.checks[k];
      }
    });
    state.waterLiters = 0;
    state.waterDay = todayIso;
    saveState();
    syncCheckboxes();
    updateAllMetrics();
  });

  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const cycleInfo = calculateCycleInfo();
    const payload = {
      exportedAt: new Date().toISOString(),
      project: "Anny do Futuro Planner",
      cycle: {
        startDate: state.cycleStart,
        length: state.cycleLength,
        currentDay: cycleInfo.cycleDay,
        currentPhase: cycleInfo.phase.name
      },
      data: state
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8"
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "backup-anny-do-futuro-" + todayIso + ".json";
    link.click();
    URL.revokeObjectURL(link.href);
  });

  // =========================================================
  // TRILHA DE ESTUDOS 60 DIAS (05/12/2026 a 02/02/2027)
  // =========================================================
  const TRILHA_INICIO = "2026-12-05";
  const TRILHA_FIM = "2027-02-02";
  const TRILHA_SEMANAS = [
    { de: "2026-12-05", ate: "2026-12-12", fase: "Fase 1 • Base segura", tema: "Segredos e chaves + HTTP, APIs e códigos de status" },
    { de: "2026-12-13", ate: "2026-12-19", fase: "Fase 1 • Base segura", tema: "Git e GitHub + fechar o Mentor e documentar sem segredos" },
    { de: "2026-12-20", ate: "2026-12-26", fase: "Fase 2 • n8n em produção", tema: "n8n em produção: fluxo de erro, execuções, webhook (semana leve 24–25/12)" },
    { de: "2026-12-27", ate: "2027-01-03", fase: "Fase 2 • n8n em produção", tema: "JavaScript para Code nodes + SQL (leve 31/12–01/01)" },
    { de: "2027-01-04", ate: "2027-01-10", fase: "Fase 3 • Agentes de IA", tema: "Prompt engineering + RAG" },
    { de: "2027-01-11", ate: "2027-01-18", fase: "Fase 3 • Agentes de IA", tema: "Tool-calling, memória e agente de atendimento para clínica" },
    { de: "2027-01-19", ate: "2027-01-25", fase: "Fase 4 • Negócio e carreira", tema: "ESG e PNRS aplicados + proposta e precificação" },
    { de: "2027-01-26", ate: "2027-02-02", fase: "Fase 4 • Negócio e carreira", tema: "LinkedIn, ATS e contato com 3 clientes-piloto" }
  ];

  function renderTrilha() {
    const titulo = document.getElementById("trilhaTitulo");
    if (!titulo) return;
    const tema = document.getElementById("trilhaTema");
    const blocos = document.getElementById("trilhaBlocos");
    const badge = document.getElementById("trilhaBadge");
    const diario = document.getElementById("trilhaDiario");

    const dia = Math.round(
      (Date.parse(todayIso) - Date.parse(TRILHA_INICIO)) / 86400000
    ) + 1;
    const semana = TRILHA_SEMANAS.find((s) => todayIso >= s.de && todayIso <= s.ate);

    if (todayIso < TRILHA_INICIO) {
      titulo.textContent = "A trilha começa em 05/12/2026";
      tema.textContent = "";
      blocos.innerHTML = "";
    } else if (todayIso > TRILHA_FIM || !semana) {
      titulo.textContent = "Trilha concluída";
      tema.textContent = "Revise as entregas de cada fase e planeje a próxima trilha.";
      blocos.innerHTML = "";
    } else {
      badge.textContent = "DIA " + dia + " DE 60 • " + semana.fase.toUpperCase();
      titulo.textContent = "Hoje na trilha";
      tema.textContent = "Tema da semana: " + semana.tema;
      const dow = now.getDay();
      let itens;
      if (dow === 0) {
        itens = ["Domingo livre: descanso. Se quiser, só revise o Diário de Continuidade."];
      } else if (dow === 4) {
        itens = [
          "Manhã: corrida de 5 km e mercado",
          "15h às 18h: prática nos projetos (sem o bloco das 11h)"
        ];
      } else {
        itens = [
          "11h às 13h: estudo guiado da trilha",
          "15h às 18h: prática nos projetos"
        ];
      }
      blocos.innerHTML = itens.map((t) => "<li>" + t + "</li>").join("");
    }

    diario.value = (state.studyLog && state.studyLog[todayIso]) || "";
    diario.addEventListener("input", () => {
      state.studyLog[todayIso] = diario.value;
      saveState();
    });
    renderTrilhaProgress();
  }

  function renderTrilhaProgress() {
    const fill = document.getElementById("trilhaBarFill");
    if (!fill) return;
    const boxes = Array.from(allCheckboxes).filter((cb) => /^t[1-5]_/.test(cb.dataset.key));
    const done = boxes.filter((cb) => cb.checked).length;
    const pct = boxes.length ? Math.round((done / boxes.length) * 100) : 0;
    fill.style.width = pct + "%";
    document.getElementById("trilhaProgressText").textContent =
      "Trilha: " + done + "/" + boxes.length + " itens (" + pct + "%)";
  }

  // INICIALIZAÇÃO
  syncCheckboxes();
  renderCycleModule();
  renderCompassBanner();
  renderLogistics();
  renderWorkout(state.activeWorkout);
  renderTrilha();
  updateAllMetrics();
  fetchCaboFrioWeather();
});
