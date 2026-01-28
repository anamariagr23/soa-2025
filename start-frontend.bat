@echo off
echo ============================================
echo   SOA Project - Starting Frontend
echo ============================================
echo.

set PROJECT_DIR=%~dp0

echo [1/3] Starting Shell MFE (port 5173)...
start "Shell MFE" cmd /k "cd /d %PROJECT_DIR%shell && npm run dev"

echo [2/3] Starting mf-tasks MFE (port 5174)...
start "mf-tasks MFE" cmd /k "cd /d %PROJECT_DIR%mf-tasks && npm run dev"

echo [3/3] Starting mf-notifications MFE (port 5175)...
start "mf-notifications MFE" cmd /k "cd /d %PROJECT_DIR%mf-notifications && npm run dev"

echo.
echo ============================================
echo   Frontend services are starting...
echo ============================================
echo.
echo Wait ~10 seconds for Vite to compile, then open:
echo.
echo   http://localhost:5173
echo.
pause
