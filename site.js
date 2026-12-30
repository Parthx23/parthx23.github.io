const projects=[
['Relay','Web','Browser workspace','relay.jpg','A code editor, notebook and chart builder share one browser workspace. This product walkthrough follows the moment an edit becomes a live preview, keeping the code and its output in view together.','relay.mp4'],
['Little Echoes','Web','Family voice album','echo.jpg','A browser app for collecting short voice memories. Each recording sits beside the words that give it context. The book view gathers the stories into a printable keepsake.','Little-Echoes.html'],
['Parliament House','Motion','Architectural study','house.jpg','An overhead view makes the radial plan visible. The animated model follows the building around the central courtyard, giving the circular façade and inner spaces equal attention.','house.mp4'],
['Orbit','Web','React + Tailwind CSS','orbit.jpg','Move tasks between columns, plan deadlines on a calendar and track completion in Reports. I built the board with React and Tailwind CSS. Each visitor gets a separate demo workspace saved in their browser.','orbit/index.html'],
['Lawyer’s Diary','Web','Case and hearing management','diary.jpg','A private register for court cases and hearing dates. Choose Open demo diary to explore the app without signing in.','https://lawyersdiary.free.je/?i=1'],
['College club designs','Graphics','GDG on Campus AITR · CodeSpire 4.0','club/s-01.jpg','Sponsorship deck and GDG apparel','club'],
['Indore Unveiled','Graphics','Magazine excerpts · Artwork & co-editing','canva/city-01.jpg','A collaborative 24-page city magazine. Artwork and co-editing by Parth Jakar.','city'],
['The Placebo Effect','Decks','Educational presentation · 10 selected slides','canva/deck-02.jpg','Canva presentation design','deck']
];
const $=s=>document.querySelector(s),stack=$('.stack'),dialog=$('dialog'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),featured=[3,0,4,2,1,6],proposal=document.body.hasAttribute('data-proposal');let dragged=false,index=0,busy=false,start;
const asset=n=>'assets/'+n;
const club=[
 ['Sponsorship deck','club/sponsor.pdf',["club/s-01.jpg", "club/s-02.jpg", "club/s-03.jpg", "club/s-08.jpg", "club/s-09.jpg", "club/s-10.jpg", "club/s-11.jpg", "club/s-12.jpg"]],
 ['GDG apparel','club/apparel.pdf',['club/a-2.jpg','club/a-4.jpg']]
]
const library={club,city:[['Indore Unveiled','canva/indore-selected.pdf',["canva/city-01.jpg", "canva/city-03.jpg", "canva/city-06.jpg", "canva/city-07.jpg", "canva/city-09.jpg", "canva/city-10.jpg", "canva/city-11.jpg", "canva/city-12.jpg", "canva/city-13.jpg", "canva/city-14.jpg", "canva/city-15.jpg", "canva/city-17.jpg", "canva/city-18.jpg", "canva/city-19.jpg", "canva/city-20.jpg", "canva/city-21.jpg"]]],deck:[['The Placebo Effect','canva/placebo-selected.pdf',["canva/deck-02.jpg", "canva/deck-04.jpg", "canva/deck-05.jpg", "canva/deck-06.jpg", "canva/deck-08.jpg", "canva/deck-09.jpg", "canva/deck-10.jpg", "canva/deck-13.jpg", "canva/deck-15.jpg", "canva/deck-17.jpg"]]]}
let collection=club
let current=-1,book=0,sheet=0,origin
const anchor=(url,label,download=false)=>'<a class="action" href="'+url+'" '+(download?'download':'')+'>'+label+'</a>'
function openProject(i){
 current=i;book=sheet=0;origin=document.activeElement
 const [title,type,role,img,desc,kind,extra]=projects[i]
 const external=kind.startsWith('https://')
 if(external&&!proposal){location.assign(kind);return}
 collection=library[kind];const isBook=!!collection,isWeb=kind.endsWith('html')||i===0,isMovie=!isWeb&&kind.endsWith('mp4')
 let src=i===0?'https://relay-browser-workspace.vercel.app/':asset(kind)
 let links=isWeb?anchor(i===3?'https://orbit-parth-jakar.sapphiregem16.chatgpt.site/':src,'Full page ↗'):isMovie?anchor(src,'Full video ↗'):isBook?'':anchor(asset(img),'Original PNG ↓',true)
 if(external)links=anchor(kind,'Visit website ↗')
 if(i===0)links+='<button class="action" id="film">'+(proposal?'Try Relay':'Watch video')+'</button>'
 $('article').innerHTML='<div class="bar"><div><small>'+role+'</small><h2 id="name">'+title+'</h2></div><div id="actions">'+links+'</div></div><div id="tabs"></div><div id="screen"></div><div id="bottom"></div>'
 const screen=$('#screen')
 const frame=()=>screen.innerHTML='<iframe src="'+src+'" title="'+title+'" allow="fullscreen" referrerpolicy="no-referrer"></iframe>'
 const video=()=>screen.innerHTML='<video '+(reduced.matches?'':'autoplay ')+'poster="'+asset(img)+'" muted controls playsinline aria-label="'+title+'" src="'+asset(kind)+'"></video>'
 if(proposal&&i===0)video()
 else if(isWeb)frame()
 else if(isMovie)video()
 else if(isBook)showBook(0)
 else{
 screen.classList.add('art')
 screen.innerHTML=[img,extra].filter(Boolean).map(file=>'<a href="'+asset(file)+'" title="Open full resolution"><img src="'+asset(file)+'" alt="'+title+'"></a>').join('')
 }
 if(i===0)$('#film').onclick=e=>{const watching=!!screen.querySelector('video');watching?frame():video();e.target.textContent=watching?'Watch video':'Try Relay'}
 if(!isBook)$('#bottom').textContent=desc
 dialog.showModal();dialog.scrollTop=0
 if(window.gsap&&!reduced.matches)gsap.fromTo(dialog,{opacity:0,y:36,scale:.97},{opacity:1,y:0,scale:1,duration:.36,ease:'power3.out'})
}
function magazine(pages){
 const screen=$('#screen'),bottom=$('#bottom')
 screen.className='magazine'
 screen.tabIndex=0
 screen.setAttribute('aria-label','Indore Unveiled magazine')
 screen.setAttribute('role','region')
 screen.innerHTML='<div class="spread"></div>'
 const spread=screen.firstChild
 bottom.innerHTML='<button aria-label="Previous spread">←</button><output id="number"></output><button aria-label="Next spread">→</button>'
 const zoom=document.createElement('button')
 zoom.className='action';zoom.textContent='Zoom in'
 $('#actions').append(zoom)
 zoom.onclick=()=>{
  const big=screen.classList.toggle('enlarged')
  zoom.textContent=big?'Zoom out':'Zoom in'
  screen.scrollTo(0,0)
 }
 const count=pages.length
 let pos=1,turning=false
 function side(n,where){
  n=(n+count)%count
  let img=document.createElement('img')
  img.src=asset(pages[n]);img.alt='Indore Unveiled, page '+(n+1);img.draggable=false
  let el=document.createElement('div');el.className='paper '+where;el.append(img)
  return el
 }
 function draw(){
  spread.replaceChildren(side(pos-1,'left'),side(pos,'right'))
  $('#number').textContent=pos?pos+' – '+(pos+1)+' / '+count:'Back & front covers'
  for(let delta of [-3,-2,1,2]){const img=new Image();img.src=asset(pages[(pos+delta+count)%count])}
 }
 function flip(dir){
  if(turning)return
  const next=(pos+2*dir+count)%count
  const finish=()=>{pos=next;turning=false;draw();screen.scrollTo(0,0)}
  if(reduced.matches||screen.classList.contains('enlarged'))return finish()
  turning=true
  const forward=dir>0
  const leaf=document.createElement('div')
  leaf.className='leaf '+(forward?'forward':'reverse')
  leaf.setAttribute('aria-hidden','true')
  const face=spread.children[forward?1:0]
  face.replaceWith(side(forward?next:next-1,forward?'right':'left'))
  leaf.append(face,side(forward?next-1:next,forward?'left':'right'))
  spread.append(leaf)
  const anim=leaf.animate([0,0.28,0.5,0.76,1].map(x=>({
    transform:'rotateY('+(-dir*x*180)+'deg) skewY('+(-dir*2*Math.sin(Math.PI*x))+'deg)',

  })),{duration:700,easing:'cubic-bezier(.36,.03,.21,1)',fill:'forwards'})
  for(const side of leaf.children)side.animate([{filter:'brightness(1)'},{filter:'brightness(.83)'},{filter:'brightness(1)'}],{duration:700})
  anim.onfinish=finish
 }
 screen.flip=flip
 bottom.firstChild.onclick=()=>flip(-1)
 bottom.lastChild.onclick=()=>flip(1)
 let startX=0,startY=0
 spread.onpointerdown=e=>{startX=e.clientX;startY=e.clientY;spread.setPointerCapture(e.pointerId)}
 spread.onpointerup=e=>{
  if(screen.classList.contains('enlarged')||Math.abs(e.clientY-startY)>85)return
  const box=spread.getBoundingClientRect(),dx=e.clientX-startX
  flip(Math.abs(dx)>32?(dx<0?1:-1):(e.clientX<box.left+box.width/2?-1:1))
 }
 draw()
}

function showBook(n){
 book=n;sheet=0
 const [,file,pages]=collection[n]
 $('#tabs').innerHTML=collection.length===1?'':collection.map(([label],i)=>'<button aria-pressed="'+(i===book)+'">'+label+'</button>').join('')
 Array.from($('#tabs').children).forEach((b,i)=>b.onclick=()=>{showBook(i);$('#tabs').children[i].focus()})
 $('#actions').innerHTML=proposal&&collection!==club?'':anchor(asset(file)+(location.protocol==='file:'?'':'?v=4'),collection===club?'Download PDF ↓':'Download selected pages ↓',true)
 if(collection===library.city)return magazine(pages)
 if(proposal){
  const zoom=document.createElement('button')
  zoom.className='action'
  zoom.textContent='Zoom in'
  zoom.onclick=()=>{
   const enlarged=$('#page').classList.toggle('zoom')
   $('#screen').classList.toggle('zoomed',enlarged)
   zoom.textContent=enlarged?'Zoom out':'Zoom in'
  }
  $('#actions').append(zoom)
  $('#screen').tabIndex=0
  $('#screen').setAttribute('role','region')
  $('#screen').setAttribute('aria-label',collection[n][0])
  $('#screen').ontouchstart=$('#screen').ontouchend=null
 }
 $('#screen').className='art';$('#screen').innerHTML='<img id="page" alt="">'
 $('#bottom').innerHTML=pages.length>1?'<button aria-label="Previous page">←</button><output id="number"></output><button aria-label="Next page">→</button>':''
 if(pages.length>1){let x;const surface=$('#screen');surface.ontouchstart=e=>{x=e.touches[0].clientX};surface.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(!surface.classList.contains('zoomed')&&Math.abs(dx)>65)turn(dx<0?1:-1)};$('#bottom button').onclick=()=>turn(-1);$('#bottom button:last-child').onclick=()=>turn(1)}
 turn(0)
}
function turn(step){
 const [label,,pages]=collection[book]
 sheet=(sheet+step+pages.length)%pages.length
 const img=$('#page')
 if(proposal)$('#screen').scrollTo(0,0)
 img.onclick=proposal?()=>$('#actions button').click():()=>{img.classList.toggle('zoom');$('#screen').classList.toggle('zoomed',img.classList.contains('zoom'))};img.src=asset(pages[sheet]);img.alt=label+' page '+(sheet+1)
 if($('#number'))$('#number').textContent=(sheet+1)+' / '+pages.length
 if(step&&!reduced.matches&&window.gsap)gsap.fromTo(img,{x:step*18,opacity:.6},{x:0,opacity:1,duration:.23})
}
dialog.onkeydown=e=>{if(collection&&!$('#screen').classList.contains('zoomed')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();($('#screen').flip||turn)(e.key==='ArrowLeft'?-1:1)}}
dialog.onclose=()=>{if(dialog.open)return;current=-1;$('article').replaceChildren();origin?.focus({preventScroll:true})}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}

function deal(){
stack.replaceChildren();
for(let k=2;k>=0;k--){let id=featured[(index+k)%featured.length],p=projects[id],b=document.createElement(k?'div':'button');b.className='print';if(id===5||id===6)b.classList.add('clubPrint');b.innerHTML='<img draggable="false" alt="" src="'+asset(p[3])+'">';if(!k){b.setAttribute('aria-label','View '+p[0]);b.onclick=eventClick=>{if(!busy&&(!dragged||eventClick.detail===0))openProject(id)}}stack.append(b)}
$('#caption').textContent='0'+(index+1)+' / 06 · '+projects[featured[index]][0]
}
function change(dir){if(busy)return;busy=true;const done=()=>{index=(index+dir+6)%6;deal();busy=false};if(reduced.matches||!window.gsap)return done();gsap.to(stack.lastChild,{xPercent:-dir*26,rotation:-dir*14,opacity:0,duration:.32,ease:'power3.in',onComplete(){done();gsap.from(stack.lastChild,{opacity:0,yPercent:-9,rotation:dir*7,duration:.46,ease:'power3.out'})}})}
$('#prev').onclick=()=>change(-1);$('#next').onclick=()=>change(1);
stack.onpointerdown=e=>{dragged=false;start=e.clientX;e.target.setPointerCapture(e.pointerId)};stack.onpointerup=e=>{if(Math.abs(e.clientX-start)>35){dragged=true;change(e.clientX<start?1:-1);if(reduced.matches)e.preventDefault()}};$('.stage').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){change(e.key==='ArrowRight'?1:-1);$('#next').focus({preventScroll:true})}};
function render(type){
let grid=$('#grid');grid.replaceChildren();for(let f of $('#filters').children)f.setAttribute('aria-pressed',f.textContent===type);
projects.forEach(([name,t,role,img,d,k],i)=>{if(t!==type&&type!=='All')return;let b=document.createElement('button');b.className='tile';b.innerHTML='<div class="pic"><img loading="lazy" alt="" src="'+asset(img)+'" '+(k==='poster'?'style="object-fit:contain"':'')+'></div><strong>'+name+'</strong><small>'+role+'</small>';b.onclick=()=>openProject(i);if(i===5||k==='city'){b.querySelector('.pic').classList.add('clubPic');b.querySelector('.pic').innerHTML=(k==='city'?['canva/city-07.jpg','canva/city-01.jpg','canva/city-12.jpg']:['club/s-03.jpg','club/s-01.jpg','club/s-11.jpg']).map(f=>'<img loading="lazy" alt="" src="'+asset(f)+'">').join('')}
b.querySelector('.pic').dataset.action=k.startsWith('https://')?(proposal?'View preview':'Visit website'):k==='city'?'Read magazine':k==='deck'?'View slides':i===5?'Browse collection':t==='Motion'?'Play film':'Open project'
{
 const covers=['Relay code editor and live preview','Voice memories in the Little Echoes album','3D model of Parliament House','Orbit task board with status columns','Case register in Lawyer’s Diary','CodeSpire sponsorship deck','Indore Unveiled magazine','The Placebo Effect educational slide']
 b.querySelectorAll('img').forEach((image,n)=>{image.alt=n===0?covers[i]:''})
 const action=b.querySelector('.pic').dataset.action
 b.setAttribute('aria-label',name+', '+role+'. '+action)
 b.setAttribute('aria-haspopup','dialog')
}
if(i===6||i===7)grid.insertBefore(b,grid.children[3]||null);else if(i===5)grid.insertBefore(b,grid.children[1]||null);else grid.append(b)})
let total=grid.children.length
document.querySelectorAll('.builds').forEach(section=>{
 section.hidden=!['All','Web',section.dataset.group].includes(type)
 if(!section.hidden)total+=section.querySelectorAll('.buildLink').length
})
$('sup').textContent='('+total+')';if(proposal){
 const count=grid.children.length
 $('sup').setAttribute('aria-label',type+', '+count+(count===1?' project':' projects'))
}}
const groups=Array.from(document.querySelectorAll('.builds'),s=>s.dataset.group)
document.querySelectorAll('.buildLink').forEach(link=>{
 link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  origin=link
  collection=null
  const title=link.querySelector('strong').textContent
  $('article').innerHTML='<div class="bar"><div><small></small><h2 id="name"></h2></div><div id="actions"></div></div><div id="screen"></div><div id="bottom"></div>'
  $('#name').textContent=title
  $('.bar small').textContent=link.querySelector('small').textContent
  const actions=[...link.parentElement.querySelectorAll('.projectAction')]
  const key=link.dataset.id
  const screen=$('#screen')
  $('#bottom').textContent=link.querySelector('p').textContent
  function loadView(n){
   const demo=document.createElement('iframe')
   demo.title=title+' '+actions[n].textContent
   demo.referrerPolicy='no-referrer'
   demo.src=actions[n].href
   screen.replaceChildren(demo)
   $('#actions').innerHTML=anchor(demo.src,'Full page ↗')+(key==='flow'?anchor(actions[1].href,'GitHub ↗'):'')
   document.querySelectorAll('#tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',n===j))
  }
  if(key==='safe'||key==='flow'){
   if(key==='safe'){
    const tabs=document.createElement('div')
    tabs.id='tabs'
    screen.before(tabs)
    actions.forEach((a,j)=>{
     const btn=document.createElement('button')
     btn.textContent=a.textContent.replace(' ↗','')
     btn.onclick=()=>loadView(j)
     tabs.append(btn)
    })
   }
   loadView(0)
  }else{
   const img=link.querySelector('img').cloneNode()
   img.loading='eager'
   screen.className='projectStill'
   screen.append(img)
   const shots=[[img.src,'Network map'],['assets/projects/satya-wallet.png','Wallet trace'],['assets/projects/satya-login.png','Sign-in']]
   const showShot=n=>{
    if(key==='satya'){
     img.src=shots[n][0]
     img.alt=title+' · '+shots[n][1]
     document.querySelectorAll('#tabs button').forEach((button,j)=>button.setAttribute('aria-pressed',j===n))
    }
    $('#actions').innerHTML=anchor(actions[0].href,'View repository ↗')+anchor(img.src,'Full image ↗')
   }
   if(key==='satya'){
    const tabs=document.createElement('div')
    tabs.id='tabs'
    screen.before(tabs)
    shots.forEach(([,label],j)=>{
     const button=document.createElement('button')
     button.textContent=label
     button.onclick=()=>showShot(j)
     tabs.append(button)
    })
   }
   showShot(0)
  }
  dialog.showModal()
  if(!reduced.matches)dialog.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'ease-out'})
 }
})
for(let t of ['All','Web',...groups,'Decks','Graphics','Motion']){let f=document.createElement('button');f.textContent=t;f.onclick=()=>render(t);$('#filters').append(f)}
// Local file viewers can open PDFs directly even with a download attribute.
if(proposal && location.protocol==='file:'){
 for(const link of document.querySelectorAll('.downloads a')){
  link.textContent=link.textContent.replace('↓','↗')
 }
}
deal();render('All')
if(!proposal){
 const selected = new Map([['#project-orbit','Orbit'],['#project-echoes','Little Echoes'],['#project-codespire','College club designs'],['#project-placebo','The Placebo Effect']])
 const projectIndex=projects.findIndex(([name])=>name===selected.get(location.hash))
 if(projectIndex>=0){
  const tile=Array.from(document.querySelectorAll('.tile')).find(el=>el.querySelector('strong').textContent===projects[projectIndex][0])
  tile?.scrollIntoView({behavior:'instant',block:'center'})
  tile?.focus({preventScroll:true})
  openProject(projectIndex)
  dialog.addEventListener('close',()=>history.replaceState(null,'','#work'),{once:true})
 }
}
