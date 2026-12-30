/* keep layout spacing equal to the real header height */
(function(){var b=document.querySelector('.bar');function f(){document.documentElement.style.setProperty('--bar-h',b.offsetHeight+'px')}f();addEventListener('resize',f);if(document.fonts)document.fonts.ready.then(f)})();

/* ===================== EDIT ME ===================== */
var CONFIG={email:'smritisteam@gmail.com',reelVideo:''};
// PHOTOS AND VIDEOS. Put the file in the repo (e.g. 'assets/dior.jpg') and type its path here.
// Videos (.mp4, .webm, .mov) play muted on a loop. Empty ones show a pink placeholder.
var MEDIA={
  castMain:'',     // Slimbo scene, no audio
  hinge:'',        // Hinge spec ad still
  toyotaBts:'',    // behind the scenes video, Toyota USA campaign
  dior:'',         // Dior shoot
  taxi:'',         // green leather jacket catching a taxi
  toyotaLook:'',   // Toyota commercial look
  danceReel:'',    // dance reel
  grwm:'',         // modeling sport shoot GRWM
  wedding:'',      // holding the mic at CC's wedding
  mystery:'',      // hosting a murder mystery
  headshot:'',     // headshot
  blackShot:'',    // serious black headshot
  resume:''        // acting resume PDF, e.g. 'assets/acting-resume.pdf'
};
// Leave a link as '' until it exists. Empty ones show as "soon".
var LINKS={instagram:'https://www.instagram.com/smrit0pia/',models:'https://www.instagram.com/smritimodels/',imdb:'',linkedin:'',youtube:'',tiktok:''};
var AGENCY={name:'Agency name here',contact:'agent@example.com'};
var COMP={height:'5\'5"',bust:'',waist:'',hips:'',shoes:'',hair:'Dark Brown',eyes:'Brown',dress:''};
var SLIDES=[
 {w:'Cast',type:'clap',m:'castMain',cap:'Slimbo Scene',g:['#ffc2d9','#ff8fbd'],text:'Need a lead who carries a scene?',btn:'Cast Me',cards:[
   {s:'sA',k:'img',m:'hinge',g:['#ffd0e1','#ff9cc3'],tag:'Hinge Spec Ad'},
   {s:'sB',k:'list',p:'Short Films',h:'2026 Selections',items:['Oak Cliff Film Festival','Summer League Film Festival','Texas Horror Cult','Cine Vista Oasis Film Awards','Athens International Art Film Festival','Reale Film Festival']},
   {s:'sC',k:'social',p:'Instagram',links:[['@smrit0pia','https://www.instagram.com/smrit0pia/'],['@smritimodels','https://www.instagram.com/smritimodels/']]},
   {s:'sD',k:'img',m:'toyotaBts',g:['#ffb3d0','#ec4d93'],tag:'Behind the Scenes, Toyota USA'}]},
 {w:'Shoot',type:'camera',m:'dior',cap:'Dior Shoot',g:['#ffd6c2','#ff9cc3'],text:'Planning a campaign that needs a face?',btn:'Book a Shoot',cards:[
   {s:'sA',k:'img',m:'taxi',g:['#ffe3a8','#ffa6c9'],tag:'Editorial',href:'#gallery',cat:'Modeling'},
   {s:'sB',k:'img',m:'toyotaLook',g:['#ffc2d9','#f06ba4'],tag:'Commercial, Toyota'},
   {s:'sC',k:'img',g:['#e9c8ff','#ff8fbd'],tag:'Runway'},
   {s:'sD',k:'viz',v:'reach',p:'Campaign Reach'}]},
 {w:'Dance',type:'note',m:'danceReel',cap:'Dance Reel',g:['#e9c8ff','#ff9cc3'],text:'Want movement that holds the room?',btn:'Hire Me to Dance',cards:[
   {s:'sA',k:'link',p:'Dance',h:'Reel and Gallery',href:'#gallery',cat:'Dance'},
   {s:'sB',k:'list',p:'Dance',h:'Styles',items:['Kathak','K-pop','Bollywood','Line Dancing','Salsa','Ballroom','Bhangra']},
   {s:'sC',k:'img',g:['#ffd9b8','#ff8fbd'],tag:'Rehearsal'}]},
 {w:'Create',type:'phone',m:'grwm',cap:'Sport Shoot GRWM',g:['#ffd0e1','#ff7eb0'],text:'Looking for content that feels real?',btn:'Make Content Together',cards:[
   {s:'sA',k:'img',m:'grwm',g:['#ffe27a','#ffa6c9'],tag:'GRWM'},
   {s:'sB',k:'list',p:'Creator',h:'Partnerships',items:['H-E-B','Toyota','LMNT','Safely','True Texas BBQ','Cowboy X Capital','Joe Leo Fine Tex Mex','Bowl and Barrel','The Rustic','Sweet Dreams Media']},
   {s:'sC',k:'img',g:['#ffc2d9','#f06ba4'],tag:'Brand Reel'},
   {s:'sD',k:'viz',v:'aud',p:'Audience'}]},
 {w:'Host',type:'mic',m:'wedding',cap:"Hosting CC's Wedding",g:['#ffdcc8','#ff8fbd'],text:'Hosting an event or launch?',btn:'Book Me to Host',cards:[
   {s:'sB',k:'viz',v:'host',p:'Hosting'},
   {s:'sC',k:'note',h:'Live, On Camera, On Brand',p:'Events',who:''},
   {s:'sD',k:'img',m:'mystery',g:['#e9c8ff','#ec4d93'],tag:'Murder Mystery'}]},
 {w:'Hello',type:'sparkle',m:'headshot',cap:'Headshot',g:['#fff0a8','#ff9cc3'],text:'Not sure yet? Say hello.',btn:'Start a Project',cards:[
   {s:'sB',k:'note',h:'Replies Within 24 Hours',p:'Bookings',who:''},
   {s:'sC',k:'img',g:['#ffd0e1','#ff8fbd'],tag:'Portrait'},
   {s:'sD',k:'img',m:'blackShot',g:['#3a2a33','#0d070a'],tag:'Headshot'}]}
];
// Fallback tiles shown until live items exist. Live items live in the page database.
var GALLERY=[
 {title:'Spring Lookbook',cat:'Modeling',caption:'Editorial Shoot',g:['#ff9cc3','#ec4d93']},{title:'Short Film Lead',cat:'Acting',caption:'Still From Set',g:['#ffb3d0','#f06ba4']},
 {title:'Kathak Fusion',cat:'Dance',caption:'Stage Performance',g:['#e9c8ff','#ff7eb0']},{title:'Beauty Launch',cat:'Content',caption:'Reel Series',g:['#ffe27a','#ec5c9a']},
 {title:'Runway Weekend',cat:'Modeling',caption:'Designer Showcase',g:['#ffbcd5','#ff6fa5']},{title:'Ad Film',cat:'Acting',caption:'30-Second Spot',g:['#ffd0b8','#f06ba4']},
 {title:'Sangeet Set',cat:'Dance',caption:'Choreography',g:['#ffb0cd','#ec4d93']},{title:'Day in My Life',cat:'Content',caption:'Creator Vlog',g:['#ffc2d8','#ff7eb0']},
 {title:'Brand Collab',cat:'Collabs',caption:'Paid Partnership',g:['#ffd9a8','#ff8fbd']},{title:'GRWM',cat:'Content',caption:'Get Ready With Me',g:['#ffc9de','#ec4d93']}];
var REEL_CH=[{f:0,n:'Acting',g:['#ff8fbd','#ec4d93']},{f:.25,n:'Modeling',g:['#ffd0a8','#ff8fbd']},{f:.5,n:'Dance',g:['#e0b9ff','#ff7eb0']},{f:.75,n:'Content',g:['#ffe27a','#ffa6c9']}];
var PARTS=['Fashion','Beauty','Jewellery','Lifestyle','Travel','Music'];
var FESTIVALS=['Oak Cliff Film Festival','Summer League Film Festival','Texas Horror Cult','Cine Vista Oasis Film Awards','Athens International Art Film Festival','Reale Film Festival'];
var CREDITS={
 'Film and TV':{h:['Year','Title','Role','Production'],rows:[['2026','Feature film title','Supporting role','Production house'],['2025','Series title (S1)','Recurring','Network or platform'],['2025','Short film title','Lead','Studio'],['2024','Web series title','Guest','Platform']]},
 'Campaigns':{h:['Year','Campaign','Role','Brand'],rows:[['2026','Campaign title','Face of campaign','Lifestyle brand'],['2025','Beauty launch','Creator partner','Skincare label'],['2025','Festive collection','Model','Fashion label'],['2024','Product film','Lead','Consumer brand']]},
 'Shows and Stage':{h:['Year','Show','Role','Venue'],rows:[['2026','Fashion week show','Runway model','Designer label'],['2025','Dance showcase','Performer','Theatre or festival'],['2025','Live event','Host','Venue name'],['2024','Stage production','Ensemble','Theatre company']]}
};

/* ===================== PAGE ===================== */
(function(){
  var $=function(i){return document.getElementById(i)};
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function okUrl(u){return typeof u==='string'&&/^(https:\/\/|\/_blob\/)/.test(u)}
  function sel(n){var r=document.createRange();r.selectNodeContents(n);var s=getSelection();s.removeAllRanges();s.addRange(r)}
  function copy(t,b,n){var o=b.textContent;try{navigator.clipboard.writeText(t).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent=o},1500)},function(){sel(n)})}catch(e){sel(n)}}

  /* ---- stage ---- */
  var N=SLIDES.length,cur=-1,frame=$('frame'),cards=$('cards');
  function media(k){var u=k&&MEDIA[k];if(!u)return '';return /\.(mp4|webm|mov)$/i.test(u)?'<video class="mf" src="'+esc(u)+'" muted autoplay loop playsinline></video>':'<img class="mf" src="'+esc(u)+'" alt="">'}
  frame.innerHTML=SLIDES.map(function(s,i){var m=media(s.m);return '<div class="fs'+(m?' has':'')+'" style="background:linear-gradient(170deg,'+s.g[0]+','+s.g[1]+')">'+m+(m?'':'<div class="glow"></div>')+'<div class="word script">'+esc(s.w)+'</div>'+(m?'':'<div class="cap">'+esc(s.cap)+'</div>')+'</div>'}).join('');
var VIZ={reach:'<div class="vb"><span class="bub" style="width:84px;height:84px">30M<small>Views</small></span><span class="bub" style="width:56px;height:56px">7M<small>Followers</small></span></div>',
 aud:'<div class="mini"><i style="--v:64.8%"></i><span>64.8% Women<br>35.2% Men</span></div><div class="mini"><i style="--v:67%"></i><span>67% Aged<br>18 to 34</span></div>',
 host:'<div class="pic"><b>50</b> \uD83D\uDD0D Murder Mysteries<br><b>12</b> \uD83C\uDF82 Birthdays<br><b>10</b> \uD83D\uDC8D Weddings<br><b>30+</b> \uD83D\uDC83 Dance, Shoots, Music Videos, Stage<br>\uD83C\uDF99\uFE0F Radio Show Host</div>'};
  function cardHTML(c){
    if(c.k==='viz')return '<div class="fc note list viz '+c.s+'" aria-label="'+esc(c.p)+'"><p>'+esc(c.p)+'</p>'+VIZ[c.v]+'</div>';
    var data=c.cat?' data-cat="'+esc(c.cat)+'"':'';
    if(c.k==='img'){var tag=c.href?'a':'div';return '<'+tag+' class="fc '+c.s+(c.href?' go':'')+'"'+(c.href?' href="'+c.href+'"'+data:'')+'><div class="img" style="background:linear-gradient(160deg,'+c.g[0]+','+c.g[1]+')">'+media(c.m)+'</div><span class="tag">'+esc(c.tag)+'</span></'+tag+'>'}
    if(c.k==='list')return '<div class="fc note list '+c.s+'"><p>'+esc(c.p)+'</p><h4>'+esc(c.h)+'</h4><ul>'+c.items.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
    if(c.k==='social')return '<div class="fc note go '+c.s+'"><p>'+esc(c.p)+'</p>'+c.links.map(function(l){return '<a class="ig" href="'+l[1]+'" target="_blank" rel="noopener">'+esc(l[0])+' &#8599;</a>'}).join('')+'</div>';
    if(c.k==='link')return '<a class="fc note go '+c.s+'" href="'+c.href+'"'+data+'><p>'+esc(c.p)+'</p><h4>'+esc(c.h)+' &#8599;</h4></a>';
    return '<div class="fc note '+c.s+'"><p>'+esc(c.p||'')+'</p><h4>'+esc(c.h)+'</h4><small>'+esc(c.who||'')+'&nbsp;</small></div>'}
  // phones hide most of the side cards, so repeat the lists and links under the stage
  $('mhi').innerHTML=SLIDES.map(function(s){return s.cards.filter(function(c){return c.k==='list'||c.k==='social'}).map(cardHTML).join('')}).join('');
  function show(i){if(i===cur)return;var prev=cur;cur=i;var s=SLIDES[i];
    [].forEach.call(frame.children,function(f,k){f.classList.toggle('on',k===i);var v=f.querySelector('video');if(v){v.muted=true;if(k===i){var r=v.play();if(r&&r.catch)r.catch(function(){})}else v.pause()}});
    window.__stageHasMedia=!!(s.m&&MEDIA[s.m]);
    $('ptext').textContent=s.text;$('pbtn').textContent='↗  '+s.btn;$('c1').textContent=('0'+(i+1)).slice(-2);$('c2').textContent=('0'+N).slice(-2);
    var old=[].slice.call(cards.children);old.forEach(function(o){o.classList.add('out');o.style.transform='translateY('+(prev<i?-18:18)+'px)'});
    setTimeout(function(){old.forEach(function(o){o.remove()})},450);
    var tmp=document.createElement('div');tmp.innerHTML=s.cards.map(cardHTML).join('');
    [].slice.call(tmp.children).forEach(function(c,k){c.classList.add('out');c.style.transform='translateY('+(prev<i?22:-22)+'px)';cards.appendChild(c);setTimeout(function(){c.classList.remove('out');c.style.transform='none'},50+k*70)});
    window.__stageType=s.type}
  var wrap=$('stagewrap');
  function onScroll(){var r=wrap.getBoundingClientRect(),total=wrap.offsetHeight-innerHeight;show(Math.floor(Math.max(0,Math.min(.9999,-r.top/total))*N))}
  addEventListener('scroll',onScroll,{passive:true});
  function go(i){i=Math.max(0,Math.min(N-1,i));var total=wrap.offsetHeight-innerHeight;scrollTo({top:wrap.offsetTop+total*(i/N)+4,behavior:'smooth'})}
  $('up').onclick=function(){go(cur-1)};$('dn').onclick=function(){go(cur+1)};
  addEventListener('keydown',function(e){var r=wrap.getBoundingClientRect();if(r.top<=0&&r.bottom>innerHeight&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){if(e.key==='ArrowDown'&&cur<N-1){e.preventDefault();go(cur+1)}if(e.key==='ArrowUp'&&cur>0){e.preventDefault();go(cur-1)}}});
  show(0);onScroll();

  /* ---- contact bar + links ---- */
  $('barMail').textContent=CONFIG.email;$('mail').textContent=CONFIG.email;$('m2').textContent=CONFIG.email;
  $('barCopy').onclick=function(){copy(CONFIG.email,this,$('barMail'))};$('cm').onclick=function(){copy(CONFIG.email,this,$('mail'))};
  var SOC=[['Instagram',LINKS.instagram],['Modeling Account',LINKS.models],['IMDb',LINKS.imdb],['LinkedIn',LINKS.linkedin],['YouTube',LINKS.youtube],['TikTok',LINKS.tiktok]];
  var fd=$('find'),fs=$('fsoc');
  SOC.forEach(function(s){var ok=okUrl(s[1]);var a=ok?el('a',null,s[0]):el('span',null,s[0]+' (Soon)');if(ok){a.href=s[1];a.target='_blank';a.rel='noopener'}fd.appendChild(a);
    var li=el('li',ok?'':'off');if(ok){var b=el('a',null,s[0]);b.href=s[1];b.target='_blank';b.rel='noopener';li.appendChild(b)}else li.textContent=s[0]+' (Soon)';fs.appendChild(li)});
  var lk=el('a',null,'Link Page');lk.href='#links';lk.setAttribute('data-links','');fd.appendChild(lk);
  var imdb=$('imdbBtn');if(okUrl(LINKS.imdb)){imdb.href=LINKS.imdb}else{imdb.setAttribute('aria-disabled','true');imdb.textContent='IMDb Coming Soon';imdb.removeAttribute('target')}
  // link-in-bio overlay
  var lkEl=$('links'),list=$('lkList');
  function addLk(label,href,cls,inpage){var a;if(href){a=el('a',cls||'',label);a.href=href;if(!inpage){a.target='_blank';a.rel='noopener'}else a.onclick=function(){closeLinks()}}else{a=el('div','off',label+' (Soon)')}list.appendChild(a)}
  addLk('Book Me','#book','pri',true);addLk('Watch My Reel','#reel','',true);addLk('Gallery','#gallery','',true);addLk('Comp Card','#comp','',true);addLk('Work With Me','#ways','',true);addLk('Media Kit','#partner','',true);
  SOC.forEach(function(s){addLk(s[0],okUrl(s[1])?s[1]:'','',false)});
  var lkFrom=null;
  function openLinks(){lkFrom=document.activeElement;lkEl.hidden=false;setTimeout(function(){$('lkClose').focus()},0);document.body.style.overflow='hidden';try{history.replaceState(null,'','#links')}catch(e){}}
  function closeLinks(){lkEl.hidden=true;if(lkFrom&&lkFrom.focus)lkFrom.focus({preventScroll:true});document.body.style.overflow='';try{history.replaceState(null,'','#')}catch(e){}}
  $('lkClose').onclick=closeLinks;
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-links]');if(a){e.preventDefault();openLinks()}var p=e.target.closest&&e.target.closest('[data-pre]');if(p){$('ft').value=p.getAttribute('data-pre')}});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!lkEl.hidden)closeLinks()});
  if(location.hash==='#links')openLinks();addEventListener('hashchange',function(){if(location.hash==='#links')openLinks()});

  /* ---- logos / stats / parts ---- */
  $('fests').innerHTML=FESTIVALS.map(function(f){return '<li><small>Official Selection</small><b>'+esc(f)+'</b><span>2026</span></li>'}).join('');
  $('parts').innerHTML=PARTS.map(function(p){return '<span>'+esc(p)+'</span>'}).join('');
  $('repName').textContent=AGENCY.name;$('repMail').textContent=AGENCY.contact;

  /* ---- ways ---- */
  [].forEach.call(document.querySelectorAll('.btabs'),function(list){
    var tabs=[].slice.call(list.querySelectorAll('button'));
    function pick(i){tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;$(b.getAttribute('aria-controls')).hidden=k!==i})}
    tabs.forEach(function(b,i){b.onclick=function(){pick(i)};b.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=(i+d+tabs.length)%tabs.length;pick(n);tabs[n].focus();e.stopPropagation()}}});pick(0)});

  /* ---- credits ---- */
  var ct=$('ctabs'),cr=$('creds'),ckeys=Object.keys(CREDITS);
  function setCred(k){[].forEach.call(ct.children,function(b){b.setAttribute('aria-selected',b.textContent===k)});var d=CREDITS[k];
    cr.innerHTML='<div class="cr h"><span>'+d.h[0]+'</span><span>'+d.h[1]+'</span><span>'+d.h[2]+'</span><span>'+d.h[3]+'</span></div>'+d.rows.map(function(r){return '<div class="cr"><span class="y">'+esc(r[0])+'</span><b>'+esc(r[1])+'</b><span>'+esc(r[2])+'</span><span>'+esc(r[3])+'</span></div>'}).join('')}
  ckeys.forEach(function(k){var b=el('button',null,k);b.setAttribute('role','tab');b.onclick=function(){setCred(k)};ct.appendChild(b)});setCred(ckeys[0]);

  /* ---- comp card ---- */
  var cg=[['#ffb3d0','#ec4d93'],['#ffd0a8','#ff8fbd'],['#e0b9ff','#ff7eb0'],['#ffe27a','#ffa6c9']];
  $('ccMain').style.background='linear-gradient(160deg,'+cg[0][0]+','+cg[0][1]+')';
  $('ccRow').innerHTML=cg.slice(1).map(function(g){return '<div style="background:linear-gradient(160deg,'+g[0]+','+g[1]+')"></div>'}).join('');
  var ML=[['Height','height'],['Bust','bust'],['Waist','waist'],['Hips','hips'],['Dress','dress'],['Shoes','shoes'],['Hair','hair'],['Eyes','eyes']];
  $('meas').innerHTML=ML.map(function(m){return '<div><dt>'+m[0]+'</dt><dd>'+esc(COMP[m[1]]||'On Request')+'</dd></div>'}).join('');
  $('ccContact').textContent=CONFIG.email+'  ·  @smrit0pia  ·  @smritimodels';
  var flip=$('flip');function doFlip(){flip.classList.toggle('back')}flip.onclick=doFlip;$('flipBtn').onclick=doFlip;

  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cat]');if(!a)return;[].forEach.call($('gfilters').children,function(b){if(b.textContent===a.getAttribute('data-cat'))b.click()})});
  var rb=$('resumeBtn');if(MEDIA.resume){rb.href=MEDIA.resume;rb.target='_blank';rb.rel='noopener'}else{rb.setAttribute('aria-disabled','true');rb.textContent='Acting Resume Coming Soon'}

  /* ---- form ---- */
  $('form').addEventListener('submit',function(e){e.preventDefault();var v=function(i){return $(i).value.trim()};var bad=['fn','fe','fm'].filter(function(i){return !v(i)||!$(i).checkValidity()});['fn','fe','fm'].forEach(function(i){$(i).setAttribute('aria-invalid',bad.indexOf(i)>-1)});$('ferr').hidden=!bad.length;
    if(bad.length){$('ferr').textContent='Please add '+bad.map(function(i){return {fn:'your name',fe:'a valid email',fm:'the project details'}[i]}).join(', ')+'.';$('out').hidden=true;$(bad[0]).focus();return}
    var t='Hi Smriti,\n\nI\'m '+v('fn')+(v('fc')?' from '+v('fc'):'')+' ('+v('fe')+').\nEnquiry: '+$('ft').value+'\nTimeline: '+(v('fd')||'flexible')+'\nBudget: '+(v('fb')||'to discuss')+'\n\n'+v('fm');
    $('ot').textContent=t;$('omail').href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Enquiry for Smriti Awasthi')+'&body='+encodeURIComponent(t);$('out').hidden=false;$('cmsg').onclick=function(){copy(t,this,$('ot'))}});

  /* ---- showreel player ---- */
  (function(){
    var pv=$('pv'),pls=$('pls'),st={src:CONFIG.reelVideo,dur:12,t:0,playing:false},vid=null,last=0,tick=0;
    pls.innerHTML=REEL_CH.map(function(c){return '<div class="pl" style="background:linear-gradient(160deg,'+c.g[0]+','+c.g[1]+')"><div class="w script">'+esc(c.n)+'</div></div>'}).join('');
    $('ticks').innerHTML=REEL_CH.slice(1).map(function(c){return '<i class="tick" style="left:'+(c.f*100)+'%"></i>'}).join('');
    var chap=$('chap');chap.innerHTML='<h3>Chapters</h3>';
    REEL_CH.forEach(function(c,i){var b=el('button');b.innerHTML='<i style="background:linear-gradient(160deg,'+c.g[0]+','+c.g[1]+')"></i>'+esc(c.n)+'<small></small>';b.onclick=function(){seek(c.f);play(true)};chap.appendChild(b)});
    var ext=el('a','btn soft ext','Watch More on Instagram');ext.href=LINKS.instagram;ext.target='_blank';ext.rel='noopener';chap.appendChild(ext);
    function fmt(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
    function setSrc(src){st.src=src||'';if(vid){vid.remove();vid=null}
      if(st.src&&okUrl(st.src)){vid=document.createElement('video');vid.src=st.src;vid.playsInline=true;vid.preload='metadata';pv.insertBefore(vid,pv.firstChild);
        vid.onloadedmetadata=function(){st.dur=vid.duration||12;upd()};vid.ontimeupdate=function(){st.t=vid.currentTime;upd()};vid.onended=function(){st.playing=false;upd()};$('demo').hidden=true;$('pmu').hidden=false}
      else{$('demo').hidden=false;$('pmu').hidden=true}upd()}
    function play(on){if(on===undefined)on=!st.playing;
      if(vid){if(on){vid.play().then(function(){st.playing=true;upd()},function(){st.playing=false;upd()})}else{vid.pause();st.playing=false;upd()}}
      else{st.playing=on;if(on&&st.t>=st.dur-.05)st.t=0;last=performance.now();upd();if(on)loop()}}
    function loop(){cancelAnimationFrame(tick);tick=requestAnimationFrame(function(n){if(!st.playing||vid)return;st.t+=(n-last)/1000;last=n;if(st.t>=st.dur){st.t=st.dur;st.playing=false}upd();if(st.playing)loop()})}
    function seek(f){var t=Math.max(0,Math.min(1,f))*st.dur;if(vid)vid.currentTime=t;st.t=t;upd()}
    function upd(){var f=st.dur?st.t/st.dur:0;$('scrub').value=Math.round(f*1000);$('ptm').textContent=fmt(st.t)+' / '+fmt(st.dur);
      var ai=0;REEL_CH.forEach(function(c,i){if(f>=c.f-.0001)ai=i});
      [].forEach.call(pls.children,function(p,i){p.classList.toggle('on',i===ai&&!vid)});
      [].forEach.call(chap.querySelectorAll('button'),function(b,i){b.setAttribute('aria-current',i===ai);b.querySelector('small').textContent=fmt(REEL_CH[i].f*st.dur)});
      pv.classList.toggle('playing',st.playing);$('ppi').innerHTML=st.playing?'<rect x="2" y="1" width="3.5" height="12"/><rect x="8.5" y="1" width="3.5" height="12"/>':'<path d="M3 1l10 6-10 6z"/>';$('pp').setAttribute('aria-label',st.playing?'Pause':'Play')}
    $('pbig').onclick=function(){play(true)};$('pp').onclick=function(){play()};
    $('scrub').oninput=function(){seek(this.value/1000)};
    $('pmu').onclick=function(){if(vid)vid.muted=!vid.muted};
    $('pfs').onclick=function(){var f=pv.requestFullscreen||pv.webkitRequestFullscreen;try{var r=f&&f.call(pv);if(r&&r.catch)r.catch(function(){})}catch(e){}};
    pv.addEventListener('click',function(e){if(e.target===pv||e.target.classList.contains('pl')||e.target.classList.contains('w')||e.target===vid)play()});
    $('player').addEventListener('keydown',function(e){if(e.target.id==='scrub')return;if(e.key===' '){e.preventDefault();play()}if(e.key==='ArrowRight')seek((st.t+1)/st.dur);if(e.key==='ArrowLeft')seek((st.t-1)/st.dur)});
    setSrc(st.src);upd();
    window.__setReel=setSrc;
  })();

  /* ---- live gallery (db) ---- */
  var items=null,cat='All',isAdmin=false,gdb=null;
  var tr1=$('gtr1'),tr2=$('gtr2'),gf=$('gfilters'),CATS=['All','Acting','Modeling','Dance','Content','Collabs'];
  CATS.forEach(function(c,i){var b=el('button',null,c);b.setAttribute('aria-pressed',i===0);b.onclick=function(){cat=c;[].forEach.call(gf.children,function(x){x.setAttribute('aria-pressed',x===b)});render()};gf.appendChild(b)});
  function render(){tr1.textContent='';tr2.textContent='';var nodes=[];var src=(items&&items.length)?items:GALLERY.map(function(g,i){return {id:'s'+i,title:g.title,cat:g.cat,caption:g.caption,g:g.g}});
    src.filter(function(x){return cat==='All'||x.cat===cat}).forEach(function(x){
      if(x.acct){nodes.push(igCard(x));return}
      var t=el('button','gt');t.type='button';if(nodes.length%3===1)t.classList.add('sq');t.setAttribute('aria-expanded','false');
      if(x.img&&(okUrl(x.img)||/^gallery\/[\w-]+\.jpg$/.test(x.img)))t.dataset.bg=x.img;else{var g=x.g||['#ffb3d0','#ec4d93'];t.style.backgroundImage='linear-gradient(150deg,'+g[0]+','+g[1]+')'}
      t.setAttribute('aria-label',(x.title||'Gallery item')+'. Click to show details');
      var info=el('div','info');info.appendChild(el('b',null,x.title||''));info.appendChild(el('small',null,[x.cat,x.caption].filter(Boolean).join(' · ')));
      if(okUrl(x.link)){var a=el('a',null,'View Post');a.href=x.link;a.target='_blank';a.rel='noopener';a.onclick=function(e){e.stopPropagation()};info.appendChild(a)}
      t.appendChild(info);
      if(isAdmin&&items&&items.length&&gdb){var d=el('span','dx','×');d.dataset.id=x.id;d.setAttribute('role','button');d.setAttribute('aria-label','Remove from gallery');t.appendChild(d)}
      nodes.push(t)});
    var a=[],b=[];nodes.forEach(function(n,i){(i%2?b:a).push(n)});if(!b.length)b=a.map(function(n){return n.cloneNode(true)});
    rows[0].set(a);rows[1].set(b)}
  var avatar={};
  /* Each gallery row keeps only the cards on screen (plus a small buffer) in the page and recycles them,
     so the browser moves a strip about one screen wide instead of 30,000px of cards. */
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches,GAP=14,rows,raf=0,prevT=0;
  var thumbs=(window.devicePixelRatio||1)<=2.2;
  function wid(n){return (n.classList.contains('ig')?232:n.classList.contains('sq')?260:200)+GAP}
  function Row(tr,dir){
    var rail=tr.parentNode,list=[],head=0,shown=0,x=0,len=0,speed=0,R={near:false,rail:rail};
    function load(n){if(n.__done)return;var all=n.matches('[data-bg]')?[n]:[];[].push.apply(all,n.querySelectorAll('[data-bg]'));all.forEach(paint);n.__done=true}
    function at(i){return list[((i%list.length)+list.length)%list.length]}
    function push(){var n=at(head+shown);tr.appendChild(n);shown++;len+=wid(n);if(R.near)load(n)}
    function fill(){var need=rail.clientWidth+600;while(shown<list.length&&len+x<need)push();
      while(shown>1&&len-wid(tr.lastChild)+x>need){len-=wid(tr.lastChild);tr.removeChild(tr.lastChild);shown--}}
    function draw(){tr.style.transform='translate3d('+x+'px,0,0)'}
    function next(){var n=tr.firstChild,w=wid(n);tr.removeChild(n);shown--;len-=w;x+=w;head++;fill()}
    function prev(){head--;var n=at(head);if(n.parentNode===tr){len-=wid(n);shown--}tr.insertBefore(n,tr.firstChild);shown++;len+=wid(n);x-=wid(n);if(R.near)load(n)}
    R.set=function(arr){tr.textContent='';head=shown=x=len=0;list=arr.slice();draw();if(!arr.length)return;
      if(still){list.forEach(function(n){tr.appendChild(n)});shown=list.length;if(R.near)list.forEach(load);return}
      var min=Math.ceil(Math.max(screen.width,innerWidth)/214)+5;
      while(list.length<Math.max(8,min))arr.forEach(function(n){var c=n.cloneNode(true);c.__done=n.__done;list.push(c)});
      var total=0,base=arr.length*Math.max(1,Math.ceil(8/arr.length));for(var i=0;i<base;i++)total+=wid(arr[i%arr.length]);
      speed=total/Math.max(60,base*5);
      if(dir<0){x=-wid(list[0])}fill();draw()};
    R.step=function(dt){if(still||!list.length||rail.matches(':hover'))return;
      x-=dir*speed*dt;
      if(dir>0){while(shown>1&&-x>=wid(tr.firstChild))next()}else{while(x>0)prev()}
      fill();draw()};
    R.resize=function(){if(!still&&list.length){fill();draw()}};
    R.wake=function(){[].forEach.call(tr.children,load)};
    /* keyboard: bring the focused card into view and keep the next ones in the page so Tab keeps going */
    rail.addEventListener('focusin',function(e){if(still)return;var c=e.target.closest('.gt,.ig');if(!c||!c.matches(':focus-visible,:has(:focus-visible)'))return;rail.scrollLeft=0;
      var guard=list.length;while(guard--&&c!==tr.firstChild&&c.offsetLeft+x>rail.clientWidth*.5)next();
      x=Math.max(x,-c.offsetLeft+rail.clientWidth*.08);x=Math.min(x,0);fill();draw()});
    return R}
  rows=[Row(tr1,1),Row(tr2,-1)];
  function tick(t){raf=0;var dt=prevT?Math.min(.05,(t-prevT)/1000):0;prevT=t;
    var held=$('grails').classList.contains('hold')||$('grails').contains(document.activeElement)&&document.activeElement.matches(':focus-visible'),any=false;
    rows.forEach(function(r){if(r.near){any=true;if(!held)r.step(dt)}});
    if(any&&!still)raf=requestAnimationFrame(tick);else prevT=0}
  function run(){if(!raf&&!still){prevT=0;raf=requestAnimationFrame(tick)}}
  if(window.IntersectionObserver){var near=new IntersectionObserver(function(es){es.forEach(function(e){rows.forEach(function(r){if(r.rail===e.target){r.near=e.isIntersecting;if(r.near){r.wake();run()}}})})},{rootMargin:'600px 0px'});
    rows.forEach(function(r){near.observe(r.rail)})}else{rows.forEach(function(r){r.near=true});run()}
  addEventListener('resize',function(){rows.forEach(function(r){r.resize()})});
  function paint(n){var u=n.dataset.bg;if(thumbs)u=u.replace(/^gallery\/([\w-]+\.jpg)$/,'gallery/s/$1');
    n.style.backgroundImage=/^gallery\/s\//.test(u)?'url("'+u+'"),url("'+n.dataset.bg+'")':'url("'+u+'")'}
  function ico(d){var n='http://www.w3.org/2000/svg',v=document.createElementNS(n,'svg'),q=document.createElementNS(n,'path');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('aria-hidden','true');q.setAttribute('d',d);v.appendChild(q);return v}
  /* a post card in the style of the feed: who, picture, actions, caption, date */
  function igCard(x){
    var a=el('a','ig');a.href=x.link;a.target='_blank';a.rel='noopener';
    var h=el('span','ig-h'),av=el('span','ig-av');av.dataset.bg=avatar[x.acct]||x.img;h.appendChild(av);h.appendChild(el('b',null,x.acct));h.appendChild(el('i',null,'•••'));a.appendChild(h);
    var ph=el('span','ig-ph');ph.dataset.bg=x.img;if(x.reel)ph.appendChild(ico('M8 5v14l11-7z'));if(x.views)ph.appendChild(el('span','ig-v',x.views+' views'));a.appendChild(ph);
    var act=el('span','ig-act');
    act.appendChild(ico('M12 20s-8-4.9-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.100-8 11-8 11z'));
    act.appendChild(ico('M21 11.500a8.500 8.500 0 0 1-12.600 7.400L3 21l2.100-5.400A8.500 8.500 0 1 1 21 11.500z'));
    act.appendChild(ico('M22 3 11 14M22 3l-7 18-4-7-7-4z'));
    act.appendChild(ico('M6 3h12v18l-6-5-6 5z'));a.appendChild(act);
    var c=el('span','ig-c');if(x.cap){c.appendChild(el('b',null,x.acct+' '));c.appendChild(document.createTextNode(x.cap))}a.appendChild(c);
    a.appendChild(el('small',null,x.title));return a}
  $('grails').addEventListener('click',function(e){var dx=e.target.closest('.dx');if(dx){e.stopPropagation();if(gdb)gdb.doc('gallery/'+dx.dataset.id).delete().catch(function(){});return}
    if(e.target.closest('a'))return;var t=e.target.closest('.gt');if(!t)return;var open=!t.classList.contains('open');
    [].forEach.call(document.querySelectorAll('#grails .gt.open'),function(c){c.classList.remove('open');c.setAttribute('aria-expanded','false')});
    if(open){t.classList.add('open');t.setAttribute('aria-expanded','true')}$('grails').classList.toggle('hold',open)});
  render();
  function setLive(on,txt){$('live').classList.toggle('on',on);$('liveT').textContent=txt}
  if(window.fetch)fetch('gallery/posts.json').then(function(r){return r.ok?r.json():[]}).then(function(posts){
    if(!posts.length||(items&&items.length))return;
    items=posts.filter(function(p){return /^[\w-]+$/.test(p.code)}).map(function(p){return {id:p.code,cat:p.cat,acct:p.acct,cap:p.cap,views:p.views,reel:p.type==='reel',
      title:new Date(p.t).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}),img:'gallery/'+p.code+'.jpg',
      link:'https://www.instagram.com/'+(p.type==='reel'?'reel':'p')+'/'+p.code+'/'}});
    items.forEach(function(x){if(!avatar[x.acct]&&!x.reel)avatar[x.acct]=x.img});
    setLive(false,'From Instagram');$('gsub').textContent='Tap any post to open it on Instagram.';render()}).catch(function(){});
  (async function(){
    try{
      if(!window.claude||!claude.use)return;
      gdb=await claude.use('db');if(!gdb)return;
      var user=await claude.use('user');try{isAdmin=user?!!(await user.canEdit()):false}catch(e){}
      $('gform').hidden=!isAdmin;if(isAdmin)$('reelAdmin').hidden=false;
      var timer=setTimeout(function(){setLive(false,'Sample Tiles')},10000);
      gdb.collection('gallery').orderBy('ts','desc').limit(80).onSnapshot(function(s){clearTimeout(timer);
        items=s.docs.map(function(d){var o=Object.assign({},d.data());o.id=d.id;return o});
        if(items.length){setLive(true,'Live');$('gnote').textContent='Updates appear here in real time.'}else{setLive(true,'Live. Waiting for first post');$('gnote').textContent='Sample tiles until the first post is added.'}
        render()},function(){setLive(false,'Sample Tiles')});
      gdb.doc('site/reel').onSnapshot(function(d){var v=d.exists&&d.data();if(v&&v.src&&window.__setReel)window.__setReel(v.src)},function(){});
    }catch(e){}
  })();
  $('gform').addEventListener('submit',async function(e){e.preventDefault();if(!gdb)return;var msg=$('g-msg'),btn=$('g-go');btn.disabled=true;msg.textContent='Saving...';
    try{var img='',f=$('g-file').files[0];
      if(f){var assets=await claude.use('assets');if(!assets)throw new Error('Uploads are not available here.');var r=await assets.upload(f);img=r.url}
      var link=$('g-link').value.trim();if(link&&!okUrl(link))throw new Error('Link must start with https://');
      await gdb.collection('gallery').add({title:$('g-title').value.trim(),cat:$('g-cat').value,caption:$('g-cap').value.trim(),link:link,img:img,ts:Date.now()});
      this.reset();msg.textContent='Added.'}catch(err){msg.textContent=(err&&err.message)||'Could not save.'}btn.disabled=false});
  $('reelFile').addEventListener('change',async function(){var f=this.files[0];if(!f||!gdb)return;var m=$('reelMsg');m.textContent='Uploading...';
    try{var assets=await claude.use('assets');if(!assets)throw new Error('Uploads are not available here.');var r=await assets.upload(f);await gdb.doc('site/reel').set({src:r.url,ts:Date.now()});m.textContent='Reel updated.'}catch(err){m.textContent=(err&&err.message)||'Could not upload.'}});
})();

/* ===================== 3D: glossy candy charms ===================== */
function init3D(){
  if(!window.THREE)return;var T=THREE,canvas=document.getElementById('gl'),$=function(i){return document.getElementById(i)};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,renderer;
  try{renderer=new T.WebGLRenderer({canvas:canvas,alpha:true,antialias:true})}catch(e){return}
  var small=matchMedia('(max-width:760px)').matches;renderer.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.NoToneMapping;
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,100);cam.position.z=14;var FOVH=2*Math.tan(17.5*Math.PI/180)*14;
  var ec=document.createElement('canvas');ec.width=512;ec.height=256;var x=ec.getContext('2d');var gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#fff6fa');gr.addColorStop(.5,'#ffc9de');gr.addColorStop(1,'#e07aa8');x.fillStyle=gr;x.fillRect(0,0,512,256);
  x.fillStyle='#fff';[[50,40,120,64],[300,26,130,50],[430,110,70,84],[170,150,100,40],[250,100,40,90]].forEach(function(b){x.globalAlpha=.95;x.fillRect(b[0],b[1],b[2],b[3])});
  var et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;et.encoding=T.sRGBEncoding;scene.environment=new T.PMREMGenerator(renderer).fromEquirectangular(et).texture;
  scene.add(new T.AmbientLight(0xffffff,.5));var dl=new T.DirectionalLight(0xffffff,.75);dl.position.set(4,6,8);scene.add(dl);
  // hex colours are sRGB; convert them or the output pass brightens them into pastels
  function lin(c){return new T.Color(c).convertSRGBToLinear()}
  function mat(c,o){return new T.MeshPhysicalMaterial(Object.assign({color:lin(c),roughness:.16,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.55},o||{}))}
  function puff(s,d,bt,bs){var more=Math.min(bt*.7,d*.48);d-=more*2;bt+=more;bs*=1.35;var g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelSegments:10,curveSegments:32});g.center();return g}
  // dark keyline: a back-face shell pushed out along smoothed normals
  var LINE=new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:.045}},
    vertexShader:'attribute vec3 sn;uniform float w;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+sn*w,1.);}',
    fragmentShader:'void main(){gl_FragColor=vec4(.165,.035,.105,1.);}'});
  function smooth(geo){var p=geo.attributes.position,n=geo.attributes.normal,m={},k=[],i;
    for(i=0;i<p.count;i++){k[i]=p.getX(i).toFixed(3)+','+p.getY(i).toFixed(3)+','+p.getZ(i).toFixed(3);var v=m[k[i]]||(m[k[i]]=new T.Vector3());v.x+=n.getX(i);v.y+=n.getY(i);v.z+=n.getZ(i)}
    var a=new Float32Array(p.count*3);for(i=0;i<p.count;i++){var u=m[k[i]].clone().normalize();a[i*3]=u.x;a[i*3+1]=u.y;a[i*3+2]=u.z}
    geo.setAttribute('sn',new T.BufferAttribute(a,3))}
  function M(parent,geo,m,x,y,z,noline){var o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);parent.add(o);if(!noline){smooth(geo);o.add(new T.Mesh(geo,LINE))}return o}
  // text painted onto the object itself
  function label(parent,w,h,lines,x,y,z,color){var px=200,c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);var q=c.getContext('2d'),lh=c.height/lines.length;
    q.fillStyle=color||'#fff';q.textAlign='center';q.textBaseline='middle';
    lines.forEach(function(t,i){var f=lh*.74;q.font='italic 800 '+f+'px Fraunces,Georgia,serif';var tw=q.measureText(t).width;if(tw>c.width*.96){f*=c.width*.96/tw;q.font='italic 800 '+f+'px Fraunces,Georgia,serif'}q.lineJoin='round';q.lineWidth=f*.045;q.strokeStyle=q.fillStyle;q.strokeText(t,c.width/2,lh*(i+.54));q.fillText(t,c.width/2,lh*(i+.54))});
    var tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=4;
    var o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false}));o.position.set(x,y,z);parent.add(o);return o}
  function heart(){var s=new T.Shape();s.moveTo(0,-1);s.bezierCurveTo(-.2,-.75,-1.1,-.2,-1.1,.35);s.bezierCurveTo(-1.1,.9,-.55,1.1,-.05,.7);s.lineTo(0,.62);s.lineTo(.05,.7);s.bezierCurveTo(.55,1.1,1.1,.9,1.1,.35);s.bezierCurveTo(1.1,-.2,.2,-.75,0,-1);return s}
  function star(){var s=new T.Shape();for(var i=0;i<10;i++){var r=i%2?.55:1.15,a=Math.PI/2+i*Math.PI/5,px=Math.cos(a)*r,py=Math.sin(a)*r;i?s.lineTo(px,py):s.moveTo(px,py)}s.closePath();return s}
  function sparkle(){var s=new T.Shape(),R=1.25,r=.16;s.moveTo(0,R);s.quadraticCurveTo(r,r,R,0);s.quadraticCurveTo(r,-r,0,-R);s.quadraticCurveTo(-r,-r,-R,0);s.quadraticCurveTo(-r,r,0,R);return s}
  function rr(w,h,r){r=Math.min(r*1.7,w*.48,h*.48);var s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
  function circ(r){var s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2,false);return s}
  function tri(){var s=new T.Shape();s.moveTo(-.4,-.5);s.lineTo(.5,0);s.lineTo(-.4,.5);s.closePath();return s}
  var HOT=0xe8317f,DEEP=0xb5175f,INK=0x2a0a1b,CREAM=0xfffafc,BUTTER=0xffc21f;
  // mk(type,true) is the big stage version: it carries its own call to action and reacts via userData.act(hover,tap)
  function mk(type,cta){var g=new T.Group(),act=null;
    if(type==='heart')M(g,puff(heart(),.3,.22,.16),mat(HOT));
    if(type==='star')M(g,puff(star(),.22,.18,.12),mat(BUTTER));
    if(type==='clap'){M(g,puff(rr(2.5,1.55,.16),.36,.09,.07),mat(INK),0,-.35);
      var stripes=function(p,x0,y,z){for(var i=0;i<4;i++){var s=new T.Shape();s.moveTo(-.22,-.19);s.lineTo(.1,-.19);s.lineTo(.3,.19);s.lineTo(-.02,.19);s.closePath();M(p,new T.ShapeGeometry(s),mat(CREAM),x0+i*.62,y,z,true)}};
      M(g,puff(rr(2.5,.38,.08),.36,.07,.05),mat(INK),0,.68);stripes(g,-.97,.68,.26);
      var arm=new T.Group();arm.position.set(-1.28,.95,0);g.add(arm);M(arm,puff(rr(2.56,.38,.08),.36,.07,.05),mat(HOT),1.28,.21);stripes(arm,.31,.21,.26);arm.rotation.z=.2;
      if(cta){label(g,2.3,.62,['CAST ME \u2197'],0,-.17,.29);label(g,2.2,.26,['SCENE 1  \u00b7  TAKE 1'],0,-.82,.29,'#ff9cc6')}
      act=function(h,t){var shut=t>0&&t<.75;var want=shut?0:(h?.3:.2);arm.rotation.z+=(want-arm.rotation.z)*(shut?.55:.14)}}
    if(type==='camera'){M(g,puff(rr(.9,.4,.1),.34,.08,.06),mat(INK),-.55,1.08);M(g,puff(rr(.5,.2,.08),.3,.06,.05),mat(BUTTER),.75,1.04);
      M(g,puff(rr(2.7,1.95,.3),.5,.14,.1),mat(HOT),0,-.05);
      M(g,puff(circ(.6),.16,.07,.06),mat(CREAM),0,.3,.43,true);M(g,puff(circ(.42),.14,.06,.05),mat(INK),0,.3,.55,true);
      var gl=M(g,new T.SphereGeometry(.27,32,24),mat(0x7a1c4c,{roughness:.05,envMapIntensity:1.2}),0,.3,.66,true);gl.scale.z=.45;
      M(g,new T.SphereGeometry(.07,12,10),new T.MeshBasicMaterial({color:0xffffff}),-.09,.41,.79,true);
      M(g,puff(rr(.42,.27,.07),.1,.05,.04),mat(BUTTER),.98,.62,.42);
      M(g,puff(rr(2.4,.52,.2),.1,.05,.04),mat(INK),0,-.67,.41);
      var fl=new T.Mesh(new T.PlaneGeometry(4.6,4.6),new T.MeshBasicMaterial({map:glow('255,255,255',1),transparent:true,depthWrite:false,toneMapped:false}));fl.position.set(.98,.62,1.1);fl.visible=false;g.add(fl);
      if(cta)label(g,2.3,.42,['BOOK A SHOOT \u2197'],0,-.67,.525);
      act=function(h,t){gl.scale.x=gl.scale.y=1+(h?.14:0);var on=t>0&&t<.45;fl.visible=on;if(on)fl.material.opacity=Math.sin(t/.45*Math.PI)}}
    if(type==='mic'){var hd=new T.Group();hd.position.y=.85;g.add(hd);M(hd,new T.SphereGeometry(.68,40,30),mat(0x8a7480,{metalness:.75,roughness:.3,envMapIntensity:1}));
      [-.3,0,.3].forEach(function(y){var t=M(hd,new T.TorusGeometry(Math.sqrt(.69*.69-y*y),.035,10,48),mat(INK),0,y,0,true);t.rotation.x=Math.PI/2});
      M(g,new T.CylinderGeometry(.27,.2,1.2,32),mat(INK),0,-1.25);
      M(g,puff(rr(2.5,1.05,.18),.6,.08,.06),mat(HOT),0,-.33,.05);
      if(cta)label(g,2.35,.9,['BOOK ME','TO HOST \u2197'],0,-.33,.445);
      var rings=[0,1,2].map(function(){var r=new T.Mesh(new T.TorusGeometry(.8,.035,8,48),new T.MeshBasicMaterial({color:lin(DEEP),transparent:true,opacity:0,depthWrite:false}));r.position.y=.85;g.add(r);return r});
      act=function(h,t,now){var live=h||(t>0&&t<1);rings.forEach(function(r,i){var p=(now*.9+i/3)%1;r.scale.setScalar(1+p*.8);r.material.opacity=live?(1-p)*.8:0})}}
    if(type==='note'){var heads=[-1.15,.75].map(function(x){var n=M(g,new T.SphereGeometry(.46,32,24),mat(DEEP),x,-1.05);n.scale.set(1.15,.85,.75);n.rotation.z=.35;M(g,new T.BoxGeometry(.2,1.5,.2),mat(DEEP),x+.42,-.3);return n});
      M(g,puff(rr(2.75,1.1,.2),.3,.09,.07),mat(INK),.12,.75);
      if(cta)label(g,2.55,.95,['HIRE ME','TO DANCE \u2197'],.12,.75,.245);
      act=function(h,t,now){var live=h||(t>0&&t<1.2);heads.forEach(function(n,i){n.position.y=-1.05+(live?Math.abs(Math.sin(now*7+i*1.57))*.28:0)})}}
    if(type==='phone'){M(g,puff(rr(2.05,3.1,.34),.26,.09,.07),mat(INK));M(g,puff(rr(1.82,2.82,.24),.04,.02,.02),mat(HOT,{roughness:.4}),0,0,.25,true);
      var play=new T.Group();play.position.set(0,.55,.33);g.add(play);M(play,puff(circ(.4),.06,.03,.03),mat(CREAM),0,0,0,true);M(play,puff(tri(),.04,.02,.02),mat(HOT),.04,0,.08,true);play.children[1].scale.set(.45,.45,1);
      M(g,puff(rr(.6,.1,.05),.02,.01,.01),mat(INK),0,1.25,.3,true);
      if(cta)label(g,1.74,1.12,['MAKE','CONTENT','WITH ME \u2197'],0,-.62,.33);
      var hearts=[0,1,2].map(function(i){var h=M(g,puff(heart(),.1,.08,.06),mat(i%2?BUTTER:HOT),0,0,.6);h.visible=false;return h});
      act=function(h,t,now){play.scale.setScalar(1+(h?.15:0)+Math.sin(now*3)*.04);hearts.forEach(function(m,i){var p=(now*.7+i/3)%1,on=h||(t>0&&t<1.2);m.visible=on;if(on){m.position.set(1.15+Math.sin(p*6+i)*.18,-.6+p*2.4,.5);m.scale.setScalar(.24*(1-p*.5))}})}}
    if(type==='sparkle'){var tail=new T.Shape();tail.moveTo(-.55,.3);tail.lineTo(.2,.3);tail.lineTo(-.65,-.5);tail.closePath();M(g,puff(tail,.3,.08,.05),mat(DEEP),-.55,-1.12);
      M(g,puff(rr(2.9,1.95,.6),.34,.12,.09),mat(DEEP));
      if(cta){label(g,2.5,.8,['SAY HELLO'],0,.27,.3);label(g,2.4,.46,['Start a project \u2197'],0,-.45,.3,'#ffe27a')}
      var sp=M(g,puff(sparkle(),.1,.08,.06),mat(BUTTER),1.35,.98,.35);sp.scale.setScalar(.48);
      act=function(h,t,now){sp.rotation.z=(h||(t>0&&t<1))?now*5:Math.sin(now*1.5)*.25}}
    if(cta){var bits=[['heart',-1.62,1.15,.17,HOT],['sparkle',1.68,-.55,.2,BUTTER],['heart',-1.55,-1.25,.12,BUTTER],['sparkle',.35,1.72,.14,CREAM]].map(function(b,i){
        var m=M(g,puff(b[0]==='heart'?heart():sparkle(),.2,.16,.12),mat(b[4]),b[1],b[2],.2);m.scale.setScalar(b[3]);m.userData={y:b[2],s:b[3],i:i};return m}),own=act;
      act=function(h,t,now){if(own)own(h,t,now);bits.forEach(function(m){var u=m.userData;m.position.y=u.y+Math.sin(now*1.6+u.i*1.9)*.09;m.rotation.z=Math.sin(now*1.2+u.i)*.3;m.scale.setScalar(u.s*(1+(h?.3:0)+Math.sin(now*3+u.i*2)*.08))})}}
    g.userData.act=act;return g}
  function glow(rgb,a){var c=document.createElement('canvas');c.width=c.height=128;var q=c.getContext('2d'),gr=q.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba('+rgb+','+a+')');gr.addColorStop(1,'rgba('+rgb+',0)');q.fillStyle=gr;q.fillRect(0,0,128,128);return new T.CanvasTexture(c)}

  var built={};function charm(type){return built[type]||(built[type]=mk(type,true))}
  var idle=window.requestIdleCallback||function(f){setTimeout(f,300)};
  function warm(list){if(!list.length)return;idle(function(){charm(list[0]);warm(list.slice(1))})}
  /* wait for the script font so the words painted on the charms use it */
  (document.fonts?document.fonts.load('italic 800 100px Fraunces'):Promise.resolve()).then(function(){warm(['clap','camera','note','phone','mic','sparkle'])});
  var sc={g:new T.Group(),type:null,pending:null,t:1,phase:'in',bounce:0};scene.add(sc.g);
  function easeOut(x){return 1-Math.pow(1-x,3)}
  // keychain
  var key=new T.Group();scene.add(key);var chrome=function(){return mat(0xffe9f2,{metalness:.9,roughness:.16})};
  key.add(new T.Mesh(new T.TorusGeometry(.75,.1,24,64),chrome()));
  var chain=new T.Group();chain.position.y=-.75;key.add(chain);for(var i=0;i<4;i++){var lk=new T.Mesh(new T.TorusGeometry(.2,.05,16,32),chrome());lk.position.y=-.3-i*.32;lk.rotation.y=i%2?0:Math.PI/2;chain.add(lk)}
  var pends=[],ph=0;
  function pend(type,s,dx,dy,parent,py,text,href){var p=new T.Group();p.position.set(0,py,0);parent.add(p);var len=Math.hypot(dx,dy),rest=Math.atan2(dx,-dy);
    var cord=len-s*.9;var ln=new T.Mesh(new T.CylinderGeometry(.035,.035,cord,8),chrome());ln.position.y=-cord/2;p.add(ln);var c=mk(type);c.scale.setScalar(s);c.position.y=-len;p.add(c);
    var tag=document.createElement('a');tag.className='ktag';tag.href=href;tag.textContent=text+' \u2197';tag.hidden=true;document.body.appendChild(tag);
    var o={g:p,c:c,s:s,a:rest,v:0,sq:0,rest:rest,ph:ph++*1.1,tag:tag};pends.push(o);
    tag.addEventListener('click',function(){o.sq=1;o.v+=2.5});return o}
  pend('heart',1.05,0,-2.6,chain,-1.7,'Book Me','#book');pend('star',.6,2.6,-1.45,key,-.45,'Watch the Reel','#reel');pend('mic',.55,-2.35,-4.0,key,-.45,'Host','#book');pend('clap',.62,2.45,-4.0,key,-.45,'Cast Me','#book');pend('camera',.62,-2.5,-1.9,key,-.45,'Shoot','#book');

  var mx=0,my=0,tx=0,ty=0,lastY=scrollY,vel=0,vec=new T.Vector3();
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  addEventListener('pointerdown',function(e){
    pends.forEach(function(o){if(!key.visible)return;vec.setFromMatrixPosition(o.c.matrixWorld).project(cam);var px=(vec.x+1)/2*innerWidth,py=(1-vec.y)/2*innerHeight;if(Math.hypot(px-e.clientX,py-e.clientY)<110){o.v+=(Math.random()<.5?-1:1)*3.5;o.sq=1}});
    });
  var stage=$('stage'),pbtn=$('pbtn'),hit=document.createElement('a');hit.className='charm-hit';hit.href='#book';hit.hidden=true;stage.appendChild(hit);
  var hover=false,tapAt=-9,near={x:0,y:0};
  hit.addEventListener('pointerenter',function(){hover=true});hit.addEventListener('pointerleave',function(){hover=false});
  hit.addEventListener('focus',function(){hover=true});hit.addEventListener('blur',function(){hover=false});
  var KIND={clap:'Acting / casting',camera:'Modeling shoot',note:'Dance / choreography',phone:'Brand deal',mic:'Hosting / event'};
  hit.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();tapAt=clock.getElapsedTime();sc.bounce=1;
    var sel=$('ft'),want=KIND[sc.type];if(sel&&want)[].forEach.call(sel.options,function(o,i){if(o.text===want)sel.selectedIndex=i});
    setTimeout(function(){$('book').scrollIntoView({behavior:reduce?'auto':'smooth'})},reduce?0:520)});
  function resize(){renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
  function W(px,py){var u=FOVH/innerHeight;return[(px-innerWidth/2)*u,-(py-innerHeight/2)*u,u]}
  var clock=new T.Clock(),lastT=0,stg=$('stagewrap'),fr=$('frame'),ka=$('keyAnchor');
  function frame(){var t=clock.getElapsedTime(),dt=Math.min(.05,t-lastT);lastT=t;var k=reduce?0:1;
    vel+=(scrollY-lastY)*.0008;lastY=scrollY;vel*=.9;tx+=(mx-tx)*.05;ty+=(my-ty)*.05;
    // stage charm: gentle swap (shrink, swap, ease back); it doubles as the slide's button
    var sr=stg.getBoundingClientRect(),r=ka.getBoundingClientRect(),inStage=sr.bottom>0&&sr.top<innerHeight*.5;sc.g.visible=inStage&&!window.__stageHasMedia;
    var live=false;
    if(inStage){var want=window.__stageType;if(want&&want!==sc.type&&!sc.pending){sc.pending=want;sc.t=0;sc.phase='out';if(!sc.type){sc.phase='in';sc.g.add(charm(want));sc.type=want}}
      if(sc.pending){sc.t+=dt/(sc.phase==='out'?.18:.5);if(sc.phase==='out'&&sc.t>=1){while(sc.g.children.length)sc.g.remove(sc.g.children[0]);sc.g.add(charm(sc.pending));sc.type=sc.pending;sc.phase='in';sc.t=0}
        if(sc.phase==='in'&&sc.t>=1){sc.pending=null;sc.t=1}}
      var s=1;if(sc.pending){s=sc.phase==='out'?Math.max(0,1-easeOut(Math.min(1,sc.t))):easeOut(Math.min(1,sc.t))}
      sc.bounce=Math.max(0,sc.bounce-dt*2);s*=1+Math.sin(sc.bounce*Math.PI)*.12;sc.h=(sc.h||0)+((hover?1:0)-(sc.h||0))*.18;s*=1+sc.h*.07;
      var f=fr.getBoundingClientRect(),u=u0(),unit=Math.min(f.height*(small?.34:.35)/2.5,f.width*.74/3),p=W(f.left+f.width/2,f.top+f.height*(small?.52:.49));
      sc.g.position.set(p[0],p[1],1);sc.g.scale.setScalar(unit*u*s);
      sc.g.rotation.y=(.1+Math.sin(t*.7)*.14*(1-sc.h))*k+tx*.22;sc.g.rotation.x=ty*.14;sc.g.rotation.z=Math.sin(t*.9)*.025*k;
      var ch=sc.g.children[0];if(ch&&ch.userData.act)ch.userData.act(hover,t-tapAt,reduce?0:t);
      live=sc.g.visible&&!!ch;
      if(live){var b=stage.getBoundingClientRect(),hw=unit*3.1,hh=unit*3.3;var css='left:'+(f.left-b.left+f.width/2-hw/2)+'px;top:'+(f.top-b.top+f.height*(small?.52:.49)-hh/2)+'px;width:'+hw+'px;height:'+hh+'px';if(css!==hitCss)hit.style.cssText=hitCss=css;
        var name=pbtn.textContent.replace(/^\W+/,'');if(hit.getAttribute('aria-label')!==name)hit.setAttribute('aria-label',name)}}
    if(hit.hidden===live){hit.hidden=!live;if(!live)hitCss=''}stage.classList.toggle('has-charm',live);if(!live)hover=false;
    function u0(){return FOVH/innerHeight}
    // keychain: slow, soft swing
    var kv=r.bottom>-100&&r.top<innerHeight+100;key.visible=kv;
    if(kv){var kp=W(r.left+r.width/2,r.top+r.height*.11),ks=Math.max(.3,Math.min(r.height*u0()/8.3,r.width*u0()/7.8));key.position.set(kp[0],kp[1],0);key.scale.setScalar(ks);
      key.rotation.y=tx*.18*k+Math.sin(t*.4)*.05*k;key.rotation.z=Math.sin(t*.5)*.012*k;
      pends.forEach(function(o){var acc=-30*(o.a-o.rest-tx*.03*k)-4*o.v+vel*7*k+Math.sin(t*.7+o.ph)*.2*k;o.v+=acc*dt;o.a+=o.v*dt;o.g.rotation.z=o.a;
        o.sq=Math.max(0,o.sq-dt*2);var q=Math.sin(o.sq*Math.PI)*.18;o.c.scale.set(o.s*(1-q*.5),o.s*(1+q),o.s*(1-q*.5));o.c.rotation.z=-o.a*.85;o.c.rotation.y=Math.sin(t*.5+o.ph)*.25*k+tx*.25})}
    scene.updateMatrixWorld();
    pends.forEach(function(o){var on=kv;if(on){vec.setFromMatrixPosition(o.c.matrixWorld).project(cam);var x=(vec.x+1)/2*innerWidth,y=(1-vec.y)/2*innerHeight+key.scale.x/u0()*o.s*1.25;var tf='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translateX(-50%)';if(tf!==o.tf)o.tag.style.transform=o.tf=tf}if(o.tag.hidden===on)o.tag.hidden=!on});
    var seen=sc.g.visible||key.visible,now=performance.now(),busy=now-moved<900||!!sc.pending||sc.bounce>0||hover||t-tapAt<1.3;
    if((seen&&(busy||(tick^=1)))||seen!==was){renderer.render(scene,cam)}was=seen;if(seen!==shownGL){shownGL=seen;canvas.style.visibility=seen?'':'hidden'}requestAnimationFrame(frame)}
  var moved=performance.now(),tick=0,was=false,shownGL=true,hitCss='';['scroll','pointermove','pointerdown','resize'].forEach(function(n){addEventListener(n,function(){moved=performance.now()},{passive:true})});
  frame();
}
(function(){function can(){if(navigator.connection&&navigator.connection.saveData)return false;try{var gl=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true});if(!gl)return false;var d=gl.getExtension('WEBGL_debug_renderer_info');if(d&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(d.UNMASKED_RENDERER_WEBGL)))return false;var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();return true}catch(e){return false}}
  function load(){if(!can()){document.documentElement.classList.add('no3d');return}var t=document.createElement('script');t.src='vendor/three-r128.min.js';t.onload=init3D;document.head.appendChild(t)}
  function later(){setTimeout(load,200)}if(document.readyState==='complete')later();else addEventListener('load',later)})();

/* ===================== number flicker and count-up ===================== */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target,c=el.__cu;
    if(e.intersectionRatio>=.5&&!c.on){c.on=true;var id=++c.id,s=performance.now();el.classList.add('cu-run');(function step(t){if(id!==c.id)return;var p=Math.max(0,Math.min(1,(t-s)/1600));el.textContent=c.f+(p<1?(c.v*(1-Math.pow(1-p,3))).toFixed(c.d):c.v)+c.u;if(p<1)requestAnimationFrame(step);else el.classList.remove('cu-run')})(s)}
    else if(!e.isIntersecting){c.on=false;c.id++;el.classList.remove('cu-run');el.textContent=c.f+c.v+c.u}})},{threshold:[0,.5]});
  [].forEach.call(document.querySelectorAll('.cn'),function(el){var m=el.textContent.match(/^(\+?)(\d+(?:\.\d)?)(\D*)$/);if(!m)return;el.__cu={f:m[1],v:+m[2],d:m[2].indexOf('.')<0?0:1,u:m[3],id:0,on:false};el.setAttribute('aria-label',el.textContent);io.observe(el)});
})();

/* brand logos: one drifting row. A full set is always wider than the screen, so no brand shows twice at once */
(function(){var g=document.getElementById('logos');
if(!g||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var li=[].slice.call(g.children),box=document.createElement('div'),row=document.createElement('div'),ul=document.createElement('ul');
box.className='lrows';row.className='lrow';ul.className='logos ltrack';
for(var c=0;c<2;c++)li.forEach(function(x){var n=c?x.cloneNode(true):x,i=n.querySelector('img');if(c)n.setAttribute('aria-hidden','true');if(i)i.loading='eager';ul.appendChild(n)});
row.appendChild(ul);box.appendChild(row);g.replaceWith(box)})();

/* if a brand's logo cannot load, show its name */
[].forEach.call(document.querySelectorAll('.logos img'),function(i){function f(){var t=document.createElement('span');t.textContent=i.alt;i.parentNode.className='';i.replaceWith(t)}if(i.complete&&!i.naturalWidth&&i.getAttribute('loading')!=='lazy')f();else i.addEventListener('error',f)});

/* looping CSS animations rest while they are off screen */
(function(){if(!window.IntersectionObserver)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('zz',!e.isIntersecting)})},{rootMargin:'100px'});
  [].forEach.call(document.querySelectorAll('.road,.map,.onair,.lrows,.mname'),function(n){io.observe(n)});
})();

/* ---- header: mark the section on screen ---- */
(function(){
  var links=[].slice.call(document.querySelectorAll('.tabs-top a[href^="#"]:not([data-links])'));
  function mark(){var line=innerHeight*.4,hit=null;links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<=line)hit=a});
    links.forEach(function(a){a.classList.toggle('on',a===hit);if(a===hit)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
  addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
})();
