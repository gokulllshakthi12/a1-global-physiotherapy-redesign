
const $=q=>document.querySelector(q), menu=$('#menu'), dialog=$('dialog[aria-labelledby]')
function toggle(open){menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}})
document.querySelectorAll('.book').forEach(b=>b.onclick=()=>dialog.showModal())
dialog.querySelector('.close').onclick=()=>dialog.close()
let current=0, photos=document.querySelectorAll('.photos img')
document.querySelectorAll('.slider button').forEach((b,i)=>b.onclick=()=>{
photos[current].hidden=true
current=(current+(i?1:2))%3
photos[current].hidden=false
$('#count').textContent='0'+(current+1)
$('.slider i').style.setProperty('--pos',current*100+'%')
$('#status').textContent=photos[current].alt
})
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
