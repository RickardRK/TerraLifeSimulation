# 下载 ArknightsSearch 的剧情语料（约 31MB）
# 用法：pwsh -File tools/fetch-corpus.ps1
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $root "corpus"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$base = "https://raw.githubusercontent.com/ArknightsSearch/ArknightsSearch-resource/main/data/story"
$files = @("text_data.json", "story_data.json", "zone_index.json", "zone_name.json", "char_name2story.json")
foreach ($f in $files) {
  $out = Join-Path $dest $f
  if (Test-Path $out) { Write-Host "跳过（已存在）: $f"; continue }
  Write-Host "下载 $f ..."
  Invoke-WebRequest -Uri "$base/$f" -OutFile $out -TimeoutSec 300
  Write-Host ("  完成: {0:N0} bytes" -f (Get-Item $out).Length)
}
Write-Host "语料就绪，可以运行: node tools/corpus-search.mjs 内卫"
