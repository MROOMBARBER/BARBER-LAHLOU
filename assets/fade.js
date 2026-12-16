// Original, resolution-independent barber scene. The two moving masks follow
// the trimmer, leaving a complete haircut underneath when the film finishes.
(() => {
  const intro = document.getElementById('intro');
  if (!intro?.showModal) return;
  const stage = intro.querySelector('.stage');
  const replay = document.querySelector('[data-replay]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const drawing = `
  <div class="scene">
  <svg viewBox="0 0 600 480" role="img" aria-label="Un barbier réalise un dégradé et une barbe italienne sur un client dans un fauteuil doré." xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">
  <defs>
   <linearGradient id="brass"><stop stop-color="#975a17"/><stop offset=".18" stop-color="#ffe8a2"/><stop offset=".38" stop-color="#be7922"/><stop offset=".68" stop-color="#f6bf4c"/><stop offset=".83" stop-color="#fff1bf"/><stop offset="1" stop-color="#ac6816"/></linearGradient>
   <linearGradient id="jacket" x2=".9" y2=".65"><stop stop-color="#484649"/><stop offset=".35" stop-color="#1c1b1f"/><stop offset="1" stop-color="#08080b"/></linearGradient>
   <linearGradient id="face" x1=".12" y1=".25" x2=".95" y2=".7"><stop stop-color="#ffca86"/><stop offset=".45" stop-color="#df935d"/><stop offset="1" stop-color="#a74d2b"/></linearGradient>
   <linearGradient id="hairline" x2=".08" y2="1"><stop offset=".22" stop-color="#0e0b0a"/><stop offset=".46" stop-color="#281b16"/><stop offset=".82" stop-color="#63381f" stop-opacity=".27"/><stop offset="1" stop-color="#793f24" stop-opacity="0"/></linearGradient>
   <linearGradient id="locks" x2=".1" y2=".95"><stop stop-color="#443329"/><stop offset=".22" stop-color="#251d1a"/><stop offset="1" stop-color="#0e0d11"/></linearGradient>
   <linearGradient id="leather" x2="0" y2="1"><stop stop-color="#e7ac44"/><stop offset=".3" stop-color="#ae661d"/><stop offset="1" stop-color="#673509"/></linearGradient>
   <radialGradient id="glass"><stop stop-color="#c69143" stop-opacity=".6"/><stop offset="1" stop-color="#282019"/></radialGradient>
   <pattern id="quilt" width="24" height="30" patternUnits="userSpaceOnUse"><path d="M0 0 24 30M0 30 24 0" fill="none" stroke="#643204"/><circle cx="12" cy="15" r="2.6" fill="#f8d676"/></pattern>
   <pattern id="stubble" width="4" height="5" patternUnits="userSpaceOnUse"><path d="M1 1v.6M3 3v.3" stroke="#2d160f" opacity=".56"/></pattern>
   <clipPath id="top-mask"><path id="top-edge"/></clipPath>
   <clipPath id="side-mask"><path id="side-edge"/></clipPath>
   <clipPath id="beard-mask"><path id="beard-edge"/></clipPath>
   <path id="tuft" d="M-3 0Q1 10 10 10Q2 16-3 11Q-10 5-3 0" fill="#241714" stroke="#cb9658" stroke-width="1"/>
   <path id="glint" fill="#fff1c8" d="M0-23Q2-3 18 0Q2 2 0 23Q-2 3-18 0Q-2-3 0-23"/>
  </defs>
  <!-- Brass arch, lights and the shop counter -->
  <g stroke="#a27b46" fill="none">
   <path d="M85 448V214a215 194 0 0 1 430 0v234" opacity=".6"/>
   <path d="M99 448V214a201 180 0 0 1 402 0v234" fill="url(#glass)" stroke="#d8a65c" stroke-width="3"/>
   <path d="M108 440V214a192 171 0 0 1 384 0v226" opacity=".6"/>
   <path d="M138 130v78m-7-60v41m14-47v54M66 251v116m-9-102v86m-9-68v50M541 251v116m9-102v86m9-68v50"/>
   <path d="M104 316h340v115H104z" fill="#1a1614"/><path d="M101 307h346v9H101z" fill="url(#brass)"/>
   <rect x="119" y="261" width="21" height="46" rx="5" fill="#211b1a"/><path d="M129 260v-10h10m-17 29h15" stroke-width="4"/>
   <path d="M154 306v-27h27v27zm1-7h25m-19-20v-7h13v7" fill="#0a0908"/>
  </g>
  <!-- Barber behind the chair -->
  <path d="M380 430q23-75 18-179q1-39 45-59l37-6q60 17 55 116l-4 127Z" fill="url(#jacket)" stroke="#54412b" stroke-width="2"/>
  <path d="M438 151l-5 50q17 16 43-15l-9-44" fill="url(#face)"/>
  <path d="M415 214l53 44 28-55" fill="none" stroke="#c79a50" stroke-width="3"/>
  <path d="M410 200l29 37 46-5 13-34 9 5-12 43 8 177-109 8 9-177-2-46" fill="#100f10" stroke="#8f7045" stroke-width="2"/>
  <g fill="#f0bd65"><circle cx="427" cy="247" r="4"/><circle cx="484" cy="244" r="4"/></g>
  <text x="466" y="289" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="25" fill="url(#brass)">BL</text>
  <g id="stylist">
   <path d="M401 102q-7 18 0 30l-10 18q0 4 10 6l4 16 7 16 30-8 26-30 2-52-36-11Z" fill="url(#face)" stroke="#24110e" stroke-width="2"/>
   <path d="M396 108q-15-3-13-18 8 3 12-5-10-3-7-12 6 4 23-5 28-17 51 4 25 2 22 41l-11 36-18 3-5-31-11-13-4-12q-9 11-39 12" fill="url(#locks)" stroke="#be9256" stroke-width="2.5"/>
   <path d="M392 93q23-2 37-18m-29 22q19-5 38-22m8 9q22 2 28 20" fill="none" stroke="#785333" stroke-width="3"/>
   <path d="M404 119q11-4 20 5l-18 2M406 132l12-2-10 6Z" fill="#1c1211"/>
   <path d="M441 119l-1 23q-11 20-37 10l-4 7h13l-8 6-3-2q1 34 14 35l27-12q10-5 12-28l-5-35Z" fill="#1b1413"/>
   <path d="M452 132q12-13 17 0-2 19-16 22" fill="#d38451" stroke="#723519" stroke-width="2"/>
   <circle cx="459" cy="151" r="3" fill="#ffd078"/>
  </g>
  <!-- Tufted gold chair, headrest and the client -->
  <g stroke="url(#brass)" stroke-width="9">
    <path d="M291 319l110-34q41-9 41 32l-11 119H276Z" fill="url(#leather)"/>
    <path d="M291 319l110-34q41-9 41 32l-11 119H276Z" fill="url(#quilt)"/>
    <path d="M345 294l-5-28 34-4 7 29" fill="#754d24"/>
    <rect x="322" y="240" width="77" height="34" rx="14" fill="#301f11"/>
  </g>
  <path d="M283 287l-15 59 89 12-11-120Z" fill="url(#face)"/>
  <path d="M283 306l-7 31 68-59-7-34" fill="#8f472b"/>
  <path d="M248 321l26-8q27 19 68-3l28 17-2 16-111 17Z" fill="#f4ddbe"/>
  <path d="M250 319q58 32 106-8 13 3 20 22 26 11 24 44l-15 72H83l48-61q19-20 53-26l40-19Z" fill="url(#jacket)" stroke="#c19959" stroke-width="3"/>
  <path d="M253 327q58 29 108-8M133 402l99-53m-19 78 46-83m53 0 59 55" fill="none" stroke="#a58048" stroke-width="2"/>
  <path d="M260 354l-28 80h52zm-66 11-49 23 84-22zm125-12 60 38 7-14Z" fill="#444143" opacity=".48"/>
  <path d="M260 374l13 8 9-14 11 14 12-11-5 22h-37Zm3 23h37" fill="url(#brass)" stroke="#eec072" stroke-width="2"/>
  <path d="M204 425l-10 25h-26l14-33 212-11 9-45 15 3-6 64-23 24h-26l6-26Z" fill="url(#brass)" stroke="#874a0b" stroke-width="2"/>
  <path d="M174 418q-12-1-8-12t20-11l177-2q28 4 20 23Z" fill="#332518" stroke="url(#brass)" stroke-width="5"/>
  <ellipse cx="290" cy="450" rx="234" ry="8" fill="#070606" opacity=".7"/>
  <path d="M229 162q-4 16-6 26l-7 12 6 16-21 28q-3 6 16 10l3 14 5 8-1 18q3 18 33 15l49-18q31-16 47-54 26-31 7-78-32-68-131 3" fill="url(#face)" stroke="#4a2113" stroke-width="2.2"/>
  <path d="M222 216l-20 28 13-1 11-19m-9 27 11-3-4 5m10-28q18-10 37-2l-37 13" fill="#b8663b"/>
  <path d="M226 201q18-12 38 1l-1 6q-19-7-37-1Z" fill="#21130d"/>
  <path d="M226 215q11 4 25-2l-13 7q-6 3-12-5" fill="#191210"/>
  <path d="M224 244q10 1 14 6" fill="none" stroke="#7a3823" stroke-width="2.4"/>
  <path d="M220 261q8-7 22 2-9 16-20 10l6-5Z" fill="#a0432c"/>
  <path d="M223 267l19-1" stroke="#341611" stroke-width="2.8"/>
  <!-- Sculpted Italian beard and gradient fade -->
  <path d="M220 251q26-3 34 17c15 0 32-19 45-43l8-22 8 13 6 39q-4 24-24 36l-47 26q-26 7-31-17l2-19q13 8 25-3l-9-17-21-1Z" fill="url(#locks)"/>
  <path d="M229 292l-1 11m9-15-2 19m12-21-3 20m12-21-2 16m13-22-3 17m16-25-4 17m18-31-4 21m15-33-2 21" fill="none" stroke="#725242" opacity=".6" stroke-width="2"/>
  <path id="fade-line" d="M222 174l46-7-3 21q28-4 36 30l9 15 39-4 17-1q16-48-7-79l-91-17Z" fill="url(#hairline)"/>
  <use href="#fade-line" fill="url(#stubble)" opacity=".55"/>
  <path d="M315 220c4-24 39-24 34 0-3 20-18 30-30 24" fill="#ea995c" stroke="#9d4a25" stroke-width="3"/>
  <path d="M324 218q5-13 15-6t-8 21l-5-4 9-10" stroke="#9d4a25" fill="none" stroke-width="3"/>
  <path d="M222 176q-25-8-25-29l12 2q-18-12-11-34 7 9 21 4 54-32 89-8 46-5 59 52-39-33-93-5-27 15-52 18" fill="url(#locks)" stroke="#241916" stroke-width="2.5"/>
  <path d="M207 130q11 6 43-9 31-15 56-3m-98 25q18-1 47-14 26-15 47-6m-84 30q22-3 52-18 35-13 59-2m-96 25q62-34 104-17" fill="none" stroke="#775239" stroke-width="3.4"/>
  <path d="M203 124q18 7 40-9t57-5" stroke="#f3bd70" stroke-width="3" fill="none"/>
  <path d="M269 165q55-33 87-7" stroke="#d7915c" fill="none" stroke-width="2.5"/>
  <!-- Overgrown beard, sides and curls -->
  <g clip-path="url(#beard-mask)">
   <path d="M302 205q-23 43-69 45l-18 6 23 5-5 13-19 3q-15 35-3 54l4-8q-3 25 14 39l3-12 11 21q27-4 40-22l1 8q12-4 23-37 10 1 16-19l4 8q16-57-25-104" fill="url(#locks)" stroke="#5e422b" stroke-width="2.6"/>
   <path d="M218 289q-7 25 0 29m11-29q-7 24 1 46m13-42q6 27-3 49m20-50q3 28-10 58m29-62q-2 23-9 39m23-61q8 18-6 45m23-48-2 30" fill="none" stroke="#4f372b" stroke-width="4"/>
  </g>
  <g clip-path="url(#side-mask)">
   <path d="M269 137q-11 31 8 53-9 21 18 30-13 40 18 35-1 31 27 20 5 21 24 5 26 9 28-20 28 2 19-33 21-24-5-45 9-45-31-54Z" fill="url(#locks)" stroke="#966941" stroke-width="2"/>
   <path d="M297 165q-15 18 4 25m11-8q-12 23 11 27-9 25 10 34m23-52q17 18-3 30 22 13 5 31m27-73q23 19 1 34 21 16 0 32" fill="none" stroke="#593c28" stroke-width="5"/>
  </g>
  <g clip-path="url(#top-mask)"><g transform="translate(3 0) scale(.925 1)">
   <path d="M181 185q-27 4-26-19-35-15-11-41-18-33 12-37 0-37 36-30 16-36 46-21 28-40 60-11 45-16 57 18 41-7 44 28 32 4 23 38 33 18 9 47 1 34-30 36-10 20-38 3-29 20-46-6-31 23-48-7-16 20-36 0-36 32-52 2Z" fill="url(#locks)" stroke="#b18554" stroke-width="3.5"/>
   <path d="M155 124q-10-16 17-22-6-24 17-26m9-6q24-29 44-11 8-29 43-17m16 2q33-4 37 26 42-9 39 26 33-6 28 30" fill="none" stroke="#996941" stroke-width="5"/>
   <g id="curls" fill="none" stroke-width="5"></g>
  </g>
  </g><g id="clippings"></g>
  <!-- Articulated arm and gold clipper, local origin at the teeth -->
  <g id="hand">
   <path class="sleeve" stroke="#141316" stroke-width="52" fill="none"/>
   <path class="sleeve" stroke="#393637" stroke-width="42" fill="none"/>
   <path class="forearm" stroke="#412319" stroke-width="35" fill="none"/>
   <path class="forearm" stroke="#cd7b4a" stroke-width="30" fill="none"/>
   <g id="tool">
    <path d="M85-13h20l4 27H84Z" fill="url(#brass)" stroke="#2b1f14" stroke-width="3"/>
    <path d="M37-11q-1-23 19-19l27 11 12 6-3 30-29 9-28-15Z" fill="#161619" stroke="#554a3b" stroke-width="2"/>
    <path d="M5-15l36-2 35 6q20 7 7 24l-38 3-40-5Z" fill="url(#brass)" stroke="#3c2916" stroke-width="3"/>
    <path d="M1-17h8v34H1ZM14-19h16v5H14Z" fill="#eee5d7" stroke="#594a3b" stroke-width="1.5"/>
    <path d="M1-13h4m-4 4h4m-4 4h4M1-1h4M1 3h4M1 7h4M1 11h4" stroke="#141210" stroke-width="2"/>
    <circle cx="22" cy="0" r="6" fill="#161411" stroke="#fff2c4" stroke-width="1.4"/>
    <path d="m36-8 26 1m-24 10 26 1" stroke="#513718" stroke-width="3"/>
    <path d="M72 13C48 5 42-6 37 4q-5 10 23 20l16 2 9-5M44-16q-8-14 5-14l20 6 13 10-7 5-24-4Z" fill="#1b1b1c" stroke="#514c42" stroke-width="2"/>
   </g>
  </g>
  <g id="shine"><use href="#glint" x="210" y="125"/><use href="#glint" x="363" y="205"/><use href="#glint" x="229" y="316"/><use href="#glint" x="426" y="298"/></g>
  </svg>
  <div class="caption"><span>Barber Lahlou</span><strong>Fade terminé ✅</strong></div>
  </div>`;
  const $ = id => intro.querySelector('#' + id);
  const {sin,cos,PI,min,max} = Math;
  const clamp = t => max(0, min(1,t));
  const ease = t => .5 - .5*cos(PI*clamp(t));
  let timer, raf, started;
  const strands = [];
  const scatter = (t,x,y) => {
    for (let i = 0; i < 3; i++) {
      const el = document.createElementNS('http://www.w3.org/2000/svg','use');
      el.setAttribute('href','#tuft');
      $('clippings').append(el);
      strands.push({t,x,y,el,vx:(Math.random()-.5)*.37,vy:-.23*Math.random(),size:.4+Math.random()*.9});
    }
  };
  function build() {
    stage.innerHTML = drawing;
    const curls = $('curls');
    for (let row=0;row<4;row++) {
      for (let i=0; i<5+row; i++) {
        const x=287+34*(i-(4+row)/2), y=65+row*30+((i%2)*10);
        curls.insertAdjacentHTML('beforeend','<path stroke="'+(i%2?'#564135':'#67472f')+'" d="M'+x+' '+y+'c-19-14-32 12-15 19 13 5 19-9 9-11"/>');
      }
    }
  }

  // Each interval ends on a contact point of the next stroke.
  const keys = [
    [0,136,127,-4],[285,157,138,1],[600,225,123,8],[850,303,111,18],
    [1220,425,161,31],[1350,404,265,15],[1590,368,162,32],
    [1730,343,215,29],[1970,283,175,33],[2120,302,240,28],
    [2370,263,284,7],[2610,201,313,4],[2890,357,355,9],[3100,429,331,29]
  ];
  function point(t) {
    const i=keys.findIndex(k=>k[0]>=t);
    if (i<=0) return keys[i===0?0:keys.length-1].slice(1);
    const a=keys[i-1], b=keys[i];
    const f=(t-a[0])/(b[0]-a[0]);
    return a.slice(1).map((v,j) => {
      // Cubic interpolation keeps the wrist moving through each pass.
      const prev=keys[max(0,i-2)][j+1],next=keys[min(keys.length-1,i+1)][j+1],w=b[j+1];
      return v+(w-v)*f*f*(3-2*f)+.5*(w-prev)*f*(1-f)**2-.5*(next-v)*f*f*(1-f);
    });
  }
  function pose(t,x,y,degrees) {
    const a=degrees*PI/180;
    const wx=x+99*cos(a),wy=y+99*sin(a);
    const dx=wx-507,dy=wy-233;
    const length=Math.hypot(dx,dy);
    const bend=Math.sqrt(max(0,138**2-(length*.5)**2));
    const norm=max(1,length);
    const ex=507+dx*.5+bend*dy/norm;
    const ey=233+dy*.5-bend*dx/norm;
    const elbow = min(553,ex)+' '+max(245,ey);
    intro.querySelectorAll('.sleeve').forEach(el => el.setAttribute('d','M507 232 Q516 238 '+elbow));
    intro.querySelectorAll('.forearm').forEach(el => el.setAttribute('d','M'+elbow+' L'+wx+' '+wy));
    $('tool').setAttribute('transform','translate('+x+' '+y+') rotate('+degrees+')');
    $('stylist').setAttribute('transform','translate('+(28*(1-ease((t-870)/520)))+' 0) rotate('+(-6+6*sin(t/470))+' 459 179)');
  }
  let last;
  function render(t) {
    const [x,y,angle]=point(t);
    const top=t<1200 ? x-14+clamp((t-1050)/150)*52 : 540;
    const side=t<1300?500:t>2030?120:x+6-130*ease((t-1870)/160);
    const beard=t<2110?450:t>2630?120:x+2-28*ease((t-2510)/120);
    $('top-edge').setAttribute('d','M'+top+' 0h600v285H'+(top-28)+'q-6-19 4-30t-4-32 6-30 1-32 6-24 2-35 8-34 3-34Z');
    $('side-edge').setAttribute('d','M0 0H'+(side-8)+'v144q-12 8 1 22t3 22 2 18 3 19 4 28 6 30v99H0Z');
    $('beard-edge').setAttribute('d','M0 0H'+(beard+30)+'l-28 252q-6 6 -1 14t-1 18-3 19-2 20-2 20l-6 60H0Z');
    pose(t,x,y,angle);
    if (t>300 && t<2600 && t-last>46 && !(t>1210 && t<1330)) {
      last=t;
      scatter(t,x,y);
    }
    for (let i=strands.length-1; i>=0; i--) {
      const s=strands[i], age=t-s.t;
      const py=s.y+age*s.vy+.0013*age*age;
      if (age>570 || py>450) {
        s.el.remove();
        strands.splice(i,1);
        continue;
      }
      s.el.setAttribute('transform','translate('+(s.x+age*s.vx)+' '+py+') rotate('+(age*.5)+') scale('+s.size+')');
      s.el.setAttribute('opacity',1-ease((age-300)/240));
    }
    $('shine').querySelectorAll('use').forEach((el,i)=>{
      const pulse=sin(clamp((t-2700-i*115)/555)*PI);
      el.setAttribute('opacity',pulse);
      const cx=el.getAttribute('x'),cy=el.getAttribute('y');
      el.setAttribute('transform','translate('+cx+' '+cy+') scale('+pulse+') rotate('+(pulse*20)+') translate(-'+cx+' -'+cy+')');
    });
    const done=t>=2860;
    intro.classList.toggle('done', done);

  }
  function stop() {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    if (intro.open) intro.close();
    stage.replaceChildren();
    strands.length=0;
    intro.classList.remove('done','leaving');
  }
  function frame(now) {
    if (!intro.open) return;
    const elapsed=now-started;
    const t=max(0,elapsed-1210);
    if (t>0) render(t);
    intro.querySelector('.progress').style.transform='scaleX('+clamp(elapsed/4720)+')';
    if (t>3630) intro.classList.add('leaving');
    if (t>=3960) stop();
    else raf=requestAnimationFrame(frame);
  }
  function play() {
    if (intro.open) return;
    build();
    last=0;
    render(0);
    intro.showModal();
    started=performance.now();
    timer=setTimeout(stop,5600);
    raf=requestAnimationFrame(frame);
  }
  intro.addEventListener('cancel',e=>{e.preventDefault();stop();});
  intro.querySelector('.pass').onclick=stop;
  window.addEventListener('pagehide',stop);
  motion.addEventListener('change',stop);
  replay.hidden=false;
  replay.onclick=play;
  try {
    if (!location.hash && !motion.matches && !navigator.connection?.saveData &&
        !sessionStorage.getItem('bl-golden-fade-1')) {
      sessionStorage.setItem('bl-golden-fade-1','1');
      play();
    }
  } catch { /* Private browsing still allows manual replay. */ }
})();
