const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* 1. Light/dark mode */
const root=document.documentElement;let saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
function setTheme(t){root.dataset.theme=t;const b=$('#themeBtn');if(b){b.textContent=t==='dark'?'Light mode':'Dark mode';b.setAttribute('aria-pressed',t==='dark')}try{localStorage.setItem('theme',t)}catch(e){}}
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#themeBtn').addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
/* 2. Responsive nav toggle */
const tg=$('#navToggle');tg.addEventListener('click',()=>{const o=$('#menu').classList.toggle('open');tg.setAttribute('aria-expanded',o)});
/* 3. Gallery lightbox */
const lb=$('#lightbox');
if(lb){$$('.thumb').forEach(b=>b.addEventListener('click',()=>{$('#lbImg').src=b.dataset.full;$('#lbImg').alt=b.dataset.alt;$('#lbCap').textContent=b.dataset.cap;lb.showModal()}));
$('#lbClose').addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()})}
/* 4. Contact form validation (demo only) */
const f=$('#contactForm');
if(f){const rules={
name:v=>v.trim().length<2?'Enter your full name (at least 2 characters).':'',
email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'Enter a valid email, like name@example.com.',
topic:v=>v?'':'Choose a topic from the list.',
message:v=>v.trim().length<10?'Write at least 10 characters.':'',
agree:(v,el)=>el.checked?'':'Tick the box to continue.'};
const check=el=>{const m=rules[el.name](el.value,el);$('#err-'+el.name).textContent=m;el.setAttribute('aria-invalid',m?'true':'false');return !m};
const fields=$$('input,select,textarea',f);fields.forEach(el=>el.addEventListener('blur',()=>check(el)));
f.addEventListener('submit',e=>{e.preventDefault();const ok=fields.map(check).every(Boolean);const s=$('#formStatus');
if(ok){s.textContent='Thanks, '+f.name.value.trim()+'! Your message was received (demo).';f.reset()}else{s.textContent='';fields.find(el=>el.getAttribute('aria-invalid')==='true').focus()}});
$('#fillSample').addEventListener('click',()=>{f.name.value='Chad Rizon';f.email.value='chad@example.com';f.topic.value='Prompt writing class';f.message.value='Hello! We would like to join the next prompt writing class.';f.agree.checked=true;fields.forEach(check)})}
/* 6. Prompt builder */
const pf=$('#promptForm');
if(pf){const g=id=>$('#'+id).value.trim(),out=$('#pOut');
const build=()=>{const p=[];if(g('pRole'))p.push('You are '+g('pRole')+'.');if(g('pTask'))p.push('Please '+g('pTask')+'.');if(g('pCtx'))p.push('Context: '+g('pCtx')+'.');if(g('pFmt'))p.push('Format: '+g('pFmt')+'.');out.value=p.join(' ')};
$$('input',pf).forEach(i=>i.addEventListener('input',build));pf.addEventListener('submit',e=>e.preventDefault());
$('#copyPrompt').addEventListener('click',async()=>{const m=$('#copyMsg');if(!out.value){m.textContent='Fill in at least one box first.';return}
try{await navigator.clipboard.writeText(out.value);m.textContent='Copied!'}catch(e){out.select();m.textContent='Press Ctrl+C to copy.'}})}
/* 5. Knowledge quiz */
const Q=[
['What does "AI" stand for?',['Automatic Internet','Artificial Intelligence','Advanced Input','Applied Information'],1,'AI means Artificial Intelligence.'],
['Who helped launch AI as a field at the 1956 Dartmouth workshop?',['John McCarthy','Bill Gates','Steve Jobs','Mark Zuckerberg'],0,'John McCarthy and colleagues organized it, and he is credited with the term.'],
['Chatbots that write text or create images are called:',['Generative AI','Spreadsheet AI','Antivirus AI','Router AI'],0,'Generative AI creates new content.'],
['Which prompt will likely give the best result?',['Do my homework','Quiz','Write 5 easy quiz questions about photosynthesis for Grade 7, with answers.','Science stuff'],2,'Good prompts include task, audience, level, and format.'],
['AI always gives 100% correct answers.',['True','False'],1,'False. AI can make mistakes, so verify important facts.'],
['It is safe to paste your passwords into an AI chatbot.',['True','False'],1,'False. Never share passwords or private information.'],
['You can write prompts in Bisaya.',['True, but check the result','False, English only'],0,'Many tools understand Bisaya. Always check that the answer is correct.'],
['In which year did Deep Blue beat chess champion Garry Kasparov?',['1985','1997','2005','2022'],1,'It happened in 1997.'],
['An AI "hallucination" means:',['The AI is sleepy','The AI gives confident but false information','The AI runs faster','The AI turns off'],1,'Hallucinations are believable but wrong outputs.'],
['What is the best way to use AI for schoolwork?',['Copy everything and submit','Use it to understand, check facts, and do your own thinking','Never use it','Ask it to hide that you used it'],1,'Use AI as a helper and follow your school rules.']];
const box=$('#quizBox');
if(box){let i=0,s=0;const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function show(){const q=Q[i];box.innerHTML='<p><strong>Question '+(i+1)+' of '+Q.length+'</strong></p><h3>'+esc(q[0])+'</h3>'+q[1].map((o,k)=>'<button class="opt" data-k="'+k+'">'+esc(o)+'</button>').join('')+'<p id="fb"></p>';
$$('.opt',box).forEach(b=>b.addEventListener('click',()=>{const k=+b.dataset.k;$$('.opt',box).forEach(x=>x.disabled=true);
$$('.opt',box)[q[2]].classList.add('right');if(k===q[2])s++;else b.classList.add('wrong');
$('#fb').innerHTML=(k===q[2]?'<strong>Correct.</strong> ':'<strong>Not quite.</strong> ')+esc(q[3])+'<br><button class="btn" id="nx">'+(i<Q.length-1?'Next question':'See score')+'</button>';
$('#nx').focus();$('#nx').addEventListener('click',()=>{i++;i<Q.length?show():end()})}))}
function end(){box.innerHTML='<h3>Your score: '+s+' / '+Q.length+'</h3><p>'+(s>=8?'Great! You are AI-literate.':s>=5?'Good start. Review our guides and try again.':'Keep learning. Read the Services page and retry.')+'</p><button class="btn" id="again">Try again</button>';
$('#again').addEventListener('click',()=>{i=0;s=0;show()})}
$('#startQuiz').addEventListener('click',show)}
