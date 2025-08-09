# EasyGenerator - Full Stack Authentication Application

A modern full-stack web application built with NestJS (backend) and React (frontend), featuring user authentication, protected routes, and a clean, responsive UI.

## 🚀 Features

### Backend (NestJS)
- **User Authentication**: Sign up and sign in endpoints
- **JWT-based Security**: Protected routes with JWT tokens
- **MongoDB Integration**: Using Prisma ORM for database operations
- **Input Validation**: Comprehensive field validation with class-validator
- **Security Features**: Helmet, CORS, rate limiting, bcrypt password hashing
- **API Documentation**: Swagger/OpenAPI documentation
- **Logging**: Winston-based logging system
- **Environment Configuration**: Centralized configuration management

### Frontend (React)
- **Modern UI**: Built with React 18 and TypeScript
- **Authentication Forms**: Sign up and sign in with validation
- **Protected Routes**: Route guarding with HOC components
- **State Management**: React Query for server state, Context for auth state
- **Styling**: Tailwind CSS with custom design system
- **Form Handling**: React Hook Form with Zod validation
- **Responsive Design**: Mobile-first approach

## 🏗️ Project Structure

```
EasyGenerator/
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── prisma/         # Database ORM configuration
│   │   ├── common/         # Shared utilities and services
│   │   └── config/         # Application configuration
│   ├── prisma/             # Database schema and migrations
│   └── package.json
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript type definitions
│   └── package.json
└── README.md               # This file
```

## 🛠️ Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **Yarn** package manager
- **MongoDB** database (local or cloud instance)
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd EasyGenerator
```

### 2. Backend Setup

```bash
cd backend
yarn install
cp env.example .env
# Edit .env with your MongoDB connection string and JWT secret
yarn start:dev
```

The backend will be available at `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend
yarn install
yarn dev
```

The frontend will be available at `http://localhost:5173`

## 📚 Detailed Setup Instructions

### Backend Setup

See [Backend README](./backend/README.md) for detailed backend setup instructions.

### Frontend Setup

See [Frontend README](./frontend/README.md) for detailed frontend setup instructions.

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=24h
PORT=3000
CORS_ORIGIN=http://localhost:5173
BCRYPT_ROUNDS=12
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
```

## 🧪 Testing the Application

1. **Start both backend and frontend servers**
2. **Navigate to** `http://localhost:5173`
3. **Create a new account** using the sign-up form
4. **Sign in** with your credentials
5. **Access the protected dashboard**

## 📖 API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/signin` - User login
- `GET /auth/profile` - Get user profile (protected)

### Health Check
- `GET /` - Application health status

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt with configurable rounds
- **Input Validation**: Comprehensive field validation
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Configurable cross-origin settings
- **Helmet**: Security headers for HTTP responses

## 🎨 UI Components

### Form Components
- **SignUpForm**: Registration form with validation
- **SignInForm**: Login form with error handling
- **Dashboard**: Protected application page

### Route Guards
- **GuardRoute**: HOC for route protection
- **withProtectedRoute**: HOC for protected components
- **withPublicRoute**: HOC for public components

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Build the application: `yarn build`
3. Start production server: `yarn start:prod`

### Frontend Deployment
1. Build the application: `yarn build`
2. Deploy the `dist` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the detailed README files in each directory
2. Review the API documentation at `http://localhost:3000/api`
3. Check the console logs for error messages
4. Ensure all environment variables are properly set

## 🔄 Updates and Maintenance

- Keep dependencies updated regularly
- Monitor security advisories for packages
- Test thoroughly after any configuration changes
- Backup your database before major updates

---

