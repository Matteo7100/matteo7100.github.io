(() => {
  "use strict";
  const canvas = document.querySelector("#gravity-field");
  const hero = canvas?.closest(".hero");
  if (!hero) return;
  let ctx;
  try { ctx = canvas.getContext("2d", { alpha: false }); } catch { return; }
  if (!ctx) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 680px)");
  const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
  const bands = 18;
  let bg, veilRgb, palette;
  function updatePalette() {
    const light = document.documentElement.dataset.theme === "light";
    const base = light ? [255,255,255] : [16,18,15];
    const colors = light
      ? [[105,126,113], [0,140,69], [205,33,42]]
      : [[195,205,198], [204,231,167], [191,245,101]];
    bg = light ? "#fff" : "#10120f";
    veilRgb = base.join(",");
    palette = colors.flatMap(rgb => Array.from({length: bands}, (_, level) => {
      const k = (level + 1) / bands;
      return `rgb(${rgb.map((value, i) => Math.round(base[i] + k * (value-base[i]))).join(",")})`;
    }));
  }
  updatePalette();
  let width = 0, height = 0, unit = 0, rows = [], horizon, origin, spacing;
  let point = { x: .77, y: .46 }, target = { ...point }, home = { ...point };
  let visible = true, frame = 0, last = 0, resized = true;
  const camera = 4.8, slope = -.09;

  function screenToPlane(x, y) {
    const scale = Math.max(.14, (y - horizon - slope * (x - origin)) / (.96 * height));
    return { x: (x - origin) / (unit * scale), z: camera * (1 / scale - 1) };
  }

  function layout() {
    const rect = hero.getBoundingClientRect();
    width = Math.round(rect.width);
    height = Math.round(rect.height);
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75, 2600 / width);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const compact = width < 640;
    home = { x: compact ? .79 : .765, y: compact ? .83 : .78 };
    point = { ...home };
    target = { ...home };
    unit = Math.min(height * .41, width * .34);
    horizon = -height * .60;
    origin = width * (compact ? 1.04 : .98);
    spacing = (compact ? 19 : Math.max(23, Math.min(35, width / 48))) / unit;
    const corners = [[0, -height*.53], [width, -height*.53], [0, height+30], [width, height+30]];
    const limits = corners.map(([x,y]) => screenToPlane(x,y));
    const front = Math.floor(Math.min(...limits.map(p => p.z)) / spacing) - 1;
    const back = Math.ceil(Math.min(15, Math.max(...limits.map(p => p.z))) / spacing);
    rows = [];
    for (let iz = front; iz <= back; iz++) {
      const z = iz * spacing, k = 1 / (1 + z / camera);
      const left = Math.floor((-origin - 35) / (unit * k * spacing));
      const right = Math.ceil((width - origin + 35) / (unit * k * spacing));
      const depth = .96 * height * k + horizon;
      const cells = [];
      for (let ix = left; ix <= right; ix++) {
        const u = ix * spacing, px = origin + k * u * unit;
        cells.push({ u, z, ix, iz, px, py: depth + slope * (px-origin), k, x: 0, y: 0, r: 0, pull: 0 });
      }
      rows.push({ left, cells, z, k, highestY: Math.max(cells[0].py, cells[cells.length-1].py) });
    }
    resized = false;
  }

  function paint() {
    if (!width || !height) return;
    const drop = Math.min((.15 + .44 * point.y) * height, .67 * width);
    const center = screenToPlane(point.x * width, point.y * height - drop);
    const centerZoom = 1 / (1 + center.z / camera);
    const depth = drop / centerZoom;
    const radius = clamp(1.03 / Math.sqrt(centerZoom), .8, 1.45);
    const leftFocus=clamp((.71-point.x)/.31,0,1);
    const activeRows = rows.filter(row => row.highestY + row.k*depth/(1+Math.pow(Math.abs(row.z-center.z)/(.68*radius),2.13)) > -32);
    for (const row of activeRows) for (const a of row.cells) {
      const dx = (a.u - center.x) / radius, dz = (a.z - center.z) / radius;
      const r = Math.sqrt(dx * dx + dz * dz);
      const well = 1 / (1 + (r / .68) ** 2.13);
      const pull = .19 * well;
      const pinch = .036 * Math.exp(-((r - 1.52) ** 2) / .21);
      a.x = a.px - a.k * dx * radius * pull * unit;
      a.y = a.py + a.k * depth * (well - pinch) + slope * (a.x - a.px);
      a.r = r;
      a.pull = well;
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    const buckets = Array.from({ length: palette.length*2 }, () => []);
    const horizonStep = 5;
    const nearest = new Float32Array(Math.ceil(width / horizonStep) + 2).fill(height + 100);
    function add(a, b, major, along) {
      const x = (a.x+b.x)*.5, y = (a.y+b.y)*.5;
      if (x < -30 || x > width+30 || y < -24 || y > height+30) return;
      const r = (a.r+b.r)*.5;
      const core = 1 / (1 + .31 * r ** 2.6);
      const close = 1 / (1 + ((r-.65)/.85) ** 2);
      const covered = y > nearest[clamp(Math.round(x/horizonStep),0,nearest.length-1)] + 3;
      const angle = Math.abs(b.y-a.y) / (Math.hypot(a.x-b.x,a.y-b.y) || 1);
      const side = Math.exp(-.8*((x/width-.79)/.53)**2);
      let light = (.1 + .30 * side + .47 * core + .08*angle) * (major ? 1.22 : along ? .78 : .93);
      light *= clamp((a.k+.2) *.83, .35, 1.06);
      light *= 1 + .32 * leftFocus * core;
      if (covered) light *= .34;
      const accent = along ? (major && core>.45 ? 2 : 0) : (close>.55 ? 2 : close>.22 ? 1 : 0);
      const level = clamp(Math.round(light * bands)-1, 0, bands-1);
      const index = accent * bands + level + (major ? palette.length : 0);
      buckets[index].push(a.x,a.y,b.x,b.y);
    }
    for (let i=0; i<activeRows.length; i++) {
      const row=activeRows[i], before=activeRows[i-1];
      for (let j=0; j<row.cells.length; j++) {
        const a=row.cells[j], b=row.cells[j+1];
        if (b) add(a,b,a.iz%5===0,true);
        if (before) {
          const old=before.cells[a.ix-before.left];
          if (old && a.iz-old.iz===1) add(old,a,a.ix%5===0,false);
        }
      }
      for (let j=0; j<row.cells.length-1; j++) {
        const a=row.cells[j], b=row.cells[j+1];
        const first=Math.max(0, Math.ceil(a.x/horizonStep));
        const stop=Math.min(nearest.length-1, Math.floor(b.x/horizonStep));
        for (let n=first; n<=stop; n++) {
          const y=a.y+(b.y-a.y)*(n*horizonStep-a.x)/(b.x-a.x);
          if (y<nearest[n]) nearest[n]=y;
        }
      }
    }
    ctx.lineCap="round";
    for (let i=0;i<buckets.length;i++) {
      const lines=buckets[i];
      if (!lines.length) continue;
      ctx.strokeStyle=palette[i%palette.length];
      ctx.lineWidth=i>=palette.length ? 1.65 : 1.08;
      ctx.beginPath();
      for (let n=0;n<lines.length;n+=4) {
        ctx.moveTo(lines[n],lines[n+1]); ctx.lineTo(lines[n+2],lines[n+3]);
      }
      ctx.stroke();
    }
    const mask=ctx.createLinearGradient(0,0,width,0);
    const small=width<640;
    mask.addColorStop(0,`rgba(${veilRgb},${small ? .77-.17*leftFocus : .96-.32*leftFocus})`);
    mask.addColorStop(small ? .30 : .36,`rgba(${veilRgb},${small ? .66-.10*leftFocus : .85-.26*leftFocus})`);
    mask.addColorStop(small ? .85 : .66,`rgba(${veilRgb},.02)`);
    ctx.fillStyle=mask; ctx.fillRect(0,0,width,height);
    if (small) {
      const veil=ctx.createLinearGradient(0,0,0,height);
      veil.addColorStop(0,`rgba(${veilRgb},.85)`);
      veil.addColorStop(.56,`rgba(${veilRgb},.64)`);
      veil.addColorStop(.87,`rgba(${veilRgb},0)`);
      ctx.fillStyle=veil; ctx.fillRect(0,0,width,height);
    }
  }

  function draw(time) {
    frame=0;
    if (mobile.matches || !visible || document.hidden) return;
    if (resized) layout();
    const dt=last ? Math.min(time-last,60) : 16;
    const mix=1-Math.exp(-dt/100);
    const moving=Math.hypot((target.x-point.x)*width,(target.y-point.y)*height)>.35;
    point.x=moving ? point.x+(target.x-point.x)*mix : target.x;
    point.y=moving ? point.y+(target.y-point.y)*mix : target.y;
    paint();
    last=time;
    if (moving) requestFrame();
    else last=0;
  }
  function requestFrame() {
    if (!mobile.matches && !frame && visible && !document.hidden) frame=requestAnimationFrame(draw);
  }
  function resize() { resized=true; requestFrame(); }
  function reset() { target={ ...home }; requestFrame(); }
  function track(event) {
    if (mobile.matches || motion.matches || (event.pointerType==="touch" && !event.isPrimary)) return;
    const box=hero.getBoundingClientRect();
    if (!box.width || !box.height) return;
    target={ x:clamp((event.clientX-box.left)/box.width,0,1), y:clamp((event.clientY-box.top)/box.height,0,1) };
    requestFrame();
  }
  hero.addEventListener("pointermove",track,{ passive:true });
  hero.addEventListener("pointerdown",track,{ passive:true });
  hero.addEventListener("pointerleave",reset,{ passive:true });
  hero.addEventListener("pointercancel",reset,{ passive:true });
  hero.addEventListener("pointerup",event=>{ if(event.pointerType!=="mouse") reset(); },{ passive:true });
  motion.addEventListener("change",()=>{ point={ ...home }; reset(); });
  // Mobile uses the proportional CSS background; resume the canvas on desktop.
  mobile.addEventListener("change",()=>{
    if (frame) cancelAnimationFrame(frame);
    frame=0;
    last=0;
    resize();
  });
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
  else window.addEventListener("resize",resize,{ passive:true });
  if ("IntersectionObserver" in window) new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if (visible) requestFrame();
    else { target={ ...home }; point={ ...home }; last=0; }
  }).observe(hero);
  document.addEventListener("visibilitychange",()=>{ last=0; if (!document.hidden) requestFrame(); });
  window.addEventListener("notebook-theme-change",()=>{ updatePalette(); requestFrame(); });
  resize();
})();
