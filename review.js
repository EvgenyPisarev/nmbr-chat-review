const $=q=>document.querySelector(q);
const params=new URLSearchParams(location.search);
let device=params.get('device')==='laptop'?'laptop':'phone';
let state=fresh(Object.hasOwn(screens,params.get('scene'))?params.get('scene'):'pets');
let current=versions.some(v=>v.id===params.get('version'))?params.get('version'):'ours';
let measured=false, white=false;
let mode=Object.hasOwn(selectorModes,params.get('selector'))?params.get('selector'):'compact';
const modeOptions=Object.entries(selectorModes).map(([k,v])=>'<option value="'+k+'">'+v.name+'</option>').join('');
function setMode(value){
 if(!Object.hasOwn(selectorModes,value))return;
 mode=value;document.querySelector('#mode').value=mode;document.querySelector('#zoomMode').value=mode;
 table();syncUrl();broadcast();
}
const zoom=$('#zoom');
const dims=()=>device==='phone'?[393,690]:[1440,840];
function syncUrl(){const p=new URLSearchParams({scene:state.scene,device,version:current});p.set('selector',mode);history.replaceState(null,'','?'+p+location.hash);}
function send(frame){if(frame.contentWindow)frame.contentWindow.postMessage({kind:'render',id:frame.dataset.id,device,state,measured,white,mode},location.origin);}
function broadcast(){document.querySelectorAll('iframe').forEach(send);}
function grid(){
  document.body.classList.toggle('laptop',device==='laptop');
  $('#grid').innerHTML=versions.map((v,i)=>'<article class="column '+(current===v.id?'current':'')+'" data-col="'+v.id+'"><div class="colhead"><div><h3><span class="id">0'+(i+1)+'</span>'+v.name+'</h3><small>'+v.source+'</small></div><button data-zoom="'+v.id+'" title="Открыть в масштабе 1:1" aria-label="Развернуть '+v.name+'">'+icon('expand',15)+'</button></div>'+(v.id==='ours'?'<label class="mode-picker">Селекторы <select id="mode">'+modeOptions+'</select></label>':'')+'<div class="screenbox"><div class="viewport"><iframe src="screen.html?r=7g" title="'+v.name+'" data-id="'+v.id+'"></iframe></div></div><div class="colmeta"><span class="scale"></span>'+(v.id==='ours'?'<select id="canvas" aria-label="Пара цветов нашего варианта"><option value="warm">Тёплый фон · белая реплика</option><option value="white">Белый фон · серая реплика</option></select>':'')+'</div></article>').join('');
  $('#mode').value=mode;$('#zoomMode').innerHTML=modeOptions;$('#zoomMode').value=mode;
  $('#canvas').value=white?'white':'warm';
  document.querySelectorAll('.viewport').forEach(el=>observer.observe(el));
  $('#mobile-pager').innerHTML='<select aria-label="Показать версию">'+versions.map(v=>'<option value="'+v.id+'">'+v.name+'</option>').join('')+'</select>';$('#mobile-pager select').value=current;
}
function scale(el){const f=el.querySelector('iframe');const [w,h]=dims();const z=el.clientWidth/w;if(!z)return;Object.assign(f.style,{width:w+'px',height:h+'px',transform:'scale('+z+')'});el.style.height=(h*z)+'px';el.closest('article').querySelector('.scale').textContent=w+' × '+h+' · '+Math.round(z*100)+'%';}
const observer=new ResizeObserver(entries=>entries.forEach(e=>scale(e.target)));
const sashaSizeClass = {priceField:'md',action:'lg',soft:'lg',noPets:'lg',choice:'lg',off:'lg',on:'lg',step:'lg',disabled:'lg',field:'xl',link:'2xl',pay:'3xl'};
function table(){
 $('#modeRows').innerHTML=Object.entries(selectorModes).map(([key,m])=>'<tr><th scope="row"><button type="button" class="mode-preview" aria-pressed="'+(mode===key)+'" data-mode="'+key+'">'+m.name+'</button></th><td>'+m.free+'</td><td>'+m.chosen+'</td><td>'+m.layout+' · '+m.height+' px</td><td>'+m.none+'</td></tr>').join('');

 const common=['tab','rail','composer','composerIcon','menu','signIn','canvas'];const roles=$('#all').checked?Object.keys(labels):[...new Set([...sceneRoles[state.scene],...common])];
 $('#element-comparison thead').innerHTML='<tr><th>Элемент</th>'+versions.map(v=>'<th scope="col">'+(v.id==='sasha'?'<a href="#sasha-sizes">'+v.name+'</a>':v.name)+'</th>').join('')+'</tr>';
 $('#element-comparison tbody').innerHTML=roles.map(r=>'<tr><th scope="row">'+labels[r]+'</th>'+versions.map(item=>{
 let v=spec(item.id,device);if(v.id==='ours'&&white)Object.assign(v,{canvas:'#FFFFFF',bubble:'#F5F5EF',warm:false});
 let d=detail(r,v,device,mode);const sizeClass=item.id==='sasha'&&sashaSizeClass[r];return '<td><span class="num">'+(d.bg?'<i class="swatch" style="background:'+d.bg+'" title="'+d.bg+'"></i>':'')+(sizeClass?'<code>'+sizeClass+'</code> · ':'')+d.val+'</span><small>'+(d.bg||'')+' '+d.note+'</small></td>';}).join('')+'</tr>').join('');
}
function controls(){
 $('.devices').innerHTML=[['phone','Телефон','393 px','mobile'],['laptop','Ноутбук','1440 px','laptop']].map(([key,title,size,symbol])=>'<button data-device="'+key+'" aria-pressed="'+(key===device)+'">'+icon(symbol,16)+title+' <small>'+size+'</small></button>').join('');
 $('#scenes').innerHTML=Object.entries(screens).map(([k,v])=>'<button data-scene="'+k+'" aria-pressed="'+(state.scene===k)+'">'+v[0]+'</button>').join('');
 $('#sceneTitle').textContent=screens[state.scene][1];$('#hint').textContent=screens[state.scene][2];
 $('#metrics').innerHTML=icon('adjust',15)+' Размеры';$('#metrics').setAttribute('aria-pressed',String(measured));$('#metrics').title='Показать размеры на элементах';$('#reset').innerHTML=icon('reset',15);
 $('#zoomScene').value=state.scene;table();syncUrl();
}
function scene(id){state=fresh(id);controls();broadcast();}
function setCurrent(id){current=id;document.querySelectorAll('[data-col]').forEach(x=>x.classList.toggle('current',x.dataset.col===id));$('#mobile-pager select').value=id;syncUrl();}
function focusVersion(id){setCurrent(id);$('#zoomModeWrap').hidden=id!=='ours';const f=$('#zoom iframe');f.dataset.id=id;$('#zoomVersion').value=id;$('#zoomScene').value=state.scene;const [w,h]=dims();Object.assign(f.style,{width:w+'px',height:h+'px'});if(!f.getAttribute('src'))f.src='screen.html?r=7g';if(!zoom.open)zoom.showModal();send(f);}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.mode){setCurrent('ours');setMode(b.dataset.mode);return;}
 if(b.dataset.device){device=b.dataset.device;document.body.classList.toggle('laptop',device==='laptop');controls();document.querySelectorAll('.viewport').forEach(scale);broadcast();}
 else if(b.dataset.scene)scene(b.dataset.scene);
 else if(b.dataset.zoom)focusVersion(b.dataset.zoom);
 else if(b.id==='reset')scene(state.scene);
 else if(b.id==='metrics'){measured=!measured;controls();broadcast();}
 else if(b.id==='zoomClose')zoom.close();
});
document.addEventListener('change',e=>{const x=e.target;
 if(x.id==='mode'||x.id==='zoomMode')setMode(x.value);
 if(x.id==='canvas'){white=x.value==='white';table();broadcast();}
 if(x.id==='all')table();
 if(x.closest('#mobile-pager'))setCurrent(x.value);
 if(x.id==='zoomVersion')focusVersion(x.value);
 if(x.id==='zoomScene')scene(x.value);
});
window.addEventListener('message',e=>{
 if(e.origin!==location.origin)return;const f=Array.from(document.querySelectorAll('iframe')).find(x=>x.contentWindow===e.source);if(!f)return;
 const m=e.data;if(m.kind==='ready'){send(f);return;}
 if(m.kind==='scene'&&Object.hasOwn(screens,m.id)){scene(m.id);return;}
 if(m.kind==='edit' && ['draft','input'].includes(m.key)){
   state={...state,[m.key]:m.value};
   document.querySelectorAll('iframe').forEach(frame=>{if(frame!==f)frame.contentWindow?.postMessage(m,location.origin);});
   return;
 }
 if(m.kind==='patch'){state={...state,...m.patch};broadcast();}
});
$('#zoomVersion').innerHTML=versions.map(v=>'<option value="'+v.id+'">'+v.name+'</option>').join('');
$('#zoomScene').innerHTML=Object.entries(screens).map(([k,x])=>'<option value="'+k+'">'+x[0]+'</option>').join('');
grid();controls();
