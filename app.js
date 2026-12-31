/* Navigation, language switching and page layouts. Content is in content.js. */
"use strict";
const PAGES = ["home","mission","camp","archives","faq","volunteer","support"];
let language = "en";
try { language = ["en","zh","th"].includes(localStorage.getItem("camp-language")) ? localStorage.getItem("camp-language") : "en"; } catch {}
let menuOpen = false;
let activePage = "home";
const $ = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeLink = value => {
  if (!value) return "";
  try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; } catch { return ""; }
};
const safeImage = value => {
  if (!value) return "";
  if (safeLink(value)) return safeLink(value);
  return /^[\w.-]+\.(jpe?g|png|webp|avif|gif)$/i.test(value) && !value.includes("..") ? value : "";
};
const link = (page,label,style="primary") => `<a class="button ${style}" href="#${page}">${esc(label)}</a>`;
function external(url,label,disabled){
  const approved=safeLink(url);
  return approved ? `<a class="button primary" href="${esc(approved)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` :
  `<button class="button disabled" type="button" disabled>${esc(disabled)}</button>`;
}
function photo(key, description, type="landscape", override=""){
 const image=safeImage(override||SETTINGS.photo[key]);
 return image ? `<figure class="photo real"><img src="${esc(image)}" alt="${esc(override ? description : SETTINGS.photoAlt[key][language])}" loading="${key==="hero"?"eager":"lazy"}"></figure>`
 : `<figure class="photo placeholder ${type}"><div class="scene" aria-hidden="true"><span class="sun"></span><span class="ridge one"></span><span class="ridge two"></span><span class="ridge three"></span><span class="path"></span></div><figcaption><span class="placeholder-mark" aria-hidden="true">＋</span><span><strong>${esc(COPY[language][type==="exodus"?"illustration":"photo"])}</strong><small>${esc(description)}</small></span></figcaption></figure>`;
}
function cinematicPhoto(file, alt, style=""){
 return `<section class="container page-photography ${style}"><figure class="photo parallax-photo real"><img src="${esc(file)}" alt="${esc(alt)}" data-parallax loading="eager"></figure></section>`;
}
function titleBlock(label,title,intro) {
 return `<section class="page-head container"><h1>${esc(title)}</h1><p class="lead">${esc(intro)}</p></section>`;
}
function featureCards(items, className="") {
 return `<div class="feature-grid ${className}">${items.map(item=>`<article class="feature"><h3>${esc(item[item.length-2])}</h3><p>${esc(item[item.length-1])}</p></article>`).join("")}</div>`;
}
function renderHeader(t){
 $("header").innerHTML=`<div class="container nav-wrap"><a class="brand" href="#home"><img class="lwat-mark" src="lwat-logo.webp" alt="LWAT"><span class="brand-text"><strong>${esc(t.name)}</strong><small>${esc(t.nameSub)}</small></span></a><button class="menu-toggle" type="button" aria-expanded="${menuOpen}" aria-controls="navigation">${esc(t.menu)} <span aria-hidden="true">☰</span></button><nav id="navigation" class="${menuOpen?"open":""}" aria-label="${esc(t.menu)}">${PAGES.map(p=>`<a href="#${p}" ${p==="volunteer"?'class="nav-join"':''} ${p===activePage?'aria-current="page"':''}>${esc(t.nav[p])}</a>`).join("")}</nav><div class="languages" aria-label="${esc(t.lang)}"><button type="button" data-language="en" lang="en" aria-pressed="${language==="en"}">EN</button><button type="button" data-language="zh" lang="zh-Hant" aria-pressed="${language==="zh"}">繁中</button><button type="button" data-language="th" lang="th" aria-pressed="${language==="th"}">ไทย</button></div></div>`;
 $("header").querySelector(".menu-toggle").addEventListener("click",()=>{menuOpen=!menuOpen; const nav=$("navigation");nav.classList.toggle("open",menuOpen);$("header").querySelector(".menu-toggle").setAttribute("aria-expanded",String(menuOpen));});
 $("header").querySelectorAll("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{ language=btn.dataset.language;try{localStorage.setItem("camp-language",language)}catch{};menuOpen=false;render(false);$("header").querySelector(`[data-language="${language}"]`).focus();}));
 $("header").querySelectorAll("nav a,.brand").forEach(a=>a.addEventListener("click",()=>{menuOpen=false;$("navigation").classList.remove("open");$("header").querySelector(".menu-toggle").setAttribute("aria-expanded","false");}));
}
function renderFooter(t){
 $("footer").innerHTML=`<div class="container footer-grid"><div><a class="footer-brand" href="#home">${esc(t.name)}</a><p>${esc(t.footerText)}</p><a class="org-link" href="https://www.lwat.org.tw/" target="_blank" rel="noopener noreferrer">${esc(t.organization)}</a></div><div><h3>${esc(t.footerPages)}</h3>${["mission","camp","archives"].map(p=>`<a href="#${p}">${esc(t.nav[p])}</a>`).join("")}</div><div><h3>${esc(t.footerConnect)}</h3>${["faq","volunteer","support"].map(p=>`<a href="#${p}">${esc(t.nav[p])}</a>`).join("")}</div></div><div class="container footer-bottom"><span>${esc(t.copyright)}</span><span>${esc(t.privacy)}</span></div><div class="container footer-contact"><span>${esc(V5[language].questions)}</span> ${SETTINGS.contactEmails.map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(" · ")}</div>`;
}
function home(t){
 const h=t.home;
 return `<section class="cinematic-hero"><div class="hero-bg" data-parallax><img src="chiang-rai-hills.webp" alt="${esc(SETTINGS.photoAlt.hero[language])}" fetchpriority="high"></div><div class="hero-shade"></div><div class="container hero-editorial"><h1>${esc(h.title).replace(/\n/g,"<br>")}</h1><p class="hero-motto">${esc(h.missionTitle)}</p><p class="lead">${esc(h.intro)}</p><div class="actions">${link("application",V7[language].apply,"primary hero-apply")}</div></div><span class="hero-location">${esc(h.heroCaption)}</span></section>
 <section class="scripture-band"><div class="container scripture-inner"><blockquote>${esc(t.verse)}</blockquote><p class="eyebrow">${esc(t.verseLabel)}</p></div></section>
 <section class="section mission-band"><div class="container"><div class="section-heading split"><h2>${esc(h.missionTitle)}</h2><div><p>${esc(h.missionBody)}</p><a class="text-link" href="#mission">${esc(h.readMission)}</a></div></div><div class="editorial-photo-row"><figure class="photo real"><img src="v7-home-girls.webp" alt="${esc(V7[language].girls)}" loading="lazy" data-parallax></figure><figure class="photo real"><img src="v7-home-school.webp" alt="${esc(V7[language].school)}" loading="lazy" data-parallax></figure></div>${featureCards(h.pillars)}</div></section>
 <section class="map-story" id="map-story"><div class="map-sticky"><div class="container map-layout"><div class="map-copy"><h2>${esc(t.mapTitle)}</h2><p>${esc(t.mapText)}</p><div class="actions">${link("faq",V10[language].faqButton,"secondary faq-home-cta")}</div></div><div class="map-stage"><img class="map-reveal" src="journal-fd75eb18-08cc-4cc3-af2f-c5fc365c4702-2-1.webp" alt="${esc({en:"Camp participants smiling during a circle game",zh:"營會學員在團體遊戲中展露笑容",th:"ผู้เข้าค่ายยิ้มระหว่างเล่นเกมเป็นวงกลม"}[language])}"><canvas id="map-canvas" aria-hidden="true"></canvas><span class="map-pin-label">${esc(t.mapCaption)}</span></div></div></div></section>
 <section class="section container video-feature"><div class="video-intro"><h2>${esc(t.videoTitle)}</h2><p>${esc(t.videoIntro)}</p>${link("archives",h.archiveButton,"secondary")}</div>${videoCard(t,SETTINGS.videos[0],true)}</section>
 <section class="landscape-band"><img src="journal-img-0977.webp" alt="${esc(t.landscapeCaption)}" loading="lazy" data-parallax><div class="landscape-caption container"><h2>${esc(t.landscapeTitle)}</h2></div></section>
 <section class="section container"><div class="story-feature">${photo("camp",t.camp.photo,"exodus")}<div class="story-copy"><h2>${esc(h.campTitle)}</h2><p>${esc(h.campBody)}</p><p class="home-trip-date">${esc(SETTINGS.campDates[language])}</p>${link("camp",h.campButton)}</div></div></section>
 <section class="section archive-band"><div class="container archive-teaser"><div><h2>${esc(h.archiveTitle)}</h2><p>${esc(h.archiveBody)}</p>${link("archives",h.archiveButton,"secondary")}</div>${photo("archive",V5[language].homeJourneyAlt,"memory","home-creation-performance.webp")}</div></section>
 <section class="section container callout"><h2>${esc(h.involveTitle)}</h2><p>${esc(h.involveBody)}</p><div class="actions">${link("volunteer",h.join)}${link("support",h.support,"secondary")}</div></section>`;
}
function mission(t){
 const m=t.mission,v=V7[language];
 const pic=(file,i)=>`<figure class="photo parallax-photo real"><img src="${file}" alt="${esc(v.missionAlt[i])}" loading="lazy" data-parallax></figure>`;
 return titleBlock(m.label,m.title,m.intro)+`<section class="container mission-narrative"><article class="mission-chapter"><div><h2>${esc(v.mission[0][0])}</h2><p>${esc(v.mission[0][1])}</p></div><div class="mission-pair">${pic("v7-mission-doctor.webp",0)}${pic("v7-mission-community.webp",1)}</div></article><article class="mission-chapter reverse"><div><h2>${esc(v.mission[1][0])}</h2><p>${esc(v.mission[1][1])}</p></div>${pic("v7-mission-eye.webp",2)}</article><article class="mission-chapter"><div><h2>${esc(v.mission[2][0])}</h2><p>${esc(v.mission[2][1])}</p></div>${pic("v7-mission-classroom.webp",3)}</article></section><section class="section mission-band"><div class="container split"><h2>${esc(m.partnerTitle)}</h2><div><p>${esc(m.partnerBody)}</p><div class="actions"><a class="button primary" href="https://www.lwat.org.tw/" target="_blank" rel="noopener noreferrer">${esc(t.organizationLink)}</a>${link("camp",m.cta,"secondary")}</div></div></div></section>`;
}
function storyArt(index){
 return `<figure class="exodus-art"><img src="${STORY_ART[index]}" alt="${esc(FAQ[language].art[index])}" loading="lazy" decoding="async"></figure>`;
}
function tripItinerary(){
 const a=ITINERARY[language];
 const dayNumber=i=>language==="zh"?`第 ${i+1} 天`:language==="th"?`วันที่ ${i+1}`:`Day ${i+1}`;
 const card=(id,label,title,body)=>`<article class="faq-item trip-card"><h3><button class="faq-toggle trip-toggle" type="button" aria-expanded="false" aria-controls="trip-answer-${id}" id="trip-question-${id}"><span class="trip-date">${esc(label)}</span><span class="trip-title">${esc(title)}</span><span class="faq-plus" aria-hidden="true"></span></button></h3><div class="faq-answer" id="trip-answer-${id}" inert><div class="faq-answer-inner"><div class="trip-body">${body}</div></div></div></article>`;
 const list=items=>items.length?`<ul class="trip-tasks">${items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
 const flight=(number,time)=>`<div class="trip-flight"><small>${esc(a.airline)}</small><strong>${esc(number)}</strong><span dir="ltr">${esc(time)}</span></div>`;
 const dated=items=>`<dl class="trip-dates">${items.map(([date,item])=>`<div><dt>${esc(date)}</dt><dd>${esc(item)}</dd></div>`).join("")}</dl>`;
 return `<section class="section container itinerary-section" id="itinerary"><div class="itinerary-intro"><h2>${esc(a.title)}</h2><p class="itinerary-range">${esc(SETTINGS.campDates[language])}</p><p>${esc(a.intro)}</p><p class="itinerary-note">${esc(a.note)}</p></div><div class="trip-list">${a.days.map(([date,title,tasks,number,time],i)=>card(i,dayNumber(i)+" · "+date,title,number?list(tasks.slice(0,i===6?1:2))+flight(number,time)+list(tasks.slice(i===6?1:2)):list(tasks))).join("")}</div><div class="trip-extras">${card("pre",a.preSub,a.preTitle,dated(a.pre)+`<p>${esc(a.preEnd)}</p>`)}${card("travel",language==="en"?"U.S. travel":language==="zh"?"美國同工":"ผู้ร่วมทีมจากสหรัฐฯ",a.travelTitle,a.travel.map(x=>`<p>${esc(x)}</p>`).join("")+dated(a.legs))}</div></section>`;
}
function camp(t){
 const c=t.camp;
 return titleBlock(c.label,c.title,c.intro)+`<section class="container camp-overview">${photo("camp",c.photo,"exodus")}<dl class="details"><div><dt>${esc(c.dates)}</dt><dd>${esc(SETTINGS.campDates[language]||t.pending)}</dd></div><div><dt>${esc(c.location)}</dt><dd>${esc(SETTINGS.campLocation[language]||t.pending)}</dd></div><div><dt>${esc(c.theme)}</dt><dd>${esc(c.themeValue)}</dd></div></dl></section>${tripItinerary()}<section class="section container"><div class="section-heading"><h2>${esc(c.storyTitle)}</h2><p>${esc(c.storyIntro)}</p></div><ol class="story-list">${c.stories.map(([number,title,body],index)=>`<li><span class="step-number" aria-hidden="true">${esc(number)}</span><div><h3>${esc(title)}</h3><p>${esc(body)}</p><a class="scripture-ref" href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(STORY_REFS[index].replace(/–/g,"-"))}&amp;version=NIV" target="_blank" rel="noopener noreferrer">${esc(STORY_REFS[index].replace("Exodus",V5[language].scripture))}</a>${storyArt(index)}</div></li>`).join("")}</ol></section><section class="section mission-band"><div class="container"><h2>${esc(c.activitiesTitle)}</h2><h3 class="activity-heading">${esc(V10[language].stationTitle)}</h3>${stationCards()}<p class="station-credit">${esc(V10[language].past)}</p><h3 class="activity-heading">${esc(V5[language].together)}</h3>${stationCards(true)}${burgersAndBlessings()}<p class="notice">${esc(c.note)}</p>${link("volunteer",c.cta)}</div></section>`;
}
function burgersAndBlessings(){
 const b=BURGERS[language];
 return `<article class="station-card burgers-card"><div class="station-copy"><h3>${esc(b.title)}</h3><p>${esc(b.intro)}</p><div class="faq-item burgers-expand"><h4><button class="faq-toggle" type="button" aria-expanded="false" aria-controls="burgers-story" id="burgers-question"><span>${esc(b.more)}</span><span class="faq-plus" aria-hidden="true"></span></button></h4><div id="burgers-story" class="faq-answer" inert><div class="faq-answer-inner">${b.story.map(p=>`<p>${esc(p)}</p>`).join("")}</div></div></div></div><figure class="station-image"><img src="burgers-and-blessings.webp" alt="${esc(b.alt)}" loading="lazy" decoding="async"></figure></article>`;
}
function stationCards(together=false){
 const v=V10[language],files=["v10-00.webp","v10-01.webp","v10-02.webp","v10-03.webp",null,"v10-04.webp","v10-05.webp"];
 return '<div class="station-grid '+(together?'station-together':'')+'">'+v.stations.map(([name,category,desc],i)=>{if(together?i<5:i>=5)return "";return `<article class="station-card ${i===4?'station-new':''}"><div class="station-copy"><p class="station-category">${esc(category)}</p><h3>${esc(name)}</h3><p>${esc(desc)}</p></div>${files[i]?`<figure class="station-image"><img src="${files[i]}" alt="${esc(category+' · '+v.past)}" loading="lazy"></figure>`:''}</article>`}).join("")+'</div>';
}
function faqIcon(name){
 const paths={
  bible:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zm0 0v15M6 8h3m-1.5-1.5v5"/>',
  music:'<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
  crown:'<path d="m3 7 5 4 4-7 4 7 5-4-2 11H5zm2 14h14"/>',
  temple:'<path d="M3 10h18L12 3zM5 12v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
  heart:'<path d="M20.5 5.5a5 5 0 0 0-8.5 1 5 5 0 0 0-8.5-1c-2 2.5-1 5.5 1 7.5l7.5 7 7.5-7c2-2 3-5 1-7.5z"/>',
  head:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2M3 3l18 18"/>',
  feet:'<path d="M8 4c-2-1-4 1-4 4 0 3 2 4 2 7 0 3 2 4 4 3 3-2 1-5 0-8S10 5 8 4zm8 3c2-1 4 1 4 4 0 3-2 4-2 7 0 3-2 4-4 3-3-2-1-5 0-8s0-5 2-6z"/>',
  spoon:'<ellipse cx="8" cy="6" rx="4" ry="5"/><path d="M8 11v11M17 2v7m-3-7v5q0 4 3 4t3-4V2m-3 9v11"/>',
  road:'<path d="M5 22 9 2m10 20L15 2M12 3v3m0 3v3m0 3v3m0 2v2"/><path d="m2 10 3-3 3 3m-3-3v7m11 1 3 3 3-3m-3 3v-7"/>',
  space:'<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><path d="M2 20v-5a3 3 0 0 1 6 0v5m8 0v-5a3 3 0 0 1 6 0v5M10 11h4m-3-2-2 2 2 2m2-4 2 2-2 2"/>'
 };
 return `<svg class="faq-line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
function faqMedia(i){
 const v=V10[language],p=(file,alt)=>`<button class="faq-image-button" data-faq-photo="${file}" aria-label="${esc(alt)}" type="button"><img src="${file}" alt="${esc(alt)}" loading="lazy"></button>`;
 const links=`<p class="faq-sources"><a href="https://wwwnc.cdc.gov/travel/destinations/traveler/none/thailand" target="_blank" rel="noopener noreferrer">CDC · Thailand</a> · <a href="https://www.cdc.gov/yellow-book/hcp/asia/thailand.html" target="_blank" rel="noopener noreferrer">CDC Yellow Book</a></p>`;
 
 if(i===1){
  const route="M32 75 C78 17 141 17 187 69 Q200 81 213 69 C259 17 322 17 368 75";
  return `<div class="flight-route" aria-label="${esc(v.route.join(' – '))}"><svg viewBox="0 0 400 100" aria-hidden="true"><path class="flight-track" d="${route}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/><path class="flight-progress" d="${route}" pathLength="1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>${[32,200,368].map((x,j)=>`<g class="flight-stop" style="--stop-delay:${j*2.32}s" transform="translate(${x} 75)"><circle class="flight-halo" r="11"/><circle class="flight-dot" r="5.5"/></g>`).join("")}<g class="flight-plane" fill="#b64f40"><path d="M-13-1.8 -7-2 -10-7 -7-7 -2-2 4-2 0-10 3-10 10-2 13-2 Q17 0 13 2 L10 2 3 10 0 10 4 2 -2 2 -7 7 -10 7 -7 2 -13 1.8Z"/><animateMotion dur="4.8s" begin="indefinite" end="indefinite" repeatCount="indefinite" fill="remove" rotate="auto" path="${route}"/></g></svg><div>${v.route.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`;
 }
 if(i===2)return `<div class="faq-money"><span>฿</span><strong>3,000–5,000</strong></div><p class="faq-sources"><a href="https://washingtondc.thaiembassy.org/en/page/visa-information" target="_blank" rel="noopener noreferrer">Thai Embassy</a> · <a href="https://thailand.go.th/issue-focus-detail/thailand-entry-reminder-on-proof-of-funds-for-foreign-visitors" target="_blank" rel="noopener noreferrer">Thailand government guidance</a> · <a href="https://tteo.thaiembassy.org/" target="_blank" rel="noopener noreferrer">TTEO</a></p>`;
 if(i===3)return `<div class="sim-panel"><h4>${esc(v.simTitle)}</h4><dl>${["NT$220","AIS","1 GB","128 Kbps"].map((x,j)=>`<div><dt>${esc(v.simLabels[j])}</dt><dd>${x}</dd></div>`).join("")}</dl><small>${esc(v.groupNote)}</small></div><div class="faq-sim-images">${p("v11-ais-card.webp","AIS tourist SIM reference")}${p("v11-sim-options.webp","SIM card shopping examples")}</div><small>${esc(v.referenceCaption)}</small>`;
 if(i===4||i===13)return `<button type="button" class="button secondary" data-open-guidelines>${esc(v.guidelines)}</button>`;
 if(i===6)return `<div class="baggage-info"><div><svg viewBox="0 0 80 90" aria-hidden="true"><rect x="18" y="25" width="44" height="57" rx="6"/><path d="M31 25V9h18v16M29 35v36M40 35v36M51 35v36"/><circle cx="28" cy="85" r="3"/><circle cx="52" cy="85" r="3"/></svg><strong>${esc(v.baggage[0])}</strong></div><div><span class="baggage-weight">23 kg</span><strong>${esc(v.baggage[1])}</strong></div></div>`;
 if(i===9){const labels={en:["Bible study","Worship and singing"],zh:["讀經分享","敬拜與唱詩"],th:["ศึกษาพระคัมภีร์","นมัสการและร้องเพลง"]}[language];return `<div class="devotion-visual"><span>${faqIcon("bible")}<strong>${esc(labels[0])}</strong></span><span>${faqIcon("music")}<strong>${esc(labels[1])}</strong></span></div>`;}
 if(i===10){const labels={en:["Golden Triangle viewpoint","Mae Fah Luang Garden · Doi Tung","Northern Thailand tea plantations","Mekong River"],zh:["金三角觀景台","皇太后花園・董山","泰北茶園","湄公河"],th:["จุดชมวิวสามเหลี่ยมทองคำ","สวนแม่ฟ้าหลวง ดอยตุง","ไร่ชาภาคเหนือ","แม่น้ำโขง"]}[language];const files=["v11-golden.jpg","v11-garden.jpg","journal-img-0977.webp","v10-08.webp"];return `<h4 class="sight-title">${esc(v.beauty)}</h4><div class="sight-gallery v11-sights">${files.map((file,j)=>`<figure>${p(file,labels[j])}<figcaption>${esc(labels[j])}</figcaption></figure>`).join("")}</div><p class="faq-sources photo-credits"><a href="https://commons.wikimedia.org/wiki/File:Golden_Triangle_1.jpg" target="_blank" rel="noopener noreferrer">Douglas Perkins</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> &nbsp;|&nbsp; <a href="https://commons.wikimedia.org/wiki/File:DoiTungGarden.JPG" target="_blank" rel="noopener noreferrer">Elgaard</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a></p>`;}
 if(i===11)return links;
 if(i===12)return `<p class="faq-sources"><a href="https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security" target="_blank" rel="noopener noreferrer">Travel safety guidance</a></p>`;
 if(i===14)return `<ul class="culture-list">${v.culture.map((x,j)=>`<li style="--faq-item-delay:${j*90}ms"><span aria-hidden="true">${faqIcon(["crown","temple","heart","head","feet","spoon","road","space"][j])}</span><span>${esc(x)}</span></li>`).join("")}</ul>`;
 if(i===15)return `<ol class="mission-principles">${v.principles.map((x,j)=>`<li style="--faq-item-delay:${j*90}ms">${esc(x)}</li>`).join("")}</ol><small>Adapted from Paul Cull’s short-term mission principles, shared by Trevin Wax (2010).</small>`;
 return "";
}
function archives(t){
 const a=t.archives;
 const entries=SETTINGS.archives.length ? `<div class="archive-grid">${[...SETTINGS.archives].sort((a,b)=>String(b.year).localeCompare(String(a.year))).map(entry=>`<article class="archive-card"><figure class="photo parallax-photo archive-cover real"><img src="${esc(entry.image)}" alt="${esc(SETTINGS.photoAlt.archive[language])}" data-parallax loading="eager"></figure><div><p class="eyebrow">${esc(entry.year)}</p><h2>${esc(entry.title[language])}</h2><p>${esc(entry.summary[language])}</p>${safeLink(entry.link)?`<a class="text-link" href="${esc(safeLink(entry.link))}" target="_blank" rel="noopener noreferrer">${esc(a.open)}</a>`:""}</div></article>`).join("")}</div>` : `<div class="empty-archive">${photo("archive",a.photo,"memory")}<div><h2>${esc(a.emptyTitle)}</h2><p>${esc(a.emptyBody)}</p></div></div>`;
 return titleBlock(a.label,a.title,a.intro)+`<section class="container">${entries}</section>${mediaArchive(t)}`;
}
function volunteer(t){
 const v=t.volunteer,f=V7[language];
 return titleBlock(v.label,v.title,v.intro)+`<section class="container page-photography v7-diptych"><figure class="photo parallax-photo real"><img src="journal-img-3784-2.webp" alt="${esc(V5[language].photoAlt[0])}" data-parallax></figure><figure class="photo parallax-photo real"><img src="v7-team-truck.webp" alt="${esc(f.team)}" data-parallax></figure></section><section class="container two-panel"><div><h2>${esc(v.roleTitle)}</h2><div class="stacked-features">${v.roles.map(([a,b])=>`<article><h3>${esc(a)}</h3><p>${esc(b)}</p></article>`).join("")}</div></div><aside class="action-panel"><h2>${esc(v.processTitle)}</h2><ol class="process">${v.process.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><p class="small-note">${esc(v.note)}</p>${link("application",f.apply)}</aside></section>`+application(t);
}
function support(t){
 const s=t.support;
 return titleBlock(s.label,s.title,s.intro)+cinematicPhoto("support-community-visit.webp",V5[language].photoAlt[2],"support-photo")+`<section class="container">${featureCards(s.ways)}</section><section class="section container two-panel"><div><h2>${esc(s.needsTitle)}</h2><ul class="check-list">${s.needs.map(n=>`<li>${esc(n)}</li>`).join("")}</ul><p class="notice">${esc(s.note)}</p></div><aside class="action-panel"><h2>${esc(s.givingTitle)}</h2><p>${esc(safeLink(SETTINGS.donationUrl)?s.givingLive:s.givingPending)}</p>${external(SETTINGS.donationUrl,s.givingButton,s.givingDisabled)}</aside></section>`;
}

// The Q&A keeps all travel information available without sending data anywhere.
const PACK_KEY="camp-v8-packing";
let packed=new Set();
try{const saved=JSON.parse(localStorage.getItem(PACK_KEY)||"[]");if(Array.isArray(saved))packed=new Set(saved.filter(x=>Number.isInteger(x)&&x>=0&&x<FAQ.en.packing.length));}catch{}
// FAQ paragraphs are divided at natural topic changes in each language.
const faqBreaks={
 en:{
  0:["Mosquitoes and other insects"],1:["To coordinate transportation"],2:[],3:["Alternatively, request"],4:["In-person attendance","After the mission trip"],6:["Checked baggage"],8:["Final expenses"],9:["We read a selected passage","The passages and assignments","If you are assigned"],10:["We plan one dedicated sightseeing day"],11:["Preventive malaria medication","Ask a physician","Although doctors","Pack mosquito repellent"],12:["Team safety is a priority"],13:["Avoid private donations"]
 },
 zh:{
  0:["當地可能有蚊子"],1:["為方便安排交通"],2:[],3:["也可於報名表"],4:["強烈建議","短宣結束後"],6:["托運行李"],8:["最終費用"],9:["我們會一起","經文及分工","若輪到您"],10:["預計安排一天"],11:["請依個人健康","雖然醫療"],12:["團隊安全"],13:["不私下奉獻"]
 },
 th:{
  0:["อาจพบยุง"],1:["เพื่อความสะดวก"],2:[],3:[],4:["ขอแนะนำ","หลังจบทริป"],6:["สัมภาระโหลด"],8:["LWAT จะยืนยัน"],9:["หากได้รับมอบหมาย"],10:["วางแผนเที่ยวหนึ่งวัน"],11:["โดยทั่วไป","โปรดปรึกษาแพทย์"],12:["หากมีความเสี่ยง"],13:[]
 }
};
function faqParagraphs(text,i){
 const breaks=(faqBreaks[language]||{})[i]||[];
 const positions=[...new Set(breaks.map(marker=>text.indexOf(marker)).filter(n=>n>0))].sort((a,b)=>a-b);
 return [0,...positions].map((start,j)=>text.slice(start,positions[j]??text.length).trim()).filter(Boolean).map(paragraph=>`<p>${esc(paragraph)}</p>`).join("");
}
function faq(t){
 const f=FAQ[language];
 const day=()=>`<ol class="day-timeline">${f.timeline.map(([time,task],i)=>`<li style="--day-delay:${i*520}ms"><span class="day-time">${esc(time)}</span><span class="day-task">${esc(task)}</span></li>`).join("")}</ol>`;
 const checklist=()=>`<div class="packing-panel"><div class="packing-head"><span id="packing-count" role="status" aria-live="polite">${packed.size} / ${f.packing.length} ${esc(f.packed)}</span><button type="button" class="packing-reset" id="packing-reset">${esc(f.reset)}</button></div><progress id="packing-progress" max="${f.packing.length}" value="${packed.size}" aria-label="${esc(f.packed)}"></progress><ul class="packing-list">${f.packing.map((item,i)=>`<li><label><input type="checkbox" data-pack="${i}" ${packed.has(i)?"checked":""}><span>${esc(item)}</span></label></li>`).join("")}</ul><p class="small-note">${esc(f.local)}</p></div>`;
 const row=i=>`<article class="faq-item"><h3><button class="faq-toggle" type="button" aria-expanded="false" aria-controls="faq-answer-${i}" id="faq-question-${i}"><span>${esc(f.questions[i][0])}</span><span class="faq-plus" aria-hidden="true"></span></button></h3><div class="faq-answer" id="faq-answer-${i}" inert><div class="faq-answer-inner">${faqParagraphs(f.questions[i][1],i)}${(f.details[i]||[]).map(detail=>faqParagraphs(detail,i)).join("")}${i===5?day()+`<p class="schedule-note">${esc(f.scheduleNote)}</p>`:i===7?checklist():""}${faqMedia(i)}${[1,10].includes(i)?`<div class="faq-itinerary-link">${link("itinerary",ITINERARY[language].view,"secondary")}</div>`:""}</div></div></article>`;
 const accents=["faq-mango-sticky-rice.webp","faq-mangosteen.webp","faq-durian.jpeg","faq-elephants.webp"];
 const accent=(file,side,extra="")=>`<div aria-hidden="true" class="faq-decor faq-decor-${side} ${extra}"><img src="${file}" alt="" data-parallax loading="lazy" decoding="async"></div>`;
 return `<div class="faq-journey"><div class="faq-hero">${accent("faq-rambutan.webp","right","faq-decor-rambutan")}${titleBlock(f.label,f.title,f.intro)}</div><section class="container faq-wrap">${[[1,6,16,7,8,11],[0,2,3,10,12],[4,5,9],[13,14,15]].map((ids,i)=>`<div class="faq-group">${accent(accents[i],i%2===0?"left":"right",i===3?"faq-decor-elephant":"")}<h2>${esc(f.groups[i])}</h2><div class="faq-rows">${ids.map(row).join("")}</div></div>`).join("")}<div class="faq-tail">${accent("faq-golden-triangle-team.webp","right","faq-decor-team")}<div class="faq-contact"><h2>${esc(f.ask)}</h2><p>${SETTINGS.contactEmails.map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(" · ")}</p>${link("application",V7[language].apply)}</div></div></section></div><dialog id="faq-photo-modal" class="faq-photo-modal"><button type="button" aria-label="${esc(language==="zh"?"關閉":language==="th"?"ปิด":"Close")}">×</button><img alt=""></dialog>`;
}
function setupFAQ(){
 const f=FAQ[language];
 document.querySelectorAll(".faq-toggle").forEach(btn=>btn.addEventListener("click",()=>{
  const item=btn.closest(".faq-item"), answer=$(btn.getAttribute("aria-controls")),open=btn.getAttribute("aria-expanded")!=="true";
  btn.setAttribute("aria-expanded",String(open));item.classList.toggle("is-open",open);answer.inert=!open;const flight=answer.querySelector("animateMotion");if(flight){if(open&&!matchMedia("(prefers-reduced-motion: reduce)").matches)flight.beginElement?.();else if(!open)flight.endElement?.();}
 }));
 document.querySelectorAll("[data-open-guidelines]").forEach(b=>b.addEventListener("click",()=>{const q=$("faq-question-15");if(q.getAttribute("aria-expanded")!=="true")q.click();q.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});q.focus({preventScroll:true});}));
 document.querySelectorAll("[data-faq-photo]").forEach(b=>b.addEventListener("click",()=>{const d=$("faq-photo-modal");d.querySelector("img").src=b.dataset.faqPhoto;d.querySelector("img").alt=b.querySelector("img").alt;d.showModal();}));
 const modal=$("faq-photo-modal");if(modal){modal.querySelector("button").onclick=()=>modal.close();modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});}
 const count=$("packing-count"),progress=$("packing-progress");if(!count||!progress)return;
 const save=()=>{try{localStorage.setItem(PACK_KEY,JSON.stringify([...packed]));}catch{}count.textContent=packed.size+" / "+f.packing.length+" "+f.packed;progress.value=packed.size;};
 const boxes=[...document.querySelectorAll("[data-pack]")];
 boxes.forEach(box=>box.addEventListener("change",()=>{const i=Number(box.dataset.pack);box.checked?packed.add(i):packed.delete(i);save();}));
 $("packing-reset").addEventListener("click",()=>{packed.clear();boxes.forEach(box=>box.checked=false);save();});
}
function videoCard(t, entry, featured=false){
 const [file,poster,en,zh,th]=entry; const caption=language==="zh"?zh:language==="th"?th:en;
 return `<figure class="camp-video ${featured?"featured":""}"><video controls preload="none" playsinline poster="${esc(poster)}" aria-label="${esc(caption)}"><source src="${esc(file)}" type="video/mp4"></video><figcaption>${esc(caption)}</figcaption></figure>`;
}
function mediaArchive(t){
 const label=language==="th"?"ปิด":language==="zh"?"關閉":"Close";
 const prev=language==="th"?"ก่อนหน้า":language==="zh"?"上一張":"Previous";
 const next=language==="th"?"ถัดไป":language==="zh"?"下一張":"Next";
 const loc=([file,en,zh,th])=>language==="zh"?zh:language==="th"?th:en;
 
 const gallery=(items,offset)=>items.map((v,i)=>`<figure><button class="gallery-photo" type="button" data-gallery="${i+offset}" aria-label="${esc(loc(v))}"><img src="${esc(v[0])}" alt="${esc(loc(v))}" loading="lazy"></button></figure>`).join("");
 return `<section class="section container"><div class="section-heading"><h2>${esc(t.videoTitle)}</h2><p>${esc(t.videoIntro)}</p></div>${videoCard(t,SETTINGS.videos[0],true)}<h3 class="media-heading">${esc(t.videosMore)}</h3><div class="video-grid">${SETTINGS.videos.slice(1).map(v=>videoCard(t,v)).join("")}</div><h2 class="media-heading">${esc(t.galleryTitle)}</h2><details class="photo-album"><summary><div class="album-preview"><img src="journal-img-0983.webp" alt="" loading="lazy"></div><div class="album-title"><h3>${esc(V5[language].album)}</h3><p>${SETTINGS.gallery.length} ${esc(V5[language].photoCount)}</p></div><span class="album-toggle" aria-hidden="true"></span></summary><div class="photo-gallery">${gallery(SETTINGS.gallery,0)}</div></details><p class="small-note">${esc(t.privateMedia)}</p><dialog id="gallery-modal"><button id="gallery-close" type="button">${esc(label)} ×</button><div class="gallery-view"><img id="gallery-large" alt=""></div><div class="gallery-controls"><button id="gallery-prev" type="button">${esc(prev)}</button><span id="gallery-count"></span><button id="gallery-next" type="button">${esc(next)}</button></div></dialog></section>`;
}
function setupGallery(){
 const modal=$("gallery-modal");if(!modal)return;
 const items=SETTINGS.gallery;let i=0,last;
 const show=()=>{const v=items[i];const caption=v[language==="zh"?2:language==="th"?3:1];$("gallery-large").src=""+v[0];$("gallery-large").alt=caption;$("gallery-count").textContent=(i+1)+" / "+items.length};
 const step=d=>{i=(i+d+items.length)%items.length;show()};
 document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>{last=b;i=Number(b.dataset.gallery);show();modal.showModal();$("gallery-close").focus()}));
 $("gallery-close").onclick=()=>modal.close();$("gallery-prev").onclick=()=>step(-1);$("gallery-next").onclick=()=>step(1);modal.addEventListener("close",()=>last?.focus());modal.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
}
const liveForms=document.querySelector('meta[name="application-submissions"]')?.content==="cloudflare";
function application(t){
 const f=V7[language];
 const field=(name,title,type="text",required=true,attrs="")=>`<label>${esc(title)}<input name="${name}" type="${type}" ${required?"required":""} ${attrs}></label>`;
 return `<section class="section container" id="application"><div class="form-panel application-v7"><h2>${esc(f.formTitle)}</h2><p class="notice">${esc(liveForms?f.live:f.preview)}</p><form id="camp-application" name="camp-application" method="post" action="/api/application" autocomplete="${liveForms?"on":"off"}"><input type="hidden" name="form-name" value="camp-application"><p hidden><label>Leave blank<input name="bot-field" tabindex="-1" autocomplete="off"></label></p><fieldset><legend>${esc(f.personal)}</legend><div class="form-fields">${field("name",f.name,"text",true,'maxlength="100"')}${field("age",f.age,"number",true,'min="1" max="120" step="1"')}${field("grade",f.grade,"text",false,'maxlength="100"')}${field("email",f.email,"email",true,'maxlength="150"')}${field("phone",f.phone,"tel",true,'maxlength="40"')}${field("country",f.country,"text",true,'maxlength="100"')}</div><div class="guardian-field" role="group" aria-labelledby="guardian-question"><p id="guardian-question">${esc(f.guardian)}</p><label class="consent-row"><input type="checkbox" name="guardian-participation" value="yes"><span>${esc(f.guardianYes)}</span></label></div><div class="guardian-field"><p>${esc(V10[language].simRequest)}</p><label class="consent-row"><input type="checkbox" name="sim-card-request" value="yes"><span>${esc(V10[language].simYes)}</span></label></div></fieldset><fieldset><legend>${esc(f.emergency)}</legend><div class="form-fields">${field("emergency-name",f.emName,"text",true,'maxlength="100"')}${field("emergency-relationship",f.relationship,"text",true,'maxlength="100"')}${field("emergency-email",f.emEmail,"email",false,'maxlength="150"')}${field("emergency-phone",f.emPhone,"tel",true,'maxlength="40"')}</div></fieldset><label>${esc(f.why)}<textarea name="motivation" required rows="6" maxlength="3000"></textarea></label><label class="consent-row"><input type="checkbox" name="consent" value="yes" required><span>${esc(f.consent)}</span></label><p class="small-note">${esc(f.minor)}</p><button class="button primary" type="submit">${esc(liveForms?f.send:f.try)}</button><p id="application-result" role="status" aria-live="polite"></p></form></div></section>`;
}
function setupApplication(){
 const form=$("camp-application");if(!form)return;
 let pendingId="", pendingSignature="";
 form.addEventListener("submit",async event=>{
  event.preventDefault();const f=V7[language],result=$("application-result"),button=form.querySelector('button[type="submit"]');
  if(!liveForms){form.reset();result.textContent=f.demo;return;}
  button.disabled=true;button.textContent=f.sending;result.textContent="";
  try{const data=new FormData(form);if(!data.has("guardian-participation"))data.set("guardian-participation","no");if(!data.has("sim-card-request"))data.set("sim-card-request","no");const payload=Object.fromEntries(data.entries());const signature=JSON.stringify(payload);if(!pendingId||pendingSignature!==signature){pendingId=crypto.randomUUID();pendingSignature=signature;}const response=await fetch("/api/application",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({requestId:pendingId,data:payload})});const confirmation=await response.json();if(!response.ok||confirmation.ok!==true)throw Error("submission");pendingId="";pendingSignature="";form.reset();result.textContent=f.done;}
  catch{result.textContent=f.error;}finally{button.disabled=false;button.textContent=f.send;}
 });
}
const renderers={home,mission,camp,archives,faq,volunteer,support};
function render(navigate) {
 const hash=location.hash.slice(1);
 if(hash==="application") activePage="volunteer";
 else if(hash==="itinerary") activePage="camp";
 else if(PAGES.includes(hash)) activePage=hash;
 else if(hash!=="main") activePage="home";
 const t=COPY[language];
 document.documentElement.lang=language==="zh"?"zh-Hant":language;
 document.title=`${t.nav[activePage]} | ${t.name}`;
 $("skip-link").textContent=t.skip;
 renderHeader(t);
 $("main").innerHTML=renderers[activePage](t)+(t.draft?`<div class="draft-info">${esc(t.draft)}</div>`:"");
 renderFooter(t);
 setupGallery(); setupMotion(); setupApplication(); setupFAQ();
 const form=$("interest-preview"); if(form) form.addEventListener("submit",event=>{event.preventDefault();form.reset();$("interest-result").textContent=t.application.demoResult;});
 if(hash==="application"||hash==="itinerary"){requestAnimationFrame(()=>$(hash)?.scrollIntoView({block:"start"}));}
 else if(navigate){window.scrollTo(0,0);$("main").focus({preventScroll:true});}
}
window.addEventListener("hashchange",()=>{if(location.hash==="#main")return;menuOpen=false;render(true);});
$("skip-link").addEventListener("click",event=>{event.preventDefault();$("main").focus();});
render(false);
