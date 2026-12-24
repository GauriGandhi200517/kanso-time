(function (root,factory) { if (typeof module !== 'undefined' && module.exports) module.exports=factory(); else root.KansoEngine=factory(); })(globalThis,()=>{
  const PRESETS={focus:{minutes:25,kind:"focus"},short:{minutes:5,kind:"break"},long:{minutes:15,kind:"break"}};
  const THEMES=Object.freeze({
    light:Object.freeze({label:"Light Sand",color:"#f5f1e9"}),
    dark:Object.freeze({label:"Dark Zen",color:"#171e1c"}),
    matcha:Object.freeze({label:"Matcha Forest",color:"#e8efdd"}),
    sakura:Object.freeze({label:"Sakura Blossom",color:"#fae8e9"}),
    ocean:Object.freeze({label:"Ocean Blue",color:"#112b3e"}),
    lavender:Object.freeze({label:"Lavender Mist",color:"#ede8fa"})
  });
  const DAILY_QUOTES=Object.freeze([
    "Begin before you feel completely ready.",
    "The next small step is enough for now.",
    "Give ten focused minutes to what matters.",
    "Progress comes from showing up, not waiting for the perfect mood.",
    "Choose one thing. Start there.",
    "A quiet beginning can carry an entire day.",
    "Make the task smaller, not your ambition.",
    "A little action today makes tomorrow lighter.",
    "You don’t need to finish everything to make meaningful progress.",
    "Turn the thought into a first, simple action.",
    "A clear intention is stronger than a long to-do list.",
    "Begin with what is possible, right here.",
    "Put the distraction aside and give yourself one honest attempt.",
    "Let consistency do what urgency cannot.",
    "One deliberate minute is better than another minute of worrying.",
    "Rest is part of the rhythm, not a reward you must earn.",
    "You can move forward without moving fast.",
    "The hardest part may be opening the door. Open it.",
    "Start with curiosity instead of pressure.",
    "A single completed step is a quiet victory.",
    "Work on the thing, not the fear of the thing.",
    "Protect a little space for your best attention.",
    "If the plan feels too big, choose its smallest useful piece.",
    "Begin where you are, with what you have.",
    "Trade a perfect plan for a practical first move.",
    "Your attention is valuable. Spend it with intention.",
    "Keep returning to the next useful action.",
    "A gentle routine can outlast a burst of motivation.",
    "Less switching, more doing.",
    "Start the timer, soften the noise, and take the first step.",
    "Let the first draft be imperfect. It only needs to exist.",
    "A moment of clarity becomes progress when you act on it.",
    "Give the task a home in your day.",
    "You are allowed to begin again without judging the last attempt.",
    "Work at a pace you can sustain.",
    "The best time to make a small start is the moment you notice it.",
    "Create room for focus, rather than demanding more from yourself.",
    "Let your priorities guide your next choice.",
    "Doing a little now makes the unknown less intimidating.",
    "One calm session can change the shape of the day.",
    "Instead of waiting for energy, try a gentle beginning.",
    "Keep the promise small enough to keep.",
    "A pause can restore attention; a return can restore momentum.",
    "The first step is practice, not a performance.",
    "Remove one distraction and notice what becomes possible.",
    "Clarity grows through action.",
    "There is no need to race the whole day. Just meet this task.",
    "Make space for the work that deserves your care.",
    "Pick a useful action instead of a perfect one.",
    "Done with care is better than endlessly postponed.",
    "A few steady steps take you further than a hurried intention.",
    "Your plan is a guide, not a verdict on your worth.",
    "Small beginnings build dependable habits.",
    "Attention follows the task you choose to return to.",
    "Let today’s progress be modest and real.",
    "If you feel stuck, change the size of the next step.",
    "Leave room for life, then focus on what is in front of you.",
    "You can begin with a single sentence, a single line, a single breath.",
    "Make your next action clear enough to do.",
    "Finish one little thing before chasing another.",
    "There is strength in a quiet, consistent effort.",
    "Today is another chance to give your attention wisely.",
    "Choose a little progress over another round of planning.",
    "Work and rest can both be intentional."
  ]);
  const DAY_MS=86400000, MAX_MIN=180;
  function normalizeTheme(value){return typeof value==="string"&&Object.hasOwn(THEMES,value)?value:"light"}
  function dateKey(now=Date.now()){const d=new Date(now);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
  function dailyQuote(now=Date.now()){const d=new Date(now),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY_MS);return DAILY_QUOTES[((day%DAILY_QUOTES.length)+DAILY_QUOTES.length)%DAILY_QUOTES.length]}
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
  function normalize(raw){const d=defaultState();if(!raw||typeof raw!=="object")return d;d.theme=normalizeTheme(raw.theme);d.customMinutes=duration(raw.customMinutes)?Number(raw.customMinutes):45;d.customKind=raw.customKind==="break"?"break":"focus";d.timer=validTimer(raw.timer)?raw.timer:d.timer;d.cue=!!raw.cue;d.volume=Number.isFinite(raw.volume)?Math.max(0,Math.min(100,raw.volume)):25;
    for(const [key,v] of Object.entries(raw.stats||{})){if(/^\d{4}-\d\d-\d\d$/.test(key)&&v&&Number.isFinite(v.sessions)&&Number.isFinite(v.minutes))d.stats[key]={sessions:Math.max(0,Math.round(v.sessions)),minutes:Math.max(0,Math.round(v.minutes))}}
    for(const [key,v] of Object.entries(raw.days||{})){if(!/^\d{4}-\d\d-\d\d$/.test(key)||!v||typeof v!=="object")continue;const priorities=Array.isArray(v.priorities)?v.priorities.filter(p=>p&&typeof p.id==="string"&&typeof p.title==="string"&&p.title.trim()).slice(0,3).map(p=>({id:p.id,title:p.title.slice(0,100),done:!!p.done})):[];const blocks=[];for(const b of Array.isArray(v.blocks)?v.blocks:[]){if(b&&typeof b.id==="string"&&!validateBlock(b,blocks))blocks.push({...b,name:String(b.name).slice(0,100)})}d.days[key]={priorities,blocks:sortedBlocks(blocks)}}
    return d
  }
  return {PRESETS,THEMES,DAILY_QUOTES,normalizeTheme,dateKey,dailyQuote,duration,makeTimer,validTimer,remaining,start,pause,reset,due,settle,timeString,toMinutes,validateBlock,sortedBlocks,defaultState,normalize};
});
