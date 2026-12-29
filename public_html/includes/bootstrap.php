<?php
declare(strict_types=1);

define('ROOT', dirname(__DIR__));
define('BASE', rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/')), '/'));

$site     = require ROOT . '/data/site.php';
$projects = require ROOT . '/data/projects.php';

const CATEGORIES = [
    'architecture' => 'Architecture',
    'interiors'    => 'Interiors',
    'construction' => 'Construction',
    'planning'     => 'Planning',
];

function e(?string $s): string
{
    return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
}

function url(string $path = ''): string
{
    return BASE . '/' . ltrim($path, '/');
}

/** Static file URL with a version stamp, so browsers pick up changes. */
function asset(string $path): string
{
    $file = ROOT . '/assets/' . $path;
    return url('assets/' . $path) . (is_file($file) ? '?v=' . filemtime($file) : '');
}

function tel(string $number): string
{
    return 'tel:' . preg_replace('/[^+\d]/', '', $number);
}

/** Path (without extension) of photograph $n of a project. */
function shot(string $slug, int $n = 1): string
{
    return sprintf('projects/%1$s/%1$s-%2$02d', $slug, $n);
}

/** All photographs of a project, in order. */
function shots(string $slug): array
{
    $files = glob(ROOT . "/assets/images/projects/$slug/$slug-[0-9][0-9].webp") ?: [];
    sort($files);
    return array_map(fn ($f) => "projects/$slug/" . basename($f, '.webp'), $files);
}

function plans(string $slug): array
{
    $files = glob(ROOT . "/assets/images/projects/$slug/$slug-plan-[0-9].webp") ?: [];
    sort($files);
    return array_map(fn ($f) => "projects/$slug/" . basename($f, '.webp'), $files);
}

function size_of(string $img): array
{
    static $cache = [];
    return $cache[$img] ??= array_slice(@getimagesize(ROOT . "/assets/images/$img.webp") ?: [4, 3], 0, 2);
}

function is_wide(string $img): bool
{
    [$w, $h] = size_of($img);
    return $w >= $h * 1.15;
}

/** Responsive <img>, with intrinsic size so the page never jumps. */
function picture(string $img, string $alt, string $sizes = '100vw', bool $eager = false, string $class = ''): string
{
    [$w, $h] = size_of($img);
    $src = asset("images/$img.webp");
    $small = '';
    foreach ([800, 1600] as $sw) {
        if (is_file(ROOT . "/assets/images/$img-$sw.webp")) $small .= e(asset("images/$img-$sw.webp")) . " {$sw}w, ";
    }
    $set = $small ? ' srcset="' . $small . e($src) . ' ' . $w . 'w" sizes="' . e($sizes) . '"' : '';
    return '<img src="' . e($src) . '"' . $set . ' width="' . $w . '" height="' . $h . '" alt="' . e($alt) . '"'
        . ($class ? ' class="' . $class . '"' : '')
        . ($eager ? ' fetchpriority="high"' : ' loading="lazy"') . ' decoding="async">';
}

function project_url(string $slug): string
{
    return url('projects/' . $slug);
}

/** "Architecture / Crest Greens, Raipur" */
function project_label(array $p): string
{
    return CATEGORIES[$p['cat']] . ($p['place'] ? ' / ' . $p['place'] : (isset($p['sector']) ? ' / ' . $p['sector'] : ' / Residential'));
}

function in_category(array $p, string $cat): bool
{
    return $p['cat'] === $cat || in_array($cat, $p['also'] ?? [], true);
}

/** Render a file from includes/ with its own variables. */
function part(string $name, array $vars = []): void
{
    global $site, $projects;
    extract($vars, EXTR_SKIP);
    require ROOT . "/includes/$name.php";
}
