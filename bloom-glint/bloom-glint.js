const tag='enamel-orbit-bloom-glint', initial=Object.freeze({"layers": 3}), duration=640, kind='layers';
const clamp=(n,min,max)=>Math.min(max,Math.max(min,Math.round(n)));
const span=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const lerp=(a,b,x)=>a+(b-a)*x;
const ease=t=>t*t*(3-2*t);
export class EnamelOrbitBloomGlint extends HTMLElement{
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
  </style><section><header><span>EO / 03 · BLOOM GLINT</span><output aria-live="polite"></output></header><canvas width="640" height="260" aria-hidden="true"></canvas><div class="controls"><fieldset><legend>Glass petals</legend><label><input type="checkbox" data-layer="1" checked>Teal</label><label><input type="checkbox" data-layer="2" checked>Rose</label><label><input type="checkbox" data-layer="4">Violet</label></fieldset></div></section>`;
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
  
wash('#49364a','#283848');ellipse(320,149,224,94,'#171b2c83');ellipse(320,122,221,96,gradient('#bf9b69','#584958',98,33,537,213));ellipse(320,116,209,87,'#2d3648');
const pigments=['#558880','#b25973','#87699c'];
for(let j=0;j<3;j++){
 const bit=1<<j,v=lerp((a.layers&bit)?1:0,(b.layers&bit)?1:0,ease(span(t,.08*j,1)));
 c.save();c.translate(320,121);c.rotate((j-1)*.59);
 c.beginPath();c.moveTo(-13,34);c.bezierCurveTo(-99,21,-137,-40,-103,-62);c.bezierCurveTo(-56,-79,24,-46,28,-6);c.bezierCurveTo(28,13,7,27,-13,34);c.closePath();
 c.fillStyle='#302e43';c.fill();c.save();c.clip();
 c.globalAlpha=v;
 c.fillStyle=gradient('#d4a39b',pigments[j],-98,-66,35,35);c.fillRect(-138,-83,184,126);
 ellipse(-61+v*20,-26,44,8,'#f6ead377');c.restore();
 c.strokeStyle=v>.48?'#eac793':'#977456';c.lineWidth=2.3;c.stroke();
 line([[-109,-63],[-79,-60],[-60,-49]],'#ffe4ad80',1.4);c.restore();
}
ellipse(313,145,21,17,gradient('#e5c499','#755263',300,130,330,163));

 }
}
if(!customElements.get(tag))customElements.define(tag,EnamelOrbitBloomGlint);
