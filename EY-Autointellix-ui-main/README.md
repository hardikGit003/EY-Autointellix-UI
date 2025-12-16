# Autointellix UI

A comprehensive vehicle telematics and predictive maintenance management system built with React and Vite. This application provides real-time vehicle health monitoring, service scheduling, and analytics for both vehicle owners and administrators.

## Features

### 🔐 Authentication & Authorization
- User registration and login
- Role-based access control (Admin and User)
- Protected routes with automatic redirection

### 👤 User Dashboard
- View vehicle information and health status
- Monitor real-time telematics data (engine temperature, RPM, brake pressure, oil level, battery voltage)
- Track maintenance history
- View predicted issues and risk scores
- Schedule service appointments

### 🛠️ Admin Dashboard
- Comprehensive vehicle fleet management
- Real-time monitoring of all vehicles
- View RCA/CAPA (Root Cause Analysis/Corrective and Preventive Actions) records
- UEBA (User and Entity Behavior Analytics) alerts monitoring
- Manufacturing quality metrics and defect tracking
- Service insights and analytics

### 📅 Service Scheduling
- Book maintenance appointments
- View service history
- Track upcoming service due dates

### 📊 Analytics & Insights
- Vehicle health monitoring with risk scoring
- Predictive issue detection
- Maintenance cost tracking
- Service resolution time metrics
- Customer satisfaction tracking

## Tech Stack

- **React** ^19.2.0 - UI library
- **Vite** ^7.2.4 - Build tool and dev server
- **React Router DOM** ^7.10.1 - Client-side routing
- **ESLint** - Code linting and quality

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EY-Autointellix-ui
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
# or
npm start
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

## Build

Create a production build:
```bash
npm run build
```

The build output will be in the `dist` directory.

## Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Project Structure

```
src/
├── App.jsx                 # Main app component with routing
├── App.css                 # Global app styles
├── main.jsx                # Application entry point
├── index.css               # Base styles
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── AdminDashboard.jsx # Admin dashboard
│   ├── UserDashboard.jsx  # User dashboard
│   ├── ServiceScheduling.jsx # Service scheduling page
│   └── *.css              # Page-specific styles
└── data/
    └── vehicleData.js     # Mock vehicle and analytics data
```

## Routes

- `/login` - User login page
- `/register` - User registration page
- `/admin-dashboard` - Admin dashboard (protected, admin only)
- `/user-dashboard` - User dashboard (protected, user only)
- `/schedule-service` - Service scheduling page (protected, user only)
- `/` - Redirects to login page

## Data Model

The application uses mock data including:
- **Vehicle Data**: Vehicle information, telematics sensors, health status, risk scores, predicted issues, and maintenance history
- **RCA/CAPA Records**: Root cause analysis and corrective action records
- **UEBA Alerts**: User and entity behavior analytics alerts
- **Service Insights**: Aggregated service metrics and statistics
- **Manufacturing Quality Metrics**: Defect rates and quality tracking

## Authentication

The application uses localStorage for user session management. User data is stored in localStorage with the following structure:
```javascript
{
  type: "admin" | "user",
  // other user properties
}
```

## Browser Support

Modern browsers that support ES6+ features:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure code passes linting (`npm run lint`)
4. Submit a pull request

## License

This project is private and proprietary.

## Notes

- This application currently uses mock data stored in `src/data/vehicleData.js`
- Authentication is handled client-side using localStorage
- For production use, integrate with a backend API for data persistence and secure authentication
