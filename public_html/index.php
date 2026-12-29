<?php
require __DIR__ . '/includes/bootstrap.php';
part('header', [
    'page' => 'home', 'title' => 'Jai Shree Homes | Architecture & Interior Design, Raipur',
    'styles' => ['features/features.css', 'story/scroll-story.css'],
    'desc' => 'Jai Shree Homes is an architecture, interiors and construction studio in Raipur, Chhattisgarh, founded in 2016.',
]);
part('banner', [
    'sub' => 'Architecture, interiors & construction', 'heading' => 'Build your dreams, from drawing to doorway',
    'image' => shot('sharma-residence'), 'alt' => 'Sharma Residence at dusk',
    'buttons' => ['About' => url('about'), 'Portfolio' => url('projects')],
]);
?>
<section class="panel panel--intro">
  <span class="panel__line anim-line" aria-hidden="true"></span>
  <div class="narrow center">
    <h2 class="sub">Places, not just buildings</h2>
    <p class="lead">Jai Shree Homes is a private company that conceives modern, high-calibre solutions for architectural design and urban planning projects.</p>
    <p class="body">From our headquarters in Raipur, Chhattisgarh, we work across central and north India on architectural design, construction supervision and interiors. We work hand in hand with our clients on design strategy, and involve them in every stage of development, to create contemporary, high-standard architecture.</p>
    <p><a class="btn" href="<?= e(url('about')) ?>">About us</a></p>
  </div>
  <h2 class="ghost">Portfolio</h2>
</section>

<section class="wrap cards cards--home">
  <div class="cards__col">
    <?php part('card', ['slug' => '4950-crest-greens', 'tall' => true, 'image' => shot('4950-crest-greens', 2)]); part('card', ['slug' => 'flat-a-902', 'tall' => false]); ?>
  </div>
  <div class="cards__col">
    <?php part('card', ['slug' => 'saraogi-residence', 'tall' => false]); part('card', ['slug' => 'flat-d-102', 'tall' => true, 'image' => shot('flat-d-102', 2)]); ?>
  </div>
</section>
<p class="center more"><a class="btn" href="<?= e(url('projects')) ?>">All projects</a></p>

<?php part('story'); part('house3d'); ?>

<section class="wrap section values">
  <h2 class="sub">Our approach</h2>
  <div class="cols3">
    <?php foreach ([
        ['Research before design', 'We examine the site to discover its limitations and possibilities, then weigh its environmental, geographic, cultural and behavioural context before offering design concepts.'],
        ['Hand in hand with clients', 'Client satisfaction is our first priority. Your taste, lifestyle, family and vision all shape the home we design.'],
        ['From concept to completion', 'Our architects and engineers cover every facet of a project, from the concept design stage to interior finishing and supervision, including complete turnkey work.'],
    ] as $i => [$h, $t]): ?>
    <div class="anim fade from-below">
      <p class="num" aria-hidden="true">0<?= $i + 1 ?></p>
      <h3 class="h6"><?= e($h) ?></h3>
      <p class="body"><?= e($t) ?></p>
    </div>
    <?php endforeach; ?>
  </div>
</section>
<?php
part('gallery', ['dark' => true, 'slides' => [
    [shot('flat-a-901'), 'Carved timber screen at Flat A-901'],
    [shot('cs-tower'), 'Street front of CS Tower'],
    [shot('flat-a-701', 2), 'Living room at Flat A-701, Mumbai'],
    [shot('thakur-residence'), 'Thakur Residence, Avinash Chitwan'],
    [shot('ms-music-studio'), 'Lounge at M&S Music Studio, Mumbai'],
    [shot('goodluck-residence', 3), 'The completed C9 Residence'],
    [shot('flat-a-902', 8), 'Living room wall with light lines, Flat A-902'],
    [shot('wings-complex'), 'Wings Complex, Mowa, Raipur'],
    [shot('5152-crest-greens', 5), 'Reinforcement on site, 5152 Crest Greens'],
]]);
part('estimate');
// Keep this order: the plan drawing must load before the 3D view.
part('footer', ['scripts' => ['features/assets/plan-texture.js', 'features/house3d.js', 'features/features.js', 'story/scroll-story.js']]);
