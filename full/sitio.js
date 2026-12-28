/* Skrash: interacciones propias */
(()=>{const{S,$,$$,by,pesos,esc,wa}=F;
const im=F.img,B=document.body,pz=i=>i.p?pesos(i.p):'Consultá el precio';
// Local elegido: cambia el color de la web y viaja en cada mensaje
let loc='';try{loc=localStorage.getItem('skrash.loc')||''}catch(e){}
const pinta=()=>{if(loc)B.dataset.l=loc;$$('[data-loc]').forEach(b=>{const s=b.dataset.loc===loc;b.setAttribute('aria-pressed',s);if('tx'in b.dataset)b.textContent=s?'Es tu local':'Elegir '+b.dataset.loc})};
// Un combo guarda un talle por prenda: 'M/42'
const txT=(i,t)=>i.pt?i.pt.map((p,j)=>p.n.toLowerCase()+' talle '+(t.split('/')[j]||'a definir')).join(', '):'talle '+(t||'a definir'),enLoc=()=>loc?' en '+loc:'';
B.addEventListener('click',e=>{const b=e.target.closest('[data-loc]');if(!b)return;loc=b.dataset.loc;try{localStorage.setItem('skrash.loc',loc)}catch(x){}pinta();F.aviso('Tu local: '+loc);hay();B.dispatchEvent(new Event('loc'))});
// Colores: cambian la foto de la prenda
B.addEventListener('click',e=>{const b=e.target.closest('[data-co]');if(!b)return;const c=b.closest('.pr,.fi');$$('[data-co]',c).forEach(x=>x.setAttribute('aria-pressed',x===b));$('.im img,#gr',c).src=im(b.dataset.co);const n=$('#cn');if(n&&c.matches('.fi')){n.textContent=b.dataset.cn;hay()}
 if(c.matches('.pr'))$$('a',c).forEach(a=>a.href=a.getAttribute('href').split('#')[0]+'#'+encodeURIComponent(b.dataset.cn))});
// Ficha
const fi=$('.fi'),it=fi&&by(fi.dataset.id);
const elT=()=>$$('.ta').map(F.val).join('/');
function hay(){if(it)$('#hay').href=wa(`Hola Skrash! ¿Tienen${enLoc()} esta prenda?\n${it.n}, color ${$('#cn').textContent}${$('.ta [aria-pressed=true]')?', '+txT(it,elT()):''}`)}
if(it){B.addEventListener('elige',hay);const q=decodeURIComponent(location.hash.slice(1)),b=q&&$$('.da [data-co]').find(x=>x.dataset.cn===q);if(b)b.click();hay();
 $$('[data-ft]').forEach(b=>b.onclick=()=>$('#gr').src=im(b.dataset.ft));
 $('[data-lleva]').onclick=()=>{F.sumar(it.id,$('#cn').textContent+'|'+(it.pt&&!elT().replace(/\//g,'')?'':elT()));F.aviso(it.n+': a la bolsa')}}
// Catálogo
const qui=$('#qui');if(qui){const cp=$('#cp'),v=()=>{const q=F.val(qui);$$('.riel').forEach(r=>{let n=0;$$('.pr',r).forEach(p=>{const ok=(q==='Todo'||p.dataset.c===q)&&(!cp.checked||by(p.dataset.id).p);p.hidden=!ok;n+=!!ok});r.hidden=!n;const a=$('.cats a[href="#'+r.id+'"]');if(a)a.hidden=!n})};
 const h=()=>{const q=location.hash.slice(1),b=$$('button',qui).find(x=>x.textContent===q);if(b){$$('button',qui).forEach(x=>x.setAttribute('aria-pressed',x===b));scrollTo(0,0)}v()};qui.addEventListener('elige',v);cp.onchange=v;addEventListener('hashchange',h);h()}
// Tu próximo look: de a una prenda
const maz=$('.maz');if(maz){let l=[],g=[];const lq=$('#lq'),si=$('#si'),no=$('#no'),
 mez=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
 dib=()=>{maz.innerHTML=l.slice(0,3).map(i=>`<figure><img src="${im(i.i)}" alt="${esc(i.n)}"><figcaption><span>${esc(i.n)}</span><b>${i.p?pesos(i.p):'Consultá'}</b></figcaption></figure>`).join('')||`<p class="fin">Ya viste todo.<br>${g.length?'Abajo están tus elegidos.':'Cambiá el filtro para seguir mirando.'}</p>`;si.disabled=no.disabled=!l.length},
 eleg=()=>{$('.eleg').hidden=!g.length;$('.eleg ul').innerHTML=g.map(i=>`<li><img src="${im(i.i)}" alt=""><span>${esc(i.n)}</span><br><button type="button" data-qt="${i.id}">Sacar</button></li>`).join('');$('.eleg h2').textContent='Tus elegidos ('+g.length+')';
  $('#lw').href='https://wa.me/?text='+encodeURIComponent('¿Qué te parece este look de Skrash?\n'+g.map(i=>'• '+i.n+(i.p?', '+pesos(i.p):'')).join('\n'))},
 arma=()=>{const q=F.val(lq);l=mez(S.items.filter(i=>(q==='Todo'||i.c===q)&&!g.includes(i)));dib()};
 let oc=0;const va=s=>{const f=$('figure',maz);if(!f||oc)return;oc=1;const i=l.shift();if(s)g.push(i);f.classList.add('sale');f.style.transform=`translateX(${s?120:-120}%) rotate(${s?14:-14}deg)`;f.style.opacity=0;setTimeout(()=>{oc=0;dib();eleg()},280)};
 si.onclick=()=>va(1);no.onclick=()=>va(0);lq.addEventListener('elige',arma);
 let x0=null,dx=0;maz.onpointerdown=e=>{if(!e.target.closest('figure')||oc)return;x0=e.clientX;dx=0;maz.setPointerCapture(e.pointerId)};maz.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;$('figure',maz).style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`};
 maz.onpointerup=maz.onpointercancel=e=>{if(x0===null)return;x0=null;if(e.type==='pointerup'&&Math.abs(dx)>70)va(dx>0);else $('figure',maz).style.transform=''};
 $('.eleg').addEventListener('click',e=>{const b=e.target.closest('[data-qt]');if(b){g=g.filter(i=>i.id!==b.dataset.qt);eleg()}});
 $('#lt').onclick=()=>{g.forEach(i=>F.sumar(i.id,i.col[0][0]+'|'));location.href='bolsa.html'};arma()}
// Bolsa
const li=$('.li');if(li){const en=$('#en'),fo=$('.bol form'),di=$('#di'),nom=$('#no'),col=x=>x.o.split('|')[0],tal=x=>x.o.split('|')[1]||'',fot=x=>im((by(x.id).col.find(c=>c[0]===col(x))||by(x.id).col[0])[1]);
 const msg=()=>{const falta=F.ped.some(x=>!by(x.id).p),v=F.val(en),t=F.total();$('.tot b').textContent=t?pesos(t):'A consultar';$('.nt').textContent=falta&&t?'Falta sumar lo que dice "Consultá el precio".':'';di.hidden=v!=='Envío';
  $('#wp').href=wa(`Hola Skrash!${nom.value.trim()?' Soy '+nom.value.trim()+'.':''} Quiero esto:\n`+F.ped.map(x=>`• ${x.q>1?x.q+' x ':''}${by(x.id).n}, ${col(x).toLowerCase()}, ${txT(by(x.id),tal(x))}, ${by(x.id).p?pesos(by(x.id).p*x.q):'precio a consultar'}`).join('\n')+`\n\nTotal: ${t?pesos(t)+(falta?' más lo que falta consultar':''):'a consultar'}${v?'\nEntrega: '+v+(v==='Envío'&&$('input',di).value.trim()?' a '+$('input',di).value.trim():''):''}`)};
 const marca=()=>{if(loc)$$('button',en).forEach(b=>b.setAttribute('aria-pressed',b.textContent==='Retiro en '+loc));msg()};
 F.cambio(()=>{const p=F.ped;$('.vac').hidden=!!p.length;fo.hidden=!p.length;
  li.innerHTML=p.map((x,j)=>{const i=by(x.id),k=esc(x.id+'|'+x.o);return`<li><img src="${fot(x)}" alt=""><div><a href="${F.url(i.id)}#${encodeURIComponent(col(x))}">${esc(i.n)}</a>${esc(col(x))}<br>${(i.pt||[{n:'',o:i.o}]).map((p,h)=>{const v=tal(x).split('/')[h]||'';return`<select data-j="${j}" aria-label="Talle de ${esc(p.n||i.n)}"><option value="">${p.n?esc(p.n)+': talle a definir':'Talle a definir'}</option>${p.o.map(o=>`<option value="${o}"${o===v?' selected':''}>${p.n?esc(p.n)+': '+o:o}</option>`).join('')}</select>`}).join('')}</div><div class="dr"><p class="su">${i.p?pesos(i.p*x.q):'A consultar'}</p><div class="ca"><button type="button" data-n="${j}|-1" aria-label="Uno menos">−</button><span>${x.q}</span><button type="button" data-n="${j}|1" aria-label="Uno más">+</button></div></div></li>`}).join('');msg()});
 li.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;const[j,n]=b.dataset.n.split('|').map(Number),x=F.ped[j];F.cant(x.id,x.o,x.q+n)});
 li.addEventListener('change',e=>{const x=F.ped[e.target.dataset.j],o=col(x)+'|'+$$('select',e.target.closest('li')).map(s=>s.value).join('/'),y=F.ped.find(z=>z.id===x.id&&z.o===o);if(y){y.q+=x.q;F.cant(x.id,x.o,0)}else{x.o=o;F.emite()}});
 en.addEventListener('elige',msg);fo.addEventListener('input',msg);fo.onsubmit=e=>e.preventDefault();B.addEventListener('loc',marca);marca()}
pinta();

})();
