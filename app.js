(function () {
  "use strict";

  const START_DATE = "2026-12-07";
  const STORAGE_KEY = "prosaai.daily-dashboard.v1";
  const DEFAULT_GOAL = 3000;
  const core = window.ProsaCore;
  const statusMessage = document.getElementById("status-message");
  const weatherForecasts = new Map();
  const weatherErrors = new Map();
  const weatherRequests = new Set();
  const RAIN_CODES = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 85, 86]);
  const toolLinks = {
    n8n: { label: "Abrir n8n Cloud", href: "https://app.n8n.cloud/" },
    gemini: { label: "Abrir Gemini", href: "https://gemini.google.com/" },
    notebooklm: { label: "Abrir NotebookLM", href: "https://notebooklm.google.com/" },
    n8nDocs: { label: "Documentação n8n", href: "https://docs.n8n.io/" },
    postgresDocs: { label: "Documentação PostgreSQL", href: "https://www.postgresql.org/docs/" },
    evolutionDocs: { label: "Documentação Evolution API", href: "https://docs.evolutionfoundation.com.br/evolution-api/index.md" },
    architecture: { label: "Abrir ARQUITETURA.md", href: "ARQUITETURA.md" }
  };

  function loadStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      console.error("Não foi possível ler os dados locais do painel.", error);
      statusMessage.textContent = "Não foi possível ler os dados salvos. As alterações novas ainda podem ser usadas nesta sessão.";
      return {};
    }
  }

  let store = loadStore();
  let currentDate = initialDate();
  let exportUrl = null;

  function initialDate() {
    const today = new Date();
    const localToday = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
    return localToday < START_DATE ? START_DATE : localToday;
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      statusMessage.textContent = "Alterações salvas neste navegador.";
    } catch (error) {
      console.error("Não foi possível salvar os dados locais do painel.", error);
      statusMessage.textContent = "Não foi possível salvar neste navegador. Verifique o espaço disponível ou as permissões de armazenamento.";
    }
  }

  function dayData(date) {
    if (!store.days) store.days = {};
    if (!store.days[date]) store.days[date] = { checks: {}, waterMl: 0, weather: null };
    return store.days[date];
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[character]);
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
      .format(new Date(date + "T12:00:00"));
  }

  function moveDate(days) {
    const date = new Date(currentDate + "T12:00:00");
    date.setDate(date.getDate() + days);
    currentDate = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    render();
  }

  function isRainy(data) {
    if (typeof data.weather === "boolean") return data.weather;
    const forecast = weatherForecasts.get(currentDate);
    return forecast ? forecast.mode !== "sun" : core.defaultWeather(currentDate);
  }

  function cycleCopy(phase) {
    if (phase) return phase;
    return { name: "Fase não configurada", message: "Sem fase configurada para esta data. Siga apenas o que fizer sentido para você.", food: "Sem sugestão configurada.", juice: "Sem sugestão configurada.", color: "#657168", pale: "#edf0ed" };
  }

  function makeTimeline(data, rainy, study) {
    const juice = cycleCopy(core.getPhase(currentDate)).juice;
    const stormSignal = weatherForecasts.get(currentDate)?.mode === "bunker";
    const movementSummary = stormSignal
      ? "Sinal heurístico de tempestade: prefira ficar dentro de casa; qualquer movimento é opcional."
      : rainy ? "Opção doméstica suave e editável; pode pular." : "Movimento ao ar livre apenas se for confortável e seguro; pode pular.";
    const studySummary = stormSignal
      ? "Modo Bunker sugerido: priorize, se desejar, este estudo privado com dados inventados. Sem obrigação de commit."
      : "Laboratório de estudo privado: use apenas dados inventados; sem trabalho, clientes ou produção.";
    const items = [
      { id: "morning", start: "07:00", end: "07:30", title: "Acordar com gentileza", summary: "Café da manhã, água e uma intenção pequena para hoje.", details: "Sem pressa: você pode ajustar o começo do dia ao seu descanso." },
      { id: "movement", start: "08:00", end: "08:40", title: rainy ? "Movimento leve em casa (opcional)" : "Movimento ao ar livre (opcional)", summary: movementSummary, details: stormSignal ? "A previsão é heurística, não um alerta oficial. Confira o radar Windy e avisos locais; se optar por movimento, mantenha-o dentro de casa, leve ou pule." : rainy ? "Não é prescrição de exercício. Ajuste ao seu conforto e orientação de saúde; pare ou pule se não estiver bem." : "Corrida ou passeio somente se fizer sentido hoje. Sem meta de intensidade; adaptar ou pular é sempre válido." },
      { id: "pets-morning", start: "09:00", end: "10:00", title: rainy ? "Pets: protocolo de chuva" : "Pets, banho e cuidado pós-movimento", summary: rainy ? "Priorize segurança e uma alternativa dentro de casa." : "Passeio conforme o clima e o bem-estar de vocês.", details: rainy ? "Se o tempo estiver inseguro, mantenha os pets dentro de casa e escolha uma atividade tranquila indoor. Saia apenas se estiver seguro para todos." : "Passeio e cuidados conforme as condições do dia; se o tempo mudar, escolha uma alternativa segura." },
      { id: "n8n-study", start: "11:00", end: "12:00", title: study.title, summary: studySummary, details: study.objective + " Resultado esperado: " + study.deliverable },
      { id: "lunch", start: "12:30", end: "13:30", title: "Almoço e descanso", summary: "Uma pausa sem tela, no seu ritmo.", details: "A rotina não precisa ser cumprida em sequência. Descansar também conta." },
      { id: "practice", start: "14:00", end: "15:00", title: "Prática guiada: " + study.subject, summary: study.deliverable, details: study.steps.join(" ") + " Se precisar, divida em passos menores ou pause." },
      { id: "juice", start: "17:00", end: "17:20", title: "Pausa da tarde", summary: "Pausa para um suco ou lanche, se desejar.", details: "Sugestão informativa da bússola: " + juice + " Não é recomendação nutricional; escolha o que for adequado para você." },
      { id: "pets-evening", start: "18:00", end: "19:00", title: rainy ? "Pets e jantar (plano de chuva)" : "Pets e jantar", summary: rainy ? "Alternativa protegida se a chuva persistir." : "Fechar o dia dos pets com calma.", details: rainy ? "Evite saídas em condições inseguras; uma atividade tranquila dentro de casa pode substituir o passeio." : "Passeio apenas se seguro e confortável. Jantar sem pressa." },
      { id: "leisure", start: "19:00", end: "19:45", title: "Lazer sem cobrança", summary: "Uma coisa gostosa, pequena e sua.", details: "Música, leitura, conversa ou simplesmente não fazer nada." },
      { id: "skill", start: "19:45", end: "20:15", title: "Anotar uma dúvida ou aprendizado", summary: "Fechamento pessoal e opcional do tema de hoje.", details: "Registre uma dúvida para sua próxima sessão de estudo. Não crie prazo de entrega nem tarefa comercial." },
      { id: "personal-reminder", start: "20:15", end: "20:30", title: "Lembrete pessoal, se aplicável", summary: "Use apenas os lembretes que você já definiu para si.", details: "Lembrete pessoal de rotina, sem dose ou aconselhamento. Siga exclusivamente as orientações que já recebeu." },
      { id: "close", start: "20:30", end: "21:00", title: "Fechar o dia e liberar o sono às 21h", summary: "Um encerramento tranquilo; nenhuma atividade depois das 21h.", details: "Deixe o restante para amanhã. O painel não agenda compromissos após este horário." }
    ];
    if (rainy) {
      items.find((item) => item.id === "movement").editable = { key: "exerciseText", label: "Sua opção suave em casa (editável)", placeholder: "Escreva uma alternativa que pareça confortável, ou deixe em branco.", fallback: "Alongamento leve ou caminhada tranquila dentro de casa, se isso for confortável para você. Também pode pular." };
      items.filter((item) => item.id === "pets-morning" || item.id === "pets-evening").forEach((item) => {
        item.editable = { key: "petText", label: "Seu protocolo para os pets (editável)", placeholder: "Anote sua alternativa segura para dias de chuva.", fallback: "Se o tempo estiver inseguro, mantenha os pets dentro e escolha uma atividade tranquila indoor." };
      });
    }
    return items;
  }

  function renderCycle() {
    const phase = cycleCopy(core.getPhase(currentDate));
    const card = document.getElementById("cycle-card");
    card.style.setProperty("--phase-color", phase.color);
    card.style.setProperty("--phase-pale", phase.pale);
    document.getElementById("phase-badge").textContent = phase.name;
    document.getElementById("phase-message").textContent = phase.message;
    document.getElementById("phase-food").textContent = phase.food;
    document.getElementById("phase-juice").textContent = phase.juice;
  }

  function numberOrNull(value) {
    if (value === null || value === undefined || value === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function at(values, index) {
    return Array.isArray(values) ? values[index] : null;
  }

  function summarizeForecast(payload, date, config) {
    if (payload.error) throw new Error(payload.reason || "A API de previsão retornou um erro.");
    const daily = payload.daily || {};
    const hourly = payload.hourly || {};
    const dates = Array.isArray(daily.time) ? daily.time : [];
    const dayIndex = dates.indexOf(date);
    if (dayIndex < 0) throw new Error("A previsão não contém a data selecionada.");

    const weatherCodeValue = numberOrNull(at(daily.weather_code, dayIndex));
    if (weatherCodeValue === null) throw new Error("A previsão não informou o código meteorológico.");
    const weatherCode = Math.trunc(weatherCodeValue);
    const precipitation = numberOrNull(at(daily.precipitation_probability_max, dayIndex));
    const wind = numberOrNull(at(daily.wind_speed_10m_max, dayIndex));
    const gusts = numberOrNull(at(daily.wind_gusts_10m_max, dayIndex));
    const capeTimes = Array.isArray(hourly.time) ? hourly.time : [];
    const dayHours = capeTimes.reduce((indices, value, index) => {
      if (typeof value === "string" && value.startsWith(date + "T")) indices.push(index);
      return indices;
    }, []);
    const capeValues = dayHours
      .map((index) => numberOrNull(at(hourly.cape, index)))
      .filter((value) => value !== null);
    const capeMax = capeValues.length ? Math.max(...capeValues) : null;
    const capeThreshold = Number(config.cape_high_j_kg);
    const thunderSignal = weatherCode >= 95 || (capeMax !== null && capeMax >= capeThreshold);
    const rainSignal = RAIN_CODES.has(weatherCode) ||
      (precipitation !== null && precipitation >= Number(config.rain_probability_pct));
    const mode = thunderSignal ? "bunker" : rainSignal ? "rain" : "sun";

    let bestOutdoorWindow = null;
    if (mode === "sun" && capeMax !== null && gusts !== null) {
      const sunriseValue = at(daily.sunrise, dayIndex);
      const sunsetValue = at(daily.sunset, dayIndex);
      if (typeof sunriseValue === "string" && typeof sunsetValue === "string") {
        const sunriseHour = Number(sunriseValue.slice(11, 13));
        const sunsetHour = Number(sunsetValue.slice(11, 13));
        const candidates = dayHours.map((index) => ({
          hour: Number(capeTimes[index].slice(11, 13)),
          uv: numberOrNull(at(hourly.uv_index, index)),
          precipitation: numberOrNull(at(hourly.precipitation_probability, index)),
          wind: numberOrNull(at(hourly.wind_speed_10m, index)),
          code: numberOrNull(at(hourly.weather_code, index))
        })).filter((hour) =>
          hour.hour >= Number(config.outdoor_start_hour) &&
          hour.hour < Number(config.outdoor_end_hour) &&
          hour.hour >= sunriseHour &&
          hour.hour < sunsetHour &&
          hour.uv !== null &&
          hour.uv <= Number(config.outdoor_max_uv_index) &&
          hour.precipitation !== null &&
          hour.precipitation <= Number(config.outdoor_max_precipitation_probability_pct) &&
          hour.wind !== null &&
          hour.wind <= Number(config.outdoor_max_wind_kmh) &&
          gusts <= Number(config.outdoor_max_wind_gusts_kmh) &&
          hour.code !== null &&
          hour.code < 95
        );
        if (candidates.length) {
          candidates.sort((left, right) => left.uv - right.uv || left.hour - right.hour);
          const hour = candidates[0].hour;
          bestOutdoorWindow = `${String(hour).padStart(2, "0")}:00–${String(hour + 1).padStart(2, "0")}:00`;
        }
      }
    }

    return {
      date,
      mode,
      weatherCode,
      temperatureMin: numberOrNull(at(daily.temperature_2m_min, dayIndex)),
      temperatureMax: numberOrNull(at(daily.temperature_2m_max, dayIndex)),
      precipitation,
      wind,
      gusts,
      capeMax,
      capeThreshold,
      bestOutdoorWindow
    };
  }

  async function loadWeatherForecast(date) {
    if (weatherForecasts.has(date) || weatherErrors.has(date) || weatherRequests.has(date)) return;
    weatherRequests.add(date);
    try {
      const configResponse = await fetch("config/weather.json", { cache: "no-store" });
      if (!configResponse.ok) throw new Error(`Não foi possível carregar a configuração do clima (${configResponse.status}).`);
      const config = await configResponse.json();
      const url = new URL("https://api.open-meteo.com/v1/forecast");
      url.search = new URLSearchParams({
        latitude: config.latitude,
        longitude: config.longitude,
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,sunrise,sunset",
        hourly: "cape,uv_index,precipitation_probability,wind_speed_10m,weather_code",
        timezone: config.timezone,
        forecast_days: String(config.app_forecast_days)
      }).toString();
      const response = await fetch(url.toString(), { cache: "no-store" });
      if (!response.ok) throw new Error(`Não foi possível consultar a previsão (${response.status}).`);
      const forecast = summarizeForecast(await response.json(), date, config);
      weatherForecasts.set(date, forecast);
      weatherErrors.delete(date);
      if (date === currentDate) {
        const data = dayData(date);
        const items = makeTimeline(data, isRainy(data), core.getStudyPlan(date));
        renderWeather(data);
        renderTimeline(data, items);
        renderProgress(items, data);
      }
    } catch (error) {
      console.error("Não foi possível carregar a previsão meteorológica.", error);
      weatherErrors.set(date, error.message || "Erro desconhecido ao consultar a previsão.");
      if (date === currentDate) renderWeather(dayData(date));
    } finally {
      weatherRequests.delete(date);
    }
  }

  function renderForecastBox(forecast) {
    const status = document.getElementById("weather-forecast-status");
    const details = document.getElementById("weather-forecast-details");
    const retry = document.getElementById("weather-retry");
    retry.hidden = !weatherErrors.has(currentDate);
    if (!forecast) {
      const error = weatherErrors.get(currentDate);
      status.textContent = error
        ? "Previsão indisponível. O estado do tempo não foi confirmado."
        : "Buscando previsão para a região configurada…";
      details.textContent = error
        ? `${error} Confira o Windy e os avisos locais; dados indisponíveis não significam tempo seguro.`
        : "A sugestão automática é opcional e não substitui alertas oficiais.";
      return;
    }
    const statusByMode = {
      bunker: "⛈️ Modo Bunker Indoor sugerido pela heurística configurável.",
      rain: "🌧️ Chuva provável: considere uma alternativa indoor opcional.",
      sun: "🌤️ Sem sinal heurístico de chuva forte ou tempestade."
    };
    status.textContent = forecast.mode === "sun" && forecast.capeMax === null
      ? "🌤️ Sem sinais conhecidos de chuva forte; CAPE indisponível, então não é confirmação de segurança."
      : statusByMode[forecast.mode];
    const format = (value, suffix = "") => value === null ? "indisponível" : `${value}${suffix}`;
    const detailsParts = [
      `Código ${forecast.weatherCode}`,
      `mín/máx ${format(forecast.temperatureMin, "°C")}/${format(forecast.temperatureMax, "°C")}`,
      `chuva até ${format(forecast.precipitation, "%")}`,
      `vento ${format(forecast.wind, " km/h")} · rajadas ${format(forecast.gusts, " km/h")}`,
      forecast.capeMax === null
        ? "CAPE indisponível (não interpretar como segurança)"
        : `CAPE máx. ${format(forecast.capeMax, " J/kg")} · limiar heurístico ${format(forecast.capeThreshold, " J/kg")}`
    ];
    if (forecast.bestOutdoorWindow) {
      detailsParts.push(`janela externa elegível ${forecast.bestOutdoorWindow} (opcional)`);
    } else if (forecast.mode === "sun") {
      detailsParts.push("sem janela externa elegível pelos limites configurados");
    }
    details.textContent = detailsParts.join(" · ");
  }

  function renderWeather(data) {
    const rainy = isRainy(data);
    const button = document.getElementById("weather-toggle");
    const forecast = weatherForecasts.get(currentDate);
    const manuallySelected = typeof data.weather === "boolean";
    const bunker = !manuallySelected && forecast && forecast.mode === "bunker";
    const forecastUnavailable = !forecast && weatherErrors.has(currentDate);
    document.getElementById("weather-icon").textContent = bunker ? "⛈️" : rainy ? "🌧️" : "🌤️";
    document.getElementById("weather-copy").textContent = bunker
      ? "A previsão sugere Modo Bunker Indoor. Prefira estudo privado flexível, sem obrigação de commits; confira avisos locais e proteja equipamentos conforme orientações oficiais."
      : forecastUnavailable && !manuallySelected
        ? `Previsão indisponível. Modo ${rainy ? "Chuva" : "Sol"} é apenas a configuração inicial desta data, não uma confirmação do tempo.`
      : manuallySelected && forecast && forecast.mode === "bunker"
        ? "Sua escolha manual permanece ativa, mas a previsão indica possível tempestade. Confira o radar Windy e os avisos locais antes de decidir."
        : rainy
          ? "Dia de chuva: troque a corrida por uma opção doméstica suave e use um plano seguro para os pets."
          : "Modo sol: atividades ao ar livre são opcionais e dependem do seu conforto e da segurança.";
    button.textContent = rainy ? "🌧️ Modo Chuva · mudar para Sol" : "🌤️ Modo Sol · mudar para Chuva";
    button.classList.toggle("is-rain", rainy);
    button.setAttribute("aria-label", rainy ? "Modo Chuva ativado. Mudar para Modo Sol" : "Modo Sol ativado. Mudar para Modo Chuva");
    button.setAttribute("aria-pressed", String(rainy));
    renderForecastBox(forecast);
  }

  function renderTimeline(data, items) {
    const list = document.getElementById("timeline");
    list.innerHTML = items.map((item) => {
      const checked = Boolean(data.checks[item.id]);
      const editable = item.editable ? `
        <label for="edit-${item.id}-${item.editable.key}">${escapeHtml(item.editable.label)}</label>
        <textarea id="edit-${item.id}-${item.editable.key}" data-edit="${item.editable.key}" data-fallback="${escapeHtml(item.editable.fallback)}" placeholder="${escapeHtml(item.editable.placeholder)}">${escapeHtml(data[item.editable.key] || item.editable.fallback)}</textarea>
        <p>Salvo automaticamente neste navegador.</p>` : "";
      return `<li class="timeline-item${checked ? " is-done" : ""}">
        <time class="timeline-time" datetime="${item.start}">${item.start}</time>
        <div class="timeline-entry">
          <div class="timeline-main">
            <input class="timeline-check" type="checkbox" id="check-${item.id}" data-check="${item.id}" ${checked ? "checked" : ""} aria-label="Marcar como concluído: ${escapeHtml(item.title)}">
            <label class="timeline-title" for="check-${item.id}">${escapeHtml(item.title)}</label>
          </div>
          <p class="timeline-summary">${escapeHtml(item.summary)}</p>
          <details><summary>Ver detalhe</summary><div class="timeline-details"><p>${escapeHtml(item.details)}</p>${editable}</div></details>
        </div>
      </li>`;
    }).join("");

    list.querySelectorAll("[data-check]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        data.checks[checkbox.dataset.check] = checkbox.checked;
        persist();
        renderProgress(items, data);
        checkbox.closest(".timeline-item").classList.toggle("is-done", checkbox.checked);
      });
    });
    list.querySelectorAll("[data-edit]").forEach((textarea) => {
      textarea.addEventListener("change", () => {
        data[textarea.dataset.edit] = textarea.value.trim() || textarea.dataset.fallback;
        persist();
      });
    });
  }

  function renderProgress(items, data) {
    const done = items.filter((item) => Boolean(data.checks[item.id])).length;
    const percent = items.length ? Math.round((done / items.length) * 100) : 0;
    document.getElementById("progress-value").textContent = percent + "%";
    document.getElementById("progress-fill").style.width = percent + "%";
    const bar = document.querySelector(".progress-track");
    bar.setAttribute("aria-valuenow", String(percent));
    document.getElementById("progress-caption").textContent = done === items.length
      ? "Você chegou até aqui. Agora, deixe o dia descansar."
      : done + " de " + items.length + " passos marcados — cada passo é opcional.";
  }

  function renderHydration(data) {
    const goal = Number(store.waterGoal) || DEFAULT_GOAL;
    const amount = Math.max(0, Number(data.waterMl) || 0);
    const percent = Math.min(100, Math.round((amount / goal) * 100));
    document.getElementById("water-current").textContent = String(amount);
    document.getElementById("water-target").textContent = String(goal);
    document.getElementById("water-fill").style.width = percent + "%";
    const bar = document.querySelector(".water-track");
    bar.setAttribute("aria-valuemax", String(goal));
    bar.setAttribute("aria-valuenow", String(Math.min(amount, goal)));
    document.getElementById("water-goal").value = String(goal);
  }

  function renderStudyProgress(data, plan) {
    const checks = data.studyChecks || {};
    const done = plan.steps.filter((step, index) => Boolean(checks[index])).length;
    const percent = Math.round((done / plan.steps.length) * 100);
    document.getElementById("study-progress-fill").style.width = percent + "%";
    document.querySelector(".study-progress-track").setAttribute("aria-valuenow", String(percent));
    document.getElementById("study-progress-caption").textContent = done + " de " + plan.steps.length + " passos concluídos.";
  }

  function renderStudy(data, plan) {
    document.getElementById("study-subject").textContent = plan.subject + " · " + formatDate(currentDate);
    document.getElementById("study-title").textContent = plan.title;
    document.getElementById("study-objective").textContent = plan.objective;
    document.getElementById("study-deliverable").textContent = plan.deliverable;
    document.getElementById("study-concepts").innerHTML = plan.concepts.map((concept) => "<li>" + escapeHtml(concept) + "</li>").join("");
    const checks = data.studyChecks || {};
    document.getElementById("study-steps").innerHTML = plan.steps.map((step, index) => {
      const id = "study-step-" + index;
      return `<li><input id="${id}" type="checkbox" data-study-step="${index}" ${checks[index] ? "checked" : ""}><label for="${id}">${escapeHtml(step)}</label></li>`;
    }).join("");
    document.querySelectorAll("[data-study-step]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        if (!data.studyChecks) data.studyChecks = {};
        data.studyChecks[checkbox.dataset.studyStep] = checkbox.checked;
        persist();
        renderStudyProgress(data, plan);
      });
    });
    renderStudyProgress(data, plan);

    const notes = document.getElementById("study-notes");
    notes.value = data.studyNotes || "";
    notes.onchange = () => {
      data.studyNotes = notes.value;
      persist();
    };

    const linkIds = Array.from(new Set(["n8n", "gemini", "notebooklm", "architecture"].concat(plan.links)));
    const links = linkIds.map((id) => {
      const link = toolLinks[id];
      return `<a class="button button-outline" href="${link.href}" ${link.href.startsWith("https:") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`;
    });
    links.push(`<a class="button button-outline" href="https://www.youtube.com/results?search_query=${encodeURIComponent(plan.search)}" target="_blank" rel="noopener noreferrer">Buscar esta matéria <span aria-hidden="true">↗</span></a>`);
    document.getElementById("study-links").innerHTML = links.join("");

    document.getElementById("gemini-prompt").value = [
      "Atue como tutor técnico paciente para meu estudo privado de automação.",
      "Tema de hoje: " + plan.subject + ".",
      "Objetivo: " + plan.objective,
      "Explique em passos curtos, diferencie fatos de hipóteses e proponha um exemplo com dados inteiramente fictícios.",
      "Não invente políticas, preços ou fatos da empresa; não use clientes, credenciais, produção, contato real ou envio de mensagens.",
      "Ao final, proponha uma pergunta de revisão e indique o que depende de validação humana."
    ].join("\n");
  }

  function renderProposals() {
    const proposals = Array.isArray(store.proposals) ? store.proposals : [];
    const list = document.getElementById("proposal-list");
    if (!proposals.length) {
      list.innerHTML = "<li class=\"proposal-empty\">Nenhum lembrete guardado. Você pode deixar a lista vazia.</li>";
      return;
    }
    list.innerHTML = proposals.map((proposal) => `
      <li class="proposal-item">
        <div><strong>${escapeHtml(proposal.title)}</strong>${proposal.note ? "<p>" + escapeHtml(proposal.note) + "</p>" : ""}<small>Guardado para rever depois do afastamento · somente neste navegador</small></div>
        <button class="text-button" type="button" data-delete-proposal="${escapeHtml(proposal.id)}" aria-label="Remover lembrete privado">Remover</button>
      </li>`).join("");
    list.querySelectorAll("[data-delete-proposal]").forEach((button) => {
      button.addEventListener("click", () => {
        store.proposals = proposals.filter((proposal) => proposal.id !== button.dataset.deleteProposal);
        persist();
        renderProposals();
      });
    });
  }

  function render() {
    const data = dayData(currentDate);
    const rainy = isRainy(data);
    const study = core.getStudyPlan(currentDate);
    const items = makeTimeline(data, rainy, study);
    document.getElementById("date-label").textContent = formatDate(currentDate);
    document.getElementById("date-picker").value = currentDate;
    renderCycle();
    renderWeather(data);
    renderTimeline(data, items);
    renderProgress(items, data);
    renderHydration(data);
    renderStudy(data, study);
    renderProposals();
    loadWeatherForecast(currentDate);
  }

  document.getElementById("previous-day").addEventListener("click", () => moveDate(-1));
  document.getElementById("next-day").addEventListener("click", () => moveDate(1));
  document.getElementById("today-button").addEventListener("click", () => {
    currentDate = initialDate();
    render();
  });
  document.getElementById("date-label").addEventListener("click", () => {
    const picker = document.getElementById("date-picker");
    if (typeof picker.showPicker === "function") picker.showPicker();
    else {
      picker.focus();
      picker.click();
    }
  });
  document.getElementById("date-picker").addEventListener("change", (event) => {
    if (event.target.value) {
      currentDate = event.target.value;
      render();
    }
  });
  document.getElementById("weather-toggle").addEventListener("click", () => {
    const data = dayData(currentDate);
    data.weather = !isRainy(data);
    persist();
    render();
  });
  document.getElementById("weather-retry").addEventListener("click", () => {
    weatherErrors.delete(currentDate);
    renderWeather(dayData(currentDate));
    loadWeatherForecast(currentDate);
  });
  document.querySelectorAll("[data-water]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = dayData(currentDate);
      const goal = Number(store.waterGoal) || DEFAULT_GOAL;
      data.waterMl = Math.min(goal, (Number(data.waterMl) || 0) + Number(button.dataset.water));
      persist();
      renderHydration(data);
    });
  });
  document.getElementById("water-reset").addEventListener("click", () => {
    dayData(currentDate).waterMl = 0;
    persist();
    renderHydration(dayData(currentDate));
  });
  document.getElementById("save-water-goal").addEventListener("click", () => {
    const input = document.getElementById("water-goal");
    const goal = Number(input.value);
    if (!Number.isInteger(goal) || goal < 250 || goal > 20000) {
      statusMessage.textContent = "Escolha uma meta entre 250 e 20.000 ml.";
      input.focus();
      return;
    }
    store.waterGoal = goal;
    persist();
    renderHydration(dayData(currentDate));
    statusMessage.textContent = "Meta atualizada neste navegador.";
  });
  document.getElementById("proposal-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("proposal-title").value.trim();
    const note = document.getElementById("proposal-note").value.trim();
    if (!title) {
      statusMessage.textContent = "Escreva um lembrete curto ou deixe a lista vazia.";
      document.getElementById("proposal-title").focus();
      return;
    }
    if (!Array.isArray(store.proposals)) store.proposals = [];
    store.proposals.push({
      id: Date.now().toString(36) + Math.floor(Math.random() * 100000).toString(36),
      title,
      note
    });
    persist();
    document.getElementById("proposal-form").reset();
    renderProposals();
    statusMessage.textContent = "Lembrete guardado localmente para rever depois do afastamento.";
  });
  document.getElementById("copy-gemini-prompt").addEventListener("click", async () => {
    const prompt = document.getElementById("gemini-prompt");
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Área de transferência indisponível neste contexto.");
      await navigator.clipboard.writeText(prompt.value);
      statusMessage.textContent = "Briefing copiado. Revise e remova qualquer informação privada antes de colar no Gemini.";
    } catch (error) {
      console.error("Não foi possível copiar o briefing automaticamente.", error);
      prompt.focus();
      prompt.select();
      statusMessage.textContent = "Não foi possível copiar automaticamente; o texto ficou selecionado para cópia manual.";
    }
  });
  document.getElementById("export-ics").addEventListener("click", () => {
    const data = dayData(currentDate);
    const events = makeTimeline(data, isRainy(data), core.getStudyPlan(currentDate));
    const content = core.buildIcs(currentDate, events, new Date());
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    if (exportUrl) URL.revokeObjectURL(exportUrl);
    exportUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = exportUrl;
    link.download = "anny-do-futuro-" + currentDate + ".ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => {
      if (exportUrl) URL.revokeObjectURL(exportUrl);
      exportUrl = null;
    }, 1000);
    statusMessage.textContent = "Arquivo do dia " + formatDate(currentDate) + " exportado para o calendário.";
  });

  render();
})();
