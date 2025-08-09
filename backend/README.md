# EasyGenerator Backend

A robust NestJS backend application providing user authentication APIs with MongoDB integration, JWT security, and comprehensive validation.

## 🚀 Features

- **User Authentication**: Sign up and sign in endpoints
- **JWT Security**: Protected routes with JWT token validation
- **MongoDB Integration**: Using Prisma ORM for database operations
- **Input Validation**: Comprehensive field validation with class-validator
- **Security Features**: Helmet, CORS, rate limiting, bcrypt password hashing
- **API Documentation**: Swagger/OpenAPI documentation
- **Logging**: Winston-based logging system
- **Environment Configuration**: Centralized configuration management

## 🛠️ Prerequisites

- **Node.js** (v18 or higher)
- **Yarn** package manager
- **MongoDB** database (local or cloud instance)
- **Git** for version control

## 📦 Installation

1. **Navigate to the backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```

4. **Edit the `.env` file** with your configuration:
   ```env
   DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/database
   JWT_SECRET=your-super-secret-key-change-in-production
   JWT_EXPIRES_IN=24h
   PORT=3000
   CORS_ORIGIN=http://localhost:5173
   BCRYPT_ROUNDS=12
   ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `DATABASE_URL` | MongoDB connection string | - | ✅ Yes |
| `JWT_SECRET` | Secret key for JWT tokens | - | ✅ Yes |
| `JWT_EXPIRES_IN` | JWT token expiration time | `24h` | ❌ No |
| `PORT` | Server port | `3000` | ❌ No |
| `CORS_ORIGIN` | Allowed CORS origin | `*` | ❌ No |
| `BCRYPT_ROUNDS` | Password hashing rounds | `12` | ❌ No |

### MongoDB Connection

The application uses Prisma ORM with MongoDB. Ensure your connection string follows this format:

```
mongodb+srv://username:password@cluster.mongodb.net/database
```

**Important**: URL-encode special characters in your password (e.g., `@` becomes `%40`).

## 🚀 Running the Application

### Development Mode

```bash
yarn start:dev
```

The application will be available at `http://localhost:3000`

### Production Mode

```bash
yarn build
yarn start:prod
```

### Debug Mode

```bash
yarn start:debug
```

## 📊 Database Setup

### Prisma Commands

1. **Generate Prisma Client**
   ```bash
   yarn prisma generate
   ```

2. **Push Schema to Database**
   ```bash
   yarn prisma db push
   ```

3. **Open Prisma Studio** (Database GUI)
   ```bash
   yarn prisma studio
   ```

4. **Reset Database** (⚠️ **Dangerous** - deletes all data)
   ```bash
   yarn prisma db push --force-reset
   ```

### Database Schema

The application includes a `User` model with the following fields:

```prisma
model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  email     String   @unique
  name      String
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}
```

## 📖 API Endpoints

### Base URL
```
http://localhost:3000
```

### Authentication Endpoints

#### 1. User Registration
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "SecurePass123!"
}
```

**Validation Rules:**
- Email: Valid email format
- Name: Minimum 3 characters
- Password: Minimum 8 characters, at least one letter, one number, one special character

#### 2. User Login
```http
POST /auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### 3. Get User Profile (Protected)
```http
GET /auth/profile
Authorization: Bearer <JWT_TOKEN>
```

### Health Check
```http
GET /
```

## 🔒 Security Features

### JWT Authentication
- **Token Expiration**: Configurable (default: 24 hours)
- **Secure Storage**: Tokens stored in HTTP-only cookies
- **Automatic Refresh**: Not implemented (can be added)

### Password Security
- **Bcrypt Hashing**: Configurable rounds (default: 12)
- **Salt Generation**: Automatic salt generation
- **Secure Comparison**: Constant-time comparison

### API Security
- **Rate Limiting**: Protection against brute force attacks
- **CORS**: Configurable cross-origin settings
- **Helmet**: Security headers for HTTP responses
- **Input Validation**: Comprehensive field validation

## 📝 Logging

The application uses Winston for logging with the following configuration:

- **Console Logging**: Development and debugging
- **File Logging**: Production logs stored in `logs/` directory
- **Log Levels**: error, warn, info, debug
- **Log Format**: JSON with timestamp and context

### Log Files
- `logs/error.log` - Error level logs
- `logs/combined.log` - All logs

## 🧪 Testing

### Manual Testing

Use the provided `test-auth.http` file with VS Code REST Client extension or import into Postman.

### API Testing

1. **Test Sign Up**
   ```bash
   curl -X POST http://localhost:3000/auth/signup \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","name":"Test User","password":"TestPass123!"}'
   ```

2. **Test Sign In**
   ```bash
   curl -X POST http://localhost:3000/auth/signin \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"TestPass123!"}'
   ```

3. **Test Protected Endpoint**
   ```bash
   curl -X GET http://localhost:3000/auth/profile \
     -H "Authorization: Bearer <JWT_TOKEN>"
   ```

## 🚀 Deployment

### Production Checklist

- [ ] Set production environment variables
- [ ] Configure production MongoDB connection
- [ ] Set secure JWT secret
- [ ] Configure CORS for production domain
- [ ] Set up logging directory
- [ ] Configure reverse proxy (nginx/Apache)
- [ ] Set up SSL/TLS certificates
- [ ] Configure firewall rules

### Environment Variables for Production

```env
NODE_ENV=production
DATABASE_URL=mongodb+srv://prod_user:prod_password@cluster.mongodb.net/prod_db
JWT_SECRET=very-long-random-secret-key-for-production
JWT_EXPIRES_IN=1h
PORT=3000
CORS_ORIGIN=https://yourdomain.com
BCRYPT_ROUNDS=12
```

### Docker Deployment

1. **Build the image**
   ```bash
   docker build -t easygenerator-backend .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 --env-file .env easygenerator-backend
   ```

## 🔧 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: P1013: password must be URL encoded in database URL
```
**Solution**: URL-encode special characters in your password (e.g., `@` → `%40`)

#### 2. JWT Secret Error
```
Error: JWT_SECRET is not defined
```
**Solution**: Ensure `JWT_SECRET` is set in your `.env` file

#### 3. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Change the port in `.env` or kill the process using port 3000

#### 4. Prisma Client Error
```
Error: PrismaClient is not defined
```
**Solution**: Run `yarn prisma generate` to generate the Prisma client

### Debug Mode

Enable debug logging by setting the log level:

```env
LOG_LEVEL=debug
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT.io](https://jwt.io/) - JWT token debugger

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

---

**For support and questions, please refer to the main project README.**
