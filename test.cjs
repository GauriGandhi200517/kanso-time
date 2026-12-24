const test=require('node:test'),assert=require('node:assert/strict'),E=require('./engine.js');
test('presets and strict custom duration',()=>{assert.equal(E.makeTimer().totalMs,1500000);assert.equal(E.makeTimer('short').totalMs,300000);assert.equal(E.makeTimer('long').totalMs,900000);assert.equal(E.makeTimer('custom',7,'break').totalMs,420000);assert.equal(E.duration(1),60000);for(const n of [0,-1,1.5,181,NaN])assert.equal(E.duration(n),null)});
test('deadline survives delayed rendering, pause and resume, reset',()=>{let t=E.start(E.makeTimer('custom',1),1000);assert.equal(E.remaining(t,31000),30000);t=E.pause(t,31000);assert.equal(E.remaining(t,80000),30000);t=E.start(t,80000);assert.equal(t.deadline,110000);assert.equal(E.remaining(t,109001),999);assert.equal(E.reset(t).remainingMs,60000);assert.equal(E.timeString(999),'00:01')});
test('completion credits one focus session and not break',()=>{let t=E.start(E.makeTimer('custom',1,'focus'),1000),a=E.settle(t,{},61000);assert.equal(a.completed,true);assert.deepEqual(a.stats[E.dateKey(61000)],{sessions:1,minutes:1});let b=E.settle(a.timer,a.stats,70000);assert.equal(b.completed,false);assert.deepEqual(b.stats,a.stats);let c=E.settle(E.start(E.makeTimer('custom',1,'break'),1000),a.stats,61001);assert.deepEqual(c.stats,a.stats)});
test('completion assigned to deadline date after midnight',()=>{let deadline=new Date(2026,0,2,23,59,59).getTime();let t=E.start(E.makeTimer('custom',1),deadline-60000),a=E.settle(t,{},deadline+86400000);assert.deepEqual(a.stats['2026-01-02'],{sessions:1,minutes:1});assert.equal(a.stats['2026-01-03'],undefined)});
test('block validation and sorting',()=>{const first={id:'a',name:'Deep work',start:'09:00',end:'10:00',kind:'focus'},next={id:'b',name:'Rest',start:'10:00',end:'10:30',kind:'rest'};assert.equal(E.validateBlock(first,[]),'');assert.equal(E.validateBlock(next,[first]),'');assert.match(E.validateBlock({...next,start:'09:59'},[first]),/Overlaps/);assert.match(E.validateBlock({...next,end:'09:00'},[first]),/after/);assert.equal(E.validateBlock(first,[first],'a'),'');assert.equal(E.toMinutes('24:00'),null);assert.deepEqual(E.sortedBlocks([next,first]),[first,next])});
test('storage schema validates and keeps three priorities per day',()=>{const s=E.normalize({theme:'dark',timer:E.makeTimer('long'),days:{'2026-01-01':{priorities:[1,2,3,4].map(n=>({id:String(n),title:'task '+n,done:false})),blocks:[]}}});assert.equal(s.theme,'dark');assert.equal(s.timer.mode,'long');assert.equal(s.days['2026-01-01'].priorities.length,3);assert.equal(E.normalize({timer:{}}).timer.totalMs,1500000)});

test('all six themes persist, previous light/dark values migrate, unknown values fall back',()=>{
  assert.deepEqual(Object.keys(E.THEMES),['light','dark','matcha','sakura','ocean','lavender']);
  for(const theme of Object.keys(E.THEMES)){
    const initial=E.defaultState();initial.theme=theme;initial.timer=E.start(E.makeTimer('custom',5),1000);
    initial.days['2026-01-01']={priorities:[{id:'a',title:'Study',done:false}],blocks:[]};
    const restored=E.normalize(JSON.parse(JSON.stringify(initial)));
    assert.equal(restored.theme,theme);assert.equal(restored.timer.deadline,301000);
    assert.equal(restored.days['2026-01-01'].priorities[0].title,'Study');
  }
  for(const bad of [undefined,null,'system','constructor','__proto__',42])assert.equal(E.normalize({theme:bad}).theme,'light');
});
test('all theme palette labels exist and body / button contrast meets WCAG AA text threshold',()=>{
  const fs=require('node:fs'),path=require('node:path'),css=fs.readFileSync(path.join(__dirname,'styles.css'),'utf8'),html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const lum=c=>{let x=c.slice(1);if(x.length===3)x=x.split('').map(ch=>ch+ch).join('');const rgb=[0,2,4].map(i=>parseInt(x.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722};
  const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
  for(const [theme,meta] of Object.entries(E.THEMES)){
    const selector=theme==='light'?':root{':':root[data-theme='+theme+']{';
    const start=css.indexOf(selector);assert.ok(start>=0,theme);const rule=css.slice(start,css.indexOf('}',start));
    const variables=Object.fromEntries([...rule.matchAll(/--([\w-]+):(#(?:[\da-f]{6}|[\da-f]{3}))(?:;|$)/gi)].map(m=>[m[1],m[2]]));
    assert.equal(variables.bg,meta.color);assert.ok(html.includes('value="'+theme+'"'),theme);
    for(const foreground of ['ink','muted','accent','negative'])for(const background of ['bg','surface','soft'])assert.ok(ratio(variables[foreground],variables[background])>=4.5,theme+' '+foreground+'/'+background);
    assert.ok(ratio(variables.accent,variables['accent-text'])>=4.5,theme+' primary button');
  }
});

test('daily motivation stays constant within a local day and changes at midnight without adjacent repeats',()=>{
  const q=E.DAILY_QUOTES;assert.ok(q.length>=60);assert.equal(new Set(q).size,q.length);
  const first=new Date(2026,11,25,0,0,0).getTime(),last=new Date(2026,11,25,23,59,59).getTime(),next=new Date(2026,11,26,0,0,0).getTime();
  assert.equal(E.dailyQuote(first),E.dailyQuote(last));assert.notEqual(E.dailyQuote(last),E.dailyQuote(next));
  for(let i=0;i<q.length+1;i++){const a=new Date(2026,0,1+i,12),b=new Date(2026,0,2+i,12);assert.notEqual(E.dailyQuote(a),E.dailyQuote(b))}
});

const F=require('./festivals.js');
test('calendar month grid blanks, leap years, and year boundaries',()=>{
  const feb=F.monthGrid(2028,1);
  assert.equal(F.daysInMonth(2028,1),29);assert.equal(F.daysInMonth(2027,1),28);
  assert.equal(F.daysInMonth(2100,1),28);assert.equal(F.daysInMonth(2000,1),29);
  assert.equal(feb.length%7,0);assert.equal(feb.filter(v=>v!==null).length,29);
  assert.equal(feb.indexOf(1),new Date(2028,1,1,12).getDay());
  assert.deepEqual(F.shiftMonth(2026,11,31,1),{year:2027,month:0,day:31});
  assert.deepEqual(F.shiftMonth(2028,0,31,1),{year:2028,month:1,day:29});
});
test('calendar key navigation uses civil local dates, no UTC parsing',()=>{
  assert.deepEqual(F.localDate(new Date(2026,11,31,23,59)),{year:2026,month:11,day:31});
  assert.deepEqual(F.keyMove(2026,11,31,'ArrowRight'),{year:2027,month:0,day:1});
  assert.deepEqual(F.keyMove(2027,0,1,'ArrowLeft'),{year:2026,month:11,day:31});
  assert.deepEqual(F.keyMove(2028,0,31,'PageDown'),{year:2028,month:1,day:29});
  assert.equal(F.dayOfWeek(...Object.values(F.keyMove(2027,0,1,'Home'))),0);
  assert.equal(F.dayOfWeek(...Object.values(F.keyMove(2027,0,1,'End'))),6);
  assert.equal(F.dateKey(2027,0,2),'2027-01-02');assert.equal(F.validYear(2101),false);
});
test('festival lookup and all/India/International filters, fixed fallback',()=>{
  assert.ok(F.dayEvents(2027,9,29,'india').some(x=>x.name==='Diwali'));
  assert.ok(F.dayEvents(2027,9,29,'world').every(x=>x.name!=='Diwali'));
  assert.ok(F.dayEvents(2027,9,28,'world').some(x=>x.name==='Deepavali (Singapore)'));
  assert.ok(F.dayEvents(2026,11,25,'india').some(x=>x.name==='Christmas Day'));
  assert.ok(F.dayEvents(2026,11,25,'world').some(x=>x.name==='Christmas Day'));
  assert.ok(F.dayEvents(2035,0,26).some(x=>x.name==='Republic Day'));
  assert.ok(F.monthEvents(2035,2).every(x=>x.year===0));
  assert.ok(F.dayEvents(2027,2,10).some(x=>x.name==='Eid al-Fitr'&&/moon/i.test(x.note)));
  assert.equal(F.dayEvents(2026,11,4).find(x=>x.name==='Hanukkah').note.includes('sundown'),true);
  assert.ok(F.monthEvents(2027,9).every((x,i,a)=>i===0||a[i-1].day<=x.day));
});
test('every festival has valid date, source links and region; unique date/name/region keys',()=>{
  assert.ok(F.rows.length>=190);
  const seen=new Set();
  for(const row of F.rows) {
    assert.ok([0,2026,2027].includes(row.year));
    const [m,d]=row.day.split('-').map(Number);
    assert.ok(m>=1&&m<=12&&d>=1&&d<=F.daysInMonth(row.year||2026,m-1),row.name);
    assert.ok(['india','world','both'].includes(row.region));
    assert.ok(row.sources.length>0&&row.sources.every(x=>F.SOURCES[x]?.[1].startsWith('https://')),row.name);
    const key=[row.year,row.day,row.name,row.region].join('|');
    assert.ok(!seen.has(key),key);seen.add(key);
  }
});
