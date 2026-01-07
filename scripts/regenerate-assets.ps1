Add-Type -AssemblyName System.Drawing

function New-Png {
    param(
        [Parameter(Mandatory = $true)] [string] $Path,
        [Parameter(Mandatory = $true)] [int] $Width,
        [Parameter(Mandatory = $true)] [int] $Height,
        [Parameter(Mandatory = $true)] [byte] $R,
        [Parameter(Mandatory = $true)] [byte] $G,
        [Parameter(Mandatory = $true)] [byte] $B
    )

    $bmp = New-Object System.Drawing.Bitmap $Width, $Height
    $gfx = [System.Drawing.Graphics]::FromImage($bmp)
    $gfx.Clear([System.Drawing.Color]::FromArgb(255, $R, $G, $B))
    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
    $gfx.Dispose()
    $bmp.Dispose()
}

$root = Split-Path -Path $PSScriptRoot -Parent
$assets = Join-Path $root "assets"

New-Png -Path (Join-Path $assets "icon.png") -Width 1024 -Height 1024 -R 14 -G 165 -B 233
New-Png -Path (Join-Path $assets "adaptive-icon.png") -Width 1024 -Height 1024 -R 56 -G 189 -B 248
New-Png -Path (Join-Path $assets "favicon.png") -Width 128 -Height 128 -R 14 -G 165 -B 233
New-Png -Path (Join-Path $assets "splash.png") -Width 1200 -Height 2000 -R 255 -G 255 -B 255
