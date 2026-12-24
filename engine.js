(function (root,factory) { if (typeof module !== 'undefined' && module.exports) module.exports=factory(); else root.KansoEngine=factory(); })(globalThis,()=>{
  const PRESETS={focus:{minutes:25,kind:"focus"},short:{minutes:5,kind:"break"},long:{minutes:15,kind:"break"}};
  const DAY_MS=86400000, MAX_MIN=180;
  function dateKey(now=Date.now()){const d=new Date(now);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
  function duration(minutes){const n=Number(minutes);return Number.isInteger(n)&&n>=1&&n<=MAX_MIN?n*60000:null}
  function makeTimer(mode="focus",customMinutes=45,customKind="focus"){const preset=PRESETS[mode]||{minutes:customMinutes,kind:customKind==="break"?"break":"focus"};const ms=duration(preset.minutes)||2700000;return {mode:PRESETS[mode]?mode:"custom",kind:preset.kind,totalMs:ms,remainingMs:ms,deadline:null,status:"ready"}}
  function validTimer(t){return t&&["focus","short","long","custom"].includes(t.mode)&&["focus","break"].includes(t.kind)&&Number.isFinite(t.totalMs)&&t.totalMs>=60000&&t.totalMs<=MAX_MIN*60000&&Number.isFinite(t.remainingMs)&&t.remainingMs>=0&&t.remainingMs<=t.totalMs&&["ready","running","paused","complete"].includes(t.status)&&(t.status!=="running"||Number.isFinite(t.deadline))}
  function remaining(t,now=Date.now()){return t.status==="running"?Math.max(0,Math.min(t.totalMs,t.deadline-now)):t.remainingMs}
  function start(t,now=Date.now()){if(t.status==="running")return t;const rem=t.status==="complete"?t.totalMs:t.remainingMs;return {...t,remainingMs:rem,deadline:now+rem,status:"running"}}
  function pause(t,now=Date.now()){if(t.status!=="running")return t;return {...t,remainingMs:remaining(t,now),deadline:null,status:"paused"}}
  function reset(t){return {...t,remainingMs:t.totalMs,deadline:null,status:"ready"}}
  function due(t,now=Date.now()){return t.status==="running"&&t.deadline<=now}
  function settle(t,stats,now=Date.now()){if(!due(t,now))return {timer:t,stats,completed:false}; const day=dateKey(t.deadline);const next={...stats};if(t.kind==="focus"){const old=next[day]||{sessions:0,minutes:0};next[day]={sessions:old.sessions+1,minutes:old.minutes+t.totalMs/60000}}return {timer:{...t,remainingMs:0,deadline:null,status:"complete"},stats:next,completed:true}}
  function timeString(ms){const sec=Math.ceil(Math.max(0,ms)/1000);return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
  function toMinutes(value){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))return null;const [h,m]=value.split(":").map(Number);return h*60+m}
  function validateBlock(block,list=[],editId=null){const name=String(block.name||"").trim(),start=toMinutes(block.start),end=toMinutes(block.end);if(!name)return "Enter an activity name.";if(start===null||end===null)return "Enter valid start and end times.";if(end<=start)return "End time must be after start time on the same day.";if(!["focus","life","rest"].includes(block.kind))return "Choose a category.";const conflict=list.find(b=>b.id!==editId&&start<toMinutes(b.end)&&end>toMinutes(b.start));if(conflict)return "Overlaps with "+conflict.name+". Choose a different time.";return ""}
  function sortedBlocks(list){return [...list].sort((a,b)=>toMinutes(a.start)-toMinutes(b.start))}
  function defaultState(){return {theme:"light",timer:makeTimer(),customMinutes:45,customKind:"focus",stats:{},days:{},cue:false,volume:25}}
  function normalize(raw){const d=defaultState();if(!raw||typeof raw!=="object")return d;d.theme=raw.theme==="dark"?"dark":"light";d.customMinutes=duration(raw.customMinutes)?Number(raw.customMinutes):45;d.customKind=raw.customKind==="break"?"break":"focus";d.timer=validTimer(raw.timer)?raw.timer:d.timer;d.cue=!!raw.cue;d.volume=Number.isFinite(raw.volume)?Math.max(0,Math.min(100,raw.volume)):25;
    for(const [key,v] of Object.entries(raw.stats||{})){if(/^\d{4}-\d\d-\d\d$/.test(key)&&v&&Number.isFinite(v.sessions)&&Number.isFinite(v.minutes))d.stats[key]={sessions:Math.max(0,Math.round(v.sessions)),minutes:Math.max(0,Math.round(v.minutes))}}
    for(const [key,v] of Object.entries(raw.days||{})){if(!/^\d{4}-\d\d-\d\d$/.test(key)||!v||typeof v!=="object")continue;const priorities=Array.isArray(v.priorities)?v.priorities.filter(p=>p&&typeof p.id==="string"&&typeof p.title==="string"&&p.title.trim()).slice(0,3).map(p=>({id:p.id,title:p.title.slice(0,100),done:!!p.done})):[];const blocks=[];for(const b of Array.isArray(v.blocks)?v.blocks:[]){if(b&&typeof b.id==="string"&&!validateBlock(b,blocks))blocks.push({...b,name:String(b.name).slice(0,100)})}d.days[key]={priorities,blocks:sortedBlocks(blocks)}}
    return d
  }
  return {PRESETS,dateKey,duration,makeTimer,validTimer,remaining,start,pause,reset,due,settle,timeString,toMinutes,validateBlock,sortedBlocks,defaultState,normalize};
});
