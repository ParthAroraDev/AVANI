"""
AVANI Forecast Component
Renders the detailed 24-hour timeline and 7-day extended forecast views
with interactive date selection, temperature range bars, and drill-downs.
"""

import streamlit as st
from models.weather import HourlyForecastItem, DailyForecastItem
from utils.helpers import get_weather_icon
from components.charts import build_hourly_temp_chart, build_rain_probability_chart, build_daily_range_chart

def render_forecast_view(hourly_list: list, daily_list: list, location_name: str = "Faridabad"):
    """Renders the comprehensive forecast view."""
    st.markdown(
        f"""
        <div class="avani-brand-badge">Forecast Center</div>
        <h2 style="margin: 0 0 6px 0; font-size: 1.6rem; color: #0f172a; font-weight: 700;">
            📅 Extended Forecast for {location_name}
        </h2>
        <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 20px;">
            Accurate hourly predictions and 7-day meteorological trends powered by AVANI.
        </p>
        """,
        unsafe_allow_html=True
    )

    tab1, tab2 = st.tabs(["📊 7-Day Extended Forecast", "⏱️ 24-Hour Detailed Timeline"])

    # TAB 1: 7-DAY FORECAST
    with tab1:
        st.markdown("#### Next 7 Days Outlook")
        
        # 7-Day summary range chart
        range_chart = build_daily_range_chart(daily_list)
        st.altair_chart(range_chart, use_container_width=True)

        st.markdown("##### Daily Breakdown")
        for item in daily_list:
            icon = get_weather_icon(item.condition)
            with st.container():
                st.markdown(
                    f"""
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px 20px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                        <div style="min-width: 140px;">
                            <div style="font-weight: 700; font-size: 1.05rem; color: #0f172a;">{item.day}</div>
                            <div style="font-size: 0.8rem; color: #64748b;">{item.date_str}</div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 160px;">
                            <span style="font-size: 1.6rem;">{icon}</span>
                            <div>
                                <div style="font-weight: 600; font-size: 0.95rem; color: #1e293b;">{item.condition}</div>
                                <div style="font-size: 0.78rem; color: #0284c7;">💧 {item.rain_probability}% rain chance</div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 14px; align-items: baseline;">
                            <span style="font-size: 1.25rem; font-weight: 700; color: #f97316;">{int(item.temp_high)}°</span>
                            <span style="font-size: 1.05rem; font-weight: 600; color: #64748b;">/ {int(item.temp_low)}°</span>
                        </div>
                        <div style="font-size: 0.82rem; color: #475569; max-width: 320px;">
                            {item.summary}
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True
                )

    # TAB 2: HOURLY TIMELINE
    with tab2:
        st.markdown("#### 24-Hour Trajectory Analysis")
        date_filter = st.radio(
            "Select Day View:",
            ["Today (Active Storm Tracking)", "Tomorrow (Cooler Outlook)", "Day After Tomorrow"],
            horizontal=True
        )

        col_h1, col_h2 = st.columns(2)
        with col_h1:
            temp_chart = build_hourly_temp_chart(hourly_list)
            st.altair_chart(temp_chart, use_container_width=True)
        with col_h2:
            rain_chart = build_rain_probability_chart(hourly_list)
            st.altair_chart(rain_chart, use_container_width=True)

        st.markdown("##### Hour-by-Hour Table")
        cols_count = min(len(hourly_list), 6)
        col_list = st.columns(cols_count)
        for idx, h in enumerate(hourly_list[:cols_count]):
            with col_list[idx]:
                icon = get_weather_icon(h.condition)
                st.markdown(
                    f"""
                    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 8px; text-align: center;">
                        <div style="font-weight: 600; font-size: 0.82rem; color: #64748b;">{h.time}</div>
                        <div style="font-size: 1.5rem; margin: 4px 0;">{icon}</div>
                        <div style="font-weight: 700; font-size: 1.1rem; color: #0f172a;">{int(h.temperature)}°C</div>
                        <div style="font-size: 0.78rem; color: #0284c7; font-weight: 600; margin-top: 4px;">💧 {h.rain_probability}%</div>
                        <div style="font-size: 0.72rem; color: #64748b;">💨 {h.wind_speed} km/h</div>
                    </div>
                    """,
                    unsafe_allow_html=True
                )
