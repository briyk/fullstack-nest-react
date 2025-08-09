# EasyGenerator Frontend

A modern React frontend built with TypeScript, React Hook Form, Zod validation, React Query, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Sign up and sign in with JWT tokens
- **Form Validation**: Comprehensive validation with Zod and React Hook Form
- **State Management**: React Query for server state, custom hooks for local state
- **Modern UI**: Beautiful design with Tailwind CSS
- **TypeScript**: Full TypeScript support
- **React Query**: Efficient data fetching and caching
- **Protected Routes**: Authentication-based routing
- **Error Handling**: Comprehensive error handling and user feedback

## 📋 Prerequisites

- Node.js (v16 or higher)
- Yarn package manager
- Backend API running on `http://localhost:3000`

## 🏗️ Installation

1. **Install dependencies**
   ```bash
   yarn install
   ```

2. **Start the development server**
   ```bash
   yarn dev
   ```

3. **Build for production**
   ```bash
   yarn build
   ```

## 🎯 Key Features

### Authentication
- **Sign Up**: Complete registration form with validation
  - Email validation
  - Name (minimum 3 characters)
  - Password requirements (8+ chars, letter, number, special char)
- **Sign In**: Secure login with error handling
- **Protected Routes**: Automatic redirection for unauthenticated users

### Form Validation
- **Zod Schemas**: Type-safe validation
- **React Hook Form**: Efficient form handling
- **Real-time Validation**: Instant feedback on form errors
- **Password Strength**: Visual password requirements indicator

### State Management
- **React Query**: Server state management
  - Automatic caching
  - Background updates
  - Error handling
  - Loading states
- **Custom Hooks**: Local state management
  - Authentication state
  - User preferences

### UI/UX
- **Tailwind CSS**: Modern, responsive design
- **Component Library**: Reusable UI components
- **Loading States**: Smooth loading experiences
- **Error Handling**: User-friendly error messages

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── SignUpForm.tsx   # Registration form
│   ├── SignInForm.tsx   # Login form
│   └── Dashboard.tsx    # Protected dashboard
├── hooks/               # Custom React hooks
│   ├── useAuth.ts       # Authentication state
│   └── useAuthQueries.ts # React Query hooks
├── providers/           # React providers
│   └── QueryProvider.tsx # React Query provider
├── services/            # API services
│   └── api.ts          # API client
├── types/               # TypeScript types
│   └── auth.ts         # Authentication types
├── utils/               # Utility functions
│   └── validation.ts   # Zod schemas
└── App.tsx             # Main application component
```

## 🔧 Technologies Used

- **React 19**: Latest React features
- **TypeScript**: Type safety
- **React Hook Form**: Form handling
- **Zod**: Schema validation
- **React Query (TanStack Query)**: Data fetching
- **React Router**: Client-side routing
- **Tailwind CSS**: Styling
- **Axios**: HTTP client
- **Vite**: Build tool

## 📊 State Management

### React Query
- **Queries**: For fetching data (user profile)
- **Mutations**: For data changes (sign up, sign in)
- **Caching**: Automatic caching and background updates
- **Error Handling**: Built-in error handling and retries

### Custom Hooks
- **useAuth**: Authentication state management
- **useProfile**: User profile data
- **useSignUp**: Registration mutation
- **useSignIn**: Login mutation

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Reusable component classes
- **Responsive Design**: Mobile-first approach
- **Dark Mode Ready**: Easy theme switching support

## 🔒 Security

- **JWT Tokens**: Secure authentication
- **Protected Routes**: Automatic redirection
- **Input Validation**: Comprehensive form validation
- **Error Handling**: Secure error messages

## 🚀 Development

### Available Scripts

- `yarn dev`: Start development server
- `yarn build`: Build for production
- `yarn preview`: Preview production build
- `yarn lint`: Run ESLint

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 User Experience

- **Loading States**: Smooth loading indicators
- **Error Messages**: Clear and helpful error messages
- **Success Feedback**: Positive user feedback
- **Navigation**: Intuitive routing and navigation
- **Accessibility**: WCAG compliant components

## 🔄 Data Flow

1. **Authentication Flow**:
   - User signs up/in → React Query mutation → Backend API → JWT token → Local storage → Protected routes

2. **Data Fetching Flow**:
   - Component mounts → React Query hook → Backend API → Cached data → UI update

3. **Error Handling Flow**:
   - API error → React Query error → Component error state → User-friendly message

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update component classes in individual components
- Add new utility classes as needed

### Components
- All components are modular and reusable
- Easy to extend and customize
- TypeScript interfaces for props

## 📄 License

This project is licensed under the MIT License.
