"use strict";
(()=>{
  const F=window.KansoFestivals,$=id=>document.getElementById(id);
  const monthFormat=new Intl.DateTimeFormat(undefined,{month:"long",year:"numeric"});
  const monthName=new Intl.DateTimeFormat(undefined,{month:"long"});
  const dayFormat=new Intl.DateTimeFormat(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  let today=F.localDate(),selected={...today},filter="all",lastDay=F.dateKey(today.year,today.month,today.day);
  const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
  const button=(text,cls)=>{const b=el("button",text,cls);b.type="button";return b};
  const dateFor=(y,m,d=1)=>new Date(y,m,d,12);
  const key=({year,month,day})=>F.dateKey(year,month,day);
  const marker=(region)=>{const m=el("span",region==="india"?"●":region==="both"?"●◆":"◆","festival-marker "+(region==="both"?"india":region));m.setAttribute("aria-hidden","true");return m};
  const regionText=r=>r==="india"?"Indian":r==="world"?"International":"Indian & International";
  for(let m=0;m<12;m++){const option=el("option",monthName.format(dateFor(2026,m)));option.value=String(m);$("cal-month").append(option)}
  const sourceList=el("ul");
  for(const [label,url] of Object.values(F.SOURCES)){const li=el("li"),a=el("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";li.append(a);sourceList.append(li)}
  $("cal-sources").append(sourceList);
  function choose(next,focus=false){if(!F.validYear(next.year))return;selected=next;render(focus)}
  function render(focus=false){
    const {year,month,day}=selected,monthEvents=F.monthEvents(year,month,filter),grid=$("cal-grid"),selectedStr=key(selected),monthStr=monthFormat.format(dateFor(year,month));
    $("cal-month-label").textContent=monthStr;
    $("cal-month").value=String(month);$("cal-year").value=String(year);
    $("cal-prev").disabled=year===F.MIN_YEAR&&month===0;
    $("cal-next").disabled=year===F.MAX_YEAR&&month===11;
    $("cal-selected-date").textContent=dayFormat.format(dateFor(year,month,day));
    $("cal-count").textContent=monthEvents.length+" "+(monthEvents.length===1?"celebration":"celebrations");
    $("cal-status").textContent=(year===2026||year===2027)?"Major date-specific festivals for "+year+" are included. Dates can vary by region and moon sighting.":"Year-specific festival dates are not supplied for "+year+"; showing fixed annual observances only.";
    const grouped=new Map();
    for(const event of monthEvents){if(!grouped.has(event.dayOfMonth))grouped.set(event.dayOfMonth,[]);grouped.get(event.dayOfMonth).push(event)}
    grid.replaceChildren();const cells=F.monthGrid(year,month);
    for(let week=0;week<cells.length;week+=7){
      const row=el("tr");
      for(const d of cells.slice(week,week+7)){
        const cell=el("td");
        if(d===null){cell.classList.add("calendar-empty-cell");row.append(cell);continue}
        const eventList=grouped.get(d)||[],date=F.dateKey(year,month,d),active=date===selectedStr;
        const b=button(null,"calendar-day");b.dataset.calDay=String(d);b.tabIndex=active?0:-1;b.setAttribute("aria-pressed",String(active));
        if(date===lastDay)b.setAttribute("aria-current","date");
        b.setAttribute("aria-label",dayFormat.format(dateFor(year,month,d))+(eventList.length?", "+eventList.length+" "+(eventList.length===1?"celebration":"celebrations")+": "+eventList.map(e=>e.name).join("; "):", no listed celebrations"));
        b.append(el("span",String(d),"calendar-day-number"));
        if(eventList.length){const marks=el("span",null,"calendar-day-events");marks.setAttribute("aria-hidden","true");if(eventList.some(e=>e.region!=="world"))marks.append(marker("india"));if(eventList.some(e=>e.region!=="india"))marks.append(marker("world"));marks.append(el("span",String(eventList.length)));b.append(marks,el("span",eventList[0].name,"calendar-day-event-name"))}
        b.addEventListener("click",()=>choose({year,month,day:d},true));
        b.addEventListener("keydown",ev=>{const next=F.keyMove(year,month,d,ev.key);if(next){ev.preventDefault();choose(next,true)}});
        cell.append(b);row.append(cell)
      }
      grid.append(row)
    }
    renderAgenda(grouped.get(day)||[],monthEvents);
    if(focus)grid.querySelector('[data-cal-day="'+day+'"]')?.focus({preventScroll:true})
  }
  function renderAgenda(dayEvents,monthEvents){
    const list=$("cal-day-events"),monthList=$("cal-month-events");list.replaceChildren();monthList.replaceChildren();
    if(!dayEvents.length)list.append(el("p","No listed celebrations on this date.","calendar-events-empty"));
    for(const e of dayEvents){
      const card=el("div",null,"calendar-event"),title=el("div",null,"calendar-event-title");title.append(marker(e.region),el("span",e.name));
      const meta=el("div",regionText(e.region)+" · "+e.place,"calendar-event-meta");
      const notes=el("div",e.note||"","calendar-event-meta");card.append(title,meta);if(e.note)card.append(notes);
      const links=el("div",null,"calendar-event-meta");
      for(const [i,source] of e.sources.entries()){const data=F.SOURCES[source];if(!data)continue;const a=el("a",e.sources.length===1?"Date source":"Date source "+(i+1));a.href=data[1];a.title=data[0];a.target="_blank";a.rel="noopener noreferrer";links.append(a)}
      card.append(links);list.append(card)
    }
    if(!monthEvents.length)monthList.append(el("p","No listed celebrations for this month and filter.","calendar-events-empty"));
    for(const e of monthEvents){
      const b=button(null,"calendar-agenda-row");b.setAttribute("aria-label",e.name+", "+dayFormat.format(dateFor(selected.year,selected.month,e.dayOfMonth)));
      b.append(el("span",String(e.dayOfMonth).padStart(2,"0"),"festival-date"),marker(e.region),el("span",e.name,"festival-row-title"));
      b.addEventListener("click",()=>choose({...selected,day:e.dayOfMonth},true));monthList.append(b)
    }
  }
  function jump(offset){choose(F.shiftMonth(selected.year,selected.month,selected.day,offset))}
  $("cal-prev").addEventListener("click",()=>jump(-1));$("cal-next").addEventListener("click",()=>jump(1));
  $("cal-today").addEventListener("click",()=>{today=F.localDate();lastDay=key(today);choose({...today})});
  function go(){const y=Number($("cal-year").value),m=Number($("cal-month").value);if(!F.validYear(y)){$("cal-status").textContent="Please choose a whole year from "+F.MIN_YEAR+" to "+F.MAX_YEAR+".";return}choose({year:y,month:m,day:Math.min(selected.day,F.daysInMonth(y,m))})}
  $("cal-go").addEventListener("click",go);$("cal-month").addEventListener("change",go);$("cal-year").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go()}});
  document.querySelectorAll("[data-cal-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.calFilter;document.querySelectorAll("[data-cal-filter]").forEach(other=>{other.classList.toggle("active",other===b);other.setAttribute("aria-pressed",String(other===b))});render()}));
  function rollover(){const now=F.localDate(),nextKey=key(now);if(nextKey!==lastDay){const followToday=key(selected)===lastDay;lastDay=nextKey;today=now;if(followToday)selected={...now};render()}}
  setInterval(rollover,15000);document.addEventListener("visibilitychange",rollover);window.addEventListener("pageshow",rollover);render();
})();
