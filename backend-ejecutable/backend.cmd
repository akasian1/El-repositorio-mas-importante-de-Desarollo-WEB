@echo off
setlocal
set "DWEB_BACKEND_DIR=%~dp0"
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -Command ^
    "$ErrorActionPreference = 'Stop'; try { $global:LASTEXITCODE = 0; & (Join-Path $env:DWEB_BACKEND_DIR 'backend.ps1'); exit $LASTEXITCODE } catch {" ^
    "    $detalle = '[{0:yyyy-MM-dd HH:mm:ss zzz}] {1}' -f (Get-Date), $_.ToString(); Write-Host $detalle -ForegroundColor Red;" ^
    "    $logs = Join-Path $env:DWEB_BACKEND_DIR 'logs'; try {" ^
    "        New-Item -ItemType Directory -Force -Path $logs | Out-Null; $registro = Join-Path $logs 'lanzador-error.log'; Add-Content -LiteralPath $registro -Value $detalle -Encoding UTF8; Write-Host ('Registro del error: ' + $registro)" ^
    "    } catch { Write-Host ('No se pudo guardar el registro: ' + $_.Exception.Message) -ForegroundColor Red };" ^
    "    $null = Read-Host 'Pulsa Intro para cerrar esta ventana'; exit 1 }"
exit /b %errorlevel%
