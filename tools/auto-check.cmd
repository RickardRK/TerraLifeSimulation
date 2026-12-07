@echo off
setlocal
set REPO=%~dp0..
cd /d "%REPO%"
if not exist "tmp\auto" mkdir "tmp\auto"
set PATH=G:\Program Files\nodejs;%PATH%
set LOG=tmp\auto\check-latest.log
echo === %DATE% %TIME% === > "%LOG%"
call npm run check >> "%LOG%" 2>&1
set CODE=%ERRORLEVEL%
> "tmp\auto\last-exit.txt" echo %CODE%
if not "%CODE%"=="0" copy /Y "%LOG%" "tmp\auto\FAILED.log" >nul
exit /b %CODE%
