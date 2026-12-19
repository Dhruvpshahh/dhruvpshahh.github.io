const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icons = {
  arrow: 'M5 19 19 5M6 5h13v13', right:'M3 12h18m-7-7 7 7-7 7', close:'M5 5l14 14M5 19 19 5',
  brief:'M3 7h18M3 12h18M3 17h12', detail:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  moon:'M21 14a9.5 9.5 0 0 1-11-11A9.5 9.5 0 1 0 21 14Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  github:'M9 22v-3.8c0-.9.2-1.6.7-2C6.1 15.8 3 14.6 3 9.6c0-1.4.5-2.6 1.4-3.5-.3-.9-.4-2.2.1-3.6 1 0 2.6.5 4 1.5a14 14 0 0 1 7 0c1.4-1 3-1.5 4-1.5.5 1.4.4 2.7.1 3.6.9.9 1.4 2.1 1.4 3.5 0 5-3.1 6.2-6.7 6.6.5.4.7 1.1.7 2V22M9 19c-4 1.4-4.5-2.8-6.5-2.8',
  linkedin:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7.3 10.5v6.7m0-10.4v.2M11.4 17.2v-6.7m0 3c0-4.1 5.5-4.1 5.5-.2v3.9',
  mail:'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM3 6l9 7 9-7'
};
const icon = name => `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const clock = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Kolkata', hour:'numeric', minute:'2-digit'});
function updateClock() { $('#clock').textContent = clock.format(new Date()); }
updateClock(); setInterval(updateClock, 15000);

function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme').innerHTML = icon(dark?'sun':'moon');
  $('#theme').setAttribute('aria-label',`Switch to ${dark?'light':'dark'} mode`);
}
try { theme(localStorage.getItem('theme')==='dark'); } catch { theme(false); }
$('#theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark');
  theme(dark);
  try { localStorage.setItem('theme',dark?'dark':'light'); } catch {}
};

const jobs = [
  {
    company:'G2 Risk Solutions', logo:'g2', mark:'G2', dates:'Apr 2025 – Present', role:'Software Engineer II · Merchant Risk',
    intro:'I build systems that help financial institutions assess merchant risk. Our engine combines checks across 14 data sources with multilingual analysis of merchant websites.',
    flow:true,
    metrics:[['~25K','evaluations / day'],['126K','peak in one day'],['99.6%','completion that day'],['~700K','pages analysed / month']],
    notes:[
      ['Merchant screening at scale', 'I integrated sanctions, consumer complaint and court records into the risk engine. Those integrations handled 3.5M+ checks with sub-second median latency. I used Redis to share provider rate limits across workers and job leases to recover interrupted checks.'],
      ['Website intelligence', 'I built a multilingual AI pipeline that evaluates merchant policies, checks contact details and flags potential mismatches between a business and its declared category. Reviewers can trace findings back to source pages.'],
      ['Automated report delivery', 'I built an AWS Step Functions and Lambda workflow for SFTP and HTTP delivery. It handles client authentication and stages SFTP files so recipients only see completed uploads.']
    ],tags:'Java · Spring WebFlux · Python · PostgreSQL · Redis · RabbitMQ · Docker · Kubernetes · AWS'
  },
  {
    company:'G2 Risk Solutions', logo:'g2', mark:'G2', dates:'Jun 2024 – Mar 2025', role:'Software Engineer I · Operations & Merchant Risk',
    intro:'I led development of C-Trac, a platform financial institutions use to track regulatory changes, review submissions and generate compliance reports.',
    metrics:[['300+','regulatory updates'],['30%','less review time']],
    notes:[
      ['Regulatory research & RAG', 'I automated classification of RBI and HKMA notices and built a RAG assistant that retrieves relevant notices from Pinecone before answering reviewers’ questions. I also built role-based approvals and XBRL reporting.'],
      ['Merchant risk infrastructure', 'I used Prometheus queue metrics to scale Kubernetes workers as the backlog of merchant checks grew or cleared.']
    ],
    tags:'Django · React · PostgreSQL · Pinecone · Prometheus'
  },
  {
    company:'Media.net',logo:'media',mark:'m',dates:'May – Jul 2023',role:'Software Engineering Intern · Programmatic Buying',
    intro:'I worked on Media.net’s real-time bidding system, refining which ad slots qualified for a bid and measuring how much of the bidding deadline went into parsing requests.',
    notes:[
      ['Ad eligibility', 'I added filters for interstitial and rewarded ads, with tests covering both matching and conflicting signals from the publisher and the ad slot configuration.'],
      ['Latency and privacy', 'I measured request parsing time across bidding integrations with a Prometheus histogram and visualised it in Grafana. I also updated IPv6 address truncation and added support for disabling cookie syncing under MSPA rules.']
    ],
    tags:'Java · OpenRTB · Protobuf · Prometheus · Grafana'
  }
];
$('#jobs').innerHTML=jobs.map((job,index)=>`<article class="job">
  <div class="logo ${job.logo}" aria-hidden="true"><span>${job.mark}</span></div>
  <div><div class="job-head"><h3>${job.company}</h3><span class="dates">${job.dates}</span></div>
  <div class="role">${job.role}</div><p>${job.intro}</p>
  ${job.flow?'<button class="inline" id="risk-flow" aria-haspopup="dialog">How a merchant check works ↗</button>':''}
  <div class="extra" id="job-${index}" hidden>
    ${job.metrics?`<div class="metrics">${job.metrics.map(([value,label])=>`<div><b>${value}</b>${label}</div>`).join('')}</div>`:''}
    ${job.notes.map(([topic,copy])=>`<section class="work-topic"><h4>${topic}</h4><p>${copy}</p></section>`).join('')}<div class="tags">${job.tags}</div>
  </div><button class="inline" aria-expanded="false" aria-controls="job-${index}">Show more +</button></div>
</article>`).join('');
function expand(button,open) {
  document.getElementById(button.getAttribute('aria-controls')).hidden=!open;
  button.setAttribute('aria-expanded',open);
  button.textContent=open?'Show less −':'Show more +';
}
const disclosures=$$('.job button[aria-controls]');
function syncLevel() {
  const count=disclosures.filter(b=>b.getAttribute('aria-expanded')==='true').length;
  $('[data-level=brief]').setAttribute('aria-pressed',!count);
  $('[data-level=detailed]').setAttribute('aria-pressed',count===disclosures.length);
}
disclosures.forEach(button=>button.onclick=()=>{
  const open=button.getAttribute('aria-expanded')==='false';
  expand(button,open);syncLevel();
  if(!open && button.getBoundingClientRect().top<0)button.closest('.job').scrollIntoView();
});
$$('[data-level]').forEach(button=>button.onclick=()=>{
  disclosures.forEach(item=>expand(item,button.dataset.level==='detailed'));syncLevel();
});

const projects=[
  ['College','Protecting ML accelerators','Bachelor’s thesis · 2023–24','How do you test an AI chip without exposing the model inside it?',
    'Hardware tests can expose internal values that should stay private. With Dr. Chandan Karfa, I studied ways to protect trained models during chip testing.',
    'We proposed a hardware design that protects the connections between layers while preserving normal predictions for the intended user. The challenge was balancing protection with the extra circuitry it requires.'],
  ['Personal','Flight Ease','Python · Django · 2024','What happens to the seat count when a traveler cancels a booking?',
    'I built a flight search and booking flow that connects a flight to a reservation and the passengers traveling on it.',
    'A booking shows up in two places: the traveler’s history and the flight’s remaining inventory. Cancellation has to account for both.', 'FlightEase'],
  ['College','Inside xv6','C · Operating systems · 2022','What happens when a CPU has to choose between jobs that behave very differently?',
    'In our operating systems lab I implemented a hybrid of shortest-job-first and round-robin scheduling. I tested it with tasks that spent most of their time computing and tasks that waited for input or output.',
    'I also worked on kernel threads, locks, lazy memory allocation and page replacement.','xv6-Operating-Systems-Lab'],
  ['Personal','Auctioneer','Flutter · Cloud Firestore · 2022','Two people see the same price. What happens when they both place a bid?',
    'The auction screen listens for price changes in Firestore. But even a live screen can be out of date by the time someone taps the bid button.',
    'The bid handler reads the latest price inside a transaction and checks the offer against it before writing the new price.','auctioneer-app'],
  ['Personal','Address Locator','Node.js · MongoDB · Mapbox · 2022','Enter a street address and see the store appear on a map.',
    'I built an Express API that checks store IDs and turns addresses into coordinates before saving them as GeoJSON points in MongoDB.',
    'Doing the lookup once, when the store is added, means the map can load every marker without looking up the addresses again.','Address-Locator']
];
const moreProjects=[
  ['College','Database internals','C++ · CS246 · 2022','How does a hash table grow without moving every record?',
    'In my database labs, I worked with a directory of buckets. When one fills up, the implementation splits it and redirects the relevant directory entries. Buckets can merge again as the data shrinks.',
    'The other exercises explore B+ trees, heap files and sorting data in batches when it won’t all fit in memory.','CS246-DBMS-Labs'],
  ['Personal','Dashtoon Comics','JavaScript · Image generation · 2023','Turn text prompts into a comic strip, one panel at a time.',
    'For a placement assignment, I built a browser editor around an image generation service. Each prompt supplies artwork for a panel.',
    'The editor lets you annotate or replace individual images, adjust panel spacing and borders, and download the finished strip.','DashtoonComics'],
  ['College','Mini Shell','C++ · Linux · 2022','Why does cd have to run inside the shell?',
    'A child process can change its own working directory, but the parent shell stays where it was. That makes cd different from running an external program.',
    'This lab explores that distinction alongside quoted arguments, shell variables, pipes and file redirection.','Mini-Shell'],
  ['College','Assignment submission portal','Python · Programming languages · 2023','A course project built around a familiar campus routine: turning in assignments.',
    'I worked on a Django portal where students register for courses, find assignments and revise submissions. Instructors can review and grade the work.',
    'The same assignment needs two different views: a student’s own submission and an instructor’s list of submissions for the course.','Assignment_Submission_Portal'],
  ['Personal','Messaging app','Dart · Flutter · 2022','An early experiment in building a mobile chat experience with Flutter.',
    'I used Google sign-in for identity and Firestore for chat messages. Users can also change their display name and profile photo.',
    'The app uploads the photo to Firebase Storage and saves its URL in the profile, keeping image files separate from chat records.','Messaging-App'],
  ['Personal','Blog manager','Node.js · Express · MongoDB · 2022','A server-rendered blog with a page for each post.',
    'I used Express routes to handle listing, creating, reading and deleting posts. Controllers handle the requests and a MongoDB model stores the posts.',
    'EJS templates reuse the same navigation and footer across the index, post and writing pages.','Node.JS'],
  ['Personal','Majuli in VR','Unity · C# · Group project','Explore Majuli Island in Assam through a series of connected panoramas.',
    'This collaborative Android project lets visitors point at a destination, read its name and use a headset trigger to enter the scene.',
    'The tour links viewpoints together. Choosing a direction swaps the panorama around the viewer, creating a sense of travel without continuous movement.'],
  ['Personal','Early interface studies','Flutter · Django · Bootstrap','Small experiments in navigating an app, planning a flight and styling a page.',
    'A Flutter prototype divides auctions into past, current and upcoming events. A separate Django prototype takes a traveler from sign-in to a journey planner.',
    'Standalone HTML and CSS exercises explore responsive navigation, typography and form controls. These are interface studies rather than full applications.']
];
const dialog=$('dialog');
$('#risk-flow').onclick=()=>showStory('G2 Risk Solutions · My contributions','Merchant risk evaluation',`
  <div class="risk-map" aria-label="Merchant details feed two kinds of checks, which inform a risk assessment">
    <strong>Merchant details</strong>
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0V12H75V24M150 12H225V24"/></svg>
    <div><span>External records</span><span>Website analysis</span></div>
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M75 0V10H225V0M150 10V22M145 17L150 22L155 17"/></svg>
    <strong>Risk assessment &amp; evidence</strong>
  </div>
  <p>Financial institutions use these checks to assess a business. Here’s where I contributed.</p>
  <ol class="risk-path">
    <li><h3>Match the merchant</h3><p>I combined fuzzy name matching with domain and address checks to distinguish businesses with similar names.</p></li>
    <li><h3>Check external records</h3><p>I integrated sanctions lists, complaints and court records, sharing each provider’s rate limit across workers.</p></li>
    <li><h3>Analyse the website</h3><p>I built a multilingual AI pipeline to check policies, contact details and whether the site matches the declared business category.</p></li>
    <li><h3>Review the findings</h3><p>The engine brings the signals together for risk scoring. I linked website findings to source pages so reviewers can verify them.</p></li>
  </ol>
  <div class="risk-impact"><strong>99.6% completion</strong>The engine processed 126,000 evaluations on a peak day. I added time-limited job claims so another worker could recover interrupted checks.</div>
`);
function showStory(type,title,content) {
  $('#story').innerHTML=`<div class="eyebrow">${type}</div><h2 id="dialog-title">${title}</h2>${content}`;
  dialog.showModal();dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=event=>{
  if(event.target!==dialog)return;
  const {left,right,top,bottom}=dialog.getBoundingClientRect();
  if(event.clientX<left || event.clientX>right || event.clientY<top || event.clientY>bottom)dialog.close();
};
function renderProjectList(list,items,filter) {
  list.replaceChildren();
  items.filter(item=>filter==='All'||filter===item[0]).forEach(([type,title,meta,question,first,second,repo])=>{
    const article=document.createElement('article');article.className='project';
    article.innerHTML=`<div><div class="dates">${meta}</div><h3><button>${title}</button></h3><p>${question}</p></div><button class="open-project" aria-label="Read about ${title}">${icon('arrow')}</button>`;
    article.querySelectorAll('button').forEach(button=>button.onclick=()=>showStory(type,title,`<p>${first}</p>${second?`<p>${second}</p>`:''}${repo?`<a class="inline" href="https://github.com/Dhruvpshahh/${repo}" target="_blank" rel="noopener">View on GitHub ${icon('arrow')}</a>`:''}`));
    list.append(article);
  });
}
const projectToggle=$('#project-toggle');
const extraList=$('#more-projects');
function setProjectsExpanded(open) {
  extraList.hidden=!open;
  projectToggle.setAttribute('aria-expanded',String(open));
  projectToggle.textContent=open?'Show less −':'Show more ('+extraList.childElementCount+') +';
}
projectToggle.onclick=()=>setProjectsExpanded(extraList.hidden);
function renderProjects(filter) {
  renderProjectList($('#project-list'),projects,filter);
  renderProjectList(extraList,moreProjects,filter);
  projectToggle.hidden=!extraList.childElementCount;
  setProjectsExpanded(false);
}
renderProjects('All');
$$('.filters button').forEach(button=>button.onclick=()=>{
  $$('.filters button').forEach(other=>other.setAttribute('aria-pressed',button===other));renderProjects(button.textContent);
});
const facts=[
  ['Home is Vadodara','I was born and raised in Vadodara, Gujarat. My next two stops were Guwahati for college and Bengaluru for work.'],
  ['Three languages, fluently','I speak Gujarati, Hindi and English.'],
  ['A hostel of 500+','My fellow residents elected me Welfare Secretary of Kameng Hostel at IIT Guwahati.'],
  ['A little Assamese','Four years studying in Assam taught me a little Assamese. I can follow bits of a conversation.'],
  ['572 out of 40,000+','That was my global rank in Codeforces Round 894. I still enjoy a problem with a surprisingly short answer.'],
  ['Beyond computer science','I also studied robotics and AI as my minor at IIT Guwahati.'],
  ['A team win','In December 2024, our team received the Best Team Award at G2 Risk Solutions.']
];
let factIndex=0;
window.showFact=()=>{
  const [title,copy]=facts[factIndex++%facts.length];
  showStory('A little more about me',title,`<p>${copy}</p><button class="inline" id="another">Another fact ${icon('right')}</button>`);
  $('#another').onclick=()=>{window.showFact();$('#another').focus()};
};
$('.figure').onclick=window.showFact;
// Rotate question types and vary the inputs without relying on a trivia service.
const aptitude=[
  ['Quant · Percentages',n=>{
    const price=400+100*n,discount=10+5*(n%5);
    return [`A shop marks a ₹${price} item up by 20%, then discounts the marked price by ${discount}%. What is the final price?`,
      `₹${price*12*(100-discount)/1000}. The marked price is ₹${price*12/10}. The discount applies to that higher price, so multiply it by ${100-discount}/100.`];
  }],
  ['MAT · Number series',n=>{
    const a=n+2,terms=Array.from({length:6},(_,i)=>a+i*(i+a));
    return [`Find the next term: ${terms.slice(0,5).join(', ')}, ?`,
      `${terms[5]}. The gaps are ${[1,3,5,7].map(i=>a+i).join(', ')}. Each gap grows by 2, so add ${a+9} to ${terms[4]}.`];
  }],
  ['Quant · Time and work',n=>{
    const k=n+2;
    return [`One pump fills a tank in ${3*k} minutes, another in ${6*k}. With both running at constant rates, how long does it take to fill the empty tank?`,
      `${2*k} minutes. Together they fill 1/${3*k} + 1/${6*k} = 3/${6*k} of the tank per minute. Divide ${6*k} by 3.`];
  }],
  ['MAT · Ranking',n=>{
    const left=n+5,right=2*n+7;
    return [`In a single row, Mira is number ${left} counting from the left and number ${right} counting from the right. How many people are in the row?`,
      `${left+right-1} people. Both counts include Mira, so subtract one: ${left} + ${right} − 1.`];
  }],
  ['Quant · Ratios',n=>{
    const a=n+2,b=a+3;
    return [`A jar contains red and blue beads in the ratio ${a}:${b}. Adding 12 red beads makes the counts equal. How many beads were in the jar originally?`,
      `${4*(a+b)} beads. The difference of 3 parts equals 12 beads, so each part is 4 beads. There were ${a+b} parts before the addition.`];
  }],
  ['MAT · Direction sense',n=>{
    const k=n+1;
    return [`You walk ${3*k+5} m north, turn right and walk ${4*k} m, then turn right and walk 5 m. How far are you from the start in a straight line?`,
      `${5*k} m. You’re ${3*k} m north and ${4*k} m east of the start. These are the legs of a 3:4:5 triangle scaled by ${k}.`];
  }],
  ['Quant · Average speed',n=>{
    const k=n+6;
    return [`A car travels to a town at ${3*k} km/h and returns along the same route at ${6*k} km/h. With no stops, what is the average speed?`,
      `${4*k} km/h. Imagine the town is ${6*k} km away. The trip takes 2 hours out and 1 back, covering ${12*k} km in 3 hours.`];
  }],
  ['MAT · Letter coding',n=>{
    const shift=n%7+1,word=['POND','FISH','MATH','BIRD','CODE','LEAF','RAIN','MIND','BOOK','STAR'][n%10];
    const encode=s=>Array.from(s,c=>String.fromCharCode(65+(c.charCodeAt(0)-65+shift)%26)).join('');
    return [`A code shifts every letter forward by the same amount, wrapping after Z. If KOI becomes ${encode('KOI')}, how is ${word} written?`,
      `${encode(word)}. K becomes ${encode('K')}, a shift of ${shift}. Apply that shift to each letter of ${word}.`];
  }]
];
let puzzleNumber=Math.floor(Math.random()*aptitude.length*10);
function nextPuzzle(){
  const [topic,make]=aptitude[puzzleNumber%aptitude.length];
  const [question,solution]=make(Math.floor(puzzleNumber/aptitude.length)%20);
  puzzleNumber++;
  showStory('Aptitude challenge',topic,`<p id="question">${question}</p>
    <p id="answer" hidden>${solution}</p><div class="puzzle-actions">
    <button class="button" id="reveal" aria-controls="answer" aria-expanded="false">Show solution</button>
    <button class="inline" id="next-puzzle">Next puzzle ${icon('right')}</button></div>`);
  const answer=$('#answer'),reveal=$('#reveal');
  reveal.onclick=()=>{
    answer.hidden=!answer.hidden;
    reveal.setAttribute('aria-expanded',String(!answer.hidden));
    reveal.textContent=answer.hidden?'Show solution':'Hide solution';
  };
  $('#next-puzzle').onclick=()=>{nextPuzzle();$('#next-puzzle').focus({preventScroll:true})};
}
$('#puzzle').onclick=nextPuzzle;
function navigate() {
  const route=location.hash.slice(1);
  const name=['work','about','projects'].includes(route)?route:'home';
  if(dialog.open)dialog.close();
  for(const page of ['home','projects','about'])document.getElementById(page).hidden=page!==(name==='work'?'home':name);
  $$('nav a').forEach(link=>link.hash==='#'+name?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'));
  document.title=`Dhruv Shah · ${name==='home'?'Software Engineer':name[0].toUpperCase()+name.slice(1)}`;
  if(name==='work')$('#work').scrollIntoView();else if(route!=='main')window.scrollTo(0,0);
}
addEventListener('hashchange',navigate);navigate();
$('.skip').onclick=event=>{
  event.preventDefault();
  $('#main').focus({preventScroll:true});
  $('#main').scrollIntoView();
};
$$('a[href="#home"]').forEach(link=>link.addEventListener('click',event=>{if(location.hash==='#home'){event.preventDefault();window.scrollTo(0,0)}}));
