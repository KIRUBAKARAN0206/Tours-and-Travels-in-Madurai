# Tours and Travels in Madurai — Full-Stack Web Application

Full-stack Cab Booking, Outstation Tour Packages, Live Fare Estimator, Booking Tracker, and Dispatch Admin Portal built with **React + Vite + Tailwind CSS** (Frontend) and **Node.js + Express + SQLite** (Backend).

## Project Structure

```
Tours & Travels in Madurai/
├── backend/                  # Express API + Node 24 built-in SQLite (node:sqlite)
│   ├── .env                  # PORT, ADMIN_KEY, DB_PATH, business contact config
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── db/database.js    # SQLite schema & auto-seeded Madurai fleet/routes/packages/reviews
│       ├── routes/
│       │   ├── publicRoutes.js  # Catalog, Fare Estimator, Bookings, Tracker, Enquiries, Reviews
│       │   └── adminRoutes.js   # Admin login, stats, booking dispatch, enquiry & tariff updates
│       └── server.js
├── frontend/                 # Editable React + Vite + Tailwind CSS app
│   ├── public/images/        # Hero photos, car cut-outs, and brand logos
│   ├── index.html
│   ├── vite.config.js        # Proxies /api -> http://localhost:5000
│   └── src/
│       ├── components/       # Navbar (EN/தமிழ்), Footer, HeroSection, FareEstimator, FloatingActions
│       ├── pages/            # Home, About, Routes, Vehicles, Packages, Book, Track, Contact, Admin
│       ├── data/constants.js
│       └── services/api.js
├── madurai-tours-travels/    # Original standalone static archive (kept intact)
└── package.json              # Root scripts to run both frontend & backend together
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```
2. **Run both Frontend & Backend in development:**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api/health`
3. **Production Build & Single-Server Run:**
   ```bash
   npm run build
   npm start
   ```

## Key API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | API health check |
| `GET` | `/api/catalog` | Vehicles, routes, packages, reviews & business info |
| `POST` | `/api/estimate-fare` | Itemized fare calculator (Round Trip, One-Way, Local, Airport, Day Rental) |
| `POST` | `/api/bookings` | Creates booking in SQLite, returns `#MBT-XXXX` ID & WhatsApp link |
| `GET` | `/api/bookings/track?code=MBT-XXXX` | Live booking status & assigned chauffeur |
| `POST` | `/api/enquiries` | Saves customer quote enquiry |
| `GET/POST` | `/api/reviews` | Fetch & submit verified customer reviews |
| `POST` | `/api/admin/login` | Admin login (default passcode in `backend/.env`: `madurai2026`) |
| `GET/PATCH` | `/api/admin/bookings` | Manage booking status & assign driver |
| `GET/PATCH` | `/api/admin/enquiries` | Manage customer enquiry status |
| `GET/PATCH` | `/api/admin/vehicles` | Update per-km rates, driver batta & day rental tariffs |
