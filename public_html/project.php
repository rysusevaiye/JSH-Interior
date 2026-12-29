<?php
require __DIR__ . '/includes/bootstrap.php';
$slug = (string) ($_GET['slug'] ?? '');
if (!isset($projects[$slug])) { require __DIR__ . '/404.php'; exit; }
$p     = $projects[$slug];
$all   = shots($slug);
$plans = plans($slug);
$wide  = array_values(array_filter($all, 'is_wide'));
// The cover is already the banner, so it only joins the gallery when there are few other wide shots.
$more   = array_values(array_diff($wide, [$all[0]]));
// Small photographs blur when stretched across the gallery, so they go in Details when there are enough large ones.
$large  = array_values(array_filter($more, fn ($s) => size_of($s)[0] >= 1200));
if (count($large) >= 3) $more = $large;
$slides = count($more) >= 3 ? array_slice($more, 0, 10) : (count($wide) >= 2 ? $wide : []);
$others = array_values(array_diff($all, $slides, [$all[0]]));

part('header', [
    'page' => 'projects', 'title' => $p['title'] . ' | Jai Shree Homes', 'og' => $all[0],
    'desc' => $p['lead'],
]);
?>
<section class="banner banner--project">
  <?= picture($all[0], $p['title'], '100vw', true, 'banner__img') ?>
  <span class="mono mono--lg anim fade" aria-hidden="true"><?= e($p['mono']) ?></span>
</section>
<section class="wrap section overview">
  <div class="overview__side">
    <h2 class="sub sub--dash">Overview</h2>
    <dl class="facts">
      <?php foreach (($p['place'] ? ['Location' => $p['place']] : []) + ['Category' => CATEGORIES[$p['cat']]] + $p['facts'] as $k => $v): ?><div><dt><?= e($k) ?></dt><dd><?= e($v) ?></dd></div><?php endforeach; ?>
    </dl>
  </div>
  <div class="overview__main">
    <h1 class="h2"><?= e($p['title']) ?></h1>
    <p class="lead"><?= e($p['lead']) ?></p>
    <p class="body"><?= e($p['text']) ?></p>
    <div class="btns">
      <?php if ($plans): ?><a class="btn" href="#drawings">Drawings</a><?php endif; ?>
      <a class="btn" href="<?= e(url('contact')) ?>">Enquire</a>
    </div>
  </div>
</section>
<?php if ($slides) part('gallery', ['slides' => array_map(fn ($s, $i) => [$s, $p['title'] . ($p['place'] ? ', ' . $p['place'] : '')], $slides, array_keys($slides))]); ?>

<?php if ($plans): ?>
<section class="band" id="drawings">
  <span class="band__line anim-line" aria-hidden="true"></span>
  <div class="wrap">
    <h2 class="h3">Drawings</h2>
    <?php foreach ($plans as $d): ?><a class="drawing" href="<?= e(asset("images/$d.webp")) ?>" target="_blank" rel="noopener"><?= picture($d, 'Drawing of ' . $p['title'], '80vw') ?></a><?php endforeach; ?>
    <p class="label">Open a drawing to see it at full size</p>
  </div>
  <?php if ($others): ?><h2 class="ghost">Details</h2><?php endif; ?>
</section>
<?php elseif ($others): ?><h2 class="ghost ghost--grey">Details</h2>
<?php endif; ?>
<?php if ($others): ?>
<section class="wrap section mosaic">
  <?php foreach ($others as $o): ?><figure class="anim fade from-below"><?= picture($o, $p['title'], '(max-width: 670px) 90vw, 38vw') ?></figure><?php endforeach; ?>
</section>
<?php endif; ?>
<?php
$keys = array_keys($projects); $at = array_search($slug, $keys, true);
$next = []; for ($i = 1; $i <= 6; $i++) $next[] = $keys[($at + $i) % count($keys)];
part('project-list', ['slugs' => $next, 'heading' => 'Our projects']);
part('footer');
