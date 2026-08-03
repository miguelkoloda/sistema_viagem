@echo off

echo Iniciando backend...
start "Backend - Sistema de Viagens" cmd /k "cd /d %~dp0backend && npm run start:dev"

echo Iniciando frontend...
start "Frontend - Sistema de Viagens" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 5 /nobreak > nul

start http://localhost:5173

exit