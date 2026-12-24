/* Curated public calendar dates; sources are displayed in the app.
   Recurring entries use their actual fixed civil date, not observed days off.
   Named festivals here describe a start or main observance, not every day. */
(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.KansoFestivals=factory()})(globalThis,()=>{
  "use strict";
  const SOURCES={
    I26:["India 2026 · Government of India (CGCA)","https://cgca.gov.in/ccadl/list-of-holiday"],
    I27:["India 2027 · official government holiday calendar","https://cdnbbsr.s3waas.gov.in/s3kv05c620bb840f3c37721275743f5e1a/uploads/2026/12/2026120276.pdf"],
    ISRO:["India · ISRO / IIRS holiday calendars","https://www.iirs.gov.in/holidaycalender/"],
    ICMR:["India · ICMR 2026 Eid al-Adha holiday correction","https://www.icmr.gov.in/icmrobject/uploads/Circular/1779704410_changeofdateofholidayonaccountofid-u-zuha.pdf"],
    UK:["UK · government bank holidays","https://www.gov.uk/bank-holidays"],
    US:["USA · Office of Personnel Management federal holidays","https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/"],
    HK26:["Hong Kong 2026 · official gazette","https://www.info.gov.hk/gia/general/202505/16/P2025051300353.htm"],
    HK27:["Hong Kong 2027 · official gazette","https://www.info.gov.hk/gia/general/202605/15/P2026051400300p.htm"],
    BR26:["Brazil 2026 · federal government holidays","https://www.gov.br/gestao/pt-br/assuntos/noticias/2025/dezembro/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026/"],
    BR27:["Brazil 2027 · Mato Grosso government holidays","https://www.seplag.mt.gov.br/w/governo-de-mt-define-feriados-e-pontos-facultativos-para-2027"],
    JEW:["Jewish holy days · University of Southern California ORSL","https://orsl.usc.edu/life/jewish-holy-days-calendar/"],
    ISR27:["Israel government · 2027 religious holidays","https://www.gov.il/BlobFolder/generalpage/files3-141225/he/files_%D7%9E%D7%95%D7%A2%D7%93%D7%99%20%D7%97%D7%92%D7%99%D7%9D%20%D7%9C%D7%A9%D7%A0%D7%AA%202027.pdf"],
    IE:["Ireland · St Patrick’s Day","https://api.ireland.ie/en/st-patricks-day-2026/everything-you-need-to-know-about-st-patricks-day/"],
    UNN:["United Nations · International Nowruz Day","https://www.un.org/en/observances/international-nowruz-day"],
    ZA:["South Africa · government public holidays","https://www.gov.za/about-sa/public-holidays"],
    CA:["Canada · government national symbols and holidays","https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/canadian-symbols.html"],
    FR:["France · Ministry for Europe and Foreign Affairs, 14 July","https://www.diplomatie.gouv.fr/en/presse-et-ressources/decouvrir-et-informer/actualites/14-juillet-la-fete-qui-nous-rassemble"],
    MX:["Mexico · government Día de Muertos","https://www.gob.mx/inafed/es/articulos/dia-de-muertos-tradicion-mexicana-que-trasciende-en-el-tiempo?idiom=es%2F"]
  };
  Object.assign(SOURCES,{
    DL:["Delhi Tourism · Lohri","https://www.delhitourism.gov.in/dt/festivals/lohri.html"],
    IMD:["India Meteorological Department · Panchang festivals","https://packolkata.imd.gov.in/panchang/en/festivals"],
    CAG:["India · Comptroller and Auditor General holiday list","https://cag.gov.in/en/pages/single/page-defence-new-delhi-holidaylist"],
    PMO:["India · Prime Minister's Office Dhanteras greetings","https://www.pmindia.gov.in/en/news_updates/pm-extends-dhanteras-greetings-to-all-citizens/"],
    MPHC:["India · Madhya Pradesh High Court tentative 2027 calendar","https://mphc.gov.in/storage/PDF/web_pdf/CA/Tentative%20Calendar%20of%20the%20High%20Court%20of%20Madhya%20Pradesh%20for%20the%20year-2027.pdf"],
    PANCH:["Drik Panchang · 2027 Dhanteras date calculation","https://www.drikpanchang.com/festivals/dhanteras/festivals-dhanteras-puja-timings.html?lang=en&year=2027"],
    PU:["Princeton · 2026–2027 religious holiday calendar","https://religion.princeton.edu/2026-2027-religious-holidays"],
    AIR:["All India Radio · Ramadan begins 2026","https://newsonair.gov.in/holy-month-of-ramzan-to-begin-tomorrow/"],
    AU:["Australia · Department of Foreign Affairs and Trade","https://www.dfat.gov.au/about-australia"],
    NZ:["New Zealand · Ministry for Culture and Heritage, Matariki","https://www.mch.govt.nz/engagement-maori/matariki"],
    SG:["Singapore · Ministry of Manpower public holidays","https://www.mom.gov.sg/employment-practices/public-holidays"],
    JP:["Japan · Japan National Tourism Organization holiday guide","https://faq.japan-travel.jnto.go.jp/en/plan/business-hours-and-holidays/"],
    JPF:["Japan · JNTO summer festivals","https://www.japan.travel/en/us/news-jnto/its-matsuri-time-fantastic-summer-festivals-and-fireworks-in-japan/"],
    JPO:["Japan · JNTO August guide","https://www.japan.travel/en/guide/august/"],
    DE:["Munich · official Oktoberfest FAQ","https://www.oktoberfest.de/en/information/service-for-visitors/faqs-for-wiesn-visitors"],
    VAL:["Smithsonian National Postal Museum · Valentine's Day","https://postalmuseum.si.edu/america%E2%80%99s-valentine"],
    HAL:["Library of Congress · October 31","https://www.loc.gov/item/today-in-history/october-31/"],
    KWA:["Smithsonian National Museum of African American History and Culture · Kwanzaa","https://nmaahc.si.edu/explore/moments/kwanzaa"],
    UN:["United Nations · international days and weeks","https://www.un.org/en/observances/list-days-weeks"]
  });
  const lunar="Indicative official calendar date; moon sightings and local practice may change it.";
  const sunset="Begins at sundown; local Jewish traditions and multi-day observance may vary.";
  const regional="Main observance; dates and public-holiday status may vary by region or tradition.";
  const rows=[];
  function add(year,region,place,source,dates,note=""){
    for(const entry of dates.trim().split("\n")) {
      if(!entry.trim())continue;
      const [date,title,flag,alternateSource]=entry.trim().split("|");
      rows.push(Object.freeze({year,day:date,name:title,region,place,sources:(alternateSource||source).split(","),note:flag==="moon"?lunar:flag==="sunset"?sunset:flag==="regional"?regional:flag||note}));
    }
  }
  add(0,"india","India","ISRO",`
01-26|Republic Day
08-15|Independence Day (India)
10-02|Gandhi Jayanti
`);
  add(0,"both","India & worldwide","ISRO,UK",`
01-01|New Year’s Day
12-25|Christmas Day
`);
  // Indian Hindu, Sikh, Muslim, Jain, Buddhist, Parsi, and regional festivals.
  add(2026,"india","India","I26",`
01-03|Hazrat Ali’s Birthday|moon
01-14|Makar Sankranti / Magha Bihu / Pongal
01-23|Basant Panchami
02-01|Guru Ravidas Jayanti
02-12|Swami Dayananda Saraswati Jayanti
02-15|Maha Shivaratri
02-19|Shivaji Jayanti
03-03|Holika Dahan / Dolyatra
03-04|Holi
03-19|Gudi Padwa / Ugadi / Cheti Chand / Chaitra Sukladi
03-20|Jamat-ul-Vida|moon
03-21|Eid al-Fitr|moon
03-26|Ram Navami
03-31|Mahavir Jayanti
04-14|Vaisakhi / Vishu / Tamil New Year
04-15|Bengali New Year / Bohag Bihu
05-01|Buddha Purnima
05-09|Rabindranath Tagore Jayanti
05-28|Eid al-Adha / Bakrid|moon|ICMR
06-26|Muharram|moon
07-16|Rath Yatra
08-15|Parsi New Year (Shahenshahi)
08-26|Onam
08-26|Eid-e-Milad|moon
08-28|Raksha Bandhan
09-04|Janmashtami
09-14|Ganesh Chaturthi
10-18|Durga Puja Saptami
10-19|Maha Ashtami
10-20|Dussehra / Maha Navami
10-26|Valmiki Jayanti
10-29|Karwa Chauth
11-08|Diwali / Naraka Chaturdashi
11-09|Govardhan Puja
11-11|Bhai Dooj
11-15|Chhath Puja
11-24|Guru Nanak Jayanti
11-24|Guru Tegh Bahadur Martyrdom Day
`,regional);
  add(2027,"india","India","I27",`
01-14|Makar Sankranti / Magha Bihu
01-15|Pongal
01-15|Guru Gobind Singh Jayanti
02-11|Basant Panchami
02-19|Shivaji Jayanti
02-20|Guru Ravidas Jayanti
03-02|Swami Dayananda Saraswati Jayanti
03-05|Jamat-ul-Vida|moon
03-06|Maha Shivaratri
03-10|Eid al-Fitr|moon
03-22|Holika Dahan / Dolyatra
03-23|Holi
04-07|Chaitra Navratri / Gudi Padwa / Ugadi / Cheti Chand
04-14|Vaisakhi / Vishu / Tamil New Year
04-15|Bengali New Year / Bohag Bihu
04-15|Ram Navami
04-19|Mahavir Jayanti
05-09|Rabindranath Tagore Jayanti
05-17|Eid al-Adha / Bakrid|moon
05-20|Buddha Purnima
06-16|Muharram|moon
07-05|Rath Yatra
08-15|Parsi New Year (Shahenshahi)
08-15|Eid-e-Milad|moon
08-17|Raksha Bandhan
08-25|Janmashtami
09-04|Ganesh Chaturthi
09-12|Onam
10-06|Durga Puja Saptami
10-07|Maha Ashtami
10-08|Maha Navami
10-09|Dussehra
10-15|Valmiki Jayanti
10-18|Karwa Chauth
10-28|Naraka Chaturdashi
10-29|Diwali
10-30|Govardhan Puja
10-31|Bhai Dooj
11-04|Chhath Puja
11-14|Guru Nanak Jayanti
11-24|Guru Tegh Bahadur Martyrdom Day
12-12|Hazrat Ali’s Birthday|moon
`,regional);
  add(2026,"both","India & worldwide · Western Christian tradition","I26,UK",`
04-03|Good Friday
04-05|Easter Sunday
`,regional);
  add(2027,"both","India & worldwide · Western Christian tradition","I27,UK",`
03-26|Good Friday
03-28|Easter Sunday
`,regional);
  add(2026,"world","UK & other countries","UK","04-06|Easter Monday");
  add(2027,"world","UK & other countries","UK","03-29|Easter Monday");
  add(2026,"world","United States","US",`
01-19|Martin Luther King Jr. Day
05-25|Memorial Day
09-07|Labor Day (US)
11-26|Thanksgiving (US)
`);
  add(2027,"world","United States","US",`
01-18|Martin Luther King Jr. Day
05-31|Memorial Day
09-06|Labor Day (US)
11-25|Thanksgiving (US)
`);
  add(0,"world","United States","US",`
06-19|Juneteenth
07-04|Independence Day (US)
11-11|Veterans Day
`);
  add(2026,"world","Hong Kong · East Asian traditions","HK26",`
02-17|Lunar New Year
04-05|Qingming / Ching Ming
05-24|Buddha’s Birthday (East Asian tradition)
06-19|Dragon Boat Festival (Tuen Ng)
09-25|Mid-Autumn Festival
10-18|Double Ninth / Chung Yeung
`,regional);
  add(2027,"world","Hong Kong · East Asian traditions","HK27",`
02-06|Lunar New Year
04-05|Qingming / Ching Ming
05-13|Buddha’s Birthday (East Asian tradition)
06-09|Dragon Boat Festival (Tuen Ng)
09-15|Mid-Autumn Festival
10-08|Double Ninth / Chung Yeung
`,regional);
  add(0,"world","China","HK26,HK27","10-01|China National Day");
  add(2026,"world","Brazil","BR26",`
02-17|Carnival
02-18|Ash Wednesday
`);
  add(2027,"world","Brazil","BR27",`
02-09|Carnival
02-10|Ash Wednesday
`);
  add(0,"world","Brazil","BR26","09-07|Independence Day (Brazil)");
  add(2026,"world","Jewish Diaspora","JEW",`
09-11|Rosh Hashanah|sunset
09-20|Yom Kippur|sunset
09-25|Sukkot|sunset
12-04|Hanukkah|sunset
`);
  add(2027,"world","Jewish Diaspora","JEW,ISR27",`
01-22|Tu BiShvat|sunset
03-22|Purim|sunset
04-21|Passover|sunset
06-10|Shavuot|sunset
10-01|Rosh Hashanah|sunset
10-10|Yom Kippur|sunset
10-15|Sukkot|sunset
12-24|Hanukkah|sunset
`);
  add(0,"world","Ireland","IE","03-17|St Patrick’s Day");
  add(0,"world","International","UNN","03-21|International Day of Nowruz|The equinox celebration itself can fall on March 20 or 21.");
  add(0,"world","South Africa","ZA",`
04-27|Freedom Day
06-16|Youth Day
08-09|National Women’s Day (South Africa)
09-24|Heritage Day
12-16|Day of Reconciliation
`);
  add(0,"world","Canada","CA",`
07-01|Canada Day
11-11|Remembrance Day
`);
  add(2026,"world","Canada","CA","10-12|Thanksgiving (Canada)");
  add(2027,"world","Canada","CA","10-11|Thanksgiving (Canada)");
  add(0,"world","France","FR","07-14|Bastille Day");
  add(0,"world","Mexico","MX",`
11-01|Día de Muertos · remembrance of children
11-02|Día de Muertos
`);
  add(0,"india","India","DL","01-13|Lohri",regional);
  add(0,"india","India","IMD",`
04-14|Ambedkar Jayanti
09-17|Vishwakarma Puja
`,regional);
  add(2026,"india","India","IMD",`
02-19|Ramadan begins|moon|AIR
03-22|Indian National Calendar New Year
04-20|Akshaya Tritiya
04-26|Thrissur Pooram
06-17|Islamic New Year|moon
06-18|Guru Arjan Dev Martyrdom
07-29|Guru Purnima|regional|PU
08-15|Hariyali Teej
08-17|Nag Panchami
09-08|Paryushana begins|regional|PU
09-15|Samvatsari (Jain)
10-10|Mahalaya
10-11|Sharad Navratri begins|regional|PU
10-25|Kojagari Lakshmi Puja
11-06|Dhanteras|regional|PMO
12-20|Gita Jayanti|regional|PU
12-23|Hazrat Ali’s Birthday|moon|IMD,CAG
`,regional);
  add(2027,"india","India","IMD",`
01-06|Shab-e-Miraj|moon
01-14|Bhogi
01-16|Mattu Pongal
01-22|Thaipusam
01-24|Shab-e-Barat|moon
02-09|Ramadan begins|moon
03-22|Indian National Calendar New Year
03-23|Hola Mohalla begins|regional|PU
04-09|Gangaur
04-19|Hanuman Jayanti|regional|PU
10-27|Dhanteras|Tentative 2027 regional date; verify locally.|MPHC,PANCH
`,regional);
  add(2027,"world","Orthodox Christian tradition","PU","05-02|Orthodox Easter",regional);
  add(0,"world","Australia","AU","01-26|Australia Day");
  add(0,"world","Australia & New Zealand","AU","04-25|ANZAC Day");
  add(2026,"world","New Zealand · Māori tradition","NZ","07-10|Matariki (Māori New Year)");
  add(2027,"world","New Zealand · Māori tradition","NZ","06-25|Matariki (Māori New Year)");
  add(0,"world","Singapore","SG","08-09|National Day (Singapore)");
  add(2026,"world","Singapore","SG","05-31|Vesak (Singapore)",regional);
  add(2027,"world","Singapore","SG","10-28|Deepavali (Singapore)",regional);
  add(0,"world","Japan","JP",`
05-05|Children’s Day (Japan)
11-03|Culture Day (Japan)
`);
  add(0,"world","Japan","JPF","07-07|Tanabata|Regional dates vary; Sendai usually celebrates in August.");
  add(0,"world","Japan","JPO","08-13|Obon begins|Many regions celebrate August 13–16; some observe in July.");
  add(2026,"world","Munich, Germany","DE","09-19|Oktoberfest begins");
  add(2027,"world","Munich, Germany","DE","09-18|Oktoberfest begins");
  add(0,"world","International","VAL","02-14|Valentine’s Day");
  add(0,"world","International","HAL","10-31|Halloween");
  add(0,"world","African American / global diaspora","KWA","12-26|Kwanzaa begins|Celebrated December 26 through January 1.");
  add(0,"world","UK & other countries","UK","12-26|Boxing Day");
  add(0,"world","United Nations observances","UN",`
01-24|International Day of Education
03-08|International Women’s Day
03-20|International Day of Happiness
04-22|International Mother Earth Day
06-05|World Environment Day
09-21|International Day of Peace
10-24|United Nations Day
12-10|Human Rights Day
`);
  add(0,"both","India & worldwide","UN","06-21|International Day of Yoga");
  // The dataset includes fixed observances and only verified year-specific rows.
  const MIN_YEAR=1900,MAX_YEAR=2100;
  const pad=n=>String(n).padStart(2,"0");
  function dateKey(y,m,d){return y+"-"+pad(m+1)+"-"+pad(d)}
  function localDate(now=Date.now()){const date=new Date(now);return {year:date.getFullYear(),month:date.getMonth(),day:date.getDate()}}
  function daysInMonth(y,m){return new Date(y,m+1,0,12).getDate()}
  function dayOfWeek(y,m,d){return new Date(y,m,d,12).getDay()}
  function shiftMonth(y,m,d,offset){const date=new Date(y,m+offset,1,12);const year=date.getFullYear(),month=date.getMonth();return {year,month,day:Math.min(d,daysInMonth(year,month))}}
  function shiftDay(y,m,d,offset){return localDate(new Date(y,m,d+offset,12))}
  function monthGrid(y,m){const leading=dayOfWeek(y,m,1),n=daysInMonth(y,m),all=Array(leading).fill(null).concat(Array.from({length:n},(_,i)=>i+1));while(all.length%7)all.push(null);return all}
  function monthEvents(y,m,filter="all"){const prefix=pad(m+1)+"-";return rows.filter(r=>(r.year===y||r.year===0)&&r.day.startsWith(prefix)&&(filter==="all"||r.region===filter||r.region==="both")).map(r=>({...r,date:y+"-"+r.day,dayOfMonth:Number(r.day.slice(3))})).sort((a,b)=>a.day.localeCompare(b.day)||a.name.localeCompare(b.name))}
  function dayEvents(y,m,d,filter="all"){return monthEvents(y,m,filter).filter(r=>r.dayOfMonth===d)}
  function keyMove(y,m,d,key){const offsets={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(Object.hasOwn(offsets,key))return shiftDay(y,m,d,offsets[key]);if(key==="Home")return shiftDay(y,m,d,-dayOfWeek(y,m,d));if(key==="End")return shiftDay(y,m,d,6-dayOfWeek(y,m,d));if(key==="PageUp")return shiftMonth(y,m,d,-1);if(key==="PageDown")return shiftMonth(y,m,d,1);return null}
  function validYear(y){return Number.isInteger(y)&&y>=MIN_YEAR&&y<=MAX_YEAR}
  return {SOURCES,rows:Object.freeze(rows),MIN_YEAR,MAX_YEAR,dateKey,localDate,daysInMonth,dayOfWeek,shiftMonth,shiftDay,monthGrid,monthEvents,dayEvents,keyMove,validYear};
});
