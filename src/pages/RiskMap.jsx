import { useState } from "react";
import { Map, AlertTriangle } from "lucide-react";
import { getRiskScore, JUNCTIONS, POLICE_STATIONS, WEEKDAYS, MONTHS } from "../lib/api.js";

const MOCK = [
  { name: "Safina Plaza", score: 92 }, { name: "KR Market", score: 89 },
  { name: "Elite Junction", score: 84 }, { name: "Shivajinagar Junction", score: 78 },
  { name: "MG Road Junction", score: 71 }, { name: "Central Street", score: 65 },
  { name: "Koramangala Junction", score: 58 }, { name: "Indiranagar Junction", score: 47 },
  { name: "Whitefield Main", score: 33 }, { name: "Hebbal Flyover", score: 22 },
];

const color = s => s >= 80 ? "#ef4444" : s >= 60 ? "#f97316" : s >= 40 ? "#eab308" : "#22c55e";
const label = s => s >= 80 ? "Critical" : s >= 60 ? "High" : s >= 40 ? "Medium" : "Low";
const parse = raw => { if (typeof raw === "string") { try { return JSON.parse(raw); } catch { return { _raw: raw }; } } return raw && typeof raw === "object" ? raw : {}; };
const extractScore = r => { if (typeof r.risk_score === "number") return r.risk_score; if (typeof r.risk === "number") return r.risk; const vals = Object.values(r).filter(v => typeof v === "number"); return vals.length ? vals[0] : null; };

const now = new Date();
const defaultWeekday = WEEKDAYS[now.getDay() === 0 ? 6 : now.getDay() - 1];
const defaultMonth = MONTHS[now.getMonth()];
const sel = { width: "100%", padding: "10px 12px", borderRadius: 8, fontSize: 14, fontWeight: 500, appearance: "none", outline: "none", background: "hsl(222, 47%, 9%)", border: "1px solid hsl(217, 33%, 25%)", color: "hsl(210, 40%, 98%)" };
const lbl = { display: "block", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "hsl(215, 20%, 55%)" };
const card = { borderRadius: 16, padding: 20, background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 20%)" };

function RiskGauge({ score }) {
  const c = color(score), r = 60, circ = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={r} fill="none" stroke="hsl(217,33%,17%)" strokeWidth="12" />
        <circle cx="80" cy="80" r={r} fill="none" stroke={c} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={circ - (score / 100) * circ}
          transform="rotate(-90 80 80)" style={{ transition: "stroke-dashoffset 0.8s ease" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 36, fontWeight: 700, color: c, fontFamily: "'Space Grotesk', sans-serif" }}>{Number(score).toFixed(2)}</span>
        <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 4, color: "hsl(215, 20%, 55%)" }}>Risk Score</span>
      </div>
    </div>
  );
}

export default function RiskMap() {
  const [junction, setJunction] = useState(JUNCTIONS[0]);
  const [station, setStation] = useState(POLICE_STATIONS[0]);
  const [hour, setHour] = useState(18);
  const [weekday, setWeekday] = useState(defaultWeekday);
  const [month, setMonth] = useState(defaultMonth);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const fmt = h => h === 0 ? "12 AM" : h === 12 ? "12 PM" : h < 12 ? `${h} AM` : `${h - 12} PM`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null); setResult(null);
    try { setResult(parse(await getRiskScore(junction, station, hour, weekday, month))); }
    catch (err) { setError(err.message || "Failed to calculate risk score"); }
    finally { setLoading(false); }
  };

  const score = result ? extractScore(result) : null;
  const cat = result?.risk_category ?? result?.risk_level ?? (score !== null ? label(score) : null);

  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "hsl(38, 92%, 50%)", flexShrink: 0 }}>
            <Map size={18} style={{ color: "hsl(222, 47%, 11%)" }} />
          </div>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>Dynamic Parking Risk Map</h1>
            <p style={{ fontSize: 13, color: "hsl(215, 20%, 55%)" }}>Calculate parking induced congestion risk for any junction</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24 }}>
          <div style={card}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20, color: "hsl(215, 20%, 55%)" }}>Input Parameters</div>
            <form onSubmit={handleSubmit}>
              {[
                { label: "Junction", val: junction, set: setJunction, opts: JUNCTIONS },
                { label: "Police Station", val: station, set: setStation, opts: POLICE_STATIONS },
              ].map(({ label: l, val, set, opts }) => (
                <div key={l} style={{ marginBottom: 16 }}>
                  <label style={lbl}>{l}</label>
                  <select value={val} onChange={e => set(e.target.value)} style={sel}>{opts.map(o => <option key={o} value={o}>{o}</option>)}</select>
                </div>
              ))}
              <div style={{ marginBottom: 16 }}>
                <label style={lbl}>Hour: {fmt(hour)}</label>
                <input type="range" min={0} max={23} value={hour} onChange={e => setHour(Number(e.target.value))} style={{ width: "100%" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginTop: 4, color: "hsl(215, 20%, 45%)" }}>
                  <span>12 AM</span><span>12 PM</span><span>11 PM</span>
                </div>
              </div>
              {[
                { label: "Weekday", val: weekday, set: setWeekday, opts: WEEKDAYS },
                { label: "Month", val: month, set: setMonth, opts: MONTHS },
              ].map(({ label: l, val, set, opts }) => (
                <div key={l} style={{ marginBottom: 16 }}>
                  <label style={lbl}>{l}</label>
                  <select value={val} onChange={e => set(e.target.value)} style={sel}>{opts.map(o => <option key={o} value={o}>{o}</option>)}</select>
                </div>
              ))}
              <button type="submit" disabled={loading} style={{ width: "100%", padding: 11, borderRadius: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, background: "hsl(38, 92%, 50%)", color: "hsl(222, 47%, 11%)", fontFamily: "'Space Grotesk', sans-serif" }}>
                {loading ? "Calculating..." : "Calculate Risk Score"}
              </button>
            </form>
          </div>

          <div>
            <div style={{ ...card, marginBottom: 24 }}>
              {loading ? (
                <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
                  <div style={{ width: 160, height: 160, borderRadius: "50%", background: "hsl(222, 47%, 16%)" }} />
                </div>
              ) : score !== null ? (
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 32 }}>
                  <RiskGauge score={score} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    {cat && <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "hsl(215, 20%, 50%)" }}>Risk Category</div>
                      <span style={{ padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 700, background: `${color(score)}22`, border: `1px solid ${color(score)}44`, color: color(score) }}>{String(cat)}</span>
                    </div>}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      {[{ l: "Junction", v: junction }, { l: "Station", v: station }, { l: "Hour", v: fmt(hour) }, { l: "Day / Month", v: `${weekday}, ${month}` }].map(({ l, v }) => (
                        <div key={l} style={{ borderRadius: 8, padding: 10, background: "hsl(222, 47%, 9%)", border: "1px solid hsl(217, 33%, 20%)" }}>
                          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2, color: "hsl(215, 20%, 45%)" }}>{l}</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "hsl(210, 40%, 90%)" }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : error ? (
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 16, borderRadius: 12, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                  <AlertTriangle size={16} style={{ color: "#ef4444" }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "#fca5a5" }}>{error}</p>
                    <p style={{ fontSize: 11, marginTop: 2, color: "hsl(215, 20%, 50%)" }}>API may take up to 30s on first request.</p>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <Map size={40} style={{ color: "hsl(210, 40%, 70%)", opacity: 0.2, margin: "0 auto 12px" }} />
                  <p style={{ fontSize: 13, color: "hsl(215, 20%, 45%)" }}>Select parameters and calculate risk score</p>
                </div>
              )}
            </div>

            <div style={card}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: "hsl(215, 20%, 50%)" }}>Junction Risk Reference (Sample Data)</div>
              {MOCK.map(({ name, score: s }, idx) => (
                <div key={name} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 11, width: 18, textAlign: "right", color: "hsl(215, 20%, 40%)", flexShrink: 0 }}>{idx + 1}</span>
                  <span style={{ flex: 1, fontSize: 13, color: "hsl(210, 40%, 85%)" }}>{name}</span>
                  <div style={{ width: 120, height: 6, borderRadius: 999, background: "hsl(217, 33%, 20%)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${s}%`, background: color(s), borderRadius: 999 }} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, width: 28, textAlign: "right", color: color(s), fontFamily: "'Space Grotesk', sans-serif" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
