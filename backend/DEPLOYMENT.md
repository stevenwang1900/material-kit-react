# Deployment Guide

## Prerequisites

### System Requirements
- Ubuntu 22.04 or higher
- Node.js 20.x
- PostgreSQL 16.x
- Docker 24.x (optional, for containerized deployment)

### Software Installation

#### 1. Node.js Installation

```bash
# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Verify installation
node -v
npm -v
```

#### 2. PostgreSQL Installation

```bash
# Install PostgreSQL 16
curl -fsSL https://www.postgresql.org/media/keys/ACCC4CF8.asc | gpg --dearmor -o /usr/share/keyrings/postgresql-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/postgresql-keyring.gpg] http://apt.postgresql.org/pub/repos/apt/ $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list
apt-get update
apt-get install -y postgresql-16

# Start PostgreSQL service
systemctl start postgresql

# Enable PostgreSQL to start on boot
systemctl enable postgresql
```

#### 3. Database Configuration

```bash
# Switch to postgres user
sudo -u postgres bash

# Create database
createdb test

# Create user
createuser steven

# Grant privileges
grant all privileges on database test to steven;

# Exit postgres user
exit
```

#### 4. Configure pg_hba.conf

```bash
# Edit pg_hba.conf file
sudo nano /etc/postgresql/16/main/pg_hba.conf

# Add the following line for trust authentication
host    all             steven          127.0.0.1/32            trust

# Restart PostgreSQL
sudo systemctl restart postgresql
```

## Manual Deployment

### 1. Clone the Repository

```bash
git clone <repository-url>
cd material-kit-react/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Build the Application

```bash
npm run build
```

### 4. Configure Environment Variables

```bash
cp .env.example .env
nano .env
```

Update the configuration parameters as needed.

### 5. Start the Server

```bash
npm start
```

The server will start on port 8000 by default.

### 6. Verify Deployment

```bash
# Check server status
curl http://localhost:8000/api/health

# Check database connection
curl http://localhost:8000/api/health/db
```

## Docker Deployment

### 1. Build and Run Containers

```bash
cd backend
docker-compose up -d
```

### 2. Verify Containers

```bash
# Check container status
docker-compose ps

# Check logs
docker-compose logs -f
```

### 3. Access the Application

The backend server will be available at `http://localhost:8000`

## Nginx Configuration

### 1. Install Nginx

```bash
apt-get install -y nginx
```

### 2. Create Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/material-kit-react
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 3. Enable the Site

```bash
sudo ln -s /etc/nginx/sites-available/material-kit-react /etc/nginx/sites-enabled/
```

### 4. Test Nginx Configuration

```bash
sudo nginx -t
```

### 5. Restart Nginx

```bash
sudo systemctl restart nginx
```

## Monitoring

### 1. Application Logs

```bash
# Check application logs
tail -f logs/combined.log

# Check error logs
tail -f logs/error.log

# Check slow query logs
tail -f logs/slow-queries.log
```

### 2. Database Monitoring

```bash
# Check PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-16-main.log

# Check active connections
psql -U steven -d test -c "SELECT * FROM pg_stat_activity;"
```

## Backup and Restore

### 1. Database Backup

```bash
pg_dump -U steven test > backup.sql
```

### 2. Database Restore

```bash
psql -U steven test < backup.sql
```

## Security

### 1. Firewall Configuration

```bash
# Allow SSH
sudo ufw allow 22

# Allow HTTP
sudo ufw allow 80

# Allow HTTPS
sudo ufw allow 443

# Allow PostgreSQL (only for trusted IPs)
sudo ufw allow from 127.0.0.1 to any port 5432

# Enable firewall
sudo ufw enable
```

### 2. SSL/TLS Configuration

```bash
# Install Certbot
apt-get install -y certbot python3-certbot-nginx

# Obtain SSL certificate
certbot --nginx -d your-domain.com
```

## Troubleshooting

### 1. Port Already in Use

```bash
# Find process using port 8000
lsof -i :8000

# Kill the process
kill -9 <PID>
```

### 2. Database Connection Failed

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check pg_hba.conf configuration
sudo cat /etc/postgresql/16/main/pg_hba.conf

# Check database permissions
psql -U postgres -c "SELECT * FROM pg_user WHERE usename='steven';"
```

### 3. Docker Container Issues

```bash
# Check container logs
docker-compose logs -f backend

# Check database container logs
docker-compose logs -f postgres
```

## Performance Optimization

### 1. Database Optimization

```sql
-- Analyze tables
ANALYZE;

-- Vacuum tables
VACUUM;

-- Create indexes
CREATE INDEX idx_table_column ON table_name(column_name);
```

### 2. Connection Pool Optimization

Update `.env` file:

```env
DB_MAX_CONNECTIONS=50
DB_MIN_CONNECTIONS=10
DB_IDLE_TIMEOUT=60000
```

### 3. Node.js Optimization

```bash
# Use PM2 for process management
npm install -g pm2

# Start with PM2
pm2 start dist/main.js

# Monitor with PM2
pm2 monit
```

## Updates and Maintenance

### 1. Update Dependencies

```bash
npm update
```

### 2. Update Application

```bash
git pull origin main
npm install
npm run build
npm restart
```

### 3. Database Migrations

```bash
# Use TypeORM migrations
npm run typeorm migration:run
```

## Support

For issues and questions, please contact the development team.
