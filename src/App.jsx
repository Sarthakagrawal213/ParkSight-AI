import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Sidebar } from "./components/Sidebar.jsx";

import Home from "./pages/Home.jsx";
import RiskMap from "./pages/RiskMap.jsx";
import Forecast from "./pages/Forecast.jsx";
import Insights from "./pages/Insights.jsx";

const queryClient = new QueryClient();

function Layout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "hsl(222, 47%, 11%)",
      }}
    >
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <main
        style={{
          marginLeft: "256px",
          flex: 1,
          minWidth: 0,
          overflowX: "hidden",
        }}
      >
        {children}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/risk-map" component={RiskMap} />
        <Route path="/forecast" component={Forecast} />
        <Route path="/insights" component={Insights} />

        <Route>
          <div
            style={{
              padding: 40,
              textAlign: "center",
              color: "#94a3b8",
            }}
          >
            <h1
              style={{
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              404
            </h1>

            <p>Page not found.</p>
          </div>
        </Route>
      </Switch>
    </Layout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}