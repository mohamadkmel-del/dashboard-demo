# Team Dashboard - MERN Stack Application

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing team RAG (Red, Amber, Green) status.

## Project Structure

```
dashboard-demo/
├── backend/           # Express.js REST API
│   ├── src/
│   │   ├── index.js      # Main server file
│   │   ├── seed.js       # Database seeding script
│   │   └── models/
│   │       └── Team.js    # Mongoose model
│   ├── .env              # Environment variables
│   └── package.json
│
└── frontend/         # React + Vite application
    ├── src/
    │   ├── App.jsx           # Main app with routing
    │   ├── main.jsx          # Entry point
    │   ├── index.css         # Global styles
    │   ├── context/
    │   │   └── AuthContext.jsx   # Auth context
    │   ├── components/
    │   │   └── TeamCard.jsx      # Team card component
    │   └── pages/
    │       ├── Login.jsx         # Login page
    │       └── Dashboard.jsx     # Dashboard page
    └── package.json
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally on port 27017)

## Setup & Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd dashboard-demo
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder (already provided):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/team_dashboard
JWT_SECRET=supersecretkey123
```

Start MongoDB (if not running):

```bash
# On macOS
brew services start mongodb-community

# On Ubuntu
sudo systemctl start mongod
```

Start the backend server:

```bash
npm run dev
```

The backend will run on http://localhost:5000

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on http://localhost:3000

## Usage

1. Open http://localhost:3000 in your browser
2. Login with the following credentials:
   - **Email:** admin@company.com
   - **Password:** Admin@123
3. View the team dashboard with RAG status

## API Endpoints

### POST /api/auth/login
Login with email and password.

**Request:**
```json
{
  "email": "admin@company.com",
  "password": "Admin@123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1..."
}
```

### GET /api/teams
Protected route - returns list of teams.

**Headers:**
```
Authorization: Bearer <token>
```

### GET /api/teams/rag-status
Protected route - returns teams with RAG status.

## Seed Data

The database is automatically seeded with the following teams:

| Team | Department | Status | Note |
|------|------------|--------|------|
| Platform Engineering | Engineering | Green | All systems operational |
| Frontend Guild | Engineering | Amber | 2 blockers under review |
| Data & Analytics | Data | Red | Critical pipeline failure |
| Mobile Squad | Engineering | Green | Sprint on track |
| Security & Compliance | Operations | Amber | Audit findings in progress |
| DevOps & Infrastructure | Operations | Green | Deployments stable |

To manually re-seed the database:

```bash
cd backend
npm run seed
```

## Running in Production

### Backend
```bash
npm start
```

### Frontend
```bash
npm run build
npm run preview
```

## Technologies Used

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend:** React 18, Vite, React Router v6, Axios
