[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$logs = Join-Path $PSScriptRoot 'logs'

try {
    $jar = Join-Path $PSScriptRoot 'target\dweb-cliente-backend-1.0.0.jar'
    $javadoc = Join-Path $PSScriptRoot 'target\reports\apidocs\index.html'
    $rutaJar = [regex]::Escape($jar)
    $patron = '(?i)(?:^|\s)-jar\s+(?:"' + $rutaJar + '"|' + $rutaJar + ')(?:\s|$)'
    $puerto = if ($env:PORT) { [int]$env:PORT } else { 8000 }
    if ($puerto -lt 1 -or $puerto -gt 65535) { throw 'PORT debe estar entre 1 y 65535.' }
    $url = "http://127.0.0.1:$puerto"

    function Buscar-Backend {
        $procesos = @(Get-CimInstance Win32_Process -Filter "name = 'java.exe' OR name = 'javaw.exe'" |
            Where-Object { $_.CommandLine -match $patron })
        $padres = @($procesos | ForEach-Object { $_.ParentProcessId })
        $procesos | Where-Object { $_.ProcessId -notin $padres }
    }

    function Probar-Puerto {
        $cliente = [System.Net.Sockets.TcpClient]::new()
        try {
            $cliente.Connect('127.0.0.1', $puerto)
            return $true
        } catch [System.Net.Sockets.SocketException] {
            return $false
        } finally {
            $cliente.Dispose()
        }
    }

    New-Item -ItemType Directory -Force -Path $logs | Out-Null
    $bloqueo = [System.IO.File]::Open((Join-Path $logs 'lanzador.lock'), 'OpenOrCreate', 'ReadWrite', 'None')
    try {
        $existentes = @(Buscar-Backend)
        if ($existentes.Count -gt 0) {
            foreach ($existente in $existentes) {
                $proceso = Get-Process -Id $existente.ProcessId -ErrorAction SilentlyContinue
                if ($null -ne $proceso) {
                    Stop-Process -InputObject $proceso
                    if (-not $proceso.WaitForExit(15000)) { throw "No se pudo detener el PID $($proceso.Id)." }
                }
            }
            Write-Host 'Backend detenido.'
            return
        }

        if (Probar-Puerto) { throw "El puerto $puerto ya esta ocupado por otro proceso." }

        foreach ($archivo in @($jar, $javadoc, (Join-Path $PSScriptRoot 'data\festival.db'))) {
            if (-not (Test-Path -LiteralPath $archivo -PathType Leaf)) {
                throw "Paquete incompleto. Falta: $archivo"
            }
        }

        $opciones = @{
            FilePath = (Get-Command java.exe).Source
            ArgumentList = '-jar "' + $jar + '"'
            WorkingDirectory = $PSScriptRoot
            WindowStyle = 'Hidden'
            PassThru = $true
            RedirectStandardOutput = (Join-Path $logs 'backend.log')
            RedirectStandardError = (Join-Path $logs 'backend-error.log')
        }
        $proceso = Start-Process @opciones
        try {
            $iniciado = $false
            $limite = (Get-Date).AddSeconds(45)
            do {
                try {
                    $respuesta = Invoke-WebRequest -UseBasicParsing -Uri "$url/apidocs/index.html" -TimeoutSec 2
                    if ($respuesta.StatusCode -eq 200 -and $respuesta.Content -match 'Festival React RA3') {
                        $iniciado = $true
                        break
                    }
                } catch [System.Net.WebException] { }
                if ($proceso.HasExited -and @(Buscar-Backend).Count -eq 0) {
                    throw 'Java termino antes de iniciar el servidor. Consulta logs/.'
                }
                Start-Sleep -Milliseconds 400
            } while ((Get-Date) -lt $limite)
            if (-not $iniciado) { throw 'El servidor no publico el Javadoc a tiempo. Consulta logs/.' }
        } catch {
            foreach ($existente in @(Buscar-Backend)) {
                Stop-Process -Id $existente.ProcessId -ErrorAction SilentlyContinue
            }
            if (-not $proceso.HasExited) { Stop-Process -InputObject $proceso -ErrorAction SilentlyContinue }
            throw
        }
    } finally {
        $bloqueo.Dispose()
    }
} catch {
    $fallo = $_
    $registro = Join-Path $logs 'lanzador-error.log'
    $detalle = @(
        ('[{0:yyyy-MM-dd HH:mm:ss zzz}] {1}' -f (Get-Date), $fallo.Exception.Message)
        $fallo.InvocationInfo.PositionMessage
        $fallo.Exception.ToString()
        $fallo.ScriptStackTrace
        ''
    )

    Write-Host ("Error del lanzador: {0}" -f $fallo.Exception.Message) -ForegroundColor Red
    try {
        try {
            New-Item -ItemType Directory -Force -Path $logs | Out-Null
            Add-Content -LiteralPath $registro -Value $detalle -Encoding UTF8
        } catch {
            Write-Host ("No se pudo escribir en {0}: {1}" -f $registro, $_.Exception.Message)
            $registro = Join-Path ([IO.Path]::GetTempPath()) 'dweb-cliente-backend-lanzador-error.log'
            Add-Content -LiteralPath $registro -Value $detalle -Encoding UTF8
        }
        Write-Host "Registro del error: $registro"
    } catch {
        Write-Host ("No se pudo guardar el registro: {0}" -f $_.Exception.Message) -ForegroundColor Red
    }

    $null = Read-Host 'Pulsa Intro para continuar'
    exit 1
}

Write-Host 'Backend iniciado.'
Write-Host "Comprobar la API: $url/api/grupos"
Write-Host "Javadoc: $url/apidocs/index.html"
$null = Read-Host 'Pulsa Intro para cerrar esta ventana'
