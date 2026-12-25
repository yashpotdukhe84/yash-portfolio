/* Local, privacy-preserving question retrieval. The public portfolio is the only knowledge source. */
(function () {
  'use strict';
  const projects = [
    {id:'classic', name:'Classic Business Models', aliases:['classic','classical','clasical','classic model','classical model','clasical model','cbm','business model','business models','product management'],
      description:'A collaborative business management system. Yash contributed to product categorization, adding and updating products, viewing products, search, and pagination.',
      stack:'Java, Spring Boot, Spring Data JPA, MySQL, and Thymeleaf.',
      demo:'demos/index.html?project=classic', demoLabel:'Interactive browser preview', repo:'Classic_Business_Models_Server', demoNote:'The portfolio preview uses sample product data and does not connect to the actual Spring Boot backend.'},
    {id:'pocket', name:'Pocket', aliases:['pocket','expense tracker','expenses','budget','budgeting','personal finance'],
      description:'A full-stack personal expense tracker for recording spending, organizing monthly budgets, and account-specific expense histories.',
      stack:'Java 21, Spring Boot, Spring JDBC, MySQL, and JavaScript.',
      demo:'demos/index.html?project=pocket', demoLabel:'Interactive browser preview', hosted:'https://pocket-yash-expenses.onrender.com/', repo:'personal-expense-tracker', demoNote:'The browser preview uses sample expenses. The original hosted app may take time to start or be temporarily unavailable.'},
    {id:'safevoice', name:'SAFEVOICE', aliases:['safevoice','safe voice','safvoic','safevoic','mobile safety','voice','react native'],
      description:'A mobile safety-focused prototype exploring voice features, Firebase authentication, permissions, and an alert-oriented mobile experience.',
      stack:'React Native, TypeScript, Firebase, and React Navigation.',
      demo:'demos/index.html?project=safevoice', demoLabel:'Interactive browser preview', repo:'SAFEVOICE', demoNote:'The preview simulates sample signals only. It does not record audio, send messages, or provide monitoring or emergency support.'},
    {id:'neuromart', name:'NeuroMart', aliases:['neuromart','neuro mart','neruomart','ecommerce','e commerce','storefront','shopping','catalog'],
      description:'A React storefront with a Spring Boot API, including product browsing, search, shopping cart, authentication, and order-management features.',
      stack:'React, Vite, Java, Spring Boot, MySQL, and REST APIs.',
      demo:'demos/index.html?project=neuromart', demoLabel:'Interactive browser preview', repo:'Neuromart-Project-', demoNote:'The preview has a sample catalog and a local cart only. There are no real accounts, orders, or payments.'}
  ];
  const github='https://github.com/yashpotdukhe84';
  const linkedin='https://www.linkedin.com/in/yashpotdukhe25/';
  const normalize = text => String(text || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
  const has = (query, phrase) => (' '+query+' ').includes(' '+normalize(phrase)+' ');
  const includesAny = (q, terms) => terms.some(term=>has(q, term));
  const sourceLink = p => ({label:p.name+' source ↗',href:github+'/'+p.repo});
  const demoLink = p => ({label:p.name+' — '+p.demoLabel+' ↗',href:p.demo});
  const projectDemoLinks = p => [demoLink(p),...(p.hosted?[{label:p.name+' — original hosted app ↗',href:p.hosted}]:[])];
  function answer(question, lastProject = null) {
    const q = normalize(question);
    const projectMatches = projects.map(p=>({p,score:p.aliases.reduce((score,alias)=>score+(has(q,alias)?normalize(alias).split(' ').length*3+1:0),0)})).filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
    const project = projectMatches[0]?.p;
    const wantsDemo = includesAny(q,['demo','demos','live','preview','run','try','visit','website','showcase']);
    const wantsStack = includesAny(q,['stack','technology','technologies','tech','language','languages','framework','frameworks','built with','skills']);
    const wantsSource = includesAny(q,['source','repo','repository','code','github']);
    const genericProject = includesAny(q,['project','projects','work','portfolio']);
    const scopeFollowup = includesAny(q,['it','its','that','this','project','stack','demo','features','source','how']);
    const previous = projects.find(p=>p.id===lastProject);
    const selected = project || (!genericProject && previous && scopeFollowup && (wantsDemo||wantsStack||wantsSource||includesAny(q,['features','it','its','that','this'])) ? previous : null);
    const result=(text,links=[],nextProject=null)=>({text,links,lastProject:nextProject});
    if (selected) {
      if(wantsDemo && projectMatches.length>1) return result('Here are the demo links for those projects. Interactive previews use sample data; Pocket also links to its hosted app.',projectMatches.flatMap(x=>projectDemoLinks(x.p)));
      const content=wantsDemo?selected.demoNote:wantsStack?selected.name+' uses '+selected.stack:wantsSource?'Here is the source repository for '+selected.name+'.':selected.name+' — '+selected.description+'\nTech stack: '+selected.stack;
      const links=wantsSource?[sourceLink(selected),...projectDemoLinks(selected)]:[...projectDemoLinks(selected),sourceLink(selected)];
      return result(content,links,selected.id);
    }
    if(wantsDemo) return result('All four projects have interactive previews hosted in this portfolio. Pocket also has an original hosted application link, which may be temporarily unavailable. The previews use sample data and are not full backend deployments.',projects.flatMap(projectDemoLinks));
    if(includesAny(q,['certification','certifications','certificate','certificates','credentials'])) return result('Certifications listed on the public profile: Microsoft Azure AI Fundamentals, Google Analytics Certification, and Fundamentals of C++ Programming.',[{label:'View certifications',href:'#about'}]);
    if(wantsStack||includesAny(q,['java','spring','backend','frontend','python','ai','data science','sql','learning','microservices'])) return result('Yash focuses on Java and Spring Boot backend development, REST APIs, Spring JDBC/JPA, MySQL and PostgreSQL. Frontend skills include HTML, CSS, JavaScript, React, React Native, and Thymeleaf. AI/data tools include Python, TensorFlow, and OpenCV. Current learning interests include microservices, system design and GenAI.',[{label:'Technical toolkit',href:'#skills'}]);
    if(includesAny(q,['contact','linkedin','connect','hire','recruiter','internship','github','social'])) return result('You can explore Yash’s public GitHub repositories and LinkedIn profile for professional background and contact options.',[{label:'LinkedIn ↗',href:linkedin},{label:'GitHub ↗',href:github}]);
    if(genericProject || includesAny(q,['showcase','featured','projects','what have you built'])) return result(projects.map(p=>p.name+' — '+p.description).join('\n\n'),[{label:'View the four projects',href:'#work'},...projects.flatMap(projectDemoLinks)]);
    if(includesAny(q,['yash','who','about','profile','education','student','background','introduce'])) return result('Yash Potdukhe is an AI & Data Science student focused on Java backend and practical full-stack development. This portfolio highlights four projects and his technical toolkit.',[{label:'About Yash',href:'#about'},{label:'Projects',href:'#work'}]);
    if(includesAny(q,['improve','guide','navigate','help','start','recommend','best','career','recruitment'])) return result('Start with Classic Business Models and Pocket for backend and database work, SAFEVOICE for mobile development, and NeuroMart for full-stack web development. Then explore the technical toolkit and public profile.',[{label:'Explore projects',href:'#work'},{label:'Technical toolkit',href:'#skills'},{label:'Connect',href:'#connect'}]);
    if(includesAny(q,['hello','hi','hey','greetings'])) return result('Hi! I can answer questions about Yash’s projects, technical skills, certifications, and public profile. Ask me about one of the four projects.');
    return result('I can only answer from the portfolio. Try asking about Classic Business Models, Pocket, SAFEVOICE, NeuroMart, skills, certifications, or demo links.',[{label:'Explore projects',href:'#work'}]);
  }
  if(typeof module!=='undefined'&&module.exports) module.exports={answer,projects};
  if(typeof document==='undefined')return;
  const log=document.getElementById('assistant-log'), form=document.getElementById('assistant-form'), input=document.getElementById('assistant-input'), suggestions=document.getElementById('assistant-suggestions'),clear=document.getElementById('assistant-clear');
  if(!log||!form||!input||!suggestions||!clear)return;
  let last=null;
  const first=log.firstElementChild.cloneNode(true);
  const append=(role,message,links=[])=>{
    const row=document.createElement('div');row.className='assistant-message '+role;
    if(role==='bot'){const mark=document.createElement('span');mark.className='message-avatar';mark.setAttribute('aria-hidden','true');mark.textContent='✳';row.append(mark);}
    const content=document.createElement('div'), text=document.createElement('p');text.textContent=message;content.append(text);
    if(links.length){const block=document.createElement('div');block.className='assistant-answer-links';for(const link of links){const a=document.createElement('a');a.textContent=link.label;a.href=link.href;if(link.href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}block.append(a);}content.append(block);}
    row.append(content);log.append(row);log.scrollTop=log.scrollHeight;
  };
  const ask=message=>{const text=String(message||'').trim().slice(0,300);if(!text)return;append('user',text);const response=answer(text,last);last=response.lastProject;append('bot',response.text,response.links);input.value='';};
  form.hidden=suggestions.hidden=clear.hidden=false;
  form.addEventListener('submit',event=>{event.preventDefault();ask(input.value);input.focus();});
  suggestions.querySelectorAll('button[data-question]').forEach(button=>button.addEventListener('click',()=>{ask(button.dataset.question);input.focus();}));
  clear.addEventListener('click',()=>{last=null;log.replaceChildren(first.cloneNode(true));input.value='';input.focus();});
})();
