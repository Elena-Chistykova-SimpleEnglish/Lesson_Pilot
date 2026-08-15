param([int]$Port=8000)
$root=(Resolve-Path $PSScriptRoot).Path
$listener=[System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
$listener.Start()
$types=@{'.html'='text/html; charset=utf-8';'.css'='text/css; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.json'='application/json; charset=utf-8';'.webmanifest'='application/manifest+json';'.png'='image/png';'.md'='text/markdown; charset=utf-8'}
try {
  while($listener.IsListening){
    $ctx=$listener.GetContext(); $relative=[Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if([string]::IsNullOrWhiteSpace($relative)){$relative='index.html'}
    $path=[IO.Path]::GetFullPath((Join-Path $root $relative))
    if(!$path.StartsWith($root,[StringComparison]::OrdinalIgnoreCase)-or !(Test-Path -LiteralPath $path -PathType Leaf)){$ctx.Response.StatusCode=404;$ctx.Response.Close();continue}
    $bytes=[IO.File]::ReadAllBytes($path);$ext=[IO.Path]::GetExtension($path).ToLowerInvariant();$ctx.Response.ContentType=if($types[$ext]){$types[$ext]}else{'application/octet-stream'};$ctx.Response.ContentLength64=$bytes.Length;$ctx.Response.OutputStream.Write($bytes,0,$bytes.Length);$ctx.Response.Close()
  }
} finally {$listener.Stop();$listener.Close()}
