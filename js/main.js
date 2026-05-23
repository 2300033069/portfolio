gsap.registerPlugin(ScrollTrigger);

/* CURSOR */
(function(){
  const dot=document.getElementById('cursor-dot'),ring=document.getElementById('cursor-ring'),glow=document.getElementById('mouse-glow');
  let mx=0,my=0,rx=0,ry=0,gx=0,gy=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    dot.style.left=mx+'px';dot.style.top=my+'px';
    glow.style.left=mx+'px';glow.style.top=my+'px';
  });
  (function loop(){
    rx+=(mx-rx)*.1;ry+=(my-ry)*.1;
    ring.style.left=rx+'px';ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
})();

/* CLOCK */
(function(){
  const el=document.getElementById('hud-clock');
  const tick=()=>{const n=new Date();el.textContent=n.toLocaleTimeString('en-US',{hour12:true,hour:'2-digit',minute:'2-digit',second:'2-digit'});};
  tick();setInterval(tick,1000);
})();

/* SNOWFLAKES */
(function(){
  const c=document.getElementById('hero-snowflakes');
  const f=['❄','✦','*','·','❅'];
  for(let i=0;i<45;i++){
    const el=document.createElement('div');el.className='snowflake';
    el.textContent=f[Math.floor(Math.random()*f.length)];
    el.style.cssText=`left:${Math.random()*100}%;font-size:${.4+Math.random()*.9}rem;animation-duration:${8+Math.random()*14}s;animation-delay:${-Math.random()*14}s;opacity:${.15+Math.random()*.4}`;
    c.appendChild(el);
  }
})();

/* LOADER */
(function(){
  const bar=document.getElementById('load-bar'),pct=document.getElementById('load-pct');
  const lines=document.querySelectorAll('.loader-line'),welcome=document.getElementById('loader-welcome'),loader=document.getElementById('loader');
  let p=0;
  const iv=setInterval(()=>{
    p+=Math.random()*2.5+.8;if(p>100)p=100;
    bar.style.width=p+'%';pct.textContent=Math.floor(p);
    lines.forEach((l,i)=>{if(i<Math.floor(p/100*lines.length))l.classList.add('visible');});
    if(p>=100){
      clearInterval(iv);
      setTimeout(()=>welcome.classList.add('show'),300);
      setTimeout(()=>{
        gsap.to(loader,{opacity:0,duration:1,onComplete:()=>loader.classList.add('hide')});
        initHero();
      },1800);
    }
  },55);
})();

/* HERO ANIMATIONS */
function initHero(){
  gsap.timeline({delay:.05})
    .from('#hero-content',{opacity:0,y:45,duration:1.3,ease:'power4.out'})
    .from('.hero-tag',{opacity:0,x:-25,duration:.7},'-=.7')
    .from('.name-line',{opacity:0,y:35,duration:.9,stagger:.2,ease:'power3.out'},'-=.5')
    .from('.hero-tagline,.hero-sub',{opacity:0,duration:.6},'-=.2')
    .from('.hero-cta-group',{opacity:0,y:18,duration:.6},'-=.2')
    .from('.hero-stats-bar',{opacity:0,y:16,duration:.6},'-=.2')
    .from('.hero-hud-tl,.hero-hud-tr',{opacity:0,duration:.8},'-=.4')
    .from('.hero-bottom',{opacity:0,y:10,duration:.6},'-=.4');

  /* Typewriter */
  const phrases=['Full Stack Developer','Spring Boot + React.js','AI/ML Enthusiast','CSE @ KL University','CGPA: 8.57 / 10'];
  let pi=0,ci=0,del=false;
  const tw=document.getElementById('hero-typewriter');
  setInterval(()=>{
    const cur=phrases[pi];
    if(!del){tw.textContent=cur.slice(0,++ci);if(ci===cur.length)del=true;}
    else{tw.textContent=cur.slice(0,--ci);if(ci===0){del=false;pi=(pi+1)%phrases.length;}}
  },75);

  /* Stats counter */
  document.querySelectorAll('.stat-num').forEach(el=>{
    const t=+el.dataset.target;let c=0;
    const iv=setInterval(()=>{c+=Math.ceil(t/35);if(c>=t){c=t;clearInterval(iv);}el.textContent=c;},35);
  });
}

/* SCROLL REVEAL */
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('revealed');});},{threshold:.1});
document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el=>obs.observe(el));

/* BUILD SKILLS */
(function(){
  const row=document.getElementById('skill-orbs');
  SKILLS_ORBS.forEach(s=>{
    const d=document.createElement('div');d.className='skill-orb';
    d.innerHTML=`<svg class="orb-svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="${s.color}" stroke-width="1.2" stroke-dasharray="5 4" opacity=".6"/><circle cx="50" cy="50" r="38" fill="none" stroke="${s.color}" stroke-width=".5" opacity=".2"/></svg><div class="orb-inner"><div class="orb-icon">${s.icon}</div><div class="orb-name">${s.name}</div></div>`;
    row.appendChild(d);
  });
  const bw=document.getElementById('skill-bars');
  SKILLS_BARS.forEach(s=>{
    const d=document.createElement('div');d.className='skill-bar-item';
    d.innerHTML=`<div class="sb-header"><span>${s.name}</span><span class="sb-pct">${s.pct}%</span></div><div class="sb-track"><div class="sb-fill ${s.color}" data-w="${s.pct}"></div></div>`;
    bw.appendChild(d);
  });
  new IntersectionObserver(e=>{e.forEach(en=>{if(en.isIntersecting)en.target.querySelectorAll('.sb-fill').forEach(b=>b.style.width=b.dataset.w+'%');});},{threshold:.25}).observe(bw);
})();

/* BUILD PROJECTS */
(function(){
  const g=document.getElementById('projects-grid');
  PROJECTS.forEach(p=>{
    const c=document.createElement('div');c.className='proj-card reveal-up';
    const badge=p.badge?`<span class="proj-badge ${p.badge}">${p.badge.toUpperCase()}</span>`:'';
    c.innerHTML=`<div class="proj-scan"></div>
      <div class="proj-banner" style="background:${p.bg}"><div class="proj-banner-bg">${p.emoji}</div><div class="proj-banner-overlay"></div>${badge}</div>
      <div class="proj-body"><div class="proj-title">${p.title}</div><div class="proj-desc">${p.desc}</div><div class="proj-impact">▸ ${p.impact}</div>
      <div class="proj-tags">${p.tags.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div>
      <a href="https://github.com/2300033069" target="_blank" class="proj-link">⌥ VIEW ON GITHUB</a></div>`;
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*5}deg) translateY(-5px)`;});
    c.addEventListener('mouseleave',()=>{c.style.transform='';});
    g.appendChild(c);obs.observe(c);
  });
})();

/* BUILD CERTS */
(function(){
  const g=document.getElementById('cert-grid');
  CERTIFICATIONS.forEach(cert=>{
    const d=document.createElement('div');d.className='cert-card';
    d.innerHTML=`<div class="cert-card-scan"></div><span class="cert-icon">${cert.icon}</span><div class="cert-title">${cert.title}</div><div class="cert-sub">${cert.sub}</div>`;
    d.style.setProperty('--cert-color',cert.color);
    d.addEventListener('mouseenter',()=>{d.style.boxShadow=`0 16px 48px rgba(0,0,0,.3),0 0 24px ${cert.color}18`;});
    d.addEventListener('mouseleave',()=>{d.style.boxShadow='';});
    g.appendChild(d);obs.observe(d);
  });
})();

/* CONTACT PROMPT */
(function(){
  const msgs=['Establishing secure connection...','Encrypting channel AES-2026...','Identity verified. Channel open.','sudepallinavadeep@gmail.com // LIVE'];
  let pi=0;const el=document.getElementById('contact-prompt');
  setInterval(()=>{pi=(pi+1)%msgs.length;gsap.to(el,{opacity:0,duration:.25,onComplete:()=>{el.textContent=msgs[pi];gsap.to(el,{opacity:1,duration:.25});}});},3500);
})();

document.getElementById('term-art').textContent=`
  ╔══════════════════════╗
  ║  SMN-2026  ONLINE    ║
  ║  SIGNAL: ██████████  ║
  ║  ENCRYPT: AES-2026   ║
  ║  PING: <2ms          ║
  ║  LOC: AP, INDIA      ║
  ╚══════════════════════╝`;

/* SEND BTN */
document.getElementById('send-btn').addEventListener('click',function(){
  const n=document.getElementById('c-name').value,e=document.getElementById('c-email').value,m=document.getElementById('c-msg').value;
  if(!n||!e||!m){gsap.to('.contact-terminal',{x:-4,duration:.05,repeat:5,yoyo:true});return;}
  this.textContent='✔ TRANSMITTED';
  setTimeout(()=>{this.textContent='✈ TRANSMIT MESSAGE';},3000);
});

/* AUDIO */
(function(){
  let muted=false,ctx;
  const getCtx=()=>{if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();return ctx;};
  const beep=(f,d,v=.025)=>{if(muted)return;const c=getCtx();if(c.state==='suspended')c.resume();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.start();o.stop(c.currentTime+d);};
  document.querySelectorAll('.btn-arctic,.social-btn,.proj-link,.contact-link-card,.cert-card').forEach(el=>{el.addEventListener('mouseenter',()=>beep(660,.05,.012));el.addEventListener('click',()=>beep(880,.09,.025));});
  document.getElementById('audio-ctrl').addEventListener('click',()=>{muted=!muted;document.getElementById('audio-ctrl').classList.toggle('muted',muted);beep(440,.08,.03);});
})();

/* KONAMI */
(function(){
  const code=[38,38,40,40,37,39,37,39,66,65];let idx=0;
  document.addEventListener('keydown',e=>{if(e.keyCode===code[idx])idx++;else idx=0;if(idx===code.length){idx=0;const modal=document.getElementById('override-modal'),term=document.getElementById('override-term');modal.classList.add('show');term.textContent='';const lines=['> KONAMI SEQUENCE DETECTED','> INITIATING SYSTEM OVERRIDE...','> IDENTITY: SUDEPALLI MANIKANTA NAVADEEP','> KL UNIVERSITY // CSE // CGPA: 8.57','> CLEARANCE LEVEL: OMEGA'];let i=0;const iv=setInterval(()=>{if(i<lines.length)term.textContent+=lines[i++]+'\n';else clearInterval(iv);},300);}});
  document.getElementById('override-close').addEventListener('click',()=>document.getElementById('override-modal').classList.remove('show'));
})();

/* SECRET TERMINAL */
(function(){
  const term=document.getElementById('secret-terminal'),out=document.getElementById('st-output'),inp=document.getElementById('st-input');
  document.addEventListener('keydown',e=>{if(e.key==='`'){e.preventDefault();term.classList.toggle('open');if(term.classList.contains('open'))inp.focus();}});
  document.getElementById('st-close').addEventListener('click',()=>term.classList.remove('open'));
  const cmds={
    help:()=>'Commands: help, about, skills, projects, contact, certs, clear, matrix',
    about:()=>'Sudepalli Manikanta Navadeep\nFull Stack Developer | CSE @ KL University\nCGPA: 8.57 | AP, India',
    skills:()=>SKILLS_BARS.map(s=>`${s.name.padEnd(30)} [${'█'.repeat(Math.round(s.pct/10))}] ${s.pct}%`).join('\n'),
    projects:()=>PROJECTS.map(p=>`▸ ${p.title}`).join('\n'),
    contact:()=>'Email: sudepallinavadeep@gmail.com\nPhone: +91 6304446826\nGitHub: github.com/2300033069',
    certs:()=>CERTIFICATIONS.map(c=>`${c.icon} ${c.title}`).join('\n'),
    clear:()=>{out.innerHTML='';return null;},
    matrix:()=>{startMatrix();return 'Matrix activated for 8s.';}
  };
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){const cmd=inp.value.trim().toLowerCase();inp.value='';add(`navadeep@KLU:~$ ${cmd}`,'#38bdf8');const fn=cmds[cmd];if(fn){const r=fn();if(r)add(r,'rgba(168,216,234,.65)');}else if(cmd)add(`Not found: ${cmd}. Type 'help'.`,'#f87171');}});
  function add(txt,color){const d=document.createElement('div');d.style.cssText=`color:${color};white-space:pre-wrap`;d.textContent=txt;out.appendChild(d);out.scrollTop=out.scrollHeight;}
  add("NAVADEEP-OS v2026 — Type 'help' to begin",'#34d399');
})();

function startMatrix(){
  const c=document.createElement('canvas');c.id='matrix-canvas';c.style.cssText='position:fixed;inset:0;z-index:9990;pointer-events:none;opacity:.12';document.body.appendChild(c);
  const ctx=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const cols=Math.floor(c.width/14),drops=Array(cols).fill(1);
  const chars='NAVADEEP2026KLUSMI❄✦ARCTIC';
  const iv=setInterval(()=>{ctx.fillStyle='rgba(2,9,19,.06)';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#38bdf8';ctx.font='13px monospace';drops.forEach((y,i)=>{ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*14,y*14);if(y*14>c.height&&Math.random()>.95)drops[i]=0;drops[i]++;});},50);
  setTimeout(()=>{clearInterval(iv);c.remove();},8000);
}

/* SMOOTH NAV */
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'});});});
