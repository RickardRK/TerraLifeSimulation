$p=Start-Process -FilePath 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' -ArgumentList '--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=9333','--user-data-dir="$env:TEMP\edge-audit6-$(Get-Random)"','--window-size=1440,1400','file:///G:/dsh文本工作区/TerraLifeSimulation/docs/dossier-previews/style-6.html' -PassThru
Start-Sleep -Seconds 3
$node='C:\Users\DONG_\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe'
& $node 'G:\dsh文本工作区\TerraLifeSimulation\tools\_audit-style6.mjs'
$code=$LASTEXITCODE
Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue
exit $code