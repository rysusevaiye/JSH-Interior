<?php /* Price estimate. Ids, classes and data-room values are used by assets/features/*.js: keep them. */ ?>
<section class="jsk jsk-est" id="estimate">
  <div class="jsk-wrap est">
    <form id="est">
      <h2>What might it cost?</h2>
      <fieldset><legend>I need</legend><div class="seg"><label><input type="radio" name="kind" value="build" checked><span>A full house</span></label><label><input type="radio" name="kind" value="interior"><span>Interiors</span></label><label><input type="radio" name="kind" value="design"><span>Drawings only</span></label></div></fieldset>
      <label class="area">Built-up area <output id="areaOut">2,000 sq ft</output><input type="range" id="area" min="400" max="8000" step="100" value="2000"></label>
      <fieldset><legend>Finish</legend><div class="seg"><label><input type="radio" name="fin" value="0"><span>Simple</span></label><label><input type="radio" name="fin" value="1" checked><span>Premium</span></label><label><input type="radio" name="fin" value="2"><span>Luxury</span></label></div></fieldset>
    </form>
    <div class="sum"><p>Estimated range</p><strong id="cost" aria-live="polite"></strong><p id="rate"></p><a class="jsk-btn" id="estWa" target="_blank" rel="noopener">Send this on WhatsApp</a><small id="rateNote">Demo only: these are sample rates. Jai Shree Homes will set the real ones.</small></div>
  </div>
</section>
