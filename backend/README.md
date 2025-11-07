# Material Kit React Backend

A comprehensive backend system for Material Kit React, providing database connectivity, API endpoints, and robust testing capabilities.

## Features

### Database Connection
- PostgreSQL database connection with connection pooling
- Support for environment variables and configuration files
- Trust authentication (no password required for local connections)
- Connection health checks and automatic retry mechanism
- Slow query logging and performance monitoring

### Architecture
- **Configuration Layer**: Centralized configuration management with validation
- **Data Access Layer**: Database connection pooling and query execution
- **Business Logic Layer**: Application business rules implementation
- **API Layer**: RESTful API endpoints
- **Utils Layer**: Common utilities and helpers

### Security
- Parameterized queries to prevent SQL injection
- Connection timeout and retry strategies
- Secure configuration management

### Testing
- Unit tests for all core modules
- Integration tests for API endpoints
- Database connection test command
- Health check API endpoints

## Installation

### Prerequisites
- Node.js 20 or higher
- PostgreSQL 14 or higher
- npm or pnpm

### Install Dependencies

```bash
cd backend
npm install
```

### Database Configuration

1. **PostgreSQL Server Setup**:
   - Install PostgreSQL on your system
   - Create a database named `test`
   - Create a user named `steven` with trust authentication
   - Update `pg_hba.conf` to allow trust authentication for the `steven` user

2. **Configuration File**:
   - Copy `.env.example` to `.env`
   - Update the configuration parameters as needed

### Start the Server

```bash
npm run dev
```

The server will start on port 8000 by default.

## Usage

### API Endpoints

- **Health Check**: `GET /api/health`
- **Database Health**: `GET /api/health/db`

### Command Line Tools

- **Database Connection Test**:
  ```bash
  npm run db:connect-test
  ```

### Testing

- **Run Unit Tests**:
  ```bash
  npm test
  ```

- **Run Tests with Coverage**:
  ```bash
  npm run test:coverage
  ```

### Linting

```bash
npm run lint
npm run lint:fix
```

## Docker Deployment

### Build and Run with Docker Compose

```bash
cd backend
docker-compose up -d
```

This will:
1. Start a PostgreSQL container with trust authentication
2. Start the backend server container
3. Expose PostgreSQL on port 5432 and backend on port 8000

### Stop Containers

```bash
docker-compose down
```

## Configuration Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| DB_HOST | Database host address | localhost |
| DB_PORT | Database port | 5432 |
| DB_NAME | Database name | test |
| DB_USER | Database user | steven |
| DB_PASSWORD | Database password | |
| DB_SSL | Enable SSL connection | false |
| DB_MAX_CONNECTIONS | Maximum connection pool size | 20 |
| DB_MIN_CONNECTIONS | Minimum connection pool size | 5 |
| DB_IDLE_TIMEOUT | Idle connection timeout (ms) | 30000 |
| DB_CONNECTION_TIMEOUT | Connection timeout (ms) | 10000 |
| DB_RETRY_ATTEMPTS | Connection retry attempts | 3 |
| DB_RETRY_DELAY | Connection retry delay (ms) | 500 |
| DB_SLOW_QUERY_THRESHOLD | Slow query threshold (ms) | 500 |

## Project Structure

```
backend/
├── src/
│   ├── configs/          # Configuration management
│   ├── dal/              # Data Access Layer
│   ├── controllers/      # API Controllers
│   ├── routes/           # API Routes
│   ├── services/         # Business Logic Layer
│   └── utils/            # Utility functions
├── logs/                 # Log files
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Docker Compose configuration
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── .env                 # Environment variables
```

## Troubleshooting

### Database Connection Issues

1. **Check PostgreSQL server status**:
   ```bash
   sudo systemctl status postgresql
   ```

2. **Verify pg_hba.conf configuration**:
   ```bash
   sudo cat /etc/postgresql/16/main/pg_hba.conf
   ```
   Ensure there's a line like:
   ```
   host    all             steven          127.0.0.1/32            trust
   ```

3. **Restart PostgreSQL server**:
   ```bash
   sudo systemctl restart postgresql
   ```

### Permission Issues

- Ensure the `steven` user has proper permissions on the `test` database:
  ```sql
  GRANT ALL PRIVILEGES ON DATABASE test TO steven;
  ```

## Development

### Code Quality

- All code must pass ESLint checks
- Test coverage must be at least 80%
- Follow TypeScript best practices

### Commit Guidelines

- Use conventional commits
- Write clear commit messages
- Include tests for new features

## License

MIT
