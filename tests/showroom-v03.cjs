
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const code=fs.readFileSync("lab-v03.html","utf8").match(/<script>([\s\S]*?)<\/script>/)[1];
class E{
  constructor(){this.value="";this.checked=false;this.children=[];this.style={};this.lastChild={textContent:""};this.classList={add(){},remove(){},toggle(){}}}
  replaceChildren(...v){this.children=v;this.value=""} add(o){this.children.push(o)} append(o){this.children.push(o)} setAttribute(){} setPointerCapture(){} addEventListener(ev,fn){this[ev]=fn}
  get selectedOptions(){return this.children.filter(o=>o.value===this.value)}
}
const els=new Map(), get=id=>{if(!els.has(id))els.set(id,new E());return els.get(id)};
for(const [id,value] of Object.entries({rch:"1",ych:"1",cc0:"80",cc1:"81",cc2:"82",cc3:"83",cc4:"85"}))get(id).value=value;
const pads=Array.from({length:5},()=>new E()),voiceButtons=Array.from({length:3},()=>new E());
const rc={name:"MIDISPORT Uno",id:"rc",state:"connected",sent:[],send(b){this.sent.push(Array.from(b))}};
const yam={name:"Digital Keyboard-1",id:"yam",state:"connected",sent:[],send(b){this.sent.push(Array.from(b))}};
const midi={outputs:new Map([["rc",rc],["yam",yam]])};
const ctx={document:{getElementById:get,querySelectorAll:s=>s===".pad"?pads:voiceButtons,createElement:()=>new E(),addEventListener(){}},window:{addEventListener(){}},navigator:{requestMIDIAccess:async()=>midi},localStorage:{getItem(){return null},setItem(){}},Option:class{constructor(textContent,value){this.textContent=textContent;this.value=value}},performance:{now:()=>0},setTimeout:f=>f(),console};
ctx.document.fullscreenEnabled=true;
ctx.document.documentElement={async requestFullscreen(){ctx.document.fullscreenElement=this}};
ctx.document.exitFullscreen=async()=>{ctx.document.fullscreenElement=null};
vm.runInNewContext(code,ctx);
(async()=>{
assert(pads.every(p=>p.disabled));
assert.equal(get("fullscreen").textContent,"⛶");await get("fullscreen").onclick();assert.equal(get("fullscreen").title,"Quitter le plein écran");await get("fullscreen").onclick();assert.equal(get("fullscreen").title,"Plein écran");
get("simulate").onclick();
await pads[2].onclick();await pads[4].onclick();assert.equal(rc.sent.length,0);assert.equal(get("rhythmState").textContent,"ON simulé");await pads[4].onclick();assert.equal(get("rhythmState").textContent,"OFF simulé");
await get("connect").onclick();
assert.equal(get("rc").value,"rc");assert.equal(get("yam").value,"yam");
assert.equal(pads[0].disabled,false);assert.equal(pads[2].disabled,true);assert.equal(pads[4].disabled,true);
assert.deepEqual(yam.sent,[[176,0,0],[176,32,112],[192,0]]);assert.equal(get("voiceState").textContent,"Piano · envoyé");yam.sent.length=0;
await pads[0].onclick();await pads[1].onclick();
assert.deepEqual(rc.sent,[[176,80,127],[176,80,0],[176,81,127],[176,81,0]]);
get("track2ok").checked=true;get("track2ok").onchange();assert.equal(pads[2].disabled,false);
await pads[2].onclick();await pads[3].onclick();
assert.deepEqual(rc.sent.slice(4),[[176,82,127],[176,82,0],[176,83,127],[176,83,0]]);
await pads[4].onclick();assert.equal(rc.sent.length,8);
get("rhythmOk").checked=true;get("rhythmOk").onchange();assert.equal(pads[4].disabled,false);
await pads[4].onclick();await pads[4].onclick();assert.deepEqual(rc.sent.slice(8),[[176,85,127],[176,85,0],[176,85,127],[176,85,0]]);
assert.equal(yam.sent.length,0);assert.equal(get("rhythmState").textContent,"Bascule envoyée");
const keys=get("keyboard").children;assert.equal(keys.length,24);
const note=keys[0];note.onpointerdown({pointerId:1,preventDefault(){}});note.onpointerdown({pointerId:2,preventDefault(){}});
midi.onstatechange();
assert.deepEqual(yam.sent,[[144,60,90]]);
note.pointerup({pointerId:1});assert.equal(yam.sent.length,1);note.pointercancel({pointerId:2});
assert.deepEqual(yam.sent,[[144,60,90],[128,60,0]]);
keys[1].onpointerdown({pointerId:3,preventDefault(){}});get("panic").onclick();
assert.deepEqual(yam.sent.slice(2),[[144,62,90],[128,62,0],[176,123,0]]);
yam.sent.length=0;voiceButtons[1].onclick();assert.deepEqual(yam.sent,[[176,0,0],[176,32,112],[192,48]]);assert.equal(get("voiceState").textContent,"Strings · envoyé");
yam.sent.length=0;voiceButtons[2].onclick();assert.deepEqual(yam.sent,[[176,0,0],[176,32,112],[192,33]]);assert.equal(get("voiceState").textContent,"Finger Bass · envoyé");
const bass=get("keyboard").children[0];bass.onpointerdown({pointerId:4,preventDefault(){}});bass.pointerup({pointerId:4});assert.deepEqual(yam.sent.slice(3),[[144,36,90],[128,36,0]]);
voiceButtons[0].onclick();assert.deepEqual(yam.sent.slice(5),[[176,0,0],[176,32,112],[192,0]]);
get("yam").value="rc";get("yam").onchange();assert(pads.every(p=>p.disabled));assert(voiceButtons.every(b=>b.disabled));
console.log("V0.3.1: simulation, port routing, five RC CC pulses, rhythm/track guards, 3 Yamaha voices, bass range, polyphonic release, panic, port conflict OK");
})().catch(err=>{console.error(err);process.exitCode=1});
