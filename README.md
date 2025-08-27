# 🏦 YaYa Wallet Transaction Dashboard

A modern, responsive web application for viewing and managing YaYa Wallet transactions. Built with React, Node.js, and the YaYa Wallet API.

![YaYa Wallet Dashboard](frontend/src/assets/yaya.png)

## ✨ Features

- **🔄 Automatic Data Loading**: Automatically fetches transactions using a default user account from environment variables
- **🔍 Advanced Search**: Search transactions by ID, sender, receiver, or any transaction details
- **👤 Multi-Account Support**: Switch between different account names to view various user transactions
- **📊 Transaction Direction**: Clear visual indicators for incoming (green) and outgoing (red) transactions
- **📱 Responsive Design**: Beautiful, modern UI that works on desktop and mobile devices
- **🔐 Secure API Integration**: HMAC-SHA256 signed requests to YaYa Wallet API
- **⚡ Real-time Updates**: Live transaction data with pagination support

## 🏗️ Architecture

```
taskProject/
├── frontend/          # React + Vite frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   └── assets/
│   └── package.json
├── server/           # Node.js + Express backend server
│   ├── server.js
│   ├── .env         # Environment configuration
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- YaYa Wallet API credentials

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd taskProject

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `server/` directory:

```env
# YAYA API Configuration
YAYA_API_KEY=your_actual_api_key_here
YAYA_API_SECRET=your_actual_api_secret_here
YAYA_API_BASE_URL=https://api.yayawallet.com

# Default user for automatic data fetching
YAYA_CURRENT_USER=your_default_account_name_here
```

### 3. Start the Application

**Backend Server:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Frontend Application:**
```bash
cd frontend
npm run dev
# Application runs on http://localhost:5173
```

## 🔧 API Endpoints

### Backend Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/transactions/find-by-user` | Fetch transactions by user account |
| `POST` | `/api/transactions/search` | Advanced transaction search |
| `GET` | `/api/current-user` | Get default user configuration |

### YaYa Wallet API Integration

The application integrates with YaYa Wallet's REST API using:
- **Authentication**: API Key + HMAC-SHA256 signatures
- **Endpoints**: Transaction search and user-specific queries
- **Security**: Timestamp-based request signing

## 🎨 Technology Stack

### Frontend
- **React 19** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Crypto-js** - Cryptographic functions for API signing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🎯 Usage

### Default Behavior
1. **Automatic Loading**: The app automatically loads transactions for the default user specified in `YAYA_CURRENT_USER`
2. **No Setup Required**: Users can immediately view transactions without entering account details

### Custom Account Search
1. **Account Name Field**: Enter any account name to view transactions for that specific user
2. **Search Functionality**: Use the search bar to filter transactions by various criteria
3. **Real-time Updates**: Results update automatically as you type

### Transaction Features
- **Direction Indicators**: Green arrows (↓) for incoming, red arrows (↑) for outgoing
- **Detailed Information**: Transaction ID, sender, receiver, amount, cause, and date
- **Responsive Table**: Optimized for both desktop and mobile viewing

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `YAYA_API_KEY` | Your YaYa Wallet API key | ✅ |
| `YAYA_API_SECRET` | Your YaYa Wallet API secret | ✅ |
| `YAYA_API_BASE_URL` | YaYa Wallet API base URL | ✅ |
| `YAYA_CURRENT_USER` | Default account name for auto-loading | ✅ |

### Customization

- **Styling**: Modify Tailwind CSS classes in React components
- **API Endpoints**: Update server routes in `server/server.js`
- **UI Components**: Customize React components in `frontend/src/`

## 🚀 Deployment

### Frontend (Vite Build)
```bash
cd frontend
npm run build
# Builds to frontend/dist/
```

### Backend (Production)
```bash
cd server
npm start
# Runs with nodemon for auto-restart
```

### Environment Setup
- Ensure `.env` file is properly configured in production
- Use environment-specific API URLs
- Configure CORS settings for your domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the YaYa Wallet API documentation
- Review the configuration guide above

## 🎉 Acknowledgments

- YaYa Wallet for providing the transaction API
- React and Vite communities for excellent tooling
- Tailwind CSS for beautiful styling utilities

---

Built with ❤️ for modern transaction management