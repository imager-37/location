@echo off
cd /d "%~dp0"
set PORT=8787
set PY=

echo [1/3] Looking for Python...
python --version >nul 2>&1
if not errorlevel 1 set PY=python
if defined PY goto :run
py -3 --version >nul 2>&1
if not errorlevel 1 set PY=py -3
if defined PY goto :run

echo Python not found. Trying to install with winget...
winget --version >nul 2>&1
if errorlevel 1 goto :nowinget
winget install -e --id Python.Python.3.12 --accept-package-agreements --accept-source-agreements

rem PATH is not refreshed right after install, so look in the default install folder
for /d %%D in ("%LocalAppData%\Programs\Python\Python3*") do if exist "%%D\python.exe" set PY="%%D\python.exe"
if defined PY goto :run
echo Install finished but Python still not found. Close this window and double-click again.
goto :end

:nowinget
echo winget is not available. Please install Python manually: https://www.python.org/downloads/
goto :end

:run
echo [2/3] Using: %PY%
echo [3/3] Server: http://localhost:%PORT%   (Ctrl+C to stop)
start "" "http://localhost:%PORT%"
%PY% -m http.server %PORT%

:end
echo.
pause
