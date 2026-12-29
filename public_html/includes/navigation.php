<?php
/** @var string $page  @var bool $light */
$left  = ['about' => 'About', 'projects' => 'Portfolio'];
$right = ['services' => 'Services', 'clients' => 'Clients', 'contact' => 'Contact'];
$item  = function (string $slug, string $label) use ($page): string {
    $on = $page === $slug;
    return '<li class="menu__item' . ($on ? ' is-current' : '') . '"><a href="' . e(url($slug)) . '"' . ($on ? ' aria-current="page"' : '') . '>' . e($label) . '</a></li>';
};
?>
<header class="header" data-header>
  <nav class="menu" aria-label="Main">
    <ul class="menu__list" id="menu">
      <li class="menu__item menu__item--parent<?= $page === 'people' ? ' is-current' : '' ?>">
        <button type="button" aria-expanded="false" aria-controls="submenu" data-submenu>Studio
          <svg width="11" height="7" viewBox="0 0 11.727 6.571" aria-hidden="true"><path d="M5.863 6.571 0 .707.707 0l5.156 5.157L11.02 0l.707.707z"/></svg>
        </button>
        <ul class="submenu" id="submenu">
          <li><a href="<?= e(url('people')) ?>">Our People</a></li>
          <li><a href="<?= e(url('about')) ?>#approach">Our Approach</a></li>
        </ul>
      </li>
      <?php foreach ($left as $s => $l) echo $item($s, $l); ?>
      <li class="menu__item"><a href="<?= e(url()) ?>#inside">3D view</a></li>
      <li class="menu__item menu__item--logo">
        <a href="<?= e(url()) ?>" aria-label="<?= e($site['name']) ?>, home">
          <img class="logo logo--light" src="<?= e(asset('images/logo/jai-shree-homes-light.png')) ?>" width="560" height="396" alt="">
          <img class="logo logo--dark" src="<?= e(asset('images/logo/jai-shree-homes-dark.png')) ?>" width="560" height="396" alt="">
        </a>
      </li>
      <?php foreach ($right as $s => $l) {
          if ($s === 'contact') echo '<li class="menu__item"><a href="' . e(url()) . '#estimate">Estimate</a></li>';
          echo $item($s, $l);
      } ?>
    </ul>
    <button type="button" class="toggle" aria-label="Menu" aria-expanded="false" aria-controls="menu" data-toggle><span></span><span></span><span></span></button>
  </nav>
</header>
