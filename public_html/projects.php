<?php
require __DIR__ . '/includes/bootstrap.php';
$cat = (string) ($_GET['category'] ?? '');
if (!isset(CATEGORIES[$cat])) $cat = '';
$show = $cat ? array_filter($projects, fn ($p) => in_category($p, $cat)) : array_filter($projects, fn ($p) => !empty($p['feature']));
$rest = $cat ? [] : array_diff_key($projects, $show);
part('header', [
    'page' => 'projects', 'light' => false,
    'title' => ($cat ? CATEGORIES[$cat] . ' Projects' : 'Portfolio') . ' | Jai Shree Homes',
    'desc' => 'Houses, apartments, offices and societies designed and built by Jai Shree Homes.',
]);
?>
<section class="pagehead">
  <ul class="filters">
    <li><a href="<?= e(url('projects')) ?>"<?= $cat ? '' : ' class="is-active" aria-current="true"' ?>>All</a></li>
    <?php foreach (CATEGORIES as $k => $l): ?><li><a href="<?= e(url('projects') . '?category=' . $k) ?>"<?= $cat === $k ? ' class="is-active" aria-current="true"' : '' ?>><?= e($l) ?></a></li><?php endforeach; ?>
  </ul>
  <h1 class="ghost ghost--grey">Portfolio</h1>
</section>
<?php $i = 0; foreach ($show as $slug => $p): ?>
<article class="feature">
  <a class="feature__img" href="<?= e(project_url($slug)) ?>" aria-label="<?= e($p['title']) ?>" data-parallax>
    <?= picture(shot($slug), $p['title'], '92vw', $i === 0) ?>
    <span class="mono" aria-hidden="true"><?= e($p['mono']) ?></span>
  </a>
  <div class="feature__info wrap">
    <span class="feature__line anim-line" aria-hidden="true"></span>
    <div>
      <h2 class="h3"><?= e($p['title']) ?></h2>
      <a class="btn" href="<?= e(project_url($slug)) ?>">View project</a>
    </div>
    <dl class="facts facts--grid">
      <?php foreach (array_slice(($p['place'] ? ['Location' => $p['place']] : []) + ['Category' => CATEGORIES[$p['cat']]] + $p['facts'], 0, 4) as $k => $v): ?><div><dt><?= e($k) ?></dt><dd><?= e($v) ?></dd></div><?php endforeach; ?>
    </dl>
  </div>
</article>
<?php $i++; endforeach;
if ($rest) part('project-list', ['slugs' => array_keys($rest), 'heading' => 'More projects']);
part('footer');
