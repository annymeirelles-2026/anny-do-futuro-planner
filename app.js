document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "anny_futuro_planner_v2";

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

  // Estado inicial padrão
  const defaultState = {
    checks: {},
    waterLiters: 0,
    activeWorkout: "treinoA"
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultState, ...JSON.parse(saved) } : { ...defaultState };
    } catch (e) {
      return { ...defaultState };
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Data atual no cabeçalho
  const dateDisplay = document.getElementById("currentDateDisplay");
  const now = new Date();
  dateDisplay.textContent = now.toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short"
  });

  // Navegação entre as 4 abas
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

  // Sincronização de todos os checkboxes
  const allCheckboxes = document.querySelectorAll('input[type="checkbox"][data-key]');

  function syncCheckboxesFromState() {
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

  // Hidratação (Meta 2,8L)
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

  // Seletor de Treino (A, B, Cardio)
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

  // Atualização de Progresso e Resumo
  function updateAllMetrics() {
    // 1. Progresso dos 4 blocos diários (b1_, b2_, b3_, b4_)
    const dailyBoxes = Array.from(allCheckboxes).filter((cb) =>
      /^b[1-4]_/.test(cb.dataset.key)
    );
    const dailyDone = dailyBoxes.filter((cb) => cb.checked).length;
    const dailyPct = dailyBoxes.length
      ? Math.round((dailyDone / dailyBoxes.length) * 100)
      : 0;

    document.getElementById("progressText").textContent = `${dailyPct}% (${dailyDone}/${dailyBoxes.length})`;
    document.getElementById("progressBarFill").style.width = `${dailyPct}%`;
    document.getElementById("sumDaily").textContent = `${dailyPct}% (${dailyDone}/${dailyBoxes.length})`;

    // 2. Água
    const waterPct = Math.min(100, Math.round((state.waterLiters / WATER_GOAL) * 100));
    waterDisplay.textContent = `${state.waterLiters.toFixed(2)} L`;
    waterBarFill.style.width = `${waterPct}%`;
    document.getElementById("sumWater").textContent = `${state.waterLiters.toFixed(2)} L / 2.80 L`;

    // 3. Proteína
    const protBoxes = Array.from(allCheckboxes).filter((cb) =>
      cb.dataset.key.startsWith("prot_")
    );
    const protDone = protBoxes.filter((cb) => cb.checked).length;
    document.getElementById("proteinCount").textContent = `${protDone}/4 refeições`;
    document.getElementById("sumProtein").textContent = `${protDone}/4 refeições`;

    // 4. Pilotos Prosa Aí
    const pilotBoxes = Array.from(allCheckboxes).filter((cb) =>
      /^p[1-3]_/.test(cb.dataset.key)
    );
    const pilotDone = pilotBoxes.filter((cb) => cb.checked).length;
    document.getElementById("sumPilots").textContent = `${pilotDone}/${pilotBoxes.length} etapas`;
  }

  // Clima de Cabo Frio (API gratuita Open-Meteo, sem chave necessária)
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

  // Botão Resetar Dia (limpa rotina diária, água e proteína, preservando os 3 Pilotos)
  document.getElementById("resetDayBtn").addEventListener("click", () => {
    const confirmed = window.confirm(
      "Deseja zerar os checklists diários, água e proteína de hoje? (O progresso dos 3 Clientes-Piloto será mantido.)"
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

  // Botão Exportar Progresso
  document.getElementById("exportBtn").addEventListener("click", () => {
    const todayStr = new Date().toLocaleDateString("pt-BR");
    const lines = [
      `=== ANNY DO FUTURO — RESUMO (${todayStr}) ===`,
      `Rotina Diária: ${document.getElementById("sumDaily").textContent}`,
      `Hidratação: ${state.waterLiters.toFixed(2)} L / 2.80 L`,
      `Meta Proteica: ${document.getElementById("sumProtein").textContent}`,
      `Clientes-Piloto Prosa Aí: ${document.getElementById("sumPilots").textContent}`,
      `===========================================`
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `progresso-anny-${todayStr.replace(/\//g, "-")}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  });

  // Inicialização
  syncCheckboxesFromState();
  renderWorkout(state.activeWorkout);
  updateAllMetrics();
  fetchCaboFrioWeather();
});
