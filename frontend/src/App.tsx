import { useEffect, useState } from "react";
import "./App.css";

type ConnectionStatus = "connecting" | "connected" | "disconnected";

interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
  uptime: number;
}

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [status, setStatus] =
    useState<ConnectionStatus>("connecting");

  const [health, setHealth] =
    useState<HealthResponse | null>(null);

  useEffect(() => {
    async function checkConnection() {
      try {
        const response = await fetch(`${API_URL}/api/health`);

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data: HealthResponse = await response.json();

        setHealth(data);
        setStatus("connected");
      } catch {
        setStatus("disconnected");
      }
    }

    checkConnection();
  }, []);

  return (
    <main className="app">
      <div className="welcome-card">
        <span className="brand-label">
          YOUR CAREER. YOUR FUTURE.
        </span>

        <h1>CareerTrack</h1>

        <p className="description">
          Organize your applications, track your progress,
          and take control of your job search.
        </p>

        <div className="status-panel">
          <h2>System Status</h2>

          <div className="status-row">
            <span>Frontend</span>
            <span className="status connected">Online</span>
          </div>

          <div className="status-row">
            <span>Backend API</span>
            <span className={`status ${status}`}>
              {status}
            </span>
          </div>

          <div className="status-row">
            <span>Database</span>
            <span className="status pending">
              Pending setup
            </span>
          </div>

          {health && (
            <p className="health-message">
              Successfully connected to {health.service}.
            </p>
          )}
        </div>

        <footer>CareerTrack · Development Preview</footer>
      </div>
    </main>
  );
}

export default App;
