const vm=require('vm'),fs=require('fs'),assert=require('assert/strict');
class E{constructor(tag='div'){this.tagName=tag;this.children=[];this.dataset={};this.attrs={};this.className='';this._text='';this.classList={toggle:(k,on)=>{let s=new Set(this.className.split(' ').filter(Boolean));if(on===undefined)on=!s.has(k);if(on)s.add(k);else s.delete(k);this.className=[...s].join(' ')},add:k=>this.classList.toggle(k,true),remove:k=>this.classList.toggle(k,false)};this.style={setProperty(){}}}get lastChild(){return this.children.at(-1)}set textContent(x){this._text=String(x);this.children=[]}get textContent(){return this._text+this.children.map(c=>c.textContent??c).join('')}append(...c){c.forEach(x=>{if(typeof x==='object')x.parent=this;this.children.push(x)})}replaceChildren(...c){this.children=[];this._text='';this.append(...c)}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(s){const r=[];const walk=e=>{for(const c of e.children){if(typeof c!=='object')continue;if(s==='.word'&&c.className.split(' ').includes('word')||s==='.letterLine'&&c.className.split(' ').includes('letterLine')||s==='[data-tab]'&&c.dataset.tab||s==='[data-token]'&&c.dataset.token)r.push(c);walk(c)}};walk(this);return r}querySelector(s){return this.querySelectorAll(s)[0]||null}after(e){this.parent.children.splice(this.parent.children.indexOf(this)+1,0,e);e.parent=this.parent}scrollIntoView(){}}
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8'),root=new E(),map={};for(const match of html.split('<script>')[0].matchAll(/id="([^"]+)"/g)){const e=new E();e.id=match[1];map[e.id]=e;root.append(e)}for(const t of ['reader','alphabet','garden','about']){const e=new E('button');e.dataset.tab=t;root.append(e)}
const saved=new Map(),document={getElementById:id=>map[id]||null,createElement:t=>new E(t),createTextNode:t=>t,querySelectorAll:s=>root.querySelectorAll(s),querySelector:s=>root.querySelector(s),body:root,documentElement:new E()};
const context={document,window:{},localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)},crypto:require('crypto').webcrypto,setTimeout:()=>0,speechSynthesis:{getVoices:()=>[]},console,confirm:()=>true};vm.createContext(context);vm.runInContext(html.split('<script>')[1].split('</script>')[0],context);const run=s=>vm.runInContext(s,context);assert.equal(run('TOKENS.length'),52);assert.equal(map.verses.children.length,5);assert.equal(map.letters.children.length,27);run("touch('01Nvk')");assert.match(map.wordRef.textContent,/Sound/);assert.match(map.readerStatus.textContent,/No local Hebrew voice/);run("touch('01Nvk')");assert.match(map.wordContent.textContent,/bara/);for(let i=0;i<5;i++)run("touch('01Nvk')");assert.match(map.wordContent.textContent,/Advanced analysis/);assert.match(map.wordContent.textContent,/ברא/);run("touch('01Nvk')");assert.equal(run("steps.get('01Nvk')"),0);run("changeTab('garden')");assert.match(map.gardenItems.textContent,/create/);run('endReading()');assert.equal(JSON.parse(saved.get('hrl.reader.v0.1')).sessions.length,1);run('endReading()');assert.equal(JSON.parse(saved.get('hrl.reader.v0.1')).sessions.length,1);context.localStorage.setItem=()=>{throw Error('quota')};run("touch('01Nvk')");assert.match(run('storageIssue'),/unavailable or full/);assert.ok(run('pending.length')>0);console.log('PASS DOM-mock: 52 tokens / 5 verses / 27 letters / 7 reveal stages / wrap / no-voice / Garden / session idempotence / quota warning');
context.localStorage.setItem=(k,v)=>saved.set(k,v);
run("touch('01TyA')");
assert.ok(run("validateProfile(profile)"));
const initialStage=run("steps.get('01TyA')");
run("navigateToken('01x9c','01TyA')");
assert.equal(run("steps.get('01x9c')"),undefined);
assert.equal(run("steps.get('01TyA')"),initialStage);
assert.match(map.wordRef.textContent,/Genesis 1:2 · Text/);
assert.equal(run("learningSnapshot(profile.events).related"),1);
run("changeTab('garden')");
assert.match(map.gardenItems.textContent,/1 explored of 6 occurrences/);
assert.match(map.gardenItems.textContent,/Not yet explored/);
assert.equal(run("validateProfile({...profile,events:[...profile.events,profile.events[0]]})"),false);
assert.equal(run("validateProfile({...profile,events:[{...profile.events[0],tokenId:'missing'}]})"),false);
assert.equal(run("validateProfile({...profile,events:[{...profile.events[0],stage:'1'}]})"),false);
// Prevent stale tab from overwriting another tab's storage.
const stable=saved.get('hrl.reader.v0.1');saved.set('hrl.reader.v0.1','{"events":[],"sessions":[],"resume":null}');
run("touch('01TyA')");
assert.match(run('storageIssue'),/another tab/);
assert.equal(saved.get('hrl.reader.v0.1'),'{"events":[],"sessions":[],"resume":null}');
saved.set('hrl.reader.v0.1',stable);
run("readProfile()");
assert.equal(run("validateProfile(profile)"),true);
assert.equal(run("learningSnapshot(profile.events).related"),1);
saved.set('hrl.reader.v0.1','INVALID');
run("readProfile()");
run("touch('01TyA')");
assert.equal(saved.get('hrl.reader.v0.1'),'INVALID');
assert.match(run('storageIssue'),/Original storage is protected/);
console.log('PASS v0.2: lexical index / opt-in manual navigation / no auto reveal / stage isolation / pure snapshot / duplicate and malformed event validation / stale tab / corrupt data protection');
