import { useState, useEffect } from "react";
import { CRITICALITY_LEVELS } from "../data/hospitals";
import { rankHospitals } from "../utils/routing";
import { useHospitals } from "../hooks/useHospitalState";
import HospitalCard from "./HospitalCard";
import DirectionPopup from "./DirectionPopup";

const CITIES = [
  { label: "Noida", lat: 28.5355, lng: 77.391 },
  { label: "New Delhi", lat: 28.6139, lng: 77.209 },
  { label: "Gurugram", lat: 28.4595, lng: 77.0266 },
  { label: "Mumbai", lat: 19.076, lng: 72.8777 },
  { label: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { label: "Chennai", lat: 13.0827, lng: 80.2707 },
  { label: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { label: "Kolkata", lat: 22.5726, lng: 88.3639 },
];

export default function DriverView() {
  const { getAllHospitals, notifyIncoming } = useHospitals();
  const [step, setStep] = useState("location"); // location | criticality | results
  const [driverLocation, setDriverLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [criticality, setCriticality] = useState(null);
  const [rankedHospitals, setRankedHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [dispatchSent, setDispatchSent] = useState(false);

  const detectLocation = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      alert("Geolocation not supported. Please select a city manually.");
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDriverLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: "Current Location" });
        setLocating(false);
        setStep("criticality");
      },
      () => {
        alert("Could not detect location. Please select a city manually.");
        setLocating(false);
      },
      { timeout: 8000 }
    );
  };

  const selectCity = (city) => {
    setDriverLocation({ lat: city.lat, lng: city.lng, label: city.label });
    setStep("criticality");
  };

  const selectCriticality = (level) => {
    setCriticality(level);
    const all = getAllHospitals();
    const ranked = rankHospitals(all, driverLocation.lat, driverLocation.lng, level, 6);
    setRankedHospitals(ranked);
    setStep("results");
  };

  const handleHospitalSelect = (hospital) => {
    setSelectedHospital(hospital);
  };

  const handleConfirmDispatch = (hospital) => {
    notifyIncoming(hospital.id);
    setDispatchSent(true);
    setSelectedHospital(null);
  };

  const reset = () => {
    setStep("location");
    setDriverLocation(null);
    setCriticality(null);
    setRankedHospitals([]);
    setSelectedHospital(null);
    setDispatchSent(false);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px 16px", fontFamily: "'DM Sans', sans-serif" }}>

      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ color: "#FF1744", fontSize: "11px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase" }}>
              🚑 DRIVER MODE
            </div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "#fff", lineHeight: 1 }}>
              FIND ER NOW
            </div>
          </div>
          {step !== "location" && (
            <button onClick={reset} style={{
              background: "#1a1a1a", border: "1px solid #333", color: "#888",
              borderRadius: "8px", padding: "8px 14px", cursor: "pointer",
              fontSize: "12px", fontFamily: "'DM Sans', sans-serif",
            }}>
              ↺ Reset
            </button>
          )}
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", gap: "6px", marginTop: "16px" }}>
          {["location", "criticality", "results"].map((s, i) => (
            <div key={s} style={{
              flex: 1, height: "3px", borderRadius: "2px",
              background: ["location", "criticality", "results"].indexOf(step) >= i ? "#FF1744" : "#1e1e1e",
              transition: "background 0.3s",
            }} />
          ))}
        </div>
      </div>

      {dispatchSent && (
        <div style={{
          background: "#00C85310", border: "1px solid #00C85340",
          borderRadius: "10px", padding: "14px 18px",
          color: "#00C853", fontSize: "13px", fontWeight: 600,
          marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center",
        }}>
          ✅ Hospital notified of your incoming patient. Navigate using Google Maps.
        </div>
      )}

      {/* STEP 1: Location */}
      {step === "location" && (
        <div style={{ animation: "fadeUp 0.4s ease" }}>
          <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`}</style>
          <SectionLabel>Step 1 — Your Location</SectionLabel>

          <button onClick={detectLocation} disabled={locating} style={{
            width: "100%", padding: "18px", borderRadius: "12px",
            background: locating ? "#1a1a1a" : "#FF1744",
            border: "none", color: locating ? "#555" : "#fff",
            fontSize: "15px", fontWeight: 700, cursor: locating ? "wait" : "pointer",
            fontFamily: "'DM Sans', sans-serif", marginBottom: "16px",
            letterSpacing: "0.5px", transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
          }}>
            {locating ? "⏳ Detecting..." : "📍 USE MY CURRENT LOCATION"}
          </button>

          <div style={{ color: "#444", textAlign: "center", fontSize: "12px", marginBottom: "16px" }}>
            — or select your city —
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {CITIES.map((city) => (
              <button key={city.label} onClick={() => selectCity(city)} style={{
                background: "#0d0d0d", border: "1px solid #1e1e1e",
                borderRadius: "10px", padding: "14px",
                color: "#ccc", fontSize: "13px", fontWeight: 600,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.15s", textAlign: "left",
              }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "#FF1744"; e.currentTarget.style.color = "#fff"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "#1e1e1e"; e.currentTarget.style.color = "#ccc"; }}
              >
                📍 {city.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Criticality */}
      {step === "criticality" && (
        <div style={{ animation: "fadeUp 0.4s ease" }}>
          <div style={{
            background: "#0d0d0d", border: "1px solid #1e1e1e",
            borderRadius: "10px", padding: "12px 16px",
            marginBottom: "20px", display: "flex", gap: "8px", alignItems: "center",
          }}>
            <span style={{ fontSize: "16px" }}>📍</span>
            <div>
              <div style={{ color: "#555", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>Location</div>
              <div style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{driverLocation.label}</div>
            </div>
          </div>

          <SectionLabel>Step 2 — Patient Criticality</SectionLabel>
          <p style={{ color: "#666", fontSize: "12px", marginBottom: "16px", marginTop: "-8px" }}>
            Select the triage category for your patient. This determines which hospitals are suitable.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {CRITICALITY_LEVELS.map((level) => (
              <button key={level.id} onClick={() => selectCriticality(level)} style={{
                background: "#0d0d0d",
                border: `1.5px solid ${level.color}40`,
                borderRadius: "12px", padding: "16px 20px",
                cursor: "pointer", textAlign: "left",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}
                onMouseOver={e => {
                  e.currentTarget.style.borderColor = level.color;
                  e.currentTarget.style.background = level.bgColor;
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseOut={e => {
                  e.currentTarget.style.borderColor = `${level.color}40`;
                  e.currentTarget.style.background = "#0d0d0d";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "24px" }}>{level.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: level.color, fontWeight: 700, fontSize: "14px", marginBottom: "3px" }}>
                      {level.label}
                    </div>
                    <div style={{ color: "#666", fontSize: "11px", lineHeight: 1.5 }}>
                      {level.description}
                    </div>
                  </div>
                  <div style={{
                    background: `${level.color}20`, border: `1px solid ${level.color}40`,
                    borderRadius: "6px", padding: "4px 8px",
                    color: level.color, fontSize: "10px", fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}>
                    ≤{level.maxMinutes} min
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: Results */}
      {step === "results" && (
        <div style={{ animation: "fadeUp 0.4s ease" }}>
          {/* Summary bar */}
          <div style={{
            background: "#0d0d0d", border: `1px solid ${criticality.color}30`,
            borderRadius: "10px", padding: "12px 16px",
            marginBottom: "20px", display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap",
          }}>
            <div>
              <div style={{ color: "#555", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>Location</div>
              <div style={{ color: "#fff", fontSize: "12px", fontWeight: 600 }}>{driverLocation.label}</div>
            </div>
            <div style={{ color: "#333" }}>|</div>
            <div>
              <div style={{ color: "#555", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>Triage</div>
              <div style={{ color: criticality.color, fontSize: "12px", fontWeight: 700 }}>{criticality.label}</div>
            </div>
            <button onClick={() => setStep("criticality")} style={{
              marginLeft: "auto", background: "transparent",
              border: "1px solid #333", color: "#888",
              borderRadius: "6px", padding: "4px 10px",
              cursor: "pointer", fontSize: "11px",
              fontFamily: "'DM Sans', sans-serif",
            }}>Change</button>
          </div>

          <SectionLabel>
            {rankedHospitals.length > 0
              ? `${rankedHospitals.length} Hospitals Ranked`
              : "No Suitable Hospitals Found"}
          </SectionLabel>

          {rankedHospitals.length === 0 ? (
            <div style={{
              background: "#FF174410", border: "1px solid #FF174430",
              borderRadius: "12px", padding: "24px",
              color: "#FF1744", textAlign: "center",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>⚠️</div>
              <div style={{ fontWeight: 700, marginBottom: "6px" }}>No hospitals available</div>
              <div style={{ fontSize: "12px", color: "#FF174480" }}>
                All nearby hospitals are full or too far for this criticality level.
                Call 112 immediately.
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {rankedHospitals.map((h, i) => (
                <HospitalCard
                  key={h.id}
                  hospital={h}
                  rank={i + 1}
                  criticality={criticality}
                  isTop={i === 0}
                  onSelect={handleHospitalSelect}
                />
              ))}
            </div>
          )}

          <div style={{
            marginTop: "20px", padding: "14px",
            background: "#0d0d0d", borderRadius: "10px",
            color: "#444", fontSize: "11px", lineHeight: 1.6,
            textAlign: "center",
          }}>
            Scores based on distance, ER capacity, wait times & capability match.
            Tap any hospital to open Google Maps navigation.
          </div>
        </div>
      )}

      {/* Direction Popup */}
      {selectedHospital && (
        <DirectionPopup
          hospital={selectedHospital}
          criticality={criticality}
          onConfirm={handleConfirmDispatch}
          onCancel={() => setSelectedHospital(null)}
        />
      )}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      color: "#fff", fontSize: "16px", fontWeight: 700,
      marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px",
    }}>
      <div style={{ width: "3px", height: "16px", background: "#FF1744", borderRadius: "2px" }} />
      {children}
    </div>
  );
}
