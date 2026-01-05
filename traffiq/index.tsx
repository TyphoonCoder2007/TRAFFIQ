import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import { GoogleGenAI, Type, Schema } from "@google/genai";

// --- Icons ---
const Icons = {
  Grid: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Watch: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Camera: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
  Traffic: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 001 1h1m-9-1a1 1 0 00-1 1" /></svg>,
  Chat: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>,
  Exit: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>,
  Bell: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  ArrowLeft: () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>,
  Download: () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4 4m4 4V4" /></svg>,
  ArrowCircleUp: () => <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" /></svg>,
  ArrowCircleDown: () => <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110 18 9 9 0 010-18z" /></svg>,
  ArrowCircleLeft: () => <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z" /></svg>,
  ArrowCircleRight: () => <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Info: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Map: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4" /></svg>,
  Chart: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  Lightning: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  Location: () => <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Mic: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>,
  Leaf: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  Users: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Siren: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4m0 4h.01" /></svg>,
  Beaker: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
  TrendingUp: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
};

// --- API Helper ---
const callGemini = async (modelName: string, prompt: string | any, schema?: Schema, systemInstruction?: string) => {
  if (!process.env.API_KEY) throw new Error("API Key missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const config: any = { temperature: 0.7, systemInstruction };
  if (schema) {
    config.responseMimeType = "application/json";
    config.responseSchema = schema;
  }
  return await ai.models.generateContent({
    model: modelName,
    contents: typeof prompt === 'string' ? prompt : { parts: prompt },
    config
  });
};

// --- Helper Functions ---
const getWeatherDescription = (code: number) => {
  if (code === 0) return "Clear Sky";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code >= 45 && code <= 48) return "Foggy";
  if (code >= 51 && code <= 55) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Showers";
  if (code >= 95) return "Thunderstorm";
  return "Unknown";
};

// --- Shared Components ---

// Simulated CCTV Video Feed with overlays and scanlines
const CCTVFeed = ({ label, showOverlay = true, timestamp = new Date(), status = "normal" }: { label: string, showOverlay?: boolean, timestamp?: Date, status?: "normal" | "critical" | "optimized" | "emergency" }) => {
  // Local ticker for smooth seconds
  const [localTime, setLocalTime] = useState(timestamp);
  
  useEffect(() => {
    const timer = setInterval(() => setLocalTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Randomize FPS slightly for realism
  const [fps, setFps] = useState(24);
  useEffect(() => {
    const interval = setInterval(() => {
        setFps(29 + Math.floor(Math.random() * 2));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-black rounded-lg border-2 group shadow-2xl transition-all duration-500 ${status === 'emergency' ? 'border-red-500 shadow-[0_0_30px_rgba(220,38,38,0.5)]' : 'border-zinc-800'}`}>
      {/* Video Source Layer */}
      <div className="absolute inset-0 z-0">
         <img src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=2500" 
              className="w-full h-full object-cover opacity-60 mix-blend-overlay scale-110 group-hover:scale-100 transition-transform duration-[20s] ease-linear" alt="Feed" />
         
         {/* Noise/Grain */}
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
         
         {/* Scanlines */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10"></div>
         
         {/* Vignette */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)] z-10"></div>
      </div>
      
      {/* HUD Layer */}
      {showOverlay && (
        <div className="absolute inset-0 z-20 p-4 flex flex-col justify-between pointer-events-none font-mono text-xs tracking-widest text-[#4ade80]">
          {/* Header Row */}
          <div className="flex justify-between items-start">
             <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-[#4ade80]/20">
                    <span className={`w-2 h-2 rounded-full ${status === 'critical' || status === 'emergency' ? 'bg-red-500 animate-ping' : 'bg-[#4ade80] animate-pulse'}`}></span>
                    <span className="font-bold">REC</span>
                    <span className="w-[1px] h-3 bg-[#4ade80]/50 mx-1"></span>
                    <span>{label}</span>
                </div>
                <div className="text-[10px] text-[#4ade80]/70 pl-1">ISO 800 • F/2.8 • 1/60</div>
             </div>
             
             <div className="flex flex-col items-end gap-1">
                 <div className="bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-[#4ade80]/20">
                    <span className="font-bold">{fps} FPS</span>
                    <span className="w-[1px] h-3 bg-[#4ade80]/50 mx-2 inline-block align-middle"></span>
                    <span>4K HDR</span>
                 </div>
             </div>
          </div>

          {/* Center Crosshair & Grid */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
             <div className="w-full h-[1px] bg-[#4ade80]"></div>
             <div className="h-full w-[1px] bg-[#4ade80] absolute"></div>
             <div className="w-20 h-20 border border-[#4ade80] rounded-full absolute"></div>
             <div className="w-2 h-2 bg-[#4ade80] rounded-full absolute"></div>
          </div>

          {/* Footer Row */}
          <div className="flex justify-between items-end">
             <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-2">
                    <span className="bg-[#4ade80] text-black px-1 font-bold text-[10px]">AI MONITORING</span>
                    <span className="text-[#4ade80]/80">OBJECT TRACKING ACTIVE</span>
                 </div>
                 <div className="text-xl font-bold tabular-nums drop-shadow-md text-white">
                    {localTime.toLocaleTimeString([], {hour12: false})}
                    <span className="text-sm text-[#4ade80] ml-2">{localTime.getMilliseconds().toString().padStart(3, '0')}</span>
                 </div>
                 <div className="text-[10px] text-[#4ade80]/60">
                    {localTime.toLocaleDateString()} • {status === 'critical' ? 'ALERT MODE' : status === 'emergency' ? 'EMERGENCY OVERRIDE' : 'NORMAL OPS'}
                 </div>
             </div>
             
             {/* Status Badge */}
             {status === 'critical' && (
                <div className="flex items-center gap-2 bg-red-500/90 text-white px-3 py-1 rounded animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                   <Icons.Traffic />
                   <span className="font-bold">CRITICAL CONGESTION</span>
                </div>
             )}
             {status === 'optimized' && (
                <div className="flex items-center gap-2 bg-[#166534]/90 text-[#4ade80] border border-[#4ade80] px-3 py-1 rounded shadow-[0_0_15px_rgba(74,222,128,0.3)]">
                   <Icons.Lightning />
                   <span className="font-bold">FLOW OPTIMIZED</span>
                </div>
             )}
             {status === 'emergency' && (
                <div className="flex items-center gap-2 bg-red-600/90 text-white border border-red-400 px-3 py-1 rounded shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-bounce">
                   <Icons.Siren />
                   <span className="font-bold">EMERGENCY CORRIDOR</span>
                </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};

// Traffic Simulation for Signal Optimizer
const TrafficFlowSim = ({ speed, density }: { speed: 'slow' | 'fast', density: 'high' | 'low' }) => (
  <div className="relative h-16 bg-zinc-800/50 rounded overflow-hidden border-t border-b border-zinc-700">
    <div className="absolute inset-0 flex items-center justify-between px-2">
       <div className="w-full border-b border-dashed border-zinc-600/50 absolute top-1/2"></div>
    </div>
    <div className="absolute inset-0 flex items-center">
      <div 
        className="flex gap-12 absolute"
        style={{
          animation: `flow ${speed === 'fast' ? '3s' : '10s'} linear infinite`,
          width: '200%'
        }}
      >
        {[...Array(density === 'high' ? 8 : 4)].map((_, i) => (
          <div key={i} className={`w-8 h-4 rounded ${speed === 'fast' ? 'bg-[#4ade80]' : 'bg-red-500'} shadow-lg relative`}>
             <div className="absolute right-0 top-0.5 w-0.5 h-1 bg-yellow-100 rounded-full"></div>
             <div className="absolute right-0 bottom-0.5 w-0.5 h-1 bg-yellow-100 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
    <style>{`
      @keyframes flow {
        0% { transform: translateX(-20%); }
        100% { transform: translateX(50%); }
      }
    `}</style>
  </div>
);

// --- Widgets ---

const TrafficAnalysisDashboard = ({ addNotification }: { addNotification: (msg: string) => void }) => {
  const [now, setNow] = useState(new Date());
  const [insights, setInsights] = useState<any>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [narrative, setNarrative] = useState<string>("");
  const [confidence, setConfidence] = useState(98);
  const [realTimeContext, setRealTimeContext] = useState({
    city: "Detecting Location...",
    lat: 0,
    lon: 0,
    temp: 0,
    weatherCode: -1,
    condition: "Syncing...",
    isDay: 1
  });
  
  // Robust Simulated Data State
  const [sectors, setSectors] = useState([
    { id: 'S1', name: 'Downtown', density: 45, trend: 'stable' },
    { id: 'S2', name: 'West End', density: 30, trend: 'down' },
    { id: 'S3', name: 'Industrial', density: 65, trend: 'up' },
    { id: 'S4', name: 'Uptown', density: 20, trend: 'stable' },
    { id: 'S5', name: 'Port Lands', density: 10, trend: 'stable' },
    { id: 'S6', name: 'Tech Park', density: 85, trend: 'up' },
  ]);

  const [data, setData] = useState({
    cars: 101,
    trucks: 25,
    outbound: { N: 24, S: 30, E: 18, W: 12 },
    pedestrians: { WE: 30, NS: 54 },
    matrix: [
      [0, 30, 50, 20],
      [25, 0, 40, 35],
      [45, 20, 0, 30],
      [30, 25, 15, 0]
    ]
  });

  // Fetch Real World Data on Mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          // 1. Fetch Weather (Open-Meteo - Free)
          const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,is_day`);
          const weatherData = await weatherRes.json();
          
          // 2. Fetch Location Name (Nominatim - Free)
          const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const geoData = await geoRes.json();
          const city = geoData.address.city || geoData.address.town || geoData.address.village || "Unknown Location";

          setRealTimeContext({
            city: city,
            lat: latitude,
            lon: longitude,
            temp: weatherData.current.temperature_2m,
            weatherCode: weatherData.current.weather_code,
            condition: getWeatherDescription(weatherData.current.weather_code),
            isDay: weatherData.current.is_day
          });
          
          // Generate narrative once context is loaded
          generateDailyNarrative(city, weatherData.current.temperature_2m, getWeatherDescription(weatherData.current.weather_code));

        } catch (error) {
          console.error("Error fetching real-time context", error);
          setRealTimeContext(prev => ({...prev, city: "Connection Error"}));
        }
      });
    }
  }, []);

  const generateDailyNarrative = async (city: string, temp: number, weather: string) => {
      try {
          const res = await callGemini('gemini-2.5-flash', `Generate a 2-sentence "Traffic Intelligence Brief" for ${city}. Current weather: ${weather}, ${temp}C. Traffic is moderate with pockets of congestion in industrial zones. Style: Professional, data-driven.`);
          setNarrative(res.text || "Traffic analysis unavailable.");
      } catch (e) { console.error(e); }
  };

  // Dynamic Simulation Engine
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
      
      // Update basic stats
      setData(prev => ({
        cars: Math.max(50, Math.min(200, prev.cars + Math.floor(Math.random() * 5) - 2)),
        trucks: Math.max(10, Math.min(50, prev.trucks + Math.floor(Math.random() * 3) - 1)),
        outbound: {
          N: Math.max(5, prev.outbound.N + Math.floor(Math.random() * 3) - 1),
          S: Math.max(5, prev.outbound.S + Math.floor(Math.random() * 3) - 1),
          E: Math.max(5, prev.outbound.E + Math.floor(Math.random() * 3) - 1),
          W: Math.max(5, prev.outbound.W + Math.floor(Math.random() * 3) - 1),
        },
        pedestrians: {
          WE: Math.max(5, prev.pedestrians.WE + Math.floor(Math.random() * 5) - 2),
          NS: Math.max(5, prev.pedestrians.NS + Math.floor(Math.random() * 5) - 2),
        },
        matrix: prev.matrix.map(row => row.map(cell => cell === 0 ? 0 : Math.max(5, cell + Math.floor(Math.random() * 5) - 2)))
      }));

      // Randomly drop confidence to simulate sensor failure
      if (Math.random() > 0.98) {
          const newConf = 60 + Math.floor(Math.random() * 20);
          setConfidence(newConf);
          addNotification(`⚠️ Confidence dropped to ${newConf}%: Sensor data packet loss detected.`);
      } else if (confidence < 98) {
          setConfidence(prev => Math.min(99, prev + 1));
      }

      // Update Sectors with random fluctuations and alert triggers
      setSectors(prevSectors => prevSectors.map(s => {
        let change = Math.floor(Math.random() * 7) - 3;
        // Occasionally spike a specific sector
        if (Math.random() > 0.95) change += 10;
        
        let newDensity = Math.max(0, Math.min(100, s.density + change));
        
        // Notify if crossing threshold
        if (newDensity > 90 && s.density <= 90) {
          addNotification(`🚨 Critical Congestion in ${s.name}: ${newDensity}%`);
        } else if (newDensity > 75 && s.density <= 75) {
          addNotification(`⚠️ Heavy Traffic in ${s.name}: ${newDensity}%`);
        }
        
        return {
          ...s,
          density: newDensity,
          trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable'
        };
      }));
      
    }, 1500);
    return () => clearInterval(timer);
  }, [addNotification, confidence]);

  const generateInfrastructureInsights = async () => {
    setInsightsLoading(true);
    try {
      const highDensitySectors = sectors.filter(s => s.density > 60).map(s => `${s.name} (${s.density}%)`).join(', ');
      
      const prompt = `
        Analyze traffic infrastructure for: ${realTimeContext.city} (Lat: ${realTimeContext.lat}, Lon: ${realTimeContext.lon}).
        Real-time Environment: ${realTimeContext.condition}, ${realTimeContext.temp}°C, ${realTimeContext.isDay ? 'Daytime' : 'Nighttime'}.
        Current Congestion Zones: ${highDensitySectors || "None"}.
        Total Vehicle Flow: ${data.cars} cars, ${data.trucks} trucks.
        
        Task: Provide 2 specific infrastructure improvement recommendations.
        IMPORTANT: Your recommendations must be specific to the real-time weather and location context if possible. 
        (e.g., if raining, suggest drainage or skid reduction; if night, suggest lighting).
        Include an estimated ROI (Return on Investment) analysis for each.
        
        Output JSON: { recommendations: [{ title, description, priority: "High" | "Medium", roi: "string" }] }
      `;
      const schema = {
        type: Type.OBJECT,
        properties: {
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                priority: { type: Type.STRING },
                roi: { type: Type.STRING }
              }
            }
          }
        }
      };
      
      const res = await callGemini('gemini-2.5-flash', prompt, schema);
      setInsights(JSON.parse(res.text || "{}"));
    } catch (e) {
      console.error(e);
      addNotification("Failed to generate insights.");
    } finally {
      setInsightsLoading(false);
    }
  };

  const handleExport = () => {
    const exportData = {
      reportId: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      cityContext: realTimeContext,
      trafficMetrics: data,
      sectorStatus: sectors,
      aiAnalysis: {
        narrative,
        infrastructureInsights: insights,
        confidenceLevel: confidence
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `TRAFFIC_REPORT_${realTimeContext.city.toUpperCase().replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode); 
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    
    addNotification("Data export complete. Downloading JSON report.");
  };

  const getZoneColor = (d: number) => {
    if (d >= 90) return {
      bg: "bg-red-950/50", border: "border-red-500", text: "text-red-500", bar: "bg-gradient-to-r from-red-600 to-red-400", shadow: "shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse"
    };
    if (d >= 75) return {
      bg: "bg-orange-950/40", border: "border-orange-500", text: "text-orange-500", bar: "bg-gradient-to-r from-orange-600 to-orange-400", shadow: "shadow-[0_0_10px_rgba(249,115,22,0.2)]"
    };
    if (d >= 60) return {
      bg: "bg-yellow-950/30", border: "border-yellow-500/50", text: "text-yellow-400", bar: "bg-gradient-to-r from-yellow-600 to-yellow-400", shadow: ""
    };
    if (d >= 40) return {
      bg: "bg-emerald-950/30", border: "border-emerald-500/30", text: "text-emerald-400", bar: "bg-gradient-to-r from-emerald-600 to-emerald-400", shadow: ""
    };
    return {
      bg: "bg-blue-950/20", border: "border-blue-500/20", text: "text-blue-400", bar: "bg-blue-500/50", shadow: ""
    };
  };

  const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // CO2 Calculation (Rough estimate)
  // Avg car emits ~150g/km. Assuming avg speed 30km/h in city.
  // Each car in view represents ~10 active cars in the sector.
  const co2Level = Math.round((data.cars * 0.15 * 10) + (data.trucks * 0.5 * 10));

  return (
    <div className="space-y-6 animate-fade-in text-zinc-100">
      {/* Top Bar with Real Context & Confidence */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-zinc-400 hover:text-white cursor-pointer transition-colors">
          <Icons.ArrowLeft />
          <div>
            <span className="font-semibold text-lg tracking-tight text-white block leading-tight">{realTimeContext.city}</span>
            <span className="text-xs text-zinc-500 font-mono flex items-center gap-2">
                 {realTimeContext.lat.toFixed(4)}, {realTimeContext.lon.toFixed(4)} | {realTimeContext.condition}
                 <span className={`px-1 rounded text-[10px] font-bold ${confidence > 90 ? 'bg-[#4ade80]/20 text-[#4ade80]' : 'bg-red-500/20 text-red-500'}`}>
                   CONFIDENCE: {confidence}%
                 </span>
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
             onClick={generateInfrastructureInsights}
             disabled={insightsLoading}
             className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors disabled:opacity-50">
            <Icons.Lightning />
            {insightsLoading ? "AI Scanning..." : "AI Infra Check"}
          </button>
          <button onClick={handleExport} className="flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-black font-semibold px-4 py-2 rounded-md text-sm transition-colors">
            <Icons.Download />
            Export
          </button>
        </div>
      </div>

      {/* Narrative Section */}
      {narrative && (
        <div className="bg-gradient-to-r from-zinc-900 to-[#18181b] p-4 rounded-lg border border-zinc-700/50 flex items-start gap-3">
           <div className="mt-1 text-[#4ade80]"><Icons.Chat /></div>
           <div>
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">AI Daily Briefing</h4>
              <p className="text-sm text-zinc-200 italic">"{narrative}"</p>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Video Feed */}
        <div className="lg:col-span-2 bg-[#18181b] rounded-lg border border-zinc-800 relative overflow-hidden h-[400px]">
          <CCTVFeed label={`CAM007 | ${realTimeContext.city.toUpperCase()}`} timestamp={now} />
          
          {/* Static Overlays */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-sm font-bold pointer-events-none">N</div>
          <div className="absolute bottom-4 left-4 text-sm font-bold pointer-events-none">W</div>
          <div className="absolute bottom-4 right-4 text-sm font-bold pointer-events-none">E</div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
             <span className="text-sm font-bold mb-1">S</span>
             <span className="text-xs text-zinc-400 font-mono bg-black/50 px-2 py-1 rounded">
               {formatTime(new Date(now.getTime() - 3600000))} - {formatTime(now)}
             </span>
          </div>
          
          {/* Dynamic Detection Box */}
          <div className="absolute top-1/2 left-1/3 w-20 h-14 border-2 border-[#4ade80] rounded opacity-70 transition-all duration-1000" 
               style={{ transform: `translate(${Math.sin(now.getTime()/1000)*20}px, ${Math.cos(now.getTime()/1000)*10}px)` }}>
             <div className="absolute -top-5 left-0 text-[10px] bg-[#4ade80] text-black px-1 font-bold">Car 88%</div>
          </div>
        </div>

        {/* Dynamic Sector Heatmap + Real Time Weather Widget */}
        <div className="space-y-6 flex flex-col">
            {/* Live Environment & Sustainability Widget */}
            <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-white">
                   <Icons.Watch />
                </div>
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">Environment & Carbon</h3>
                <div className="flex items-end justify-between mb-4">
                    <div>
                        <div className="text-4xl font-bold text-white mb-1">{realTimeContext.temp}°C</div>
                        <div className="text-sm text-[#4ade80] font-medium">{realTimeContext.condition}</div>
                    </div>
                    <div className="text-right">
                         <div className="flex items-center gap-1 text-yellow-400 justify-end mb-1">
                            <Icons.Leaf />
                            <span className="font-bold text-lg">{co2Level} g/s</span>
                         </div>
                         <div className="text-xs text-zinc-500">Est. CO2 Emissions</div>
                    </div>
                </div>
                <div className="mt-4 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                     <div className="h-full bg-gradient-to-r from-blue-500 to-[#4ade80]" style={{width: '65%'}}></div>
                </div>
                <div className="mt-2 text-[10px] text-zinc-500 flex justify-between">
                     <span>Comfort: Good</span>
                     <span>Visibility: 10km</span>
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-800">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-zinc-400">Multi-City Learning</span>
                        <span className="text-[#4ade80] flex items-center gap-1"><Icons.Beaker /> Active</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-1">
                        Applying congestion patterns from <strong>London</strong> to optimize rain signal timing.
                    </p>
                </div>
            </div>

            {/* Heatmap */}
            <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6 flex-1 flex flex-col">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                Live Heat Zones
              </h3>
              <div className="flex-1 grid grid-cols-2 gap-3 overflow-y-auto max-h-[300px] scrollbar-hide">
                 {sectors.map((s) => {
                   const style = getZoneColor(s.density);
                   return (
                     <div key={s.id} className={`p-3 rounded-lg border transition-all duration-700 flex flex-col justify-between h-24 ${style.bg} ${style.border} ${style.shadow}`}>
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-zinc-200">{s.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded bg-black/40 font-mono ${style.text}`}>
                            {s.trend === 'up' ? '▲' : s.trend === 'down' ? '▼' : '−'}
                          </span>
                        </div>
                        <div className="mt-2">
                           <div className="flex justify-between items-end mb-1">
                              <span className={`text-2xl font-bold ${style.text}`}>{s.density}%</span>
                              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Load</span>
                           </div>
                           <div className="w-full bg-black/50 h-1.5 rounded-full overflow-hidden">
                              <div className={`h-full transition-all duration-1000 ${style.bar}`} style={{width: `${s.density}%`}}></div>
                           </div>
                        </div>
                     </div>
                   );
                 })}
              </div>
            </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6">
          <div className="flex items-center gap-2 mb-6">
             <Icons.Traffic />
             <h3 className="font-semibold">Outbound Traffic Flow</h3>
          </div>
          <div className="grid grid-cols-2 gap-y-6 gap-x-8">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 text-[#4ade80] rotate-180"><Icons.ArrowCircleLeft /></div>
                <span className="text-3xl font-bold transition-all">{data.outbound.W}</span>
             </div>
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 text-[#4ade80]"><Icons.ArrowCircleRight /></div>
                <span className="text-3xl font-bold transition-all">{data.outbound.E}</span>
             </div>
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 text-[#4ade80]"><Icons.ArrowCircleUp /></div>
                <span className="text-3xl font-bold transition-all">{data.outbound.N}</span>
             </div>
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 text-[#4ade80]"><Icons.ArrowCircleDown /></div>
                <span className="text-3xl font-bold transition-all">{data.outbound.S}</span>
             </div>
          </div>
        </div>

        <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6">
          <div className="flex items-center gap-2 mb-6">
             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
             <h3 className="font-semibold">Live Pedestrian Count</h3>
          </div>
          <div className="space-y-6">
             <div className="flex items-center gap-4">
                <span className="text-4xl font-bold transition-all">{data.pedestrians.WE}</span>
                <span className="text-sm text-zinc-500">(W | E)</span>
             </div>
             <div className="flex items-center gap-4">
                <span className="text-4xl font-bold transition-all">{data.pedestrians.NS}</span>
                <span className="text-sm text-zinc-500">(N | S)</span>
             </div>
          </div>
        </div>

        <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6">
          <h3 className="font-semibold mb-2">Live Vehicle Classification</h3>
          <div className="flex items-center justify-between h-48">
            <div className="relative w-32 h-32">
               <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                  <path className="text-zinc-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                  <path className="text-[#4ade80] transition-all duration-1000" strokeDasharray={`${(data.cars / (data.cars + data.trucks)) * 100}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                  <path className="text-[#166534] transition-all duration-1000" strokeDasharray={`${(data.trucks / (data.cars + data.trucks)) * 100}, 100`} strokeDashoffset={`${-1 * (data.cars / (data.cars + data.trucks)) * 100}`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
               </svg>
            </div>
            <div className="space-y-4">
               <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#4ade80] rounded-sm"></span>
                  <span className="text-sm font-medium">Cars <span className="font-bold text-white block">{data.cars} v.</span></span>
               </div>
               <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#166534] rounded-sm"></span>
                  <span className="text-sm font-medium">Trucks <span className="font-bold text-white block">{data.trucks} v.</span></span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* NEW: AI Infrastructure Intelligence Panel */}
      <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-8 mt-6">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-indigo-400">
           <Icons.Lightning /> AI Infrastructure Intelligence
        </h3>
        
        {!insights && !insightsLoading && (
           <div className="text-center py-10 text-zinc-500 border border-dashed border-zinc-700 rounded-lg">
              <p className="mb-2">No active analysis.</p>
              <button onClick={generateInfrastructureInsights} className="text-[#4ade80] hover:underline">Run Gemini Scan</button> 
              <span className="mx-2">to detect infrastructure bottlenecks in {realTimeContext.city}.</span>
           </div>
        )}

        {insightsLoading && (
           <div className="py-10 text-center animate-pulse">
              <div className="inline-block w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-indigo-400">Gemini is analyzing traffic patterns and infrastructure...</p>
           </div>
        )}

        {insights && (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {insights.recommendations?.map((rec: any, i: number) => (
                 <div key={i} className="bg-zinc-900/50 p-6 rounded-lg border border-zinc-700 hover:border-indigo-500 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                       <h4 className="font-bold text-white">{rec.title}</h4>
                       <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider
                         ${rec.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                         {rec.priority} Priority
                       </span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-3">{rec.description}</p>
                    {rec.roi && (
                        <div className="text-xs text-[#4ade80] border-t border-zinc-800 pt-2 font-mono">
                            ROI Analysis: {rec.roi}
                        </div>
                    )}
                 </div>
              ))}
           </div>
        )}
      </div>
    </div>
  );
};

// --- Signal Optimizer with Before/After Visuals ---

const SignalOptimizer = () => {
  const [optimizing, setOptimizing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [emergencyMode, setEmergencyMode] = useState(false);

  const runOptimization = async () => {
    setOptimizing(true);
    try {
      const prompt = `
        Analyze intersection data: N: 55 cars, S: 15 cars, E: 80 cars, W: 20 cars.
        Current static timer: 60s all.
        Task: Optimize green light duration.
        Output JSON with fields: northSouthDuration, eastWestDuration, improvementPercentage, reasoning.
      `;
      const schema = {
        type: Type.OBJECT,
        properties: {
          northSouthDuration: { type: Type.INTEGER },
          eastWestDuration: { type: Type.INTEGER },
          improvementPercentage: { type: Type.STRING },
          reasoning: { type: Type.STRING }
        }
      };
      const res = await callGemini('gemini-2.5-flash', prompt, schema);
      setResult(JSON.parse(res.text || "{}"));
    } catch (e) {
      console.error(e);
    } finally {
      setOptimizing(false);
    }
  };

  return (
    <div className="text-zinc-100 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Icons.Camera /> Signal Optimization Engine
        </h2>
        <div className="flex gap-3">
            <button 
                onClick={() => setEmergencyMode(!emergencyMode)}
                className={`flex items-center gap-2 px-6 py-2 rounded font-bold transition-all ${emergencyMode ? 'bg-red-600 animate-pulse text-white' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
            >
                <Icons.Siren /> {emergencyMode ? "DEACTIVATE EMERGENCY" : "EMERGENCY CORRIDOR"}
            </button>
            <button 
            onClick={runOptimization}
            disabled={optimizing || emergencyMode}
            className="bg-[#4ade80] hover:bg-[#22c55e] text-black px-6 py-2 rounded font-bold transition-all disabled:opacity-50">
            {optimizing ? "AI Analyzing..." : "Run Optimization"}
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Before Optimization */}
        <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6">
          <div className="flex justify-between mb-4">
             <h3 className="font-semibold text-red-400">Current State (Static)</h3>
             <span className="text-xs bg-red-900/30 text-red-400 px-2 py-1 rounded">High Congestion</span>
          </div>
          <div className="h-40 mb-4 rounded-lg overflow-hidden border border-zinc-800 relative">
             <CCTVFeed label="CAM008 | RAW" status={emergencyMode ? "emergency" : "critical"} />
          </div>
          <div className="space-y-4">
             <div>
               <div className="flex justify-between text-xs text-zinc-500 mb-1">Avg Wait Time</div>
               <div className="text-2xl font-bold text-white">{emergencyMode ? "STOPPED" : "4m 12s"}</div>
             </div>
             {!emergencyMode && <TrafficFlowSim speed="slow" density="high" />}
          </div>
        </div>

        {/* After Optimization */}
        <div className={`bg-[#18181b] rounded-lg border p-6 transition-all duration-500 ${result || emergencyMode ? 'border-[#4ade80] shadow-[0_0_20px_rgba(74,222,128,0.1)]' : 'border-zinc-800'}`}>
          <div className="flex justify-between mb-4">
             <h3 className="font-semibold text-[#4ade80]">{emergencyMode ? "Emergency Override Active" : "AI Optimized State"}</h3>
             {result && !emergencyMode && <span className="text-xs bg-green-900/30 text-[#4ade80] px-2 py-1 rounded">Efficiency +{result.improvementPercentage}</span>}
          </div>
          <div className="h-40 mb-4 rounded-lg overflow-hidden border border-zinc-800 relative">
             {!result && !emergencyMode ? (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
                 {optimizing ? (
                     <div className="text-[#4ade80] animate-pulse font-mono">SCANNING PATTERNS...</div>
                 ) : (
                     <span className="text-zinc-500 text-sm">Waiting for optimization...</span>
                 )}
               </div>
             ) : (
               <CCTVFeed label="CAM008 | AI-MOD" status={emergencyMode ? "emergency" : "optimized"} />
             )}
          </div>
          <div className="space-y-4">
             <div>
               <div className="flex justify-between text-xs text-zinc-500 mb-1">{emergencyMode ? "Priority Status" : "Avg Wait Time"}</div>
               <div className="text-2xl font-bold text-white">{emergencyMode ? "GREEN WAVE ACTIVE" : (result ? "1m 45s" : "---")}</div>
             </div>
             {(result || emergencyMode) && <TrafficFlowSim speed="fast" density="low" />}
          </div>
        </div>
      </div>

      {result && !emergencyMode && (
        <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-6 animate-fade-in">
           <h3 className="text-lg font-bold text-white mb-2">Gemini Analysis</h3>
           <p className="text-zinc-400 leading-relaxed">{result.reasoning}</p>
           <div className="flex gap-4 mt-4">
             <div className="bg-zinc-900 px-4 py-2 rounded border border-zinc-700">
               <span className="text-xs text-zinc-500 block">N/S Green Time</span>
               <span className="text-xl font-bold text-[#4ade80]">{result.northSouthDuration}s</span>
             </div>
             <div className="bg-zinc-900 px-4 py-2 rounded border border-zinc-700">
               <span className="text-xs text-zinc-500 block">E/W Green Time</span>
               <span className="text-xl font-bold text-[#4ade80]">{result.eastWestDuration}s</span>
             </div>
           </div>
        </div>
      )}
      
      {emergencyMode && (
          <div className="bg-red-950/30 border border-red-500/50 p-6 rounded-lg animate-fade-in text-center">
              <h3 className="text-xl font-bold text-red-500 mb-2">CRITICAL OVERRIDE ENABLED</h3>
              <p className="text-zinc-300">
                  AI has detected an approaching emergency vehicle. All cross-traffic signals are set to RED. 
                  North-South corridor is GREEN. Estimated time saved: <span className="font-bold text-white">4 minutes</span>.
              </p>
          </div>
      )}
    </div>
  );
};

// --- Route Advisor with Detailed Trade-offs ---

const RouteAdvisor = () => {
  const [trip, setTrip] = useState({ from: "", to: "" });
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationDetails, setLocationDetails] = useState<any>(null);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setLocating(true);
    setLocationDetails(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = position.coords;
        setTrip(prev => ({ ...prev, from: `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}` }));
        setLocationDetails({
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
            altitude: coords.altitude,
            altitudeAccuracy: coords.altitudeAccuracy,
            heading: coords.heading,
            speed: coords.speed,
            timestamp: position.timestamp
        });
        setLocating(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        setLocating(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const analyzeRoutes = async () => {
    if(!trip.from || !trip.to) return;
    setLoading(true);
    try {
      const context = locationDetails 
        ? `User is currently at Lat: ${locationDetails.latitude}, Long: ${locationDetails.longitude}, Heading: ${locationDetails.heading || 'N/A'}, Speed: ${locationDetails.speed || 0}m/s.` 
        : "";

      const prompt = `
        User trip: "${trip.from}" to "${trip.to}".
        ${context}
        Generate 2 route options.
        For each, explain the trade-offs (e.g. "Route A is 2km shorter but has 5 more signals causing delays").
        Output JSON: routes: [{name, time, distance, tradeOffExplanation, tags: []}]
      `;
      const schema = {
        type: Type.OBJECT,
        properties: {
          routes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                time: { type: Type.STRING },
                distance: { type: Type.STRING },
                tradeOffExplanation: { type: Type.STRING },
                tags: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          }
        }
      };
      const res = await callGemini('gemini-2.5-flash', prompt, schema);
      setAnalysis(JSON.parse(res.text || "{}"));
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto text-zinc-100">
      <div className="bg-[#18181b] p-8 rounded-xl border border-zinc-800 mb-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-[#4ade80]">
           <Icons.Map /> Smart Route Planner
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
           <div className="md:col-span-4 space-y-1">
              <div className="flex justify-between items-center">
                 <label className="text-xs text-zinc-500 uppercase font-bold">Start Point</label>
                 <button 
                   onClick={handleUseLocation}
                   className="text-[10px] flex items-center gap-1 text-[#4ade80] hover:text-[#22c55e] transition-colors"
                   disabled={locating}
                 >
                   <Icons.Location /> {locating ? "Locating..." : "Use My Location"}
                 </button>
              </div>
              <input value={trip.from} onChange={e => setTrip({...trip, from: e.target.value})} 
                className="w-full bg-zinc-900 border border-zinc-700 rounded p-3 text-white focus:border-[#4ade80] outline-none" placeholder="e.g. Downtown" />
           </div>
           <div className="md:col-span-4 space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Destination</label>
              <input value={trip.to} onChange={e => setTrip({...trip, to: e.target.value})} 
                className="w-full bg-zinc-900 border border-zinc-700 rounded p-3 text-white focus:border-[#4ade80] outline-none" placeholder="e.g. Airport" />
           </div>
           <div className="md:col-span-4">
               <button onClick={analyzeRoutes} disabled={loading} className="w-full bg-[#4ade80] hover:bg-[#22c55e] text-black font-bold px-6 py-3 rounded transition-colors h-[50px] disabled:opacity-50">
                 {loading ? "Analyzing..." : "Find Routes"}
               </button>
           </div>
           
           {locationDetails && (
               <div className="col-span-1 md:col-span-12 mt-4 bg-zinc-900/50 rounded-lg border border-zinc-700/50 p-4 animate-fade-in">
                   <div className="flex items-center gap-2 mb-3 text-xs font-bold text-[#4ade80] uppercase tracking-wider">
                       <Icons.Location /> GNSS Satellite Data
                   </div>
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                       <div className="space-y-1">
                           <span className="text-zinc-500 block">Latitude</span>
                           <span className="text-zinc-200 font-mono">{locationDetails.latitude.toFixed(7)}°</span>
                       </div>
                       <div className="space-y-1">
                           <span className="text-zinc-500 block">Longitude</span>
                           <span className="text-zinc-200 font-mono">{locationDetails.longitude.toFixed(7)}°</span>
                       </div>
                       <div className="space-y-1">
                           <span className="text-zinc-500 block">Accuracy</span>
                           <span className="text-zinc-200 font-mono">±{locationDetails.accuracy.toFixed(2)}m</span>
                       </div>
                       <div className="space-y-1">
                           <span className="text-zinc-500 block">Altitude</span>
                           <span className="text-zinc-200 font-mono">
                               {locationDetails.altitude !== null ? `${locationDetails.altitude.toFixed(2)}m` : "N/A"} 
                               {locationDetails.altitudeAccuracy ? ` (±${locationDetails.altitudeAccuracy.toFixed(1)}m)` : ""}
                           </span>
                       </div>
                       <div className="space-y-1">
                           <span className="text-zinc-500 block">Heading</span>
                           <span className="text-zinc-200 font-mono">{locationDetails.heading !== null ? `${locationDetails.heading.toFixed(2)}°` : "Stationary"}</span>
                       </div>
                       <div className="space-y-1">
                           <span className="text-zinc-500 block">Speed</span>
                           <span className="text-zinc-200 font-mono">{locationDetails.speed !== null ? `${(locationDetails.speed * 3.6).toFixed(2)} km/h` : "0 km/h"}</span>
                       </div>
                       <div className="space-y-1 md:col-span-2">
                           <span className="text-zinc-500 block">Timestamp</span>
                           <span className="text-zinc-200 font-mono">{new Date(locationDetails.timestamp).toLocaleString()}</span>
                       </div>
                   </div>
               </div>
           )}
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {analysis.routes?.map((route: any, i: number) => (
             <div key={i} className="bg-[#18181b] p-6 rounded-xl border border-zinc-800 hover:border-[#4ade80] transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                   <h3 className="text-xl font-bold text-white group-hover:text-[#4ade80] transition-colors">{route.name}</h3>
                   <div className="text-right">
                      <div className="text-2xl font-bold text-white">{route.time}</div>
                      <div className="text-xs text-zinc-500">{route.distance}</div>
                   </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                   {route.tags?.map((tag: string, j: number) => (
                      <span key={j} className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded border border-zinc-700">{tag}</span>
                   ))}
                </div>
                <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800/50">
                   <div className="flex items-center gap-2 mb-2 text-[#4ade80] text-sm font-bold">
                      <Icons.Chat /> Gemini Insight
                   </div>
                   <p className="text-sm text-zinc-400 leading-relaxed italic">"{route.tradeOffExplanation}"</p>
                </div>
             </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- What-If Simulation Panel ---
const SimulationPanel = () => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [inputs, setInputs] = useState({ 
    rainIntensity: 50, // 0-100
    eventSize: 20000, 
    signalTimingExtension: 0, // seconds added
    accident: false
  });

  const handlePredict = async () => {
    setLoading(true);
    try {
      const prompt = `
        Run a "What-If" traffic simulation with these parameters:
        Rain Intensity: ${inputs.rainIntensity}% (0=Dry, 100=Storm).
        Event Crowd Size: ${inputs.eventSize} people.
        Signal Green Time Extension: +${inputs.signalTimingExtension}s.
        Major Accident Reported: ${inputs.accident ? 'Yes' : 'No'}.

        Predict the impact on:
        1. Congestion levels (percentage increase/decrease).
        2. Average travel time.
        3. Critical bottleneck locations.
        
        Provide a detailed, reasoning-based forecast.
      `;
      const res = await callGemini('gemini-2.5-flash', prompt);
      setPrediction(res.text || "No prediction.");
    } catch (e) { setPrediction("Error."); } finally { setLoading(false); }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full text-zinc-100">
      <div className="bg-[#18181b] p-6 rounded-lg border border-zinc-800 h-fit">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Icons.Beaker /> Simulation Lab</h2>
        <div className="space-y-6">
           <div>
              <label className="flex justify-between text-sm text-zinc-400 mb-2">
                  <span>Rain Intensity</span>
                  <span>{inputs.rainIntensity}%</span>
              </label>
              <input type="range" min="0" max="100" value={inputs.rainIntensity} 
                     onChange={(e) => setInputs({...inputs, rainIntensity: parseInt(e.target.value)})}
                     className="w-full accent-[#4ade80] h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer" />
           </div>
           
           <div>
              <label className="flex justify-between text-sm text-zinc-400 mb-2">
                  <span>Event Crowd Size</span>
                  <span>{inputs.eventSize.toLocaleString()}</span>
              </label>
              <input type="range" min="0" max="100000" step="1000" value={inputs.eventSize} 
                     onChange={(e) => setInputs({...inputs, eventSize: parseInt(e.target.value)})}
                     className="w-full accent-[#4ade80] h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer" />
           </div>

           <div>
              <label className="flex justify-between text-sm text-zinc-400 mb-2">
                  <span>Signal Extension (sec)</span>
                  <span>+{inputs.signalTimingExtension}s</span>
              </label>
              <input type="range" min="0" max="60" value={inputs.signalTimingExtension} 
                     onChange={(e) => setInputs({...inputs, signalTimingExtension: parseInt(e.target.value)})}
                     className="w-full accent-[#4ade80] h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer" />
           </div>

           <div className="flex items-center gap-3 p-3 bg-zinc-900 rounded border border-zinc-700">
              <input type="checkbox" checked={inputs.accident} onChange={(e) => setInputs({...inputs, accident: e.target.checked})}
                     className="w-5 h-5 accent-red-500 rounded" />
              <span className="text-sm font-medium">Simulate Major Accident</span>
           </div>

           <button onClick={handlePredict} disabled={loading} className="w-full py-3 bg-[#4ade80] hover:bg-[#22c55e] text-black font-bold rounded shadow-lg transition-colors flex justify-center gap-2">
              {loading ? "Simulating Physics..." : "Run Scenario"}
           </button>
        </div>
      </div>
      <div className="lg:col-span-2 bg-[#18181b] p-8 rounded-lg border border-zinc-800">
        <h3 className="text-lg font-semibold mb-4 text-[#4ade80] flex items-center gap-2">
            <Icons.TrendingUp /> Simulation Results
        </h3>
        <div className="prose prose-invert max-w-none text-zinc-300 whitespace-pre-line leading-relaxed">
            {prediction ? prediction : (
                <div className="flex flex-col items-center justify-center h-64 text-zinc-500 opacity-50">
                    <Icons.Grid />
                    <p className="mt-4">Adjust parameters and run to see AI predictions.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

// --- Civic Feedback ---
const CivicFeedback = () => {
    const [text, setText] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [analysis, setAnalysis] = useState<string | null>(null);

    const handleSubmit = async () => {
        if(!text) return;
        setSubmitted(true);
        try {
            const prompt = `User Report: "${text}". Categorize this issue (Congestion, Pothole, Signal Fault, Accident) and determine Urgency (Low, Medium, High). Provide a 1-sentence action plan for the traffic control center.`;
            const res = await callGemini('gemini-2.5-flash', prompt);
            setAnalysis(res.text);
        } catch (e) { setAnalysis("Report logged."); }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 text-zinc-100">
            <div className="bg-[#18181b] p-8 rounded-xl border border-zinc-800">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                    <Icons.Users /> Citizen Pulse
                </h2>
                <p className="text-zinc-400 mb-6 text-sm">Report real-time issues. Gemini validates and prioritizes feedback to adjust traffic models.</p>
                
                {!submitted ? (
                    <div className="space-y-4">
                        <textarea 
                            value={text} 
                            onChange={(e) => setText(e.target.value)}
                            placeholder="e.g. The light at 5th and Main is stuck on red..."
                            className="w-full h-32 bg-zinc-900 border border-zinc-700 rounded p-4 text-white focus:border-[#4ade80] outline-none resize-none"
                        />
                        <button onClick={handleSubmit} className="px-6 py-2 bg-[#4ade80] text-black font-bold rounded hover:bg-[#22c55e]">
                            Submit Report
                        </button>
                    </div>
                ) : (
                    <div className="animate-fade-in">
                        <div className="bg-green-500/10 border border-green-500/50 p-4 rounded mb-4 text-green-400">
                            ✓ Report Received. Integrating into traffic model.
                        </div>
                        {analysis && (
                            <div className="bg-zinc-900 p-4 rounded border border-zinc-700">
                                <h4 className="text-xs font-bold text-zinc-500 uppercase mb-2">AI Triage</h4>
                                <p className="text-sm">{analysis}</p>
                            </div>
                        )}
                        <button onClick={() => { setSubmitted(false); setText(""); setAnalysis(null); }} className="mt-4 text-sm text-zinc-500 hover:text-white">
                            Submit another
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Voice Command Overlay ---
const VoiceCommand = ({ onCommand }: { onCommand: (text: string) => void }) => {
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef<any>(null);
    
    const toggleListen = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert("Voice control requires Chrome/Edge on Desktop");
            return;
        }
        
        if (listening) {
            recognitionRef.current?.stop();
            setListening(false);
            return;
        }

        const recognition = new (window as any).webkitSpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setListening(true);
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            onCommand(transcript);
            setListening(false);
        };

        recognition.onerror = (event: any) => {
            console.error("Voice error:", event.error);
            setListening(false);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    return (
        <button 
            onClick={toggleListen}
            className={`fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${listening ? 'bg-red-500 scale-110 animate-pulse ring-4 ring-red-500/30' : 'bg-indigo-600 hover:bg-indigo-500 hover:scale-105'}`}
            title="Voice Command"
        >
            <Icons.Mic />
        </button>
    );
};

// --- Main App & Notification System ---

const Notification: React.FC<{ message: string, onClose: () => void }> = ({ message, onClose }) => (
  <div className="fixed bottom-6 right-6 bg-zinc-900 border border-red-500/50 text-white p-4 rounded-lg shadow-2xl flex items-center gap-4 animate-slide-up z-50 max-w-sm">
    <div className="p-2 bg-red-500/20 rounded-full text-red-500">
       <Icons.Bell />
    </div>
    <div>
      <h4 className="font-bold text-sm text-red-400">Alert</h4>
      <p className="text-xs text-zinc-300">{message}</p>
    </div>
    <button onClick={onClose} className="ml-auto text-zinc-500 hover:text-white"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [notifications, setNotifications] = useState<string[]>([]);

  const addNotification = (msg: string) => {
    setNotifications(prev => [...prev, msg]);
    setTimeout(() => setNotifications(prev => prev.slice(1)), 5000); // Auto-dismiss
  };

  const handleVoiceCommand = async (text: string) => {
      try {
          // Intent mapping
          const lowerText = text.toLowerCase();
          
          if (lowerText.includes("signal") || lowerText.includes("light") || lowerText.includes("optimize")) {
              setActiveTab("signal");
          } else if (lowerText.includes("simulation") || lowerText.includes("what if") || lowerText.includes("predict")) {
              setActiveTab("prediction");
          } else if (lowerText.includes("report") || lowerText.includes("issue") || lowerText.includes("pulse")) {
              setActiveTab("civic");
          } else if (lowerText.includes("route") || lowerText.includes("directions") || lowerText.includes("airport")) {
              setActiveTab("route");
          } else {
              setActiveTab("dashboard");
          }

          addNotification(`🎙️ Processed: "${text}"`);
      } catch(e) { console.error(e); }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <TrafficAnalysisDashboard addNotification={addNotification} />;
      case "prediction": return <SimulationPanel />; // Swapped for new advanced panel
      case "signal": return <SignalOptimizer />;
      case "route": return <RouteAdvisor />;
      case "civic": return <CivicFeedback />;
      default: return <TrafficAnalysisDashboard addNotification={addNotification} />;
    }
  };

  const NavItem = ({ id, icon: Icon }: { id: string, icon: any }) => (
    <button onClick={() => setActiveTab(id)} 
      className={`p-3 rounded-xl transition-all mb-4 group relative flex items-center justify-center
      ${activeTab === id ? "bg-[#4ade80] text-black" : "text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"}`}>
      <Icon />
      {activeTab === id && <div className="absolute -left-4 w-1 h-8 bg-[#4ade80] rounded-r-full hidden lg:block"></div>}
    </button>
  );

  return (
    <div className="flex h-screen bg-[#09090b] text-zinc-200 font-sans selection:bg-[#4ade80] selection:text-black overflow-hidden relative">
      {/* Notifications */}
      {notifications.map((msg, i) => (
        <Notification key={i} message={msg} onClose={() => setNotifications(prev => prev.filter((_, idx) => idx !== i))} />
      ))}

      {/* Voice Control */}
      <VoiceCommand onCommand={handleVoiceCommand} />

      {/* Sidebar */}
      <div className="w-20 flex flex-col items-center border-r border-zinc-800 bg-[#09090b] py-6 z-20">
        <div className="mb-10 p-2 bg-zinc-800 rounded-lg text-white">
           <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
        </div>
        <nav className="flex-1 flex flex-col w-full px-4 items-center">
          <NavItem id="dashboard" icon={Icons.Grid} />
          <NavItem id="prediction" icon={Icons.Beaker} />
          <NavItem id="signal" icon={Icons.Camera} />
          <NavItem id="route" icon={Icons.Map} />
          <NavItem id="civic" icon={Icons.Users} />
        </nav>
        <div className="mt-auto mb-4">
           <NavItem id="exit" icon={Icons.Exit} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-8 bg-[#09090b]">
          <h1 className="text-2xl font-semibold text-white tracking-tight">Traffic Command Center</h1>
          <div className="flex items-center gap-6 text-zinc-400">
             <span className="text-sm font-medium">{new Date().toDateString()}</span>
             <button className="relative hover:text-white transition-colors">
               <Icons.Bell />
               {notifications.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-[#09090b] animate-ping"></span>}
             </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8 bg-[#09090b]">
           {renderContent()}
        </main>
      </div>
      <style>{`
        @keyframes slide-up { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(<App />);