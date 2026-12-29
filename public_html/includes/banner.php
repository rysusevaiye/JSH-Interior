<?php
/** @var string $sub @var string $heading @var string $image @var string $alt @var array $buttons @var string $size @var string $focus */
$buttons = $buttons ?? [];
?>
<section class="banner banner--<?= e($size ?? 'home') ?>">
  <?= picture($image, $alt ?? '', '100vw', true, 'banner__img') ?>
  <div class="banner__inner wrap">
    <p class="banner__sub anim fade"><?= e($sub) ?></p>
    <h1 class="banner__title anim fade from-left"><?= e($heading) ?></h1>
    <?php if ($buttons): ?><div class="btns anim fade"><?php foreach ($buttons as $label => $href): ?><a class="btn btn--light" href="<?= e($href) ?>"><?= e($label) ?></a><?php endforeach; ?></div><?php endif; ?>
  </div>
</section>
