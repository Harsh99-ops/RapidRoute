# 🚑 RapidRoute — Emergency Hospital Navigator

**A real-time ER routing web app for ambulance drivers and hospital staff.**

Built for the ambulance driver who needs to know — _right now_ — which hospital has ER beds open, can handle the patient's condition, and is reachable within the patient's survival window.

---

## 🎯 What It Does

### For Ambulance Drivers
1. **Set your location** — detect via GPS or pick your city
2. **Select patient criticality** — 4 triage levels (RED/ORANGE/YELLOW/GREEN), each with time limits and capability requirements
3. **See ranked hospitals** — scored by distance, ER availability, wait time, trauma capability & incoming load
4. **Tap to navigate** — opens Google Maps with turn-by-turn directions instantly

### For Hospital Staff
- Switch to **Hospital Mode** to update your ER in real time:
  - How many ER beds are currently available
  - Current average wait time
  - Open/Closed status
- Changes are **instantly reflected** in what drivers see

---

## 🧠 The Scoring Algorithm

Each hospital gets a score (0–100) computed from:

| Factor | Weight |
|--------|--------|
| ER bed availability ratio | up to 40 pts |
| Proximity (distance) | up to 40 pts |
| Trauma center designation | +10 pts |
| Capability match (cardiac/neuro/burn etc.) | +10 pts |
| Wait time penalty | −up to 10 pts |
| Incoming ambulances penalty | −2 pts each |

**Hard filters applied first:**
- Hospital must be open
- Must have ≥1 ER bed available  
- Drive time must be ≤ 120% of patient's time window
- RED cases require trauma/cardiac/neuro capability

---

## 🏥 Triage Levels

| Level | Color | Description | Max Time |
|-------|-------|-------------|----------|
| RED | 🔴 | Life-threatening — cardiac arrest, airway compromise, severe hemorrhage | 10 min |
| ORANGE | 🟠 | Serious — fractures, chest pain, altered consciousness | 30 min |
| YELLOW | 🟡 | Delayed — minor wounds, stable vitals | 60 min |
| GREEN | 🟢 | Minor — walking wounded, can wait | 120 min |

---

## 🗺️ Real Hospitals Included

Covers **real hospitals** across major Indian cities:
- **Delhi NCR**: AIIMS, Safdarjung, GTB, LNJP, Fortis, Apollo, Max, Jaypee, Kailash, Metro
- **Gurugram**: Medanta, Artemis, Fortis FMRI
- **Mumbai**: KEM, Bombay Hospital, Lilavati, Hinduja
- **Bangalore**: Victoria, Manipal, Fortis Cunningham
- **Chennai**: Stanley Govt Hospital, Apollo
- **Hyderabad**: Osmania General, Yashoda
- **Kolkata**: SSKM, Apollo Gleneagles

---

## 🚀 Running Locally

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/rapidroute.git
cd rapidroute

# Install
npm install

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Tech Stack

- **React 18** + Vite
- **No backend required** — state is shared in-memory (React Context)
- **Google Maps** via deep-link URL (no API key needed for navigation)
- **Haversine formula** for accurate distance calculation
- Pure CSS animations, zero UI libraries

---

## 📁 Project Structure

```
src/
├── data/
│   └── hospitals.js        # All hospital data + triage level definitions
├── hooks/
│   └── useHospitalState.jsx # Global hospital state (React Context)
├── utils/
│   └── routing.js          # Scoring algorithm, distance calc, Maps URL builder
├── components/
│   ├── DriverView.jsx       # Ambulance driver interface (3-step flow)
│   ├── HospitalView.jsx     # Hospital staff dashboard
│   ├── HospitalCard.jsx     # Individual hospital result card
│   └── DirectionPopup.jsx   # Navigation confirmation modal
├── App.jsx                  # Root + mode switcher
└── main.jsx                 # Entry point
```

---

## 🔮 Future Improvements

- [ ] Real backend (Firebase/Supabase) for persistent hospital state
- [ ] Push notifications to hospital when ambulance is en route
- [ ] WebSocket for live updates across devices
- [ ] Google Maps JavaScript API for in-app map view
- [ ] Multi-language support (Hindi, Tamil, Bengali etc.)
- [ ] Driver history / dispatch log
- [ ] Integration with 108/112 emergency dispatch systems

---

## 📄 License

MIT — use freely, save lives.

---

> Built as a hackathon project to demonstrate how real-time data routing can improve emergency medical response times.
