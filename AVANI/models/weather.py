"""
AVANI Data Models
Defines Pydantic models for structured weather data, alerts, forecasts, and locations.
"""

from typing import List, Optional, Literal
from pydantic import BaseModel, Field

class LocationInfo(BaseModel):
    name: str = "Faridabad"
    state: str = "Haryana"
    country: str = "India"
    latitude: float = 28.4089
    longitude: float = 77.3178
    is_saved: bool = True

class CurrentWeather(BaseModel):
    location: str = "Faridabad, Haryana"
    temperature: float = 28.0
    feels_like: float = 30.0
    condition: str = "Partly Cloudy"
    humidity: int = 72
    wind_speed: float = 14.0
    wind_direction: str = "ESE"
    rain_probability: int = 35
    visibility: float = 8.0
    uv_index: int = 6
    aqi: int = 142
    aqi_status: str = "Moderate"
    last_updated: str = "10:42 AM"
    is_cached: bool = False

class HourlyForecastItem(BaseModel):
    time: str
    temperature: float
    rain_probability: int
    condition: str
    wind_speed: float

class DailyForecastItem(BaseModel):
    day: str
    date_str: str
    temp_high: float
    temp_low: float
    condition: str
    rain_probability: int
    wind_speed: float
    summary: str

class WeatherAlert(BaseModel):
    id: str
    title: str
    severity: Literal["Normal", "Advisory", "Watch", "Warning"]
    location: str
    time_window: str
    expected_condition: str
    potential_impact: str
    recommended_actions: List[str]
    source: str = "India Meteorological Department (IMD) / AVANI Radar"
    updated_at: str = "Today, 09:30 AM"

class RouteCheckpoint(BaseModel):
    city: str
    distance_km: int
    temp: float
    condition: str
    rain_prob: int
    status: Literal["Clear", "Caution", "Hazard"]
    advisory: str

class ChatMessage(BaseModel):
    sender: Literal["user", "avani"]
    text: str
    timestamp: str
    weather_card: Optional[CurrentWeather] = None
    show_rain_chart: bool = False
    follow_ups: List[str] = Field(default_factory=list)
