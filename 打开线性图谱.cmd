@echo off
setlocal
chcp 65001 >nul
node "%~dp0scripts\open-site.mjs"
if errorlevel 1 (
  pause
  exit /b 1
)
