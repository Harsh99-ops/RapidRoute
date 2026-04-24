import { createContext, useContext, useState, useCallback } from "react";
import { HOSPITALS_BASE } from "../data/hospitals";

// Initialize runtime hospital state from base data
const initHospitalState = () => {
  const state = {};
  HOSPITALS_BASE.forEach((h) => {
    state[h.id] = {
      erAvailable: Math.floor(h.baseCapacity * 0.6 + Math.random() * h.baseCapacity * 0.4),
      erTotal: h.baseCapacity,
      isOpen: true,
      waitMinutes: Math.floor(5 + Math.random() * 40),
      lastUpdated: new Date().toISOString(),
      incomingAmbulances: Math.floor(Math.random() * 4),
    };
  });
  return state;
};

const HospitalContext = createContext(null);

export function HospitalProvider({ children }) {
  const [hospitalState, setHospitalState] = useState(initHospitalState);

  const updateHospital = useCallback((hospitalId, updates) => {
    setHospitalState((prev) => ({
      ...prev,
      [hospitalId]: {
        ...prev[hospitalId],
        ...updates,
        lastUpdated: new Date().toISOString(),
      },
    }));
  }, []);

  const getHospital = useCallback(
    (id) => {
      const base = HOSPITALS_BASE.find((h) => h.id === id);
      if (!base) return null;
      return { ...base, ...hospitalState[id] };
    },
    [hospitalState]
  );

  const getAllHospitals = useCallback(() => {
    return HOSPITALS_BASE.map((h) => ({ ...h, ...hospitalState[h.id] }));
  }, [hospitalState]);

  // Notify hospital of incoming ambulance
  const notifyIncoming = useCallback((hospitalId) => {
    setHospitalState((prev) => ({
      ...prev,
      [hospitalId]: {
        ...prev[hospitalId],
        incomingAmbulances: (prev[hospitalId]?.incomingAmbulances || 0) + 1,
        lastUpdated: new Date().toISOString(),
      },
    }));
  }, []);

  return (
    <HospitalContext.Provider
      value={{ hospitalState, updateHospital, getHospital, getAllHospitals, notifyIncoming }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export const useHospitals = () => useContext(HospitalContext);
