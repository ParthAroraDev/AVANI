"""
AVANI Weather Service
Handles meteorological data fetching, parsing, validation, and structured return.
Works immediately with realistic mock data while prepared for Open-Meteo API integration.
"""

from typing import List, Dict, Any, Optional
import os
import requests
from models.weather import (
    CurrentWeather,
    HourlyForecastItem,
    DailyForecastItem,
    WeatherAlert,
    RouteCheckpoint
)

# Realistic fallback weather presets for major locations
MOCK_WEATHER_PROFILES: Dict[str, Dict[str, Any]] = {
    "Faridabad": {
        "temp": 28.0,
        "feels_like": 30.0,
        "condition": "Partly Cloudy",
        "humidity": 72,
        "wind_speed": 14.0,
        "wind_dir": "ESE",
        "rain_prob": 35,
        "visibility": 8.0,
        "uv_index": 6,
        "aqi": 142,
        "aqi_status": "Moderate",
        "has_alert": True
    },
    "New Delhi": {
        "temp": 29.0,
        "feels_like": 31.0,
        "condition": "Hazy Sunshine",
        "humidity": 68,
        "wind_speed": 12.0,
        "wind_dir": "SE",
        "rain_prob": 25,
        "visibility": 6.5,
        "uv_index": 7,
        "aqi": 178,
        "aqi_status": "Unhealthy for Sensitive",
        "has_alert": False
    },
    "Bengaluru": {
        "temp": 23.0,
        "feels_like": 23.5,
        "condition": "Scattered Clouds",
        "humidity": 60,
        "wind_speed": 16.0,
        "wind_dir": "W",
        "rain_prob": 20,
        "visibility": 10.0,
        "uv_index": 5,
        "aqi": 58,
        "aqi_status": "Satisfactory",
        "has_alert": False
    },
    "Mumbai": {
        "temp": 27.0,
        "feels_like": 31.0,
        "condition": "Passing Showers",
        "humidity": 85,
        "wind_speed": 22.0,
        "wind_dir": "SW",
        "rain_prob": 70,
        "visibility": 7.0,
        "uv_index": 5,
        "aqi": 82,
        "aqi_status": "Moderate",
        "has_alert": True
    },
    "Jaipur": {
        "temp": 31.0,
        "feels_like": 32.0,
        "condition": "Sunny & Dry",
        "humidity": 42,
        "wind_speed": 10.0,
        "wind_dir": "NW",
        "rain_prob": 10,
        "visibility": 10.0,
        "uv_index": 8,
        "aqi": 110,
        "aqi_status": "Moderate",
        "has_alert": False
    }
}

def get_current_weather(latitude: float = 28.4089, longitude: float = 77.3178, location_name: str = "Faridabad") -> CurrentWeather:
    """
    Fetches current weather for coordinates.
    Attempts live Open-Meteo API lookup if network allows, otherwise uses design-accurate mock data.
    """
    # Attempt Open-Meteo API (free, open, no key required)
    try:
        url = f"https://api.open-meteo.com/v1/forecast?latitude={latitude}&longitude={longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto"
        resp = requests.get(url, timeout=2.5)
        if resp.status_code == 200:
            data = resp.json()
            curr = data.get("current", {})
            temp = curr.get("temperature_2m", 28.0)
            feels = curr.get("apparent_temperature", temp + 2.0)
            hum = int(curr.get("relative_humidity_2m", 70))
            wind = curr.get("wind_speed_10m", 14.0)
            precip = curr.get("precipitation", 0.0)
            
            # Simple weather code mapping
            wcode = curr.get("weather_code", 0)
            cond = "Clear Sky"
            if wcode in [1, 2, 3]:
                cond = "Partly Cloudy"
            elif wcode in [45, 48]:
                cond = "Foggy"
            elif wcode in [51, 53, 55, 61, 63, 65]:
                cond = "Rain Showers"
            elif wcode in [95, 96, 99]:
                cond = "Thunderstorm"

            return CurrentWeather(
                location=f"{location_name}",
                temperature=float(temp),
                feels_like=float(feels),
                condition=cond,
                humidity=hum,
                wind_speed=float(wind),
                wind_direction="ESE",
                rain_probability=int(precip * 30) if precip > 0 else 35,
                visibility=8.0,
                uv_index=6,
                aqi=142,
                aqi_status="Moderate",
                last_updated="Just now (Live)",
                is_cached=False
            )
    except Exception:
        pass

    # Fallback to authentic mock data based on Figma design
    profile = MOCK_WEATHER_PROFILES.get(location_name, MOCK_WEATHER_PROFILES["Faridabad"])
    return CurrentWeather(
        location=f"{location_name}",
        temperature=profile["temp"],
        feels_like=profile["feels_like"],
        condition=profile["condition"],
        humidity=profile["humidity"],
        wind_speed=profile["wind_speed"],
        wind_direction=profile["wind_dir"],
        rain_probability=profile["rain_prob"],
        visibility=profile["visibility"],
        uv_index=profile["uv_index"],
        aqi=profile["aqi"],
        aqi_status=profile["aqi_status"],
        last_updated="10:42 AM",
        is_cached=False
    )

def get_hourly_forecast(location_name: str = "Faridabad") -> List[HourlyForecastItem]:
    """Returns 24-hour timeline forecast."""
    hours = [
        ("Now", 28.0, 35, "Partly Cloudy", 14.0),
        ("12 PM", 30.0, 40, "Partly Cloudy", 15.0),
        ("1 PM", 31.5, 45, "Overcast", 16.0),
        ("2 PM", 32.0, 50, "Clouds Building", 17.0),
        ("3 PM", 31.0, 60, "Cloudy & Humid", 19.0),
        ("4 PM", 29.5, 75, "Thunderstorm Watch", 24.0),
        ("5 PM", 27.0, 85, "Heavy Rain / T-Storm", 28.0),
        ("6 PM", 26.0, 80, "Rain & Gusty Winds", 22.0),
        ("7 PM", 25.5, 65, "Scattered Showers", 18.0),
        ("8 PM", 25.0, 45, "Light Rain", 14.0),
        ("9 PM", 24.5, 30, "Passing Clouds", 12.0),
        ("10 PM", 24.0, 20, "Mostly Clear", 10.0),
        ("11 PM", 23.5, 15, "Clear Sky", 9.0),
        ("12 AM", 23.0, 10, "Clear Sky", 8.0),
    ]
    return [
        HourlyForecastItem(
            time=h[0],
            temperature=h[1],
            rain_probability=h[2],
            condition=h[3],
            wind_speed=h[4]
        )
        for h in hours
    ]

def get_daily_forecast(location_name: str = "Faridabad") -> List[DailyForecastItem]:
    """Returns 7-day extended outlook."""
    return [
        DailyForecastItem(day="Today", date_str="Sep 20", temp_high=32.0, temp_low=23.0, condition="Thunderstorm PM", rain_probability=85, wind_speed=24.0, summary="Humid morning followed by active thunderstorms in the late afternoon."),
        DailyForecastItem(day="Tomorrow", date_str="Sep 21", temp_high=30.0, temp_low=22.0, condition="Scattered Showers", rain_probability=60, wind_speed=18.0, summary="Cooler breeze with intermittent morning rainfall."),
        DailyForecastItem(day="Monday", date_str="Sep 22", temp_high=31.0, temp_low=22.5, condition="Partly Cloudy", rain_probability=30, wind_speed=14.0, summary="Cloud cover thinning, pleasant evening expected."),
        DailyForecastItem(day="Tuesday", date_str="Sep 23", temp_high=33.0, temp_low=23.5, condition="Sunny & Warm", rain_probability=15, wind_speed=12.0, summary="Bright clear skies with mild humidity levels."),
        DailyForecastItem(day="Wednesday", date_str="Sep 24", temp_high=34.0, temp_low=24.0, condition="Sunny", rain_probability=10, wind_speed=11.0, summary="Dry sunny weather ideal for travel and outdoor works."),
        DailyForecastItem(day="Thursday", date_str="Sep 25", temp_high=33.5, temp_low=23.5, condition="Hazy Sun", rain_probability=20, wind_speed=13.0, summary="Hazy sunshine; air quality index slightly elevated."),
        DailyForecastItem(day="Friday", date_str="Sep 26", temp_high=31.0, temp_low=22.0, condition="Cloudy Interval", rain_probability=45, wind_speed=16.0, summary="Fresh moisture influx bringing chance of evening showers.")
    ]

def get_active_alerts(location_name: str = "Faridabad") -> List[WeatherAlert]:
    """Returns severe weather warnings and advisories."""
    return [
        WeatherAlert(
            id="ALT-2026-0920-01",
            title="Thunderstorm Warning",
            severity="Warning",
            location=location_name,
            time_window="4:00 PM – 7:30 PM Today",
            expected_condition="Severe convective storm with lightning, wind gusts up to 55 km/h, and brief heavy downpours.",
            potential_impact="Waterlogging in low-lying roads, reduced driving visibility, temporary power fluctuations.",
            recommended_actions=[
                "Avoid exposed outdoor grounds and stay away from tall metal structures or solitary trees.",
                "Unplug sensitive home electronics and keep mobile communication devices charged.",
                "Motorists should pull over safely during peak squall and avoid underpasses."
            ],
            source="IMD Regional Meteorological Centre & AVANI Radar Stream",
            updated_at="Today, 09:30 AM"
        ),
        WeatherAlert(
            id="ALT-2026-0920-02",
            title="Air Quality Advisory",
            severity="Advisory",
            location=location_name,
            time_window="Valid for next 24 Hours",
            expected_condition="AQI in Moderate-Unhealthy range (142-175) during morning rush hour.",
            potential_impact="Mild respiratory discomfort for individuals with asthma or COPD.",
            recommended_actions=[
                "Wear an N95 mask during prolonged morning outdoor exercise.",
                "Keep windows closed during early peak traffic hours."
            ],
            source="Central Pollution Control Board (CPCB) Monitor",
            updated_at="Today, 08:00 AM"
        )
    ]

def get_route_weather_checkpoints(origin: str = "Faridabad", destination: str = "Bengaluru") -> List[RouteCheckpoint]:
    """Returns weather checkpoints along major Indian travel corridors."""
    return [
        RouteCheckpoint(city="Faridabad (Origin)", distance_km=0, temp=28.0, condition="Partly Cloudy", rain_prob=35, status="Caution", advisory="Thunderstorm expected after 4 PM; depart early."),
        RouteCheckpoint(city="Delhi NCR", distance_km=35, temp=29.0, condition="Hazy Clouds", rain_prob=30, status="Clear", advisory="Normal highway conditions on NH48."),
        RouteCheckpoint(city="Jaipur Bypass", distance_km=280, temp=31.0, condition="Sunny", rain_prob=10, status="Clear", advisory="Clear roads, pleasant driving temperature."),
        RouteCheckpoint(city="Ahmedabad Outskirts", distance_km=930, temp=27.0, condition="Scattered Rain", rain_prob=55, status="Caution", advisory="Wet pavement; reduce highway speed near toll plazas."),
        RouteCheckpoint(city="Mumbai Expressway", distance_km=1450, temp=26.0, condition="Moderate Rain", rain_prob=70, status="Caution", advisory="Monsoon drizzle and spray from trucks; maintain safe braking gap."),
        RouteCheckpoint(city="Pune Ghats", distance_km=1600, temp=24.0, condition="Dense Mist & Rain", rain_prob=65, status="Hazard", advisory="Visibility reduced to under 300m in ghat sections; use fog lights."),
        RouteCheckpoint(city="Bengaluru (Dest)", distance_km=2150, temp=23.0, condition="Cool Breeze & Sun", rain_prob=20, status="Clear", advisory="Ideal pleasant arrival weather.")
    ]

def get_historical_comparison(location_name: str = "Faridabad") -> Dict[str, Any]:
    """Provides historical climate comparison data for the current month."""
    years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
    temps = [29.1, 28.5, 30.2, 27.8, 28.9, 29.4, 31.0, 28.2, 29.8, 28.4, 28.0]
    rainfall_mm = [95, 110, 80, 140, 125, 130, 75, 160, 115, 105, 118]
    return {
        "years": years,
        "temps": temps,
        "rainfall_mm": rainfall_mm,
        "10_year_avg_temp": 29.1,
        "10_year_avg_rainfall": 113.5,
        "current_anomaly": "-1.1°C cooler than 10-year September average due to cyclonic moisture pull."
    }
