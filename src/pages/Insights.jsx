import { BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend, LineChart, Line, CartesianGrid } from "recharts";

const violations = [
  { name: "Safina Plaza", count: 1240 }, { name: "KR Market", count: 1180 },
  { name: "Elite Junction", count: 980 }, { name: "Shivajinagar", count: 840 },
  { name: "MG Road", count: 760 }, { name: "Central Street", count: 620 },
  { name: "Koramangala", count: 540 }, { name: "Indiranagar", count: 420 },
  { name: "Whitefield", count: 310 }, { name: "Hebbal", count: 190 },
];
const types = [
  { name: "Wrong Parking", value: 48, color: "#ef4444" },
  { name: "No Parking Zone", value: 22, color: "#f97316" },
  { name: "Double Parking", value: 15, color: "#eab308" },
  { name: "Blocking Driveway", value: 10, color: "#22c55e" },
  { name: "Other", value: 5, color: "#6366f1" },
];
const weekdays = [
  { day: "Mon", weekday: 320, weekend: 0 }, { day: "Tue", weekday: 310, weekend: 0 },
  { day: "Wed", weekday: 340, weekend: 0 }, { day: "Thu", weekday: 330, weekend: 0 },
  { day: "Fri", weekday: 380, weekend: 0 }, { day: "Sat", weekday: 0, weekend: 520 },
  { day: "Sun", weekday: 0, weekend: 610 },
];
const monthly = [
  { month: "Jan", violations: 820 }, { month: "Feb", violations: 740 },
  { month: "Mar", violations: 890 }, { month: "Apr", violations: 960 },
  { month: "May", violations: 1020 }, { month: "Jun", violations: 1150 },
  { month: "Jul", violations: 980 }, { month: "Aug", violations: 1080 },
  { month: "Sep", violations: 1200 }, { month: "Oct", violations: 1350 },
  { month: "Nov", violations: 1280 }, { month: "Dec", violations: 1420 },
];
const jColor = c => c >= 1000 ? "#ef4444" : c >= 700 ? "#f97316" : c >= 400 ? "#eab308" : "#22c55e";

const Tip = ({ active, payload, label }) => active && payload?.length ? (
  <div style={{ background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 25%)", padding: "8px 12px", borderRadius: 8, fontSize: 13, color: "hsl(210, 40%, 98%)" }}>
    <p style={{ fontWeight: 600, marginBottom: 4 }}>{label}</p>
    {payload.map((p, i) => <p key={i} style={{ color: "hsl(38, 92%, 60%)" }}>{p.name}: {p.value.toLocaleString()}</p>)}
  </div>
) : null;

const PieTip = ({ active, payload }) => active && payload?.length ? (
  <div style={{ background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 25%)", padding: "8px 12px", borderRadius: 8, fontSize: 13, color: "hsl(210, 40%, 98%)" }}>
    <p>{payload[0].name}: <strong>{payload[0].value}%</strong></p>
  </div>
) : null;

const card = { borderRadius: 16, padding: 20, background: "hsl(222, 47%, 13%)", border: "1px solid hsl(217, 33%, 20%)" };
const title = { fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: "hsl(215, 20%, 50%)" };

export default function Insights() {
  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "hsl(38, 92%, 50%)", flexShrink: 0 }}>
            <BarChart3 size={18} style={{ color: "hsl(222, 47%, 11%)" }} />
          </div>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>Insights Dashboard</h1>
            <p style={{ fontSize: 13, color: "hsl(215, 20%, 55%)" }}>Historical violation patterns and trend analysis</p>
          </div>
        </div>

        {/* KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
          {[{ l: "Total Violations", v: "12,480", s: "All time" }, { l: "Avg Daily", v: "342", s: "Last 30 days" }, { l: "Worst Junction", v: "Safina Plaza", s: "1,240 violations" }, { l: "Peak Hour", v: "6–7 PM", s: "Risk score 92" }].map(({ l, v, s }) => (
            <div key={l} style={card}>
              <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "hsl(215, 20%, 50%)" }}>{l}</p>
              <p style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: "hsl(210, 40%, 98%)" }}>{v}</p>
              <p style={{ fontSize: 11, marginTop: 2, color: "hsl(215, 20%, 50%)" }}>{s}</p>
            </div>
          ))}
        </div>

        {/* Bar + Pie */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, marginBottom: 24 }}>
          <div style={card}>
            <p style={title}>Violations by Junction</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={violations} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
                <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)" }} axisLine={false} tickLine={false} width={100} />
                <Tooltip content={<Tip />} />
                <Bar dataKey="count" radius={[0, 3, 3, 0]}>
                  {violations.map((e, i) => <Cell key={i} fill={jColor(e.count)} fillOpacity={0.85} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={card}>
            <p style={title}>Violation Types</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={types} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={2}>
                  {types.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip content={<PieTip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 8 }}>
              {types.map(({ name, value, color }) => (
                <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, flex: 1, color: "hsl(215, 20%, 60%)" }}>{name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "hsl(210, 40%, 85%)" }}>{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Line + Weekday */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
          <div style={card}>
            <p style={title}>Monthly Violation Trend</p>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={monthly} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} />
                <Line type="monotone" dataKey="violations" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ fill: "hsl(38, 92%, 50%)", r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={card}>
            <p style={title}>Weekday vs. Weekend</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weekdays} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(215, 20%, 45%)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} />
                <Legend wrapperStyle={{ fontSize: 11, color: "hsl(215, 20%, 55%)" }} />
                <Bar dataKey="weekday" name="Weekday" fill="#6366f1" radius={[3, 3, 0, 0]} />
                <Bar dataKey="weekend" name="Weekend" fill="hsl(38, 92%, 50%)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top 5 table */}
        <div style={card}>
          <p style={title}>Top 5 High Risk Junctions</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid hsl(217, 33%, 20%)" }}>
                  {["Rank", "Junction", "Total Violations", "Risk Score", "Peak Hour", "Status"].map(h => (
                    <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "hsl(215, 20%, 45%)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { rank: 1, name: "Safina Plaza", v: 1240, risk: 92, peak: "6–7 PM", s: "Critical" },
                  { rank: 2, name: "KR Market", v: 1180, risk: 89, peak: "4–5 AM", s: "Critical" },
                  { rank: 3, name: "Elite Junction", v: 980, risk: 84, peak: "7–8 AM", s: "Critical" },
                  { rank: 4, name: "Shivajinagar Jn.", v: 840, risk: 78, peak: "5–6 PM", s: "High" },
                  { rank: 5, name: "MG Road Junction", v: 760, risk: 71, peak: "8–9 AM", s: "High" },
                ].map(({ rank, name, v, risk, peak, s }) => {
                  const c = risk >= 80 ? "#ef4444" : "#f97316";
                  return (
                    <tr key={rank} style={{ borderBottom: "1px solid hsl(217, 33%, 17%)" }}>
                      <td style={{ padding: 12, fontWeight: 700, color: "hsl(215, 20%, 50%)" }}>#{rank}</td>
                      <td style={{ padding: 12, fontWeight: 600, color: "hsl(210, 40%, 98%)", fontFamily: "'Space Grotesk', sans-serif" }}>{name}</td>
                      <td style={{ padding: 12, color: "hsl(210, 40%, 85%)" }}>{v.toLocaleString()}</td>
                      <td style={{ padding: 12, fontWeight: 700, color: c }}>{risk}</td>
                      <td style={{ padding: 12, color: "hsl(215, 20%, 60%)" }}>{peak}</td>
                      <td style={{ padding: 12 }}><span style={{ padding: "2px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: `${c}22`, color: c }}>{s}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
