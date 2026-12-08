param(
  [string]$PdfPath = (Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "VoltBhopal_Project_Report.pdf"),
  [int]$StartPage = 6
)

$enc = [System.Text.Encoding]::GetEncoding(28591)
$bytes = [System.IO.File]::ReadAllBytes($PdfPath)
$text = $enc.GetString($bytes)

$sizeMatch = [regex]::Match($text, '/Size\s+(\d+)')
$rootMatch = [regex]::Match($text, '/Root\s+(\d+\s+\d+\s+R)')
$infoMatch = [regex]::Match($text, '/Info\s+(\d+\s+\d+\s+R)')
$xrefMatches = [regex]::Matches($text, 'startxref\s+(\d+)')

$nextId = [int]$sizeMatch.Groups[1].Value
$rootRef = $rootMatch.Groups[1].Value
$infoRef = if ($infoMatch.Success) { $infoMatch.Groups[1].Value } else { "" }
$prevXref = $xrefMatches[$xrefMatches.Count - 1].Groups[1].Value

# Balanced dictionary matcher up to 3 levels deep
$objMatches = [regex]::Matches($text, '(?s)(\d+)\s+0\s+obj\s*(<<(?:[^<>]|<<(?:[^<>]|<<[^<>]*>>)*>>)*>>)\s*endobj')
$pageObjMatches = $objMatches | Where-Object { $_.Groups[2].Value -match '/Type\s*/Page(?!s)\b' }
Write-Host "Found $($pageObjMatches.Count) pages. Stamping Page $StartPage to $($StartPage + $pageObjMatches.Count - 1)..."

$sb = New-Object System.Text.StringBuilder
[void]$sb.Append($text)
$offsets = @{}

function Append-Obj([int]$id, [string]$body) {
  $offsets[$id] = $sb.Length
  [void]$sb.Append("$id 0 obj`n$body`nendobj`n")
}

# 1. Shared Type1 Helvetica Font + Shared Pre-stream ('q')
$fontId = $nextId; $nextId++
Append-Obj $fontId "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"

$preId = $nextId; $nextId++
$preBody = "q"
Append-Obj $preId "<< /Length $($preBody.Length) >>`nstream`n$preBody`nendstream"

# 2. For each page, append post-stream ('Q' + Header/Footer) + updated Page dict
$pageNum = $StartPage
foreach ($m in $pageObjMatches) {
  $pageId = [int]$m.Groups[1].Value
  $pageDict = $m.Groups[2].Value

  $streamContent = "Q`nq`nBT /VoltF1 9 Tf 0.32 0.38 0.48 rg 1 0 0 1 505 28 Tm (Page $pageNum) Tj ET`nBT /VoltF1 8 Tf 0.55 0.62 0.70 rg 1 0 0 1 51 812 Tm (VoltBhopal - Smart EV Charging Grid \(MP-04\)) Tj ET`nQ"
  $streamId = $nextId; $nextId++
  Append-Obj $streamId "<< /Length $($streamContent.Length) >>`nstream`n$streamContent`nendstream"

  $newDict = $pageDict
  if ($newDict -match '/Contents\s+(\d+\s+\d+\s+R)') {
    $origC = $Matches[1]
    $newDict = [regex]::Replace($newDict, '/Contents\s+\d+\s+\d+\s+R', "/Contents [$preId 0 R $origC $streamId 0 R]", 1)
  } elseif ($newDict -match '/Contents\s*\[([^\]]+)\]') {
    $origArr = $Matches[1]
    $newDict = [regex]::Replace($newDict, '/Contents\s*\[[^\]]+\]', "/Contents [$preId 0 R $origArr $streamId 0 R]", 1)
  }

  if ($newDict -match '/Font\s*<<') {
    $newDict = [regex]::Replace($newDict, '/Font\s*<<', "/Font << /VoltF1 $fontId 0 R ", 1)
  } elseif ($newDict -match '/Resources\s*<<') {
    $newDict = [regex]::Replace($newDict, '/Resources\s*<<', "/Resources << /Font << /VoltF1 $fontId 0 R >> ", 1)
  }

  Append-Obj $pageId $newDict
  $pageNum++
}

# 3. Incremental xref
$xrefOffset = $sb.Length
[void]$sb.Append("xref`n0 1`n0000000000 65535 f `n")
$sortedIds = $offsets.Keys | Sort-Object
foreach ($id in $sortedIds) {
  [void]$sb.Append("$id 1`n")
  $offStr = $offsets[$id].ToString("0000000000")
  [void]$sb.Append("$offStr 00000 n `n")
}

$infoLine = if ($infoRef) { "`n/Info $infoRef" } else { "" }
[void]$sb.Append("trailer`n<< /Size $nextId`n/Root $rootRef$infoLine`n/Prev $prevXref >>`nstartxref`n$xrefOffset`n%%EOF`n")

[System.IO.File]::WriteAllBytes($PdfPath, $enc.GetBytes($sb.ToString()))
Write-Host "Stamped PDF saved successfully ($($sb.Length) bytes)."
