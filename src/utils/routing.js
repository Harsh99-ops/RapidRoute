// Haversine distance in km
export function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Estimate drive time in minutes (avg 40 km/h in city)
export function estimateDriveMinutes(distanceKm, avgSpeedKmh = 40) {
  return (distanceKm / avgSpeedKmh) * 60;
}

// Score a hospital for a given patient situation
// Returns a score 0-100 (higher = better match)
export function scoreHospital(hospital, driverLat, driverLng, criticality) {
  if (!hospital.isOpen) return -1;
  if (hospital.erAvailable <= 0) return -1;

  const dist = getDistanceKm(driverLat, driverLng, hospital.lat, hospital.lng);
  const driveMin = estimateDriveMinutes(dist);

  // For RED patients, if drive time > maxMinutes, heavily penalize
  const timeLeft = criticality.maxMinutes;
  if (driveMin > timeLeft * 1.2) return -1; // can't make it in time

  // Capability check — does hospital support required capabilities?
  const hasCapability = criticality.requiredCapabilities.some((cap) =>
    hospital.capabilities.includes(cap)
  );
  if (!hasCapability && criticality.id === "red") return -1;

  // Capacity score (0-40): more available = better
  const capacityRatio = hospital.erAvailable / hospital.erTotal;
  const capacityScore = capacityRatio * 40;

  // Distance score (0-40): closer = better, max 50km range
  const distScore = Math.max(0, 40 - (dist / 50) * 40);

  // Trauma center bonus (0-10)
  const traumaBonus = hospital.traumaCenter ? 10 : 0;

  // Capability match bonus (0-10)
  const capBonus = hasCapability ? 10 : 0;

  // Wait time penalty
  const waitPenalty = Math.min(hospital.waitMinutes / 2, 10);

  // Incoming ambulance penalty
  const incomingPenalty = hospital.incomingAmbulances * 2;

  const total = capacityScore + distScore + traumaBonus + capBonus - waitPenalty - incomingPenalty;

  return {
    score: Math.max(0, Math.round(total)),
    distanceKm: dist,
    driveMinutes: Math.round(driveMin),
    capacityRatio,
    hasCapability,
  };
}

// Rank all hospitals and return top N
export function rankHospitals(hospitals, driverLat, driverLng, criticality, topN = 5) {
  const scored = hospitals
    .map((h) => {
      const result = scoreHospital(h, driverLat, driverLng, criticality);
      if (result === -1) return null;
      return { ...h, ...result };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, topN);
}

export function getCapacityLabel(ratio) {
  if (ratio > 0.6) return { label: "Available", color: "#00C853" };
  if (ratio > 0.3) return { label: "Moderate", color: "#FFD600" };
  if (ratio > 0) return { label: "Limited", color: "#FF6D00" };
  return { label: "Full", color: "#FF1744" };
}

export function buildGoogleMapsUrl(destLat, destLng, destName) {
  return `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}&destination_place_name=${encodeURIComponent(destName)}&travelmode=driving`;
}
