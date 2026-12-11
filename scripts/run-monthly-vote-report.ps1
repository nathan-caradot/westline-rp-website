$ErrorActionPreference = "Stop"
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$stateDirectory = Join-Path $projectRoot ".local-state"
$logPath = Join-Path $stateDirectory "monthly-vote-report.log"

New-Item -ItemType Directory -Path $stateDirectory -Force | Out-Null
Set-Location $projectRoot

try {
  & node --env-file=.env.local scripts/monthly-vote-report.mjs 2>&1 | Tee-Object -FilePath $logPath -Append
  exit $LASTEXITCODE
} catch {
  "[$(Get-Date -Format o)] $($_.Exception.Message)" | Add-Content -LiteralPath $logPath
  exit 1
}
