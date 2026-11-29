# =========================================================================
# FIVR. - Neue Fotos fuer die Websites optimieren
# =========================================================================
# So geht's:
#   1. Neue Fotos (jpg, png, webp) in den Ordner "neue-bilder" legen
#      (liegt neben diesem Skript, wird beim ersten Start angelegt).
#   2. Rechtsklick auf diese Datei -> "Mit PowerShell ausfuehren"
#      oder im Terminal:  .\bilder-konvertieren.ps1
#   3. Das Skript legt je Foto zwei WebP-Dateien (800 px und 1600 px)
#      in fivr-prelaunch\img und fivr-shop\img ab und zeigt dir den
#      Namen, den du in bilder.js eintraegst, z. B. 'img/mein-foto'.
#
# Braucht ffmpeg (ist auf diesem PC installiert).
# =========================================================================

param(
  [string]$Quelle = (Join-Path $PSScriptRoot 'neue-bilder'),
  [string[]]$Ziele = @((Join-Path $PSScriptRoot 'fivr-prelaunch\img'), (Join-Path $PSScriptRoot 'fivr-shop\img'))
)

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Host 'ffmpeg wurde nicht gefunden. Installieren mit:  winget install Gyan.FFmpeg' -ForegroundColor Red
  exit 1
}

if (-not (Test-Path $Quelle)) {
  New-Item -ItemType Directory -Path $Quelle | Out-Null
  Write-Host "Ordner angelegt: $Quelle"
  Write-Host 'Lege dort deine Fotos ab und starte das Skript nochmal.'
  exit 0
}

$dateien = Get-ChildItem -Path $Quelle -File | Where-Object { $_.Extension -match '^\.(jpe?g|png|webp)$' }
if (-not $dateien) {
  Write-Host "Keine Fotos in $Quelle gefunden (jpg, png oder webp)." -ForegroundColor Yellow
  exit 0
}

foreach ($ziel in $Ziele) { if (-not (Test-Path $ziel)) { New-Item -ItemType Directory -Path $ziel -Force | Out-Null } }

Write-Host ''
Write-Host 'Fertig konvertiert. In bilder.js eintragen:' -ForegroundColor Green
foreach ($f in $dateien) {
  # Dateiname webtauglich machen: klein, ohne Leer- und Sonderzeichen
  $name = $f.BaseName.ToLower()
  $name = $name.Replace([string][char]0x00E4, 'ae').Replace([string][char]0x00F6, 'oe').Replace([string][char]0x00FC, 'ue').Replace([string][char]0x00DF, 'ss')
  $name = ($name -replace '[^a-z0-9]+', '-').Trim('-')
  foreach ($ziel in $Ziele) {
    foreach ($w in 800, 1600) {
      $out = Join-Path $ziel "$name-$w.webp"
      $vf = "scale='if(gt(iw,ih),min($w,iw),-2)':'if(gt(iw,ih),-2,min($w,ih))':flags=lanczos"
      & ffmpeg -loglevel error -y -i $f.FullName -vf $vf -c:v libwebp -quality 80 -compression_level 6 $out
    }
  }
  Write-Host ("   '{0}'   <- {1}" -f "img/$name", $f.Name)
}
Write-Host ''
Write-Host 'Danach den Ordner img/ (bzw. die neuen Dateien) und bilder.js auf Strato hochladen.'
