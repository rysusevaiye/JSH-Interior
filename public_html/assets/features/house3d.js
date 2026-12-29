/* House 4950 ground floor in 3D. Walls are traced from the floor plan (pixel coordinates, 13.92 px = 1 ft).
   Plain WebGL2, no libraries, so the page also works when opened straight from disk. */
(function () {
  const cv = document.getElementById('house3d');
  const gl = cv && window.PLAN_TEXTURE && cv.getContext('webgl2', { antialias: true, alpha: true, stencil: true });
  if (!gl) { document.getElementById('viewer')?.classList.add('no3d'); return; }

  const S = 13.92, OX = 339, OY = 425;
  const X = p => (p - OX) / S, Z = p => (p - OY) / S;

  // [x0, y0, x1, y1] on the plan
  const walls = [
    [84,119,93,732],[93,119,203,128],[260,119,285,128],[478,119,594,128],[585,128,594,513],[584,513,594,722],[574,722,594,732],
    [93,191,195,195],[273,128,280,186],[273,186,305,195],[410,186,490,195],[273,275,279,320],[93,320,279,326],
    [487,128,491,195],[430,246,510,256],[510,251,585,255],[430,256,439,310],[484,436,585,442],[484,442,489,455],[484,490,489,503],
    [478,503,510,513],[545,503,585,513],[93,503,312,510],[355,503,372,510],[362,510,372,558],[362,640,372,671],[176,661,362,671],
    [176,510,181,530],[176,567,181,661],[93,620,130,625],[162,620,176,625],[84,722,112,732],[168,722,265,732],[256,671,265,722]
  ];
  // windows: sill wall only
  const sills = [[203,119,260,128,3.5],[362,558,372,640,2.5],[112,722,168,732,5],[430,503,478,513,2.5],[510,503,545,513,5],[285,119,478,123,3]];
  const wood = [.55,.36,.22], cream = [.90,.85,.77], dark = [.17,.16,.15], orange = [1,.40,0], stone = [.62,.58,.53], leaf = [.35,.48,.25], white = [.96,.94,.9];
  // [x0,y0,x1,y1,base,top,colour]
  const things = [
    [93,196,120,320,0,2.9,stone],[120,303,212,320,0,3.2,wood],[246,186,273,270,0,2.9,stone],[160,198,196,222,0,5.6,dark],
    [331,259,378,347,2.2,2.5,wood],[350,290,360,316,0,2.2,dark],
    [322,275,331,293,0,1.5,cream],[322,312,331,330,0,1.5,cream],[378,275,387,293,0,1.5,cream],[378,312,387,330,0,1.5,cream],[346,248,363,257,0,1.5,cream],[346,349,363,358,0,1.5,cream],
    [445,259,585,272,0,2.5,cream],[445,272,538,300,0,1.4,cream],[572,272,585,434,0,2.5,cream],[538,272,572,434,0,1.4,cream],[488,320,521,373,0,1.2,wood],
    [192,333,269,343,0,2.5,cream],[192,343,269,370,0,1.4,cream],[150,376,160,480,0,2.5,cream],[160,376,188,480,0,1.4,cream],[206,388,257,431,0,1.1,wood],[274,380,312,420,0,1.5,orange],[222,492,305,502,0,1.6,wood],
    [232,567,308,648,0,1.7,white],[205,648,342,660,0,3.8,wood],[232,567,308,610,1.7,1.85,orange],[238,628,266,645,1.7,2.2,cream],[274,628,302,645,1.7,2.2,cream],
    [94,525,114,612,0,7,wood],[95,628,118,666,0,2.8,stone],[130,690,146,712,0,1.4,white],[496,484,536,502,0,2.8,stone],[553,478,570,502,0,1.4,white],
    [500,132,584,150,0,3,wood],[528,133,556,147,3,5.2,orange],
    [432,548,504,690,.7,2.7,dark],[440,585,496,665,2.7,4.5,[.28,.27,.26]],[427,565,434,590,0,1.4,[.08,.08,.08]],[502,565,509,590,0,1.4,[.08,.08,.08]],[427,648,434,673,0,1.4,[.08,.08,.08]],[502,648,509,673,0,1.4,[.08,.08,.08]]
  ];
  for (let i = 0; i < 11; i++) things.push([95, 480 - (i + 1) * 12.3, 142, 480 - i * 12.3, 0, .62 * (i + 1), wood]);
  for (const x of [284, 314, 344, 374, 404]) things.push([x - 8, 702, x + 8, 718, 0, 1.8, leaf]);

  const rooms = {
    whole: [339, 440, 70, .72, .78], kitchen: [190, 240, 34, .35, 1.16], living: [205, 415, 34, .5, 1.12], dining: [355, 300, 33, .2, 1.15],
    drawing: [512, 345, 34, -.4, 1.15], pooja: [535, 190, 30, .12, 1.15], master: [260, 595, 34, 2.7, 1.12], portico: [470, 620, 38, -.45, .9]
  };

  const data = []; // pos3 normal3 color3 wallFlag
  function box(x0, y0, x1, y1, b, t, c, w) {
    const a = [X(x0), b, Z(y0)], d = [X(x1), t, Z(y1)];
    const P = (i, j, k) => [i ? d[0] : a[0], j ? d[1] : a[1], k ? d[2] : a[2]];
    const F = [[[0,1,0],[0,1,1],[1,1,1],[1,1,0],[0,1,0]], [[0,0,1],[1,0,1],[1,1,1],[0,1,1],[0,0,1]], [[1,0,0],[0,0,0],[0,1,0],[1,1,0],[0,0,-1]],
      [[1,0,1],[1,0,0],[1,1,0],[1,1,1],[1,0,0]], [[0,0,0],[0,0,1],[0,1,1],[0,1,0],[-1,0,0]]];
    for (const f of F) for (const i of [0, 1, 2, 0, 2, 3]) data.push(...P(...f[i]), ...f[4], ...c, w);
  }
  const wc = [.95, .92, .87];
  walls.forEach(w => box(w[0], w[1], w[2], w[3], 0, 10, wc, 1));
  sills.forEach(w => box(w[0], w[1], w[2], w[3], 0, w[4], wc, 2));
  things.forEach(t => box(...t, 0));
  const N = data.length / 10;

  function prog(v, f) {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const h = gl.createShader(t); gl.shaderSource(h, '#version 300 es\nprecision highp float;' + s); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    }
    gl.linkProgram(p); return p;
  }
  const pBox = prog(`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;
    uniform mat4 m;uniform float h,g,sh;out vec3 vc;
    void main(){vec3 q=p; if(c.a>.5) q.y=min(q.y,h); else q.y*=g;
      vec3 L=normalize(vec3(-.55,1.,.42));
      if(sh>.5){q.xz-=L.xz/L.y*q.y;q.y=.03;}
      float l=.62+.42*max(dot(n,L),0.)+.06*n.x;
      vec3 k=c.rgb; if(c.a>.5&&c.a<1.5&&n.y>.5) k=vec3(.20,.19,.18);
      vc=k*(n.y>.5&&c.a>.5&&c.a<1.5?1.:l); gl_Position=m*vec4(q,1.);}`,
    `in vec3 vc;uniform float sh;out vec4 o;void main(){o=sh>.5?vec4(0.,0.,0.,.2):vec4(vc,1.);}`);
  const pFloor = prog(`layout(location=0) in vec2 p;uniform mat4 m;uniform vec4 r;out vec2 u;void main(){u=p;gl_Position=m*vec4(mix(r.x,r.z,p.x),0.,mix(r.y,r.w,p.y),1.);}`,
    `in vec2 u;uniform sampler2D t;out vec4 o;void main(){o=vec4(texture(t,u).rgb*vec3(.98,.955,.92),1.);}`);
  const va = gl.createVertexArray(); gl.bindVertexArray(va);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  [[0,3,0],[1,3,12],[2,4,24]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, o); });
  const vf = gl.createVertexArray(); gl.bindVertexArray(vf);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture(), img = new Image();
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const a = gl.getExtension('EXT_texture_filter_anisotropic'); if (a) gl.texParameterf(gl.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    wake();
  };
  img.src = window.PLAN_TEXTURE;

  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cur = { x: 0, z: 0, d: 70, yaw: .72, pit: .9, h: 0, g: 0 }, tgt = { x: 0, z: 0, d: 70, yaw: .72, pit: .9, h: 0, g: 0 };
  let seen = false, vis = false, spin = !still, raf = 0, last = 0;

  function frame(t) {
    raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    if (spin && vis) tgt.yaw += dt * .09;
    let moving = spin; const e = still ? 1 : 1 - Math.exp(-dt * 5);
    for (const k in cur) { const q = tgt[k] - cur[k]; cur[k] += q * (k === 'h' || k === 'g' ? e * .5 : e); if (Math.abs(q) > .002) moving = true; }
    draw(); if (moving && vis) wake();
  }
  function wake() { if (!raf && vis) raf = requestAnimationFrame(frame); }
  function draw() {
    const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    const asp = w / h, dist = cur.d * Math.max(1, 1.12 / asp), f = 1 / Math.tan(.36), n = 2, far = 300;
    const P = new Float32Array([f / asp,0,0,0, 0,f,0,0, 0,0,(far + n) / (n - far),-1, 0,0,2 * far * n / (n - far),0]);
    const cy = Math.cos(cur.yaw), sy = Math.sin(cur.yaw), cp = Math.cos(cur.pit), sp = Math.sin(cur.pit);
    const R = new Float32Array([cy,sy * sp,sy * cp,0, 0,cp,-sp,0, -sy,cy * sp,cy * cp,0, 0,0,0,1]);
    // camera looks down: flip sign of the vertical mix so +pitch is above the house
    R[6] = sp; R[1] = -sy * -sp; R[9] = -sp * -cy; R[5] = cp;
    R[0] = cy; R[4] = 0; R[8] = -sy; R[1] = -sp * sy; R[9] = -sp * cy; R[2] = cp * sy; R[10] = cp * cy;
    const T = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, -cur.x,-1.5,-cur.z,1]), D = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,-dist,1]);
    const M = mul(P, mul(D, mul(R, T)));
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(pFloor); gl.uniformMatrix4fv(gl.getUniformLocation(pFloor, 'm'), false, M);
    gl.uniform4f(gl.getUniformLocation(pFloor, 'r'), X(62), Z(95), X(622), Z(792)); gl.bindTexture(gl.TEXTURE_2D, tex); gl.bindVertexArray(vf); gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.useProgram(pBox); const U = k => gl.getUniformLocation(pBox, k);
    gl.uniformMatrix4fv(U('m'), false, M); gl.uniform1f(U('h'), Math.max(.02, cur.h)); gl.uniform1f(U('g'), cur.g); gl.bindVertexArray(va);
    if (cur.h > .1) {
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
      gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false);
      gl.uniform1f(U('sh'), 1); gl.drawArrays(gl.TRIANGLES, 0, N); gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    }
    gl.uniform1f(U('sh'), 0); gl.drawArrays(gl.TRIANGLES, 0, N);
  }

  const range = document.getElementById('wallH'), btns = [...document.querySelectorAll('[data-room]')];
  const setH = v => { tgt.h = +v; tgt.g = v > .3 ? 1 : 0; document.getElementById('wallOut').textContent = v > .3 ? (+v).toFixed(0) + ' ft' : 'Flat plan'; wake(); };
  range.addEventListener('input', () => setH(range.value));
  btns.forEach(b => b.addEventListener('click', () => {
    const r = rooms[b.dataset.room]; spin = false; tgt.x = X(r[0]); tgt.z = Z(r[1]); tgt.d = r[2]; tgt.yaw = r[3]; tgt.pit = r[4];
    cur.yaw = r[3] + Math.atan2(Math.sin(cur.yaw - r[3]), Math.cos(cur.yaw - r[3]));
    btns.forEach(o => o.setAttribute('aria-pressed', o === b)); wake();
  }));
  let drag = null;
  cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; spin = false; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; tgt.yaw += (e.clientX - drag[0]) * .008; tgt.pit = Math.min(1.5, Math.max(.3, tgt.pit + (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY]; wake(); });
  ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => drag = null));
  cv.addEventListener('keydown', e => {
    const k = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (!k) return;
    e.preventDefault(); spin = false; tgt.yaw += k[0]; tgt.pit = Math.min(1.5, Math.max(.3, tgt.pit + k[1])); wake();
  });
  new IntersectionObserver(([e]) => {
    vis = e.isIntersecting; if (vis && !seen && e.intersectionRatio > .3) { seen = true; setTimeout(() => setH(range.value), still ? 0 : 700); } if (vis) { last = performance.now(); wake(); }
  }, { threshold: [0, .35] }).observe(cv);
  new ResizeObserver(() => wake()).observe(cv);
})();
