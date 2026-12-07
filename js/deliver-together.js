/* 🤝 AERA Deliver Together ( Peter, 7th Dec 2026, "Approve" ) : one engine for My Account ( set once ), Checkout ( pop-up, dropdown,
   locked details, half Delivery Fee ) and the Payment Successful card ( invite link ). Served by the aera-dt function. */
(function(){if(window.__aeraDT)return;window.__aeraDT=1;var D=document,W=window;
var SBU='https://swpprjvubgcdsojapaad.supabase.co',SBK='sb_publishable_GkaEU-PTeQLuzR9oydDiaA_Zc1AkhAB';
var NAVY='#16479E',YEL='#FDB913';
function tok(){try{var t=JSON.parse(localStorage.getItem('sb-swpprjvubgcdsojapaad-auth-token')||'null');if(t&&t.currentSession)t=t.currentSession;return t&&t.access_token||''}catch(e){return ''}}
function rpc(n,a){var t=tok();return fetch(SBU+'/rest/v1/rpc/'+n,{method:'POST',headers:{'Content-Type':'application/json',apikey:SBK,Authorization:'Bearer '+(t||SBK)},body:JSON.stringify(a||{})}).then(function(r){return r.json()}).catch(function(){return null})}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function ord(n){var s=(n%100>=11&&n%100<=13)?'th':(['th','st','nd','rd'][n%10]||'th');return n+s}
function dLong(iso){var d=new Date(String(iso)+'T12:00:00Z');if(isNaN(d))return iso||'';return WD[d.getUTCDay()]+' ( '+ord(d.getUTCDate())+' '+MO[d.getUTCMonth()]+' '+d.getUTCFullYear()+' )'}
function dShort(iso){var d=new Date(String(iso)+'T12:00:00Z');if(isNaN(d))return iso||'';return WD[d.getUTCDay()].slice(0,3)+' '+ord(d.getUTCDate())+' '+MO[d.getUTCMonth()]}
function slotTxt(s){var p=String(s||'').split('-').map(function(x){return parseInt(x,10)});if(p.length<2||isNaN(p[0]))return s||'';var h=function(x){return (x%12||12)+(x<12?' AM':' PM')};return h(p[0])+' – '+h(p[1])}
function rm(v){return 'RM'+(Math.round((+v||0)*100)/100).toFixed(2)}
function first(n){return String(n||'').trim().split(/\s+/)[0]||''}
/* the earliest day a NEW order can choose : 3 days, Sundays not counted; after 1 PM that day only has 3 PM – 5 PM */
function earliest(){var n=new Date(Date.now()+8*3600e3),e=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())),k=0;while(k<3){e=new Date(e.getTime()+864e5);if(e.getUTCDay()!==0)k++}return{day:e.toISOString().slice(0,10),late:n.getUTCHours()>=13}}
function joinable(c){if(!c||!c.date)return false;var e=earliest();if(c.date<e.day)return false;if(c.date===e.day&&e.late&&c.slot!=='15:00-17:00')return false;return true}
function css(id,t){if(D.getElementById(id))return;var s=D.createElement('style');s.id=id;s.textContent=t;D.head.appendChild(s)}
css('aera-dt-css','.dtb{background:'+NAVY+';color:'+YEL+';border:0;border-radius:12px;padding:13px 16px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;min-height:46px;width:100%}'+
 '.dtb2{background:#fff;color:'+NAVY+';border:1.5px solid '+NAVY+';border-radius:12px;padding:12px 16px;font:inherit;font-weight:700;font-size:14px;cursor:pointer;min-height:46px;width:100%}'+
 '.dtstep{display:flex;gap:10px;font-size:13px;line-height:1.45;margin:6px 0}.dtstep i{flex:0 0 22px;height:22px;border-radius:11px;background:'+NAVY+';color:#fff;font-style:normal;font-weight:700;font-size:11px;display:flex;align-items:center;justify-content:center}'+
 '.dtcard{background:#F5F8FD;border:1.5px solid '+NAVY+';border-radius:14px;padding:12px 14px}.dtk{font-size:12px;color:#475569}.dtv{font-size:14px;font-weight:600;color:#0B1B33}'+
 '#dtSheetBg{position:fixed;inset:0;z-index:99990;background:rgba(11,27,51,.55);display:flex;align-items:flex-end;justify-content:center}'+
 '#dtSheet{background:#fff;width:100%;max-width:480px;border-radius:22px 22px 0 0;padding:20px 20px 24px;box-sizing:border-box;max-height:92vh;overflow:auto;font-family:inherit;color:#0B1B33}'+
 '@media(min-width:700px){#dtSheetBg{align-items:center}#dtSheet{border-radius:22px}}'+
 '.dtlock{opacity:.55;pointer-events:none}');
function steps(a){return a.map(function(x,i){return '<div class="dtstep"><i>'+(i+1)+'</i><span>'+x+'</span></div>'}).join('')}

/* ================= My Account : set once ================= */
function account(){var acct=D.getElementById('acctView'),credit=D.getElementById('tCredit'),mb=D.querySelector('.menu button[data-t="credit"]');
 if(!acct||!credit||!mb||typeof W.setTab!=='function')return false;
 if(!D.getElementById('tTogether')){var b=D.createElement('button');b.setAttribute('data-t','together');b.type='button';b.textContent='Deliver Together';b.onclick=function(){W.setTab('together')};mb.parentNode.insertBefore(b,mb.nextSibling);
  var c=D.createElement('div');c.id='tTogether';c.className='card';c.style.display='none';c.innerHTML='<h2>Deliver Together</h2><div id="dtAcct"><div class="empty">Loading…</div></div>';credit.parentNode.insertBefore(c,credit.nextSibling)}
 var o=W.setTab;if(!o.__dt){W.setTab=function(t){var me=D.getElementById('tTogether');
   if(t==='together'){o.call(this,'details');var dd=D.getElementById('tDetails');if(dd)dd.style.display='none';if(me)me.style.display='block';
    D.querySelectorAll('.menu button').forEach(function(x){x.classList.toggle('on',x.dataset.t==='together')});try{history.replaceState(null,'','#together')}catch(e){}acLoad();return}
   if(me)me.style.display='none';return o.apply(this,arguments)};W.setTab.__dt=1}
 if(location.hash==='#together'){var tries=0,iv=setInterval(function(){tries++;if(acct.style.display!=='none'&&tok()){clearInterval(iv);W.setTab('together')}else if(tries>40)clearInterval(iv)},500)}
 return true}
function acMsg(t,bad){var m=D.getElementById('dtAcMsg');if(m){m.textContent=t;m.style.color=bad?'#B42318':'#146C43'}}
function acLoad(){var box=D.getElementById('dtAcct');if(!box)return;rpc('dt_list').then(function(L){L=Array.isArray(L)?L:[];
 var row=function(x){var nm=x.name||x.email||x.phone||'Your partner',sub=[x.email,x.phone].filter(Boolean).join(' · '),btn='';
   if(x.status==='accepted')btn='<button type="button" data-dtrm="'+x.id+'" style="background:none;border:0;color:#B42318;font:inherit;font-size:12px;font-weight:600;cursor:pointer;min-height:44px">Remove</button>';
   else if(!x.mine)btn='<button type="button" class="dtb" data-dtok="'+x.id+'" style="width:auto;padding:8px 14px;min-height:40px;font-size:13px">Accept</button>';
   var st=x.status==='accepted'?'<span style="color:#146C43;font-weight:600">✓ Linked</span>':(x.mine?'<span style="color:#9A6700;font-weight:600">Waiting for them to accept</span>':'<span style="color:'+NAVY+';font-weight:600">Wants to Deliver Together with you</span>');
   return '<div style="display:flex;gap:12px;align-items:center;padding:12px;border:1.5px '+(x.status==='accepted'?'solid '+NAVY:'dashed #94A3B8')+';border-radius:14px;margin:0 0 10px;background:#fff">'+
    '<div style="width:42px;height:42px;border-radius:21px;background:'+(x.status==='accepted'?YEL:'#E2E8F0')+';color:'+NAVY+';font-weight:800;display:flex;align-items:center;justify-content:center;flex:0 0 42px">'+E((nm.match(/\b\w/g)||['?']).slice(0,2).join('').toUpperCase())+'</div>'+
    '<div style="flex:1;min-width:0"><div style="font-weight:700">'+E(nm)+'</div><div style="font-size:12px;color:#475569">'+E(sub)+'</div><div style="font-size:12px">'+st+'</div></div>'+btn+(!x.mine&&x.status!=='accepted'?'<button type="button" data-dtrm="'+x.id+'" style="background:none;border:0;color:#475569;font:inherit;font-size:12px;cursor:pointer;min-height:44px">Decline</button>':'')+'</div>'};
 box.innerHTML='<p class="hint" style="margin-top:0">Set it once. When you or your partner orders a Delivery, the other can join the same Rider and you each pay half the Delivery Fee.</p>'+
  (L.length?'<div style="margin:12px 0 4px;font-weight:700;color:'+NAVY+';font-size:13px">Linked with</div>'+L.map(row).join(''):'')+
  '<div style="margin-top:12px;border-top:1px dashed var(--line,#CBD5E1);padding-top:12px"><label class="lb" for="dtWho">Add a Partner, Family or Friend</label>'+
  '<input type="text" id="dtWho" placeholder="Their Email or Phone Number" autocomplete="off" style="margin-top:6px"><button type="button" class="btn btn-k" id="dtSend" style="margin-top:10px">Send Request</button><div id="dtAcMsg" style="font-size:13px;margin-top:8px"></div>'+
  '<div class="hint" style="margin-top:6px">They get a message in their AERA Inbox. Once they tap Accept, you are linked. Only linked people see each other\'s Delivery Day and Time Slot.</div></div>'+
  '<div style="margin-top:14px"><div style="font-weight:700;color:'+NAVY+';font-size:13px">How it works</div>'+steps(['One of you places an Order with Delivery as normal.','When the other orders, we pop up that Delivery and ask : Deliver Together?','Tap Yes : same Address, Day and Time Slot, ONE Rider, half the Delivery Fee each.'])+'</div>'})}
D.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 var ok=t.closest('[data-dtok]'),rmv=t.closest('[data-dtrm]'),snd=t.closest('#dtSend');
 if(ok){rpc('dt_accept',{p_id:+ok.getAttribute('data-dtok')}).then(acLoad)}
 if(rmv){if(!confirm('Remove this link?'))return;rpc('dt_remove',{p_id:+rmv.getAttribute('data-dtrm')}).then(acLoad)}
 if(snd){var v=String((D.getElementById('dtWho')||{}).value||'').trim();if(!v)return acMsg('Please type their Email or Phone Number.',1);snd.disabled=true;
  rpc('dt_request',{p_who:v}).then(function(j){snd.disabled=false;if(j&&j.ok){acMsg(j.again?'Already sent : waiting for them.':(j.has_account?'✓ Sent. Waiting for them to accept.':'✓ Saved. Ask them to sign up on aeramealprep.net with this Email or Phone Number, then accept.'));setTimeout(acLoad,600)}
   else acMsg({signin_required:'Please sign in again.',bad_contact:'Please type a valid Email or Malaysian Phone Number.',self:'That is you : type your partner\'s Email or Phone Number.',too_many:'You have sent a few already today. Try again tomorrow.'}[j&&j.error]||'Could not send just now. Please try again.',1)})}},true);

/* ================= Checkout ================= */
var DT={on:false,card:null,list:[],asked:false,busy:false};
function checkout(){if(!D.getElementById('optDelivery')||typeof W.setFul!=='function'||typeof W.refee!=='function')return false;
 css('aera-dt-hideold','#coTog{display:none!important}');
 var oF=W.setFul;if(!oF.__dt){W.setFul=function(f){var r=oF.apply(this,arguments);if(DT.busy)return r;
   if(f!=='delivery'&&DT.on)dtOff();
   if(f==='delivery'&&!DT.on&&!DT.asked&&DT.list.length){DT.asked=true;setTimeout(sheet,150)}
   paintBox();return r};W.setFul.__dt=1}
 var oR=W.refee;if(!oR.__dt){W.refee=function(){var r=oR.apply(this,arguments);enforce(true);return r};W.refee.__dt=1}
 /* the live Lalamove price comes back later and sets the full fee again : keep the half fee while Deliver Together is on */
 var oC=W.renderCart;if(typeof oC==='function'&&!oC.__dt){W.renderCart=function(){if(DT.on&&DT.card)W.FEE_RM=+DT.card.half;return oC.apply(this,arguments)};W.renderCart.__dt=1}
 D.addEventListener('click',function(){if(DT.on&&DT.card)W.FEE_RM=+DT.card.half},true);
 setInterval(function(){enforce(false)},400);
 ['addrMissing','addrFull','coNotes'].forEach(function(fn){var o=W[fn];if(typeof o!=='function'||o.__dt)return;
  W[fn]=fn==='addrMissing'?function(){return DT.on?'':o.apply(this,arguments)}:fn==='addrFull'?function(){return DT.on&&DT.card?String(DT.card.address||''):o.apply(this,arguments)}:
   function(){var r=o.apply(this,arguments);if(!DT.on||!DT.card)return r;var t='🤝 Deliver Together with : '+DT.card.order_no;return r?t+' · '+r:t};W[fn].__dt=1});
 var q=new URLSearchParams(location.search),tk=q.get('dt');
 if(tk){rpc('dt_by_token',{p_token:tk}).then(function(j){if(j&&j.ok&&j.card){if(!joinable(j.card)){note('This Delivery is too soon to join now. Please choose your own Delivery.');return}DT.list=[j.card];DT.asked=true;waitReady(function(){sheet()})}
   else note('That Deliver Together link has closed : the Order is on its way or already linked. You can still order as normal.')})}
 else if(tok())rpc('dt_partner_orders').then(function(L){DT.list=(Array.isArray(L)?L:[]).filter(joinable);if(DT.list.length&&W.FUL==='delivery'&&!DT.asked){DT.asked=true;sheet()}paintBox()});
 return true}
function enforce(force){if(!DT.on||!DT.card)return;var h=+DT.card.half,fm=D.getElementById('feeMsg'),ch=W.FEE_RM!==h;W.FEE_RM=h;
 if(fm&&fm.textContent.indexOf('Together with')<0)fm.innerHTML='<div class="msg ok">🤝 Together with '+E(first(DT.card.name)||'your partner')+' · ONE Rider · you pay half the Delivery Fee : '+rm(h)+'</div>';
 if(ch||force){try{W.renderCart()}catch(e){}}}
function waitReady(cb){var n=0,iv=setInterval(function(){n++;if(D.getElementById('date')&&D.getElementById('slot')){clearInterval(iv);cb()}else if(n>40)clearInterval(iv)},250)}
function note(t){var m=D.createElement('div');m.style.cssText='position:fixed;left:12px;right:12px;bottom:16px;z-index:99991;background:'+NAVY+';color:#fff;padding:12px 14px;border-radius:12px;font-size:14px;max-width:480px;margin:0 auto';m.textContent=t;D.body.appendChild(m);setTimeout(function(){m.remove()},7000)}
function sheet(){if(!DT.list.length||D.getElementById('dtSheetBg'))return;var L=DT.list,pick=0;
 var bg=D.createElement('div');bg.id='dtSheetBg';
 var draw=function(){var c=L[pick],nm=first(c.name)||'your partner';
  bg.innerHTML='<div id="dtSheet" role="dialog" aria-labelledby="dtT"><div style="width:40px;height:4px;border-radius:2px;background:#CBD5E1;margin:0 auto 12px"></div>'+
   '<h2 id="dtT" style="margin:0 0 12px;font-size:20px;font-weight:800;color:'+NAVY+'">Deliver Together with '+E(nm)+'?</h2>'+
   (L.length>1?'<label class="lb" for="dtPick">Whose Delivery?</label><select id="dtPick" style="width:100%;margin:4px 0 10px">'+L.map(function(x,i){return '<option value="'+i+'"'+(i===pick?' selected':'')+'>'+E(first(x.name)||'Partner')+' · '+E(dShort(x.date))+' · '+E(slotTxt(x.slot))+'</option>'}).join('')+'</select>':'')+
   '<div class="dtcard"><div class="dtk" style="text-transform:uppercase;letter-spacing:.06em;font-weight:700">'+E(nm)+'\'s Delivery</div><div class="dtv" style="font-size:15px">'+E(dLong(c.date))+'</div><div style="font-size:14px">'+E(slotTxt(c.slot))+' · '+(c.handover==='door'?'Door-to-Door':'Drop-Off Point')+'</div><div class="dtk" style="margin-top:4px">'+E(c.address)+'</div></div>'+
   '<div style="margin:12px 0">'+steps(['Your Order goes on '+E(nm)+'\'s Rider, same Day, Time Slot and Address.','You pay half the Delivery Fee : <b>'+rm(c.half)+'</b> instead of '+rm(c.fee)+'.',E(nm)+' gets the other half back as AERA Credit.'])+'</div>'+
   '<button type="button" class="dtb" id="dtYes">Yes, Deliver Together</button><button type="button" class="dtb2" id="dtNo" style="margin-top:10px">No, my own Delivery</button></div>';
  var s=bg.querySelector('#dtPick');if(s)s.onchange=function(){pick=+s.value;draw()};
  bg.querySelector('#dtYes').onclick=function(){bg.remove();dtOn(L[pick])};bg.querySelector('#dtNo').onclick=function(){bg.remove();paintBox()}};
 draw();bg.addEventListener('click',function(e){if(e.target===bg){bg.remove();paintBox()}});D.body.appendChild(bg)}
function setVal(id,v){var e=D.getElementById(id);if(!e)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}
function dtOn(c){DT.on=true;DT.card=c;DT.busy=true;
 try{if(W.FUL!=='delivery')W.setFul('delivery')}catch(e){}
 try{W.setCourier&&W.setCourier('lalamove')}catch(e){}
 try{var r=D.querySelector('input[name="ho"][value="'+(c.handover==='door'?'door':'drop')+'"]');if(r)r.checked=true;W.setHandover(c.handover==='door'?'door':'drop')}catch(e){}
 setVal('date',c.date);
 setTimeout(function(){var s=D.getElementById('slot');if(s){if(![].some.call(s.options,function(o){return o.value===c.slot})){var o=D.createElement('option');o.value=c.slot;o.textContent=slotTxt(c.slot);s.appendChild(o)}setVal('slot',c.slot)}
  try{if(c.geo&&c.geo.length>=2)W.GEO={lat:+c.geo[0],lng:+c.geo[1],km:c.geo[2]!=null?+c.geo[2]:0,label:c.address}}catch(e){}
  try{W.addrFillFrom&&W.addrFillFrom(c.address)}catch(e){}
  DT.busy=false;try{W.refee()}catch(e){}paintBox()},200)}
function dtOff(){DT.on=false;DT.card=null;try{W.refee()}catch(e){}paintBox()}
function paintBox(){var host=D.getElementById('deliveryBox');if(!host)return;var b=D.getElementById('dtBox');var show=W.FUL==='delivery'&&(DT.on||DT.list.length);
 [D.getElementById('deliveryBox'),D.getElementById('date'),D.getElementById('slot'),D.getElementById('handoverBox')].forEach(function(el){if(!el)return;var t=el.id==='deliveryBox'?[].slice.call(el.children).filter(function(x){return x.id!=='dtBox'}):[el];t.forEach(function(x){x.classList.toggle('dtlock',DT.on)})});
 if(!show){if(b)b.remove();return}
 if(!b){b=D.createElement('div');b.id='dtBox';b.style.cssText='margin:0 0 12px';host.insertBefore(b,host.firstChild)}
 var c=DT.card;
 b.innerHTML='<label class="lb" for="dtSel">Deliver Together with</label><select id="dtSel" style="width:100%;border:1.5px solid '+NAVY+'">'+DT.list.map(function(x,i){return '<option value="'+i+'"'+(c&&c.order_no===x.order_no?' selected':'')+'>'+E(first(x.name)||'Partner')+' · '+E(dShort(x.date))+' · '+E(slotTxt(x.slot))+'</option>'}).join('')+'<option value="-1"'+(c?'':' selected')+'>No, my own Delivery</option></select>'+
  (c?'<div class="dtcard" style="margin-top:8px"><div class="dtk">🔒 Same as '+E(first(c.name)||'your partner')+'</div><div class="dtv">'+E(dLong(c.date))+' · '+E(slotTxt(c.slot))+'</div><div class="dtk">'+E(c.address)+' · '+(c.handover==='door'?'Door-to-Door':'Drop-Off Point')+'</div><div style="font-size:13px;margin-top:4px;color:#146C43;font-weight:600">Delivery Fee : '+rm(c.half)+' ( half of '+rm(c.fee)+' )</div></div><div class="hint" style="margin-top:6px">Filled in from '+(first(c.name)?E(first(c.name))+'\'s':'their')+' Order and locked so both Orders match. Choose "No, my own Delivery" to change them.</div>':'');
 var s=b.querySelector('#dtSel');s.onchange=function(){var i=+s.value;if(i<0)dtOff();else dtOn(DT.list[i])}}

/* ================= Payment Successful : invite card ================= */
function success(){if(!D.getElementById('optDelivery'))return;var seen={};
 new MutationObserver(function(){var a=D.querySelector('.ar.ok');if(!a||a.__dt)return;var m=(a.textContent||'').match(/AERA-\d{6}-[A-Z0-9]{4}/);if(!m||!tok())return;a.__dt=1;var no=m[0];if(seen[no])return;seen[no]=1;
  var tries=0;(function go(){rpc('dt_invite',{p_order:no}).then(function(j){if(j&&j.ok&&j.card)return invite(a,j);if(j&&j.error==='not_found'&&++tries<6)setTimeout(go,4000)})})()}).observe(D.body,{childList:true,subtree:true})}
function invite(a,j){Promise.resolve(rpc('dt_list')).then(function(L){L=(Array.isArray(L)?L:[]).filter(function(x){return x.status==='accepted'&&x.wa});var p=L[0],c=j.card,nm=p?first(p.name)||'Your partner':'';
 var link='https://aeramealprep.net/checkout/?dt='+encodeURIComponent(j.token);
 var txt='Hi'+(p?' '+nm:'')+', my AERA Delivery is on '+dLong(c.date)+', '+slotTxt(c.slot)+'.\n\nOrdering too? Join my Rider and pay only half the Delivery Fee ( '+rm(c.half)+' ). Tap to order, Deliver Together is already picked :\n'+link;
 var box=D.createElement('div');box.style.cssText='text-align:left;background:#fff;border:2px solid '+YEL+';border-radius:16px;padding:14px;margin:12px 0';
 box.innerHTML='<div style="font-size:16px;font-weight:800;color:'+NAVY+';margin-bottom:6px">'+(p?E(nm)+' ordering too?':'Someone ordering too?')+'</div><div style="font-size:13.5px;line-height:1.5;margin-bottom:10px">Put their Order on your Rider. They pay half the Delivery Fee ( <b>'+rm(c.half)+'</b> ) and you get <b>'+rm(c.fee-c.half)+'</b> back as AERA Credit.</div>'+
  (p?'<a class="dtb" style="display:flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box" target="_blank" rel="noopener" href="https://wa.me/'+E(p.wa)+'?text='+encodeURIComponent(txt)+'">Send '+E(nm)+' the Link</a>':'')+
  '<a class="dtb2" style="display:flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box;margin-top:8px" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt)+'">'+(p?'Share with someone else':'Send the Link on WhatsApp')+'</a>'+
  '<div style="font-size:12px;color:#475569;margin-top:8px">If nobody joins, nothing changes for you.</div>';
 var h=a.querySelector('.sub');if(h&&h.parentNode)h.parentNode.insertBefore(box,h.nextSibling);else a.appendChild(box)})}

var n=0,iv=setInterval(function(){n++;var x=account(),y=checkout();if(y)success();if(x||y||n>60)clearInterval(iv)},500);
})();
