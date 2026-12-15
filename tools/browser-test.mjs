import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
  const slugs=['wire-loop','enamel-pour','bloom-glint','furnace-aperture','sector-gauge','glass-clarity','die-set','cool-halo'];
  const tags=slugs.map(slug=>'enamel-orbit-'+slug);
  const testCases=[
    ['wire-loop','slider','Loop opening','End',{value:100},640],
    ['enamel-pour','button','Fill one cell','Enter',{count:1},880],
    ['bloom-glint','checkbox','Violet','Space',{layers:7},640],
    ['furnace-aperture','button','Furnace aperture','Space',{open:true},870],
    ['sector-gauge','button','Rotate clockwise','Space',{count:1},640],
    ['glass-clarity','combobox','Glass finish','End',{material:'clear'},640],
    ['die-set','slider','Horizontal die offset','Home',{yaw:-24,pitch:11},640],
    ['cool-halo','slider','Visual cooling level','End',{value:100},920],
  ];
  const frames=[];
  for(const setting of [{width:1000,height:830,reducedMotion:'no-preference'},{width:390,height:800,reducedMotion:'reduce',hasTouch:true}]){
    const page=await browser.newPage({viewport:{width:setting.width,height:setting.height},reducedMotion:setting.reducedMotion,hasTouch:Boolean(setting.hasTouch)});
    const errors=[];page.on('pageerror',err=>errors.push(String(err)));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
    assert.equal((await page.goto(origin+'/')).status(),200);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
    for(const [slug,role,name,key,payload,ms] of testCases){
      const tag='enamel-orbit-'+slug;
      assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
      const element=page.locator(tag), canvas=element.locator('canvas');
      await canvas.waitFor();
      assert.deepEqual(await page.evaluate(tags=>tags.filter(tag=>customElements.get(tag)),tags),[tag]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.evaluate(()=>{window.__event=null;document.addEventListener('enamel-orbit-change',e=>{window.__event={detail:e.detail,bubbles:e.bubbles,composed:e.composed,target:e.target.localName};});});
      const pixels=()=>canvas.evaluate(c=>c.toDataURL());
      const before=await pixels();
      const control=element.getByRole(role,{name,exact:true});
      if(setting.hasTouch&&role==='button')await control.tap();
      else {await control.focus();await control.press(key);if(role==='combobox')await control.press('Enter');}
      assert.deepEqual(await page.evaluate(()=>window.__event),{detail:payload,bubbles:true,composed:true,target:tag});
      if(setting.reducedMotion==='reduce'){
        const final=await pixels();assert.notEqual(before,final,tag+' has a changed end state');await page.waitForTimeout(58);assert.equal(await pixels(),final);
      }else{
        await page.waitForTimeout(Math.round(ms*.56));const middle=await pixels();
        await page.waitForTimeout(ms*.58);const final=await pixels();
        assert.notEqual(final,before,tag+' changed its artwork');
        if(['wire-loop','enamel-pour','furnace-aperture','cool-halo'].includes(slug)){
          assert.notEqual(middle,before,tag+' has a visible intermediate state');
          assert.notEqual(middle,final,tag+' has meaningful follow-through');
        }
        if(process.env.ENAMEL_QA)frames.push({slug,images:[before,middle,final]});
      }
    }
    assert.equal((await page.goto(origin+'/examples/studio-recipe/')).status(),200);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const settings=async()=>JSON.parse(await page.locator('#preset').textContent());
    assert.deepEqual(await settings(),{wire:32,glass:'translucent',die:{yaw:-8,pitch:11}});
    await page.evaluate(()=>{window.recipeEvents=0;document.addEventListener('enamel-orbit-change',()=>window.recipeEvents++);});
    await page.getByRole('button',{name:'Apply example preset'}).click();
    assert.deepEqual(await settings(),{wire:64,glass:'clear',die:{yaw:5,pitch:-4}});
    assert.equal(await page.evaluate(()=>window.recipeEvents),0);
    await page.locator('enamel-orbit-wire-loop').getByRole('slider',{name:'Loop opening'}).press('End');
    assert.deepEqual(await settings(),{wire:100,glass:'clear',die:{yaw:5,pitch:-4}});
    assert.equal(await page.evaluate(()=>window.recipeEvents),1);
    await page.getByRole('button',{name:'Restore initial values'}).click();
    assert.deepEqual(await settings(),{wire:32,glass:'translucent',die:{yaw:-8,pitch:11}});
    assert.equal(await page.evaluate(()=>window.recipeEvents),1);
    assert.deepEqual(errors,[]);
    console.log('Browser passed gallery and 8 isolated routes at '+setting.width+' px ('+setting.reducedMotion+'), native controls, events, Canvas responses and reduced-motion parity');
    await page.close();
  }
  if(process.env.ENAMEL_QA){
    const board=await browser.newPage({viewport:{width:1450,height:900}});
    const titles={'wire-loop':'Wire Loop','enamel-pour':'Enamel Pour','furnace-aperture':'Furnace Aperture'};
    await board.setContent('<style>*{box-sizing:border-box}body{margin:0;padding:30px;background:#2a3344;color:#f4e5c4;font:16px/1.3 system-ui}article{background:#3f465d;margin:16px 0;padding:17px;border-radius:14px;border:1px solid #baa47666}h2,p{margin:5px 0 9px}div{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}figure{margin:0}img{width:100%;border-radius:7px;display:block}figcaption{margin-top:7px;color:#e5d6af}</style><h1>Enamel Orbit · glass response study</h1><p>Chromium frames captured from the browser-native controls after activation.</p>'+frames.filter(f=>titles[f.slug]).map(f=>'<article><h2>'+titles[f.slug]+'</h2><div>'+f.images.map((im,i)=>'<figure><img src="'+im+'"><figcaption>'+['Untouched','Material begins to respond','Settled output'][i]+'</figcaption></figure>').join('')+'</div></article>').join(''));
    await board.screenshot({path:process.env.ENAMEL_QA,fullPage:true});
  }
}finally{await browser?.close();server.close();}
