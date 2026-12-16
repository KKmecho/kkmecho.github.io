import{R as p}from"./chunks/theme.Btrp5tNH.js";import{R as s,a4 as i,a5 as u,a6 as c,a7 as l,a8 as f,a9 as d,aa as m,ab as h,ac as g,ad as A,d as v,u as R,v as w,s as y,ae as C,af as P,ag as b,ah as E}from"./chunks/framework.BOti8jeY.js";function r(e){if(e.extends){const a=r(e.extends);return{...a,...e,async enhanceApp(t){a.enhanceApp&&await a.enhanceApp(t),e.enhanceApp&&await e.enhanceApp(t)}}}return e}const n=r(p),S=v({name:"VitePressApp",setup(){const{site:e,lang:a,dir:t}=R();return w(()=>{y(()=>{document.documentElement.lang=a.value,document.documentElement.dir=t.value})}),e.value.router.prefetchLinks&&C(),P(),b(),n.setup&&n.setup(),()=>E(n.Layout)}});async function T(){globalThis.__VITEPRESS__=!0;const e=_(),a=D();a.provide(u,e);const t=c(e.route);return a.provide(l,t),a.component("Content",f),a.component("ClientOnly",d),Object.defineProperties(a.config.globalProperties,{$frontmatter:{get(){return t.frontmatter.value}},$params:{get(){return t.page.value.params}}}),n.enhanceApp&&await n.enhanceApp({app:a,router:e,siteData:m}),{app:a,router:e,data:t}}function D(){return A(S)}function _(){let e=s;return h(a=>{let t=g(a),o=null;return t&&(e&&(t=t.replace(/\.js$/,".lean.js")),o=import(t)),s&&(e=!1),o},n.NotFound)}s&&T().then(({app:e,router:a,data:t})=>{a.go().then(()=>{i(a.route,t.site),e.mount("#app");window.dispatchEvent(new Event("sw:mounted"))})});export{T as createApp};

// Shanwai: six illustrated editions. Keep the VitePress router and its appearance switch.
;(()=>{
  const editions=[
 ['mountain','山外有波','Beyond the Hills','窗外有远山，纸上有波形。','山外有波','#faf8f1','#24251f','#a34627','#ce6845','#374f44','#a34627'],
 ['tide','潮汐来信','Tidal Letters','灯塔明灭，潮声如期而至。','海浪、灯塔与朱红色落日','#f8f6ed','#142f39','#26637a','#d35c37','#22566a','#4e7888'],
 ['pine','松间听雨','Rain in the Pines','雨落在松针上，远处传来汽笛。','松林中驶过高架桥的列车','#f2f4ea','#153a30','#35664c','#ae542f','#214e41','#54806a'],
 ['grain','风过麦田','Fields of Gold','一阵风，千顷麦浪同频。','麦田尽头的风车与村庄','#fcf3df','#49311d','#98501c','#b55a1e','#88421d','#d49b36'],
 ['birds','飞鸟留声','Echoes in Flight','白鹤飞远，余音还在芦苇间。','三只白鹤飞过胭脂色的晚霞','#fcf2ef','#452535','#913e54','#b44f5c','#78384b','#c67b85'],
 ['stars','星河入夜','After Starlight','今夜的星光，来自很久以前。','星轨、行星和雪山上的天文台','#101c31','#f6edda','#f4cb8a','#f4cb8a','#233b5b','#253b60']
]
function signal(i){
 let d='M1,18 ';
 for(let x=2;x<154;x++){
  const a=x-77,t=a/77;
  const y=[Math.sin(a*.245)*Math.exp(-8*t*t), Math.sin(a*.75)*(.76+.24*Math.cos(1.4*a))*Math.exp(-6*t*t),Math.sin(a*.15)*Math.exp(-4*t*t),Math.sin(.28*a+.002*a*a)*Math.exp(-5*t*t),(.6*Math.sin(.19*a)+.4*Math.sin(.46*a))*Math.exp(-5*t*t)][i];
  d+='L'+x+' '+(18-y*16).toFixed(1)
 }
 return '<path d="'+d+'"/>'
}

  const root=document.documentElement, key='shanwai-edition';
  const query=new URL(location.href).searchParams.get('theme');
  const dark=[
    [],['#112831','#e8f2ef','#90cfdb','#f4926c'],
    ['#142921','#ecf3e6','#abd7b0','#ebad7d'],['#2a2119','#fff1d4','#eac082','#ed985b'],
    ['#302028','#ffedef','#edafbe','#ee948d'],['#101c31','#f6edda','#f4cb8a','#f4cb8a']
  ];
  let saved;try{saved=localStorage.getItem(key)}catch{}
  let active=editions.findIndex(e=>e[0]===query);
  if(active<0)active=Math.max(0,editions.findIndex(e=>e[0]===saved));
  let control,dialog;
  const style=document.createElement('style');
  style.textContent=`@media screen{
html[data-landscape]{
 --sw-paper:var(--edition-paper);--sw-ink:var(--edition-ink);--sw-rust:var(--edition-rust);--sw-vermilion:var(--edition-vermilion);
 --sw-paper-alt:color-mix(in srgb,var(--sw-paper) 96%,var(--sw-rust));--sw-paper-elv:color-mix(in srgb,var(--sw-paper) 95%,white);
 --sw-quiet:color-mix(in srgb,var(--sw-ink) 76%,var(--sw-paper));--sw-muted:color-mix(in srgb,var(--sw-ink) 64%,var(--sw-paper));
 --sw-line:color-mix(in srgb,var(--sw-ink) 18%,var(--sw-paper));--sw-line-subtle:color-mix(in srgb,var(--sw-ink) 11%,var(--sw-paper));
 --sw-rust-deep:color-mix(in srgb,var(--sw-rust) 75%,var(--sw-ink));--sw-soft:color-mix(in srgb,var(--sw-rust) 9%,var(--sw-paper));--sw-soft-hover:color-mix(in srgb,var(--sw-rust) 16%,var(--sw-paper));
 --sw-pine:var(--sw-rust-deep);--sw-olive:var(--sw-rust);
 --sw-glass-bg-fallback:var(--sw-soft);--sw-glass-bg:linear-gradient(135deg,color-mix(in srgb,var(--sw-paper-elv) 82%,transparent),color-mix(in srgb,var(--sw-soft-hover) 70%,transparent));
 --sw-glass-drag-bg:var(--sw-glass-bg);--sw-glass-ring:color-mix(in srgb,var(--sw-rust) 26%,transparent);--sw-glass-hover:color-mix(in srgb,var(--sw-rust) 7%,transparent);--sw-glass-accent:var(--sw-rust);
 --vp-c-brand-soft:var(--sw-glass-hover);--vp-nav-bg-color:color-mix(in srgb,var(--sw-paper) 90%,transparent);--vp-local-nav-bg-color:var(--vp-nav-bg-color);
 --sw-fig-paper-light:var(--sw-paper);--sw-fig-frame-light:var(--sw-paper-alt);
}
html[data-landscape] .VPNavBarTitle .logo{display:none}
html[data-landscape] .VPNavBarTitle .title:before{content:"";width:27px;height:24px;background:var(--sw-rust);mask:url(/mark.svg) center / contain no-repeat;-webkit-mask:url(/mark.svg) center / contain no-repeat}
html[data-landscape] .sw-print-art svg,html[data-landscape] .sw-cover svg,html[data-landscape] .sw-print-caption>*{display:none}
html[data-landscape] .sw-print-art{aspect-ratio:760/390;background:var(--edition-landscape) center/contain no-repeat}
html[data-landscape] .sw-print-caption:before{content:var(--edition-en);font:italic 14px var(--sw-font-serif);letter-spacing:.02em}
html[data-landscape] .sw-print-caption:after{content:var(--edition-label);font-size:13px}
html[data-landscape] .sw-cover{aspect-ratio:152/202;overflow:hidden;background:linear-gradient(90deg,#0005,transparent 4%,#0002 7%,#fff3 9%,transparent 10%),repeating-linear-gradient(0deg,#fff1 0,transparent 1px,transparent 2px),var(--edition-book)}
html[data-landscape] .sw-cover:before{content:"VLSI";position:absolute;top:10%;left:17%;letter-spacing:.09em;color:#fff4d7;font-family:var(--sw-font-serif);font-size:clamp(14px,1.5vw,18px)}
html[data-landscape] .sw-cover--large:before{font-size:clamp(16px,2.4vw,30px)}
html[data-landscape] .sw-cover:after{content:"";width:112%;aspect-ratio:220/114;position:absolute;bottom:12%;left:-4%;background:url(/assets/shanwai/swatch.webp) center var(--edition-pos)/100% 600% no-repeat;filter:sepia(1) contrast(1.3);mix-blend-mode:luminosity}
html[data-landscape] .sw-lightbox-close{background:var(--sw-rust-deep);color:var(--sw-paper)}
.sw-signal{width:128px;fill:none;stroke:var(--sw-vermilion);stroke-width:1.55;stroke-linecap:round;margin-top:24px}
html[data-sw-density=b] .sw-signal{display:none}
.sw-edition-btn{margin-left:16px;display:inline-flex;gap:7px;align-items:center;justify-content:center;white-space:nowrap;flex:none;border:1px solid var(--sw-line);background:var(--sw-soft);padding:0 12px;color:var(--sw-ink);border-radius:28px;font:500 14px/1 var(--sw-font-sans);height:34px}
.sw-edition-btn i{width:12px;height:12px;display:block;background:var(--sw-rust);border-radius:50%;box-shadow:inset 0 0 0 1px #0001}
.sw-edition-btn:hover{border-color:var(--sw-rust)}
.sw-editions{width:min(790px,94vw);max-width:96vw;max-height:88dvh;margin:auto;color:var(--sw-ink);background:var(--sw-paper);box-shadow:0 14px 70px #111a273d;border:1px solid var(--sw-line);border-radius:22px;padding:24px;overscroll-behavior:contain}
.sw-editions::backdrop{background:#10152055;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}
.sw-ed-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font:600 23px var(--sw-font-serif)}
.sw-ed-top button{display:grid;place-items:center;background:var(--sw-soft);width:34px;height:34px;border-radius:100%;font:24px/1 var(--sw-font-sans)}
.sw-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
.sw-choice{border:1px solid var(--sw-line);padding:12px 8px 16px;display:grid;justify-items:center;gap:4px;border-radius:14px;position:relative;font:600 18px/1.4 var(--sw-font-serif);letter-spacing:.05em}
.sw-choice i{display:block;width:100%;aspect-ratio:220/114;background:url(/assets/shanwai/swatch.webp) center var(--pos)/100% 600% no-repeat}
.sw-choice em{font:italic 15px/1.2 var(--sw-font-serif);letter-spacing:.01em;opacity:.85}
.sw-choice[aria-pressed=true]{border-color:currentColor;box-shadow:inset 0 0 0 1px currentColor}
.sw-choice[aria-pressed=true]:after{content:"✓";position:absolute;top:6px;left:10px;font:600 16px var(--sw-font-sans)}
.sw-edition-btn:focus-visible,.sw-choice:hover,.sw-choice:focus-visible,.sw-ed-top button:focus-visible{outline:2px solid var(--sw-rust);outline-offset:2px}
@media(max-width:1120px) and (min-width:768px){
 .VPNavBar.has-sidebar .DocSearch-Button-Keys,.VPNavBar.has-sidebar .DocSearch-Button-Placeholder{display:none}
 .VPNavBar.has-sidebar .VPNavBarSearch{padding-left:8px}
 .sw-edition-btn{margin-left:9px}
}
@media(max-width:767px){
 .sw-edition-btn{margin-left:0;padding:0 8px;height:32px;gap:5px;font-size:13px}
 .sw-edition-btn i{width:9px;height:9px}
 .sw-signal{display:none}
 html[data-landscape] .sw-cover:before{font-size:13px}
 html[data-landscape][data-sw-density=b] .sw-cover--row:before{font-size:10px}
 html[data-landscape] .sw-print-caption:after,html[data-landscape] .sw-print-caption:before{font-size:12px}
 .sw-editions{padding:15px;border-radius:16px}
 .sw-ed-top{margin:0 0 10px;font-size:20px}
 .sw-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .sw-choice{font-size:16px;padding:8px 6px 11px;gap:2px}
 .sw-choice em{font-size:13px}
 .sw-choice[aria-pressed=true]:after{font-size:13px;left:7px;top:4px}
}
@media(max-width:460px){
 .VPNavBar .content-body{column-gap:4px}
 .VPNavBar .VPNavBarTitle .title{font-size:17px;gap:6px}
 .VPNavBar .DocSearch-Button{padding:0 8px!important;height:32px!important}
 .VPNavBar .VPNavBarHamburger{width:35px}
}
@media(max-width:364px){.sw-edition-btn span{display:none}.sw-edition-btn{padding:0 8px}.sw-edition-btn i{width:13px;height:13px}}
}
@media print{.sw-signal,.sw-edition-btn,.sw-editions{display:none!important}}
`;
  document.head.append(style);
  function color(){
    const [id,label,en,verse,alt,paper,ink,brand,accent,book]=editions[active];
    const night=root.classList.contains('dark');
    let [bg,fg,tone,mark]=night?dark[active]:[paper,ink,brand,accent];
    if(active===5&&!night)[bg,fg,tone,mark]=['#ebeff6','#172c4d','#385581','#ad682b'];
    if(!active){root.removeAttribute('data-landscape');return}
    root.dataset.landscape=id;
    const props={paper:bg,ink:fg,rust:tone,vermilion:mark,book,landscape:'url(/assets/shanwai/'+id+'.webp)',pos:(active*20)+'%',verse:'"'+verse+'"',label:'"'+label+'"',en:'"'+en+'"'};
    for(const [name,value] of Object.entries(props))root.style.setProperty('--edition-'+name,value);
  }
  color();
  new MutationObserver(color).observe(root,{attributes:true,attributeFilter:['class']});
  function choose(i,store=true){
    const last=store?active:editions.findIndex(e=>e[0]===saved);
    active=i;
    if(!store&&query===editions[i][0]){try{localStorage.setItem(key,query)}catch{}}
    if(store){
      try{localStorage.setItem(key,editions[i][0])}catch{}
      const url=new URL(location.href);
      if(url.searchParams.has('theme')){url.searchParams.set('theme',editions[i][0]);history.replaceState(history.state,'',url)}
    }
    const mode=document.querySelector('.VPNavBar .VPSwitchAppearance');
    if(mode){
      let target=root.classList.contains('dark');
      if(i===5 && last!==5){
        try{localStorage.setItem(key+'-prior',String(target))}catch{}
        target=true;
      }else if(last===5&&i!==5){
        try{target=localStorage.getItem(key+'-prior')==='true'}catch{}
      }
      if(target!==root.classList.contains('dark'))mode.click();
    }
    color();
    control.querySelector('span').textContent=editions[i][1];
    control.setAttribute('aria-label','切换主题，当前为'+editions[i][1]);
    dialog.querySelectorAll('.sw-choice').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    art();
  }
  function art(){
    const hero=document.querySelector('.sw-hero-copy');
    if(!hero)return;
    const verse=hero.querySelector('.sw-verse');
    if(verse&&verse.textContent!==editions[active][3])verse.textContent=editions[active][3];
    const existing=hero.querySelector('.sw-signal');
    if(!active){existing?.remove();return}
    if(existing?.dataset.id===String(active))return;
    const wave=existing||document.createElementNS('http://www.w3.org/2000/svg','svg');
    wave.setAttribute('class','sw-signal');wave.setAttribute('viewBox','0 0 155 36');
    wave.setAttribute('aria-hidden','true');wave.dataset.id=active;
    wave.innerHTML=signal(active-1);
    if(!existing)hero.append(wave);
  }
  function init(){
    if(control)return;
    control=document.createElement('button');
    control.className='sw-edition-btn';control.type='button';control.title='切换主题';
    control.setAttribute('aria-haspopup','dialog');
    control.innerHTML='<i></i><span></span><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 6 5 5 5-5"/></svg>';
    dialog=document.createElement('dialog');
    dialog.className='sw-editions';dialog.setAttribute('aria-label','选择主题');
    dialog.innerHTML='<div class="sw-ed-top"><strong>选择主题</strong><button aria-label="关闭" type="button">×</button></div><div class="sw-tiles"></div>';
    document.body.append(dialog);
    const grid=dialog.querySelector('.sw-tiles');
    editions.forEach(([id,name,en,verse,alt,bg,ink,brand,mark,book,swatch],i)=>{
      const b=document.createElement('button');b.className='sw-choice';b.type='button';
      b.style.cssText='background:'+bg+';color:'+ink+';--pos:'+i*20+'%;';
      b.innerHTML='<i></i><span>'+name+'</span><em lang="en">'+en+'</em>';
      b.addEventListener('click',()=>{dialog.close();choose(i)});
      grid.append(b);
    });
    dialog.querySelector('.sw-ed-top button').onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    control.onclick=()=>{dialog.showModal();grid.children[active].focus({preventScroll:true})};
    function refresh(){
      const nav=document.querySelector('.VPNavBar .content-body');
      if(nav&&!nav.contains(control)){
        const anchor=nav.querySelector(':scope > .sw-density-toggle,:scope > .VPNavBarHamburger');
        nav.insertBefore(control,anchor);
      }
      art();
    }
    refresh(); choose(active,false);
    let queued=false;
    new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}}).observe(document.querySelector('#app'),{childList:true,subtree:true});
  }
  window.addEventListener('sw:mounted',init,{once:true});
})();
