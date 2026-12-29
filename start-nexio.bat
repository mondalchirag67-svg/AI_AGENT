@echo off
title Nexio AI - Autonomous Website Builder Studio
cd /d "%~dp0"
echo Starting Nexio AI Studio...

where ollama >nul 2>nul
if %errorlevel%==0 (
  powershell -NoProfile -Command "try { Invoke-WebRequest -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 2 -UseBasicParsing | Out-Null; exit 0 } catch { exit 1 }"
  if errorlevel 1 (
    echo Starting local Ollama AI server...
    start "Ollama Server" /min ollama serve
    timeout /t 3 /nobreak >nul
  ) else (
    echo Ollama AI server is already running.
  )
) else (
  echo Note: Ollama not found in PATH. Nexio AI will use its built-in Smart Variation Engine.
)

start http://localhost:5173/

npm run dev -- --host
pause
