# 🌱 AgroDigital — Digital Agriculture System

A web-based platform that helps Ethiopian farmers access crop advice, market prices, weather forecasts, and transport services — all in one place, without needing a backend or internet connection.

---

## 📌 What is AgroDigital?

AgroDigital is a front-end web application built for smallholder farmers in Ethiopia. It gives farmers access to digital tools that were previously hard to reach — like knowing the best fertilizer for their crop, checking today's market prices before selling, or logging daily farm activities.

Everything runs directly in the browser using HTML, CSS, and JavaScript. No server, no database, no internet required after the first load.

---

## ✨ Features

### 👤 Authentication
- Farmers can **register** a personal account and **log in** securely
- Each farmer's data is stored separately — no one can see another farmer's information
- One protected **admin account** to monitor all activity
- Passwords are validated (minimum 8 characters, one uppercase letter, one number)
- Session is remembered until the browser is closed

---
### 🏡 Farm Profile
- Save your farm name, size, crop type, soil type, water source, and harvest season
- Get an instant analysis after saving:
  - Soil recommendation for your crop
  - Fertilizer plan with exact doses
  - Disease and pest watch
  - Estimated yield and revenue

---

### 🌾 Crop Advisor
- Select any of **10 crops** to get a complete growing guide:
  - Best soil type
  - Fertilizer plan (DAP, Urea amounts per hectare)
  - Water and irrigation needs
  - Disease management tips
  - Current market prices

---

### 🧪 Fertilizer Calculator
- Enter your crop, farm area in hectares, and soil pH
- Get exact quantities in kilograms for DAP, Urea, and Lime
- See estimated cost in ETB for each input

---

### 💧 Soil Health Checker
- Use sliders to input your soil pH and organic matter percentage
- Get instant advice on whether your soil needs lime, compost, or sulfur

---

### 🌦 Weather
- 7-day weather forecast for the Adama region
- Seasonal climate outlook (temperature, rainfall, humidity)
- Planting guide table showing the best time to plant each crop based on rainfall

---

### 📊 Market Prices
- Live price table for all 10 crops showing:
  - Local market price
  - Addis Ababa price
  - Export price
  - Price trend (rising, stable, falling)
- 6-month price history bar chart for Teff, Maize, Wheat, and Coffee

---

### 🧮 Revenue & Profit Estimator
- Enter your crop, quantity, selling channel, and production cost
- Get a full breakdown:
  - Gross revenue
  - Transport cost
  - Net revenue
  - Profit and profit margin percentage

---

### 🚛 Sell & Transport
- Step-by-step guide on how to sell your harvest
- Transport request form (saves to admin panel)
- Directory of verified buyers and cooperatives
- Post-harvest storage tips to reduce losses

---

### 📓 Farm Diary
- Log daily farm activities (planting, irrigation, spraying, harvesting, etc.)
- Record the crop involved, notes, and cost for each activity
- All entries saved privately per farmer

---

### 📅 Farming Calendar
- Visual monthly calendar with navigation
- Add farming events with date, category, title, and notes
- Days with scheduled events are highlighted
- Click any day to quickly set the event date

---

### 🔔 Alerts
- Active pest warnings and weather advisories
- Market price opportunity alerts
- Fertilizer subsidy notices
- SMS alert registration (language choice: Amharic, Afaan Oromoo, English)
- Key support contact numbers

---

### 🔐 Admin Panel
The admin account (`shimelisregassa6gmail.com) has access to a separate dashboard with:

| Tab | What it shows |
|-----|---------------|
| Overview | Total farmers, profiles, transport requests, SMS registrations, top crop, total farm area |
| Farmers | Full table of all registered farmers with their farm data — searchable |
| Transport requests | Every transport request submitted by farmers |
| SMS registrations | Phone numbers and language preferences registered for alerts |

---

## 🗂 Project Structure

AgroDigital/
├── index.html      # All screens and HTML structure
├── style.css       # All styling and responsive layout
├── app.js          # All logic — auth, tabs, features, admin
└── README.md       # This file
```

---

## 🚀 How to Run

1. Download or clone the project files
2. Make sure all 3 files (`index.html`, `style.css`, `app.js`) are in the **same folder**
3. Open `index.html` in any modern browser (Chrome, Firefox, Edge)


AgroDigital/
  ├── index.html   ← open this file
  ├── style.css
  └── app.js


## 🔑 Login Credentials

### Admin account (pre-built)
| Field | Value |
|-------|-------|
| Email | shimelisregassa6@gmail.com |
| Password | @Shime1234 |

### Farmer account
Register a new account from the login screen. Password must be at least 8 characters, include one uppercase letter and one number.

## 💾 How Data is Stored

AgriDigital uses the browser's built-in **localStorage** and **sessionStorage** APIs — no backend or internet needed.

| What | Where | Shared? |
|------|-------|---------|
| User accounts | `localStorage` | All users |
| Farm profile | `localStorage` (per farmer ID) | Private |
| Farm diary entries | `localStorage` (per farmer ID) | Private |
| Calendar events | `localStorage` (per farmer ID) | Private |
| Transport requests | `localStorage` | Admin can view |
| SMS registrations | `localStorage` | Admin can view |
| Login session | `sessionStorage` | Clears on browser close |

Each farmer's data is stored under a unique key based on their account ID, so no two farmers' data can ever mix.

---

## 🛠 Built With

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and all screens |
| CSS3 | Styling, layout, responsive design |
| Vanilla JavaScript | All logic — auth, tabs, data, calculations |
| localStorage API | Persistent data storage per farmer |
| sessionStorage API | Login session management |
| CSS Grid & Flexbox | Responsive layout across all screen sizes |

## 📱 Responsive Design
AgroDigital works on all screen sizes:
- Desktop (full multi-column layout)
- Tablet (adjusted grid)
- Mobile (single column, scrollable nav)


## 🔮 Possible Future Improvements

- Connect to a real weather API for live forecasts
- Add backend (Node.js or Firebase) for multi-device sync
- Add Amharic and Afaan Oromoo language support throughout the UI
- Integrate real ECX market price feed
- Add photo upload for farm diary entries
- Offline PWA support with service workers

---

## 👨‍💻 Author

**Shimelis Regassa**
Computer Science Student
📧 Shimelisregassa@gmail.com
🐙 https://github.com/ShimelisRegassa


