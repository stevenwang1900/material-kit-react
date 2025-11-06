# Material Kit React Auth Backend

A complete authentication backend built with FastAPI and PostgreSQL for Material Kit React frontend.

## Features

- User registration with email and password
- Password login with JWT token generation
- Get current user information
- User logout
- Password reset functionality
- BCrypt password hashing
- JWT token authentication
- CORS configuration for frontend
- Environment variable management
- Mock data initialization

## Tech Stack

- **FastAPI**: Modern, fast (high-performance) web framework for building APIs
- **PostgreSQL**: Relational database management system
- **SQLAlchemy**: SQL toolkit and Object-Relational Mapping (ORM)
- **BCrypt**: Password hashing library
- **JSON Web Tokens (JWT)**: Token-based authentication
- **Python-dotenv**: Environment variable management

## API Endpoints

### 1. User Registration
- **URL**: `/api/auth/signup`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "access_token": "jwt-token-here",
    "token_type": "bearer",
    "user": {
      "id": "uuid-here",
      "name": "John Doe",
      "avatar": null,
      "email": "john.doe@example.com"
    }
  }
  ```

### 2. Password Login
- **URL**: `/api/auth/signin`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "username": "john.doe@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "access_token": "jwt-token-here",
    "token_type": "bearer",
    "user": {
      "id": "uuid-here",
      "name": "John Doe",
      "avatar": null,
      "email": "john.doe@example.com"
    }
  }
  ```

### 3. Get Current User
- **URL**: `/api/auth/me`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer jwt-token-here`
- **Response**:
  ```json
  {
    "id": "uuid-here",
    "name": "John Doe",
    "avatar": null,
    "email": "john.doe@example.com"
  }
  ```

### 4. User Logout
- **URL**: `/api/auth/signout`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer jwt-token-here`
- **Response**:
  ```json
  {
    "message": "Successfully signed out"
  }
  ```

### 5. Reset Password
- **URL**: `/api/auth/reset-password`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "email": "john.doe@example.com"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Password reset instructions sent to your email"
  }
  ```

## Installation

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory with the following content:

```env
# JWT Configuration
JWT_SECRET_KEY=your-secret-key-here-change-this-in-production
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=30

# Database Configuration
DATABASE_URL=postgresql://steven@localhost:5432/test

# CORS Configuration
CORS_ORIGINS=http://localhost:3000
```

### 3. Set Up PostgreSQL Database

Make sure PostgreSQL is installed and running on your machine.

```bash
# Create database
createdb test

# Create user (if not exists)
createuser steven

# Grant privileges
grant all privileges on database test to steven;
```

### 4. Initialize Database

```bash
python init_db.py
```

This will create all necessary tables and insert mock data.

## Running the Application

### Development Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### API Documentation

FastAPI provides interactive API documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Mock Data

The following mock users are created during database initialization:

1. John Doe
   - Email: john.doe@example.com
   - Password: password123

2. Jane Smith
   - Email: jane.smith@example.com
   - Password: password456

3. Test User
   - Email: test@example.com
   - Password: testpassword

## Frontend Integration

The backend is configured to work with Material Kit React frontend:
- Default CORS origin: `http://localhost:3000`
- Authentication: Bearer Token
- Token storage: localStorage

## Error Handling

All endpoints return appropriate error responses with status codes:

- 400 Bad Request: Invalid input
- 401 Unauthorized: Invalid credentials
- 404 Not Found: Resource not found

Error response format:
```json
{
  "error": "Error message here"
}
```

## Security

- Passwords are hashed using BCrypt
- JWT tokens are used for authentication
- Environment variables store sensitive information
- CORS is configured to allow only trusted origins

## Production Considerations

1. Change the JWT secret key in production
2. Use HTTPS in production
3. Configure proper CORS origins
4. Set up email service for password reset
5. Implement rate limiting
6. Enable logging
7. Use a production-grade database

## License

MIT
