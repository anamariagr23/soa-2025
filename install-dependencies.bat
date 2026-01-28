@echo off
echo ============================================
echo   SOA Project - Installing Dependencies
echo ============================================
echo.

set PROJECT_DIR=%~dp0

echo [1/9] Installing auth-service dependencies...
cd /d "%PROJECT_DIR%auth-service"
call npm install

echo.
echo [2/9] Installing api-gateway dependencies...
cd /d "%PROJECT_DIR%api-gateway"
call npm install

echo.
echo [3/9] Installing task-service dependencies...
cd /d "%PROJECT_DIR%task-service"
call npm install

echo.
echo [4/9] Installing notification-service dependencies...
cd /d "%PROJECT_DIR%notification-service"
call npm install

echo.
echo [5/9] Installing faas-function dependencies...
cd /d "%PROJECT_DIR%faas-function"
call npm install

echo.
echo [6/9] Installing analytics-service dependencies...
cd /d "%PROJECT_DIR%analytics-service"
call npm install

echo.
echo [7/9] Installing shell (frontend) dependencies...
cd /d "%PROJECT_DIR%shell"
call npm install

echo.
echo [8/9] Installing mf-tasks (frontend) dependencies...
cd /d "%PROJECT_DIR%mf-tasks"
call npm install

echo.
echo [9/9] Installing mf-notifications (frontend) dependencies...
cd /d "%PROJECT_DIR%mf-notifications"
call npm install

echo.
echo ============================================
echo   All dependencies installed!
echo ============================================
echo.
echo Next steps:
echo   1. Run start-backend.bat
echo   2. Wait 15 seconds
echo   3. Run start-frontend.bat
echo   4. Open http://localhost:5173
echo.
pause
