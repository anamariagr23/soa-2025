@echo off
echo ============================================
echo   SOA Project - Starting All Services
echo ============================================
echo.

:: Check if Docker is running
docker info > nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not running! Please start Docker Desktop first.
    pause
    exit /b 1
)

:: Get the project directory
set PROJECT_DIR=%~dp0

echo [1/8] Starting Docker infrastructure (RabbitMQ, Kafka, Nginx)...
cd /d "%PROJECT_DIR%"
docker-compose up -d

echo.
echo Waiting 15 seconds for infrastructure to initialize...
timeout /t 15 /nobreak > nul

echo.
echo [2/8] Starting Auth Service (port 3001)...
start "Auth Service" cmd /k "cd /d %PROJECT_DIR%auth-service && npm start"

echo [3/8] Starting API Gateway (port 3000)...
start "API Gateway" cmd /k "cd /d %PROJECT_DIR%api-gateway && npm start"

echo [4/8] Starting Task Service A (port 3002)...
start "Task Service A" cmd /k "cd /d %PROJECT_DIR%task-service && npm start"

echo [5/8] Starting Task Service B (port 3005)...
start "Task Service B" cmd /k "cd /d %PROJECT_DIR%task-service && set PORT=3005 && set INSTANCE_ID=B && npm start"

echo [6/8] Starting Notification Service (port 3003)...
start "Notification Service" cmd /k "cd /d %PROJECT_DIR%notification-service && npm start"

echo [7/8] Starting FaaS Function (port 4010)...
start "FaaS Function" cmd /k "cd /d %PROJECT_DIR%faas-function && npm start"

echo [8/8] Starting Analytics Service (port 3004)...
start "Analytics Service" cmd /k "cd /d %PROJECT_DIR%analytics-service && npm start"

echo.
echo ============================================
echo   Backend services are starting...
echo ============================================
echo.
echo Wait ~10 seconds, then run start-frontend.bat
echo.
echo Access points:
echo   - RabbitMQ UI: http://localhost:15672 (guest/guest)
echo   - Nginx LB:    http://localhost:3010
echo.
pause
