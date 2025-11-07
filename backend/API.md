# API Documentation

## Base URL

All API endpoints are prefixed with `/api`.

## Authentication

All endpoints require authentication unless specified otherwise. Authentication is done using JSON Web Tokens (JWT).

### Request Headers

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## Health Check API

### Get Health Status

**Endpoint**: `GET /health`

**Description**: Get the overall health status of the application.

**Response**: 

```json
{
  "status": "ok",
  "timestamp": "2023-10-05T14:48:00.000Z",
  "database": {
    "status": "connected",
    "pool": {
      "total": 10,
      "idle": 8,
      "waiting": 0,
      "isHealthy": true
    }
  },
  "uptime": 1234.56
}
```

### Get Database Health

**Endpoint**: `GET /health/db`

**Description**: Get the database connection health status.

**Response**: 

```json
{
  "status": "connected",
  "timestamp": "2023-10-05T14:48:00.000Z",
  "pool": {
    "total": 10,
    "idle": 8,
    "waiting": 0,
    "isHealthy": true
  }
}
```

## User API

### Create User

**Endpoint**: `POST /users`

**Description**: Create a new user.

**Request Body**: 

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**: 

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2023-10-05T14:48:00.000Z",
  "updatedAt": "2023-10-05T14:48:00.000Z"
}
```

### Get User by ID

**Endpoint**: `GET /users/:id`

**Description**: Get a user by ID.

**Response**: 

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2023-10-05T14:48:00.000Z",
  "updatedAt": "2023-10-05T14:48:00.000Z"
}
```

### Update User

**Endpoint**: `PUT /users/:id`

**Description**: Update a user.

**Request Body**: 

```json
{
  "name": "John Doe Updated",
  "email": "john.updated@example.com"
}
```

**Response**: 

```json
{
  "id": 1,
  "name": "John Doe Updated",
  "email": "john.updated@example.com",
  "createdAt": "2023-10-05T14:48:00.000Z",
  "updatedAt": "2023-10-05T15:00:00.000Z"
}
```

### Delete User

**Endpoint**: `DELETE /users/:id`

**Description**: Delete a user.

**Response**: 

```json
{
  "message": "User deleted successfully"
}
```

## Authentication API

### Login

**Endpoint**: `POST /auth/login`

**Description**: Login a user and get a JWT token.

**Request Body**: 

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**: 

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Register

**Endpoint**: `POST /auth/register`

**Description**: Register a new user.

**Request Body**: 

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**: 

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Refresh Token

**Endpoint**: `POST /auth/refresh`

**Description**: Refresh the JWT token.

**Request Body**: 

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response**: 

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Error Responses

All error responses follow the same format:

```json
{
  "error": {
    "code": 404,
    "message": "Resource not found",
    "details": "The requested resource could not be found"
  }
}
```

### Common Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

## Rate Limiting

API endpoints are rate limited to prevent abuse. The rate limits are:

- 100 requests per minute per IP address
- 10 requests per second per IP address

### Rate Limit Response Headers

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1234567890
```

### Rate Limit Exceeded Response

```json
{
  "error": {
    "code": 429,
    "message": "Too Many Requests",
    "details": "Rate limit exceeded. Try again later."
  }
}
```

## Pagination

API endpoints that return multiple items support pagination.

### Request Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| page | Page number | 1 |
| limit | Number of items per page | 10 |
| sort | Sort field | createdAt |
| order | Sort order (asc/desc) | desc |

### Response Format

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 100,
    "totalPages": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## Filtering

API endpoints that return multiple items support filtering.

### Request Parameters

Filter parameters are passed as query parameters:

```
GET /users?name=John&email=example.com
```

### Response Format

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 1,
    "totalPages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

## Versioning

API versions are specified in the URL:

```
GET /api/v1/users
```

## WebSocket API

### Connection URL

```
ws://localhost:8000/ws
```

### Events

#### User Connected

```json
{
  "type": "user-connected",
  "data": {
    "userId": 1,
    "timestamp": "2023-10-05T14:48:00.000Z"
  }
}
```

#### User Disconnected

```json
{
  "type": "user-disconnected",
  "data": {
    "userId": 1,
    "timestamp": "2023-10-05T14:48:00.000Z"
  }
}
```

## Testing

### API Testing Tools

- **Postman**: https://www.postman.com/
- **Insomnia**: https://insomnia.rest/
- **curl**: Command line tool

### Example curl Request

```bash
curl -X GET http://localhost:8000/api/health
```

### Example curl Request with Authentication

```bash
curl -X GET http://localhost:8000/api/users/1 -H "Authorization: Bearer <token>"
```

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

## Content Types

All API endpoints support JSON content type:

```http
Content-Type: application/json
```

## CORS

The API supports Cross-Origin Resource Sharing (CORS) for all origins.

## Support

For API-related issues and questions, please contact the development team.
