@echo off
echo ============================================
echo   SOA Project - Stopping All Services
echo ============================================
echo.

set PROJECT_DIR=%~dp0

echo Stopping Docker containers...
cd /d "%PROJECT_DIR%"
docker-compose down

echo.
echo Killing Node.js processes on project ports...

:: Kill processes on specific ports
for %%p in (3000 3001 3002 3003 3005 4010 5173 5174 5175) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%%p ^| findstr LISTENING') do (
        echo Killing process on port %%p (PID: %%a)
        taskkill /PID %%a /F > nul 2>&1
    )
)

echo.
echo ============================================
echo   All services stopped!
echo ============================================
echo.
pause
