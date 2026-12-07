@echo off
setlocal
:loop
call "%~dp0auto-check.cmd"
timeout /t 7200 /nobreak >nul
goto loop
