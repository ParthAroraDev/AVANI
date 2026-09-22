# AVANI — AI-Powered Conversational Weather Intelligence Platform

> **“An intelligent conversational layer over real-time meteorological data.”**

AVANI is a modern weather intelligence and disaster-awareness web application built with **Python + Streamlit**, designed directly from the provided **AVANI Figma Make project file**.

---

## 1. Local Quickstart Instructions

### Prerequisites
- Python 3.9, 3.10, 3.11, or 3.12
- `pip` package manager

### Step 1: Clone or Navigate to the AVANI Directory
```bash
cd AVANI
```

### Step 2: Create and Activate a Virtual Environment
```bash
# On macOS / Linux:
python3 -m venv venv
source venv/bin/activate

# On Windows (cmd):
python -m venv venv
venv\Scripts\activate
```

### Step 3: Install Required Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: (Optional) Set your Gemini API Key
AVANI comes pre-configured with a realistic natural-language interpretation engine (in English, Hindi, and Hinglish) that works without any API keys. If you want to enable live Gemini AI synthesis:
```bash
export GEMINI_API_KEY="your-gemini-api-key"
```
Or add it to a `.env` file or Streamlit `.streamlit/secrets.toml`.

### Step 5: Run the Streamlit Application
```bash
python -m streamlit run app.py
```
Open your browser at `http://localhost:8501`.

---

## 2. Project Architecture & File Structure

```text
AVANI/
│
├── app.py                     # Streamlit main entrypoint & navigation router
├── requirements.txt           # Minimal, strictly required dependencies
├── README.md                  # Comprehensive setup and documentation
│
├── models/
│   ├── __init__.py
│   └── weather.py             # Pydantic schemas for CurrentWeather, Forecast, Alert, etc.
│
├── services/
│   ├── __init__.py
│   ├── weather.py             # Meteorological data retrieval (Open-Meteo + Mock Fallback)
│   ├── gemini.py              # Conversational AI intent router & natural language engine
│   └── location.py            # Presets & coordinate lookup for Indian cities
│
├── components/
│   ├── __init__.py
│   ├── dashboard.py           # Hero weather card, quick chips & hourly strip
│   ├── chat.py                # Conversational AI interface with chart embeds
│   ├── forecast.py            # 24-Hour timeline & 7-Day extended outlook
│   ├── alerts.py              # Multi-severity Alerts & Disaster Preparedness Center
│   ├── route_weather.py       # Highway checkpoints (NH48 Golden Quadrilateral)
│   ├── history.py             # 10-Year historical climate trend analyzer
│   ├── settings.py            # User persona modes (Farmer, Traveller, etc.) & languages
│   ├── resilience.py          # Low-connectivity offline cached data mode
│   └── charts.py              # Visual Altair curves, bar graphs & dual-axis charts
│
└── utils/
    ├── __init__.py
    └── helpers.py             # Atmospheric CSS styles, icons, and formatters
```

---

## 3. What Is Currently Implemented

1. **Visual Identity & Design System**:
   - Recreates the soft-rounded cards (14–20px radii), dark atmospheric hero card, subtle radial gradients, and typography hierarchy directly from the Figma Make design.
   - Clean color palette with strict accessibility contrast: deep navy (#0f172a), sky blue accents (#0284c7), and clear severity indicators.

2. **Home Weather Dashboard**:
   - Real-time weather card featuring Faridabad (28°C, Partly Cloudy, feels like 30°C, 72% humidity, 14 km/h wind, 35% rain chance, 8 km visibility, AQI 142 Moderate).
   - Conversational "Ask AVANI" quick-access bar with one-click suggestion chips.
   - 24-Hour hourly timeline strip with temperature trajectory Altair chart.
   - Prominent critical warning card for active thunderstorm watch.

3. **Conversational AVANI (AI Chat)**:
   - Dedicated interactive chat with natural conversation handling in English, Hindi ("Kya aaj shaam baarish hogi?"), and Hinglish.
   - **Weather Intelligence Responses**: Combines natural-language advice with structured meteorological cards, Altair rain probability charts, and source verification timestamps.
   - Contextual follow-up suggestions (e.g., "Should I carry an umbrella?", "Tomorrow's weather?").

4. **Detailed Hourly & 7-Day Forecast**:
   - Interactive date selection, high/low range bar charts, and day-by-day weather narratives.
   - Hourly weather table covering temperature, rain chance, and wind speed.

5. **Disaster Alerts & Preparedness Center**:
   - Multi-severity alert monitoring: 🟢 Normal, 🟡 Advisory, 🟠 Watch, 🔴 Warning (using colors + icons + text labels for universal accessibility).
   - NDMA-aligned disaster survival protocols for:
     - Thunderstorms & Lightning
     - Heatwaves
     - Urban Floods & Heavy Rain
     - Tropical Cyclones
     - Dense Fog & Cold Waves
   - Emergency checklists and official national helpline numbers (1078, 112).

6. **Route Weather Checkpoints**:
   - Long-distance corridor tracking (e.g. Faridabad to Bengaluru via Jaipur, Ahmedabad, Mumbai, Pune).
   - Checkpoint-by-checkpoint road status (Clear, Caution, Hazard) with optimal departure windows.

7. **Climate Trend History**:
   - 10-Year historical climate comparisons (2016–2026) using Altair dual-axis temperature and rainfall charts.
   - Climatological anomaly explanations.

8. **Resilience Mode (Offline / Low-Connectivity)**:
   - Fail-safe view displaying cached meteorological data with prominent timestamp badges.
   - Guaranteed offline survival checklists and emergency contacts.

9. **User Persona Modes & Localization**:
   - Modes: 👨‍🌾 Farmer (Kisan), ✈️ Traveller, 🎓 Student, 🏠 Household, 🌍 General User.
   - Language selector supporting 9 Indian languages.

---

## 4. What Is Mocked vs. Prepared for Future APIs

| Service | Current Status | Integration Roadmap |
| :--- | :--- | :--- |
| **Current Weather & Forecast** | Realistic mock matching Figma design + live Open-Meteo API fallback | Direct drop-in via `services/weather.py` (`get_current_weather()`) |
| **Geocoding & Location** | Pre-configured Indian cities + search simulator | Replace `search_location()` in `services/location.py` with Open-Meteo Geocoding |
| **Conversational AI** | Contextual natural language rules + Live Gemini SDK hook | Plug in `GEMINI_API_KEY` in `services/gemini.py` |
| **Severe Weather Warnings** | Grounded IMD format mock alerts | Connect to IMD RSS / CAP (Common Alerting Protocol) feed |
| **Route Weather** | Checkpoint simulator for NH48 | Connect to Google Maps Routes API / OpenRouteService + Weather API |

---

## 5. Important Streamlit Considerations & Limitations

1. **State Persistence & Rerun Model**:
   Streamlit reruns the script upon user interactions. AVANI maintains all UI state, chat history, and chosen locations in `st.session_state` to ensure smooth multi-turn experiences without loss of context.

2. **Custom CSS Styling**:
   Streamlit does not support external Tailwind builds natively; therefore, AVANI utilizes targeted scoped CSS injection in `utils/helpers.py` to match the custom Figma border radii, soft gradients, and elevation cards.

3. **Charts**:
   Altair is used instead of standard Matplotlib/Plotly because Altair embeds natively, responds dynamically to container widths, and provides crisp tooltips.

---

*Developed for the AVANI Weather Intelligence Project.*
