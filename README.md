# EventPulse 🌌
> **The ultimate discovery platform for local and global experiences.**

EventPulse is a premium, full-stack event discovery and orchestration platform. Built with a stunning dark-mode aesthetic, it allows users to seamlessly discover local and global experiences, while providing event organizers with powerful tools to host, manage, and track engagement.

---

## 🚀 Key Features

### 🎨 State-of-the-Art UI/UX
*   **Glassmorphism & Neon Design:** A bespoke dark theme featuring translucent glass cards, pulsating neon accents, and smooth gradient text.
*   **Micro-Animations:** Powered by Framer Motion, every interaction—from page transitions to hovering over event cards—feels alive and responsive.
*   **Frictionless Auto-Sync:** The profile system drops the "Save" button. Bio, name, and avatar updates are synchronized with the database automatically on `blur`, creating a seamless user journey.

### 🗺️ Geospatial Integration
*   **Interactive Map Pinning:** Organizers set exact venue locations by dropping pins on an interactive Leaflet map. Text-based locations (like City and Venue Name) are now **completely optional**!
*   **Proximity Discovery:** Real-time geospatial queries allow users to find events happening right in their neighborhood.

### 🖼️ High-Fidelity Media Pipeline
*   **Cloudinary Integration:** A robust, real-world media pipeline handles all image storage with automatic optimization.
*   **Heavy Payload Support:** Configured with 60s timeouts and 20MB limits to handle high-resolution, AI-generated event assets.

### 🔐 Role-Based Access Control
*   **Dual-Engine Authentication:** Secure JWT system with distinct attendee and organizer workflows.
*   **Organizer Dashboard:** Real-time tracking of total views, engagement metrics, and event lifecycle management.

### 🧹 Project Auditing & Optimization
*   **Lean Architecture:** Performed a massive audit to remove over 500MB of dead node_modules, unused starter assets (e.g., React/Vite logos, default CSS), and mock scripts.
*   **Production Ready:** Stripped all testing fallback logic, optimized Nginx routing for missing assets, and ensured a secure, strictly production-oriented environment.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, TailwindCSS, Framer Motion, Leaflet, Lucide Icons |
| **Backend** | Node.js, Express, Mongoose, Multer, JWT |
| **Database** | MongoDB Atlas (Cloud) |
| **Media** | Cloudinary |
| **Deployment** | Docker, Nginx, Docker Compose |

---

## 🐳 Docker Deployment (Recommended)

Run the entire stack seamlessly with a single command.

### Prerequisites
- Docker & Docker Compose installed.
- Valid credentials in `backend/.env`.

### Commands
```bash
# Build and launch the stack
docker-compose up --build

# Stop the containers
docker-compose down
```

*   **Frontend UI:** [http://localhost:8080](http://localhost:8080)
*   **Backend API:** [http://localhost:5000](http://localhost:5000)

---

## 💻 Manual Development Setup

### 1. Backend Service
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Service
```bash
cd frontend
npm install
npm run dev
```

*   **Dev URL:** [http://localhost:5173](http://localhost:5173)

---

## 👨‍💻 Author & Connect

**Kunal Chandel**  
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kc122307)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kunal-chandel123/)

---
© 2026 EventPulse Discovery Platform. Built for the future of experiences.
