param(
  [Parameter(Mandatory = $true)] [string] $SourcePath,
  [string] $OutputPath = (Join-Path $PSScriptRoot "..\public\teachers.json")
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Read-XlsxXml([System.IO.Compression.ZipArchive] $Zip, [string] $Name) {
  $entry = $Zip.GetEntry($Name)
  if (-not $entry) { throw "The Excel file does not contain $Name." }
  $reader = [System.IO.StreamReader]::new($entry.Open())
  try { [xml] $reader.ReadToEnd() } finally { $reader.Dispose() }
}

function Get-CellValue($Cell, [string[]] $Strings) {
  if ($Cell.t -eq "s") { return $Strings[[int] $Cell.v] }
  $inline = $Cell.SelectSingleNode("*[local-name()='is']/*[local-name()='t']")
  if ($inline) { return $inline.InnerText }
  return $Cell.v
}

$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $SourcePath))
try {
  $stringsXml = Read-XlsxXml $zip "xl/sharedStrings.xml"
  $sheetXml = Read-XlsxXml $zip "xl/worksheets/sheet1.xml"
} finally { $zip.Dispose() }

$strings = @($stringsXml.DocumentElement.si | ForEach-Object { $_.InnerText })
$rows = @($sheetXml.worksheet.sheetData.row)
$headers = @($rows[0].c | ForEach-Object { Get-CellValue $_ $strings })

# The supplied Google Form exports these four columns after timestamp, email and score.
# Keeping their positions avoids Windows PowerShell's legacy UTF-8 parsing issue with Arabic headers.
if ($headers.Count -lt 7) { throw "The teachers file does not have the expected seven columns." }
$nameColumn = 3
$subjectColumn = 4
$gradesColumn = 5
$zoomColumn = 6
$zoomPattern = [regex]"https://(?:[a-z0-9-]+\.)?zoom\.us/[^\s`"<>]+"

$teachers = foreach ($row in $rows | Select-Object -Skip 1) {
  $values = @($row.c | ForEach-Object { Get-CellValue $_ $strings })
  $name = ([string] $values[$nameColumn]).Trim()
  $subject = ([string] $values[$subjectColumn]).Trim()
  $zoom = $zoomPattern.Match([string] $values[$zoomColumn]).Value
  $grades = @(([string] $values[$gradesColumn]).Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ })
  if ($name -and $subject -and $grades.Count -and $zoom) {
    [pscustomobject]@{ name = $name; subject = $subject; grades = $grades; zoomUrl = $zoom; status = "active" }
  }
}

$teachers | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $OutputPath -Encoding utf8
Write-Host "Synced $(@($teachers).Count) active teachers to $OutputPath"
