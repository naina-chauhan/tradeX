# TradeX - Trading Platform

A full-stack trading platform application built with React and Node.js, featuring real-time portfolio management, order tracking, and comprehensive trading tools.

## 🚀 Features

- **User Authentication** - Secure signup/login with Passport.js
- **Portfolio Management** - Track holdings and positions
- **Order Management** - Place and monitor buy/sell orders
- **Market Watch** - Real-time market data and watchlists
- **Trading Tools**
  - Portfolio Analyzer
  - Trading Calculator
  - Trading Journal
- **Dashboard Analytics** - Visual charts and performance metrics
- **Alerts & Notifications** - Stay updated on market movements
- **Tax Reports** - Generate trading tax reports

## 📁 Project Structure

```
tradeX-main/
├── Backend/              # Node.js backend server
│   ├── model/           # Mongoose models
│   ├── schemas/         # Database schemas
│   ├── index.js         # Server entry point
│   └── package.json
└── frontend/            # React frontend
    ├── public/          # Static assets
    ├── src/
    │   ├── components/  # React components
    │   └── data/        # Static data
    └── package.json
```

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **Passport.js** for authentication
- **bcryptjs** for password hashing
- **CORS** enabled
- **nodemon** for development

### Frontend
- **React 18**
- **Material-UI (MUI)** for UI components
- **React Router** for navigation
- **Chart.js** for data visualization
- **Axios** for API requests

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- MongoDB installed and running
- npm or yarn package manager

## 🔧 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd tradeX-main
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:

```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/tradex
SESSION_SECRET=your_session_secret_here
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd Backend
npm start
```

The backend server will run on `http://localhost:3002` (or your configured PORT)

### Start Frontend Development Server

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

## 📊 Database Models

- **User** - User authentication and profile
- **Holdings** - User's stock holdings
- **Positions** - Current trading positions
- **Orders** - Buy/sell order history

## 🔐 Authentication

The application uses Passport.js with local strategy for user authentication:
- Secure password hashing with bcryptjs
- Session-based authentication
- Protected routes for authenticated users

## 🌐 API Endpoints

The backend provides RESTful API endpoints for:
- User registration and login
- Holdings management
- Position tracking
- Order placement and history

## 📱 Main Components

- **Dashboard** - Overview of portfolio and performance
- **Holdings** - View all stock holdings
- **Positions** - Active trading positions
- **Orders** - Order history and management
- **Market Watch** - Real-time market data
- **WatchList** - Custom stock watchlists
- **Trading Tools** - Calculator, analyzer, and journal

## 🎨 UI Features

- Responsive design with Material-UI
- Interactive charts with Chart.js
- Real-time data updates
- Clean and intuitive interface

## 📝 Available Scripts

### Backend

```bash
npm start        # Start server with nodemon
```

### Frontend

```bash
npm start        # Start development server
npm build        # Build for production
npm test         # Run tests
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

ISC

## 👤 Author

Naina chauhan

---

**Note:** Make sure MongoDB is running before starting the backend server. Update the `.env` file with your actual database credentials and configuration.
