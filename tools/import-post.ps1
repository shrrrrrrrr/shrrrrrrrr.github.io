<#
.SYNOPSIS
  把导出的 Markdown 压缩包导入 Hexo 博客。

.DESCRIPTION
  压缩包里可以有一篇或多篇 .md，以及图片文件夹（assets / images / attachments 都行）。
  脚本会：
    1. 解压到临时目录；
    2. 每篇 .md 生成 source/_posts/<slug>.md（缺 front-matter 就自动补）；
    3. 把正文引用到的本地图片复制到 source/img/posts/<slug>/；
    4. 把正文里的图片路径改成 /img/posts/<slug>/xxx.png；
    5. 报告哪些图片找不到。

.EXAMPLE
  .\import-post.ps1 -Zip "D:\下载\博客.zip"

.EXAMPLE
  .\import-post.ps1 -Zip "D:\下载\博客.zip" -Slug java-collections -Category 计算机技术 -Tags Java,集合框架
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true, Position = 0)]
  [string]$Zip,

  [string]$Slug,

  [string]$Category,

  [string[]]$Tags,

  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }

$root     = Split-Path -Parent $PSScriptRoot
$postsDir = Join-Path $root 'source\_posts'
$imgRoot  = Join-Path $root 'source\img\posts'

if (-not (Test-Path -LiteralPath $Zip)) { throw "找不到压缩包：$Zip" }
if (-not (Test-Path -LiteralPath $postsDir)) { throw "路径不对，脚本应该放在 MyBlog\tools 下：$postsDir" }

# -Tags "a,b" 和 -Tags a,b 都按逗号拆开
if ($Tags) {
  $Tags = @($Tags | ForEach-Object { $_ -split '[,，、]' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
}

# ---------- 工具函数 ----------

function Get-AsciiSlug([string]$name) {
  $base = [IO.Path]::GetFileNameWithoutExtension($name).ToLower()
  if ($base -notmatch '^[a-z0-9 _.-]+$') { return $null }
  $s = $base -replace '[ _]+', '-'
  $s = $s -replace '[^a-z0-9-]', ''
  $s = $s -replace '-{2,}', '-'
  return $s.Trim('-')
}

function Get-SafeImageName([string]$fileName) {
  $base = [IO.Path]::GetFileNameWithoutExtension($fileName).ToLower()
  $ext  = [IO.Path]::GetExtension($fileName).ToLower()
  $base = $base -replace '[^a-z0-9_-]', ''
  if ([string]::IsNullOrWhiteSpace($base)) { $base = 'image' }
  return "$base$ext"
}

function Resolve-LocalImage([string]$ref, [string]$mdDir, [string]$workRoot) {
  $clean = $ref.Trim()
  if ($clean -match '^(https?:|data:|//)') { return $null }
  $clean = $clean -replace '\\', '/'
  try { $clean = [Uri]::UnescapeDataString($clean) } catch { }
  $clean = $clean.TrimStart('./')

  $candidates = @(
    (Join-Path $mdDir  ($clean -replace '/', '\')),
    (Join-Path $workRoot ($clean -replace '/', '\'))
  )
  foreach ($c in $candidates) {
    if (Test-Path -LiteralPath $c -PathType Leaf) { return (Get-Item -LiteralPath $c) }
  }

  $leaf = Split-Path $clean -Leaf
  if ($leaf) {
    $hit = Get-ChildItem -LiteralPath $workRoot -Recurse -File -Filter $leaf -ErrorAction SilentlyContinue |
           Select-Object -First 1
    if ($hit) { return $hit }
  }
  return $null
}

function Set-FrontMatter([string]$text, [string]$title, [string]$category, [string[]]$tags) {
  $hasFm = $text -match '(?s)^\s*---\r?\n'
  $now   = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')

  # YAML 里冒号、井号开头的标题必须加引号
  $safeTitle = $title -replace '\\', '\\' -replace '"', '\"'
  if ($safeTitle -match '[:#\[\]{}&*!|>%@`]' -or $safeTitle -match '^\s|\s$') {
    $safeTitle = '"' + $safeTitle + '"'
  }

  if (-not $hasFm) {
    $fm = @('---', "title: $safeTitle", "date: $now")
    if ($category) { $fm += 'categories:'; $fm += "  - $category" }
    if ($tags -and $tags.Count -gt 0) { $fm += 'tags:'; foreach ($t in $tags) { $fm += "  - $t" } }
    $fm += '---'
    return (($fm -join "`r`n") + "`r`n`r`n" + $text.TrimStart())
  }

  # 已有 front-matter，只补缺失的 title / date
  $close = [regex]::Match($text, '(?s)^\s*---\r?\n(.*?)\r?\n---')
  if (-not $close.Success) { return $text }

  $body = $close.Groups[1].Value
  $add  = @()
  if ($body -notmatch '(?m)^title:') { $add += "title: $safeTitle" }
  if ($body -notmatch '(?m)^date:')  { $add += "date: $now" }
  if ($add.Count -eq 0) { return $text }

  $newBody = ($add -join "`r`n") + "`r`n" + $body
  return $text.Substring(0, $close.Groups[1].Index) + $newBody + $text.Substring($close.Groups[1].Index + $body.Length)
}

# ---------- 解压 ----------

$work = Join-Path $env:TEMP ('hexo-import-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Path $work | Out-Null
Write-Host "解压到 $work" -ForegroundColor DarkGray
try {
  Expand-Archive -LiteralPath $Zip -DestinationPath $work -Force
} catch {
  Remove-Item $work -Recurse -Force -ErrorAction SilentlyContinue
  throw "解压失败：$($_.Exception.Message)"
}

$mdFiles = Get-ChildItem -LiteralPath $work -Recurse -File -Filter *.md |
           Where-Object { $_.Name -notmatch '^(readme|index)\.md$' }

if (-not $mdFiles) {
  Remove-Item $work -Recurse -Force -ErrorAction SilentlyContinue
  throw "压缩包里没有找到 .md 文件"
}

if ($mdFiles.Count -gt 1 -and $Slug) {
  Write-Host "压缩包里有 $($mdFiles.Count) 篇，-Slug 参数会被忽略，按文件名生成。" -ForegroundColor Yellow
  $Slug = $null
}

$report = @()
$stamp  = Get-Date -Format 'yyyyMMdd-HHmm'

foreach ($md in $mdFiles) {
  $raw = [IO.File]::ReadAllText($md.FullName, [Text.Encoding]::UTF8)

  # 标题：front-matter > 一级标题 > 文件名
  $title = $null
  $fm = [regex]::Match($raw, '(?s)^\s*---\r?\n(.*?)\r?\n---')
  if ($fm.Success) {
    $t = [regex]::Match($fm.Groups[1].Value, '(?m)^title:\s*(.+?)\s*$')
    if ($t.Success) { $title = $t.Groups[1].Value.Trim('"', "'") }
  }
  if (-not $title) {
    $h = [regex]::Match($raw, '(?m)^#\s+(.+?)\s*$')
    if ($h.Success) { $title = $h.Groups[1].Value.Trim() }
  }
  if (-not $title) { $title = [IO.Path]::GetFileNameWithoutExtension($md.Name) }

  # slug：参数 > 文件名 > 时间戳
  $finalSlug = $Slug
  if (-not $finalSlug) { $finalSlug = Get-AsciiSlug($md.Name) }
  if (-not $finalSlug) { $finalSlug = "post-$stamp" }
  $finalSlug = $finalSlug.ToLower()

  $baseSlug = $finalSlug
  $n = 2
  while (Test-Path -LiteralPath (Join-Path $postsDir "$finalSlug.md")) {
    $finalSlug = "$baseSlug-$n"; $n++
  }

  $text = $raw

  # 开头的一级标题如果和文章标题重复，去掉，避免页面出现两个大标题
  $h1 = [regex]::Match($text, '(?m)^\s*#\s+(.+?)\s*$')
  if ($h1.Success -and $h1.Index -lt 600 -and $h1.Groups[1].Value.Trim() -eq $title) {
    $text = $text.Remove($h1.Index, $h1.Length)
    $text = $text -replace '^\s*\r?\n', ''
  }

  # Obsidian 图片语法转标准 Markdown
  $text = [regex]::Replace($text, '!\[\[([^\]\|]+)(\|[^\]]*)?\]\]', {
    param($m)
    $p = $m.Groups[1].Value.Trim()
    "![]($p)"
  })

  # 收集正文里的本地图片引用
  $refs = New-Object System.Collections.Generic.List[string]
  foreach ($m in [regex]::Matches($text, '!\[[^\]]*\]\(\s*<?([^)\s>]+)>?\s*(?:"[^"]*")?\)')) {
    $refs.Add($m.Groups[1].Value)
  }
  foreach ($m in [regex]::Matches($text, '<img[^>]+src=["'']([^"'']+)["'']')) {
    $refs.Add($m.Groups[1].Value)
  }

  # 收集 front-matter 里的封面字段（cover / top_img 等），它们同样指向本地图片
  $fmBlock = [regex]::Match($text, '(?s)^\s*---\r?\n(.*?)\r?\n---')
  if ($fmBlock.Success) {
    $fmText = $fmBlock.Groups[1].Value
    foreach ($m in [regex]::Matches($fmText, '(?m)^\s*(?:-\s*)?(?:cover|top_img|banner|thumbnail|image|avatar)\s*:\s*(.+?)\s*$')) {
      $refs.Add($m.Groups[1].Value.Trim().Trim('"').Trim("'"))
    }
    # cover 写成列表的情况：  - a.jpg
    foreach ($m in [regex]::Matches($fmText, '(?m)^\s*-\s*([^\s#]+\.(?:png|jpe?g|webp|gif|avif|svg))\s*$')) {
      $refs.Add($m.Groups[1].Value.Trim())
    }
  }

  $imgDir = Join-Path $imgRoot $finalSlug
  $copied = 0
  $missing = New-Object System.Collections.Generic.List[string]
  $byFile = @{}

  foreach ($ref in ($refs | Where-Object { $_ } | Select-Object -Unique)) {
    if ($ref -match '^(https?:|data:|//|/|#)') { continue }
    if ($ref -match '^(true|false|null)$') { continue }

    $file = Resolve-LocalImage -ref $ref -mdDir $md.DirectoryName -workRoot $work
    if (-not $file) { $missing.Add($ref); continue }

    # 同一张图被正文和封面同时引用时，只复制一次
    $key = $file.FullName.ToLower()
    if ($byFile.ContainsKey($key)) {
      $text = $text.Replace($ref, $byFile[$key])
      continue
    }

    $safe = Get-SafeImageName $file.Name
    if (-not $DryRun) {
      New-Item -ItemType Directory -Force -Path $imgDir | Out-Null
      $target = Join-Path $imgDir $safe
      $i = 2
      while (Test-Path -LiteralPath $target) {
        $safe = [IO.Path]::GetFileNameWithoutExtension((Get-SafeImageName $file.Name)) + "-$i" + [IO.Path]::GetExtension($file.Name).ToLower()
        $target = Join-Path $imgDir $safe
        $i++
      }
      Copy-Item -LiteralPath $file.FullName -Destination $target -Force
    }
    $newRef = "/img/posts/$finalSlug/$safe"
    $byFile[$key] = $newRef
    $text = $text.Replace($ref, $newRef)
    $copied++
  }

  $text = Set-FrontMatter -text $text -title $title -category $Category -tags $Tags

  if (-not $DryRun) {
    New-Item -ItemType Directory -Force -Path $postsDir | Out-Null
    [IO.File]::WriteAllText((Join-Path $postsDir "$finalSlug.md"), $text, (New-Object Text.UTF8Encoding($false)))
  }

  $report += [pscustomobject]@{
    标题 = $title
    文件 = "source/_posts/$finalSlug.md"
    图片 = $copied
    缺失 = ($missing -join ', ')
  }
}

Remove-Item $work -Recurse -Force -ErrorAction SilentlyContinue

$report | Format-Table -AutoSize -Wrap

$missCount = ($report | Measure-Object -Property 图片 -Sum).Sum
Write-Host ""
if ($DryRun) {
  Write-Host "这是预演（-DryRun），没有写入任何文件。" -ForegroundColor Yellow
} else {
  Write-Host "导入完成。下一步：" -ForegroundColor Green
  Write-Host "  hexo s" -ForegroundColor Cyan
  Write-Host "  检查无误后：git add . ; git commit -m `"新增文章`" ; git push"
}
if ($Category) { Write-Host "分类：$Category" -ForegroundColor DarkGray } else { Write-Host "未指定分类，文章会进 uncategorized，可在 front-matter 里补。" -ForegroundColor Yellow }
