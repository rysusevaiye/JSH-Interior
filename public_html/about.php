<?php
require __DIR__ . '/includes/bootstrap.php';
part('header', [
    'page' => 'about', 'title' => 'About | Jai Shree Homes', 'og' => shot('chandrakar-residence'),
    'desc' => 'Jai Shree Homes, founded in 2016 by Principal Architect Harish Patnaik, is an architecture, civil construction and turnkey interior design firm in Avanti Vihar, Raipur.',
]);
part('banner', [
    'size' => 'page', 'sub' => 'About Jai Shree Homes', 'heading' => 'Founded in 2016 to create modern living',
    'image' => shot('chandrakar-residence'), 'alt' => 'Chandrakar Residence at dusk',
    'buttons' => ['Our people' => url('people'), 'Services' => url('services')],
]);
?>
<section class="panel panel--about">
  <span class="panel__line anim-line" aria-hidden="true"></span>
  <div class="wrap">
    <h2 class="sub center">Who we are</h2>
    <div class="split">
      <div class="overlap anim fade">
        <?= picture(shot('flat-a-701', 3), 'Dining area at Flat A-701', '(max-width: 768px) 80vw, 32vw') ?>
        <?= picture('projects/rai-residence/rai-residence-plan-2', 'Front elevation drawing of Rai Residence', '(max-width: 768px) 45vw, 18vw') ?>
      </div>
      <div>
        <p class="lead">Jai Shree Homes (J.S.H. Group), founded in 2016 by Principal Architect Harish Patnaik, is a leading architecture, civil construction, and turnkey interior design firm headquartered in Avanti Vihar, Raipur.</p>
        <p class="body">Backed by 18+ years of leadership experience, we craft Vastu-compliant residential bungalows, luxury interiors, commercial complexes, warehouses, and real estate plotting solutions across Raipur, Chhattisgarh, Mumbai, Delhi-NCR, and Punjab.</p>
        <p class="body">From concept planning and 3D elevation to turnkey execution with material, we transform plots into modern living spaces. <a href="<?= e(url('contact')) ?>">Contact us today</a> for architectural consultancy and turnkey home construction in Raipur.</p>
      </div>
    </div>
  </div>
  <h2 class="ghost" id="approach">Approach</h2>
</section>

<?php
$tabs = [
    'methodology' => ['title' => 'Design Methodology', 'image' => shot('empressia-e3'), 'alt' => 'Empressia E3, Raipur',
        'lead' => 'We examine the site to discover its limitations and possibilities, and then consider these features alongside the environmental, geographic, cultural and behavioural context before offering design concepts to our clients.',
        'body' => ['Once a selection is made, we begin the research, experimentation and creation. Each member of our diverse architectural team offers specialised expertise to collaborate on and cover all the facets of a project, from the concept design stage to interior finishing supervision.', 'Unconventional typologies are imagined and tailored to the context of each project.']],
    'outlook' => ['title' => 'Company Outlook', 'image' => shot('sapphire-greens'), 'alt' => 'Sapphire Greens, Raipur',
        'lead' => 'At JSH, our mission is to collaborate to create places, not just buildings, and to transcend the standardised typologies and preset criteria of superficial, commercial architecture.',
        'body' => ['We understand that good design not only creates beautiful spatial experiences but also enhances modern living, a vision our firm was founded on.']],
    'construction' => ['title' => 'Construction', 'image' => shot('4950-crest-greens', 5), 'alt' => '4950 Crest Greens under construction',
        'lead' => 'JSH delivers high-standard engineering, contracting and other real-estate development services.',
        'body' => ['Our construction work is suited to turnkey and design-and-build projects, with our own architects and engineers supervising on site.']],
];
part('tabs', ['tabs' => $tabs]);
part('footer');
