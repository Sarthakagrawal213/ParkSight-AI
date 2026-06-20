import { useState } from "react";
import { TrendingUp, AlertTriangle } from "lucide-react";
import { getForecast, WEEKDAYS, MONTHS } from "../lib/api.js";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const HOURLY = [
  { hour: "12AM", risk: 15 }, { hour: "2AM", risk: 22 }, { hour: "4AM", risk: 45 },
  { hour: "6AM", risk: 62 }, { hour: "8AM", risk: 78 }, { hour: "10AM", risk: 65 },
  { hour: "12PM", risk: 70 }, { hour: "2PM", risk: 55 }, { hour: "4PM", risk: 72 },
  { hour: "6PM", risk: 88 }, { hour: "7PM", risk: 92 }, { hour: "8PM", risk: 85 },
  { hour: "10PM", risk: 60 }, { hour: "11PM", risk: 35 },
];

const color = s => s >= 80 ? "#ef4444" : s >= 60 ? "#f97316" : s >= 40 ? "#eab308" : "#22c55e";
const rlabel = s => s >= 80 ? "Critical" : s >= 60 ? "High" : s >= 40 ? "Medium" : "Low";
const parseForecast = raw => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") { try { const p = JSON.parse(raw); return Array.isArray(p) ? p : [p]; } catch { return [{ _raw: raw, junction: "API Response" }]; } }
  return raw && typeof raw === "object" ? [raw] : [];
};

const now = new Date();
const defaultWeekday = WEEKDAYS[now.getDay() === 0 ? 6 : now.getDay() - 1];
const defaultMonth = MONTHS[now.getMonth()];
const sel = { width: "100%", padding: "10px 12px", borderRadius: 8, fontSize: 14, fontWeight: 500, appearance: "none", outline: "none", background: "hsl(222, 47%, 9%)", border: "1px solid hsl(217, 33%, 25%)", color: "hsl(210, 40%, 98%)" };
const lbl = { display: "block", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "hsl(215, 20%, 55%)" };
const card = { borderRadius: 16, padding: 20, background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 20%)" };

const ChartTip = ({ active, payload, label }) => active && payload?.length ? (
  <div style={{ background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 25%)", padding: "8px 12px", borderRadius: 8, fontSize: 13, color: "hsl(210, 40%, 98%)" }}>
    <p style={{ fontWeight: 600 }}>{label}</p>
    <p style={{ color: color(payload[0].value) }}>Risk: {payload[0].value}</p>
  </div>
) : null;

export default function Forecast() {
  const [hour, setHour] = useState(19);
  const [weekday, setWeekday] = useState(defaultWeekday);
  const [month, setMonth] = useState(defaultMonth);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const fmt = h => h === 0 ? "12 AM" : h === 12 ? "12 PM" : h < 12 ? `${h} AM` : `${h - 12} PM`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null); setResult(null);
    try { setResult(parseForecast(await getForecast(hour, weekday, month))); }
    catch (err) { setError(err.message || "Failed to fetch forecast"); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "hsl(38, 92%, 50%)", flexShrink: 0 }}>
            <TrendingUp size={18} style={{ color: "hsl(222, 47%, 11%)" }} />
          </div>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>Hotspot Forecasting</h1>
            <p style={{ fontSize: 13, color: "hsl(215, 20%, 55%)" }}>Predict tomorrow's high risk parking locations using ML</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24 }}>
          <div style={card}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20, color: "hsl(215, 20%, 55%)" }}>Forecast Parameters</div>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={lbl}>Hour: {fmt(hour)}</label>
                <input type="range" min={0} max={23} value={hour} onChange={e => setHour(Number(e.target.value))} style={{ width: "100%" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginTop: 4, color: "hsl(215, 20%, 45%)" }}>
                  <span>12 AM</span><span>6 PM</span><span>11 PM</span>
                </div>
              </div>
              {[{ label: "Weekday", val: weekday, set: setWeekday, opts: WEEKDAYS }, { label: "Month", val: month, set: setMonth, opts: MONTHS }].map(({ label: l, val, set, opts }) => (
                <div key={l} style={{ marginBottom: 16 }}>
                  <label style={lbl}>{l}</label>
                  <select value={val} onChange={e => set(e.target.value)} style={sel}>{opts.map(o => <option key={o} value={o}>{o}</option>)}</select>
                </div>
              ))}
              <button type="submit" disabled={loading} style={{ width: "100%", padding: 11, borderRadius: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, background: "hsl(38, 92%, 50%)", color: "hsl(222, 47%, 11%)", fontFamily: "'Space Grotesk', sans-serif" }}>
                {loading ? "Forecasting..." : "Run Forecast"}
              </button>
            </form>
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid hsl(217, 33%, 20%)" }}>
              <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12, color: "hsl(215, 20%, 50%)" }}>Peak Risk Hours</p>
              {[{ h: "6–7 PM", r: 92 }, { h: "7–8 AM", r: 78 }, { h: "4–5 AM", r: 65 }].map(({ h, r }) => (
                <div key={h} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 11, width: 50, flexShrink: 0, color: "hsl(215, 20%, 60%)" }}>{h}</span>
                  <div style={{ flex: 1, height: 6, borderRadius: 999, background: "hsl(217, 33%, 20%)" }}>
                    <div style={{ height: "100%", width: `${r}%`, background: color(r), borderRadius: 999 }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, width: 28, textAlign: "right", color: color(r) }}>{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ ...card, marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: "hsl(215, 20%, 50%)" }}>Typical Risk by Hour (Historical)</div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={HOURLY} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTip />} />
                  <Bar dataKey="risk" radius={[3, 3, 0, 0]}>
                    {HOURLY.map((e, i) => <Cell key={i} fill={color(e.risk)} fillOpacity={0.8} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={card}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: "hsl(215, 20%, 50%)" }}>
                {result ? `Predicted Hotspots — ${weekday}, ${fmt(hour)}, ${month}` : "Predicted Hotspots"}
              </div>
              {loading && [1,2,3,4].map(i => <div key={i} style={{ height: 56, borderRadius: 12, marginBottom: 10, background: "hsl(222, 47%, 16%)" }} />)}
              {error && (
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 16, borderRadius: 12, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                  <AlertTriangle size={16} style={{ color: "#ef4444" }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "#fca5a5" }}>{error}</p>
                    <p style={{ fontSize: 11, marginTop: 2, color: "hsl(215, 20%, 50%)" }}>API may take up to 30s on first request.</p>
                  </div>
                </div>
              )}
              {!loading && !error && !result && (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <TrendingUp size={36} style={{ color: "hsl(210, 40%, 70%)", opacity: 0.2, margin: "0 auto 12px" }} />
                  <p style={{ fontSize: 13, color: "hsl(215, 20%, 45%)" }}>Configure parameters and run forecast</p>
                </div>
              )}
              {result && result.map((item, idx) => {
                const name = item.junction ?? item.junction_name ?? `Location ${idx + 1}`;
                const violations = item.violation_count ?? item.expected_violations ?? null;
                const rs = item.risk_score ?? item.risk ?? null;
                const s = typeof rs === "number" ? rs : null;
                const c = s !== null ? color(s) : "#f97316";
                return (
                  <div key={idx} style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 12, padding: 14, marginBottom: 10, background: "hsl(222, 47%, 9%)", border: "1px solid hsl(217, 33%, 20%)" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0, background: idx === 0 ? "rgba(251,191,36,0.2)" : "rgba(100,116,139,0.2)", border: `1.5px solid ${idx === 0 ? "hsl(38,92%,50%)" : idx === 1 ? "hsl(215,20%,40%)" : "hsl(215,20%,35%)"}`, color: idx === 0 ? "hsl(38,92%,50%)" : idx === 1 ? "hsl(215,20%,70%)" : "hsl(215,20%,60%)" }}>
                      #{idx + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>{String(name)}</div>
                      {violations !== null && <div style={{ fontSize: 12, marginTop: 2, color: "hsl(215, 20%, 55%)" }}>Expected violations: {violations}</div>}
                      {item._raw && <div style={{ fontSize: 11, marginTop: 4, fontFamily: "monospace", wordBreak: "break-all", color: "hsl(215, 20%, 50%)" }}>{String(item._raw).slice(0, 120)}</div>}
                    </div>
                    {s !== null && (
                      <div style={{ flexShrink: 0, textAlign: "right" }}>
                        <div style={{ fontSize: 22, fontWeight: 700, color: c, fontFamily: "'Space Grotesk', sans-serif" }}>{s}</div>
                        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 999, background: `${c}22`, color: c }}>{rlabel(s)}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
