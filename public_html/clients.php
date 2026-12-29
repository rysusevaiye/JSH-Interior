<?php
require __DIR__ . '/includes/bootstrap.php';
$people = require ROOT . '/data/people.php';
part('header', ['page' => 'clients', 'light' => false, 'title' => 'Clients | Jai Shree Homes', 'desc' => 'Long-standing client relationships behind the projects of Jai Shree Homes.']);
?>
<section class="pagehead">
  <p class="sub center">Client relationships</p>
  <h1 class="ghost ghost--grey">Clients</h1>
</section>
<section class="panel panel--clients">
  <div class="wrap">
    <?php foreach ($people['clients'] as $c): ?>
    <article class="client">
      <div>
        <h2 class="h5"><?= e($c['name']) ?></h2>
        <p class="role"><?= e($c['role']) ?></p>
      </div>
      <div>
        <p class="label">Projects</p>
        <p class="lead"><?= e($c['project']) ?></p>
        <p class="body"><?= e($c['text']) ?></p>
      </div>
    </article>
    <?php endforeach; ?>
  </div>
  <h2 class="ghost">Moments</h2>
</section>
<section class="wrap section mosaic mosaic--3">
  <?php foreach (glob(ROOT . '/assets/images/studio/client-relationship-[0-9][0-9].webp') as $f): ?>
  <figure class="anim fade from-below"><?= picture('studio/' . basename($f, '.webp'), 'The JSH team with clients', '(max-width: 670px) 90vw, 27vw') ?></figure>
  <?php endforeach; ?>
</section>
<?php part('footer');
