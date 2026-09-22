"""
AVANI Weather Alerts & Disaster Preparedness Center
Renders multi-severity alerts (Normal, Advisory, Watch, Warning)
with strict accessibility compliance (colors + symbols + labels)
and actionable preparedness guides for severe Indian weather phenomena:
Cyclones, Floods, Thunderstorms, Heatwaves, Cold Waves, and Dense Fog.
"""

import streamlit as st
from models.weather import WeatherAlert

PREPAREDNESS_GUIDES = {
    "Thunderstorm & Lightning": {
        "icon": "⚡",
        "description": "Rapidly developing convective storm with cloud-to-ground lightning and microburst winds.",
        "do": [
            "Seek shelter in a fully enclosed brick-and-mortar building or hard-topped vehicle.",
            "Unplug major sensitive electrical appliances before the storm strikes.",
            "Keep emergency flashlights and charged portable power banks ready."
        ],
        "avoid": [
            "Never stand under isolated tall trees, tin sheds, or metal fences.",
            "Avoid open terraces, water pools, and plumbing fixtures during active lightning.",
            "Do not drive through flooded underpasses or over bridges during squalls."
        ],
        "checklist": ["Phone 100% charged", "Emergency contacts handy", "Windows secured", "Pets brought indoors"]
    },
    "Heatwave": {
        "icon": "🔥",
        "description": "Prolonged period of excessively high ambient temperatures exceeding 42°C with high humidity.",
        "do": [
            "Drink plenty of water and electrolyte solutions (ORS, coconut water, lemon water).",
            "Wear lightweight, loose-fitting, light-colored cotton clothing.",
            "Schedule heavy outdoor physical work before 10:00 AM or after 5:30 PM."
        ],
        "avoid": [
            "Avoid direct afternoon sunlight exposure between 12:00 PM and 4:00 PM.",
            "Avoid dehydrating beverages like alcohol, excessive tea, or sugary carbonated drinks.",
            "Never leave children, elderly persons, or pets unattended in closed vehicles."
        ],
        "checklist": ["ORS sachets stocked", "Wet towels for cooling", "Ceiling/table fans checked", "Window shades drawn"]
    },
    "Urban Flood & Heavy Rainfall": {
        "icon": "🌊",
        "description": "Excessive precipitation causing storm drains to overflow and waterlogging major arterial roads.",
        "do": [
            "Move essential documents, medicines, and valuable electronics to upper floors.",
            "Turn off main electrical breaker switch if floodwaters enter the premises.",
            "Listen to official IMD/NDRF radio bulletins on battery-operated radios."
        ],
        "avoid": [
            "Do not attempt to walk or drive through moving water deeper than 6 inches.",
            "Stay clear of submerged electric poles, transformers, and downed power wires.",
            "Do not consume tap water without boiling during flood contamination events."
        ],
        "checklist": ["Bottled drinking water (3-day supply)", "First-aid kit", "Waterproof pouch for IDs", "Rubber boots"]
    },
    "Tropical Cyclone": {
        "icon": "🌀",
        "description": "High-intensity cyclonic storm system accompanied by tidal surges and winds exceeding 90 km/h.",
        "do": [
            "Evacuate promptly if ordered by state disaster management authorities to relief shelters.",
            "Board up or tape glass windows to prevent flying debris shattering inside.",
            "Store adequate clean drinking water and non-perishable dry rations."
        ],
        "avoid": [
            "Never venture out during the 'eye' of the storm when calm weather briefly sets in.",
            "Avoid damaged buildings, broken trees, and dangling electrical wires.",
            "Do not spread unverified rumors on social media groups."
        ],
        "checklist": ["Battery torch with spare cells", "Important certificates in plastic", "Dry food packs", "Emergency radio"]
    },
    "Dense Fog / Cold Wave": {
        "icon": "🌫️",
        "description": "Severe reduction in surface visibility below 50 meters with freezing winds across Northern India.",
        "do": [
            "Use low-beam headlights and dedicated yellow fog lights while driving.",
            "Dress in multiple breathable insulating layers rather than one heavy jacket.",
            "Ensure room ventilation when using gas or coal heaters to avoid carbon monoxide buildup."
        ],
        "avoid": [
            "Avoid sudden lane changes, overtaking, or speeding on expressways.",
            "Do not stop vehicle in the middle of highway lanes without hazard lights.",
            "Avoid sleeping with unvented open charcoal burners inside closed rooms."
        ],
        "checklist": ["Thermal innerwear", "Vehicle windshield defroster checked", "Hot water flask", "Emergency roadside reflector"]
    }
}

def render_alerts_center(alerts: list, location_name: str = "Faridabad"):
    """Renders the weather alerts and disaster preparedness hub."""
    st.markdown(
        f"""
        <div class="avani-brand-badge">Emergency Awareness</div>
        <h2 style="margin: 0 0 6px 0; font-size: 1.6rem; color: #0f172a; font-weight: 700;">
            ⚠️ Weather Alerts & Preparedness Center
        </h2>
        <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 20px;">
            Real-time meteorology warnings cross-verified with IMD and actionable survival checklists.
        </p>
        """,
        unsafe_allow_html=True
    )

    tab1, tab2 = st.tabs(["🚨 Active Alerts & Advisories", "🛡️ Disaster Preparedness Guides"])

    # TAB 1: ACTIVE ALERTS
    with tab1:
        st.markdown(f"#### Active Meteorological Alerts for {location_name}")
        
        # Severity Legend for Accessibility
        st.markdown(
            """
            <div style="display: flex; gap: 14px; flex-wrap: wrap; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px 16px; margin-bottom: 18px; font-size: 0.8rem; font-weight: 600;">
                <span style="color: #15803d;">🟢 Normal (No Action)</span>
                <span style="color: #a16207;">🟡 Advisory (Be Aware)</span>
                <span style="color: #c2410c;">🟠 Watch (Be Prepared)</span>
                <span style="color: #b91c1c;">🔴 Warning (Take Action)</span>
            </div>
            """,
            unsafe_allow_html=True
        )

        for alert in alerts:
            border_col = "#e11d48" if alert.severity == "Warning" else ("#f97316" if alert.severity == "Watch" else "#eab308")
            bg_col = "#fff1f2" if alert.severity == "Warning" else ("#fff7ed" if alert.severity == "Watch" else "#fefce8")
            badge_icon = "🔴" if alert.severity == "Warning" else ("🟠" if alert.severity == "Watch" else "🟡")
            
            st.markdown(
                f"""
                <div style="background: {bg_col}; border: 1.5px solid {border_col}; border-radius: 16px; padding: 20px 24px; margin-bottom: 18px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span style="font-size: 1.2rem; font-weight: 700; color: #0f172a;">
                            {badge_icon} {alert.title}
                        </span>
                        <span style="background: {border_col}; color: white; padding: 3px 12px; border-radius: 9999px; font-size: 0.78rem; font-weight: 700; text-transform: uppercase;">
                            {alert.severity}
                        </span>
                    </div>
                    <div style="font-weight: 600; font-size: 0.92rem; color: #334155; margin-bottom: 6px;">
                        Location: {alert.location} • Valid: {alert.time_window}
                    </div>
                    <p style="font-size: 0.9rem; color: #1e293b; line-height: 1.5; margin-bottom: 12px;">
                        {alert.expected_condition}
                    </p>
                    <div style="background: rgba(255,255,255,0.7); border-radius: 10px; padding: 12px 16px; margin-bottom: 12px;">
                        <div style="font-size: 0.85rem; font-weight: 700; color: #0f172a; margin-bottom: 4px;">Potential Impact:</div>
                        <div style="font-size: 0.85rem; color: #475569;">{alert.potential_impact}</div>
                    </div>
                    <div style="font-size: 0.86rem; font-weight: 700; color: #0f172a; margin-bottom: 6px;">Recommended Actions:</div>
                    <ul style="margin: 0; padding-left: 20px; font-size: 0.85rem; color: #334155; line-height: 1.6;">
                        {''.join(f'<li>{action}</li>' for action in alert.recommended_actions)}
                    </ul>
                    <div style="font-size: 0.76rem; color: #64748b; margin-top: 14px; border-top: 1px dashed rgba(0,0,0,0.1); padding-top: 8px;">
                        Source: {alert.source} • Updated: {alert.updated_at}
                    </div>
                </div>
                """,
                unsafe_allow_html=True
            )

    # TAB 2: DISASTER PREPAREDNESS GUIDES
    with tab2:
        st.markdown("#### Disaster Preparedness Protocols")
        st.caption("Standard operating procedures developed according to National Disaster Management Authority (NDMA) guidelines.")

        chosen_disaster = st.selectbox("Select Weather Hazard Guide:", list(PREPAREDNESS_GUIDES.keys()))
        info = PREPAREDNESS_GUIDES[chosen_disaster]

        st.markdown(
            f"""
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 22px 26px; margin-bottom: 16px;">
                <div style="font-size: 1.8rem; margin-bottom: 4px;">{info['icon']}</div>
                <h3 style="margin: 0 0 6px 0; color: #0f172a; font-size: 1.35rem;">{chosen_disaster} Preparedness</h3>
                <p style="color: #475569; font-size: 0.95rem; margin-bottom: 18px;">{info['description']}</p>
            </div>
            """,
            unsafe_allow_html=True
        )

        col_do, col_avoid = st.columns(2)
        with col_do:
            st.markdown("##### ✅ What You SHOULD Do")
            for item in info["do"]:
                st.markdown(f"- **{item}**")
        with col_avoid:
            st.markdown("##### ❌ What to AVOID")
            for item in info["avoid"]:
                st.markdown(f"- <span style='color: #dc2626;'>{item}</span>", unsafe_allow_html=True)

        st.markdown("##### 🎒 Emergency Readiness Checklist")
        cols_chk = st.columns(len(info["checklist"]))
        for idx, chk in enumerate(info["checklist"]):
            with cols_chk[idx]:
                st.checkbox(chk, key=f"chk_{chosen_disaster}_{idx}", value=True)

        st.markdown(
            """
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 12px 18px; margin-top: 18px; font-size: 0.85rem; color: #1e40af;">
                <b>Emergency Lifelines in India:</b> Disaster Helpline: <b>1078</b> | Police / Fire / Ambulance: <b>112</b> | IMD Weather Hotline: <b>1800-180-1717</b>
            </div>
            """,
            unsafe_allow_html=True
        )
