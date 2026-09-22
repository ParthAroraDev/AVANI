"""
AVANI Route Weather Component
Visualizes weather along long-distance travel corridors with waypoint checkpoints,
hazard levels, and optimal departure recommendations.
"""

import streamlit as st
from services.weather import get_route_weather_checkpoints
from utils.helpers import get_weather_icon

def render_route_weather():
    """Renders the unique Route Weather feature from the Figma design."""
    st.markdown(
        """
        <div class="avani-brand-badge">Travel Intelligence</div>
        <h2 style="margin: 0 0 6px 0; font-size: 1.6rem; color: #0f172a; font-weight: 700;">
            🛣️ Route Weather & Highway Advisory
        </h2>
        <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 20px;">
            Check weather conditions, rain checkpoints, and storm risks along your journey.
        </p>
        """,
        unsafe_allow_html=True
    )

    col1, col2, col3 = st.columns([2, 2, 1])
    with col1:
        origin = st.selectbox("Origin City:", ["Faridabad (Haryana)", "New Delhi", "Jaipur", "Mumbai"], index=0)
    with col2:
        dest = st.selectbox("Destination City:", ["Bengaluru (Karnataka)", "Mumbai", "Kolkata", "Shimla"], index=0)
    with col3:
        st.markdown("<div style='height: 28px;'></div>", unsafe_allow_html=True)
        check_btn = st.button("🔍 Check Route", use_container_width=True)

    # Route travel insights banner
    st.markdown(
        """
        <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border: 1px solid #86efac; border-radius: 14px; padding: 16px 20px; margin: 18px 0; color: #166534;">
            <div style="font-weight: 700; font-size: 1.05rem; margin-bottom: 4px;">
                🟢 Best Travel Window: Depart before 1:30 PM
            </div>
            <div style="font-size: 0.88rem;">
                <b>Severe Weather Warning:</b> Pune Ghats and outskirts of Mumbai will experience active monsoon showers and dense mist between 4:00 PM and 8:00 PM. High caution advised in ghat hairpins.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    st.markdown("#### Highway Waypoint Checkpoints (NH48 / Golden Quadrilateral)")
    checkpoints = get_route_weather_checkpoints()

    for cp in checkpoints:
        icon = get_weather_icon(cp.condition)
        badge_col = "#15803d" if cp.status == "Clear" else ("#c2410c" if cp.status == "Caution" else "#dc2626")
        badge_bg = "#dcfce7" if cp.status == "Clear" else ("#ffedd5" if cp.status == "Caution" else "#fee2e2")

        st.markdown(
            f"""
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px 20px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div style="min-width: 180px;">
                    <div style="font-weight: 700; font-size: 1.05rem; color: #0f172a;">{cp.city}</div>
                    <div style="font-size: 0.8rem; color: #64748b;">Distance: <b>{cp.distance_km} km</b> from origin</div>
                </div>
                <div style="display: flex; align-items: center; gap: 10px; min-width: 160px;">
                    <span style="font-size: 1.6rem;">{icon}</span>
                    <div>
                        <div style="font-weight: 600; font-size: 0.95rem; color: #1e293b;">{cp.temp}°C • {cp.condition}</div>
                        <div style="font-size: 0.78rem; color: #0284c7;">💧 {cp.rain_prob}% rain risk</div>
                    </div>
                </div>
                <div>
                    <span style="background: {badge_bg}; color: {badge_col}; padding: 3px 12px; border-radius: 9999px; font-size: 0.78rem; font-weight: 700; text-transform: uppercase;">
                        {cp.status}
                    </span>
                </div>
                <div style="font-size: 0.84rem; color: #475569; max-width: 320px;">
                    <b>Advisory:</b> {cp.advisory}
                </div>
            </div>
            """,
            unsafe_allow_html=True
        )
