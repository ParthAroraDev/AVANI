"""
AVANI Altair Chart Components
Produces styled, accessible Altair visualizations for:
- Hourly temperature curves
- Rain probability timeline
- 7-Day High/Low range
- 10-Year historical climate comparisons
"""

from typing import List, Dict, Any
import pandas as pd
import altair as alt
from models.weather import HourlyForecastItem, DailyForecastItem

def build_hourly_temp_chart(hourly_data: List[HourlyForecastItem]):
    """
    Builds an elegant temperature curve chart with gradient area and tooltips.
    """
    df = pd.DataFrame([
        {
            "Time": item.time,
            "Temperature (°C)": item.temperature,
            "Condition": item.condition,
            "Rain Chance (%)": item.rain_probability
        }
        for item in hourly_data
    ])

    base = alt.Chart(df).encode(
        x=alt.X("Time:N", sort=None, title=None, axis=alt.Axis(labelAngle=0, labelColor="#64748b")),
    )

    area = base.mark_area(
        color=alt.Gradient(
            gradient="linear",
            stops=[
                alt.GradientStop(color="#38bdf8", offset=0),
                alt.GradientStop(color="rgba(56, 189, 248, 0.05)", offset=1)
            ],
            x1=1, x2=1, y1=1, y2=0
        ),
        opacity=0.4
    ).encode(
        y=alt.Y("Temperature (°C):Q", scale=alt.Scale(zero=False, padding=20), title="Temperature (°C)")
    )

    line = base.mark_line(color="#0284c7", strokeWidth=3, point=alt.OverlayMarkDef(color="#0369a1", size=60)).encode(
        y=alt.Y("Temperature (°C):Q", scale=alt.Scale(zero=False, padding=20)),
        tooltip=["Time", "Temperature (°C)", "Condition", "Rain Chance (%)"]
    )

    chart = (area + line).properties(
        height=220,
        title=alt.TitleParams(text="24-Hour Temperature Trajectory", fontSize=14, color="#1e293b", anchor="start")
    ).configure_view(
        strokeWidth=0
    )
    return chart

def build_rain_probability_chart(hourly_data: List[HourlyForecastItem]):
    """
    Builds a rain probability bar chart showing the storm window.
    """
    df = pd.DataFrame([
        {
            "Time": item.time,
            "Rain Probability (%)": item.rain_probability,
            "Risk": "Severe" if item.rain_probability >= 70 else ("Moderate" if item.rain_probability >= 40 else "Low")
        }
        for item in hourly_data
    ])

    color_scale = alt.Scale(
        domain=["Low", "Moderate", "Severe"],
        range=["#bae6fd", "#38bdf8", "#0284c7"]
    )

    chart = alt.Chart(df).mark_bar(cornerRadiusTopLeft=6, cornerRadiusTopRight=6).encode(
        x=alt.X("Time:N", sort=None, title=None, axis=alt.Axis(labelAngle=0, labelColor="#64748b")),
        y=alt.Y("Rain Probability (%):Q", scale=alt.Scale(domain=[0, 100]), title="Rain Chance (%)"),
        color=alt.Color("Risk:N", scale=color_scale, legend=alt.Legend(title="Precipitation Risk", orient="top-right")),
        tooltip=["Time", "Rain Probability (%)", "Risk"]
    ).properties(
        height=200,
        title=alt.TitleParams(text="Precipitation Probability by Hour", fontSize=14, color="#1e293b", anchor="start")
    ).configure_view(
        strokeWidth=0
    )
    return chart

def build_daily_range_chart(daily_data: List[DailyForecastItem]):
    """
    Visualizes the 7-day temperature spectrum (High vs Low).
    """
    records = []
    for d in daily_data:
        records.append({"Day": d.day, "Type": "High", "Temp": d.temp_high})
        records.append({"Day": d.day, "Type": "Low", "Temp": d.temp_low})
    df = pd.DataFrame(records)

    chart = alt.Chart(df).mark_bar(cornerRadius=4).encode(
        x=alt.X("Day:N", sort=None, title=None),
        y=alt.Y("Temp:Q", scale=alt.Scale(zero=False), title="Temp (°C)"),
        color=alt.Color("Type:N", scale=alt.Scale(domain=["High", "Low"], range=["#f97316", "#0284c7"])),
        xOffset="Type:N",
        tooltip=["Day", "Type", "Temp"]
    ).properties(
        height=200,
        title=alt.TitleParams(text="7-Day Temperature Range", fontSize=14, color="#1e293b", anchor="start")
    ).configure_view(
        strokeWidth=0
    )
    return chart

def build_historical_chart(hist_data: Dict[str, Any]):
    """
    Builds a 10-year historical climate trend chart for the current location & month.
    """
    df = pd.DataFrame({
        "Year": hist_data["years"],
        "Temperature (°C)": hist_data["temps"],
        "Rainfall (mm)": hist_data["rainfall_mm"]
    })

    base = alt.Chart(df).encode(x=alt.X("Year:O", axis=alt.Axis(labelAngle=0)))

    bars = base.mark_bar(color="#93c5fd", opacity=0.7, cornerRadiusTopLeft=4, cornerRadiusTopRight=4).encode(
        y=alt.Y("Rainfall (mm):Q", title="Monthly Rainfall (mm)")
    )

    line = base.mark_line(color="#dc2626", strokeWidth=2.5, point=alt.OverlayMarkDef(color="#991b1b", size=50)).encode(
        y=alt.Y("Temperature (°C):Q", scale=alt.Scale(domain=[25, 33]), title="Mean Temp (°C)")
    )

    chart = alt.layer(bars, line).resolve_scale(
        y="independent"
    ).properties(
        height=240,
        title=alt.TitleParams(text="10-Year Climate Trends (September 2016 - 2026)", fontSize=14, color="#1e293b", anchor="start")
    )
    return chart
