#!/usr/bin/env python3
"""Read-only Open-Meteo summary for the planner and GitHub Actions."""

import argparse
import json
import os
from datetime import datetime
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
CONFIG_PATH = ROOT / "config" / "weather.json"
API_URL = "https://api.open-meteo.com/v1/forecast"
DAILY_FIELDS = ",".join(
    [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_probability_max",
        "wind_speed_10m_max",
        "wind_gusts_10m_max",
        "sunrise",
        "sunset",
    ]
)
HOURLY_FIELDS = ",".join(
    ["cape", "uv_index", "precipitation_probability", "wind_speed_10m", "weather_code"]
)
RAIN_CODES = {51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 85, 86}


def load_config(path=CONFIG_PATH):
    with path.open(encoding="utf-8") as config_file:
        return json.load(config_file)


def _number(value):
    if value is None:
        return None
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _at(values, index):
    if index >= len(values):
        return None
    return values[index]


def summarize_forecast(payload, date, config):
    if payload.get("error"):
        raise ValueError(payload.get("reason", "Open-Meteo returned an error."))

    daily = payload.get("daily") or {}
    hourly = payload.get("hourly") or {}
    dates = daily.get("time") or []
    try:
        day_index = dates.index(date)
    except ValueError as error:
        raise ValueError("Forecast response does not contain the selected date.") from error

    code = _number(_at(daily.get("weather_code") or [], day_index))
    if code is None:
        raise ValueError("Forecast response is missing the WMO weather code.")
    code = int(code)
    precip_max = _number(_at(daily.get("precipitation_probability_max") or [], day_index))
    wind_max = _number(_at(daily.get("wind_speed_10m_max") or [], day_index))
    gust_max = _number(_at(daily.get("wind_gusts_10m_max") or [], day_index))
    temp_min = _number(_at(daily.get("temperature_2m_min") or [], day_index))
    temp_max = _number(_at(daily.get("temperature_2m_max") or [], day_index))
    sunrise = _at(daily.get("sunrise") or [], day_index)
    sunset = _at(daily.get("sunset") or [], day_index)

    hourly_times = hourly.get("time") or []
    day_hours = [index for index, value in enumerate(hourly_times) if value.startswith(date + "T")]
    cape_values = [
        _number(_at(hourly.get("cape") or [], index))
        for index in day_hours
    ]
    cape_values = [value for value in cape_values if value is not None]
    cape_max = max(cape_values) if cape_values else None

    cape_threshold = float(config["cape_high_j_kg"])
    thunder_signal = code >= 95 or (cape_max is not None and cape_max >= cape_threshold)
    rainy_signal = code in RAIN_CODES or (
        precip_max is not None and precip_max >= float(config["rain_probability_pct"])
    )
    mode = "bunker" if thunder_signal else "rain" if rainy_signal else "sun"

    best_hour = None
    if mode == "sun" and cape_max is not None and sunrise and sunset and gust_max is not None:
        sunrise_hour = datetime.fromisoformat(sunrise).hour
        sunset_hour = datetime.fromisoformat(sunset).hour
        candidates = []
        for index in day_hours:
            local_hour = datetime.fromisoformat(hourly_times[index]).hour
            uv = _number(_at(hourly.get("uv_index") or [], index))
            precip = _number(_at(hourly.get("precipitation_probability") or [], index))
            wind = _number(_at(hourly.get("wind_speed_10m") or [], index))
            hourly_code = _number(_at(hourly.get("weather_code") or [], index))
            if (
                int(config["outdoor_start_hour"]) <= local_hour < int(config["outdoor_end_hour"])
                and sunrise_hour <= local_hour < sunset_hour
                and uv is not None
                and uv <= float(config["outdoor_max_uv_index"])
                and precip is not None
                and precip <= float(config["outdoor_max_precipitation_probability_pct"])
                and wind is not None
                and wind <= float(config["outdoor_max_wind_kmh"])
                and gust_max <= float(config["outdoor_max_wind_gusts_kmh"])
                and hourly_code is not None
                and int(hourly_code) < 95
            ):
                candidates.append((uv, local_hour))
        if candidates:
            _, hour = min(candidates)
            best_hour = f"{hour:02d}:00–{hour + 1:02d}:00"

    return {
        "date": date,
        "mode": mode,
        "weather_code": code,
        "temperature_min_c": temp_min,
        "temperature_max_c": temp_max,
        "precipitation_probability_max_pct": precip_max,
        "wind_speed_max_kmh": wind_max,
        "wind_gusts_max_kmh": gust_max,
        "cape_max_j_kg": cape_max,
        "cape_threshold_j_kg": cape_threshold,
        "best_outdoor_window": best_hour,
        "cape_available": cape_max is not None,
    }


def fetch_forecast(date, config):
    today = datetime.now(ZoneInfo(config["timezone"])).date().isoformat()
    forecast_days = 1 if date == today else int(config["app_forecast_days"])
    query = {
        "latitude": config["latitude"],
        "longitude": config["longitude"],
        "daily": DAILY_FIELDS,
        "hourly": HOURLY_FIELDS,
        "timezone": config["timezone"],
        "forecast_days": forecast_days,
    }
    request = Request(
        API_URL + "?" + urlencode(query),
        headers={"User-Agent": "anny-do-futuro-planner/1.0"},
    )
    try:
        with urlopen(request, timeout=20) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except (HTTPError, URLError, TimeoutError) as error:
        raise RuntimeError(f"Open-Meteo request failed: {error}") from error
    return summarize_forecast(payload, date, config)


def _display(value, suffix=""):
    return "indisponível" if value is None else f"{value:g}{suffix}"


def render_summary(result, config):
    if result["mode"] == "bunker":
        decision = (
            "**Modo Bunker Indoor sugerido.** Prefira uma rotina interna flexível e, "
            "se desejar, estudo privado com dados fictícios. Não há tarefa de commit."
        )
    elif result["mode"] == "rain":
        decision = "**Chuva prevista.** Considere uma alternativa indoor opcional."
    elif result["best_outdoor_window"]:
        decision = (
            "**Sem sinal heurístico de tempestade.** Se atividade externa fizer sentido "
            "para você, a menor janela UV elegível é " + result["best_outdoor_window"] + "."
        )
    else:
        decision = (
            "**Sem janela externa sugerida.** Dados insuficientes ou limites de UV, "
            "chuva ou vento não atendidos."
        )

    cape = _display(result["cape_max_j_kg"], " J/kg")
    if not result["cape_available"]:
        cape += " (sem dados; não interpretar como tempo seguro)"
    lines = [
        f"## Previsão — {result['date']} · America/Sao_Paulo",
        "",
        decision,
        "",
        "| Indicador | Previsão |",
        "| --- | --- |",
        f"| Código WMO | {result['weather_code']} |",
        f"| Temperatura mínima / máxima | {_display(result['temperature_min_c'], ' °C')} / {_display(result['temperature_max_c'], ' °C')} |",
        f"| Probabilidade máxima de precipitação | {_display(result['precipitation_probability_max_pct'], '%')} |",
        f"| Vento máximo / rajadas | {_display(result['wind_speed_max_kmh'], ' km/h')} / {_display(result['wind_gusts_max_kmh'], ' km/h')} |",
        f"| CAPE máximo | {cape} (limiar heurístico: {result['cape_threshold_j_kg']:g} J/kg) |",
        "",
        f"[Abrir radar de tempestades no Windy]({config['windy_url']})",
        "",
        "> Previsão não é alerta oficial; confira o radar e avisos locais. A atividade externa é opcional. O workflow é somente leitura e não cria Issues nem tarefas.",
    ]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--date", help="Data local YYYY-MM-DD; por padrão, hoje.")
    parser.add_argument("--summary-file", default=os.environ.get("GITHUB_STEP_SUMMARY"))
    args = parser.parse_args()

    config = load_config()
    date = args.date or datetime.now(ZoneInfo(config["timezone"])).date().isoformat()
    result = fetch_forecast(date, config)
    summary = render_summary(result, config)
    print(summary)
    if args.summary_file:
        with Path(args.summary_file).open("a", encoding="utf-8") as output:
            output.write(summary + "\n")


if __name__ == "__main__":
    main()
