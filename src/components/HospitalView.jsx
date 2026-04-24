import { useState } from "react";
import { HOSPITALS_BASE } from "../data/hospitals";
import { useHospitals } from "../hooks/useHospitalState";
import { getCapacityLabel } from "../utils/routing";

const CITIES = [...new Set(HOSPITALS_BASE.map((h) => h.city))];

export default function HospitalView() {
  const { hospitalState, updateHospital } = useHospitals();
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editValues, setEditValues] = useState({});
  const [saved, setSaved] = useState(false);

  const hospitals = HOSPITALS_BASE.filter((h) => h.city === selectedCity).map((h) => ({
    ...h,
    ...hospitalState[h.id],
  }));

  const openEdit = (hospital) => {
    setSelectedHospital(hospital);
    setEditValues({
      erAvailable: hospital.erAvailable,
      isOpen: hospital.isOpen,
      waitMinutes: hospital.waitMinutes,
    });
    setEditMode(true);
    setSaved(false);
  };

  const saveEdit = () => {
    updateHospital(selectedHospital.id, {
      erAvailable: Number(editValues.erAvailable),
      isOpen: editValues.isOpen,
      waitMinutes: Number(editValues.waitMinutes),
    });
    setSaved(true);
    setTimeout(() => {
      setEditMode(false);
      setSelectedHospital(null);
    }, 1200);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px 16px", fontFamily: "'DM Sans', sans-serif" }}>

      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <div style={{ color: "#00C853", fontSize: "11px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase" }}>
          🏥 HOSPITAL MODE
        </div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "#fff", lineHeight: 1 }}>
          ER DASHBOARD
        </div>
        <div style={{ color: "#555", fontSize: "12px", marginTop: "4px" }}>
          Update your ER availability so ambulance drivers can route to you accurately.
        </div>
      </div>

      {/* City filter */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
        {CITIES.map((city) => (
          <button key={city} onClick={() => setSelectedCity(city)} style={{
            background: selectedCity === city ? "#00C853" : "#0d0d0d",
            border: `1px solid ${selectedCity === city ? "#00C853" : "#1e1e1e"}`,
            borderRadius: "20px", padding: "6px 14px",
            color: selectedCity === city ? "#000" : "#666",
            fontSize: "12px", fontWeight: 600, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
          }}>
            {city}
          </button>
        ))}
      </div>

      {/* Hospital list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {hospitals.map((hospital) => {
          const cap = getCapacityLabel(hospital.erAvailable / hospital.erTotal);
          const lastUpdated = hospital.lastUpdated
            ? new Date(hospital.lastUpdated).toLocaleTimeString()
            : "--";

          return (
            <div key={hospital.id} style={{
              background: "#0d0d0d", border: "1.5px solid #1e1e1e",
              borderRadius: "14px", padding: "18px 20px",
              transition: "border 0.2s",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                {/* Status dot */}
                <div style={{
                  width: "10px", height: "10px", borderRadius: "50%",
                  background: hospital.isOpen ? "#00C853" : "#FF1744",
                  marginTop: "6px", flexShrink: 0,
                  boxShadow: hospital.isOpen ? "0 0 8px #00C85360" : "0 0 8px #FF174460",
                }} />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: "#fff", fontSize: "15px", fontWeight: 700, marginBottom: "2px" }}>
                    {hospital.name}
                  </div>
                  <div style={{ color: "#444", fontSize: "11px", marginBottom: "12px" }}>
                    {hospital.isOpen ? "ER OPEN" : "ER CLOSED"} · Updated {lastUpdated}
                  </div>

                  {/* Stats row */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "12px" }}>
                    <StatBox
                      label="ER Beds Free"
                      value={`${hospital.erAvailable} / ${hospital.erTotal}`}
                      valueColor={cap.color}
                    />
                    <StatBox
                      label="Wait Time"
                      value={`${hospital.waitMinutes} min`}
                      valueColor="#FFD600"
                    />
                    <StatBox
                      label="Incoming"
                      value={`${hospital.incomingAmbulances} amb.`}
                      valueColor={hospital.incomingAmbulances > 2 ? "#FF6D00" : "#aaa"}
                    />
                  </div>

                  {/* Capacity bar */}
                  <div style={{ marginBottom: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <span style={{ color: "#555", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>ER Capacity</span>
                      <span style={{ color: cap.color, fontSize: "10px", fontWeight: 700 }}>{cap.label}</span>
                    </div>
                    <div style={{ height: "4px", background: "#1a1a1a", borderRadius: "2px" }}>
                      <div style={{
                        height: "100%", borderRadius: "2px",
                        width: `${(hospital.erAvailable / hospital.erTotal) * 100}%`,
                        background: cap.color, transition: "width 0.5s",
                      }} />
                    </div>
                  </div>

                  <button onClick={() => openEdit(hospital)} style={{
                    background: "transparent", border: "1px solid #00C85340",
                    borderRadius: "8px", padding: "8px 16px",
                    color: "#00C853", fontSize: "12px", fontWeight: 700,
                    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                    letterSpacing: "0.5px", transition: "all 0.15s",
                  }}
                    onMouseOver={e => { e.currentTarget.style.background = "#00C85315"; e.currentTarget.style.borderColor = "#00C853"; }}
                    onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "#00C85340"; }}
                  >
                    ✏️ UPDATE AVAILABILITY
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      {editMode && selectedHospital && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px",
        }}>
          <div style={{
            background: "#0d0d0d", border: "1.5px solid #00C85360",
            borderRadius: "16px", padding: "32px",
            maxWidth: "420px", width: "100%",
            boxShadow: "0 0 60px #00C85320",
            animation: "popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          }}>
            <style>{`@keyframes popIn { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>

            <div style={{ color: "#00C853", fontSize: "11px", fontWeight: 700, letterSpacing: "2px", marginBottom: "6px" }}>
              UPDATE STATUS
            </div>
            <div style={{ color: "#fff", fontSize: "20px", fontWeight: 700, marginBottom: "24px" }}>
              {selectedHospital.name}
            </div>

            {saved ? (
              <div style={{
                textAlign: "center", padding: "24px",
                color: "#00C853", fontSize: "16px", fontWeight: 700,
              }}>
                ✅ Saved! Drivers will see updated info immediately.
              </div>
            ) : (
              <>
                <FormField label="ER Beds Available">
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button onClick={() => setEditValues(v => ({ ...v, erAvailable: Math.max(0, v.erAvailable - 1) }))}
                      style={stepBtn}>−</button>
                    <div style={{
                      flex: 1, textAlign: "center",
                      fontFamily: "'JetBrains Mono', monospace",
                      color: "#fff", fontSize: "28px", fontWeight: 700,
                    }}>
                      {editValues.erAvailable}
                    </div>
                    <button onClick={() => setEditValues(v => ({ ...v, erAvailable: Math.min(selectedHospital.erTotal, v.erAvailable + 1) }))}
                      style={stepBtn}>+</button>
                  </div>
                  <div style={{ color: "#444", fontSize: "11px", textAlign: "center", marginTop: "6px" }}>
                    of {selectedHospital.erTotal} total ER beds
                  </div>
                </FormField>

                <FormField label="Average Wait Time (minutes)">
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button onClick={() => setEditValues(v => ({ ...v, waitMinutes: Math.max(0, v.waitMinutes - 5) }))}
                      style={stepBtn}>−</button>
                    <div style={{
                      flex: 1, textAlign: "center",
                      fontFamily: "'JetBrains Mono', monospace",
                      color: "#FFD600", fontSize: "28px", fontWeight: 700,
                    }}>
                      {editValues.waitMinutes}
                    </div>
                    <button onClick={() => setEditValues(v => ({ ...v, waitMinutes: v.waitMinutes + 5 }))}
                      style={stepBtn}>+</button>
                  </div>
                </FormField>

                <FormField label="ER Status">
                  <div style={{ display: "flex", gap: "10px" }}>
                    {[true, false].map((val) => (
                      <button key={String(val)} onClick={() => setEditValues(v => ({ ...v, isOpen: val }))} style={{
                        flex: 1, padding: "12px",
                        borderRadius: "10px",
                        background: editValues.isOpen === val
                          ? (val ? "#00C853" : "#FF1744")
                          : "#1a1a1a",
                        border: "none",
                        color: editValues.isOpen === val ? "#000" : "#555",
                        fontSize: "13px", fontWeight: 700,
                        cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                        transition: "all 0.15s",
                      }}>
                        {val ? "🟢 OPEN" : "🔴 CLOSED"}
                      </button>
                    ))}
                  </div>
                </FormField>

                <div style={{ display: "flex", gap: "10px", marginTop: "24px" }}>
                  <button onClick={() => setEditMode(false)} style={{
                    flex: 1, padding: "14px", borderRadius: "10px",
                    background: "transparent", border: "1px solid #333",
                    color: "#666", fontSize: "13px", fontWeight: 600,
                    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  }}>
                    Cancel
                  </button>
                  <button onClick={saveEdit} style={{
                    flex: 2, padding: "14px", borderRadius: "10px",
                    background: "#00C853", border: "none",
                    color: "#000", fontSize: "14px", fontWeight: 800,
                    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                    letterSpacing: "0.5px",
                  }}>
                    SAVE & PUBLISH
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatBox({ label, value, valueColor }) {
  return (
    <div style={{ background: "#1a1a1a", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
      <div style={{ color: "#444", fontSize: "9px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ color: valueColor || "#fff", fontSize: "16px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
        {value}
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ color: "#666", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "10px" }}>
        {label}
      </div>
      {children}
    </div>
  );
}

const stepBtn = {
  width: "40px", height: "40px", borderRadius: "8px",
  background: "#1a1a1a", border: "1px solid #2a2a2a",
  color: "#fff", fontSize: "20px", cursor: "pointer",
  display: "flex", alignItems: "center", justifyContent: "center",
  fontFamily: "'DM Sans', sans-serif", flexShrink: 0,
};
