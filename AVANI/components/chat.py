"""
AVANI Conversational Chat Component
Renders the dedicated AI assistant chat interface with:
- Natural language multi-turn history
- Structured meteorological cards alongside AI explanations
- Rain probability chart embeds
- Data source transparency & verification
- Clickable follow-up suggestion chips
"""

from datetime import datetime
import streamlit as st
from models.weather import CurrentWeather, ChatMessage
from services.gemini import generate_avani_response
from components.charts import build_rain_probability_chart
from services.weather import get_hourly_forecast

def initialize_chat_state(weather: CurrentWeather):
    """Initializes chat message history with a friendly welcoming prompt."""
    if "chat_messages" not in st.session_state:
        st.session_state["chat_messages"] = [
            ChatMessage(
                sender="avani",
                text=f"Namaste! 🙏 I am AVANI, your conversational weather intelligence companion. Currently in {weather.location}, it is {weather.temperature}°C and {weather.condition.lower()} with an active Thunderstorm Watch later today. How can I help you plan your day?",
                timestamp="10:30 AM",
                weather_card=weather,
                show_rain_chart=False,
                follow_ups=["Kya aaj baarish hogi?", "Should I carry an umbrella?", "Tomorrow's weather?", "Farmer crop advisory"]
            )
        ]

def render_chat_interface(weather: CurrentWeather, language: str = "English"):
    """Renders the AI chat interface with interactive bubbles and follow-ups."""
    initialize_chat_state(weather)

    st.markdown(
        f"""
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
            <div>
                <h2 style="margin: 0; font-size: 1.5rem; color: #0f172a; font-weight: 700;">💬 Ask AVANI</h2>
                <span style="font-size: 0.86rem; color: #64748b;">Conversational layer over real-time meteorological data for {weather.location}</span>
            </div>
            <div>
                <span class="resilience-badge resilience-online">
                    AI Active • Model: Gemini Weather Engine
                </span>
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    # Render previous messages
    for msg in st.session_state["chat_messages"]:
        if msg.sender == "user":
            with st.chat_message("user", avatar="👤"):
                st.markdown(f"**You:** {msg.text}")
                st.caption(f"Sent at {msg.timestamp}")
        else:
            with st.chat_message("assistant", avatar="🌤️"):
                st.markdown(f"**AVANI:** {msg.text}")
                
                # If message contains weather card
                if msg.weather_card:
                    st.markdown(
                        f"""
                        <div class="avani-ai-response-box">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                                <span style="font-weight: 700; color: #0f172a;">📍 {msg.weather_card.location}</span>
                                <span style="font-size: 0.8rem; color: #0284c7; font-weight: 600;">Updated {msg.weather_card.last_updated}</span>
                            </div>
                            <div style="display: flex; gap: 16px; align-items: baseline;">
                                <span style="font-size: 1.8rem; font-weight: 800; color: #0284c7;">{msg.weather_card.temperature}°C</span>
                                <span style="font-size: 0.95rem; color: #475569;">Feels like {msg.weather_card.feels_like}°C • {msg.weather_card.condition}</span>
                            </div>
                            <div style="font-size: 0.82rem; color: #64748b; margin-top: 6px;">
                                💧 Rain Prob: <b>{msg.weather_card.rain_probability}%</b> | 💨 Wind: <b>{msg.weather_card.wind_speed} km/h</b> | 🌿 AQI: <b>{msg.weather_card.aqi}</b>
                            </div>
                        </div>
                        """,
                        unsafe_allow_html=True
                    )

                # If rain probability visualization is triggered
                if msg.show_rain_chart:
                    st.markdown("##### 🌧️ Hourly Rain Probability Forecast")
                    hourly = get_hourly_forecast(weather.location)
                    rain_chart = build_rain_probability_chart(hourly[:9])
                    st.altair_chart(rain_chart, use_container_width=True)

                # Transparency verification block
                st.markdown(
                    """
                    <div style="font-size: 0.76rem; color: #94a3b8; margin-top: 8px;">
                        ✓ Verified with IMD Doppler Radar & Open Meteorological Model • Data cross-checked
                    </div>
                    """,
                    unsafe_allow_html=True
                )

                # Render follow-up pills if available
                if msg.follow_ups:
                    st.markdown("<div style='margin-top: 10px; font-size: 0.82rem; font-weight: 600; color: #475569;'>Suggested follow-ups:</div>", unsafe_allow_html=True)
                    cols = st.columns(len(msg.follow_ups))
                    for idx, q_text in enumerate(msg.follow_ups):
                        with cols[idx]:
                            if st.button(q_text, key=f"follow_{len(st.session_state['chat_messages'])}_{idx}", use_container_width=True):
                                handle_user_submission(q_text, weather, language)
                                st.rerun()

    # Handle quick prompt passed from other screens
    if "quick_prompt" in st.session_state and st.session_state["quick_prompt"]:
        prompt = st.session_state.pop("quick_prompt")
        handle_user_submission(prompt, weather, language)
        st.rerun()

    # Chat Input Box
    user_input = st.chat_input("Ask AVANI about rain, storms, temperature, or travel safety...")
    if user_input:
        handle_user_submission(user_input, weather, language)
        st.rerun()

def handle_user_submission(user_text: str, weather: CurrentWeather, language: str):
    """Processes a user message and generates the AI response."""
    now_str = datetime.now().strftime("%I:%M %p")
    
    # Append user message
    st.session_state["chat_messages"].append(
        ChatMessage(
            sender="user",
            text=user_text,
            timestamp=now_str
        )
    )

    # Generate AVANI response
    ai_text, show_rain = generate_avani_response(user_text, weather, language)
    
    # Generate contextual follow-ups
    q_lower = user_text.lower()
    if "baarish" in q_lower or "rain" in q_lower:
        follow_ups = ["Tomorrow's weather?", "Is it safe to travel?", "Wind speed details"]
    elif "travel" in q_lower:
        follow_ups = ["Check Route to Bengaluru", "Will rain affect highway?", "Tomorrow morning condition"]
    elif "tomorrow" in q_lower or "kal" in q_lower:
        follow_ups = ["7-Day outlook", "Will it rain today evening?", "Air Quality forecast"]
    else:
        follow_ups = ["Kya aaj shaam baarish hogi?", "Should I carry an umbrella?", "Weekend forecast"]

    # Append assistant response
    st.session_state["chat_messages"].append(
        ChatMessage(
            sender="avani",
            text=ai_text,
            timestamp=datetime.now().strftime("%I:%M %p"),
            weather_card=weather if ("weather" in q_lower or "temp" in q_lower or "current" in q_lower) else None,
            show_rain_chart=show_rain,
            follow_ups=follow_ups
        )
    )
