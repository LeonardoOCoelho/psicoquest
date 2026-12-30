<#
.SYNOPSIS
  Validador de integridade do banco de questões do PsicoQuest.
  Verifica todos os 171 níveis, IDs duplicados, distribuição de dificuldade,
  correctIndex válido (0..3) e quantas questões faltam para atingir a meta (ex: 50/nível).
#>
param(
  [int]$TargetPerLevel = 50
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$approachesPath = Join-Path $root "js\data\approaches.js"
$dataDir = Join-Path $root "js\data"

$approachesText = [System.IO.File]::ReadAllText($approachesPath, [System.Text.Encoding]::UTF8)
$levelMatches = [regex]::Matches($approachesText, '\{\s*id:\s*"([^"]+)",\s*approachId:\s*"([^"]+)"')
$expectedLevels = [System.Collections.Generic.List[object]]::new()
$levelMap = @{}
foreach ($m in $levelMatches) {
  $lid = $m.Groups[1].Value
  $aid = $m.Groups[2].Value
  $expectedLevels.Add([PSCustomObject]@{ LevelId = $lid; ApproachId = $aid })
  $levelMap[$lid] = [PSCustomObject]@{
    LevelId = $lid
    ApproachId = $aid
    Total = 0
    Facil = 0
    Medio = 0
    Dificil = 0
    InvalidIndex = 0
    MissingExplanation = 0
  }
}

$allIds = @{}
$duplicateIds = [System.Collections.Generic.List[string]]::new()
$orphanLevels = [System.Collections.Generic.HashSet[string]]::new()
$invalidRecords = [System.Collections.Generic.List[string]]::new()

$jsFiles = @(Get-ChildItem -Path $dataDir -Filter "*.js" -File | Where-Object {
  $_.Name -notin @("approaches.js", "cases.js", "cases_extra.js", "minigames.js", "minigames_extra.js", "interactive_bank.js", "interactive_extra.js", "interactive_bank_2.js")
})
$expDir = Join-Path $dataDir "expansions"
if (Test-Path $expDir) {
  $jsFiles += @(Get-ChildItem -Path $expDir -Filter "*.js" -File)
}

$blockRegex = [regex]'(?:(?:questionsByLevel|\b[a-zA-Z_$][\w$]*)\["([a-z0-9-]+)"\]\s*=\s*\[([\s\S]*?)\n\s*\];|add\("([a-z0-9-]+)",\s*\[([\s\S]*?)\n\s*\]\);)'
$qIdRegex = [regex]'(?m)^\s*"?id"?:\s*"([^"]+)"'
$diffRegex = [regex]'(?m)^\s*"?difficulty"?:\s*"([^"]+)"'
$idxRegex = [regex]'(?m)^\s*"?correctIndex"?:\s*(\d+)'
$expRegex = [regex]'(?m)^\s*"?explanation"?:\s*"([^"]*)"'

foreach ($file in $jsFiles) {
  $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
  $blocks = $blockRegex.Matches($content)
  foreach ($blk in $blocks) {
    $lvlId = if ($blk.Groups[1].Success) { $blk.Groups[1].Value } else { $blk.Groups[3].Value }
    $body = if ($blk.Groups[1].Success) { $blk.Groups[2].Value } else { $blk.Groups[4].Value }
    if (-not $levelMap.ContainsKey($lvlId)) {
      [void]$orphanLevels.Add($lvlId)
      continue
    }
    $rec = $levelMap[$lvlId]
    $ids = $qIdRegex.Matches($body)
    $diffs = $diffRegex.Matches($body)
    $idxs = $idxRegex.Matches($body)
    $exps = $expRegex.Matches($body)

    for ($i = 0; $i -lt $ids.Count; $i++) {
      $qid = $ids[$i].Groups[1].Value
      if ($allIds.ContainsKey($qid)) {
        $duplicateIds.Add("$qid (em $($allIds[$qid]) e $($file.Name))")
      } else {
        $allIds[$qid] = $file.Name
      }
      $rec.Total++
    }
    foreach ($d in $diffs) {
      switch ($d.Groups[1].Value) {
        "facil"   { $rec.Facil++ }
        "medio"   { $rec.Medio++ }
        "dificil" { $rec.Dificil++ }
      }
    }
    foreach ($ix in $idxs) {
      $v = [int]$ix.Groups[1].Value
      if ($v -lt 0 -or $v -gt 3) {
        $rec.InvalidIndex++
        $invalidRecords.Add("$lvlId em $($file.Name): correctIndex=$v")
      }
    }
    foreach ($ex in $exps) {
      if ([string]::IsNullOrWhiteSpace($ex.Groups[1].Value)) {
        $rec.MissingExplanation++
      }
    }
  }
}

$totalQuestions = ($levelMap.Values | Measure-Object -Property Total -Sum).Sum
$totalFacil = ($levelMap.Values | Measure-Object -Property Facil -Sum).Sum
$totalMedio = ($levelMap.Values | Measure-Object -Property Medio -Sum).Sum
$totalDificil = ($levelMap.Values | Measure-Object -Property Dificil -Sum).Sum
$emptyLevels = @($levelMap.Values | Where-Object { $_.Total -eq 0 })
$belowTarget = @($levelMap.Values | Where-Object { $_.Total -lt $TargetPerLevel })
$missingForTarget = 0
foreach ($b in $belowTarget) { $missingForTarget += ($TargetPerLevel - $b.Total) }

Write-Host "=== PsicoQuest — Relatorio de Integridade do Banco de Questoes ===" -ForegroundColor Cyan
Write-Host ("Niveis esperados (approaches.js): {0}" -f $expectedLevels.Count)
Write-Host ("Total de questoes objetivas:      {0} (Facil: {1} | Medio: {2} | Dificil: {3})" -f $totalQuestions, $totalFacil, $totalMedio, $totalDificil)
Write-Host ("IDs duplicados:                   {0}" -f $duplicateIds.Count)
Write-Host ("Niveis vazios (0 questoes):       {0}" -f $emptyLevels.Count)
Write-Host ("Niveis orfaos (nao listados):     {0}" -f $orphanLevels.Count)
Write-Host ("correctIndex fora de 0..3:        {0}" -f $invalidRecords.Count)
Write-Host ("Meta de {0} questoes/nivel:        {1} niveis abaixo da meta (faltam {2} questoes no total)" -f $TargetPerLevel, $belowTarget.Count, $missingForTarget)

if ($duplicateIds.Count -gt 0) {
  Write-Host "`nDuplicados encontrados:" -ForegroundColor Yellow
  $duplicateIds | Select-Object -First 15 | ForEach-Object { Write-Host "  - $_" }
}
if ($invalidRecords.Count -gt 0) {
  Write-Host "`nIndices invalidos:" -ForegroundColor Red
  $invalidRecords | Select-Object -First 15 | ForEach-Object { Write-Host "  - $_" }
}
if ($emptyLevels.Count -gt 0) {
  Write-Host "`nNiveis vazios:" -ForegroundColor Red
  $emptyLevels | ForEach-Object { Write-Host "  - $($_.LevelId) ($($_.ApproachId))" }
}

if ($duplicateIds.Count -eq 0 -and $invalidRecords.Count -eq 0 -and $emptyLevels.Count -eq 0) {
  Write-Host "`nINTEGRIDADE OK: nenhum erro estrutural encontrado!" -ForegroundColor Green
  exit 0
} else {
  exit 1
}
