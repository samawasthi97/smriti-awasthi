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
var COMP={height:'',bust:'',waist:'',hips:'',shoes:'',hair:'',eyes:'',dress:''};
var SLIDES=[
 {w:'Cast',type:'clap',m:'castMain',cap:'Slimbo scene',g:['#ffc2d9','#ff8fbd'],text:'Need a lead who carries a scene?',btn:'Cast me',cards:[
   {s:'sA',k:'img',m:'hinge',g:['#ffd0e1','#ff9cc3'],tag:'Hinge spec ad'},
   {s:'sB',k:'list',p:'Short films',h:'2026 selections',items:['Oak Cliff Film Festival','Summer League Film Festival','Texas Horror Cult','Cine Vista Oasis Film Awards','Athens International Art Film Festival','Reale Film Festival']},
   {s:'sC',k:'social',p:'Instagram',links:[['@smrit0pia','https://www.instagram.com/smrit0pia/'],['@smritimodels','https://www.instagram.com/smritimodels/']]},
   {s:'sD',k:'img',m:'toyotaBts',g:['#ffb3d0','#ec4d93'],tag:'Behind the scenes, Toyota USA'}]},
 {w:'Shoot',type:'camera',m:'dior',cap:'Dior shoot',g:['#ffd6c2','#ff9cc3'],text:'Planning a campaign that needs a face?',btn:'Book a shoot',cards:[
   {s:'sA',k:'img',m:'taxi',g:['#ffe3a8','#ffa6c9'],tag:'Editorial',href:'#gallery',cat:'Modeling'},
   {s:'sB',k:'img',m:'toyotaLook',g:['#ffc2d9','#f06ba4'],tag:'Commercial, Toyota'},
   {s:'sC',k:'img',g:['#e9c8ff','#ff8fbd'],tag:'Runway'},
   {s:'sD',k:'list',p:'Campaign reach',h:'All commercial platforms',items:['7M followers','30M views']}]},
 {w:'Dance',type:'note',m:'danceReel',cap:'Dance reel',g:['#e9c8ff','#ff9cc3'],text:'Want movement that holds the room?',btn:'Hire me to dance',cards:[
   {s:'sA',k:'link',p:'Dance',h:'Reel and gallery',href:'#gallery',cat:'Dance'},
   {s:'sB',k:'list',p:'Dance',h:'Styles',items:['Kathak','K-pop','Bollywood','Line dancing','Salsa','Ballroom','Bhangra']},
   {s:'sC',k:'img',g:['#ffd9b8','#ff8fbd'],tag:'Rehearsal'}]},
 {w:'Create',type:'phone',m:'grwm',cap:'Sport shoot GRWM',g:['#ffd0e1','#ff7eb0'],text:'Looking for content that feels real?',btn:'Make content together',cards:[
   {s:'sA',k:'img',m:'grwm',g:['#ffe27a','#ffa6c9'],tag:'GRWM'},
   {s:'sB',k:'list',p:'Creator',h:'Partnerships',items:['HEB','Toyota','LMNT','Safely','True TX BBQ','CowboyXCapital','Joe Leo Tex Mex','Bowl and Barrel','The Rustic','Sweet Dreams Media']},
   {s:'sC',k:'img',g:['#ffc2d9','#f06ba4'],tag:'Brand reel'},
   {s:'sD',k:'list',p:'Statistics',h:'Across all commercial platforms',items:['7M followers','30M views','+700 net followers in one day','Women: 64.8%','Men: 35.2%','Ages 18-34: 67%','10 countries']}]},
 {w:'Host',type:'mic',m:'wedding',cap:"Hosting CC's wedding",g:['#ffdcc8','#ff8fbd'],text:'Hosting an event or launch?',btn:'Book me to host',cards:[
   {s:'sB',k:'list',p:'Hosting',h:'Statistics of hosting',items:['25 Murder Mysteries','3 Birthdays','1 Wedding']},
   {s:'sC',k:'note',h:'Live, on camera, on brand',p:'Events',who:''},
   {s:'sD',k:'img',m:'mystery',g:['#e9c8ff','#ec4d93'],tag:'Murder mystery'}]},
 {w:'Hello',type:'sparkle',m:'headshot',cap:'Headshot',g:['#fff0a8','#ff9cc3'],text:'Not sure yet? Say hello.',btn:'Start a project',cards:[
   {s:'sB',k:'note',h:'Replies within a few days',p:'Bookings',who:''},
   {s:'sC',k:'img',g:['#ffd0e1','#ff8fbd'],tag:'Portrait'},
   {s:'sD',k:'img',m:'blackShot',g:['#3a2a33','#0d070a'],tag:'Headshot'}]}
];
// Fallback tiles shown until live items exist. Live items live in the page database.
var GALLERY=[
 {title:'Spring lookbook',cat:'Modeling',caption:'Editorial shoot',g:['#ff9cc3','#ec4d93']},{title:'Short film lead',cat:'Acting',caption:'Still from set',g:['#ffb3d0','#f06ba4']},
 {title:'Kathak fusion',cat:'Dance',caption:'Stage performance',g:['#e9c8ff','#ff7eb0']},{title:'Beauty launch',cat:'Content',caption:'Reel series',g:['#ffe27a','#ec5c9a']},
 {title:'Runway weekend',cat:'Modeling',caption:'Designer showcase',g:['#ffbcd5','#ff6fa5']},{title:'Ad film',cat:'Acting',caption:'30-second spot',g:['#ffd0b8','#f06ba4']},
 {title:'Sangeet set',cat:'Dance',caption:'Choreography',g:['#ffb0cd','#ec4d93']},{title:'Day in my life',cat:'Content',caption:'Creator vlog',g:['#ffc2d8','#ff7eb0']},
 {title:'Brand collab',cat:'Collabs',caption:'Paid partnership',g:['#ffd9a8','#ff8fbd']},{title:'GRWM',cat:'Content',caption:'Get ready with me',g:['#ffc9de','#ec4d93']}];
var REEL_CH=[{f:0,n:'Acting',g:['#ff8fbd','#ec4d93']},{f:.25,n:'Modeling',g:['#ffd0a8','#ff8fbd']},{f:.5,n:'Dance',g:['#e0b9ff','#ff7eb0']},{f:.75,n:'Content',g:['#ffe27a','#ffa6c9']}];
var STEPS=[['1','Brief','Day one','Send the idea, dates and where it will run.','Confirm fit and availability.'],['2','Quote and terms','Within a few days','Approve scope, usage and rates.','Send a clear written quote.'],['3','Prep','Before the shoot','Share references and wardrobe notes.','Learn lines, rehearse, approve looks.'],['4','Shoot','On the day','Direct the set.','Arrive prepared and on time.'],['5','Deliver','After wrap','Receive approvals and files.','Post or hand over as agreed.']];
var STATS=[['7M','Followers, all platforms'],['30M','Views'],['67%','Audience aged 18 to 34'],['10','Countries reached']];
var PARTS=['Fashion','Beauty','Jewellery','Lifestyle','Travel','Music'];
var LOGOS=['HEB','Toyota','LMNT','Safely','True TX BBQ','CowboyXCapital','Joe Leo Tex Mex','Bowl and Barrel','The Rustic','Sweet Dreams Media'];
var FESTIVALS=['Oak Cliff Film Festival','Summer League Film Festival','Texas Horror Cult','Cine Vista Oasis Film Awards','Athens International Art Film Festival','Reale Film Festival'];
var WAYS=[['Book a shoot','Campaigns, lookbooks, brand films and runway. Usage and licensing are agreed up front.','Start a booking','Modeling shoot',['#ffb3d0','#ec4d93']],['Collaborate','Creator partnerships across Instagram and short video. I handle concept, shoot and posting.','Pitch a collab','Brand deal',['#ffe27a','#ff8fbd']],['Cast me','Self-tapes, audition requests and representation enquiries for film, series and theatre.','Send a casting call','Acting / casting',['#e9c8ff','#ff7eb0']]];
var CREDITS={
 'Film and TV':{h:['Year','Title','Role','Production'],rows:[['2026','Feature film title','Supporting role','Production house'],['2025','Series title (S1)','Recurring','Network or platform'],['2025','Short film title','Lead','Studio'],['2024','Web series title','Guest','Platform']]},
 'Campaigns':{h:['Year','Campaign','Role','Brand'],rows:[['2026','Campaign title','Face of campaign','Lifestyle brand'],['2025','Beauty launch','Creator partner','Skincare label'],['2025','Festive collection','Model','Fashion label'],['2024','Product film','Lead','Consumer brand']]},
 'Shows and stage':{h:['Year','Show','Role','Venue'],rows:[['2026','Fashion week show','Runway model','Designer label'],['2025','Dance showcase','Performer','Theatre or festival'],['2025','Live event','Host','Venue name'],['2024','Stage production','Ensemble','Theatre company']]}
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
  function cardHTML(c){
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
  var SOC=[['Instagram',LINKS.instagram],['Modeling account',LINKS.models],['IMDb',LINKS.imdb],['LinkedIn',LINKS.linkedin],['YouTube',LINKS.youtube],['TikTok',LINKS.tiktok]];
  var fd=$('find'),fs=$('fsoc');
  SOC.forEach(function(s){var ok=okUrl(s[1]);var a=ok?el('a',null,s[0]):el('span',null,s[0]+' (soon)');if(ok){a.href=s[1];a.target='_blank';a.rel='noopener'}fd.appendChild(a);
    var li=el('li',ok?'':'off');if(ok){var b=el('a',null,s[0]);b.href=s[1];b.target='_blank';b.rel='noopener';li.appendChild(b)}else li.textContent=s[0]+' (soon)';fs.appendChild(li)});
  var lk=el('a',null,'Link page');lk.href='#links';lk.setAttribute('data-links','');fd.appendChild(lk);
  var imdb=$('imdbBtn');if(okUrl(LINKS.imdb)){imdb.href=LINKS.imdb}else{imdb.setAttribute('aria-disabled','true');imdb.textContent='IMDb coming soon';imdb.removeAttribute('target')}
  // link-in-bio overlay
  var lkEl=$('links'),list=$('lkList');
  function addLk(label,href,cls,inpage){var a;if(href){a=el('a',cls||'',label);a.href=href;if(!inpage){a.target='_blank';a.rel='noopener'}else a.onclick=function(){closeLinks()}}else{a=el('div','off',label+' (soon)')}list.appendChild(a)}
  addLk('Book me','#book','pri',true);addLk('Watch my reel','#reel','',true);addLk('Gallery','#gallery','',true);addLk('Comp card','#comp','',true);addLk('Work with me','#ways','',true);addLk('Brand deals and sponsorships','#partner','',true);
  SOC.forEach(function(s){addLk(s[0],okUrl(s[1])?s[1]:'','',false)});
  function openLinks(){lkEl.hidden=false;document.body.style.overflow='hidden';try{history.replaceState(null,'','#links')}catch(e){}}
  function closeLinks(){lkEl.hidden=true;document.body.style.overflow='';try{history.replaceState(null,'','#')}catch(e){}}
  $('lkClose').onclick=closeLinks;
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-links]');if(a){e.preventDefault();openLinks()}var p=e.target.closest&&e.target.closest('[data-pre]');if(p){$('ft').value=p.getAttribute('data-pre')}});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!lkEl.hidden)closeLinks()});
  if(location.hash==='#links')openLinks();addEventListener('hashchange',function(){if(location.hash==='#links')openLinks()});

  /* ---- logos / stats / parts ---- */
  $('logos').innerHTML=LOGOS.map(function(l,i){return '<span style="'+['font-weight:700;letter-spacing:.2em;font-size:18px','font-family:var(--script);font-style:italic;font-weight:800;font-size:28px','font-weight:300;font-size:28px;letter-spacing:-.04em','font-weight:700;font-size:22px;letter-spacing:-.05em'][i%4]+'">'+esc(l)+'</span>'}).join('');
  $('stats').innerHTML=STATS.map(function(s){return '<div class="stat"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>'}).join('');
  $('sstrip').innerHTML=STATS.map(function(s){return '<div class="ss"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>'}).join('');
  $('fests').innerHTML=FESTIVALS.map(function(f){return '<li><span>2026</span>'+esc(f)+'</li>'}).join('');
  $('parts').innerHTML=PARTS.map(function(p){return '<span>'+esc(p)+'</span>'}).join('');
  $('steps').innerHTML=STEPS.map(function(s){return '<div class="step"><div class="n">'+s[0]+'</div><span class="when">'+esc(s[2])+'</span><h3>'+esc(s[1])+'</h3><p><b>You:</b> '+esc(s[3])+'</p><p><b>Me:</b> '+esc(s[4])+'</p></div>'}).join('');
  $('repName').textContent=AGENCY.name;$('repMail').textContent=AGENCY.contact;

  /* ---- ways ---- */
  var tb=$('tabs'),tp=$('tabpanel');
  function setWay(i){[].forEach.call(tb.children,function(b,k){b.setAttribute('aria-selected',k===i)});var w=WAYS[i];tp.innerHTML='<div class="art" style="background:linear-gradient(150deg,'+w[4][0]+','+w[4][1]+')"></div><div><h3>'+esc(w[0])+'</h3><p>'+esc(w[1])+'</p><a class="btn pink" href="#book" data-pre="'+esc(w[3])+'">'+esc(w[2])+' &rarr;</a></div>'}
  WAYS.forEach(function(w,i){var b=el('button',null,['Book me','Collaborate','Cast me'][i]);b.setAttribute('role','tab');b.onclick=function(){setWay(i)};tb.appendChild(b)});setWay(0);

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
  $('meas').innerHTML=ML.map(function(m){return '<div><dt>'+m[0]+'</dt><dd>'+esc(COMP[m[1]]||'On request')+'</dd></div>'}).join('');
  $('ccContact').textContent=CONFIG.email+'  ·  @smrit0pia  ·  @smritimodels';
  var flip=$('flip');function doFlip(){flip.classList.toggle('back')}flip.onclick=doFlip;$('flipBtn').onclick=doFlip;

  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cat]');if(!a)return;[].forEach.call($('gfilters').children,function(b){if(b.textContent===a.getAttribute('data-cat'))b.click()})});
  var rb=$('resumeBtn');if(MEDIA.resume){rb.href=MEDIA.resume;rb.target='_blank';rb.rel='noopener'}else{rb.setAttribute('aria-disabled','true');rb.textContent='Acting resume coming soon'}

  /* ---- form ---- */
  $('form').addEventListener('submit',function(e){e.preventDefault();var v=function(i){return $(i).value.trim()};var miss=['fn','fe','fm'].filter(function(i){return !v(i)});if(miss.length){$(miss[0]).focus();return}
    var t='Hi Smriti,\n\nI\'m '+v('fn')+(v('fc')?' from '+v('fc'):'')+' ('+v('fe')+').\nEnquiry: '+$('ft').value+'\nTimeline: '+(v('fd')||'flexible')+'\nBudget: '+(v('fb')||'to discuss')+'\n\n'+v('fm');
    $('ot').textContent=t;$('omail').href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Enquiry for Smriti Awasthi')+'&body='+encodeURIComponent(t);$('out').hidden=false;$('cmsg').onclick=function(){copy(t,this,$('ot'))}});

  /* ---- showreel player ---- */
  (function(){
    var pv=$('pv'),pls=$('pls'),st={src:CONFIG.reelVideo,dur:12,t:0,playing:false},vid=null,last=0,tick=0;
    pls.innerHTML=REEL_CH.map(function(c){return '<div class="pl" style="background:linear-gradient(160deg,'+c.g[0]+','+c.g[1]+')"><div class="w script">'+esc(c.n)+'</div></div>'}).join('');
    $('ticks').innerHTML=REEL_CH.slice(1).map(function(c){return '<i class="tick" style="left:'+(c.f*100)+'%"></i>'}).join('');
    var chap=$('chap');chap.innerHTML='<h3>Chapters</h3>';
    REEL_CH.forEach(function(c,i){var b=el('button');b.innerHTML='<i style="background:linear-gradient(160deg,'+c.g[0]+','+c.g[1]+')"></i>'+esc(c.n)+'<small></small>';b.onclick=function(){seek(c.f);play(true)};chap.appendChild(b)});
    var ext=el('a','btn soft ext','Watch more on Instagram');ext.href=LINKS.instagram;ext.target='_blank';ext.rel='noopener';chap.appendChild(ext);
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
      var t=el('button','gt');t.type='button';if(nodes.length%3===1)t.classList.add('sq');t.setAttribute('aria-expanded','false');
      if(x.img&&okUrl(x.img))t.style.backgroundImage='url("'+x.img+'")';else{var g=x.g||['#ffb3d0','#ec4d93'];t.style.backgroundImage='linear-gradient(150deg,'+g[0]+','+g[1]+')'}
      t.setAttribute('aria-label',(x.title||'Gallery item')+'. Click to show details');
      var info=el('div','info');info.appendChild(el('b',null,x.title||''));info.appendChild(el('small',null,[x.cat,x.caption].filter(Boolean).join(' · ')));
      if(okUrl(x.link)){var a=el('a',null,'View post');a.href=x.link;a.target='_blank';a.rel='noopener';a.onclick=function(e){e.stopPropagation()};info.appendChild(a)}
      t.appendChild(info);
      if(isAdmin&&items&&items.length&&gdb){var d=el('span','dx','×');d.dataset.id=x.id;d.setAttribute('role','button');d.setAttribute('aria-label','Remove from gallery');t.appendChild(d)}
      nodes.push(t)});
    function row(tr,arr){if(!arr.length)return;var base=[],reps=Math.max(1,Math.ceil(8/arr.length));for(var r=0;r<reps;r++)arr.forEach(function(n){base.push(r?n.cloneNode(true):n)});
      base.forEach(function(n){tr.appendChild(n)});base.forEach(function(n){var c=n.cloneNode(true);c.setAttribute('aria-hidden','true');c.tabIndex=-1;tr.appendChild(c)})}
    var a=[],b=[];nodes.forEach(function(n,i){(i%2?b:a).push(n)});if(!b.length)b=a.map(function(n){return n.cloneNode(true)});row(tr1,a);row(tr2,b)}
  $('grails').addEventListener('click',function(e){var dx=e.target.closest('.dx');if(dx){e.stopPropagation();if(gdb)gdb.doc('gallery/'+dx.dataset.id).delete().catch(function(){});return}
    if(e.target.closest('a'))return;var t=e.target.closest('.gt');if(!t)return;var open=!t.classList.contains('open');
    [].forEach.call(document.querySelectorAll('#grails .gt.open'),function(c){c.classList.remove('open');c.setAttribute('aria-expanded','false')});
    if(open){t.classList.add('open');t.setAttribute('aria-expanded','true')}$('grails').classList.toggle('hold',open)});
  render();
  function setLive(on,txt){$('live').classList.toggle('on',on);$('liveT').textContent=txt}
  (async function(){
    try{
      if(!window.claude||!claude.use)return;
      gdb=await claude.use('db');if(!gdb)return;
      var user=await claude.use('user');try{isAdmin=user?!!(await user.canEdit()):false}catch(e){}
      $('gform').hidden=!isAdmin;if(isAdmin)$('reelAdmin').hidden=false;
      var timer=setTimeout(function(){setLive(false,'Sample tiles')},10000);
      gdb.collection('gallery').orderBy('ts','desc').limit(80).onSnapshot(function(s){clearTimeout(timer);
        items=s.docs.map(function(d){var o=Object.assign({},d.data());o.id=d.id;return o});
        if(items.length){setLive(true,'Live');$('gnote').textContent='Updates appear here in real time.'}else{setLive(true,'Live. Waiting for first post');$('gnote').textContent='Sample tiles until the first post is added.'}
        render()},function(){setLive(false,'Sample tiles')});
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
  var small=matchMedia('(max-width:760px)').matches;renderer.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,100);cam.position.z=14;var FOVH=2*Math.tan(17.5*Math.PI/180)*14;
  var ec=document.createElement('canvas');ec.width=512;ec.height=256;var x=ec.getContext('2d');var gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#fff6fa');gr.addColorStop(.5,'#ffc9de');gr.addColorStop(1,'#e07aa8');x.fillStyle=gr;x.fillRect(0,0,512,256);
  x.fillStyle='#fff';[[50,40,120,64],[300,26,130,50],[430,110,70,84],[170,150,100,40],[250,100,40,90]].forEach(function(b){x.globalAlpha=.95;x.fillRect(b[0],b[1],b[2],b[3])});
  var et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;et.encoding=T.sRGBEncoding;scene.environment=new T.PMREMGenerator(renderer).fromEquirectangular(et).texture;
  scene.add(new T.AmbientLight(0xffffff,.55));var dl=new T.DirectionalLight(0xffffff,1.1);dl.position.set(4,6,8);scene.add(dl);
  function mat(c,o){return new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3},o||{}))}
  // tighter bevels than before so each object reads as what it is
  function puff(s,d,bt,bs){var g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelSegments:10,curveSegments:32});g.center();return g}
  function heart(){var s=new T.Shape();s.moveTo(0,-1);s.bezierCurveTo(-.2,-.75,-1.1,-.2,-1.1,.35);s.bezierCurveTo(-1.1,.9,-.55,1.1,-.05,.7);s.lineTo(0,.62);s.lineTo(.05,.7);s.bezierCurveTo(.55,1.1,1.1,.9,1.1,.35);s.bezierCurveTo(1.1,-.2,.2,-.75,0,-1);return s}
  function star(){var s=new T.Shape();for(var i=0;i<10;i++){var r=i%2?.55:1.15,a=Math.PI/2+i*Math.PI/5,px=Math.cos(a)*r,py=Math.sin(a)*r;i?s.lineTo(px,py):s.moveTo(px,py)}s.closePath();return s}
  function sparkle(){var s=new T.Shape(),R=1.25,r=.16;s.moveTo(0,R);s.quadraticCurveTo(r,r,R,0);s.quadraticCurveTo(r,-r,0,-R);s.quadraticCurveTo(-r,-r,-R,0);s.quadraticCurveTo(-r,r,0,R);return s}
  function rr(w,h,r){var s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
  function circ(r){var s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2,false);return s}
  function tri(){var s=new T.Shape();s.moveTo(-.4,-.5);s.lineTo(.5,0);s.lineTo(-.4,.5);s.closePath();return s}
  var PINK=0xff6fa5,DEEP=0xec4d93,CREAM=0xfff1f6,BUTTER=0xffe27a,INK=0x3a1426;
  function mk(type){var g=new T.Group();
    if(type==='heart')g.add(new T.Mesh(puff(heart(),.3,.28,.24),mat(DEEP)));
    if(type==='star')g.add(new T.Mesh(puff(star(),.22,.24,.2),mat(BUTTER)));
    if(type==='sparkle')g.add(new T.Mesh(puff(sparkle(),.18,.2,.16),mat(CREAM)));
    if(type==='camera'){g.add(new T.Mesh(puff(rr(2.2,1.5,.3),.5,.3,.24),mat(PINK)));var l=new T.Mesh(puff(circ(.5),.3,.2,.16),mat(CREAM));l.position.z=.5;g.add(l);var gl=new T.Mesh(new T.SphereGeometry(.34,32,24),mat(0x5a1f3d,{roughness:.05}));gl.position.z=.85;gl.scale.z=.6;g.add(gl);var fl=new T.Mesh(puff(rr(.5,.3,.1),.2,.1,.08),mat(BUTTER));fl.position.set(.7,.7,.4);g.add(fl)}
    if(type==='clap'){var bd=new T.Mesh(puff(rr(2.1,1.3,.2),.4,.26,.2),mat(CREAM));bd.position.y=-.3;g.add(bd);var tp=new T.Group();tp.position.set(-.05,.6,.05);tp.rotation.z=.16;g.add(tp);
      tp.add(new T.Mesh(puff(rr(2.1,.45,.12),.4,.2,.14),mat(INK)));for(var i=0;i<4;i++){var sp=new T.Mesh(new T.BoxGeometry(.3,.5,.12),mat(CREAM));sp.position.set(-.75+i*.5,0,.38);sp.rotation.z=-.5;tp.add(sp)}
      var ln=new T.Mesh(new T.BoxGeometry(1.5,.06,.1),mat(DEEP));ln.position.set(0,-.35,.35);g.add(ln)}
    if(type==='mic'){var h=new T.Mesh(new T.SphereGeometry(.7,40,30),mat(PINK));h.position.y=.55;g.add(h);var gr2=new T.Mesh(new T.TorusGeometry(.7,.09,16,48),mat(CREAM));gr2.position.y=.55;gr2.rotation.x=Math.PI/2;g.add(gr2);var st=new T.Mesh(new T.CylinderGeometry(.3,.4,1.7,32),mat(CREAM));st.position.y=-.6;g.add(st);var cap=new T.Mesh(new T.SphereGeometry(.4,24,16),mat(CREAM));cap.position.y=-1.45;g.add(cap)}
    if(type==='note'){var hd=new T.Mesh(new T.SphereGeometry(.55,32,24),mat(DEEP));hd.scale.set(1.15,.85,.8);hd.position.set(-.4,-.8,0);g.add(hd);var sm=new T.Mesh(new T.CylinderGeometry(.13,.13,2.1,16),mat(DEEP));sm.position.set(.12,.3,0);g.add(sm);var fs=new T.Shape();fs.moveTo(0,0);fs.bezierCurveTo(.8,-.1,1.1,-.6,.9,-1.1);fs.bezierCurveTo(.8,-.6,.4,-.5,0,-.55);fs.closePath();var fl2=new T.Mesh(puff(fs,.08,.1,.08),mat(DEEP));fl2.position.set(.55,1.1,0);g.add(fl2)}
    if(type==='phone'){g.add(new T.Mesh(puff(rr(1.5,2.6,.3),.3,.2,.16),mat(INK)));var sc2=new T.Mesh(puff(rr(1.25,2.3,.22),.06,.04,.04),mat(0xffb3d0,{roughness:.3}));sc2.position.z=.4;g.add(sc2);var pl=new T.Mesh(puff(tri(),.06,.06,.05),mat(0xffffff));pl.position.z=.58;g.add(pl)}
    return g}

  var sc={g:new T.Group(),type:null,pending:null,t:1,phase:'in',bounce:0};scene.add(sc.g);
  function easeOut(x){return 1-Math.pow(1-x,3)}
  // keychain
  var key=new T.Group();scene.add(key);var chrome=function(){return mat(0xffe9f2,{metalness:.9,roughness:.16})};
  key.add(new T.Mesh(new T.TorusGeometry(.75,.1,24,64),chrome()));
  var chain=new T.Group();chain.position.y=-.75;key.add(chain);for(var i=0;i<4;i++){var lk=new T.Mesh(new T.TorusGeometry(.2,.05,16,32),chrome());lk.position.y=-.3-i*.32;lk.rotation.y=i%2?0:Math.PI/2;chain.add(lk)}
  var pends=[],ph=0;
  function pend(type,s,ox,len,parent,py){var p=new T.Group();p.position.set(ox,py,0);parent.add(p);var ln=new T.Mesh(new T.CylinderGeometry(.03,.03,len,8),chrome());ln.position.y=-len/2;p.add(ln);var c=mk(type);c.scale.setScalar(s);c.position.y=-len-s*.85;p.add(c);var o={g:p,c:c,s:s,a:0,v:0,sq:0,ph:ph++*1.1};pends.push(o);return o}
  pend('heart',1.5,0,1.35,chain,-1.7);pend('star',.6,.7,1.0,key,-.45);pend('mic',.45,-.75,1.6,key,-.45);pend('clap',.55,1.0,2.2,key,-.4);pend('camera',.56,-1.05,2.8,key,-.4);

  var mx=0,my=0,tx=0,ty=0,lastY=scrollY,vel=0,vec=new T.Vector3();
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  addEventListener('pointerdown',function(e){
    pends.forEach(function(o){if(!key.visible)return;vec.setFromMatrixPosition(o.c.matrixWorld).project(cam);var px=(vec.x+1)/2*innerWidth,py=(1-vec.y)/2*innerHeight;if(Math.hypot(px-e.clientX,py-e.clientY)<110){o.v+=(Math.random()<.5?-1:1)*3.5;o.sq=1}});
    var f=$('frame').getBoundingClientRect();if(e.clientX>f.left&&e.clientX<f.right&&e.clientY>f.top&&e.clientY<f.bottom)sc.bounce=1});
  function resize(){renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
  function W(px,py){var u=FOVH/innerHeight;return[(px-innerWidth/2)*u,-(py-innerHeight/2)*u,u]}
  var clock=new T.Clock(),lastT=0,stg=$('stagewrap'),fr=$('frame'),ka=$('keyAnchor');
  function frame(){var t=clock.getElapsedTime(),dt=Math.min(.05,t-lastT);lastT=t;var k=reduce?0:1;
    vel+=(scrollY-lastY)*.0008;lastY=scrollY;vel*=.9;tx+=(mx-tx)*.05;ty+=(my-ty)*.05;
    // stage charm: gentle swap (shrink, swap, ease back), small sway only
    var sr=stg.getBoundingClientRect(),inStage=sr.bottom>0&&sr.top<innerHeight*.5;sc.g.visible=inStage&&!window.__stageHasMedia;
    if(inStage){var want=window.__stageType;if(want&&want!==sc.type&&!sc.pending){sc.pending=want;sc.t=0;sc.phase='out'}
      if(sc.pending){sc.t+=dt/(sc.phase==='out'?.18:.5);if(sc.phase==='out'&&sc.t>=1){while(sc.g.children.length)sc.g.remove(sc.g.children[0]);sc.g.add(mk(sc.pending));sc.type=sc.pending;sc.phase='in';sc.t=0}
        if(sc.phase==='in'&&sc.t>=1){sc.pending=null;sc.t=1}}
      var s=1;if(sc.pending){s=sc.phase==='out'?Math.max(0,1-easeOut(Math.min(1,sc.t))):easeOut(Math.min(1,sc.t))}
      sc.bounce=Math.max(0,sc.bounce-dt*2);s*=1+Math.sin(sc.bounce*Math.PI)*.15;
      var f=fr.getBoundingClientRect(),p=W(f.left+f.width/2,f.top+f.height*.44),base=(f.height*(small?.26:.3)*u0())/2.4;
      sc.g.position.set(p[0],p[1],1);sc.g.scale.setScalar(base*s);
      sc.g.rotation.y=(.35+Math.sin(t*.6)*.25)*k+tx*.25;sc.g.rotation.x=ty*.15;sc.g.rotation.z=Math.sin(t*.5)*.04*k}
    function u0(){return FOVH/innerHeight}
    // keychain: slow, soft swing
    var r=ka.getBoundingClientRect(),kv=r.bottom>-100&&r.top<innerHeight+100;key.visible=kv;
    if(kv){var kp=W(r.left+r.width/2,r.top+r.height*.11),ks=Math.max(.3,r.height*u0()/8.3);key.position.set(kp[0],kp[1],0);key.scale.setScalar(ks);
      key.rotation.y=tx*.25*k+Math.sin(t*.4)*.08*k;key.rotation.z=Math.sin(t*.5)*.015*k;
      pends.forEach(function(o){var acc=-30*(o.a-tx*.05*k)-4*o.v+vel*14*k+Math.sin(t*.7+o.ph)*.25*k;o.v+=acc*dt;o.a+=o.v*dt;o.g.rotation.z=o.a;
        o.sq=Math.max(0,o.sq-dt*2);var q=Math.sin(o.sq*Math.PI)*.18;o.c.scale.set(o.s*(1-q*.5),o.s*(1+q),o.s*(1-q*.5));o.c.rotation.y=Math.sin(t*.5+o.ph)*.3*k+tx*.3})}
    var seen=sc.g.visible||key.visible,now=performance.now(),busy=now-moved<900||!!sc.pending||sc.bounce>0;
    if((seen&&(busy||(tick^=1)))||seen!==was){renderer.render(scene,cam)}was=seen;requestAnimationFrame(frame)}
  var moved=performance.now(),tick=0,was=false;['scroll','pointermove','pointerdown','resize'].forEach(function(n){addEventListener(n,function(){moved=performance.now()},{passive:true})});
  frame();
}
(function(){function load(){var t=document.createElement('script');t.src='vendor/three-r128.min.js';t.onload=init3D;document.head.appendChild(t)}
  function later(){setTimeout(load,200)}if(document.readyState==='complete')later();else addEventListener('load',later)})();

/* ===================== number flicker and count-up ===================== */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target,c=el.__cu;
    if(e.intersectionRatio>=.5&&!c.on){c.on=true;var id=++c.id,s=performance.now();el.classList.add('cu-run');(function step(t){if(id!==c.id)return;var p=Math.max(0,Math.min(1,(t-s)/1600));el.textContent=p<1?Math.round(c.v*(1-Math.pow(1-p,3)))+c.u:c.v+c.u;if(p<1)requestAnimationFrame(step);else el.classList.remove('cu-run')})(s)}
    else if(!e.isIntersecting){c.on=false;c.id++;el.classList.remove('cu-run');el.textContent=c.v+c.u}})},{threshold:[0,.5]});
  [].forEach.call(document.querySelectorAll('.stat b,.ss b'),function(el){var m=el.textContent.match(/^(\d+)(\D*)$/);if(!m)return;el.__cu={v:+m[1],u:m[2],id:0,on:false};el.setAttribute('aria-label',el.textContent);io.observe(el)});
})();
