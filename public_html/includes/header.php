<?php
/** @var string $title  @var string $desc  @var string $page  @var bool $light  @var ?string $og */
$light = $light ?? true;
$og    = $og ?? shot('sharma-residence');
if (is_file(ROOT . "/assets/images/$og-800.webp")) $og .= '-800'; // link previews need a light file
$path  = strtok($_SERVER['REQUEST_URI'] ?? '/', '?');
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($title) ?></title>
<meta name="description" content="<?= e($desc) ?>">
<link rel="canonical" href="<?= e($site['domain'] . $path) ?>">
<meta property="og:type" content="website">
<meta property="og:site_name" content="<?= e($site['name']) ?>">
<meta property="og:title" content="<?= e($title) ?>">
<meta property="og:description" content="<?= e($desc) ?>">
<meta property="og:image" content="<?= e($site['domain'] . url("assets/images/$og.webp")) ?>">
<meta name="theme-color" content="#161618">
<link rel="icon" type="image/png" href="<?= e(asset('images/logo/favicon.png')) ?>">
<link rel="preload" href="<?= e(url('assets/fonts/stix-two-text-400.woff2')) ?>" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="<?= e(url('assets/fonts/montserrat-600.woff2')) ?>" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="<?= e(asset('css/style.css')) ?>">
<link rel="stylesheet" href="<?= e(asset('css/responsive.css')) ?>">
<link rel="stylesheet" href="<?= e(asset('whatsapp/wa-builder.css')) ?>">
<?php foreach ($styles ?? [] as $s): ?>
<link rel="stylesheet" href="<?= e(asset($s)) ?>">
<?php endforeach; ?>
<script>document.documentElement.className = 'js';</script>
</head>
<body class="<?= $light ? 'has-banner' : 'no-banner' ?>">
<a class="skip" href="#main">Skip to content</a>
<?php part('navigation', ['page' => $page, 'light' => $light]); ?>
<main id="main">
