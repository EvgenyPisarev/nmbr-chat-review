const versions = [
  {id:'ds', name:'Дизайн-система', source:'Контракт · 16 ноября', action:48, choice:36, pay:48, field:48, tab:44, rail:48, composer:52},
  {id:'misha', name:'Макет Миши', source:'Предложение · 11 декабря', action:40, choice:36, pay:40, field:40, tab:36, rail:44, composer:55},
  {id:'prod', name:'Прод', source:'nmbr.homes · 11 декабря', action:34, choice:34, pay:46, field:38, tab:44, rail:48, composer:55},
  {id:'ours', name:'Наш вариант', source:'Выбранный вариант · 11 декабря', action:40, choice:40, pay:52, field:44, tab:40, rail:40, composer:55},
  {id:'sasha', name:'Вариант Саши', source:'PR #822 · 11 декабря', action:40, choice:40, pay:52, field:44, tab:44, rail:48, composer:60}
];
// Comparison proposal based on the pinned listing profile, with four additional lg roles.
const listingRoles={action:'lg',soft:'lg',pay:'3xl',choice:'lg',off:'lg',link:'lg',priceField:'lg',inlineLink:'lg',field:'lg'};
const chatKitCheck={"check-circle": "<svg aria-hidden=\"true\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4ZM2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM16.0755 7.93219C16.5272 8.25003 16.6356 8.87383 16.3178 9.32549L11.5678 16.0755C11.3931 16.3237 11.1152 16.4792 10.8123 16.4981C10.5093 16.517 10.2142 16.3973 10.0101 16.1727L7.51006 13.4227C7.13855 13.014 7.16867 12.3816 7.57733 12.0101C7.98598 11.6386 8.61843 11.6687 8.98994 12.0773L10.6504 13.9039L14.6822 8.17451C15 7.72284 15.6238 7.61436 16.0755 7.93219Z\" fill=\"currentColor\"></path></svg>", "check-circle-filled": "<svg aria-hidden=\"true\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM16.0755 7.93219C15.6238 7.61436 15 7.72284 14.6822 8.17451L10.6504 13.9039L8.98994 12.0773C8.61843 11.6687 7.98598 11.6386 7.57733 12.0101C7.16867 12.3816 7.13855 13.014 7.51006 13.4227L10.0101 16.1727C10.2142 16.3973 10.5093 16.517 10.8123 16.4981C11.1152 16.4792 11.3931 16.3237 11.5678 16.0755L16.3178 9.32549C16.6356 8.87383 16.5272 8.25003 16.0755 7.93219Z\" fill=\"currentColor\"></path></svg>", "check": "<svg aria-hidden=\"true\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M18.063 5.674a1 1 0 0 1 .263 1.39l-7.5 11a1 1 0 0 1-1.533.143l-4.5-4.5a1 1 0 1 1 1.414-1.414l3.647 3.647 6.82-10.003a1 1 0 0 1 1.39-.263Z\" clip-rule=\"evenodd\"></path></svg>"};
const grayChoiceMark=(answered=false)=>chatKitCheck[answered?'check-circle':'check-circle-filled'];
const defaultSelector='grayCheck';
// Each SDK profile maps a size token to [phone, laptop] heights in CSS pixels.
const sashaScale={sm:[26.25,28],md:[36,32],lg:[40,36],xl:[44,40],'2xl':[48,44],'3xl':[52,48]};
const controlScales = {
  ds: {xs:[26,26],sm:[28,28],md:[30,32],lg:[36,36],xl:[48,48],'2xl':[44,44],'3xl':[48,48]},
  misha: {},
  prod: {md:[30,32],lg:[34,36],xl:[38,40],'2xl':[42,44],'3xl':[46,48]},
  ours: {'3xs':[20.625,22],'2xs':[22.5,24],xs:[24.375,26],...sashaScale},
  sasha: sashaScale
};
const widgetRoles = {
  action:['Основное действие · Continue', 'lg','3xl'],
  soft:['Вторичное действие · Select manually','lg','3xl'],
  noPets:['No pets · сразу подтверждает ответ','lg','3xl'],
  choice:['Быстрый ответ · Entire place / Room','lg','lg'],
  off:['Мультивыбор · питомцы и удобства','lg','lg'],
  step:['Кнопки цены − / +, Match typical','lg',null],
  priceField:['Поле цены','md',null],
  field:['Поле ввода удобств','xl','xl'],
  inlineLink:['How autopilot works, небольшие служебные действия','sm',null],
  link:['See a landlord’s story в пейволе','2xl','2xl'],
  pay:['Оплата · Start for $49 today','3xl','3xl']
};
function scaleFor(id,key){
  return controlScales[id][key];
}
function sizeClassFor(id,role,mode=defaultSelector){
  const key={on:'off',noPets:'soft',disabled:'step'}[role]||role;
  const entry=widgetRoles[key];
  if(!entry||id==='misha')return null;
  if(id==='ours'&&['choice','off'].includes(key)&&selectorModes[mode].height)return null;
  if(id==='ours'&&listingRoles[key])return listingRoles[key];
  return id==='ds'?entry[2]:entry[1];
}
const selectorModes={
  grayCheck:{name:'Серые плашки с галочкой',off:'#F0F0F1',on:'#F0F0F1',free:'Серая плашка без иконки',chosen:'Заполненный круг при выборе, контурный после отправки',layout:'Плашки в ряд с переносом',none:'Розовая кнопка'},
  checks:{name:'Иконки с галочками',off:'#F0F0F1',on:'#191C30',free:'Контурная галочка в круге',chosen:'Заполненный круг с галочкой',layout:'Плашки в ряд с переносом',none:'Розовая кнопка'},
  chips:{name:'Плашки',off:'#F0F0F1',on:'#191C30',free:'Серая плашка',chosen:'Тёмная плашка с белой галочкой',layout:'В ряд с переносом',none:'Розовая кнопка'},
  outline:{name:'Контур · Серёжа',off:'#FFFFFF',on:'#F5E9EF',free:'Белая кнопка с обводкой',chosen:'Розовый фон, сливовая галочка',layout:'В ряд, действия под разделителем',none:'Текстовая кнопка без заливки'},
  checklist:{name:'Список с галочками',height:48,off:'#FFFFFF',on:'#FFFFFF',free:'Серый пустой круг',chosen:'Зелёная галочка слева',layout:'Один пункт на строку',none:'Розовая кнопка'},
  compact:{name:'Компактная сетка',height:32,off:'#FFFFFF',on:'#FFFFFF',free:'Пустой квадрат у подписи',chosen:'Тёмный квадрат с белой галочкой',layout:'Две колонки',none:'Розовая кнопка'}
};
const screens = {
  start:['Адрес','Начало чата','Поле адреса и два действия в одной карточке. Введите ZIP или откройте тур.'],
  duplicate:['Развилка','Продолжение объявления','Два действия на всю ширину. Сравните фон вторичной кнопки и иконку перехода.'],
  room:['Тип жилья','Быстрый ответ','Нажмите Entire place или Room. Сравните высоту кнопки и отправленной реплики.'],
  answered:['После ответа','Отвеченные карточки','Галочка отмечает отправленный ответ в каждой карточке.'],
  baths:['Ванные','Ряд быстрых ответов','Шесть вариантов показывают перенос на вторую строку и состояние после ответа.'],
  amenities:['Удобства','Поле и ручной выбор','Сравните поле в карточке с нижним полем чата. Select manually открывает мультиселектор.'],
  pets:['Питомцы','Мультиселектор','Выберите типы питомцев и нажмите Continue. Кнопка No pets сразу отправляет ответ.'],
  price:['Цена','Настройка цены','Шаг 50 долларов, кнопки −/+, недоступное действие и ссылка. Цифры демонстрационные.'],
  tour:['Тур','Середина чата','Длинная реплика, текст карточки, основное и вторичное действие.'],
  pay:['Оплата','Пейвол','Полноширинная кнопка оплаты, текстовая ссылка и цена из примера Миши.']
};
const labels = {priceField:'Поле цены',inlineLink:'How autopilot works',composerIcon:'Плюс и микрофон',menu:'Кнопка меню',signIn:'Плашка Sign in',noPets:'No pets',step:'Кнопки −/+',disabled:'Недоступный выбор',action:'Основное действие',soft:'Вторичное действие',pay:'Кнопка оплаты',choice:'Быстрый ответ',off:'Селектор без выбора',on:'Выбранный селектор',field:'Поле в карточке',tab:'Активная вкладка',rail:'Полоса вкладок',bubble:'Реплика пользователя',composer:'Нижнее поле',canvas:'Фон чата',gap:'Зазор между кнопками',link:'Ссылка в пейволе'};
const sceneRoles={answered:['choice','bubble'],price:['priceField','inlineLink','step','disabled','action','soft'],start:['field','action','soft'],duplicate:['action','soft','gap'],room:['choice','bubble'],baths:['choice','gap','bubble'],amenities:['field','action','soft','off','on'],pets:['off','on','noPets','action','bubble'],tour:['bubble','action','soft'],pay:['pay','link','bubble']};
function selectorHeight(mode,choiceHeight){return selectorModes[mode].height??choiceHeight;}
function spec(id,device,largePay=true,scene){
  const v={...versions.find(item=>item.id===id)};
  const prodStyle=id==='prod'||id==='sasha';
  for(const role of ['action','choice','field','pay','priceField','inlineLink','link']){
    const token=id==='ours'&&role==='field'&&scene==='start'?'xl':sizeClassFor(id,role),pair=token&&scaleFor(id,token);
    if(pair)v[role]=pair[device==='phone'?0:1];
  }
  if(id==='ours'&&!largePay)v.pay=40;
  if(id==='sasha'&&device==='laptop')v.composer=56;
  const warm=prodStyle||id==='ours';
  const link=v.link??40;
  return {...v,prodStyle,link,warm,canvas:warm?'#F5F5EF':'#FFFFFF',bubble:warm?'#FFFFFF':id==='misha'?'#F0F0F1':'#F5F5EF',soft:prodStyle?'#EDEDED':'#F2EAEF',off:prodStyle||id==='ds'?'#EDEDED':'#F0F0F1',on:id==='ds'?'#F2EAEF':prodStyle?'#7F315B':'#191C30'};
}
function detail(role,v,device,mode=defaultSelector){
  if (v.id==='ours'&&['choice','off','on'].includes(role)){
    const m=selectorModes[mode],on=role==='on';
    return {val:(mode==='compact'?'от ':'')+selectorHeight(mode,v.choice)+' px',bg:on?m.on:m.off,note:on?m.chosen:m.free};
  }
  if(v.id==='ours'&&role==='noPets'&&mode==='outline')return {val:v.action+' px',bg:'#FFFFFF',note:'без заливки · сразу подтверждает'};
  if(['priceField','inlineLink','composerIcon','menu','signIn'].includes(role)){
    if(v.id!=='sasha')return {val:'—',note:'размер отдельно не сверялся'};
    const phone=device==='phone', sizes={priceField:phone?36:32,inlineLink:phone?26.25:28,composerIcon:phone?40:36,menu:44,signIn:24};
    return {val:sizes[role]+' px',note:role==='priceField'?'поле md':role==='inlineLink'?'кнопка sm':'замер превью'};
  }
  const dims={step:v.choice,disabled:v.choice,action:v.action,soft:v.action,choice:v.choice,off:v.choice,on:v.choice,pay:v.pay,field:v.field,tab:v.tab,rail:v.rail,composer:v.composer};
  const bg={action:'#7F315B',pay:'#7F315B',soft:v.soft,choice:v.off,off:v.off,on:v.on,field:'#FFFFFF',tab:'#FFFFFF',bubble:v.bubble,composer:'#FFFFFF',canvas:v.canvas};
  let val=dims[role]+' px', note='';
  if(role==='step'||role==='disabled')note=v.prodStyle?'по коду': 'по аналогии²';
  if(role==='bubble')val=v.id==='ours'?'от 40 px':v.id==='misha'?'40 px¹':v.prodStyle?(device==='laptop'?'40 px¹':'39 px¹'):'по тексту';
  if(role==='canvas')val=v.warm?'Тёплый':'Белый';
  if(role==='gap')val=v.id==='ds'?'8 px²':'8 px';
  if(role==='link')val=v.link+' px';
  if(role==='noPets')return {val:v.action+' px · действие',bg:v.soft,note:'сразу подтверждает'};
  if(role==='composer')note=v.id==='misha'?'для сравнения²':v.prodStyle?'ориентир, SDK':'одна строка';
  if(role==='composer'&&v.id==='sasha')note='замер превью · строка от верха 16 px';
  if(role==='on')note='с галочкой';
  if(role==='off')note=v.prodStyle?'контурная галочка':'без галочки';
  return {val, bg:bg[role],note};
}
const pathData={
 home:'M3 10 12 3l9 7 M5 10v11h14V10 M9 21v-8h6v8',
 chat:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
 mail:'M3 5h18v14H3z M3 6l9 7 9-7',back:'m15 4-8 8 8 8', next:'m9 5 7 7-7 7',
 menu:'M5 8h14M5 16h14', plus:'M12 3v18M3 12h18',mic:'M8 11V6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0z M4 11a8 8 0 0 0 16 0M12 19v3M8 22h8',
 send:'M12 20V4m-7 7 7-7 7 7',check:'m4 12 5 5L20 6',circle:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z m-15 0 3 3 6-7',
 paw:'M5 6a2 3 0 1 0 0 .1M10 4a2 3 0 1 0 0 .1M16 5a2 3 0 1 0 0 .1M20 9a2 2.5 0 1 0 0 .1M6 17c0-2 3-7 6-7s7 5 7 8c0 3-3 3-5 2-3-1-4 1-6 0-1-.4-2-1-2-3z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M12 11v6M12 7h.01',
 pin:'M19 9c0 6-7 12-7 12S5 15 5 9a7 7 0 0 1 14 0z M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z',
 key:'M13 9a5 5 0 1 1-5-5 5 5 0 0 1 5 5z M10 13l8 8 3-3-2-2-2 1-1-3',
 amen:'M2 12c2-10 18-10 20 0H2zm10 0v9m-6 0h12',bath:'M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M5 12V6a3 3 0 0 1 6 0M6 21l1-2m10 0 1 2',
 external:'M14 3h7v7m0-7L10 14M10 5H4v15h15v-7', calendar:'M3 5h18v16H3z M3 10h18M8 3v4m8-4v4',
 photo:'M3 3h18v18H3z M3 18l6-6 4 4 3-4 5 5',mobile:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM10 19h4', laptop:'M3 4h18v13H3zM1 20h22',
 expand:'M14 3h7v7M21 3l-8 8M3 14v7h7m-7 0 8-8', reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6', adjust:'M3 6h7m4 0h7M3 17h12m4 0h2M10 3v6m5 5v6',
 user:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M5 19c1-5 13-5 14 0',
 close:'m5 5 14 14m0-14L5 19'
};
const icon=(name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+pathData[name]+'"/></svg>';
function fresh(scene){return {scene,tab:'Chat',price:6000,pets:['Cats'],amen:[],manual:false,input:'',draft:'',reply:'',picked:'',result:'',record:false,attach:false};}
function esc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
