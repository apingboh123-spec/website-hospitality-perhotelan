const MODULES = [
  {
    id:'fo', name:'Front Office', code:'FO · 101', accent:'#14213D',
    desc:'Kosakata dan percakapan untuk menyambut serta melayani tamu di meja depan.',
    vocab:[
      {en:'Reservation', id:'Pemesanan kamar sebelumnya', ex:'We have a reservation under the name Mr. Santoso.'},
      {en:'Check-in', id:'Proses pendaftaran tamu saat tiba', ex:'Guests can check in from 2 PM.'},
      {en:'Check-out', id:'Proses tamu meninggalkan hotel', ex:'Check-out time is 12 PM.'},
      {en:'Receptionist', id:'Petugas penerima tamu', ex:'The receptionist greeted us warmly.'},
      {en:'Keycard', id:'Kartu akses kamar', ex:'Here is your keycard, Room 204.'},
      {en:'Complimentary', id:'Gratis, termasuk dalam layanan', ex:'Breakfast is complimentary for all guests.'},
      {en:'Voucher', id:'Bukti/kupon untuk layanan tertentu', ex:'Please present this voucher at the restaurant.'},
      {en:'Deposit', id:'Uang jaminan', ex:'We require a deposit for incidental charges.'},
      {en:'Availability', id:'Ketersediaan kamar', ex:'Let me check room availability for you.'},
      {en:'Vacant', id:'Kosong, belum ditempati', ex:'Room 305 is currently vacant.'}
    ],
    dialogue:[
      {situation:'Seorang tamu datang ke meja depan.', line:'Guest: "Good afternoon, I have a reservation under Mr. Santoso."', options:[
        {t:'"Sorry, we are full."', ok:false},
        {t:'"Let me check that for you, one moment please."', ok:true},
        {t:'"Do you have money?"', ok:false},
        {t:'"Come back later."', ok:false}
      ], okFeedback:'Tepat — sopan dan profesional saat memeriksa reservasi.', badFeedback:'Kurang tepat. Respons ini terkesan kasar atau tidak membantu.'},
      {situation:'Tamu bertanya soal sarapan.', line:'Guest: "Is breakfast included?"', options:[
        {t:'"No idea."', ok:false},
        {t:'"Yes, breakfast is complimentary and served from 6 to 10 AM."', ok:true},
        {t:'"Maybe."', ok:false},
        {t:'"You have to pay extra, no exception."', ok:false}
      ], okFeedback:'Benar — informatif dan jelas.', badFeedback:'Kurang informatif untuk tamu.'},
      {situation:'Tamu ingin check-out lebih awal.', line:"Guest: \"I'd like to check out early, is that possible?\"", options:[
        {t:'"Of course, let me prepare your bill right away."', ok:true},
        {t:'"No, impossible."', ok:false},
        {t:'"Why so early?"', ok:false},
        {t:"\"That's not my job.\"", ok:false}
      ], okFeedback:'Tepat — responsif dan solutif.', badFeedback:'Kurang ramah untuk situasi ini.'},
      {situation:'Tamu komplain soal Wi-Fi.', line:"Guest: \"The Wi-Fi in my room isn't working.\"", options:[
        {t:'"Not my problem."', ok:false},
        {t:"\"I'm sorry for the inconvenience, I'll send our technician immediately.\"", ok:true},
        {t:'"Try again later."', ok:false},
        {t:'"Wi-Fi is always fine."', ok:false}
      ], okFeedback:'Tepat — permintaan maaf dan tindakan cepat.', badFeedback:'Kurang menunjukkan empati atau solusi.'}
    ],
    quiz:[
      {q:'What do you call the process of a guest arriving and registering at a hotel?', options:['Check-out','Check-in','Reservation','Deposit'], correct:1},
      {q:'"Free of charge" in hotel context is called:', options:['Voucher','Deposit','Complimentary','Availability'], correct:2},
      {q:'Choose the correct response to: "Do you have any vacant rooms tonight?"', options:['"Yes, we have availability."','"No money."','"Check out now."',"\"I don't know.\""], correct:0},
      {q:'A card used to open a hotel room is called:', options:['Reservation slip','Keycard','Voucher','Deposit'], correct:1},
      {q:'What is asked when a guest wants to leave the hotel?', options:['Check-in','Reservation','Check-out','Amenities'], correct:2}
    ]
  },
  {
    id:'hk', name:'Housekeeping', code:'HK · 102', accent:'#42594A',
    desc:'Istilah dan percakapan seputar kebersihan kamar dan pelayanan tamu di dalam kamar.',
    vocab:[
      {en:'Turndown service', id:'Layanan merapikan kamar malam hari', ex:'Turndown service is available every evening.'},
      {en:'Amenities', id:'Perlengkapan tambahan di kamar', ex:'The room amenities include shampoo and soap.'},
      {en:'Linen', id:'Seprai dan kain kamar', ex:'Fresh linen is changed daily.'},
      {en:'Do Not Disturb sign', id:'Tanda jangan diganggu', ex:'Please hang the Do Not Disturb sign if needed.'},
      {en:'Housekeeping cart', id:'Troli perlengkapan housekeeping', ex:'The housekeeping cart is in the hallway.'},
      {en:'Vacuum', id:'Membersihkan dengan penyedot debu', ex:'I will vacuum the carpet now.'},
      {en:'Minibar', id:'Kulkas kecil berisi minuman/snack', ex:'The minibar is restocked every day.'},
      {en:'Maintenance', id:'Perbaikan fasilitas', ex:'Please report any maintenance issues to us.'},
      {en:'Toiletries', id:'Perlengkapan mandi', ex:'We provide complimentary toiletries.'},
      {en:'Spare towel', id:'Handuk cadangan', ex:'Could I get a spare towel, please?'}
    ],
    dialogue:[
      {situation:'Tamu menelepon housekeeping.', line:'Guest: "Could I get extra towels?"', options:[
        {t:'"We are out of towels."', ok:false},
        {t:"\"Certainly, I'll bring them to your room shortly.\"", ok:true},
        {t:'"Ask front office."', ok:false},
        {t:'"Why do you need more?"', ok:false}
      ], okFeedback:'Tepat — cepat tanggap dan sopan.', badFeedback:'Kurang membantu tamu.'},
      {situation:'Tanda Do Not Disturb terpasang di pintu, tapi kamar perlu dibersihkan.', line:'What should housekeeping do?', options:[
        {t:'Enter anyway to clean quickly.', ok:false},
        {t:'Knock loudly until the guest answers.', ok:false},
        {t:'Not enter and return later.', ok:true},
        {t:'Leave a note under the door demanding entry.', ok:false}
      ], okFeedback:'Tepat — menghormati privasi tamu.', badFeedback:'Ini melanggar privasi tamu.'},
      {situation:'Tamu melaporkan AC tidak dingin.', line:'Guest: "The air conditioner is not cooling."', options:[
        {t:"\"I'll report this to maintenance right away.\"", ok:true},
        {t:'"It\'s probably fine."', ok:false},
        {t:'"Turn it off then."', ok:false},
        {t:'"That\'s not our department."', ok:false}
      ], okFeedback:'Tepat — solutif dan cepat.', badFeedback:'Kurang menunjukkan tanggung jawab.'},
      {situation:'Tamu meminta layanan malam.', line:'Guest: "Can I get turndown service tonight?"', options:[
        {t:'"We don\'t do that here."', ok:false},
        {t:'"Certainly, what time would you like it?"', ok:true},
        {t:'"Maybe tomorrow."', ok:false},
        {t:'"That costs extra, no."', ok:false}
      ], okFeedback:'Tepat — ramah dan proaktif.', badFeedback:'Kurang membantu tamu.'}
    ],
    quiz:[
      {q:'A sign guests hang to avoid being disturbed:', options:['Do Not Disturb','Vacant','Reserved','Amenities'], correct:0},
      {q:'Small refrigerator with drinks in the room:', options:['Minibar','Housekeeping cart','Linen','Amenities'], correct:0},
      {q:'Bed sheets and towels are called:', options:['Toiletries','Linen','Amenities','Maintenance'], correct:1},
      {q:'Reporting a broken AC should go to:', options:['Front office','Maintenance','F&B','Reservation'], correct:1},
      {q:'Evening service that prepares the bed is called:', options:['Turndown service','Check-in','Housekeeping cart','Spare towel'], correct:0}
    ]
  },
  {
    id:'fb', name:'Food & Beverage', code:'FB · 103', accent:'#5C2020',
    desc:'Kosakata dan percakapan untuk melayani tamu di restoran dan area F&B.',
    vocab:[
      {en:'Menu', id:'Daftar makanan/minuman', ex:'Here is our menu, sir.'},
      {en:'Order', id:'Pesanan', ex:'May I take your order?'},
      {en:'Appetizer', id:'Hidangan pembuka', ex:'Would you like an appetizer first?'},
      {en:'Main course', id:'Hidangan utama', ex:'Our main course today is grilled salmon.'},
      {en:'Dessert', id:'Hidangan penutup', ex:'For dessert, we recommend the chocolate cake.'},
      {en:'Beverage', id:'Minuman', ex:'What beverage would you like?'},
      {en:'Bill / Check', id:'Tagihan', ex:'Could I have the bill, please?'},
      {en:'Reservation table', id:'Pemesanan meja', ex:'We have a table reservation for four.'},
      {en:'Allergy', id:'Alergi makanan', ex:'Do you have any food allergies?'},
      {en:'Tip', id:'Uang tip', ex:'Is the tip included in the bill?'}
    ],
    dialogue:[
      {situation:'Pelayan mendekati meja tamu baru.', line:'What is the best greeting?', options:[
        {t:'"What do you want?"', ok:false},
        {t:'"Good evening, welcome. Here is our menu."', ok:true},
        {t:'"Hurry up and order."', ok:false},
        {t:'"Table\'s over there."', ok:false}
      ], okFeedback:'Tepat — sopan dan hangat.', badFeedback:'Kurang sopan untuk melayani tamu.'},
      {situation:'Tamu memberi tahu alergi.', line:'Guest: "I\'m allergic to peanuts."', options:[
        {t:'"That\'s not a problem here."', ok:false},
        {t:"\"Thank you for letting us know, I'll inform the kitchen.\"", ok:true},
        {t:'"Just don\'t eat the peanuts."', ok:false},
        {t:'"Are you sure?"', ok:false}
      ], okFeedback:'Tepat — memastikan keamanan tamu.', badFeedback:'Berisiko bagi keselamatan tamu.'},
      {situation:'Tamu selesai makan.', line:'Guest: "Could we have the bill, please?"', options:[
        {t:'"Of course, I\'ll bring it right away."', ok:true},
        {t:'"Wait a while."', ok:false},
        {t:'"Pay at the counter yourself."', ok:false},
        {t:'"Why leaving so soon?"', ok:false}
      ], okFeedback:'Tepat — responsif dan profesional.', badFeedback:'Kurang ramah untuk situasi ini.'},
      {situation:'Tamu minta rekomendasi menu.', line:'Guest: "What do you recommend?"', options:[
        {t:'"I don\'t know, pick anything."', ok:false},
        {t:'"Our grilled salmon is very popular tonight."', ok:true},
        {t:'"Everything is the same."', ok:false},
        {t:'"Ask someone else."', ok:false}
      ], okFeedback:'Tepat — membantu dan percaya diri.', badFeedback:'Kurang membantu tamu memilih.'}
    ],
    quiz:[
      {q:'Hidangan pembuka disebut:', options:['Main course','Appetizer','Dessert','Beverage'], correct:1},
      {q:'"Could I have the bill, please?" artinya tamu meminta:', options:['Menu','Tagihan','Pesanan','Meja'], correct:1},
      {q:'Pertanyaan yang tepat untuk menanyakan alergi makanan:', options:['"What\'s your order?"','"Do you have any allergies?"','"Is the tip included?"','"What\'s for dessert?"'], correct:1},
      {q:'Hidangan utama disebut:', options:['Appetizer','Main course','Dessert','Beverage'], correct:1},
      {q:'Uang tambahan untuk pelayan disebut:', options:['Bill','Tip','Order','Menu'], correct:1}
    ]
  }
];
 
const state = {
  activeModule: null,
  activeTab: 'vocab',
  flashIndex: 0,
  flashFlipped: false,
  dialogueIndex: 0,
  quizIndex: 0,
  quizScore: 0,
  quizFinished: false,
  quizAnswered: false,
  stamps: {}
};
 
function initials(name){ return name.split(' ').map(w=>w[0]).join('').toUpperCase(); }
 
function renderStampTracker(){
  const earned = MODULES.filter(m=>state.stamps[m.id]).length;
  document.getElementById('stampCount').textContent = earned + '/3';
  const row = document.getElementById('stampRow');
  row.innerHTML = MODULES.map(m=>{
    const filled = state.stamps[m.id];
    return `<div class="stamp-slot ${filled?'filled':''}" style="${filled?`background:${m.accent};border-color:${m.accent};`:''}">
      <span class="initials" style="color:${filled?'#F6F1E7':'#B8B198'}">${initials(m.name)}</span>
      <span class="name">${m.name}</span>
    </div>`;
  }).join('');
}
 
function renderModuleGrid(){
  const grid = document.getElementById('moduleGrid');
  grid.innerHTML = MODULES.map(m=>`
    <div class="tag-card ${state.activeModule===m.id?'active':''}" style="--tag-accent:${m.accent}" onclick="selectModule('${m.id}')">
      <div class="stamp-mini ${state.stamps[m.id]?'on':''}">${state.stamps[m.id]?'✓ Cap didapat':'Belum ada cap'}</div>
      <div class="tag-hole"></div>
      <div class="tag-strip"></div>
      <span class="code mono">${m.code}</span>
      <h3 class="display">${m.name}</h3>
      <p class="desc">${m.desc}</p>
      <span class="cta">Buka Modul →</span>
    </div>
  `).join('');
}
 
function selectModule(id){
  state.activeModule = id;
  state.activeTab = 'vocab';
  state.flashIndex = 0;
  state.flashFlipped = false;
  state.dialogueIndex = 0;
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizFinished = false;
  state.quizAnswered = false;
  renderModuleGrid();
  renderPanel();
  document.getElementById('panelHost').scrollIntoView({behavior:'smooth', block:'nearest'});
}
 
function currentModule(){ return MODULES.find(m=>m.id===state.activeModule); }
 
function renderPanel(){
  const host = document.getElementById('panelHost');
  const m = currentModule();
  if(!m){ host.innerHTML = ''; return; }
  host.innerHTML = `
    <div class="panel" style="--tag-accent:${m.accent}">
      <div class="panel-head">
        <h3 class="display">${m.name}</h3>
        <span class="code mono">${m.code}</span>
      </div>
      <div class="tabs">
        <button class="tab-btn ${state.activeTab==='vocab'?'active':''}" onclick="switchTab('vocab')">Kosakata</button>
        <button class="tab-btn ${state.activeTab==='dialogue'?'active':''}" onclick="switchTab('dialogue')">Percakapan</button>
        <button class="tab-btn ${state.activeTab==='quiz'?'active':''}" onclick="switchTab('quiz')">Kuis</button>
      </div>
      <div class="panel-body" id="panelBody"></div>
    </div>
  `;
  renderTabBody();
}
 
function switchTab(tab){
  state.activeTab = tab;
  if(tab==='quiz'){ state.quizIndex=0; state.quizScore=0; state.quizFinished=false; state.quizAnswered=false; }
  if(tab==='dialogue'){ state.dialogueIndex=0; }
  renderPanel();
}
 
function renderTabBody(){
  const m = currentModule();
  const body = document.getElementById('panelBody');
  if(state.activeTab==='vocab') return renderVocab(m, body);
  if(state.activeTab==='dialogue') return renderDialogue(m, body);
  if(state.activeTab==='quiz') return renderQuiz(m, body);
}
 
/* ---- Vocabulary ---- */
function renderVocab(m, body){
  const item = m.vocab[state.flashIndex];
  body.innerHTML = `
    <div class="flash-wrap">
      <div class="flashcard ${state.flashFlipped?'flipped':''}" onclick="flipCard()">
        <div class="flashcard-inner">
          <div class="flash-face flash-front" style="background:${m.accent}">
            <div class="term display">${item.en}</div>
            <div class="hint">Ketuk untuk lihat arti</div>
          </div>
          <div class="flash-face flash-back">
            <div class="id-term">${item.id}</div>
            <div class="example">"${item.ex}"</div>
          </div>
        </div>
      </div>
      <div class="flash-nav">
        <button class="nav-btn" style="background:${m.accent}" onclick="changeFlash(-1)" ${state.flashIndex===0?'disabled':''}>‹</button>
        <span class="flash-counter">${state.flashIndex+1} / ${m.vocab.length}</span>
        <button class="nav-btn" style="background:${m.accent}" onclick="changeFlash(1)" ${state.flashIndex===m.vocab.length-1?'disabled':''}>›</button>
      </div>
    </div>
  `;
}
function flipCard(){ state.flashFlipped = !state.flashFlipped; renderTabBody(); }
function changeFlash(dir){
  const m = currentModule();
  const next = state.flashIndex + dir;
  if(next<0 || next>=m.vocab.length) return;
  state.flashIndex = next;
  state.flashFlipped = false;
  renderTabBody();
}
 
/* ---- Dialogue ---- */
function renderDialogue(m, body){
  const d = m.dialogue[state.dialogueIndex];
  body.innerHTML = `
    <div class="dot-row">${m.dialogue.map((_,i)=>`<div class="dot ${i<=state.dialogueIndex? (i<state.dialogueIndex?'done':''):''}" style="${i===state.dialogueIndex?`background:${m.accent}`:''}"></div>`).join('')}</div>
    <div class="bubble" style="border-left-color:${m.accent}">
      <div class="situation-label">Situasi</div>
      <div class="line">${d.situation}<br><strong>${d.line}</strong></div>
    </div>
    <div class="options" id="dialogueOptions">
      ${d.options.map((o,i)=>`<button class="opt-btn" onclick="answerDialogue(${i})">${o.t}</button>`).join('')}
    </div>
    <div class="feedback-row" id="dialogueFeedback"></div>
  `;
}
function answerDialogue(i){
  const m = currentModule();
  const d = m.dialogue[state.dialogueIndex];
  const buttons = document.querySelectorAll('#dialogueOptions .opt-btn');
  buttons.forEach((b,idx)=>{
    b.disabled = true;
    if(d.options[idx].ok) b.classList.add('correct');
    else if(idx===i) b.classList.add('wrong');
  });
  const ok = d.options[i].ok;
  const feedback = document.getElementById('dialogueFeedback');
  const isLast = state.dialogueIndex === m.dialogue.length-1;
  feedback.innerHTML = `
    <span class="feedback-text ${ok?'ok':'bad'}">${ok? d.okFeedback : d.badFeedback}</span>
    <button class="primary-btn" style="background:${m.accent}" onclick="nextDialogue()">${isLast?'Selesai':'Lanjut →'}</button>
  `;
}
function nextDialogue(){
  const m = currentModule();
  if(state.dialogueIndex < m.dialogue.length-1){
    state.dialogueIndex++;
    renderTabBody();
  } else {
    document.getElementById('panelBody').innerHTML = `<div class="empty-hint">Percakapan modul ${m.name} selesai. Coba tab <strong>Kuis</strong> untuk menguji pemahamanmu.</div>`;
  }
}
 
/* ---- Quiz ---- */
function renderQuiz(m, body){
  if(state.quizFinished){
    const pct = Math.round((state.quizScore / m.quiz.length) * 100);
    const passed = pct >= 70;
    if(passed && !state.stamps[m.id]){
      state.stamps[m.id] = true;
      renderStampTracker();
      renderModuleGrid();
    }
    body.innerHTML = `
      <div class="quiz-result">
        <div class="score display" style="color:${m.accent}">${state.quizScore}/${m.quiz.length}</div>
        <div>${passed? 'Selamat, kamu lulus modul ini!' : 'Masih di bawah 70%. Coba lagi ya.'}</div>
        ${passed?`<div class="stamp-award" style="border-color:${m.accent};color:${m.accent}">Cap ${m.name} Didapat</div>`:''}
        <div><button class="retry-btn" onclick="retryQuiz()">Ulangi Kuis</button></div>
      </div>
    `;
    return;
  }
  const q = m.quiz[state.quizIndex];
  body.innerHTML = `
    <div class="dot-row">${m.quiz.map((_,i)=>`<div class="dot ${i<state.quizIndex?'done':''}" style="${i===state.quizIndex?`background:${m.accent}`:''}"></div>`).join('')}</div>
    <div class="bubble" style="border-left-color:${m.accent}">
      <div class="situation-label">Pertanyaan ${state.quizIndex+1} dari ${m.quiz.length}</div>
      <div class="line">${q.q}</div>
    </div>
    <div class="options" id="quizOptions">
      ${q.options.map((o,i)=>`<button class="opt-btn" onclick="answerQuiz(${i})">${o}</button>`).join('')}
    </div>
    <div class="feedback-row" id="quizFeedback"></div>
  `;
}
function answerQuiz(i){
  if(state.quizAnswered) return;
  state.quizAnswered = true;
  const m = currentModule();
  const q = m.quiz[state.quizIndex];
  const buttons = document.querySelectorAll('#quizOptions .opt-btn');
  buttons.forEach((b,idx)=>{
    b.disabled = true;
    if(idx===q.correct) b.classList.add('correct');
    else if(idx===i) b.classList.add('wrong');
  });
  const ok = i===q.correct;
  if(ok) state.quizScore++;
  const isLast = state.quizIndex === m.quiz.length-1;
  document.getElementById('quizFeedback').innerHTML = `
    <span class="feedback-text ${ok?'ok':'bad'}">${ok?'Benar!':'Kurang tepat.'}</span>
    <button class="primary-btn" style="background:${m.accent}" onclick="nextQuiz()">${isLast?'Lihat Hasil':'Lanjut →'}</button>
  `;
}
function nextQuiz(){
  const m = currentModule();
  state.quizAnswered = false;
  if(state.quizIndex < m.quiz.length-1){
    state.quizIndex++;
    renderTabBody();
  } else {
    state.quizFinished = true;
    renderTabBody();
  }
}
function retryQuiz(){
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizFinished = false;
  state.quizAnswered = false;
  renderTabBody();
}
 
renderStampTracker();
renderModuleGrid();