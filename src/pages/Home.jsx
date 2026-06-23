import { useState, useEffect } from "react";
import { Shield, AlertTriangle, Users, Crosshair } from "lucide-react";
import { getDeployment, WEEKDAYS, MONTHS } from "../lib/api.js";

function parseDeploymentData(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try { const p = JSON.parse(raw); return Array.isArray(p) ? p : [p]; }
    catch { return [{ _raw: raw, junction: "API Response" }]; }
  }
  if (raw && typeof raw === "object") return [raw];
  return [];
}

function getRiskColor(s) { return s >= 80 ? "#ef4444" : s >= 60 ? "#f97316" : s >= 40 ? "#eab308" : "#22c55e"; }
function getRiskLabel(s) { return s >= 80 ? "Critical" : s >= 60 ? "High" : s >= 40 ? "Medium" : "Low"; }

const now = new Date();
const defaultWeekday = WEEKDAYS[now.getDay() === 0 ? 6 : now.getDay() - 1];
const defaultMonth = MONTHS[now.getMonth()];

const sel = { width: "100%", padding: "10px 12px", borderRadius: 8, fontSize: 14, fontWeight: 500, appearance: "none", outline: "none", background: "hsl(222, 47%, 9%)", border: "1px solid hsl(217, 33%, 25%)", color: "hsl(210, 40%, 98%)" };
const lbl = { display: "block", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "hsl(215, 20%, 55%)" };

export default function Home() {
  const [stations, setStations] = useState([]);
  const [station, setStation] = useState("");

  const [weekday, setWeekday] = useState(defaultWeekday);
  const [month, setMonth] = useState(defaultMonth);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [loadingStations, setLoadingStations] = useState(true);

useEffect(() => {
  async function initialize() {
    try {
      setLoadingStations(true);

      // Wake Render backend immediately
      fetch("https://parksightai.onrender.com/")
        .catch(() => {});

      const res = await fetch(
        "https://parksightai.onrender.com/stations"
      );

      const data = await res.json();

      if (Array.isArray(data)) {
        setStations(data);

        if (data.length > 0) {
          setStation(data[0]);
        }
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoadingStations(false);
    }
  }

  initialize();
}, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null); setResult(null);
    try { setResult(parseDeploymentData(await getDeployment(station, weekday, month))); }
    catch (err) { setError(err.message || "Failed to fetch deployment plan"); }
    finally { setLoading(false); }
  };
  if (loadingStations) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "hsl(222,47%,11%)",
        color: "white",
      }}
    >
      <h2> Initializing AI Engine...</h2>

      {/* <p>
        Backend may take up to 30–60 seconds
      </p> */}
    </div>
  );
}
  return (
    <div style={{ minHeight: "100vh", background: "hsl(222, 47%, 11%)" }}>
      {/* Hero */}
      <section style={{ position: "relative", overflow: "hidden", padding: "25px 24px 0px" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 0%, rgba(251,191,36,0.08), transparent 65%)" }} />
        <div style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 600, marginBottom: 24, letterSpacing: "0.05em", background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.3)", color: "hsl(38, 92%, 60%)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "hsl(38, 92%, 50%)" }} />
            AI Powered Predictive Enforcement
          </div>
          <h1 style={{ fontSize: "clamp(3rem,8vw,5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: 16, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>
            ParkSight <span style={{ color: "hsl(38, 92%, 50%)" }}>AI</span>
          </h1>
          <p style={{ fontSize: "clamp(1rem,2vw,1.25rem)", fontWeight: 600, marginBottom: 12, letterSpacing: "0.2em", color: "hsl(215, 20%, 55%)" }}>
            PREDICT. DEPLOY. PREVENT.
          </p>
          <p style={{ fontSize: 16, marginBottom: 40, maxWidth: 500, color: "hsl(215, 20%, 60%)", lineHeight: 1.6 }}>
            Proactive parking enforcement intelligence for Bengaluru Traffic Police. Know where to deploy before congestion happens.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, maxWidth: 440, marginBottom: 48 }}>
            {[{ icon: Shield, value: "3", label: "Platform Features" }, { icon: Crosshair, value: "24", label: "Hours Forecasted" }, { icon: Users, value: "30+", label: "Stations" }].map(({ icon: Icon, value, label }) => (
              <div key={label} style={{ borderRadius: 12, padding: 16, textAlign: "center", background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 20%)" }}>
                <Icon size={16} style={{ color: "hsl(38, 92%, 50%)", margin: "0 auto 8px" }} />
                <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>{value}</div>
                <div style={{ fontSize: 11, color: "hsl(215, 20%, 55%)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enforcement Planner */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid hsl(217, 33%, 20%)", background: "hsl(222, 47%, 13%)" }}>
            <div style={{ padding: "1px 24px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid hsl(217, 33%, 20%)", background: "hsl(222, 47%, 11%)" }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "hsl(38, 92%, 50%)" }}>
                <Shield size={16} style={{ color: "hsl(222, 47%, 11%)" }} />
              </div>
              <div>
                <h2 style={{ fontWeight: 700, fontSize: 15, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>Enforcement Planner</h2>
                <p style={{ fontSize: 12, color: "hsl(215, 20%, 55%)" }}>AI generated patrol deployment recommendations</p>
              </div>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: 24 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 20 }}>
                <div>
<label style={lbl}>Police Station</label>

<select value={station} onChange={e => setStation(e.target.value)} style={sel}>
  {stations.map(s =>
    <option key={s} value={s}>
      {s}
    </option>
  )}
</select>

</div>
                <div><label style={lbl}>Day of Week</label><select value={weekday} onChange={e => setWeekday(e.target.value)} style={sel}>{WEEKDAYS.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                <div><label style={lbl}>Month</label><select value={month} onChange={e => setMonth(e.target.value)} style={sel}>{MONTHS.map(m => <option key={m} value={m}>{m}</option>)}</select></div>
              </div>
              <button type="submit" disabled={loading} style={{ width: "100%", padding: 12, borderRadius: 8, fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, background: "hsl(38, 92%, 50%)", color: "hsl(222, 47%, 11%)", fontFamily: "'Space Grotesk', sans-serif" }}>
                {loading ? "Generating Plan..." : "Generate Deployment Plan"}
              </button>
            </form>

            {loading && <div style={{ padding: "0 24px 24px" }}>{[1,2,3].map(i => <div key={i} style={{ height: 64, borderRadius: 12, marginBottom: 12, background: "hsl(222, 47%, 16%)" }} />)}</div>}

            {error && (
              <div style={{ margin: "0 24px 24px", padding: 16, borderRadius: 12, display: "flex", alignItems: "center", gap: 12, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                <AlertTriangle size={16} style={{ color: "#ef4444", flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "#fca5a5" }}>{error}</p>
                  <p style={{ fontSize: 11, marginTop: 2, color: "hsl(215, 20%, 50%)" }}>The ML API may take up to 30s to respond on first request.</p>
                </div>
              </div>
            )}

            {result && result.length > 0 && (
              <div style={{ padding: "0 24px 24px" }}>
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: "hsl(215, 20%, 50%)" }}>
                  Deployment Recommendations — {station} — {weekday}, {month}
                </div>
                {result.map((item, idx) => {
                  const name = item.junction || item.junction_name || `Location ${idx + 1}`;
                  const riskScore = typeof item.risk_score === "number" ? item.risk_score : typeof item.risk === "number" ? item.risk : null;
                  const patrol = item.patrol_start && item.patrol_end ? `${item.patrol_start} – ${item.patrol_end}` : item.patrol_time ?? item.recommended_timing ?? null;
                  const priority = item.priority ?? item.priority_score ?? idx + 1;
                  const color = riskScore !== null ? getRiskColor(riskScore) : "#f97316";
                  return (
                    <div key={idx} style={{ borderRadius: 12, padding: 16, marginBottom: 10, display: "flex", alignItems: "center", gap: 16, background: "hsl(222, 47%, 9%)", border: "1px solid hsl(217, 33%, 20%)" }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, background: `${color}22`, border: `1.5px solid ${color}`, color }}>
                        #{typeof priority === "number" ? priority : idx + 1}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "hsl(210, 40%, 98%)", fontFamily: "'Space Grotesk', sans-serif" }}>{String(name)}</div>
                        {patrol && <div style={{ fontSize: 12, marginTop: 2, color: "hsl(215, 20%, 55%)" }}>Patrol: {String(patrol)}</div>}
                        {item._raw && <div style={{ fontSize: 11, marginTop: 4, fontFamily: "monospace", wordBreak: "break-all", color: "hsl(215, 20%, 55%)" }}>{String(item._raw).slice(0, 120)}</div>}
                      </div>
                      {riskScore !== null && (
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "'Space Grotesk', sans-serif" }}>{riskScore}</div>
                          <div style={{ fontSize: 11, color: "hsl(215, 20%, 55%)" }}>{getRiskLabel(riskScore)}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
