# Troubleshooting Guide

## Database Connection Issues

### Problem: Cannot connect to PostgreSQL database

**Symptoms**:
- Error message: `connection refused` or `could not connect to server`
- API returns 503 status code for database-related endpoints

**Possible Causes and Solutions**:

1. **PostgreSQL server is not running**:
   ```bash
   # Check PostgreSQL status
   sudo systemctl status postgresql

   # Start PostgreSQL if it's not running
   sudo systemctl start postgresql

   # Enable PostgreSQL to start on boot
   sudo systemctl enable postgresql
   ```

2. **Incorrect host or port**:
   - Check `DB_HOST` and `DB_PORT` in `.env` file
   - Ensure PostgreSQL is listening on the correct port
   ```bash
   # Check PostgreSQL listening port
   sudo netstat -tuln | grep 5432
   ```

3. **Incorrect database name or user**:
   - Check `DB_NAME` and `DB_USER` in `.env` file
   - Verify the database and user exist
   ```bash
   # List databases
   psql -U postgres -l

   # List users
   psql -U postgres -c "SELECT * FROM pg_user;"
   ```

4. **pg_hba.conf configuration issue**:
   - Ensure the user has trust authentication configured
   ```bash
   # Check pg_hba.conf
   sudo cat /etc/postgresql/16/main/pg_hba.conf

   # Add trust authentication for the user
   sudo nano /etc/postgresql/16/main/pg_hba.conf
   # Add: host    all             steven          127.0.0.1/32            trust

   # Restart PostgreSQL
   sudo systemctl restart postgresql
   ```

5. **Firewall blocking connections**:
   - Ensure port 5432 is open for local connections
   ```bash
   # Allow PostgreSQL port
   sudo ufw allow from 127.0.0.1 to any port 5432
   ```

### Problem: Authentication failed

**Symptoms**:
- Error message: `password authentication failed for user "steven"`

**Possible Causes and Solutions**:

1. **Password configured but not needed**:
   - Remove `DB_PASSWORD` from `.env` file for trust authentication

2. **Incorrect password**:
   - Update the password in `.env` file
   - Or configure trust authentication (recommended for local development)

3. **User doesn't have permission**:
   ```bash
   # Grant all privileges to the user
   psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE test TO steven;"
   ```

## Server Issues

### Problem: Server fails to start

**Symptoms**:
- Error message: `Port already in use`
- Server exits immediately after starting

**Possible Causes and Solutions**:

1. **Port 8000 is already in use**:
   ```bash
   # Find process using port 8000
   lsof -i :8000

   # Kill the process
   kill -9 <PID>

   # Or change the port in .env file
   PORT=8080
   ```

2. **Missing dependencies**:
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript compilation error**:
   ```bash
   # Check for TypeScript errors
   npm run typecheck
   ```

### Problem: API endpoints return 404

**Symptoms**:
- Error message: `Not Found`
- API endpoints are not accessible

**Possible Causes and Solutions**:

1. **Incorrect URL path**:
   - Ensure the URL includes `/api` prefix
   - Example: `http://localhost:8000/api/health`

2. **Routes not registered**:
   - Check `src/routes/index.ts` to ensure routes are properly registered

3. **Middleware order issue**:
   - Ensure routes are registered after middleware

## Performance Issues

### Problem: Slow database queries

**Symptoms**:
- API responses are slow
- High CPU usage on PostgreSQL server

**Possible Causes and Solutions**:

1. **Missing indexes**:
   ```sql
   -- Create indexes for frequently queried columns
   CREATE INDEX idx_users_email ON users(email);
   CREATE INDEX idx_posts_user_id ON posts(user_id);
   ```

2. **Large result sets**:
   - Implement pagination for endpoints returning many items
   - Use `limit` and `offset` in queries

3. **Connection pool issues**:
   - Increase `DB_MAX_CONNECTIONS` in `.env` file
   - Monitor connection pool status at `/api/health/db`

4. **Slow query logging**:
   - Check slow query logs in `logs/slow-queries.log`
   - Optimize queries taking longer than `DB_SLOW_QUERY_THRESHOLD`

### Problem: High memory usage

**Symptoms**:
- Server uses too much memory
- Application crashes due to out-of-memory errors

**Possible Causes and Solutions**:

1. **Memory leaks**:
   - Use Node.js memory profiler to identify leaks
   - Ensure database connections are properly released

2. **Large data sets**:
   - Stream large result sets instead of loading into memory
   - Use `cursor` for large queries

3. **Node.js heap size**:
   - Increase Node.js heap size
   ```bash
   NODE_OPTIONS="--max-old-space-size=4096" npm start
   ```

## Testing Issues

### Problem: Tests fail to run

**Symptoms**:
- Error message: `Cannot find module 'jest'`
- Tests fail with database connection errors

**Possible Causes and Solutions**:

1. **Missing test dependencies**:
   ```bash
   # Install test dependencies
   npm install --save-dev jest ts-jest @types/jest
   ```

2. **Database not available for tests**:
   - Ensure PostgreSQL is running
   - Ensure test database exists
   ```bash
   # Create test database
   createdb test
   ```

3. **Incorrect test configuration**:
   - Check `jest.config.js` for correct settings
   - Ensure TypeScript configuration includes test files

### Problem: Test coverage is low

**Symptoms**:
- Coverage report shows less than 80% coverage
- Some modules are not covered by tests

**Possible Causes and Solutions**:

1. **Missing tests**:
   - Write tests for all core modules
   - Focus on critical paths and error handling

2. **Tests not running**:
   - Ensure test files follow the `*.test.ts` naming pattern
   - Check `jest.config.js` for correct testMatch patterns

3. **Untestable code**:
   - Refactor code to improve testability
   - Use dependency injection for external dependencies

## Docker Issues

### Problem: Docker containers fail to start

**Symptoms**:
- Error message: `Container exited with code 1`
- Database container fails to initialize

**Possible Causes and Solutions**:

1. **Port already in use**:
   - Ensure ports 5432 and 8000 are not in use
   - Or change ports in `docker-compose.yml`

2. **Volume permission issues**:
   ```bash
   # Fix volume permissions
   sudo chown -R 999:999 ./pgdata
   ```

3. **pg_hba.conf not mounted correctly**:
   - Ensure `pg_hba.conf` exists in the backend directory
   - Check `docker-compose.yml` for correct volume mapping

### Problem: Containers can't communicate

**Symptoms**:
- Backend container can't connect to database container
- Error message: `could not connect to server: Connection refused`

**Possible Causes and Solutions**:

1. **Incorrect network configuration**:
   - Ensure both containers are on the same network
   - Check `docker-compose.yml` for network settings

2. **Incorrect database host**:
   - Use `postgres` as the host name in `.env` file for Docker deployment
   - Example: `DB_HOST=postgres`

3. **Database container not ready**:
   - Use `depends_on` in `docker-compose.yml` to ensure database starts first
   - Add a health check to wait for database readiness

## Logging Issues

### Problem: Logs are not generated

**Symptoms**:
- No log files in `logs/` directory
- Console logs are not showing

**Possible Causes and Solutions**:

1. **Log directory not created**:
   ```bash
   # Create logs directory
   mkdir logs
   ```

2. **Incorrect log level**:
   - Set `LOG_LEVEL=debug` in `.env` file to see all logs

3. **Permission issues**:
   ```bash
   # Fix log directory permissions
   chmod 755 logs
   ```

### Problem: Logs are too verbose

**Symptoms**:
- Too many debug logs
- Log files grow too quickly

**Possible Causes and Solutions**:

1. **Set appropriate log level**:
   - Change `LOG_LEVEL=info` or `LOG_LEVEL=warn` in `.env` file

2. **Rotate logs**:
   - Log files are automatically rotated when they reach 5MB
   - Up to 5 log files are kept

## Security Issues

### Problem: SQL injection vulnerability

**Symptoms**:
- Application is vulnerable to SQL injection attacks

**Possible Causes and Solutions**:

1. **Use parameterized queries**:
   ```typescript
   // Bad: string concatenation
   const result = await db.query(`SELECT * FROM users WHERE email = '${email}'`);

   // Good: parameterized query
   const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
   ```

2. **Validate user input**:
   - Use Zod or Joi to validate input data
   - Sanitize user input before using it in queries

### Problem: Unsecured configuration

**Symptoms**:
- Sensitive information in configuration files

**Possible Causes and Solutions**:

1. **Use environment variables**:
   - Store sensitive information in `.env` file
   - Never commit `.env` file to version control

2. **Encrypt sensitive data**:
   - Use encryption for sensitive configuration values
   - Use a secrets manager for production deployment

## Support

If you're still having issues after following this guide, please:

1. Check the application logs in `logs/` directory
2. Check the PostgreSQL logs at `/var/log/postgresql/postgresql-16-main.log`
3. Check the Docker logs if using containerized deployment
4. Contact the development team with detailed error information
