const spamKeywords = ["free","win","winner","prize","cash","money","urgent","click","claim","offer","limited","act now","congratulations","selected","lottery","gift","bonus","cheap","discount","buy now","guarantee","risk free","credit","loan","debt","inheritance","million","dollars","nigeria","password","verify","account","suspended","locked","update your","confirm","bank","paypal","invoice","refund","tax","irs"];
const hamIndicators = ["meeting","lunch","tomorrow","thanks","please","regards","hello","hi ","how are","schedule","project","report","attached","see you","dinner","weekend","family","friend","call me","let me know"];

const demoBtn = document.getElementById('demo-btn');
const demoText = document.getElementById('demo-text');
const demoResult = document.getElementById('demo-result');
const spamKws = document.getElementById('spam-kws');

// show sample spam keywords
spamKws.innerHTML = spamKeywords.slice(0,18).map(k=>`<span class="kw">${k}</span>`).join('');

function classify(text){
  const t = text.toLowerCase();
  const tokens = t.split(/[^a-z0-9$]+/).filter(Boolean);
  let spamScore = 0, hamScore = 0;
  const matched = [];
  spamKeywords.forEach(k=>{
    if(t.includes(k)){ spamScore += 1.2; matched.push(k); }
  });
  hamIndicators.forEach(k=>{
    if(t.includes(k)){ hamScore += 1.0; }
  });
  // heuristic: links, caps, exclamation
  const links = (text.match(/https?:\/\//g)||[]).length;
  const excl = (text.match(/!/g)||[]).length;
  const caps = (text.match(/[A-Z]/g)||[]).length;
  spamScore += links*1.5 + Math.min(excl,5)*0.4 + (caps/tokens.length>0.3?1.5:0);
  const total = spamScore + hamScore + 1;
  const prob = Math.min(99, Math.round((spamScore/total)*100));
  let label, cls;
  if(prob >= 60){ label = 'SPAM / Phishing'; cls='result-spam'; }
  else if(prob >= 35){ label = 'SUSPICIOUS'; cls='result-susp'; }
  else { label = 'HAM (Legitimate)'; cls='result-ham'; }
  return {label, cls, prob, matched, spamScore: spamScore.toFixed(2), hamScore: hamScore.toFixed(2)};
}

demoBtn.addEventListener('click', ()=>{
  const text = demoText.value.trim();
  if(!text){ demoResult.innerHTML = '<p style="color:var(--muted)">Please enter a message.</p>'; return; }
  const r = classify(text);
  demoResult.innerHTML = `
    <div class="result-badge ${r.cls}">${r.label}</div>
    <div style="margin-top:10px;font-size:13px;color:var(--muted)">Risk score: <b style="color:var(--text)">${r.prob}%</b> · spam signals: ${r.spamScore} · legit signals: ${r.hamScore}</div>
    <div class="score-bar"><div class="score-fill" style="width:${r.prob}%;background:${r.prob>=60?'#ef4444':r.prob>=35?'#eab308':'#22c55e'}"></div></div>
    ${r.matched.length? `<div style="margin-top:10px;font-size:12px;color:var(--muted)">Matched keywords:</div><div class="kw-list">${r.matched.map(k=>`<span class="kw">${k}</span>`).join('')}</div>` : '<p style="color:var(--muted);font-size:12px;margin-top:10px">No spam keywords matched.</p>'}
  `;
});
