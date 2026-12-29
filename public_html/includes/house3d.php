<?php /* 3D view of House 4950. Ids, classes and data-room values are used by assets/features/*.js: keep them. */ ?>
<section class="jsk jsk-3d" id="inside">
  <div class="jsk-wrap">
    <div class="jsk-intro"><h2>Pull the walls up and look inside</h2><p>This is the ground floor of House 4950, raised from its own floor plan. Drag to turn it, pick a room, or lower the walls back to the drawing.</p></div>
    <div class="viewer" id="viewer">
      <canvas id="house3d" tabindex="0" role="img" aria-label="3D model of the ground floor. Use arrow keys to turn it."></canvas>
      <p class="fallback">Your browser can't show the 3D model.</p>
      <div class="controls">
        <div class="rooms" role="group" aria-label="Rooms">
          <button type="button" data-room="whole" aria-pressed="true">Whole floor</button>
          <button type="button" data-room="living" aria-pressed="false">Living</button>
          <button type="button" data-room="dining" aria-pressed="false">Dining</button>
          <button type="button" data-room="kitchen" aria-pressed="false">Kitchen</button>
          <button type="button" data-room="pooja" aria-pressed="false">Pooja</button>
          <button type="button" data-room="drawing" aria-pressed="false">Drawing room</button>
          <button type="button" data-room="master" aria-pressed="false">Master bedroom</button>
          <button type="button" data-room="portico" aria-pressed="false">Car portico</button>
        </div>
        <label class="height">Wall height <input type="range" id="wallH" min="0" max="10" step="1" value="6"><output id="wallOut">6 ft</output></label>
      </div>
    </div>
  </div>
</section>
