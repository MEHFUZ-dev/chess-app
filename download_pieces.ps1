$baseUrl = "https://raw.githubusercontent.com/lichess-org/lila/8f8cf9941b38b346e3d3a362a9abaa9b7c72bbf4/public/piece/kosal/"
$pieces = @(
    "wK", "wQ", "wR", "wB", "wN", "wP",
    "bK", "bQ", "bR", "bB", "bN", "bP"
)

foreach ($piece in $pieces) {
    $url = "${baseUrl}${piece}.svg"
    $output = "public/pieces/${piece}.svg"
    Write-Host "Downloading ${piece}..."
    Invoke-WebRequest -Uri $url -OutFile $output
}

Write-Host "All pieces downloaded to public/pieces/"
