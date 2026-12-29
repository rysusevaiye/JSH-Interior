<?php
$icons = [
    'facebook'  => ['Facebook', 'M22 2v20h-6.8v-7.7h2.6l.4-3h-3V9.400c0-.9.200-1.500 1.500-1.500h1.600V5.200c-.300 0-1.200-.1-2.300-.1-2.300 0-3.900 1.400-3.900 4v2.200H9.500v3h2.600V22H2V2z'],
    'instagram' => ['Instagram', 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.200a4.800 4.800 0 1 1 0 9.600 4.800 4.800 0 0 1 0-9.600zm0 2a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600zM17.300 5.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z'],
    'whatsapp'  => ['WhatsApp', 'M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 1.800a8.200 8.200 0 1 1-4.200 15.200l-.300-.200-3 .800.800-2.900-.200-.300A8.200 8.200 0 0 1 12 3.800zM8.500 7.400c-.200 0-.500.1-.700.300-.300.300-1 .9-1 2.300s1 2.700 1.200 2.900c.1.200 2 3.100 4.900 4.300 2.400 1 2.900.800 3.400.700.500 0 1.700-.700 1.900-1.300.2-.700.2-1.200.2-1.300l-.600-.300-1.700-.800c-.2-.1-.400-.1-.600.1l-.800 1c-.1.200-.300.200-.500.1-.300-.1-1.100-.400-2-1.200-.800-.700-1.300-1.500-1.400-1.800-.1-.200 0-.4.1-.500l.4-.4.3-.5v-.4L10.700 8c-.2-.5-.4-.5-.6-.5z'],
];
$social = array_filter($site['social']);
?>
</main>
<footer class="cta">
  <div class="cta__main">
    <span class="cta__line anim-line" aria-hidden="true"></span>
    <img class="cta__icon" src="<?= e(asset('images/logo/jai-shree-homes-full-light.png')) ?>" width="560" height="547" alt="Jai Shree Homes: Build Your Dreams. Design, Build, Live Better" loading="lazy">
    <p class="cta__title">Talk to the team</p>
    <p class="cta__big">
      <?php foreach ($site['phone'] as $n): ?><a href="<?= e(tel($n)) ?>"><?= e($n) ?></a><?php endforeach; ?>
      <a href="mailto:<?= e($site['email']) ?>"><?= e($site['email']) ?></a>
    </p>
    <p class="cta__small"><?= implode('<br>', array_map('e', $site['address'])) ?></p>
    <p class="cta__small">© <?= e($site['name']) ?><br>All rights reserved</p>
    <?php if ($social): ?>
    <div class="social">
      <p class="social__title">Follow us</p>
      <ul>
        <?php foreach ($social as $k => $link): ?>
        <li><a href="<?= e($link) ?>" target="_blank" rel="noopener" aria-label="<?= e($icons[$k][0]) ?>"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="<?= $icons[$k][1] ?>"/></svg></a></li>
        <?php endforeach; ?>
      </ul>
    </div>
    <?php endif; ?>
  </div>
  <ul class="cta__legal">
    <li><a href="<?= e(url('projects')) ?>">Portfolio</a></li>
    <li>© <?= date('Y') . ' ' . e($site['name']) ?></li>
    <li><?= e($site['tagline']) ?></li>
  </ul>
</footer>
<script src="<?= e(asset('js/main.js')) ?>" defer></script>
<?php foreach ($scripts ?? [] as $s): ?>
<script src="<?= e(asset($s)) ?>"></script>
<?php endforeach; ?>
<script src="<?= e(asset('whatsapp/wa-builder.js')) ?>" defer></script>
</body>
</html>
