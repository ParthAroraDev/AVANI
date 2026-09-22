"""
AVANI Utilities & Helper Functions
Provides styling injection, custom CSS matching the Figma Make design,
icon mappers, and formatting utilities.
"""

def inject_avani_css():
    """
    Injects custom CSS into Streamlit to reproduce the Figma visual identity:
    - Weather-inspired atmospheric backgrounds & clean cards
    - Soft rounded corners (14-18px)
    - Modern typography & hierarchy
    - Elegant chip styling, alert cards, and chat bubbles
    - Removal of default Streamlit top margins
    """
    css = """
    <style>
    /* Google Fonts */
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700&display=swap');

    html, body, [class*="css"] {
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    /* Main Container Padding & Clean Canvas */
    .block-container {
        padding-top: 1.8rem !important;
        padding-bottom: 3.5rem !important;
        max-width: 1200px !important;
    }

    /* AVANI Header Branding */
    .avani-brand-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: linear-gradient(135deg, rgba(2, 132, 199, 0.12), rgba(14, 165, 233, 0.06));
        border: 1px solid rgba(2, 132, 199, 0.25);
        border-radius: 9999px;
        padding: 6px 16px;
        font-size: 0.85rem;
        font-weight: 600;
        color: #0284c7;
        margin-bottom: 0.8rem;
    }

    /* Hero Weather Card */
    .avani-hero-card {
        background: linear-gradient(145deg, #0f172a 0%, #1e293b 60%, #0c4a6e 100%);
        color: #ffffff;
        border-radius: 20px;
        padding: 28px 32px;
        box-shadow: 0 16px 36px -10px rgba(15, 23, 42, 0.35);
        border: 1px solid rgba(255, 255, 255, 0.12);
        margin-bottom: 24px;
        position: relative;
        overflow: hidden;
    }

    .avani-hero-card::after {
        content: '';
        position: absolute;
        top: -60px;
        right: -60px;
        width: 220px;
        height: 220px;
        background: radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(56, 189, 248, 0) 70%);
        border-radius: 50%;
        pointer-events: none;
    }

    /* Subcard / Metric items */
    .avani-metric-tile {
        background: rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 14px;
        padding: 14px 16px;
        text-align: center;
        transition: transform 0.2s ease;
    }

    .avani-metric-tile:hover {
        transform: translateY(-2px);
        background: rgba(255, 255, 255, 0.12);
    }

    /* Figma-style Standard Card */
    .avani-card {
        background: #ffffff;
        border-radius: 18px;
        padding: 22px 24px;
        border: 1px solid #e2e8f0;
        box-shadow: 0 4px 16px -4px rgba(15, 23, 42, 0.05);
        margin-bottom: 20px;
    }

    /* Warning Alert Banner */
    .avani-alert-warning {
        background: linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%);
        border: 1.5px solid #f43f5e;
        border-radius: 16px;
        padding: 20px 24px;
        color: #881337;
        margin-bottom: 24px;
        box-shadow: 0 6px 20px -6px rgba(244, 63, 94, 0.2);
    }

    .avani-alert-advisory {
        background: linear-gradient(135deg, #fefce8 0%, #fef9c3 100%);
        border: 1.5px solid #eab308;
        border-radius: 16px;
        padding: 18px 22px;
        color: #713f12;
        margin-bottom: 18px;
    }

    .avani-alert-watch {
        background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%);
        border: 1.5px solid #f97316;
        border-radius: 16px;
        padding: 18px 22px;
        color: #7c2d12;
        margin-bottom: 18px;
    }

    /* Suggestion Chips */
    .avani-chip {
        display: inline-block;
        background: #f1f5f9;
        color: #334155;
        border: 1px solid #cbd5e1;
        border-radius: 9999px;
        padding: 6px 14px;
        font-size: 0.82rem;
        font-weight: 500;
        margin-right: 8px;
        margin-bottom: 8px;
        text-decoration: none;
        cursor: pointer;
    }

    /* Chat bubble enhancements */
    .stChatMessage {
        border-radius: 16px !important;
        margin-bottom: 12px !important;
    }

    /* Weather Response Intelligence Container */
    .avani-ai-response-box {
        background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        padding: 18px 20px;
        margin-top: 10px;
    }

    /* Resilience Badge */
    .resilience-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.78rem;
        font-weight: 600;
    }
    .resilience-online {
        background: #ecfdf5;
        color: #047857;
        border: 1px solid #a7f3d0;
    }
    .resilience-cached {
        background: #fffbeb;
        color: #b45309;
        border: 1px solid #fde68a;
    }
    </style>
    """
    return css

def get_weather_icon(condition: str) -> str:
    """Maps weather text to prominent visual emoji icon."""
    c = condition.lower()
    if "thunder" in c or "storm" in c:
        return "⛈️"
    elif "heavy rain" in c or "downpour" in c:
        return "🌧️"
    elif "rain" in c or "shower" in c:
        return "🌦️"
    elif "cloud" in c or "overcast" in c:
        return "⛅"
    elif "fog" in c or "mist" in c:
        return "🌫️"
    elif "hot" in c or "heat" in c or "sunny" in c:
        return "☀️"
    return "🌤️"
