<?php
require_once __DIR__ . '/includes/bootstrap.php';
http_response_code(404);
part('header', ['page' => '', 'light' => false, 'title' => 'Page not found | Jai Shree Homes', 'desc' => 'This page could not be found.']);
?>
<section class="pagehead"><p class="sub center">Page not found</p><h1 class="ghost ghost--grey">404</h1></section>
<div class="narrow center section"><p class="lead">We could not find that page. It may have moved.</p><p><a class="btn" href="<?= e(url('projects')) ?>">View portfolio</a></p></div>
<?php part('footer');
