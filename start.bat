@echo off
chcp 65001 >nul 2>&1
title Claude Code Local

set "PATH=%USERPROFILE%\.bun\bin;%PATH%"
cd /d "%~dp0"

echo ============================================
echo   Claude Code Local - Starting...
echo ============================================
echo.

bun --env-file=.env ./src/entrypoints/cli.tsx %*

if %errorlevel% neq 0 (
    echo.
    echo [Fallback] TUI failed, trying recovery CLI...
    echo.
    set CLAUDE_CODE_FORCE_RECOVERY_CLI=1
    bun --env-file=.env ./src/localRecoveryCli.ts %*
)

pause
