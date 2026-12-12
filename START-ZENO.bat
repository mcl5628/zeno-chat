@echo off
cd /d "%~dp0"
title Zeno Chat - Local development
where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install Node.js 18 or newer, then run this file again.
  pause
  exit /b 1
)
if not exist node_modules\vite\package.json (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 (
    echo Installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo Opening Zeno Chat in your browser...
call npm run dev -- --open
pause
