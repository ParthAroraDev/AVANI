"""
AVANI Resilience & Low-Connectivity Mode Component
Provides a fail-safe, lightweight, cached-data interface designed for cyclones,
monsoon network outages, and poor rural connectivity in India.
"""

import streamlit as st
from models.weather import CurrentWeather

def render_resilience_mode(weather: CurrentWeather):
    """Renders the disaster-proof Resilience Mode interface."""
    st.markdown(
        """
        <div style="background: #fffbeb; border: 1.5px solid #f59e0b; border-radius: 16px; padding: 18px 22px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <span style="font-size: 1.15rem; font-weight: 700; color: #92400e;">
                    📡 Resilience Mode Active — Low-Connectivity
                </span>
                <span style="background: #f59e0b; color: #ffffff; padding: 2px 10px; border-radius: 9999px; font-size: 0.76rem; font-weight: 700;">
                    LIMITED NETWORK
                </span>
            </div>
            <div style="font-size: 0.9rem; color: #78350f;">
                Cellular data towers may be degraded due to adverse weather. AVANI has loaded the last confirmed offline cache and NDMA disaster action plans.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    st.markdown(
        f"""
        <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 20px; margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
                <span style="font-size: 0.85rem; color: #dc2626; font-weight: 700; text-transform: uppercase;">
                    ⚠️ CACHED DATA — NOT REAL-TIME LIVE
                </span>
                <span style="font-size: 0.82rem; color: #64748b;">Recorded at: <b>{weather.last_updated}</b></span>
            </div>
            <div style="display: flex; align-items: baseline; gap: 14px; margin-top: 10px;">
                <span style="font-size: 3.2rem; font-weight: 800; color: #0f172a;">{int(weather.temperature)}°C</span>
                <span style="font-size: 1.2rem; font-weight: 600; color: #334155;">{weather.condition} (Feels {int(weather.feels_like)}°C)</span>
            </div>
            <div style="font-size: 0.88rem; color: #475569; margin-top: 8px;">
                Location: <b>{weather.location}</b> | Humidity: <b>{weather.humidity}%</b> | Rain Probability: <b>{weather.rain_probability}%</b>
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    col1, col2 = st.columns(2)
    with col1:
        st.markdown("#### 🚨 Last Loaded Critical Warnings")
        st.markdown(
            """
            <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 14px 18px; margin-bottom: 12px;">
                <div style="font-weight: 700; color: #991b1b;">Thunderstorm Warning (4:00 PM – 7:30 PM)</div>
                <div style="font-size: 0.85rem; color: #7f1d1d; margin-top: 4px;">
                    Gusts up to 55 km/h, intense localized downpours. Stay inside durable shelters.
                </div>
            </div>
            """,
            unsafe_allow_html=True
        )

    with col2:
        st.markdown("#### 📞 Offline Emergency Helplines")
        st.markdown(
            """
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 18px; font-size: 0.88rem; line-height: 1.6;">
                • National Disaster Response Force (NDRF): <b>1078</b><br/>
                • Unified Police / Ambulance / Fire: <b>112</b><br/>
                • State Disaster Management Authority: <b>1070</b><br/>
                • Central Electricity Fault Helpline: <b>1912</b>
            </div>
            """,
            unsafe_allow_html=True
        )

    st.markdown("---")
    st.markdown("#### 🎒 Emergency Survival Checklist (Offline Guaranteed)")
    st.checkbox("Keep drinking water stored in covered, clean bottles", value=True)
    st.checkbox("Have battery torches or candles ready with lighters", value=True)
    st.checkbox("Charge mobile phones and disable non-essential background apps", value=True)
    st.checkbox("Unplug large electronics to avoid voltage surge after restoration", value=True)
