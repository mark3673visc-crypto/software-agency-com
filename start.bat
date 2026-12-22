@echo off
rem Double-click this file to start the website (backend + frontend).
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing packages for the first time, please wait...
  call npm.cmd run install:all || goto :error
)
if not exist "server\.env" copy "server\.env.example" "server\.env" >nul

echo.
echo Starting the website... it will open at http://localhost:5173
echo Close this window to stop it.
echo.
start "" cmd /c "timeout /t 4 >nul & start http://localhost:5173"
call npm.cmd run dev
goto :eof

:error
echo.
echo Something went wrong. Is Node.js installed? https://nodejs.org
pause
