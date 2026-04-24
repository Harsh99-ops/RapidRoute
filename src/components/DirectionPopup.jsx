import { useEffect } from "react";
import { buildGoogleMapsUrl } from "../utils/routing";

export default function DirectionPopup({ hospital, criticality, onConfirm, onCancel }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const mapsUrl = buildGoogleMapsUrl(hospital.lat, hospital.lng, hospital.name);

  const handleNavigate = () => {
    window.open(mapsUrl, "_blank");
    onConfirm(hospital);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px",
    }}>
      <div style={{
        background: "#0d0d0d",
        border: `2px solid ${criticality.color}`,
        borderRadius: "16px",
        padding: "32px",
        maxWidth: "480px",
        width: "100%",
        boxShadow: `0 0 60px ${criticality.color}40`,
        fontFamily: "'DM Sans', sans-serif",
        animation: "popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      }}>
        <style>{`
          @keyframes popIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          @keyframes pulse-ring {
            0% { transform: scale(0.8); opacity: 1; }
            100% { transform: scale(2); opacity: 0; }
          }
        `}</style>

        {/* Pulse indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
          <div style={{ position: "relative", width: "48px", height: "48px", flexShrink: 0 }}>
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              background: criticality.color, opacity: 0.3,
              animation: "pulse-ring 1.5s ease-out infinite",
            }} />
            <div style={{
              position: "absolute", inset: "8px", borderRadius: "50%",
              background: criticality.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px",
            }}>🚨</div>
          </div>
          <div>
            <div style={{ color: criticality.color, fontSize: "11px", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase" }}>
              DESTINATION LOCKED
            </div>
            <div style={{ color: "#fff", fontSize: "22px", fontWeight: 700, lineHeight: 1.2, marginTop: "2px" }}>
              {hospital.name}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
          gap: "10px", marginBottom: "24px",
        }}>
          {[
            { label: "Distance", value: `${hospital.distanceKm.toFixed(1)} km` },
            { label: "Drive Time", value: `~${hospital.driveMinutes} min` },
            { label: "ER Beds", value: `${hospital.erAvailable} open` },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: "#1a1a1a", borderRadius: "10px", padding: "12px",
              textAlign: "center",
            }}>
              <div style={{ color: "#888", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>
                {stat.label}
              </div>
              <div style={{ color: "#fff", fontSize: "18px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Address */}
        <div style={{
          background: "#1a1a1a", borderRadius: "10px", padding: "12px 16px",
          marginBottom: "24px", display: "flex", gap: "10px", alignItems: "flex-start",
        }}>
          <span style={{ fontSize: "16px", marginTop: "1px" }}>📍</span>
          <div>
            <div style={{ color: "#888", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "3px" }}>Address</div>
            <div style={{ color: "#ddd", fontSize: "13px", lineHeight: 1.5 }}>{hospital.address}</div>
            <div style={{ color: "#555", fontSize: "12px", marginTop: "4px" }}>📞 {hospital.phone}</div>
          </div>
        </div>

        {/* Criticality badge */}
        <div style={{
          background: criticality.bgColor, border: `1px solid ${criticality.color}40`,
          borderRadius: "8px", padding: "10px 16px", marginBottom: "24px",
          display: "flex", alignItems: "center", gap: "10px",
        }}>
          <span style={{ fontSize: "20px" }}>{criticality.icon}</span>
          <div>
            <div style={{ color: criticality.color, fontSize: "12px", fontWeight: 700 }}>{criticality.label}</div>
            <div style={{ color: "#aaa", fontSize: "11px" }}>Patient must arrive within {criticality.maxMinutes} min</div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={onCancel} style={{
            flex: 1, padding: "14px", borderRadius: "10px",
            background: "transparent", border: "1px solid #333",
            color: "#888", fontSize: "14px", fontWeight: 600,
            cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            transition: "all 0.2s",
          }}
            onMouseOver={e => e.target.style.borderColor = "#555"}
            onMouseOut={e => e.target.style.borderColor = "#333"}
          >
            ← Back
          </button>
          <button onClick={handleNavigate} style={{
            flex: 2, padding: "14px", borderRadius: "10px",
            background: criticality.color,
            border: "none", color: "#000", fontSize: "15px",
            fontWeight: 800, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: "0.5px",
            boxShadow: `0 4px 20px ${criticality.color}60`,
            transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
          }}
            onMouseOver={e => e.target.style.transform = "scale(1.02)"}
            onMouseOut={e => e.target.style.transform = "scale(1)"}
          >
            🗺️ OPEN IN GOOGLE MAPS
          </button>
        </div>
      </div>
    </div>
  );
}
