<?php /** @var string $slug  @var bool $tall  @var ?string $image */ $p = $projects[$slug]; $image = $image ?? shot($slug); ?>
<article class="card anim fade from-below">
  <a href="<?= e(project_url($slug)) ?>">
    <span class="card__thumb<?= $tall ? ' card__thumb--tall' : '' ?>">
      <?= picture($image, $p['title'], '(max-width: 670px) 90vw, 40vw') ?>
      <span class="mono" aria-hidden="true"><?= e($p['mono']) ?></span>
    </span>
    <h3 class="card__title"><?= e($p['title']) ?></h3>
  </a>
  <p class="card__txt"><?= e(project_label($p)) ?></p>
</article>
