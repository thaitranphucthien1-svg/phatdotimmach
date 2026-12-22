import re
h=open('head.html').read()
css=h[h.index('<style>'):h.index('</style>')+8]
i=h.index('<svg width="0" height="0" style="position:absolute"');j=h.index('</svg>',h.rfind('</symbol>'))+6
sprite=h[i:j]
core=open('core.js').read();sep=open('d_sepsis.js').read()
uk=re.search(r"\n\s*(ukka_k26:\{t:'.*?\})(?=,\n|\n)",core).group(1)
ss=re.search(r"\n\s*(ssc26:\{t:'.*?\})(?=,\n|\n)",sep).group(1)
ver=re.search(r"APPVER='([^']*)'",open('app.js').read()).group(1)
old=open('kiemduyet-than.html').read()
head=old[:old.index('<script>(()=>{')]
head=re.sub(r'v[0-9.]+ \(\d\d/\d\d/\d{4}\)','v'+ver,head)
head=head.replace('<button data-act="tab" data-id="ref">Nguồn</button>','<button data-act="tab" data-id="rep">Báo cáo hiệu chỉnh</button><button data-act="tab" data-id="ref">Nguồn</button>') if 'data-id="rep"' not in head else head
head=head.replace('.inp{color:var(--mute)','.src{color:var(--teal);font-size:calc(12px*var(--fs));margin-top:3px}.inp{color:var(--mute)')  if '.src{' not in head else head
scr="<script>(()=>{\nconst VER="+repr(ver)+";\n"+"""const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(id,c='')=>'<svg class="i '+c+'"><use href="#'+id+'"/></svg>';
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),3000);}
function copyText(t,msg){const done=()=>toast(msg||'Đã sao chép.');const fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();if(ok)done();else{const w=window.open('','_blank');if(w){w.document.body.innerText=t;}}};try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb();}catch(e){fb();}}
const store={mode:'quick'};try{const s=JSON.parse(localStorage.getItem('nth_v2')||'{}');if(s.fs!=null)document.documentElement.dataset.fs=s.fs;}catch(e){}
const REFS={"""+uk+','+ss+"""};const DRUG={};const D={ckd:{tabs:[['now','','','',{}]]},aki:{tabs:[['now','','','',{}]]}};
"""+open('d_ckdaki.js').read()+'\n'+open('tests/renal_scenarios.js').read()+'\n'+open('review.js').read()+"\n})();</script></body></html>"
open('kiemduyet-than.html','w').write(head+scr)
