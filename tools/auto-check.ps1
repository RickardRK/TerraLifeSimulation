$ErrorActionPreference = 'Continue'
$Repo = Split-Path -Parent $PSScriptRoot
$LogDir = Join-Path $Repo 'tmp\auto'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$Stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$Log = Join-Path $LogDir "check-$Stamp.log"
$StatusFile = Join-Path $LogDir 'last-status.json'
$FailFile = Join-Path $LogDir 'FAILED.log'
$NodeDir = 'G:\Program Files\nodejs'
$env:Path = $NodeDir + ';' + $env:Path
Set-Location $Repo
$start = Get-Date
$output = & (Join-Path $NodeDir 'npm.cmd') run check *>&1
$code = $LASTEXITCODE
$output | Out-File -FilePath $Log -Encoding utf8
$duration = [math]::Round(((Get-Date) - $start).TotalSeconds)
$status = [ordered]@{
  time = (Get-Date).ToString('o')
  exitCode = $code
  durationSeconds = $duration
  log = $Log
}
$status | ConvertTo-Json | Set-Content -Path $StatusFile -Encoding utf8
if ($code -ne 0) {
  Copy-Item -Path $Log -Destination $FailFile -Force
} elseif (Test-Path $FailFile) {
  Remove-Item $FailFile -Force
}
Get-ChildItem $LogDir -Filter 'check-*.log' | Sort-Object LastWriteTime -Descending | Select-Object -Skip 40 | Remove-Item -Force
exit $code
