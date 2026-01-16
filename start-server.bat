@echo off
echo Installing dependencies...
"C:\Program Files\nodejs\npm.exe" install

echo.
echo Initializing database...
"C:\Program Files\nodejs\node.exe" init-data.js

echo.
echo Starting server...
"C:\Program Files\nodejs\node.exe" server.js

pause
