<?php
/** @var array $slides [[img, caption], ...]  @var bool $dark */
$n = count($slides);
?>
<section class="gallery<?= !empty($dark) ? ' gallery--dark' : '' ?>" data-gallery aria-roledescription="carousel" aria-label="Gallery">
  <div class="wrap gallery__wrap">
    <div class="gallery__frame" aria-hidden="true"></div>
    <h2 class="gallery__title"><span>Gallery</span></h2>
    <div class="gallery__view">
      <ul class="gallery__track" data-track>
        <?php foreach ($slides as $i => [$img, $cap]): ?>
        <li class="gallery__slide<?= $i ? '' : ' is-active' ?>"<?= $i ? ' aria-hidden="true"' : '' ?> data-caption="<?= e($cap) ?>"><?= picture($img, $cap, '(max-width: 670px) 92vw, 80vw') ?></li>
        <?php endforeach; ?>
      </ul>
    </div>
    <div class="gallery__bar">
      <p class="gallery__count" data-count>1 / <?= $n ?></p>
      <p class="gallery__caption" data-caption-out aria-live="polite"><?= e($slides[0][1]) ?></p>
      <p class="gallery__nav">
        <button type="button" data-prev aria-label="Previous image" disabled><svg width="9" height="15" viewBox="0 0 9 15" aria-hidden="true"><path d="M8 1 1.500 7.500 8 14"/></svg></button>
        <button type="button" data-next aria-label="Next image"><svg width="9" height="15" viewBox="0 0 9 15" aria-hidden="true"><path d="m1 1 6.500 6.500L1 14"/></svg></button>
      </p>
    </div>
  </div>
</section>
