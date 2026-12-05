@echo off
echo ========================================
echo   KAU GORESKAN - Local Server
echo ========================================
echo.
echo Mencoba menjalankan local server...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [1/2] Node.js ditemukan, menggunakan http-server...
    echo.
    npx --yes http-server . -p 8000 -o
    goto :end
)

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [1/2] Python ditemukan, menggunakan HTTP server...
    echo.
    echo Buka browser dan akses: http://localhost:8000
    echo.
    echo Tekan Ctrl+C untuk stop server
    echo.
    python -m http.server 8000
    goto :end
)

REM Check if PHP is installed
where php >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [1/2] PHP ditemukan, menggunakan built-in server...
    echo.
    echo Buka browser dan akses: http://localhost:8000
    echo.
    echo Tekan Ctrl+C untuk stop server
    echo.
    php -S localhost:8000
    goto :end
)

REM No server found
echo [ERROR] Tidak ditemukan Node.js, Python, atau PHP!
echo.
echo Silakan install salah satu:
echo - Node.js: https://nodejs.org/
echo - Python: https://www.python.org/downloads/
echo.
echo Atau buka file index.html langsung di browser
echo (tapi kamera mungkin tidak berfungsi tanpa HTTPS)
echo.
pause

:end
