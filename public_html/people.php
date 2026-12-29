<?php
require __DIR__ . '/includes/bootstrap.php';
$people = require ROOT . '/data/people.php';
part('header', ['page' => 'people', 'light' => false, 'title' => 'Our People | Jai Shree Homes', 'desc' => 'The people who lead design and delivery at Jai Shree Homes.']);
?>
<section class="pagehead">
  <p class="sub center">Management</p>
  <h1 class="ghost ghost--grey">People</h1>
</section>
<section class="team">
  <?php foreach ($people['team'] as $i => $p): ?>
  <article class="team__row wrap<?= $i % 2 ? ' team__row--flip' : '' ?>">
    <div class="team__img anim fade"><?= picture($p['image'], $p['name'], '(max-width: 768px) 90vw, 35vw', $i === 0) ?></div>
    <div class="team__txt">
      <h2 class="h3"><?= e($p['name']) ?></h2>
      <p class="role"><?= e($p['role']) ?></p>
      <p class="lead"><?= e($p['note']) ?></p>
      <?php foreach ($p['bio'] as $b): ?><p class="body"><?= e($b) ?></p><?php endforeach; ?>
    </div>
  </article>
  <?php endforeach; ?>
</section>
<?php part('footer');
