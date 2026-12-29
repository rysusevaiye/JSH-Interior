<?php /** @var array $tabs [id => title, image, alt, lead, body[], items[]] */ $first = array_key_first($tabs); ?>
<section class="wrap section tabs" data-tabs>
  <ul class="tabs__list">
    <?php foreach ($tabs as $id => $t): ?><li><a href="#<?= e($id) ?>"<?= $id === $first ? ' class="is-active"' : '' ?>><?= e($t['title']) ?></a></li><?php endforeach; ?>
  </ul>
  <div class="tabs__panels">
    <?php foreach ($tabs as $id => $t): ?>
    <article class="tabs__panel<?= $id === $first ? ' is-active' : '' ?>" id="<?= e($id) ?>">
      <?= picture($t['image'], $t['alt'] ?? $t['title'], '(max-width: 768px) 90vw, 50vw', false, is_wide($t['image']) ? '' : 'is-portrait') ?>
      <h2 class="h4"><?= e($t['title']) ?></h2>
      <p class="body body--lg"><?= e($t['lead']) ?></p>
      <?php if (!empty($t['items'])): ?><ul class="ticks"><?php foreach ($t['items'] as $i): ?><li><?= e($i) ?></li><?php endforeach; ?></ul><?php endif; ?>
      <?php foreach ((array) $t['body'] as $b): ?><p class="body"><?= e($b) ?></p><?php endforeach; ?>
    </article>
    <?php endforeach; ?>
  </div>
</section>
