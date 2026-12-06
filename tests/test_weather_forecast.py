import unittest

from scripts.weather_forecast import summarize_forecast


CONFIG = {
    "cape_high_j_kg": 1000,
    "rain_probability_pct": 60,
    "outdoor_max_precipitation_probability_pct": 30,
    "outdoor_max_wind_kmh": 25,
    "outdoor_max_wind_gusts_kmh": 35,
    "outdoor_max_uv_index": 3,
    "outdoor_start_hour": 8,
    "outdoor_end_hour": 11,
}


def payload(code=1, cape_values=None, precip=10, gusts=20, hourly_precip=None):
    cape_values = cape_values or [100, 200, 300, 400, 500]
    hourly_precip = hourly_precip or [10, 10, 10, 10, 10]
    return {
        "daily": {
            "time": ["2026-12-07"],
            "weather_code": [code],
            "temperature_2m_min": [20],
            "temperature_2m_max": [28],
            "precipitation_probability_max": [precip],
            "wind_speed_10m_max": [15],
            "wind_gusts_10m_max": [gusts],
            "sunrise": ["2026-12-07T05:00"],
            "sunset": ["2026-12-07T18:30"],
        },
        "hourly": {
            "time": [
                "2026-12-07T06:00",
                "2026-12-07T07:00",
                "2026-12-07T08:00",
                "2026-12-07T09:00",
                "2026-12-07T10:00",
            ],
            "cape": cape_values,
            "uv_index": [1, 1, 2, 4, 5],
            "precipitation_probability": hourly_precip,
            "wind_speed_10m": [10, 10, 10, 10, 10],
            "weather_code": [1, 1, 1, 1, 1],
        },
    }


class WeatherForecastTests(unittest.TestCase):
    def test_wmo_thunderstorm_uses_bunker_mode(self):
        result = summarize_forecast(payload(code=95), "2026-12-07", CONFIG)
        self.assertEqual(result["mode"], "bunker")

    def test_cape_threshold_uses_bunker_mode(self):
        result = summarize_forecast(
            payload(cape_values=[100, 250, 900, 1000, 1200]),
            "2026-12-07",
            CONFIG,
        )
        self.assertEqual(result["mode"], "bunker")
        self.assertEqual(result["cape_max_j_kg"], 1200)

    def test_clear_forecast_suggests_low_uv_hour(self):
        result = summarize_forecast(payload(), "2026-12-07", CONFIG)
        self.assertEqual(result["mode"], "sun")
        self.assertEqual(result["best_outdoor_window"], "08:00–09:00")

    def test_rain_probability_suppresses_outdoor_suggestion(self):
        result = summarize_forecast(payload(precip=75), "2026-12-07", CONFIG)
        self.assertEqual(result["mode"], "rain")
        self.assertIsNone(result["best_outdoor_window"])

    def test_missing_cape_never_suggests_outdoors(self):
        result = summarize_forecast(
            payload(cape_values=[None, None, None, None, None]),
            "2026-12-07",
            CONFIG,
        )
        self.assertFalse(result["cape_available"])
        self.assertIsNone(result["best_outdoor_window"])

    def test_missing_requested_date_is_an_explicit_error(self):
        with self.assertRaisesRegex(ValueError, "does not contain"):
            summarize_forecast(payload(), "2026-12-08", CONFIG)


if __name__ == "__main__":
    unittest.main()
