document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "anny_futuro_planner_v2";
  const LOGISTICS_KEY = "anny_futuro_logistics_v1";
  const GOALS_KEY = "anny_futuro_goals_v1";

  const WORKOUTS = {
    treinoA: {
      title: "Treino A — Glúteos, Pernas & Core (Kettlebell 10kg)",
      note: "Foco em cadência controlada (3s na descida) para tônus e firmeza.",
      exercises: [
        { name: "Agachamento Goblet com Kettlebell 10kg", sets: "4x 12–15" },
        { name: "Levantamento Terra Romeno (Stiff) KB 10kg", sets: "4x 12" },
        { name: "Elevação Pélvica Unilateral ou com KB no quadril", sets: "4x 15" },
        { name: "Afundo Búlgaro ou Recuo Alternado", sets: "3x 10/lado" },
        { name: "Prancha Abdominal Isométrica + Dead Bug", sets: "3x 40s" }
      ]
    },
    treinoB: {
      title: "Treino B — Braços, Costas & Postura (Calistenia + KB 10kg)",
      note: "Fortalecimento escapular, tríceps e postura para horas de trabalho focado.",
      exercises: [
        { name: "Remada Unilateral Serrote com Kettlebell 10kg", sets: "4x 12/lado" },
        { name: "Flexão de Braços (Inclinada ou Solo)", sets: "4x 8–12" },
        { name: "Desenvolvimento Unilateral de Ombro com KB 10kg", sets: "3x 10/lado" },
        { name: "Mergulho no Banco/Sofá (Tríceps)", sets: "3x 12–15" },
        { name: "Halo com Kettlebell 10kg (Mobilidade + Core)", sets: "3x 10/lado" }
      ]
    },
    cardio5k: {
      title: "Cardio — Corrida 5 km na Orla (Praia do Forte)",
      note: "Ritmo confortável conversacional (Zona 2) + 5 min de mobilidade articular antes.",
      exercises: [
        { name: "Aquecimento: mobilidade de tornozelo, quadril e trote leve", sets: "5 min" },
        { name: "Corrida contínua 5 km (cadência constante)", sets: "30–35 min" },
        { name: "Desaquecimento: caminhada + hidratação imediata", sets: "5 min" }
      ]
    }
  };

  const LOGISTICS_MODES = {
    casa: {
      badge: "🧹 Limpeza & Organização da Casa",
      description: "Segundas, Quartas e Sextas: manutenção leve para manter o ambiente calmo.",
      items: [
        { id: "casa_comodo", text: "Organizar 1 cômodo por 15 min com música" },
        { id: "casa_louca", text: "Recolher louça da pia e roupas fora do lugar" },
        { id: "casa_superficies", text: "Deixar bancadas, mesa de trabalho e superfícies livres" }
      ]
    },
    mercado: {
      badge: "🛒 Pós-Corrida: Fazer Mercado",
      description: "Terças, Quintas e Sábados: aproveitar a volta da corrida 5km para compras frescas.",
      items: [
        { id: "merc_proteinas", text: "Repor proteínas da semana (ovos, frango/sassami, atum/sardinha)" },
        { id: "merc_hortifruti", text: "Repor frutas, legumes e verduras frescas" },
        { id: "merc_basicos", text: "Conferir itens básicos (aveia, café, flocão, água/temperos)" }
      ]
    },
    domingo: {
      badge: "🌿 Descanso & Planejamento Leve da Semana",
      description: "Domingo: recuperar energia, curtir praia/natureza e revisar prioridades.",
      items: [
        { id: "dom_descanso", text: "Descanso ativo sem cobrança de produtividade" },
        { id: "dom_revisao", text: "Revisar agenda e prioridades da semana em 15 min" }
      ]
    }
  };

  const WEEK_DAYS_MAP = [
    { dayIndex: 1, short: "Seg", label: "Segunda-feira", mode: "casa" },
    { dayIndex: 2, short: "Ter", label: "Terça-feira", mode: "mercado" },
    { dayIndex: 3, short: "Qua", label: "Quarta-feira", mode: "casa" },
    { dayIndex: 4, short: "Qui", label: "Quinta-feira", mode: "mercado" },
    { dayIndex: 5, short: "Sex", label: "Sexta-feira", mode: "casa" },
    { dayIndex: 6, short: "Sáb", label: "Sábado", mode: "mercado" }
  ];

  const DEFAULT_GOALS = {
    diarias: [
      { id: "g_d1", text: "Beber 2,8L de água ao longo do dia", done: false },
      { id: "g_d2", text: "Cumprir bloco de foco profundo Prosa Aí (08h30–12h30)", done: false },
      { id: "g_d3", text: "Desligamento digital sem telas às 21h30", done: false }
    ],
    semanais: [
      { id: "g_s1", text: "Concluir 3 treinos de Kettlebell 10kg / Calistenia", done: false },
      { id: "g_s2", text: "Completar 3 corridas de 5 km na orla", done: false },
      { id: "g_s3", text: "Executar rotina inteligente de Casa (Seg/Qua/Sex) e Mercado (Ter/Qui/Sáb)", done: false }
    ],
    mensais: [
      { id: "g_m1", text: "Avançar nas etapas de validação dos 3 Clientes-Piloto Prosa Aí", done: false },
      { id: "g_m2", text: "Atingir e proteger o Piso de Segurança de R$ 2.360/mês", done: false },
      { id: "g_m3", text: "Manter consistência acima de 80% nos hábitos essenciais", done: false }
    ],
    semestrais: [
      { id: "g_sm1", text: "Consolidar carteira recorrente da Prosa Aí (3 a 5 contratos ativos)", done: false },
      { id: "g_sm2", text: "Ampliar reserva financeira de transição com aportes mensais", done: false },
      { id: "g_sm3", text: "Dominar fluxos avançados de n8n, Evolution API e agentes de IA", done: false }
    ],
    anual: [
      { id: "g_a1", text: "Concluir transição completa de carreira com autonomia financeira", done: false },
      { id: "g_a2", text: "Escalar a Prosa Aí rumo à Meta de Prosperidade (R$ 6.000+/mês)", done: false },
      { id: "g_a3", text: "Manter saúde, composição corporal e ritmo de corrida 5km consolidados", done: false }
    ]
  };

  const defaultState = {
    checks: {},
    waterLiters: 0,
    activeWorkout: "treinoA"
  };

  function loadJson(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  let state = { ...defaultState, ...loadJson(STORAGE_KEY, {}) };
  let logisticsState = {
    view: "today",
    checks: {},
    ...loadJson(LOGISTICS_KEY, {})
  };
  let goalsState = {
    activeHorizon: "diarias",
    items: JSON.parse(JSON.stringify(DEFAULT_GOALS)),
    ...loadJson(GOALS_KEY, {})
  };

  Object.keys(DEFAULT_GOALS).forEach((hKey) => {
    if (!Array.isArray(goalsState.items[hKey])) {
      goalsState.items[hKey] = JSON.parse(JSON.stringify(DEFAULT_GOALS[hKey]));
    }
  });

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function saveLogisticsState() {
    localStorage.setItem(LOGISTICS_KEY, JSON.stringify(logisticsState));
  }

  function saveGoalsState() {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goalsState));
  }

  const dateDisplay = document.getElementById("currentDateDisplay");
  const now = new Date();
  const currentDayOfWeek = now.getDay();
  dateDisplay.textContent = now.toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short"
  });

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
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });

  const staticCheckboxes = document.querySelectorAll('input[type="checkbox"][data-key]');

  function syncCheckboxesFromState() {
    staticCheckboxes.forEach((cb) => {
      cb.checked = Boolean(state.checks[cb.dataset.key]);
    });
  }

  staticCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      state.checks[cb.dataset.key] = cb.checked;
      saveState();
      updateAllMetrics();
    });
  });

  const logisticsDayTitle = document.getElementById("logisticsDayTitle");
  const logisticsContent = document.getElementById("logisticsContent");
  const logisticsToggleButtons = document.querySelectorAll("[data-logistics-view]");

  function getTodayModeInfo() {
    if (currentDayOfWeek === 0) {
      return { dayLabel: "Domingo", modeKey: "domingo" };
    }
    const found = WEEK_DAYS_MAP.find((d) => d.dayIndex === currentDayOfWeek);
    return {
      dayLabel: found ? found.label : "Hoje",
      modeKey: found ? found.mode : "casa"
    };
  }

  function renderLogistics() {
    const view = logisticsState.view || "today";
    logisticsToggleButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.logisticsView === view);
    });

    const todayInfo = getTodayModeInfo();
    const todayMode = LOGISTICS_MODES[todayInfo.modeKey];

    if (view === "today") {
      logisticsDayTitle.textContent = `${todayInfo.dayLabel} • ${todayMode.badge}`;
      const dayKeyPrefix = `day_${currentDayOfWeek}`;

      logisticsContent.innerHTML = `
        <div class="logistics-focus-banner">${todayMode.description}</div>
        <ul class="checklist">
          ${todayMode.items
            .map((item) => {
              const checkId = `${dayKeyPrefix}_${item.id}`;
              const checked = logisticsState.checks[checkId] ? "checked" : "";
              return `
                <li>
                  <label class="check-item">
                    <input type="checkbox" data-logistics-key="${checkId}" ${checked} />
                    <span class="checkmark"></span>
                    <span>${item.text}</span>
                  </label>
                </li>
              `;
            })
            .join("")}
        </ul>
      `;
    } else {
      logisticsDayTitle.textContent = "Semana Completa (Seg–Sáb)";
      logisticsContent.innerHTML = `
        <div class="week-schedule-grid">
          ${WEEK_DAYS_MAP.map((dayObj) => {
            const mode = LOGISTICS_MODES[dayObj.mode];
            const isToday = dayObj.dayIndex === currentDayOfWeek;
            const dayKeyPrefix = `day_${dayObj.dayIndex}`;
            return `
              <div class="week-day-box ${isToday ? "is-today" : ""}">
                <div class="week-day-header">
                  <strong>${dayObj.label} — ${mode.badge}</strong>
                  ${isToday ? '<span class="today-chip">HOJE</span>' : ""}
                </div>
                <ul class="checklist">
                  ${mode.items
                    .map((item) => {
                      const checkId = `${dayKeyPrefix}_${item.id}`;
                      const checked = logisticsState.checks[checkId] ? "checked" : "";
                      return `
                        <li>
                          <label class="check-item">
                            <input type="checkbox" data-logistics-key="${checkId}" ${checked} />
                            <span class="checkmark"></span>
                            <span>${item.text}</span>
                          </label>
                        </li>
                      `;
                    })
                    .join("")}
                </ul>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    logisticsContent.querySelectorAll("[data-logistics-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        logisticsState.checks[cb.dataset.logisticsKey] = cb.checked;
        saveLogisticsState();
      });
    });
  }

  logisticsToggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      logisticsState.view = btn.dataset.logisticsView;
      saveLogisticsState();
      renderLogistics();
    });
  });

  const horizonPills = document.querySelectorAll(".horizon-pill");
  const horizonGoalsList = document.getElementById("horizonGoalsList");
  const horizonProgressBadge = document.getElementById("horizonProgressBadge");
  const addGoalForm = document.getElementById("addGoalForm");
  const newGoalInput = document.getElementById("newGoalInput");

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHorizons() {
    const activeH = goalsState.activeHorizon || "diarias";
    horizonPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.horizon === activeH);
    });

    const list = goalsState.items[activeH] || [];
    const doneCount = list.filter((g) => g.done).length;
    const badgeStr = `${doneCount}/${list.length} concluídas`;
    horizonProgressBadge.textContent = badgeStr;
    const sumHorizonsEl = document.getElementById("sumHorizons");
    if (sumHorizonsEl) sumHorizonsEl.textContent = `${doneCount}/${list.length}`;

    if (list.length === 0) {
      horizonGoalsList.innerHTML = `<li class="goal-row"><span class="goal-text" style="color: var(--text-muted);">Nenhuma meta cadastrada neste horizonte ainda.</span></li>`;
      return;
    }

    horizonGoalsList.innerHTML = list
      .map(
        (goal) => `
        <li class="goal-row" data-goal-id="${goal.id}">
          <div class="goal-main">
            <input type="checkbox" class="goal-check" ${goal.done ? "checked" : ""} aria-label="Marcar meta como concluída" />
            <span class="goal-text ${goal.done ? "done" : ""}">${escapeHtml(goal.text)}</span>
          </div>
          <div class="goal-actions">
            <button type="button" class="icon-action-btn edit" title="Editar meta" aria-label="Editar meta">✏️</button>
            <button type="button" class="icon-action-btn delete" title="Excluir meta" aria-label="Excluir meta">🗑️</button>
          </div>
        </li>
      `
      )
      .join("");

    horizonGoalsList.querySelectorAll(".goal-row").forEach((row) => {
      const id = row.dataset.goalId;
      const checkbox = row.querySelector(".goal-check");
      const textEl = row.querySelector(".goal-text");
      const editBtn = row.querySelector(".edit");
      const deleteBtn = row.querySelector(".delete");

      if (checkbox) {
        checkbox.addEventListener("change", () => {
          const item = goalsState.items[activeH].find((g) => g.id === id);
          if (item) {
            item.done = checkbox.checked;
            saveGoalsState();
            renderHorizons();
          }
        });
      }

      const handleEdit = () => {
        const item = goalsState.items[activeH].find((g) => g.id === id);
        if (!item) return;
        const updated = window.prompt("Editar meta:", item.text);
        if (updated !== null && updated.trim() !== "") {
          item.text = updated.trim();
          saveGoalsState();
          renderHorizons();
        }
      };

      if (editBtn) editBtn.addEventListener("click", handleEdit);
      if (textEl) textEl.addEventListener("click", handleEdit);

      if (deleteBtn) {
        deleteBtn.addEventListener("click", () => {
          goalsState.items[activeH] = goalsState.items[activeH].filter((g) => g.id !== id);
          saveGoalsState();
          renderHorizons();
        });
      }
    });
  }

  horizonPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      goalsState.activeHorizon = pill.dataset.horizon;
      saveGoalsState();
      renderHorizons();
    });
  });

  addGoalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = newGoalInput.value.trim();
    if (!text) return;
    const activeH = goalsState.activeHorizon || "diarias";
    goalsState.items[activeH].push({
      id: `g_${Date.now()}`,
      text,
      done: false
    });
    newGoalInput.value = "";
    saveGoalsState();
    renderHorizons();
  });

  const WATER_GOAL = 2.8;
  const waterDisplay = document.getElementById("waterDisplay");
  const waterBarFill = document.getElementById("waterBarFill");

  document.getElementById("waterPlusBtn").addEventListener("click", () => {
    state.waterLiters = Math.min(5.0, +(state.waterLiters + 0.35).toFixed(2));
    saveState();
    updateAllMetrics();
  });

  document.getElementById("waterMinusBtn").addEventListener("click", () => {
    state.waterLiters = Math.max(0, +(state.waterLiters - 0.35).toFixed(2));
    saveState();
    updateAllMetrics();
  });

  const workoutTabs = document.querySelectorAll(".workout-tab");
  const workoutDetailCard = document.getElementById("workoutDetailCard");

  function renderWorkout(key) {
    const data = WORKOUTS[key] || WORKOUTS.treinoA;
    workoutTabs.forEach((t) => {
      t.classList.toggle("active", t.dataset.workout === key);
    });

    workoutDetailCard.innerHTML = `
      <h3>${data.title}</h3>
      <p class="card-sub">${data.note}</p>
      <ul class="exercise-list">
        ${data.exercises
          .map(
            (ex) => `
          <li class="exercise-item">
            <span>${ex.name}</span>
            <span class="exercise-sets">${ex.sets}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    `;
  }

  workoutTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeWorkout = btn.dataset.workout;
      saveState();
      renderWorkout(state.activeWorkout);
    });
  });

  function updateAllMetrics() {
    const dailyBoxes = Array.from(staticCheckboxes).filter((cb) =>
      /^b[1-4]_/.test(cb.dataset.key)
    );
    const dailyDone = dailyBoxes.filter((cb) => cb.checked).length;
    const dailyPct = dailyBoxes.length
      ? Math.round((dailyDone / dailyBoxes.length) * 100)
      : 0;

    document.getElementById("progressText").textContent = `${dailyPct}% (${dailyDone}/${dailyBoxes.length})`;
    document.getElementById("progressBarFill").style.width = `${dailyPct}%`;
    document.getElementById("sumDaily").textContent = `${dailyPct}% (${dailyDone}/${dailyBoxes.length})`;

    const waterPct = Math.min(100, Math.round((state.waterLiters / WATER_GOAL) * 100));
    waterDisplay.textContent = `${state.waterLiters.toFixed(2)} L`;
    waterBarFill.style.width = `${waterPct}%`;
    document.getElementById("sumWater").textContent = `${state.waterLiters.toFixed(2)} L / 2.80 L`;

    const protBoxes = Array.from(staticCheckboxes).filter((cb) =>
      cb.dataset.key.startsWith("prot_")
    );
    const protDone = protBoxes.filter((cb) => cb.checked).length;
    document.getElementById("proteinCount").textContent = `${protDone}/4 refeições`;
    document.getElementById("sumProtein").textContent = `${protDone}/4 refeições`;

    const pilotBoxes = Array.from(staticCheckboxes).filter((cb) =>
      /^p[1-3]_/.test(cb.dataset.key)
    );
    const pilotDone = pilotBoxes.filter((cb) => cb.checked).length;
    document.getElementById("sumPilots").textContent = `${pilotDone}/${pilotBoxes.length} etapas`;
  }

  async function fetchCaboFrioWeather() {
    const tempEl = document.getElementById("weatherTemp");
    const descEl = document.getElementById("weatherDesc");
    const iconEl = document.getElementById("weatherIcon");
    const metaEl = document.getElementById("weatherMeta");

    try {
      const url =
        "https://api.open-meteo.com/v1/forecast?latitude=-22.8794&longitude=-42.0186&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=America%2FSao_Paulo";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Falha na previsão");
      const data = await res.json();
      const current = data.current;

      const temp = Math.round(current.temperature_2m);
      const wind = Math.round(current.wind_speed_10m);
      const humidity = current.relative_humidity_2m;
      const code = current.weather_code;

      let label = "Céu parcialmente nublado";
      let icon = "⛅";
      if (code === 0) {
        label = "Céu limpo e ensolarado";
        icon = "☀️";
      } else if (code >= 51 && code <= 67) {
        label = "Chuva leve — priorize treino indoor";
        icon = "🌧️";
      } else if (code >= 80) {
        label = "Pancadas de chuva";
        icon = "🌦️";
      }

      tempEl.textContent = `${temp}°C`;
      descEl.textContent = label;
      iconEl.textContent = icon;
      metaEl.textContent = `Umidade: ${humidity}% • Vento: ${wind} km/h — Bom momento para manter a constância.`;
    } catch (err) {
      tempEl.textContent = "25°C";
      descEl.textContent = "Cabo Frio • Brisa costeira";
      iconEl.textContent = "🌊";
      metaEl.textContent = "Modo offline ativo. Ideal para treino matinal antes das 08h30.";
    }
  }

  document.getElementById("resetDayBtn").addEventListener("click", () => {
    const confirmed = window.confirm(
      "Deseja zerar os checklists diários, água e proteína de hoje? (O progresso dos 3 Clientes-Piloto e dos Horizontes de Metas será mantido.)"
    );
    if (!confirmed) return;

    Object.keys(state.checks).forEach((key) => {
      if (!/^p[1-3]_/.test(key)) {
        delete state.checks[key];
      }
    });
    state.waterLiters = 0;
    saveState();
    syncCheckboxesFromState();
    updateAllMetrics();
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const todayStr = new Date().toLocaleDateString("pt-BR");
    const horizonLabels = {
      diarias: "Diárias",
      semanais: "Semanais",
      mensais: "Mensais",
      semestrais: "Semestrais",
      anual: "Anual"
    };

    const horizonSummaryLines = Object.keys(horizonLabels).map((hKey) => {
      const items = goalsState.items[hKey] || [];
      const done = items.filter((i) => i.done).length;
      return `  - ${horizonLabels[hKey]}: ${done}/${items.length} concluídas`;
    });

    const lines = [
      `=== ANNY DO FUTURO — RESUMO (${todayStr}) ===`,
      `Rotina Diária: ${document.getElementById("sumDaily").textContent}`,
      `Hidratação: ${state.waterLiters.toFixed(2)} L / 2.80 L`,
      `Meta Proteica: ${document.getElementById("sumProtein").textContent}`,
      `Clientes-Piloto Prosa Aí: ${document.getElementById("sumPilots").textContent}`,
      ``,
      `HORIZONTE DE METAS:`,
      ...horizonSummaryLines,
      `===========================================`
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `progresso-anny-${todayStr.replace(/\//g, "-")}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  });

  syncCheckboxesFromState();
  renderLogistics();
  renderWorkout(state.activeWorkout);
  renderHorizons();
  updateAllMetrics();
  fetchCaboFrioWeather();
});
