$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
Write-Host 'Generate the single owner access key for Prince Hardware Business Desk.'
Write-Host 'This replaces the existing login key. Save it in your password manager; do not paste it into chat.'
$agree = Read-Host 'Type GENERATE to proceed'
if($agree -cne 'GENERATE'){Write-Host 'Cancelled';exit 1}
$bytes=[byte[]]::new(24);$rng=[System.Security.Cryptography.RandomNumberGenerator]::Create();$rng.GetBytes($bytes);$rng.Dispose()
$key='PH-'+[Convert]::ToBase64String($bytes).Replace('+','-').Replace('/','_').TrimEnd('=')
$sha=[System.Security.Cryptography.SHA256]::Create();$hash='sha256:'+([BitConverter]::ToString($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($key)))).Replace('-','').ToLowerInvariant();$sha.Dispose()
$env:CLOUDFLARE_ACCOUNT_ID='5b62540bbd7faf4623e21e14abcc7b86'
$hash | npx --yes wrangler@4.172.1 secret put OWNER_ACCESS_HASH --config wrangler.jsonc
if($LASTEXITCODE -ne 0){Write-Host 'Setup failed. Do not use a key from this attempt.';exit 1}
# Revoke all sessions issued under the previous key, if any.
npx --yes wrangler@4.172.1 d1 execute princehardware-business --remote --command 'DELETE FROM sessions' --config wrangler.jsonc
if($LASTEXITCODE -ne 0){Write-Warning 'Session revocation could not be verified. Contact the administrator before replacing an existing key.'}
Write-Host 'Your single owner access key (save privately now):' -ForegroundColor Green
Write-Host $key -ForegroundColor Cyan
Write-Host 'Login at https://princehardware-shop-admin.yogeshwarpatel24.workers.dev/'
Read-Host 'Press Enter after saving the key securely'
$key=$null;$hash=$null
