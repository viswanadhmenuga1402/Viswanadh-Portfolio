const D = window.PORTFOLIO_DATA;
const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
const chatWindow = document.getElementById('chat-window');
const chatFab = document.getElementById('chat-fab');
const chatClose = document.getElementById('chat-close');
const chatSend = document.getElementById('chat-send');
const qr = document.getElementById('quick-replies');

function addMsg(text, who='bot'){
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function botReply(q){
  const lower = q.toLowerCase();
  const qa = D.chatbot.qa;
  for(const item of qa){
    if(item.keys.some(k=> lower.includes(k.toLowerCase()))){
      return item.ans;
    }
  }
  return D.chatbot.fallback;
}

chatFab.addEventListener('click', ()=>{
  chatWindow.classList.toggle('open');
  if(chatWindow.classList.contains('open') && chatBody.children.length===0){
    addMsg(D.chatbot.greetings[Math.floor(Math.random()*D.chatbot.greetings.length)]);
    renderQR();
  }
});
chatClose.addEventListener('click', ()=> chatWindow.classList.remove('open'));

function send(){
  const v = chatInput.value.trim();
  if(!v) return;
  addMsg(v,'user');
  chatInput.value='';
  setTimeout(()=> addMsg(botReply(v)), 400);
}
chatSend.addEventListener('click', send);
chatInput.addEventListener('keydown', e=>{ if(e.key==='Enter') send(); });

const quickList = ["Skills","Projects","Education","Certifications","Contact","Resume"];
function renderQR(){
  qr.innerHTML = quickList.map(q=>`<span class="qr">${q}</span>`).join('');
  $$('.qr').forEach(el=> el.addEventListener('click', ()=>{
    chatInput.value = el.textContent;
    send();
  }));
}
renderQR();
