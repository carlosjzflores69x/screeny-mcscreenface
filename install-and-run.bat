@echo off
setlocal
pushd "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto missing_node

for /f "delims=" %%v in ('node -p "process.versions.node.split('.')[0]"') do set "NODE_MAJOR=%%v"
if not defined NODE_MAJOR goto invalid_node
if %NODE_MAJOR% LSS 18 goto old_node

where npm >nul 2>nul
if errorlevel 1 goto missing_npm

if not exist "node_modules" (
  echo Installing Screeny dependencies...
  call npm.cmd ci
  if errorlevel 1 goto install_failed
)

echo Starting Screeny McScreenface...
echo Close this window or press Ctrl+C to stop the local server.
if defined SCREENY_NO_OPEN (
  call npm.cmd run dev -- --host 127.0.0.1
) else (
  call npm.cmd run dev -- --host 127.0.0.1 --open
)
set "EXIT_CODE=%ERRORLEVEL%"
popd
exit /b %EXIT_CODE%

:missing_node
echo Node.js 18 or newer is required. Install it from https://nodejs.org/
start "" "https://nodejs.org/"
goto error

:old_node
echo Node.js 18 or newer is required. The detected version is too old.
start "" "https://nodejs.org/"
goto error

:invalid_node
echo Could not determine the installed Node.js version.
goto error

:missing_npm
echo npm was not found. Reinstall Node.js from https://nodejs.org/
goto error

:install_failed
echo Dependency installation failed. Review the npm output above.
goto error

:error
popd
pause
exit /b 1
