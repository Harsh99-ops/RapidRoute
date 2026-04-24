import { useState } from "react";
import { HospitalProvider } from "./hooks/useHospitalState";
import DriverView from "./components/DriverView";
import HospitalView from "./components/HospitalView";

export default function App() {
  const [mode, setMode] = useState("driver"); // driver | hospital

  return (
    <HospitalProvider>
      <div style={{
        minHeight: "100vh",
        background: "#080808",
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        {/* Top nav */}
        <div style={{
          position: "sticky", top: 0, zIndex: 100,
          background: "#080808",
          borderBottom: "1px solid #1a1a1a",
          padding: "0 20px",
        }}>
          <div style={{
            maxWidth: "700px", margin: "0 auto",
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            height: "60px",
          }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "32px", height: "32px", background: "#FF1744",
                borderRadius: "8px", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: "18px",
              }}>🚑</div>
              <div>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "22px", lineHeight: 1,
                  color: "#fff", letterSpacing: "1px",
                }}>
                  RAPID<span style={{ color: "#FF1744" }}>ROUTE</span>
                </div>
                <div style={{ color: "#444", fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase" }}>
                  Emergency Navigator
                </div>
              </div>
            </div>

            {/* Mode toggle */}
            <div style={{
              display: "flex", gap: "4px",
              background: "#111", borderRadius: "10px", padding: "4px",
              border: "1px solid #1e1e1e",
            }}>
              <ModeBtn
                active={mode === "driver"}
                onClick={() => setMode("driver")}
                color="#FF1744"
                label="🚑 Driver"
              />
              <ModeBtn
                active={mode === "hospital"}
                onClick={() => setMode("hospital")}
                color="#00C853"
                label="🏥 Hospital"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ paddingTop: "20px", paddingBottom: "40px" }}>
          {mode === "driver" ? <DriverView /> : <HospitalView />}
        </div>

        {/* Footer */}
        <div style={{
          borderTop: "1px solid #111", padding: "20px",
          textAlign: "center", color: "#333", fontSize: "11px",
          letterSpacing: "0.5px",
        }}>
          RAPIDROUTE · Real-time ER routing for emergency responders · Data updates live
        </div>
      </div>
    </HospitalProvider>
  );
}

function ModeBtn({ active, onClick, color, label }) {
  return (
    <button onClick={onClick} style={{
      padding: "7px 16px", borderRadius: "7px",
      background: active ? color : "transparent",
      border: "none",
      color: active ? "#000" : "#555",
      fontSize: "12px", fontWeight: 700,
      cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
      transition: "all 0.2s", letterSpacing: "0.3px",
    }}>
      {label}
    </button>
  );
}
