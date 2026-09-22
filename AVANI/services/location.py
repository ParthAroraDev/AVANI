"""
AVANI Location Service
Handles location presets, manual location search, and geographic coordinates.
"""

from typing import List, Optional
from models.weather import LocationInfo

PRESET_LOCATIONS: List[LocationInfo] = [
    LocationInfo(name="Faridabad", state="Haryana", country="India", latitude=28.4089, longitude=77.3178, is_saved=True),
    LocationInfo(name="New Delhi", state="Delhi", country="India", latitude=28.6139, longitude=77.2090, is_saved=True),
    LocationInfo(name="Bengaluru", state="Karnataka", country="India", latitude=12.9716, longitude=77.5946, is_saved=True),
    LocationInfo(name="Mumbai", state="Maharashtra", country="India", latitude=19.0760, longitude=72.8777, is_saved=True),
    LocationInfo(name="Jaipur", state="Rajasthan", country="India", latitude=26.9124, longitude=75.7873, is_saved=False),
    LocationInfo(name="Ahmedabad", state="Gujarat", country="India", latitude=23.0225, longitude=72.5714, is_saved=False),
    LocationInfo(name="Kolkata", state="West Bengal", country="India", latitude=22.5726, longitude=88.3639, is_saved=False),
    LocationInfo(name="Chennai", state="Tamil Nadu", country="India", latitude=13.0827, longitude=80.2707, is_saved=False),
    LocationInfo(name="Shimla", state="Himachal Pradesh", country="India", latitude=31.1048, longitude=77.1734, is_saved=False),
    LocationInfo(name="Guwahati", state="Assam", country="India", latitude=26.1445, longitude=91.7362, is_saved=False),
]

def get_default_location() -> LocationInfo:
    """Returns the primary default location (Faridabad as featured in Figma design)."""
    return PRESET_LOCATIONS[0]

def search_location(query: str) -> List[LocationInfo]:
    """
    Searches locations matching the query.
    In future, this connects to Open-Meteo Geocoding API:
    https://geocoding-api.open-meteo.com/v1/search?name={query}
    """
    if not query:
        return PRESET_LOCATIONS[:5]
    
    q = query.strip().lower()
    matches = [
        loc for loc in PRESET_LOCATIONS
        if q in loc.name.lower() or q in loc.state.lower()
    ]
    
    if not matches:
        # Fallback to create a dynamically guessed location
        return [
            LocationInfo(
                name=query.title(),
                state="India",
                country="India",
                latitude=28.5,
                longitude=77.2,
                is_saved=False
            )
        ]
    return matches
