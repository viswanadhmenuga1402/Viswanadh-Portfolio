const D = window.PORTFOLIO_DATA;

// Helpers
const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];

// Populate hero
$('#hero-name').textContent = D.name;
$('#hero-role').textContent = D.role;
$('#hero-summary').textContent = D.summary;
$('#card-name').textContent = D.name;
$('#card-role').textContent = D.role;
$('#profile-name').textContent = D.name;
$('#profile-role').textContent = D.role;
$('#avatar-initials').textContent = D.initials;
$('#profile-initials').textContent = D.initials;
$('#s-cgpa').textContent = D.cgpa;
$('#s-proj').textContent = D.projectsCount;
$('#s-cert').textContent = D.certsCount;

// Social links
const socialHTML = (small=false) => `
  <a href="${D.github}" target="_blank" aria-label="GitHub"><i class="fab fa-github"></i></a>
  <a href="${D.linkedin}" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
  <a href="mailto:${D.email}" aria-label="Email"><i class="fas fa-envelope"></i></a>
`;
$('#hero-social').innerHTML = socialHTML();
$('#contact-social').innerHTML = socialHTML();

// Info list
$('#info-list').innerHTML = `
  <li><i class="fas fa-map-marker-alt"></i> ${D.location}</li>
  <li><i class="fas fa-graduation-cap"></i> B.Tech Artificial Intelligence & Machine Learning · CGPA ${D.cgpa}</li>
  <li><i class="fas fa-envelope"></i> ${D.email}</li>
  <li><i class="fas fa-phone"></i> ${D.phone}</li>
  <li><i class="fas fa-briefcase"></i> Seeking Internships</li>
`;
$('#bio-text').textContent = D.summary;

// Coursework & strengths
$('#coursework').innerHTML = D.coursework.map(c=>`<span class="skill-chip">${c}</span>`).join('');
$('#strengths').innerHTML = D.strengths.map(s=>`<span class="skill-chip">${s}</span>`).join('');

// Chip row hero
$('#chip-row').innerHTML = D.skillChips.slice(0,6).map(c=>`<span class="chip">${c}</span>`).join('');

// Skills bars
function renderBars(container, arr){
  container.innerHTML = arr.map(s=>`
    <div class="skill-bar">
      <div class="row"><span>${s.name}</span><span>${s.level}%</span></div>
      <div class="track"><div class="fill" data-level="${s.level}"></div></div>
    </div>
  `).join('');
}
renderBars($('#lang-skills'), D.skills.languages);
renderBars($('#web-skills'), D.skills.web);
renderBars($('#ai-skills'), D.skills.ai);
$('#tool-chips').innerHTML = D.skills.tools.map(t=>`<span class="skill-chip">${t}</span>`).join('');

// Projects
function renderProjects(filter='all'){
  const items = filter==='all' ? D.projects : D.projects.filter(p=>p.filter===filter);
  $('#projects-container').innerHTML = items.map(p=>`
    <div class="card project-card reveal">
      <div class="accent-bar"></div>
      <h3>${p.title}</h3>
      <div class="meta">${p.tech}</div>
      <p style="color:var(--muted);font-size:13px;margin-bottom:8px">${p.desc}</p>
      <ul>${p.highlights.map(h=>`<li>${h}</li>`).join('')}</ul>
      <div class="project-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
      <div style="margin-top:12px"><a class="btn btn-ghost" href="${p.link}" target="_blank" style="padding:7px 12px;font-size:12px"><i class="fab fa-github"></i> GitHub</a></div>
    </div>
  `).join('');
  observeReveals();
}
renderProjects();
$$('.filter-btn').forEach(b=>b.addEventListener('click',()=>{
  $$('.filter-btn').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  renderProjects(b.dataset.filter);
}));

// Certifications
$('#certs-container').innerHTML = D.certifications.map(c=>`
  <div class="tl-item">
    <h4>${c.name}</h4>
    <p>${c.org} · ${c.date}</p>
  </div>
`).join('');

// Education
$('#edu-container').innerHTML = D.education.map(e=>`
  <div class="card reveal">
    <h3 style="margin-bottom:4px">${e.title}</h3>
    <div style="color:var(--muted);font-size:14px;margin-bottom:6px">${e.org}</div>
    <div style="font-size:13px;color:var(--accent3)">${e.period}</div>
    <p style="margin-top:8px;font-weight:600">${e.detail}</p>
  </div>
`).join('');

// Contact methods
$('#contact-methods').innerHTML = `
  <div class="contact-method"><i class="fas fa-envelope"></i><div><div class="label">Email</div><a href="mailto:${D.email}">${D.email}</a></div></div>
  <div class="contact-method"><i class="fas fa-phone"></i><div><div class="label">Phone</div><span class="val">${D.phone}</span></div></div>
  <div class="contact-method"><i class="fas fa-map-marker-alt"></i><div><div class="label">Location</div><span class="val">${D.location}</span></div></div>
  <div class="contact-method"><i class="fab fa-github"></i><div><div class="label">GitHub</div><a href="${D.github}" target="_blank">viswanadhmenuga1402</a></div></div>
  <div class="contact-method"><i class="fab fa-linkedin"></i><div><div class="label">LinkedIn</div><a href="${D.linkedin}" target="_blank">menuga-sai-venkata-viswanadh-1482a4450</a></div></div>
`;

window.handleForm = (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-check"></i> Sent (demo)';
  setTimeout(()=>{ btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send'; e.target.reset(); }, 2000);
};

// Theme toggle
const themeBtn = $('#theme-toggle');
function applyTheme(t){
  document.body.classList.toggle('light', t==='light');
  themeBtn.innerHTML = t==='light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  localStorage.setItem('theme', t);
}
applyTheme(localStorage.getItem('theme') || 'dark');
themeBtn.addEventListener('click', ()=> applyTheme(document.body.classList.contains('light') ? 'dark' : 'light'));

// Hamburger
$('#hamburger').addEventListener('click', ()=> $('#nav-links').classList.toggle('open'));
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>$('#nav-links').classList.remove('open')));

// Scroll progress + reveal
function observeReveals(){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        en.target.classList.add('visible');
        // animate skill bars
        en.target.querySelectorAll?.('.fill').forEach(f=> f.style.width = f.dataset.level+'%');
      }
    });
  },{threshold:.15});
  $$('.reveal').forEach(el=>io.observe(el));
  // skill bars in sections
  $$('.fill').forEach(f=>{
    const io2 = new IntersectionObserver((es)=>{ es.forEach(e=>{ if(e.isIntersecting) f.style.width=f.dataset.level+'%'; }); },{threshold:.2});
    io2.observe(f);
  });
}
observeReveals();

// Particles
const canvas = $('#particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; }
resize(); addEventListener('resize', resize);
for(let i=0;i<70;i++) particles.push({
  x: Math.random()*innerWidth, y: Math.random()*innerHeight,
  vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4,
  r: Math.random()*1.6+0.6, a: Math.random()*.6+.2
});
function drawParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const light = document.body.classList.contains('light');
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>canvas.width) p.vx*=-1;
    if(p.y<0||p.y>canvas.height) p.vy*=-1;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = light ? `rgba(239,68,68,${p.a*.5})` : `rgba(220,38,38,${p.a})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();
