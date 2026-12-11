const app=document.querySelector('#app');
let local, v, device, measured, mode='chips';
const emit=data=>parent.postMessage(data,location.origin);
const patch=p=>emit({kind:'patch',patch:p});
const go=id=>emit({kind:'scene',id});
const size=val=>' data-size="'+esc(val)+'"';
function btn(title,cmd,role='action',extra=''){
 const cl={action:'act',soft:'act soft',pay:'act pay',link:'story'}[role];
 const h=role==='soft'?v.action:role==='link'?v.link:v[role];
 return '<button class="'+cl+'" data-cmd="'+cmd+'"'+size(h)+'>'+esc(title)+extra+'</button>';
}
const card=(sym,title,content)=>'<section class="card"><h3>'+icon(sym,17)+esc(title)+'</h3>'+content+'</section>';
const row=content=>'<div class="row">'+content+'</div>';
const stack=content=>'<div class="stack">'+content+'</div>';
const hint=t=>'<p class="hint">'+esc(t)+'</p>';
const agent=t=>'<p class="agent">'+esc(t)+'</p>';
const bubble=t=>'<div class="bubble" data-size="реплика">'+esc(t)+'</div>';
const field=(ph,aria)=>'<div class="field"'+size(v.field)+'><input id="input" type="text" aria-label="'+aria+'" placeholder="'+esc(ph)+'" value="'+esc(local.input)+'"></div>';
function chip(name,cmd,selected,multi,locked=false){
 if(v.id==='ours'&&mode!=='chips'){
  const marker=mode==='grayCheck'?(selected?grayChoiceMark(locked):''):mode==='checks'?'<span class="checkmark-circle">'+chatKitCheck[selected?'check-circle-filled':'check-circle']+'</span>':mode==='compact'?'<span class="square">'+(selected?icon('check',11):'')+'</span>':mode==='checklist'?'<span class="listmark">'+(selected?icon('check',17):'')+'</span>':selected?icon('check',15):'';
  return '<button class="selector-option" data-cmd="'+cmd+'" data-value="'+esc(name)+'" aria-pressed="'+selected+'"'+(locked?' disabled':'')+size(selectorHeight(mode,v.choice))+'>'+marker+esc(name)+'</button>';
 }
 const show=selected||(multi&&v.prodStyle);
 return '<button class="chip '+(selected?'sel':'')+'" data-cmd="'+cmd+'" data-value="'+esc(name)+'" aria-pressed="'+selected+'"'+(locked?' disabled':'')+size(v.choice)+'>'+(show?(v.id==='ours'?chatKitCheck.check:v.prodStyle?chatKitCheck[multi&&selected&&!locked?'check-circle-filled':'check-circle']:icon('check',14)):'')+esc(name)+'</button>';
}
const progress=()=>'<div class="progress">'+[1,2,3,4].map(n=>'<i class="'+(n<=(['price','tour','pay'].includes(local.scene)?2:1)?'done':'')+'"></i>').join('')+'</div>';
function head(){
 const tabs=device==='laptop'?['Chat','Inquiries']:['Chat','Listing','Inquiries'];
 return '<header><div class="top"><span class="back">'+icon('back',20)+'</span><span class="prop-icon">'+icon('home',18)+'</span><strong class="property-name">'+(local.scene==='start'?'New property':'Property in New York, NY')+'</strong><span class="stage">'+(['tour','pay','price'].includes(local.scene)?'2':'1')+'/4</span><span class="menudot">'+icon('menu',18)+'</span></div>'+progress()+'<nav class="rail" aria-label="Property tabs"'+size(v.rail)+'>'+tabs.map((t,i)=>'<button data-cmd="tab" data-value="'+t+'" class="'+(local.tab===t?'selected':'')+'" aria-pressed="'+(local.tab===t)+'"'+(local.tab===t?size(v.tab):'')+'>'+icon(t==='Chat'?'chat':t==='Listing'?'list':'mail',16)+(t==='Listing'&&v.warm?'<i class="dot"></i>':'')+t+'</button>').join('')+'</nav></header>';
}
const petNames=['Cats','Small dogs','Large dogs'], amenities=['Pet-friendly','Pool','In-unit laundry','Parking','Air conditioning'];
function selectorRow(items){return '<div class="row selector-row">'+items+'</div>';}
function choices(names,picked=local.picked){return selectorRow(names.map(x=>chip(x,'pick',picked===x,false,!!picked)).join(''));}
function toggles(names,key){return selectorRow(names.map(x=>chip(x,key,local[key].includes(x),true)).join(''));}
function screen(){
 switch(local.scene){
 case 'start':return agent("Hi 👋 I'm Nmbr's AI agent — let's get your property rented.")+card('pin','Add your property location',field(v.id==='misha'||v.id==='ours'?'Zillow link, address or ZIP':'Drop a Zillow link, an address, or a ZIP code','Address or ZIP')+row(btn('Continue','address')+btn('See how Nmbr works','tour','soft')));
 case 'duplicate':return bubble("It's at 10006.")+agent("Got it — I’ll use the 10006 area for an initial rent estimate.")+card('info','Finish your previous listing?',hint('You already started a listing for this address in another chat. You can pick up where you left off, or keep building this one separately.')+'<div class="mini"><img src="assets/property.jpg" alt="Living room"><div><strong>New York, NY 10006</strong><p>Asking rent: <b>$6,000/month</b></p></div></div>'+stack(btn('Switch to previous listing','listing','action',icon('external',15))+btn('Continue here','room','soft')));
 case 'room':return bubble("It's at 10006.")+agent("Got it — I’ll use the 10006 area for an initial rent estimate. It may be less precise without the exact location.")+card('key','Is this an entire place or a room?',choices(['Entire place','Room']));
 case 'answered':return bubble('Entire place')+card('key','Select the type of your property',choices(['Apartment','House','Condo','Townhouse'],'Apartment'))+bubble('Apartment')+card('info','How many bedrooms?',choices(['Studio','1 bd','2 bd','3 bd','4 bd','5+ bd'],'2 bd'));
 case 'baths':return bubble('Entire place.')+agent('Got it. Let’s add a few details about your place.')+card('bath','How many bathrooms?',choices(['0.5 ba','1 ba','1.5 ba','2 ba','2.5 ba','3+ ba']));
 case 'amenities':return bubble('2 ba')+card('amen','Any amenities to include?',local.manual?hint('Select the amenities you offer.')+toggles(amenities,'amen')+row(btn('Continue','amen-submit')):field('pet-friendly, pool, in-unit laundry','Amenities')+row(btn('Continue','amen-submit')+btn('Select manually','manual','soft')));
 case 'pets':return agent('Thanks. Let’s finish the listing details.')+bubble('No additional amenities.')+card('paw','Which pets do you allow?',hint('Tap the pets you allow, then Continue.')+toggles(petNames,'pets')+row(btn(local.pets.length?'Continue':'Allow all pets','pet-submit')+btn('No pets','none','soft')));
 case 'price':return bubble('Balance both.')+card('info','Find the price that rents',hint('Starting rent per month')+'<div class="price-row"><button data-cmd="minus" aria-label="Lower rent by 50" class="chip step"'+size(v.choice)+'>−</button>'+(sizeClassFor(v.id,'priceField')?'<input id="price-edit" style="height:'+v.priceField+'px" aria-label="Starting rent per month" inputmode="numeric" value="$'+local.price.toLocaleString('en-US')+'">':'<strong>$'+local.price.toLocaleString('en-US')+'</strong>')+'<button data-cmd="plus" aria-label="Raise rent by 50" class="chip step"'+size(v.choice)+'>+</button><button class="chip" data-cmd="typical"'+(local.price===6000?' disabled':'')+size(v.choice)+'>Match typical</button></div>'+hint('Typical rent: $6,000/month')+stack(btn('Put price on autopilot','autopilot')+btn('List at this price','price-submit','soft'))+'<button class="inline" data-cmd="learn"'+(v.inlineLink?size(v.inlineLink):'')+'>How autopilot works ›</button>');
 case 'tour':return bubble('How do you keep demand moving?')+'<section class="card"><p class="counter">How Nmbr works · 2 of 9</p><h3>Nmbr keeps improving your launch</h3>'+hint('We monitor demand 24/7, strengthen the listing, boost visibility, and send you a daily summary of the results we achieved for your listing.')+row(btn('Continue','pay')+btn('Skip to the end','pay','soft'))+'</section>';
 case 'pay':return '<section class="card"><h3>Let’s rent out your 2bd apartment sooner.</h3><div class="benefit">'+icon('photo')+'<div><strong>Reach more renters</strong><small>Promotion &amp; improved photos</small></div></div><div class="benefit">'+icon('calendar')+'<div><strong>Turn interest into viewings</strong><small>24/7 replies, pre-screening &amp; scheduling</small></div></div>'+btn('See a landlord’s story','story','link',icon('next',14))+'<p class="money">$499 total · <strong>$49 today</strong> + $450 in 7 days</p>'+btn('Start for $49 today','checkout','pay')+'<div class="shortnote"><strong>Try it for 7 days.</strong> $49 back on request.</div></section>';
 }
}
function panel(){return '<div class="panel"><section><div class="photohead"><img src="assets/property.jpg" alt="Property interior"><div><strong>New York, NY 10006</strong><p>$'+local.price.toLocaleString('en-US')+'/month</p></div></div></section><section><h3>Before you publish</h3><div class="progress"></div><p class="quiet">Address · Rent · Rooms</p><p><span class="tag">+ Photos</span> <span class="tag">+ Move-in date</span></p></section><section><h3>Lease terms</h3><p class="quiet">Pet policy</p><p>'+esc(local.pets.join(', ')||'Not set')+'</p></section></div>';}
const placeholders={answered:'Message',start:'Zillow link, address or ZIP',duplicate:'How many bathrooms?',room:'Entire place or room?',baths:'How many bathrooms?',amenities:'Any amenities to include?',pets:'Which pets do you allow?',price:'Message',tour:'Message',pay:'Message'};
function composer(){return '<footer class="bottom">'+(local.attach?'<p class="result">Photo attachment preview · local demo</p>':'')+'<div class="compose"'+size(v.composer+(v.id==='misha'||v.id==='prod'?'*':''))+'><button data-cmd="attach" aria-label="Show attachment control">'+icon('plus',20)+'</button><textarea id="draft" rows="1" aria-label="Chat message" placeholder="'+(local.record?'Recording preview…':placeholders[local.scene])+'">'+esc(local.draft)+'</textarea><button data-cmd="submit" class="'+(local.draft?'has-draft':'')+'" aria-label="'+(local.draft?'Send message':local.record?'Stop recording preview':'Preview microphone')+'">'+(local.draft?icon('send',17):local.record?'■':icon('mic',19))+'</button></div><div class="guest">'+icon('user',13)+'<b>Sign in</b> to keep your listing</div></footer>';}
function draw(m){
 const old=local, oldFocus=document.activeElement, focus=oldFocus?.id, cmdFocus=oldFocus?.dataset?.cmd, valueFocus=oldFocus?.dataset?.value;
 const sel=focus==='draft'||focus==='input'?[oldFocus.selectionStart,oldFocus.selectionEnd]:null;
 const feed=app.querySelector('.feed'),scroll=feed?.scrollTop||0;
 local=m.state;mode=m.id==='ours'&&Object.hasOwn(selectorModes,m.mode)?m.mode:'chips';device=m.device;measured=m.measured;v=spec(m.id,device,m.largePay,local.scene);
 if(v.inlineLink)document.body.style.setProperty('--inline-link',v.inlineLink+'px');
 else document.body.style.removeProperty('--inline-link');
 if(v.id==='ours'&&m.white)Object.assign(v,{warm:false,canvas:'#fff',bubble:'#F5F5EF'});
 document.body.className=['mode-'+mode,v.id,v.prodStyle?'prod':'',device,v.warm?'warm':'',measured?'marked':''].join(' ');
 for(const k of ['action','choice','pay','link','field','tab','rail','composer','canvas','bubble','off','on','soft'])document.body.style.setProperty('--'+k,typeof v[k]==='number'?v[k]+'px':v[k]);
 const tab=local.tab==='Listing'&&device==='laptop'?'Chat':local.tab;
 const frame=tab==='Chat'?screen():tab==='Listing'?panel():'<div class="empty"><h3>Tenant inquiries will show up here</h3>'+hint('Publish your listing to start receiving inquiries.')+btn('Continue in chat','chat')+'</div>';
 const result=(local.reply?bubble(local.reply):'')+(local.result?'<p class="result" role="status">'+esc(local.result)+'</p>':'');
 const aside=device==='laptop'&&!(v.id==='ds'&&tab==='Inquiries')?'<aside class="rightpanel" aria-label="Listing">'+panel()+'</aside>':'';
 app.innerHTML='<div class="shell"><aside class="sidebar"><strong class="logom">nmbr</strong>'+icon('home')+icon('chat')+icon('list')+'</aside><div class="workspace"><div class="chat-col">'+head()+'<div class="feed"><div class="thread">'+frame+(tab==='Chat'?result:'')+'</div></div>'+(tab==='Chat'?composer():'')+'</div>'+aside+'</div></div>';
 const draft=document.querySelector('#draft');if(draft&&draft.value){draft.style.height='auto';draft.style.height=Math.min(84,draft.scrollHeight)+'px';}
 if(old?.scene===local.scene&&old?.tab===local.tab){
  const el=sel?document.getElementById(focus):cmdFocus?Array.from(app.querySelectorAll('button')).find(b=>b.dataset.cmd===cmdFocus&&b.dataset.value===valueFocus):null;
  if(el&&!el.disabled){el.focus({preventScroll:true});if(sel)el.setSelectionRange(...sel);}
  const dest=app.querySelector('.feed');dest.scrollTop=old.reply!==local.reply||old.result!==local.result?dest.scrollHeight:scroll;
 }
 app.querySelectorAll('.bubble').forEach(b=>b.dataset.size=Math.round(b.getBoundingClientRect().height)+' px');
}
function edit(key,value){
 if(!local)return;
 local={...local,[key]:value};
 const el=document.getElementById(key);
 if(el && el.value!==value)el.value=value;
 if(key==='draft'&&el){
  el.style.height='auto';el.style.height=Math.min(84,el.scrollHeight)+'px';
  const b=app.querySelector('[data-cmd="submit"]');
  b.innerHTML=value?icon('send',17):icon('mic',19);
  b.classList.toggle('has-draft',!!value);b.setAttribute('aria-label',value?'Send message':'Preview microphone');
 }
}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent)return;
 if(e.data.kind==='render')draw(e.data);
 if(e.data.kind==='edit')edit(e.data.key,e.data.value);
});
function submitted(){if(local.draft.trim())patch({reply:local.draft.trim(),draft:'',record:false,result:''});else patch({record:!local.record});}
app.addEventListener('input',e=>{if(e.target.id==='draft'||e.target.id==='input'){
 const key=e.target.id,value=e.target.value;edit(key,value);emit({kind:'edit',key,value});
}});
app.addEventListener('change',e=>{
 if(e.target.id!=='price-edit')return;
 const value=Number(e.target.value.replace(/[$, ]/g,''));
 if(Number.isFinite(value)&&value>=50)patch({price:Math.round(value)});
 else e.target.value='$'+local.price.toLocaleString('en-US');
});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='draft'){e.preventDefault();submitted();}else if(e.key==='Enter'&&e.target.id==='input'){e.preventDefault();app.querySelector('button[data-cmd="address"],button[data-cmd="amen-submit"]')?.click();}});
app.addEventListener('click',e=>{
 const b=e.target.closest('button[data-cmd]');if(!b||b.disabled)return;const cmd=b.dataset.cmd,val=b.dataset.value;
 if(['pets','amen'].includes(cmd)){const prev=local[cmd];patch({[cmd]:prev.includes(val)?prev.filter(x=>x!==val):[...prev,val],reply:'',result:''});return;}
 if(['tour','pay','room'].includes(cmd)){go(cmd);return;}
 switch(cmd){
 case 'submit':submitted();break;
 case 'attach':patch({attach:!local.attach});break;
 case 'tab':patch({tab:val});break;
 case 'chat':patch({tab:'Chat'});break;
 case 'listing':if(device==='laptop')patch({result:'Previous listing opened in the Listing panel.'});else patch({tab:'Listing'});break;
 case 'address':if(local.input.trim())go('room');else{patch({result:'Enter an address or ZIP code.'});}break;
 case 'manual':patch({manual:true,reply:'',result:''});break;
 case 'pick':patch({picked:val,reply:val,result:''});break;
 
 case 'none':patch({pets:[],reply:'No pets.',result:''});break;
 case 'pet-submit':patch({pets:local.pets.length?local.pets:petNames,reply:local.pets.length?local.pets.join(', ')+'.':'All pets are allowed.',result:''});break;
 case 'amen-submit':patch({reply:(local.manual?local.amen.join(', '):local.input.trim())||'No additional amenities.',result:''});break;
 case 'minus':case 'plus':patch({price:Math.max(50,local.price+(cmd==='plus'?50:-50)),result:''});break;
 case 'typical':patch({price:6000,result:''});break;
 case 'autopilot':patch({reply:'Put price on autopilot.'});break;
 case 'price-submit':patch({reply:'List at $'+local.price.toLocaleString('en-US')+' per month.'});break;
 case 'learn':patch({result:'Autopilot adjusts the asking rent within the listing’s price range.'});break;
 case 'story':patch({result:'Landlord story preview.'});break;
 case 'checkout':patch({result:'Checkout preview · no payment collected.'});break;
 }
});
emit({kind:'ready'});
