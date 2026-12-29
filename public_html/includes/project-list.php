<?php /** @var array $slugs @var string $heading */ ?>
<section class="wrap section lines">
  <h2 class="sub"><?= e($heading) ?></h2>
  <ul>
    <?php foreach ($slugs as $s): $p = $projects[$s]; $area = $p['facts']['Built-up area'] ?? $p['facts']['Year'] ?? ''; ?>
    <li class="lines__item">
      <a class="lines__title" href="<?= e(project_url($s)) ?>"><?= e($p['title']) ?></a>
      <span><?= e($p['place'] ?: ($p['sector'] ?? 'Residential')) ?></span>
      <span><?= e(CATEGORIES[$p['cat']]) ?></span>
      <span><?= e($area) ?></span>
    </li>
    <?php endforeach; ?>
  </ul>
</section>
