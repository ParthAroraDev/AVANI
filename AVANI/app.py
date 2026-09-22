"""
AVANI — AI-Powered Conversational Weather Intelligence Platform
Main Streamlit Application Entrypoint

Run with:
    python -m streamlit run app.py
"""

import sys
import os

# Ensure AVANI root is on Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import streamlit as st
from utils.helpers import inject_avani_css
from services.location import PRESET_LOCATIONS, get_default_location, search_location
from services.weather import (
    get_current_weather,
    get_hourly_forecast,
    get_daily_forecast,
    get_active_alerts
)
from components.dashboard import render_home_dashboard
from components.chat import render_chat_interface
from components.forecast import render_forecast_view
from components.alerts import render_alerts_center
from components.route_weather import render_route_weather
from components.history import render_climate_history
from components.settings import render_settings_and_modes
from components.resilience import render_resilience_mode

def main():
    # 1. Page Configuration
    st.set_page_config(
        page_title="Atmospheric Visibility, Alerts & Numerical Intelligence",
        page_icon="🌤️",
        layout="wide",
        initial_sidebar_state="expanded"
    )

    # 2. Inject Figma-Inspired Visual Identity Styles
    st.markdown(inject_avani_css(), unsafe_allow_html=True)

    # 3. Session State Initialization
    if "current_tab" not in st.session_state:
        st.session_state["current_tab"] = "Home"
    if "selected_location_name" not in st.session_state:
        default_loc = get_default_location()
        st.session_state["selected_location_name"] = default_loc.name
        st.session_state["selected_lat"] = default_loc.latitude
        st.session_state["selected_lon"] = default_loc.longitude
    if "user_mode" not in st.session_state:
        st.session_state["user_mode"] = "General User"
    if "language" not in st.session_state:
        st.session_state["language"] = "English"
    if "resilience_override" not in st.session_state:
        st.session_state["resilience_override"] = False

    # 4. Fetch Weather Data for Active Location
    loc_name = st.session_state["selected_location_name"]
    lat = st.session_state["selected_lat"]
    lon = st.session_state["selected_lon"]

    current_weather = get_current_weather(latitude=lat, longitude=lon, location_name=loc_name)
    hourly_data = get_hourly_forecast(location_name=loc_name)
    daily_data = get_daily_forecast(location_name=loc_name)
    alerts_data = get_active_alerts(location_name=loc_name)

    # 5. Sidebar Navigation & Global Controls
    with st.sidebar:
        st.markdown(
            """
            <div style="padding: 6px 0 16px 0;">
                <div style="font-size: 1.85rem; font-weight: 800; color: #0284c7; letter-spacing: -0.03em;">
                    AVANI
                </div>
                <div style="font-size: 0.78rem; font-weight: 500; color: #64748b; margin-top: -2px;">
                    Conversational Weather Intelligence
                </div>
            </div>
            """,
            unsafe_allow_html=True
        )

        # Location Picker with Color-Coded Connectivity Badge
        st.markdown("**📍 Location Selection**")
        loc_options = [loc.name for loc in PRESET_LOCATIONS]
        current_idx = loc_options.index(loc_name) if loc_name in loc_options else 0

        is_offline = st.session_state.get("resilience_override", False)
        badge_text = "Cached" if is_offline else "Online"
        badge_color = "#eab308" if is_offline else "#10b981"
        badge_bg = "rgba(234, 179, 8, 0.15)" if is_offline else "rgba(16, 185, 129, 0.15)"
        badge_border = "#eab308" if is_offline else "#10b981"

        loc_col, badge_col = st.columns([3, 1.3])
        with loc_col:
            chosen_loc_name = st.selectbox(
                "Current City / Region",
                loc_options,
                index=current_idx,
                label_visibility="collapsed"
            )
        with badge_col:
            st.markdown(
                f"""
                <div style="margin-top: 3px; background: {badge_bg}; border: 1px solid {badge_border}; border-radius: 8px; padding: 6px 4px; text-align: center; color: {badge_color}; font-weight: 700; font-size: 0.72rem; white-space: nowrap;" title="{'Weather data served from offline cache' if is_offline else 'Real-time online Doppler stream'}">
                    ● {badge_text}
                </div>
                """,
                unsafe_allow_html=True
            )

        if chosen_loc_name != loc_name:
            chosen_obj = next(loc for loc in PRESET_LOCATIONS if loc.name == chosen_loc_name)
            st.session_state["selected_location_name"] = chosen_obj.name
            st.session_state["selected_lat"] = chosen_obj.latitude
            st.session_state["selected_lon"] = chosen_obj.longitude
            st.rerun()

        # Visual Indicator: Cached Weather Data Status & Last-Updated Timestamp
        is_offline = st.session_state.get("resilience_override", False)
        status_color = "#f59e0b" if is_offline else "#10b981"
        status_bg = "rgba(245, 158, 11, 0.12)" if is_offline else "rgba(16, 185, 129, 0.12)"
        status_border = "rgba(245, 158, 11, 0.3)" if is_offline else "rgba(16, 185, 129, 0.3)"
        status_label = "Offline Cache Active" if is_offline else "Live Radar Stream"
        status_pill = "Local Cache" if is_offline else "Online Sync"
        cache_backend = "SQLite / Flash Storage" if is_offline else "Doppler Real-Time Sync"

        if "last_updated_time" not in st.session_state:
            st.session_state["last_updated_time"] = current_weather.last_updated

        if "sync_logs" not in st.session_state:
            st.session_state["sync_logs"] = [
                {"time": "10:42:18 AM", "age": "Just now", "trigger": "Manual Sync", "status": "Success", "loc": loc_name},
                {"time": "10:15:02 AM", "age": "27m ago", "trigger": "Auto-Refresh", "status": "Success", "loc": loc_name},
                {"time": "09:45:10 AM", "age": "57m ago", "trigger": "Auto-Refresh", "status": "Success", "loc": loc_name},
                {"time": "09:12:45 AM", "age": "1h 30m ago", "trigger": "City Switched", "status": "Success", "loc": "New Delhi"},
                {"time": "08:30:00 AM", "age": "2h 12m ago", "trigger": "Initial Boot", "status": "Success", "loc": loc_name},
            ]

        st.markdown(
            f"""
            <div style="background: rgba(30, 41, 59, 0.75); border: 1px solid #334155; border-radius: 12px; padding: 12px; margin: 10px 0 12px 0;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background-color: {status_color}; box-shadow: 0 0 8px {status_color};"></span>
                        <span style="font-size: 0.8rem; font-weight: 700; color: {status_color};">{status_label}</span>
                    </div>
                    <span style="font-size: 0.68rem; font-weight: 600; padding: 2px 8px; border-radius: 10px; background: {status_bg}; border: 1px solid {status_border}; color: {status_color};">
                        {status_pill}
                    </span>
                </div>
                <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(51, 65, 85, 0.7); display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem;">
                    <span style="color: #94a3b8;">🕒 Last Synced:</span>
                    <span style="color: #38bdf8; font-family: monospace; font-weight: 600; background: #0f172a; padding: 2px 6px; border-radius: 4px; border: 1px solid #334155;">
                        {st.session_state['last_updated_time']}
                    </span>
                </div>
                <div style="margin-top: 6px; display: flex; justify-content: space-between; align-items: center; font-size: 0.68rem; color: #64748b;">
                    <span>🗄️ {cache_backend}</span>
                    <span style="color: #10b981;">● Retention: 100%</span>
                </div>
            </div>
            """,
            unsafe_allow_html=True
        )

        # Temporary Freshness Log View (Last 5 Synchronizations)
        with st.expander("📋 Freshness Log (Last 5 Syncs)", expanded=False):
            st.caption("Tracks the 5 most recent telemetry cache writes:")
            for log in st.session_state["sync_logs"][:5]:
                st.markdown(
                    f"""
                    <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 6px; padding: 6px 8px; margin-bottom: 5px; font-size: 0.72rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-family: monospace; font-weight: 700; color: #f8fafc;">🕒 {log['time']}</span>
                            <span style="color: #38bdf8; font-weight: 600;">{log['age']}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 3px; color: #94a3b8; font-size: 0.68rem;">
                            <span>🏷️ {log['trigger']}</span>
                            <span style="color: #10b981;">● {log['status']}</span>
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True
                )
            st.caption("SLA: Telemetry stays fresh within 30 min window.")

        if st.button("🔄 Sync Cache Now", key="sidebar_sync_cache", use_container_width=True):
            import datetime
            now_str = datetime.datetime.now().strftime("%I:%M:%S %p")
            short_time = datetime.datetime.now().strftime("%I:%M %p")
            st.session_state["last_updated_time"] = short_time
            new_entry = {
                "time": now_str,
                "age": "Just now",
                "trigger": "Manual Sync",
                "status": "Success",
                "loc": loc_name
            }
            st.session_state["sync_logs"].insert(0, new_entry)
            st.session_state["sync_logs"] = st.session_state["sync_logs"][:5]
            st.toast("Weather cache synchronized with latest Doppler telemetry!", icon="✅")
            st.rerun()

        st.markdown("---")

        # Main Navigation Menu
        st.markdown("**🧭 Navigation**")
        nav_items = [
            ("🏠 Home", "Home"),
            ("💬 Ask AVANI (AI Chat)", "Ask AVANI"),
            ("📅 7-Day Forecast", "Forecast"),
            ("⚠️ Alerts & Safety", "Alerts & Safety"),
            ("🛣️ Route Weather", "Route Weather"),
            ("📜 Climate History", "Climate History"),
            ("📡 Resilience Mode", "Resilience Mode"),
            ("⚙️ User Modes & Settings", "Settings")
        ]

        for label, tab_key in nav_items:
            is_active = (st.session_state["current_tab"] == tab_key)
            button_style = "primary" if is_active else "secondary"
            if st.button(label, key=f"nav_{tab_key}", use_container_width=True, type=button_style):
                st.session_state["current_tab"] = tab_key
                st.rerun()

        st.markdown("---")

        # User Mode Badge & Quick Switch
        st.markdown(f"**👤 Mode:** `{st.session_state['user_mode']}`")
        st.caption("Customizes advisory focus for Farmers, Travellers, Students, and Households.")

        # Resilience / Offline Simulation Toggle
        st.markdown("---")
        is_resilient = st.toggle("Simulate Low-Connectivity", value=st.session_state["resilience_override"])
        if is_resilient != st.session_state["resilience_override"]:
            st.session_state["resilience_override"] = is_resilient
            if is_resilient:
                st.session_state["current_tab"] = "Resilience Mode"
            st.rerun()

        st.markdown(
            """
            <div style="font-size: 0.72rem; color: #94a3b8; margin-top: 24px;">
                AVANI v1.0 • Built with Python & Streamlit<br/>
                Inspired by the Figma Make Design
            </div>
            """,
            unsafe_allow_html=True
        )

    # 6. Main Content Area Rendering Based on Selected Tab
    active_tab = st.session_state["current_tab"]

    if active_tab == "Home":
        render_home_dashboard(
            weather=current_weather,
            hourly_forecast=hourly_data,
            alerts=alerts_data,
            user_mode=st.session_state["user_mode"]
        )

    elif active_tab == "Ask AVANI":
        render_chat_interface(
            weather=current_weather,
            language=st.session_state["language"]
        )

    elif active_tab == "Forecast":
        render_forecast_view(
            hourly_list=hourly_data,
            daily_list=daily_data,
            location_name=loc_name
        )

    elif active_tab == "Alerts & Safety":
        render_alerts_center(
            alerts=alerts_data,
            location_name=loc_name
        )

    elif active_tab == "Route Weather":
        render_route_weather()

    elif active_tab == "Climate History":
        render_climate_history(location_name=loc_name)

    elif active_tab == "Resilience Mode":
        render_resilience_mode(weather=current_weather)

    elif active_tab == "Settings":
        render_settings_and_modes()

if __name__ == "__main__":
    main()
