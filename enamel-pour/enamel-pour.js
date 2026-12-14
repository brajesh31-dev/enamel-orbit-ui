const tag='enamel-orbit-enamel-pour', initial=Object.freeze({"count": 0}), duration=880, kind='count';
const clamp=(n,min,max)=>Math.min(max,Math.max(min,Math.round(n)));
const span=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const lerp=(a,b,x)=>a+(b-a)*x;
const ease=t=>t*t*(3-2*t);
export class EnamelOrbitEnamelPour extends HTMLElement{
 #state={...initial};#frame=0;#canvas;#root;#body;#output;#motion;#current;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
  this.#root.innerHTML=`<style>
  :host{display:block;color:#eee9d4;font:15px/1.45 system-ui,sans-serif}
  section{padding:clamp(16px,4vw,28px);border-radius:15px;border:1px solid #b9a5ac70;background:linear-gradient(145deg,#514052,#2c3c4b 55%,#263746);box-shadow:0 17px 46px #1020286e,inset 0 0 0 4px #46425599,inset 0 0 0 5px #c7a58364}
  header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.2em 1em;color:#efd5b4;font:700 12px ui-monospace,monospace;letter-spacing:.1em}output{color:#e8eed1;font-size:13px;letter-spacing:0}
  canvas{display:block;width:100%;height:auto;aspect-ratio:640/260;margin:12px auto 15px;border-radius:10px;background:#2a3732;border:1px solid #d3ba8c63;box-sizing:border-box}
  .controls{display:flex;align-items:end;flex-wrap:wrap;gap:7px 14px}
  label{font-weight:650;flex:1;min-width:min(100%,152px)}input[type=range]{display:block;width:100%;height:44px;margin:0;accent-color:#f1c378}input[type=checkbox]{accent-color:#dbbf81}
  select,button{min-height:44px;background:#4b465b;color:#ffebc4;border:1px solid #b59696;border-radius:7px;padding:0 10px;font:inherit;cursor:pointer}
  select{display:block;margin-top:4px}button[aria-pressed=true]{background:#bd9662;color:#1d2825}button[aria-disabled=true]{opacity:.68;cursor:default}
  fieldset{padding:0;margin:0;border:0;width:100%;display:flex;gap:6px;flex-wrap:wrap}legend{font-weight:650;margin-bottom:5px}fieldset label{min-width:0;flex:0 1 auto;display:inline-flex;gap:4px;align-items:center;min-height:44px;padding:0 7px;border:1px solid #a99267;border-radius:6px;cursor:pointer}
  :is(button,input,select):focus-visible,label:has(:focus-visible){outline:2px solid white;outline-offset:3px}
  </style><section><header><span>EO / 02 · ENAMEL POUR</span><output aria-live="polite"></output></header><canvas width="640" height="260" aria-hidden="true"></canvas><div class="controls"><button type="button" data-stamp>Fill one cell</button><button type="button" data-clear>Clear enamel cells</button></div></section>`;
  this.#body=this.#root.querySelector('section');this.#output=this.#root.querySelector('output');this.#canvas=this.#root.querySelector('canvas');
  this.#body.addEventListener('input',e=>{
   if(e.target.dataset.key)this.#set({...this.#state,[e.target.dataset.key]:+e.target.value},true);
   if(e.target.dataset.layer)this.#set({...this.#state,layers:this.#state.layers^+e.target.dataset.layer},true);
  });
  this.#body.addEventListener('change',e=>{if(e.target.hasAttribute('data-material'))this.#set({material:e.target.value},true);});
  this.#body.addEventListener('click',e=>{
   const press=e.target.closest('button'); if(!press)return;
   if(press.hasAttribute('data-gate'))this.#set({open:!this.#state.open},true);
   if(press.hasAttribute('data-turn'))this.#set({count:(this.#state.count+1)%4},true);
   if(press.hasAttribute('data-prev'))this.#set({count:(this.#state.count+3)%4},true);
   if(press.hasAttribute('data-stamp'))this.#set({count:this.#state.count+1},true);
   if(press.hasAttribute('data-clear'))this.#set({count:0},true);
   if(press.hasAttribute('data-next'))this.#set({value:this.#state.value+20},true);
   if(press.hasAttribute('data-back'))this.#set({value:this.#state.value-20},true);
   if(press.hasAttribute('data-center'))this.#set({yaw:0,pitch:0},true);
  });
 }
 connectedCallback(){
  for(const key in initial){
   if(key==='open'){this.#state.open=this.hasAttribute('open')||this.#state.open;continue;}
   const attr=key==='material'?'value':key;
   if(this.hasAttribute(attr))this.#state[key]=this.#normalized(key,this.getAttribute(attr),this.#state[key]);
  }
  this.#sync();this.#paint(this.#state,this.#state,1);
 }
 disconnectedCallback(){cancelAnimationFrame(this.#frame);this.#frame=0;}
 get value(){return kind==='angles'?{...this.#state}:this.#state[kind];}
 set value(raw){this.#set(kind==='angles'?raw:{[kind]:raw},false);}
 get open(){return Boolean(this.#state.open);}
 set open(raw){if(kind==='open')this.#set({open:Boolean(raw)},false);}
 #normalized(key,raw,old){
  if(key==='open')return Boolean(raw);
  if(key==='material')return ['frosted','translucent','clear'].includes(raw)?raw:old;
  if(!Number.isFinite(Number(raw)))return old;
  if(key==='layers')return clamp(Number(raw),0,7);
  if(key==='count')return clamp(Number(raw),0,tag.endsWith('sector-gauge')?3:4);
  if(key==='yaw'||key==='pitch')return clamp(Number(raw),-24,24);
  if(tag.endsWith('traverse'))return clamp(Number(raw)/20,0,5)*20;
  return clamp(Number(raw),0,100);
 }
 #set(next,user){
  if(!next||typeof next!=='object')return;
  const prior=this.#state, state={...prior};
  for(const [key,raw] of Object.entries(next)){if(key in initial)state[key]=this.#normalized(key,raw,state[key]);}
  if(Object.keys(state).every(k=>prior[k]===state[k]))return;
  this.#state=state;this.#sync();cancelAnimationFrame(this.#frame);this.#frame=0;
  if(this.isConnected){
   if(!user||this.#motion.matches)this.#paint(state,state,1);
   else {
    const start=performance.now(), from=this.#current??prior;
    const tick=now=>{
     const elapsed=this.#motion.matches?1:Math.min(1,(now-start)/duration);
     this.#paint(from,state,elapsed);
     this.#frame=elapsed<1?requestAnimationFrame(tick):0;
    };
    this.#frame=requestAnimationFrame(tick);
   }
  }
  if(user)this.dispatchEvent(new CustomEvent('enamel-orbit-change',{detail:{...state},bubbles:true,composed:true}));
 }
 #sync(){
  const s=this.#state;
  this.#output.value=kind==='count'?(tag.endsWith('sector-gauge')?(s.count*90)+'° sector':s.count+' of 4 enamel cells'):kind==='layers'?[1,2,4].filter(b=>s.layers&b).length+' active petals':kind==='angles'?'X '+s.yaw+' / Y '+s.pitch+' mm':kind==='material'?({frosted:'Frosted enamel',translucent:'Translucent enamel',clear:'Clear enamel'})[s.material]:kind==='open'?(s.open?'Aperture open':'Aperture sealed'):s.value+'%';
  for(const input of this.#root.querySelectorAll('[data-key]')){
   const key=input.dataset.key;input.value=String(s[key]);input.setAttribute('aria-valuetext',s[key]+(kind==='angles'?' millimeters':' percent'));
  }
  for(const input of this.#root.querySelectorAll('[data-layer]'))input.checked=Boolean(s.layers&+input.dataset.layer);
  const select=this.#root.querySelector('select');if(select)select.value=s.material;
  const gate=this.#root.querySelector('[data-gate]');if(gate)gate.setAttribute('aria-pressed',String(s.open));
  for(const [selector,disabled] of [['[data-stamp]',s.count===4],['[data-clear]',s.count===0],['[data-next]',s.value===100],['[data-back]',s.value===0]]){
   const button=this.#root.querySelector(selector);if(button)button.setAttribute('aria-disabled',String(disabled));
  }
 }
 #paint(a,b,t){
  const c=this.#canvas.getContext('2d');if(!c)return;
  this.#current=t>=1?b:Object.fromEntries(Object.keys(a).map(k=>[k,(k==='value'||k==='yaw'||k==='pitch')?lerp(a[k],b[k],ease(t)):t<.46?a[k]:b[k]]));
  const gradient=(ca,cb,x,y,u,v)=>{const g=c.createLinearGradient(x,y,u,v);g.addColorStop(0,ca);g.addColorStop(1,cb);return g;};
  const wash=(ca,cb)=>{c.fillStyle=gradient(ca,cb,50,0,590,253);c.fillRect(0,0,640,260);};
  const panel=(x,y,w,h,fill,edge,r=7)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=1.4;c.stroke();};
  const ellipse=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();};
  const path=p=>{c.beginPath();c.moveTo(...p[0]);for(const v of p.slice(1))c.lineTo(...v);};
  const line=(p,color,width)=>{path(p);c.strokeStyle=color;c.lineWidth=width;c.stroke();};
  const poly=(p,fill)=>{path(p);c.closePath();c.fillStyle=fill;c.fill();};
  const grain=(x,y,w,h)=>{for(let i=0;i<155;i++){const a=x+(i*541%997)/997*w,b=y+(i*i*81+i*171)%977/977*h;line([[a,b],[a+2+i%6,b-1+(i%4)*.38]],i%2?'#664c391e':'#fff0c947',.64);}};
  c.globalAlpha=1;c.globalCompositeOperation='source-over';c.lineJoin='round';c.lineCap='round';
  
const active=b.count>a.count?b.count-1:-1,tap=ease(span(t,.13,.72));
wash('#3e3344','#243136');panel(52,55,535,160,gradient('#71584d','#514453',52,55,583,215),'#d2a27a',23);grain(68,72,501,122);
const glaze=['#497ea0','#528d77','#a24e5d','#84699b'];
for(let j=0;j<4;j++){
 const x=135+j*122,f=j<b.count?(j===active?ease(span(t,.31,.93)):1):0;
 c.beginPath();c.moveTo(x-49,91);c.quadraticCurveTo(x,64,x+50,97);c.lineTo(x+44,161);c.quadraticCurveTo(x,192,x-47,160);c.closePath();
 c.strokeStyle='#e0b77f';c.lineWidth=4.3;c.stroke();c.fillStyle='#3e3846';c.fill();
 c.save();c.clip();if(f>0){
  const y=190-109*f;
  c.beginPath();c.moveTo(x-56,y);c.bezierCurveTo(x-18,y-13,x+17,y+10,x+55,y-3);c.lineTo(x+55,196);c.lineTo(x-56,196);c.closePath();c.fillStyle=gradient('#dcb899',glaze[j],0,57,0,199);c.fill();
  ellipse(x-8,y+9,30*f,7,'#f5d7a46e');for(let k=0;k<17;k++)ellipse(x-31+(k*11)%59,y+13+(k*19)%40,1+k%3*.33,1.3,'#e4cb9a65');
 }c.restore();
}
const x=135+Math.max(0,active>=0?active:b.count-1)*122;
if(active>=0&&t>.25&&t<.77){line([[x,48],[x-5,59+112*tap]],'#efb879',2.9);ellipse(x-4,63+106*tap,3.7,5,'#ffe1ac');}
panel(x-36,24,73,29,gradient('#bd9480','#574653',x,25,x,53),'#ebc594',8);ellipse(x,51,8,4,'#382e3d');

 }
}
if(!customElements.get(tag))customElements.define(tag,EnamelOrbitEnamelPour);
