$docsDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$mdPath = Join-Path $docsDir "VoltBhopal_Project_Report.md"
$htmlPath = Join-Path $docsDir "VoltBhopal_Project_Report.html"
$lines = Get-Content -Path $mdPath -Encoding UTF8

function Escape-Html([string]$s) {
  return $s.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;")
}

function Format-Inline([string]$s) {
  $tokens = New-Object System.Collections.Generic.List[string]
  $withTokens = [regex]::Replace($s, '`([^`]+)`', {
    param($m)
    $idx = $tokens.Count
    $tokens.Add((Escape-Html $m.Groups[1].Value))
    return "@@CODE_${idx}@@"
  })
  $esc = Escape-Html $withTokens
  $esc = [regex]::Replace($esc, '\*\*([^*]+)\*\*', '<strong>$1</strong>')
  $esc = [regex]::Replace($esc, '\*([^*]+)\*', '<em>$1</em>')
  for ($k = 0; $k -lt $tokens.Count; $k++) {
    $esc = $esc.Replace("@@CODE_${k}@@", "<code>$($tokens[$k])</code>")
  }
  return $esc
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>VoltBhopal Project Report</title><style>')
[void]$sb.AppendLine('@page { size: A4; margin: 22mm 18mm 22mm 18mm; }')
[void]$sb.AppendLine('body { font-family: "Segoe UI", Georgia, Arial, sans-serif; color: #1e293b; font-size: 11pt; line-height: 1.72; max-width: 820px; margin: 0 auto; padding: 28px; background: #fff; }')
[void]$sb.AppendLine('.no-print { position: sticky; top: 0; background: #0f172a; color: #f8fafc; padding: 12px 18px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; box-shadow: 0 6px 20px rgba(0,0,0,0.2); }')
[void]$sb.AppendLine('.no-print button { background: #00d2ff; color: #041017; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }')
[void]$sb.AppendLine('@media print { body { max-width: 100%; padding: 0; } .no-print { display: none !important; } }')
[void]$sb.AppendLine('h1.cover-title { font-size: 24pt; color: #0f172a; text-align: center; margin-top: 70px; margin-bottom: 22px; line-height: 1.25; border-bottom: 3px solid #0284c7; padding-bottom: 20px; }')
[void]$sb.AppendLine('h2 { font-size: 16pt; color: #0369a1; border-bottom: 2px solid #cbd5e1; padding-bottom: 6px; margin-top: 24px; margin-bottom: 14px; page-break-before: always; break-before: page; }')
[void]$sb.AppendLine('h2:first-of-type { margin-top: 0; page-break-before: avoid; break-before: avoid; }')
[void]$sb.AppendLine('h3 { font-size: 12.5pt; color: #0f172a; margin-top: 20px; margin-bottom: 8px; page-break-after: avoid; }')
[void]$sb.AppendLine('p { margin-bottom: 11px; text-align: justify; }')
[void]$sb.AppendLine('ul, ol { margin: 8px 0 14px 24px; } li { margin-bottom: 6px; }')
[void]$sb.AppendLine('code { font-family: Consolas, "Courier New", monospace; background: #f1f5f9; color: #0f172a; padding: 1px 5px; border-radius: 4px; font-size: 9pt; }')
[void]$sb.AppendLine('pre { background: #0f172a; color: #e2e8f0; padding: 12px 14px; border-radius: 8px; overflow-x: auto; font-family: Consolas, "Courier New", monospace; font-size: 7.5pt; line-height: 1.42; margin: 14px 0; page-break-inside: avoid; white-space: pre; }')
[void]$sb.AppendLine('table { width: 100%; border-collapse: collapse; margin: 14px 0 18px; font-size: 8.2pt; line-height: 1.42; word-wrap: break-word; }')
[void]$sb.AppendLine('th, td { border: 1px solid #cbd5e1; padding: 6px 7px; text-align: left; vertical-align: top; }')
[void]$sb.AppendLine('th { background: #0f172a; color: #f8fafc; font-weight: 600; }')
[void]$sb.AppendLine('tr:nth-child(even) td { background: #f8fafc; }')
[void]$sb.AppendLine('tr { page-break-inside: avoid; }')
[void]$sb.AppendLine('hr { border: none; border-top: 1px solid #cbd5e1; margin: 18px 0; }')
[void]$sb.AppendLine('.caption { font-style: italic; font-size: 9.5pt; color: #475569; text-align: center; margin-top: -6px; margin-bottom: 16px; }')
[void]$sb.AppendLine('</style></head><body>')
[void]$sb.AppendLine('<div class="no-print"><span><strong>VoltBhopal — Academic &amp; Engineering Project Report</strong> (A4 Print-Ready)</span><button onclick="window.print()">🖨 Print / Save as PDF</button></div>')

$inCode = $false
$inList = $false
$listTag = "ul"
$inTable = $false
$tableHeaderDone = $false

for ($i = 0; $i -lt $lines.Count; $i++) {
  $line = $lines[$i]

  if ($line -match '^```') {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    if ($inTable) { [void]$sb.AppendLine("</tbody></table>"); $inTable = $false; $tableHeaderDone = $false }
    if (-not $inCode) {
      [void]$sb.AppendLine('<pre>')
      $inCode = $true
    } else {
      [void]$sb.AppendLine('</pre>')
      $inCode = $false
    }
    continue
  }

  if ($inCode) {
    [void]$sb.AppendLine((Escape-Html $line))
    continue
  }

  # Table row
  if ($line -match '^\|.*\|$') {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    if ($line -match '^\|[\s:\-\|]+\|$') {
      $tableHeaderDone = $true
      continue
    }
    $cells = $line.Trim('|').Split('|') | ForEach-Object { $_.Trim() }
    if (-not $inTable) {
      [void]$sb.AppendLine('<table><thead><tr>')
      foreach ($c in $cells) { [void]$sb.Append("<th>$(Format-Inline $c)</th>") }
      [void]$sb.AppendLine('</tr></thead><tbody>')
      $inTable = $true
      $tableHeaderDone = $false
    } else {
      [void]$sb.Append('<tr>')
      foreach ($c in $cells) { [void]$sb.Append("<td>$(Format-Inline $c)</td>") }
      [void]$sb.AppendLine('</tr>')
    }
    continue
  } elseif ($inTable) {
    [void]$sb.AppendLine('</tbody></table>')
    $inTable = $false
    $tableHeaderDone = $false
  }

  if ([string]::IsNullOrWhiteSpace($line)) {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    continue
  }

  if ($line -match '^---+$') {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    [void]$sb.AppendLine('<hr />')
    continue
  }

  if ($line -match '^# (.+)$') {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    [void]$sb.AppendLine("<h1 class='cover-title'>$(Format-Inline $Matches[1])</h1>")
    continue
  }

  if ($line -match '^## (.+)$') {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    [void]$sb.AppendLine("<h2>$(Format-Inline $Matches[1])</h2>")
    continue
  }

  if ($line -match '^### (.+)$') {
    if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }
    [void]$sb.AppendLine("<h3>$(Format-Inline $Matches[1])</h3>")
    continue
  }

  if ($line -match '^\s*- (.+)$') {
    if (-not $inList -or $listTag -ne "ul") {
      if ($inList) { [void]$sb.AppendLine("</$listTag>") }
      [void]$sb.AppendLine('<ul>')
      $inList = $true; $listTag = "ul"
    }
    [void]$sb.AppendLine("<li>$(Format-Inline $Matches[1])</li>")
    continue
  }

  if ($line -match '^\d+\. (.+)$') {
    if (-not $inList -or $listTag -ne "ol") {
      if ($inList) { [void]$sb.AppendLine("</$listTag>") }
      [void]$sb.AppendLine('<ol>')
      $inList = $true; $listTag = "ol"
    }
    [void]$sb.AppendLine("<li>$(Format-Inline $Matches[1])</li>")
    continue
  }

  if ($inList) { [void]$sb.AppendLine("</$listTag>"); $inList = $false }

  if ($line -match '^\*(Figure|Table) .+\*$') {
    [void]$sb.AppendLine("<p class='caption'>$(Format-Inline $line)</p>")
  } else {
    [void]$sb.AppendLine("<p>$(Format-Inline $line)</p>")
  }
}

if ($inList) { [void]$sb.AppendLine("</$listTag>") }
if ($inTable) { [void]$sb.AppendLine("</tbody></table>") }
[void]$sb.AppendLine('</body></html>')

[System.IO.File]::WriteAllText($htmlPath, $sb.ToString(), [System.Text.Encoding]::UTF8)
Write-Host "Generated $htmlPath"
