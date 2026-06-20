import { Link, useLocation } from "wouter";
import { LayoutDashboard, Map, TrendingUp, BarChart3, Shield } from "lucide-react";

const navItems = [
  { href: "/", label: "Enforcement Planner", icon: Shield },
  { href: "/risk-map", label: "Risk Map", icon: Map },
  { href: "/forecast", label: "Hotspot Forecast", icon: TrendingUp },
  { href: "/insights", label: "Insights", icon: BarChart3 },
];

export function Sidebar() {
  const [location] = useLocation();
  return (
    <aside style={{
      position: "fixed", left: 0, top: 0, height: "100%", width: 256,
      display: "flex", flexDirection: "column", zIndex: 40,
      background: "hsl(222, 47%, 7%)", borderRight: "1px solid hsl(217, 33%, 17%)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 24px", borderBottom: "1px solid hsl(217, 33%, 17%)" }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "hsl(38, 92%, 50%)" }}>
          <LayoutDashboard size={18} style={{ color: "hsl(222, 47%, 11%)" }} />
        </div>
        <div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, color: "hsl(210, 40%, 98%)" }}>ParkSight AI</div>
          <div style={{ fontSize: 12, color: "hsl(215, 20%, 55%)" }}>Traffic Intelligence</div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        <div style={{ padding: "8px 12px 12px", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "hsl(215, 20%, 45%)" }}>
          Platform Features
        </div>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = location === href;
          return (
            <Link key={href} href={href} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
              borderRadius: 8, marginBottom: 2, fontSize: 14, fontWeight: 500,
              textDecoration: "none", transition: "all 0.15s",
              background: active ? "rgba(251,191,36,0.12)" : "transparent",
              color: active ? "hsl(38, 92%, 50%)" : "hsl(215, 20%, 65%)",
              border: active ? "1px solid rgba(251,191,36,0.25)" : "1px solid transparent",
            }}>
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: "16px 24px", borderTop: "1px solid hsl(217, 33%, 17%)" }}>
        <div style={{ fontSize: 12, color: "hsl(215, 20%, 40%)" }}>Bengaluru Traffic Police</div>
        <div style={{ fontSize: 11, marginTop: 2, color: "hsl(215, 20%, 35%)" }}>AI Enforcement Platform v1.0</div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const [location] = useLocation();
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40,
      display: "flex", background: "hsl(222, 47%, 7%)", borderTop: "1px solid hsl(217, 33%, 17%)",
    }}>
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = location === href;
        return (
          <Link key={href} href={href} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            gap: 4, padding: "10px 4px", textDecoration: "none", fontSize: 10, fontWeight: 500,
            color: active ? "hsl(38, 92%, 50%)" : "hsl(215, 20%, 50%)",
          }}>
            <Icon size={18} />
            <span>{label.split(" ")[0]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
