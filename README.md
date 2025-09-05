# 🔐 FullStack Auth Starter

A modern, production-ready authentication system built with React, TypeScript, Node.js, and MongoDB. Features beautiful Stripe-inspired UI, JWT authentication, and comprehensive form validation.

## ✨ Features

- 🎨 **Beautiful UI** - Clean, Stripe-inspired design with Tailwind CSS
- 🔒 **Secure Authentication** - JWT-based login/register system
- ✅ **Form Validation** - React Hook Form + Zod schema validation
- 🛡️ **Type Safety** - Full TypeScript implementation
- 📱 **Responsive Design** - Mobile-first, works on all devices
- ⚡ **Modern Stack** - Latest React, Node.js, and MongoDB
- 🔧 **Error Handling** - Comprehensive error management
- 🎯 **Clean Architecture** - Well-organized, maintainable code

## 🚀 Tech Stack

### Frontend
- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **React Hook Form** for form handling
- **Zod** for schema validation
- **Axios** for API calls
- **Vite** for development

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcrypt** for password hashing
- **Helmet** for security

## 📦 Project Structure

```
├── frontend/                 # React TypeScript frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── AuthProvider.tsx
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Validation schemas
│   └── package.json
├── backend/                  # Node.js Express backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   └── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v20.19+ or v22.12+)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/fullstack-auth-starter.git
cd fullstack-auth-starter
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Add your MongoDB URI and JWT secret
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Create .env file (if needed)
cp .env.example .env
```

### 4. Environment Variables

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/auth-app
JWT_SECRET=your-super-secure-jwt-secret
PORT=3001
NODE_ENV=development
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001
```

### 5. Run the Application
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

## 🎯 Usage

1. **Register** - Create a new account with name, email, and password
2. **Login** - Sign in with your credentials
3. **Protected Routes** - Access authenticated content
4. **Logout** - Securely end your session

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/profile` | Get user profile |
| GET | `/health` | Health check |

## 🎨 UI Components

- **LoginForm** - Beautiful login form with validation
- **RegisterForm** - User registration with confirmation
- **AuthProvider** - Authentication context provider
- **Error Handling** - User-friendly error messages
- **Loading States** - Smooth loading indicators

## 📱 Screenshots

### Login Form
![Login Form](screenshots/login.png)

### Register Form
![Register Form](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Heroku/Railway)
```bash
cd backend
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Stripe's clean UI design
- Built with modern web development best practices
- Thanks to the open-source community

## 📞 Support

If you have any questions or need help, please open an issue or reach out:

- GitHub Issues: [Create an issue](https://github.com/yourusername/fullstack-auth-starter/issues)
- Email: your.email@example.com

---

⭐ If you found this project helpful, please give it a star on GitHub!
