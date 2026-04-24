import { getCapacityLabel } from "../utils/routing";

export default function HospitalCard({ hospital, rank, criticality, onSelect, isTop }) {
  const cap = getCapacityLabel(hospital.capacityRatio);
  const scoreColor = hospital.score >= 60 ? "#00C853" : hospital.score >= 35 ? "#FFD600" : "#FF6D00";

  return (
    <div
      onClick={() => onSelect(hospital)}
      style={{
        background: isTop ? "#111" : "#0d0d0d",
        border: isTop ? `1.5px solid ${criticality.color}60` : "1.5px solid #1e1e1e",
        borderRadius: "14px",
        padding: "18px 20px",
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseOver={e => {
        e.currentTarget.style.border = `1.5px solid ${criticality.color}`;
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = `0 8px 30px ${criticality.color}20`;
      }}
      onMouseOut={e => {
        e.currentTarget.style.border = isTop ? `1.5px solid ${criticality.color}60` : "1.5px solid #1e1e1e";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {isTop && (
        <div style={{
          position: "absolute", top: 0, right: 0,
          background: criticality.color, color: "#000",
          fontSize: "9px", fontWeight: 800, letterSpacing: "1.5px",
          padding: "4px 12px", borderBottomLeftRadius: "10px",
        }}>
          BEST MATCH
        </div>
      )}

      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
        {/* Rank badge */}
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: isTop ? criticality.color : "#1e1e1e",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "18px", color: isTop ? "#000" : "#555",
          marginTop: "2px",
        }}>
          {rank}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Name row */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px", flexWrap: "wrap" }}>
            <div style={{ color: "#fff", fontSize: "15px", fontWeight: 700, lineHeight: 1.2 }}>
              {hospital.name}
            </div>
            {hospital.traumaCenter && (
              <span style={{
                background: "#FF174420", border: "1px solid #FF174440",
                color: "#FF1744", fontSize: "9px", fontWeight: 700,
                letterSpacing: "1px", padding: "2px 6px", borderRadius: "4px",
              }}>TRAUMA</span>
            )}
          </div>

          <div style={{ color: "#555", fontSize: "11px", marginBottom: "12px" }}>
            📍 {hospital.city} · {hospital.address.split(",").slice(-3, -1).join(",").trim()}
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <StatPill icon="📏" value={`${hospital.distanceKm.toFixed(1)} km`} />
            <StatPill icon="⏱️" value={`~${hospital.driveMinutes} min drive`} />
            <StatPill icon="🛏️" value={`${hospital.erAvailable} ER beds`} color={cap.color} />
            <StatPill icon="⏳" value={`${hospital.waitMinutes} min wait`} />
            {hospital.incomingAmbulances > 0 && (
              <StatPill icon="🚑" value={`${hospital.incomingAmbulances} incoming`} color="#FF6D00" />
            )}
          </div>
        </div>

        {/* Score */}
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          flexShrink: 0,
        }}>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "32px", color: scoreColor, lineHeight: 1,
          }}>
            {hospital.score}
          </div>
          <div style={{ color: "#444", fontSize: "9px", letterSpacing: "1px" }}>SCORE</div>
        </div>
      </div>

      {/* Capability tags */}
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #1a1a1a" }}>
        {hospital.capabilities.map((cap) => (
          <span key={cap} style={{
            background: "#1a1a1a", color: "#666",
            fontSize: "10px", padding: "3px 8px", borderRadius: "4px",
            textTransform: "uppercase", letterSpacing: "0.5px",
          }}>
            {cap}
          </span>
        ))}
      </div>

      {/* Navigate CTA */}
      <div style={{
        marginTop: "12px", textAlign: "right",
        color: criticality.color, fontSize: "12px", fontWeight: 700,
        letterSpacing: "0.5px",
      }}>
        TAP TO NAVIGATE →
      </div>
    </div>
  );
}

function StatPill({ icon, value, color }) {
  return (
    <span style={{
      background: "#1a1a1a", borderRadius: "6px",
      padding: "4px 10px", fontSize: "11px",
      color: color || "#aaa", display: "flex", alignItems: "center", gap: "4px",
    }}>
      {icon} {value}
    </span>
  );
}
