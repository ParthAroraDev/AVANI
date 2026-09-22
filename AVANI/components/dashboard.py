"""
AVANI Home Dashboard Component
Renders the primary weather card, live atmospheric indicators,
conversational query bar with suggestion chips, hourly forecast strip,
and priority disaster warning cards.
"""

import streamlit as st
from models.weather import CurrentWeather, HourlyForecastItem, WeatherAlert
from utils.helpers import get_weather_icon
from components.charts import build_hourly_temp_chart

def render_home_dashboard(
    weather: CurrentWeather,
    hourly_forecast: list,
    alerts: list,
    user_mode: str = "General User"
):
    """Renders the comprehensive Figma-inspired AVANI Home Dashboard."""
    
    # 1. Top status line & Location Header
    col_hdr1, col_hdr2 = st.columns([3, 1])
    with col_hdr1:
        st.markdown(
            f"""
            <div class="avani-brand-badge">
                <span>✦ AVANI Weather Intelligence</span>
                <span style="opacity: 0.5">•</span>
                <span style="font-weight: 400; color: #475569;">Mode: {user_mode}</span>
            </div>
            <h1 style="margin: 0; font-size: 1.9rem; font-weight: 700; color: #0f172a; letter-spacing: -0.02em;">
                📍 {weather.location}
            </h1>
            <p style="margin: 4px 0 16px 0; color: #64748b; font-size: 0.92rem;">
                Last updated {weather.last_updated} • Grounded with IMD & Radar
            </p>
            """,
            unsafe_allow_html=True
        )
    with col_hdr2:
        st.markdown(
            """
            <div style="text-align: right; padding-top: 10px;">
                <span class="resilience-badge resilience-online">
                    <span style="width: 8px; height: 8px; border-radius: 50%; background: #10b981; display: inline-block;"></span>
                    Live Radar Online
                </span>
            </div>
            """,
            unsafe_allow_html=True
        )

    # 2. Main Hero Weather Card
    w_icon = get_weather_icon(weather.condition)
    st.markdown(
        f"""
        <div class="avani-hero-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px;">
                <div>
                    <div style="font-size: 0.95rem; font-weight: 500; opacity: 0.8; letter-spacing: 0.05em; text-transform: uppercase;">
                        CURRENT WEATHER
                    </div>
                    <div style="display: flex; align-items: baseline; gap: 14px; margin-top: 6px;">
                        <span style="font-size: 4.2rem; font-weight: 800; line-height: 1; letter-spacing: -0.04em;">
                            {int(weather.temperature)}°C
                        </span>
                        <span style="font-size: 1.15rem; font-weight: 500; opacity: 0.85;">
                            Feels like {int(weather.feels_like)}°C
                        </span>
                    </div>
                    <div style="font-size: 1.35rem; font-weight: 600; margin-top: 8px; display: flex; align-items: center; gap: 8px;">
                        <span>{w_icon}</span>
                        <span>{weather.condition}</span>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: repeat(2, minmax(110px, 1fr)); gap: 10px; min-width: 260px;">
                    <div class="avani-metric-tile">
                        <div style="font-size: 0.76rem; opacity: 0.75; font-weight: 500;">HUMIDITY</div>
                        <div style="font-size: 1.25rem; font-weight: 700; margin-top: 2px;">{weather.humidity}%</div>
                    </div>
                    <div class="avani-metric-tile">
                        <div style="font-size: 0.76rem; opacity: 0.75; font-weight: 500;">WIND</div>
                        <div style="font-size: 1.25rem; font-weight: 700; margin-top: 2px;">{weather.wind_speed} km/h</div>
                    </div>
                    <div class="avani-metric-tile">
                        <div style="font-size: 0.76rem; opacity: 0.75; font-weight: 500;">RAIN CHANCE</div>
                        <div style="font-size: 1.25rem; font-weight: 700; color: #7dd3fc; margin-top: 2px;">{weather.rain_probability}%</div>
                    </div>
                    <div class="avani-metric-tile">
                        <div style="font-size: 0.76rem; opacity: 0.75; font-weight: 500;">AIR QUALITY</div>
                        <div style="font-size: 1.25rem; font-weight: 700; color: #fde047; margin-top: 2px;">{weather.aqi} AQI</div>
                    </div>
                </div>
            </div>
            <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.12); font-size: 0.85rem; opacity: 0.85; display: flex; justify-content: space-between; flex-wrap: wrap;">
                <span>👁️ Visibility: <b>{weather.visibility} km</b></span>
                <span>☀️ UV Index: <b>{weather.uv_index} / 10</b></span>
                <span>🧭 Wind Dir: <b>{weather.wind_direction}</b></span>
                <span>🌱 Status: <b>{weather.aqi_status}</b></span>
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    # 3. Critical Active Warning Card (if alert exists)
    if alerts:
        primary_alert = alerts[0]
        st.markdown(
            f"""
            <div class="avani-alert-warning">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                    <span style="font-size: 1.1rem; font-weight: 700;">
                        🚨 {primary_alert.title}
                    </span>
                    <span style="background: #e11d48; color: white; padding: 2px 10px; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">
                        {primary_alert.severity}
                    </span>
                </div>
                <div style="font-size: 0.95rem; font-weight: 600; margin-bottom: 6px;">
                    Window: {primary_alert.time_window} ({primary_alert.location})
                </div>
                <div style="font-size: 0.88rem; line-height: 1.5; margin-bottom: 12px; opacity: 0.95;">
                    {primary_alert.expected_condition}
                </div>
                <div style="font-size: 0.82rem; background: rgba(244, 63, 94, 0.1); padding: 10px 14px; border-radius: 10px;">
                    <b>Immediate Precautions:</b> {primary_alert.recommended_actions[0]}
                </div>
            </div>
            """,
            unsafe_allow_html=True
        )

    # 4. Ask AVANI: Large Conversational Search Bar & Suggestion Chips
    st.markdown("### 💬 Ask AVANI")
    st.caption("Ask questions naturally in English, Hindi (हिन्दी), or Hinglish.")

    # Render suggestion chips as clickable Streamlit buttons
    chip_col1, chip_col2, chip_col3, chip_col4 = st.columns(4)
    with chip_col1:
        if st.button("☔ Will it rain today?", key="chip_rain", use_container_width=True):
            st.session_state["quick_prompt"] = "Kya aaj baarish hogi?"
            st.session_state["current_tab"] = "Ask AVANI"
            st.rerun()
    with chip_col2:
        if st.button("🌤️ Tomorrow's weather?", key="chip_tomorrow", use_container_width=True):
            st.session_state["quick_prompt"] = "Kal ka mausam kaisa rahega?"
            st.session_state["current_tab"] = "Ask AVANI"
            st.rerun()
    with chip_col3:
        if st.button("🚗 Is it safe to travel?", key="chip_travel", use_container_width=True):
            st.session_state["quick_prompt"] = "Is it safe to travel this evening?"
            st.session_state["current_tab"] = "Ask AVANI"
            st.rerun()
    with chip_col4:
        if st.button("📊 7-Day Forecast", key="chip_forecast", use_container_width=True):
            st.session_state["current_tab"] = "Forecast"
            st.rerun()

    # 5. Today's Hourly Forecast Strip & Curve Chart
    st.markdown("---")
    st.markdown("### ⏱️ Today's Hourly Weather Timeline")
    
    # Horizontal scrollable-like summary tiles
    cols = st.columns(min(len(hourly_forecast[:7]), 7))
    for idx, item in enumerate(hourly_forecast[:7]):
        with cols[idx]:
            icon = get_weather_icon(item.condition)
            st.markdown(
                f"""
                <div style="text-align: center; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 6px;">
                    <div style="font-size: 0.8rem; color: #64748b; font-weight: 500;">{item.time}</div>
                    <div style="font-size: 1.4rem; margin: 4px 0;">{icon}</div>
                    <div style="font-size: 1.05rem; font-weight: 700; color: #0f172a;">{int(item.temperature)}°</div>
                    <div style="font-size: 0.75rem; color: #0284c7; font-weight: 600;">💧 {item.rain_probability}%</div>
                </div>
                """,
                unsafe_allow_html=True
            )

    # Interactive Altair Temperature Trajectory
    with st.expander("📈 View Detailed Temperature Trajectory", expanded=True):
        temp_chart = build_hourly_temp_chart(hourly_forecast)
        st.altair_chart(temp_chart, use_container_width=True)

    # 6. Quick Access Navigation Grid
    st.markdown("---")
    st.markdown("### ⚡ Quick Weather Intelligence Features")
    q1, q2, q3, q4 = st.columns(4)
    with q1:
        if st.button("🗺️ Route Weather Check", use_container_width=True):
            st.session_state["current_tab"] = "Route Weather"
            st.rerun()
        st.caption("Check weather along highways and inter-city routes.")
    with q2:
        if st.button("🛡️ Disaster Preparedness", use_container_width=True):
            st.session_state["current_tab"] = "Alerts & Safety"
            st.rerun()
        st.caption("Emergency guides for Cyclones, Floods & Heatwaves.")
    with q3:
        if st.button("📜 Climate Trend Analysis", use_container_width=True):
            st.session_state["current_tab"] = "Climate History"
            st.rerun()
        st.caption("Compare current weather with 10-year historic averages.")
    with q4:
        if st.button("📡 Resilience Mode (Offline)", use_container_width=True):
            st.session_state["current_tab"] = "Resilience Mode"
            st.rerun()
        st.caption("Access cached weather data during network outage.")
