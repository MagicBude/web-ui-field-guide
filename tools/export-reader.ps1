#Requires -Version 7.0
# Rebuild the offline reading copy from the same Markdown shown on GitHub.
$ErrorActionPreference = 'Stop'
$docs = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../docs'))
$content = Join-Path $docs 'content'
$pages = @(
    Get-Item -LiteralPath (Join-Path $content 'README.md')
    foreach ($module in 'terms', 'ui-design', 'workbenches', 'motion') {
        $dir = Join-Path $content $module
        Get-Item -LiteralPath (Join-Path $dir 'README.md')
        Get-ChildItem -LiteralPath $dir -Filter '*.md' -Recurse -File |
            Where-Object FullName -ne (Join-Path $dir 'README.md') | Sort-Object FullName
    }
    Get-Item -LiteralPath (Join-Path $content 'SOURCES.md')
)
$pageIds = @{}
foreach ($page in $pages) {
    $relative = [IO.Path]::GetRelativePath($content, $page.FullName).Replace('\', '/')
    $pageIds[$page.FullName] = $relative.ToLowerInvariant().Replace('.md', '').Replace('/', '--')
}

function Convert-ReaderLink([string]$href, [IO.FileInfo]$page) {
    $uri = [Net.WebUtility]::HtmlDecode($href)
    if ($uri -match '^(?:[a-zA-Z][a-zA-Z0-9+.-]*:|//)') { return $href }
    $parts = $uri -split '#', 2
    $target = if ($parts[0]) {
        [IO.Path]::GetFullPath([Uri]::UnescapeDataString($parts[0]), $page.DirectoryName)
    } else { $page.FullName }
    if ($pageIds.ContainsKey($target)) {
        $link = '#' + $pageIds[$target]
        if ($parts.Count -gt 1 -and $parts[1]) { $link += '--' + $parts[1] }
    } else {
        $link = [IO.Path]::GetRelativePath($docs, $target).Replace('\', '/')
        if ($parts.Count -gt 1) { $link += '#' + $parts[1] }
    }
    return [Net.WebUtility]::HtmlEncode($link)
}

$output = [Text.StringBuilder]::new()
[void]$output.AppendLine(@'
<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>网页表达课 · 内容手册</title>
<style>
:root{--ink:#192c42;--blue:#234d9f;--line:#c7d4e4;--paper:#fff;font-family:Inter,"Microsoft YaHei","PingFang SC",system-ui,sans-serif;color:var(--ink);background:var(--paper);line-height:1.8;scroll-padding-top:4.6rem}*{box-sizing:border-box}body{margin:0}header{position:sticky;top:0;z-index:2;border-bottom:1px solid var(--line);background:#f5f8fc}nav,main{max-width:64rem;margin:0 auto;padding:0 clamp(1rem,4vw,3rem)}nav{display:flex;align-items:center;gap:.2rem 1rem;flex-wrap:wrap;padding-block:.65rem}nav a{font-weight:650;font-size:.94rem;text-decoration:none}main{padding-bottom:5rem}article{min-width:0;padding:2rem 0 1rem;border-top:1px solid var(--line);overflow-wrap:anywhere}article:first-child{border:0}h1,h2,h3,h4{line-height:1.4;text-wrap:balance}h1{font-size:clamp(1.8rem,3vw,2.6rem);margin:0 0 1rem}h2{font-size:1.48rem;margin-top:1.8rem}h3{font-size:1.2rem}a{color:var(--blue);text-underline-offset:.16em}a:focus-visible,summary:focus-visible{outline:3px solid #a64900;outline-offset:3px}li+li{margin-top:.3rem}p,ul,ol,blockquote{max-width:56rem}blockquote{margin:1rem 0;border-left:4px solid #e1a43e;background:#fff6de;padding:.3rem 1rem}table{width:100%;border-collapse:collapse;font-size:.97rem}td,th{text-align:left;vertical-align:top;border-bottom:1px solid var(--line);padding:.55rem .65rem}th{background:#eef3fb}td:first-child{min-width:5em}pre{overflow-x:auto;background:#eef3fb;padding:1rem;border-radius:6px}code{font-family:"Cascadia Mono",Consolas,monospace;font-size:.94em}img{max-width:100%}.jump{font-size:.9rem}summary{cursor:pointer}article [id]{scroll-margin-top:1rem}@media(max-width:540px){:root{scroll-padding-top:6rem}nav{gap:.25rem .8rem}article{padding-top:1.4rem}table{display:block;overflow-x:auto}th,td{min-width:7rem}}@media print{header,.jump{display:none}article{break-before:page}article:first-child{break-before:auto}table{font-size:.9rem}}
</style></head><body><header><nav aria-label="内容目录"><a href="#readme">网页表达课</a><a href="#terms--readme">术语</a><a href="#ui-design--readme">界面</a><a href="#workbenches--readme">工作台</a><a href="#motion--readme">动效</a><a href="content/examples/terms.html">打开交互词典</a></nav></header><main>
'@)
foreach ($page in $pages) {
    $id = $pageIds[$page.FullName]
    $body = (ConvertFrom-Markdown -LiteralPath $page.FullName).Html
    $body = [regex]::Replace($body, '\b(id|name)="([^"]+)"', {
        param($match)
        $match.Groups[1].Value + '="' + $id + '--' + $match.Groups[2].Value + '"'
    })
    $body = [regex]::Replace($body, '\b(href|src)="([^"]*)"', {
        param($match)
        $match.Groups[1].Value + '="' + (Convert-ReaderLink $match.Groups[2].Value $page) + '"'
    })
    [void]$output.AppendLine('<article id="' + $id + '">')
    [void]$output.AppendLine($body)
    [void]$output.AppendLine('<p class="jump"><a href="#readme">返回内容目录</a></p></article>')
}
[void]$output.AppendLine('</main></body></html>')
[IO.File]::WriteAllText((Join-Path $docs 'index.html'), $output.ToString().Replace("`r`n", "`n"), [Text.UTF8Encoding]::new($false))
