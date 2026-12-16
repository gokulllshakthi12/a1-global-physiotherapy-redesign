
const $=q=>document.querySelector(q), menu=$('#menu'), dialog=$('dialog[aria-labelledby]')
function toggle(open){menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}})
document.querySelectorAll('.book').forEach(b=>b.onclick=()=>dialog.showModal())
dialog.querySelector('.close').onclick=()=>dialog.close()
const photos=document.querySelectorAll('.photos img')
if(photos.length>1 && $('#rotation')){
  const control=$('#rotation')
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  let current=0, playing=true, timer
  function schedule(){
    clearTimeout(timer)
    if(playing && !document.hidden && !dialog.open)
      timer=setTimeout(()=>advance(1,false),5000)
  }
  function advance(step,manual){
    photos[current].hidden=true
    current=(current+step+photos.length)%photos.length
    const photo=photos[current]
    photo.hidden=false
    if(!reduced.matches && photo.animate)
      photo.animate([{transform:'translateX('+step*6+'%)',opacity:.55},{transform:'translateX(0)',opacity:1}],{duration:550,easing:'ease-out'})
    $('#count').textContent=String(current+1).padStart(2,'0')
    $('.slider i').style.setProperty('--pos',current*100+'%')
    if(manual) $('#status').textContent=photo.alt
    schedule()
  }
  function update(){
    control.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')
    control.title=control.getAttribute('aria-label')
    control.classList.toggle('paused',!playing)
    schedule()
  }
  document.querySelectorAll('.slider button:not(#rotation)').forEach((button,i)=>{
    button.onclick=()=>advance(i?1:-1,true)
  })
  control.onclick=()=>{playing=!playing;update()}
  window.addEventListener('pageshow',schedule,typeof signal==='undefined'?{}:{signal})
  document.addEventListener('visibilitychange',schedule)
  dialog.addEventListener('close',schedule)
  document.querySelectorAll('.book').forEach(button=>button.addEventListener('click',schedule))
  update()
}
if($('form'))$('form').onsubmit=e=>{e.preventDefault();$('form p:last-child').textContent='Details checked. Nothing was sent. For a real enquiry, use the live contact page.'}
if($('form'))$('form').oninput=()=>$('form p:last-child').textContent=''

const query=$('#query')
if(query){
const apply=()=>{
let n=0,s=query.value.toLowerCase().trim()
document.querySelectorAll('.item').forEach(x=>{x.hidden=!(x.textContent+" "+(x.dataset.keywords||"")).toLowerCase().includes(s);if(!x.hidden)n++})
$('#results').textContent=!s?'':n?n+' result'+(n===1?'':'s'):'No matches. Try another word or clear the search.'
$('#reset').hidden=!s
}
query.oninput=apply
$('#reset').onclick=()=>{query.value='';apply();query.focus()}
apply()
}
const viewer=$('#viewer')
if(viewer){
let tiles=[...document.querySelectorAll('.tile')],pos
function show(n){pos=(n+tiles.length)%tiles.length;let img=tiles[pos].firstChild
viewer.querySelector('img').src=img.dataset.full||img.src
viewer.querySelector('img').alt=img.alt
viewer.querySelector('span').textContent=img.alt+' · '+(pos+1)+' / '+tiles.length}
tiles.forEach((t,i)=>t.onclick=()=>{show(i);viewer.showModal()})
viewer.querySelector('.close').onclick=()=>viewer.close()
viewer.querySelectorAll('div button').forEach((b,i)=>b.onclick=()=>show(pos+(i?1:-1)))
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
}
