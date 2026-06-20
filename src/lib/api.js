export const API_BASE = "https://parksightai.onrender.com";

export const getRiskScore = async (junction_name, police_station, hour, weekday, month) => {
  const params = new URLSearchParams({ junction_name, police_station, hour: hour.toString(), weekday, month });
  const res = await fetch(`${API_BASE}/risk-score?${params}`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to fetch risk score");
  const text = await res.text();
  try { return JSON.parse(text); } catch { return { risk_score: text }; }
};

export const getForecast = async (hour, weekday, month) => {
  const params = new URLSearchParams({ hour: hour.toString(), weekday, month });
  const res = await fetch(`${API_BASE}/forecast?${params}`);
  if (!res.ok) throw new Error("Failed to fetch forecast");
  const text = await res.text();
  try { return JSON.parse(text); } catch { return text; }
};

export const getDeployment = async (police_station, weekday, month) => {
  const params = new URLSearchParams({ police_station, weekday, month });
  const res = await fetch(`${API_BASE}/deployment?${params}`);
  if (!res.ok) throw new Error("Failed to fetch deployment");
  const text = await res.text();
  try { return JSON.parse(text); } catch { return text; }
};

export const JUNCTIONS = [
  "Safina Plaza", "KR Market", "Elite Junction", "Central Street",
  "Shivajinagar Junction", "MG Road Junction", "Koramangala Junction",
  "Indiranagar Junction", "Whitefield Main", "Hebbal Flyover",
];

export const POLICE_STATIONS = [
  "Shivajinagar", "Cubbon Park", "Commercial Street", "Indiranagar",
  "Koramangala", "Whitefield", "Hebbal", "Rajajinagar", "Vijayanagar", "JP Nagar",
];

export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
