@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

if "%~1"=="" (
  echo.
  echo  Use: drag a .zip onto this file, or run:
  echo      import-post.bat "D:\path\to\posts.zip"
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0import-post.ps1" -Zip "%~1"

echo.
pause
