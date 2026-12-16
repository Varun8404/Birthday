const questions = [
  { question: 'Hum pehli baar kahan mile the?', answers: ['metro walk', 'metrowalk'], title: 'First meeting', caption: 'Every good story has a beginning.' },
  { question: 'Hum aksar kahan jaate the?', answers: ['lake wala park', 'lake waala park', 'lake park'], title: 'Our usual place', caption: 'Some places become special because of the people.' },
  { question: 'Aap mere saath jyadatar kya khana pasand karte ho?', answers: ['momos', 'momo'], title: 'Favourite bite', caption: 'A classic choice. No further explanation needed.' },
  { question: 'Hum pehli baar kab mile the?', answers: ['4 october 2020', '4th october 2020', '04 october 2020', '4 oct 2020', '04/10/2020', '4-10-2020'], title: 'The date', caption: 'A date worth keeping in the memory box.' },
  { question: 'Aapka birthday kab aata hai?', answers: ['17 december', '17th december', '17 dec', '17/12', '17-12'], title: 'Birthday girl', caption: 'And today, the spotlight is all yours.' }
];
const videoFiles = ['assets/videos/video1.mp4','assets/videos/video2.mp4','assets/videos/video3.mp4','assets/videos/video4.mp4','assets/videos/video5.mp4'];
let current = 0;
let unlocked = new Set();
let modalIndex = 0;
const $ = (id) => document.getElementById(id);
const answerForm = $('answerForm');
const answerInput = $('answerInput');
const feedback = $('feedback');
const modal = $('videoModal');
const player = $('unlockedVideo');

function normalize(value){
  return value.toLowerCase().trim().replace(/[.,!?']/g,'').replace(/\s+/g,' ');
}
function renderQuestion(){
  const q = questions[current];
  $('questionNumber').textContent = `QUESTION ${String(current+1).padStart(2,'0')} / 05`;
  $('questionText').textContent = q.question;
  answerInput.value = '';
  answerInput.disabled = false;
  answerForm.querySelector('button').disabled = false;
  answerForm.querySelector('button').innerHTML = 'Unlock the video <span>↗</span>';
  feedback.textContent = '';
  feedback.className = 'feedback';
  document.querySelectorAll('.unlock-item').forEach((item,i)=>{
    item.classList.toggle('active', i===current && !unlocked.has(i));
    item.classList.toggle('done', unlocked.has(i));
    item.querySelector('.lock-icon').textContent = unlocked.has(i) ? '✓' : '🔒';
  });
  answerInput.focus({preventScroll:true});
}
function updateProgress(){
  const count = unlocked.size;
  $('progressCount').textContent = `${count} / 5`;
  $('progressFill').style.width = `${count*20}%`;
  document.querySelectorAll('.unlock-item').forEach((item,i)=>{
    item.classList.toggle('done',unlocked.has(i));
    item.querySelector('.lock-icon').textContent = unlocked.has(i) ? '✓' : '🔒';
  });
  if(count===5){
    $('finalMessage').textContent = 'You remembered all five! May your birthday be as lovely, fun, and unforgettable as the memories we have made. Keep shining, Kajal.';
    $('finale').classList.add('all-unlocked');
    setTimeout(()=> $('finale').scrollIntoView({behavior:'smooth',block:'center'}),700);
    confettiBurst();
  }
}
function openVideo(index){
  modalIndex=index;
  const q=questions[index];
  $('videoTitle').textContent=q.title+' unlocked!';
  $('videoCaption').textContent=q.caption;
  player.pause();
  player.src=videoFiles[index];
  player.load();
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  player.play().catch(()=>{});
  $('nextQuestionBtn').textContent = index===4 ? 'See your birthday wish ✨' : 'Next question →';
}
function closeVideo(){
  player.pause();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
answerForm.addEventListener('submit',(event)=>{
  event.preventDefault();
  const typed=normalize(answerInput.value);
  const accepted=questions[current].answers.some(a=>normalize(a)===typed);
  if(!typed) return;
  if(accepted){
    unlocked.add(current);
    feedback.textContent='That’s right! A little surprise is waiting for you. ♡';
    feedback.className='feedback success';
    answerInput.disabled=true;
    answerForm.querySelector('button').disabled=true;
    answerForm.querySelector('button').textContent='Unlocked ✓';
    updateProgress();
    setTimeout(()=>openVideo(current),450);
  }else{
    feedback.textContent='Not quite! Think again… you’ve got this. 💗';
    feedback.className='feedback error';
    answerInput.select();
  }
});
$('nextQuestionBtn').addEventListener('click',()=>{
  closeVideo();
  if(current<4){current++;renderQuestion();$('quiz').scrollIntoView({behavior:'smooth',block:'center'});}
  else{$('finale').scrollIntoView({behavior:'smooth',block:'center'});}
});
$('closeModal').addEventListener('click',closeVideo);
modal.addEventListener('click',(e)=>{if(e.target.dataset.close==='true')closeVideo();});
document.addEventListener('keydown',(e)=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeVideo();});
$('startBtn').addEventListener('click',()=>{$('quiz').scrollIntoView({behavior:'smooth'});setTimeout(()=>answerInput.focus({preventScroll:true}),550);});
$('celebrateBtn').addEventListener('click',()=>{confettiBurst();showToast('More smiles, more memories, more celebrations! ♡');});
function showToast(message){const t=$('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600);}
function confettiBurst(){
  const colors=['#e99bc2','#b68ad0','#f5c77c','#ffffff','#d7a6d0'];
  for(let i=0;i<75;i++){
    const piece=document.createElement('i');
    piece.style.cssText=`position:fixed;z-index:40;top:-12px;left:${Math.random()*100}vw;width:${5+Math.random()*6}px;height:${8+Math.random()*9}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:2px;pointer-events:none;transform:rotate(${Math.random()*360}deg);transition:transform ${1.8+Math.random()*1.4}s ease,top ${1.8+Math.random()*1.4}s ease,opacity 2.8s;`;
    document.body.appendChild(piece);
    requestAnimationFrame(()=>{piece.style.top='105vh';piece.style.transform=`translateX(${(Math.random()-.5)*240}px) rotate(${Math.random()*900}deg)`;piece.style.opacity='0';});
    setTimeout(()=>piece.remove(),3500);
  }
}
renderQuestion();
