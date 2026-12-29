<?php
require __DIR__ . '/includes/bootstrap.php';
$services = require ROOT . '/data/services.php';
part('header', [
    'page' => 'services', 'title' => 'Services | Jai Shree Homes', 'og' => shot('flat-a-901', 2),
    'desc' => 'Architecture, interior, contracting and real estate solutions from Jai Shree Homes, Raipur.',
]);
part('banner', [
    'size' => 'page', 'sub' => 'What we do', 'heading' => 'One studio, from concept to handover',
    'image' => shot('flat-a-901', 2), 'alt' => 'Living room at Flat A-901, Mumbai',
    'buttons' => ['Portfolio' => url('projects'), 'Contact' => url('contact')],
]);
$tabs = array_map(fn ($s) => ['image' => shot(...$s['image']), 'alt' => $projects[$s['image'][0]]['title']] + $s, $services);
part('tabs', ['tabs' => $tabs]);
part('footer');
