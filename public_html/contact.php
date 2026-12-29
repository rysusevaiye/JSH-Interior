<?php
require __DIR__ . '/includes/bootstrap.php';
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);
$_SESSION['token'] ??= bin2hex(random_bytes(16));

$in = ['first' => '', 'last' => '', 'email' => '', 'phone' => '', 'message' => ''];
$errors = []; $failed = false; $sent = isset($_GET['sent']);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    foreach ($in as $k => $_) $in[$k] = trim(is_string($_POST[$k] ?? null) ? $_POST[$k] : '');
    // Single-line fields must never carry line breaks into the mail headers.
    foreach (['first', 'last', 'email', 'phone'] as $k) $in[$k] = mb_substr(preg_replace('/[\r\n]+/', ' ', $in[$k]), 0, 120);
    $in['message'] = mb_substr($in['message'], 0, 5000);

    if (!is_string($_POST['token'] ?? null) || !hash_equals($_SESSION['token'], $_POST['token'])) $errors['form'] = 'This form expired. Please send it again.';
    if ($in['first'] === '') $errors['first'] = 'Please enter your name.';
    if (!filter_var($in['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
    if ($in['message'] === '') $errors['message'] = 'Please enter a message.';

    if (!$errors) {
        $spam = ($_POST['company'] ?? '') !== '';
        $body = "Name: {$in['first']} {$in['last']}\nEmail: {$in['email']}\nPhone: {$in['phone']}\n\n{$in['message']}\n";
        $ok = $spam || @mail($site['form_to'], 'Website enquiry', $body, [
            'From' => $site['form_from'], 'Reply-To' => $in['email'], 'Content-Type' => 'text/plain; charset=UTF-8',
        ]);
        if ($ok) { unset($_SESSION['token']); header('Location: ' . url('contact') . '?sent=1#form', true, 303); exit; }
        $failed = true;
    }
}
$err = fn (string $k) => isset($errors[$k]) ? '<span class="field__error" id="' . $k . '-error">' . e($errors[$k]) . '</span>' : '';
$aria = fn (string $k) => isset($errors[$k]) ? ' aria-invalid="true" aria-describedby="' . $k . '-error"' : '';

part('header', ['page' => 'contact', 'title' => 'Contact | Jai Shree Homes', 'desc' => 'Contact Jai Shree Homes in Raipur by phone, email or enquiry form.']);
?>
<section class="banner banner--contact">
  <div class="banner__inner wrap">
    <p class="banner__sub anim fade">Work with us</p>
    <h1 class="banner__title anim fade from-left">Contact</h1>
    <address class="banner__addr"><?= implode('<br>', array_map('e', $site['address'])) ?></address>
    <div class="btns"><a class="btn btn--light" href="https://www.google.com/maps/search/?api=1&amp;query=<?= urlencode($site['map_query']) ?>" target="_blank" rel="noopener">Directions</a></div>
  </div>
  <div class="banner__map"><?= picture(shot('wings-complex'), 'Wings Complex, Raipur', '(max-width: 768px) 90vw, 40vw', true) ?></div>
</section>
<section class="wrap section contact">
  <div class="contact__side">
    <h2 class="h6">General enquiries</h2>
    <p class="body"><?php foreach ($site['phone'] as $n): ?><a href="<?= e(tel($n)) ?>"><?= e($n) ?></a><br><?php endforeach; ?><a href="mailto:<?= e($site['email']) ?>"><?= e($site['email']) ?></a></p>
    <h2 class="h6">Director</h2>
    <p class="body">Ar. Harish Patnaik</p>
    <h2 class="h6">Office</h2>
    <p class="body"><?= implode('<br>', array_map('e', $site['address'])) ?></p>
  </div>
  <div class="contact__form" id="form">
    <h2 class="h5">Send an enquiry</h2>
    <?php if ($sent): ?>
      <p class="notice" role="status">Thank you. Your message has been sent.</p>
    <?php else: ?>
    <?php if ($failed): ?><p class="notice notice--bad" role="alert">Your message could not be sent. Please call <?= e($site['phone'][0]) ?> or email <?= e($site['email']) ?>.</p><?php endif; ?>
    <?php if (isset($errors['form'])): ?><p class="notice notice--bad" role="alert"><?= e($errors['form']) ?></p><?php endif; ?>
    <form method="post" action="<?= e(url('contact')) ?>#form">
      <input type="hidden" name="token" value="<?= e($_SESSION['token']) ?>">
      <p class="trap" aria-hidden="true"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="field"><label for="first">First name <i>•</i></label><input id="first" name="first" required autocomplete="given-name" value="<?= e($in['first']) ?>"<?= $aria('first') ?>><?= $err('first') ?></p>
      <p class="field"><label for="last">Last name</label><input id="last" name="last" autocomplete="family-name" value="<?= e($in['last']) ?>"></p>
      <p class="field"><label for="email">Email address <i>•</i></label><input id="email" name="email" type="email" required autocomplete="email" value="<?= e($in['email']) ?>"<?= $aria('email') ?>><?= $err('email') ?></p>
      <p class="field"><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" autocomplete="tel" value="<?= e($in['phone']) ?>"></p>
      <p class="field field--full"><label for="message">Message <i>•</i></label><textarea id="message" name="message" rows="7" required<?= $aria('message') ?>><?= e($in['message']) ?></textarea><?= $err('message') ?></p>
      <p class="field field--full"><button class="btn" type="submit">Send message</button></p>
    </form>
    <?php endif; ?>
  </div>
</section>
<?php part('footer');
