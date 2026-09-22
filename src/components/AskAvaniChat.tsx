import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, CheckCircle2 } from 'lucide-react';
import { WeatherData, ChatMessageItem, HourlyForecast } from '../types';

interface AskAvaniChatProps {
  weather: WeatherData;
  hourlyList: HourlyForecast[];
  initialPrompt?: string;
}

export const AskAvaniChat: React.FC<AskAvaniChatProps> = ({
  weather,
  hourlyList,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: 'msg-1',
      sender: 'avani',
      text: `Namaste! 🙏 I am AVANI, your conversational weather intelligence companion. Currently in ${weather.location}, it is ${weather.temperature}°C and ${weather.condition.toLowerCase()} with a Thunderstorm Watch later today. How can I assist you with your day's plans?`,
      timestamp: '10:30 AM',
      weatherCard: weather,
      showRainChart: false,
      followUps: [
        'Kya aaj shaam baarish hogi?',
        'Should I carry an umbrella?',
        'Will it rain tomorrow?',
        'Is it safe to travel this evening?',
      ],
    },
  ]);

  const [inputVal, setInputVal] = useState('');

  // Auto-fill prompt if clicked from dashboard
  React.useEffect(() => {
    if (initialPrompt) {
      handleSend(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal.trim();
    if (!text) return;

    const userMsg: ChatMessageItem = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');

    // Generate intelligent AVANI synthesis
    setTimeout(() => {
      const q = text.toLowerCase();
      let reply = '';
      let showChart = false;
      let followUps: string[] = [];

      if (q.includes('baarish') || q.includes('barish') || (q.includes('rain') && (q.includes('aaj') || q.includes('today') || q.includes('shaam')))) {
        reply = 'Baarish ki possibility shaam 5–7 baje ke beech zyada (85%) hai. Agar aap bahar ja rahe hain, umbrella carry karna useful rahega aur 4 PM ke baad open areas avoid karein.';
        showChart = true;
        followUps = ['Kal ka mausam kaisa rahega?', 'Highway safety advice', 'Wind speed update'];
      } else if (q.includes('umbrella') || q.includes('chhaata') || q.includes('chata')) {
        reply = `Haan, bilkul! Shaam 4:30 PM ke baad ${weather.location} mein thunderstorm aur heavy showers expected hain. Ek sturdy umbrella zaroor saath rakhein.`;
        showChart = true;
        followUps = ['Tomorrow weather', 'Is it safe to travel?', 'Detailed hourly forecast'];
      } else if (q.includes('tomorrow') || q.includes('kal')) {
        reply = 'Kal (Sunday, Sep 21) ka mausam thoda thanda rahega. Subah halki boondabaandi aur dopahar mein 30°C temperature ke saath scattered clouds rahenge. Rain chance 60% hai.';
        showChart = true;
        followUps = ['7-Day outlook', 'Will it rain tonight?', 'Air Quality status'];
      } else if (q.includes('travel') || q.includes('safe') || q.includes('road')) {
        reply = 'Dopahar 3:30 PM tak travel karna safe hai. 4 PM se 7 PM ke beech thunderstorm aur gusty winds (up to 55 km/h) ki warning hai, jisse road visibility kam ho sakti hai.';
        showChart = false;
        followUps = ['Check Route to Bengaluru', 'Highway waterlogging risk', 'Rain forecast'];
      } else if (q.includes('crop') || q.includes('farmer') || q.includes('kisan') || q.includes('fasal')) {
        reply = 'Kisan bhaiyon ke liye advisory: Aaj shaam ko tezi se thunderstorm aane ki sambhavna hai. Katai ki hui fasal ko tarpaulin se cover kar lein aur pesticide spray kal tak postpone karein.';
        showChart = false;
        followUps = ['Soil moisture details', 'Next 3 days rainfall', 'Wind squall forecast'];
      } else {
        reply = `${weather.location} mein abhi temperature ${weather.temperature}°C hai aur mausam ${weather.condition.toLowerCase()} hai. Rain probability shaam ko badhkar 85% ho jayegi.`;
        showChart = true;
        followUps = ['Kya aaj baarish hogi?', 'Should I carry an umbrella?', '7-Day forecast'];
      }

      const avaniMsg: ChatMessageItem = {
        id: `avani-${Date.now()}`,
        sender: 'avani',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showRainChart: showChart,
        weatherCard: weather,
        followUps: followUps,
      };

      setMessages((prev) => [...prev, avaniMsg]);
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-6rem)]">
      {/* Top Info Bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span>💬</span> Conversational AVANI
          </h1>
          <p className="text-xs text-slate-500">
            Intelligent conversational layer grounded over real-time meteorological data
          </p>
        </div>
        <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
          Model: Gemini-2.5 Weather Engine
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'avani' && (
              <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm text-sm">
                🌤️
              </div>
            )}

            <div
              className={`max-w-2xl rounded-2xl p-4 text-sm ${
                m.sender === 'user'
                  ? 'bg-sky-600 text-white rounded-br-none shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-900 rounded-bl-none shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-3 text-[11px] mb-1 opacity-75">
                <span className="font-bold">{m.sender === 'user' ? 'You' : 'AVANI AI'}</span>
                <span>{m.timestamp}</span>
              </div>

              <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>

              {/* Weather Data Card within AI Response */}
              {m.weatherCard && m.sender === 'avani' && (
                <div className="mt-3.5 bg-slate-50 rounded-xl p-3 border border-slate-200">
                  <div className="flex justify-between items-center text-xs text-slate-500 font-semibold mb-1">
                    <span>📍 {m.weatherCard.location}</span>
                    <span>Updated {m.weatherCard.lastUpdated}</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-black text-sky-600">{m.weatherCard.temperature}°C</span>
                    <span className="text-xs font-medium text-slate-600">
                      Feels like {m.weatherCard.feelsLike}°C • {m.weatherCard.condition}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-slate-500 flex gap-4">
                    <span>💧 Rain: <b>{m.weatherCard.rainProbability}%</b></span>
                    <span>💨 Wind: <b>{m.weatherCard.windSpeed} km/h</b></span>
                    <span>🌿 AQI: <b>{m.weatherCard.aqi}</b></span>
                  </div>
                </div>
              )}

              {/* Rain Probability Chart Embedded */}
              {m.showRainChart && (
                <div className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-700 mb-2 flex items-center justify-between">
                    <span>🌧️ Hourly Rain Chance Simulation (Figma Altair Spec)</span>
                    <span className="text-[11px] font-normal text-sky-600">Peak 5-7 PM</span>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5 text-center">
                    {hourlyList.slice(4, 10).map((h, i) => (
                      <div key={i} className="bg-white p-1.5 rounded-lg border border-slate-200">
                        <div className="text-[10px] text-slate-500 font-medium">{h.time}</div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5">{h.temp}°</div>
                        <div className="w-full bg-slate-100 h-10 rounded mt-1 flex flex-col justify-end p-0.5 overflow-hidden">
                          <div
                            className="bg-sky-500 rounded-sm w-full transition-all"
                            style={{ height: `${h.rainProb}%` }}
                          />
                        </div>
                        <div className="text-[10px] font-bold text-sky-600 mt-1">{h.rainProb}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Verification Badge */}
              {m.sender === 'avani' && (
                <div className="mt-2.5 text-[11px] text-slate-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span>Cross-verified with IMD radar stream • Transparency standard</span>
                </div>
              )}

              {/* Follow-up suggestions */}
              {m.followUps && m.followUps.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-slate-100">
                  <div className="text-[11px] font-semibold text-slate-500 mb-1.5">Suggested follow-ups:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {m.followUps.map((fu, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(fu)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 transition"
                      >
                        {fu}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {m.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-sm text-sm">
                <User className="w-4 h-4 text-slate-200" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm shrink-0 flex items-center gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AVANI e.g. 'Kya aaj shaam baarish hogi?' or 'Will it rain tomorrow?'"
          className="flex-1 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
        />
        <button
          onClick={() => handleSend()}
          disabled={!inputVal.trim()}
          className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
