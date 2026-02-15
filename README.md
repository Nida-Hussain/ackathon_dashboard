# Hackathon Dashboard

A comprehensive dashboard for hackathon participants to volunteer, report issues, and manage lost & found items.

## Features

- **Authentication**: Google and email/password authentication
- **Volunteer Registration**: Sign up to volunteer with skills and availability
- **Issue Reporting**: Submit complaints about facilities (electricity, water, internet, etc.)
- **Lost & Found**: Report lost items or items you've found
- **Dashboard Overview**: View statistics and recent activity

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Firebase (Authentication, Firestore, Storage)
- React Router DOM
- Lucide React (icons)
- Sonner (notifications)
- Framer Motion (animations)

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## Firebase Configuration

The app uses the following Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAZm0KFtIfp82G6ZUnf4TC_5q_2S0Acb-g",
  authDomain: "hackathon-dashboard-e5d9c.firebaseapp.com",
  projectId: "hackathon-dashboard-e5d9c",
  storageBucket: "hackathon-dashboard-e5d9c.firebasestorage.app",
  messagingSenderId: "431732155787",
  appId: "1:431732155787:web:0cfc3cca310b1c3bdc3b8e",
  measurementId: "G-R8X0037D2L"
};
```

## Folder Structure

```
src/
├── components/         # Reusable UI components
├── context/           # Authentication context
├── firebase.js       # Firebase configuration
├── pages/            # Page components
├── App.jsx          # Main application router
└── main.jsx         # Entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build