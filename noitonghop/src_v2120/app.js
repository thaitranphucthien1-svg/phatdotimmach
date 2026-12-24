/* ===================== ỨNG DỤNG ===================== */
const DB=D;
const WIDGETS=Object.assign({},typeof EXTW!=='undefined'?EXTW:{});
WIDGETS.septrend=(()=>{let rows=[];const F=[['t','Giờ',''],['map','MAP',''],['hr','Mạch',''],['rr','Nhịp thở',''],['spo2','SpO2',''],['gcs','Glasgow',''],['uo','Nước tiểu mL/kg/giờ',''],['bal','Cân bằng dịch mL',''],['lact','Lactat',''],['ne','Noradrenalin µg/kg/phút',''],['wbc','Bạch cầu',''],['plt','Tiểu cầu',''],['cr','Creatinin',''],['bili','Bilirubin',''],['crp','CRP',''],['pct','PCT',''],['sofa','SOFA','']];
 const spark=(k,lab)=>{const pts=rows.map((r,i)=>[i,r[k]]).filter(x=>x[1]!=null&&!isNaN(x[1]));if(pts.length<2)return'';const vs=pts.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),W=150,Hh=36,n=rows.length-1||1;const d=pts.map((p,j)=>(j?'L':'M')+(p[0]/n*W).toFixed(1)+','+(Hh-(mx===mn?Hh/2:(p[1]-mn)/(mx-mn)*(Hh-6)+3)).toFixed(1)).join(' ');return'<div class="spk"><span>'+lab+'</span><svg viewBox="0 0 '+W+' '+Hh+'" width="'+W+'" height="'+Hh+'"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2"/></svg><b>'+vs[vs.length-1]+'</b></div>';};
 const alerts=()=>{const a=[],L=rows[rows.length-1],P=rows[rows.length-2];if(!L)return a;if(L.map!=null&&L.map<65)a.push('MAP < 65 mmHg');if(L.uo!=null&&L.uo<0.5)a.push('Thiểu niệu < 0,5 mL/kg/giờ');if(L.spo2!=null&&L.spo2<92)a.push('SpO2 < 92%');if(L.rr!=null&&L.rr>=30)a.push('Nhịp thở ≥ 30');if(L.lact!=null&&L.lact>=4)a.push('Lactat ≥ 4');
  if(P){if(L.lact!=null&&P.lact!=null&&L.lact>P.lact)a.push('Lactat TĂNG');if(L.ne!=null&&P.ne!=null&&L.ne>P.ne)a.push('Phải TĂNG liều noradrenalin');if(L.map!=null&&P.map!=null&&L.map<P.map-10)a.push('MAP giảm > 10 mmHg');if(L.sofa!=null&&P.sofa!=null&&L.sofa-P.sofa>=2)a.push('SOFA tăng ≥ 2');if(L.gcs!=null&&P.gcs!=null&&L.gcs<P.gcs)a.push('Glasgow giảm');}return a;};
 return{html:()=>'<div class="card" id="sepT"></div>',after(){const el=document.getElementById('sepT');if(!el)return;const al=alerts();
  el.innerHTML='<div class="sec-t">'+ic('i-chart')+'Bảng theo dõi diễn tiến <small>nhập tay, lưu trong phiên; ô trống = chưa đo (không coi là bình thường)</small></div><div class="tgrid">'+F.map(f=>'<div class="fld"><label>'+f[1]+'</label><input id="st_'+f[0]+'" '+(f[0]==='t'?'type="time"':'type="number" inputmode="decimal" step="any"')+'></div>').join('')+'</div><div class="hrow"><button class="ibtn" data-act="w:septrend:add">'+ic('i-plus','sm')+'Thêm thời điểm</button>'+(rows.length?'<button class="ibtn" data-act="w:septrend:undo">'+ic('i-back','sm')+'Xóa dòng cuối</button><button class="ibtn" data-act="w:septrend:clr">'+ic('i-reset','sm')+'Xóa hết</button>':'')+'</div>'+
  (al.length?'<div class="note t-dang">'+ic('i-alert','sm')+'<span><b>Cảnh báo: </b>'+al.map(esc).join(' · ')+'</span></div>':'')+
  (rows.length>1?'<div class="spks">'+[['map','MAP'],['lact','Lactat'],['ne','Noradrenalin'],['uo','Nước tiểu'],['sofa','SOFA'],['crp','CRP'],['pct','PCT']].map(x=>spark(x[0],x[1])).join('')+'</div>':'')+
  (rows.length?'<div class="rxw"><table class="tbl"><thead><tr>'+F.map(f=>'<th>'+f[1]+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+F.map(f=>'<td>'+(r[f[0]]==null?'–':esc(r[f[0]]))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'');},
  act(x){if(x==='add'){const r={};let n=0;for(const f of F){const e=document.getElementById('st_'+f[0]);if(!e||e.value==='')continue;r[f[0]]=f[0]==='t'?e.value:Number(e.value);n++;}if(!n){toast('Nhập ít nhất một chỉ số.');return;}if(!r.t){const d=new Date();r.t=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}rows.push(r);}
   else if(x==='undo')rows.pop();else if(x==='clr')rows=[];this.after();}};})();
const APPVER='2.12.0-rc13 (24/12/2026)';const CREDITS=['Thiết kế và phát triển bởi ThS. BS. Thái Trần Phúc Thiện'];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'');
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase();
const ic=(id,c='')=>'<svg class="i '+c+'"><use href="#'+id+'"/></svg>';
const G=id=>GROUPS.find(g=>g.id===id);
const TONE={prio:['Ưu tiên','i-check'],alt:['Thay thế','i-swap'],spec:['Đặc hiệu','i-target'],mon:['Theo dõi','i-pulse'],caut:['Lưu ý','i-alert'],dang:['Cấp cứu','i-alert'],supp:['Hỗ trợ','i-layers']};
const CATN={prio:'Phác đồ ưu tiên',alt:'Phác đồ thay thế',opd:'Ngoại trú',ipd:'Nội trú',er:'Cấp cứu',comp:'Khi có biến chứng',fail:'Khi thất bại',spec:'Điều trị đặc hiệu',supp:'Hỗ trợ'};
const VSTATE={ok:['Đã kiểm tra tên, năm, DOI/đường dẫn','prio'],exist:['Đã xác nhận văn bản tồn tại – CHƯA đối chiếu nội dung','caut'],chk:['Trích dẫn theo tài liệu gốc – cần đối chiếu toàn văn','mon'],no:['Chưa xác minh được','dang']};

let store={fav:[],hist:[],cnt:{},theme:'',mode:'quick'};
try{const r=localStorage.getItem('nth_v2');if(r)store=Object.assign(store,JSON.parse(r));}catch(e){}
const save=()=>{try{localStorage.setItem('nth_v2',JSON.stringify(store));}catch(e){}};
const ALL=[];for(const g of GROUPS)for(const [id,name,src] of CATALOG[g.id])ALL.push({id,name,src,g:g.id});
const sel={},flows={},openGroups=new Set(['gi']),closedSubs=new Set();
let stCol=false,cur=null,view='all',navStack=[],hlDrug=null,adrLog=[],adrIntv=5;
const S=()=>sel[cur]||(sel[cur]=new Set());
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),3200);}

/* ---------- lựa chọn tình trạng ---------- */
const stDef=(d,id)=>d.states.find(s=>s.id===id);
function removeCascade(d,set,id,n){if(!set.has(id))return;set.delete(id);for(const s of d.states)if((s.imp||[]).includes(id)&&set.has(s.id)){n.push('bỏ "'+s.l+'"');removeCascade(d,set,s.id,n);}}
function addSt(d,set,id,n){const s=stDef(d,id);if(!s||set.has(id))return;
 if(s.x)for(const o of d.states)if(o.x===s.x&&o.id!==id&&set.has(o.id)){n.push('bỏ "'+o.l+'"');removeCascade(d,set,o.id,n);}
 set.add(id);for(const i of s.imp||[])if(!set.has(i)){const t=stDef(d,i);addSt(d,set,i,n);if(t)n.push('tự chọn "'+t.l+'"');}}
function toggleSt(id){const d=DB[cur],set=S(),n=[];if(set.has(id))removeCascade(d,set,id,n);else addSt(d,set,id,n);if(n.length)toast('Đã '+[...new Set(n)].join(', ')+'.');render();}

/* ---------- phác đồ đang áp dụng ---------- */
function activeRegs(d){const set=S();return d.regs.filter(r=>{let ok=false;try{ok=r.w(set)}catch(e){}return ok||(set.size===0&&r.def);}).sort((a,b)=>(a.t==='dang'?0:1)-(b.t==='dang'?0:1));}
const needs=d=>(d.need||[]).filter(n=>{try{return n.w(S())}catch(e){return false}});
function flatLines(lines){const out=[];for(const it of lines||[]){if(it.or)for(const o of it.or){if(Array.isArray(o))out.push(...o);else out.push(o);}else out.push(it);}return out;}
function drugKeys(regs){const s=new Set();for(const r of regs)for(const l of flatLines(r.lines))if(DRUG[l.d])s.add(l.d);return[...s];}

/* ---------- điều hướng ---------- */
function openDisease(id,o={}){
 if(ALIAS[id]){const a=ALIAS[id];openDisease(a.to,{});const d=DB[a.to],set=S(),n=[];for(const s of a.set)addSt(d,set,s,n);if(a.set.length)toast('Mở bài '+d.name+' với lựa chọn tương ứng.');render();return;}
 if(cur&&cur!==id&&!o.back)navStack.push({id:cur,view,y:window.scrollY});cur=id;const dd=DB[id];view=o.view||(dd&&dd.defView)||'all';if(view.startsWith('t:')&&!(dd&&dd.tabs&&dd.tabs.some(t=>'t:'+t[0]===view))&&!(view==='t:detail'&&dd&&!dd.tabs&&dd.lecQA))view=(dd&&dd.defView)||'all';hlDrug=o.drug||null;
 const it=ALL.find(x=>x.id===id)||(DB[id]&&{g:DB[id].g});if(it)openGroups.add(it.g);spOpenCur();
 store.hist=[id,...store.hist.filter(x=>x!==id)].slice(0,8);store.cnt[id]=(store.cnt[id]||0)+1;save();
 try{if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);}catch(e){}
 $('#side').classList.remove('on');$('#scrim').classList.remove('on');render();requestAnimationFrame(spScrollCur);if(o.y!=null)setTimeout(()=>window.scrollTo({top:o.y}),30);else window.scrollTo({top:0,behavior:'smooth'});}
function setAccent(gid){return;/* v2.6: một màu nhấn thống nhất */const g=G(gid)||GROUPS[0],r=document.documentElement.style;r.setProperty('--acc',g.c);r.setProperty('--acc2',g.c2);r.setProperty('--acc-bg','color-mix(in srgb,'+g.c+' 13%,var(--card))');}
const nameOf=id=>(DB[id]&&DB[id].name)||(ALL.find(x=>x.id===id)||{}).name||id;
const groupOf=id=>(DB[id]&&DB[id].g)||(ALL.find(x=>x.id===id)||{}).g;

/* ---------- thanh nhóm & danh mục ---------- */
function renderGBar(){const gid=groupOf(cur);$('#gbar').innerHTML=GROUPS.map(g=>'<button class="gpill'+(g.id===gid?' on':'')+'" style="--c:'+g.c+'" data-act="group" data-id="'+g.id+'">'+ic(g.ic,'sm')+'<span>'+esc(g.name)+'</span></button>').join('');}

/* ---------- dòng thuốc ---------- */
function lineRow(l,mark,deep){const x=DRUG[l.d]||{n:l.d};
 let h='<tr class="ln"><td class="dn">'+(mark?'<span class="mk">'+mark+'</span>':'')+'<button class="dname" data-act="gotodrug" data-id="'+esc(l.d)+'">'+esc(x.n)+'</button>'+(l.opt?'<span class="opt-t">tùy chọn</span>':'')+(deep&&x.f?'<div class="frm">'+esc(x.f)+'</div>':'')+'</td>'+
  '<td class="ds" data-l="Liều">'+esc(l.dose)+'</td><td data-l="Đường">'+esc(l.route)+'</td><td data-l="Số lần">'+esc(l.freq)+'</td><td data-l="Thời gian">'+esc(l.dur)+'</td></tr>';
 if(l.note)h+='<tr class="nt"><td colspan="5">'+ic('i-info','sm')+esc(l.note)+'</td></tr>';
 if(deep){const p=[];const ok=v=>v&&v!=='—';if(ok(x.max))p.push('<b>Tối đa:</b> '+esc(x.max));if(ok(x.renal))p.push('<b>Thận:</b> '+esc(x.renal));if(ok(x.hep))p.push('<b>Gan:</b> '+esc(x.hep));if(ok(x.ci))p.push('<b class="dg">CCĐ:</b> '+esc(x.ci));
  if(p.length)h+='<tr class="dp"><td colspan="5">'+p.join(' · ')+'</td></tr>';}
 return h;}
function linesTable(lines,deep){if(!lines||!lines.length)return'';let h='<div class="rxw"><table class="rx"><thead><tr><th>Thuốc (hoạt chất)</th><th>Liều mỗi lần</th><th>Đường dùng</th><th>Số lần · thời điểm</th><th>Thời gian</th></tr></thead><tbody>';
 for(const it of lines){if(it.or){h+='<tr class="orh"><td colspan="5">'+ic('i-swap','sm')+'Chọn MỘT trong các lựa chọn sau – không dùng đồng thời</td></tr>';
   it.or.forEach((o,i)=>{const tag=i?'HOẶC':'';if(Array.isArray(o))o.forEach((x,j)=>{h+=lineRow(x,j?'+':tag,deep);});else h+=lineRow(o,tag,deep);});h+='<tr class="ore"><td colspan="5"></td></tr>';}
  else h+=lineRow(it,'',deep);}
 return h+'</tbody></table></div>';}
function linesText(lines){const t=[];const one=x=>{const d=DRUG[x.d]||{n:x.d};return d.n+': '+x.dose+' · '+x.route+' · '+x.freq+' · '+x.dur+(x.note?' ('+x.note+')':'');};
 for(const it of lines||[]){if(it.or){t.push('Chọn MỘT:');it.or.forEach((o,i)=>{t.push('  '+(i?'HOẶC ':'')+(Array.isArray(o)?o.map(one).join(' + '):one(o)));});}else t.push('- '+one(it));}return t.join('\n');}

/* ---------- thẻ phác đồ ---------- */
function regHTML(r,d,dim){const deep=store.mode==='deep',t=r.t||'prio',[tl,ti]=TONE[t]||TONE.prio;
 let h='<section class="blk t-'+t+'"'+(dim?' style="opacity:.6"':'')+' id="rg-'+r.id+'"><header>'+ic(ti)+'<h3>'+esc(r.title)+'</h3><span class="tag">'+tl+'</span>'+(r.rv?'<span class="tag rv">Chờ kiểm duyệt</span>':'')+
  '<button class="mini" data-act="rcopy" data-id="'+r.id+'" title="Sao chép phác đồ này">'+ic('i-copy','sm')+'<span>Sao chép</span></button></header><div class="bd">';
 if(r.ind)h+='<p class="ind">'+esc(r.ind)+'</p>';
 h+=linesTable(r.lines,deep);
 const li=(cls,icn,lab,arr)=>arr&&arr.length?'<div class="note t-'+cls+'">'+ic(icn,'sm')+'<span><b>'+lab+'</b> '+arr.map(esc).join(' · ')+'</span></div>':'';
 if(r.acts&&r.acts.length&&(deep||!r.lines||!r.lines.length))h+='<ul class="acts">'+r.acts.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul>';
 else if(r.acts&&r.acts.length)h+='<p class="more">'+ic('i-info','sm')+r.acts.length+' lưu ý thực hành – bật "Chuyên sâu" để xem.</p>';
 h+=li('dang','i-alert','Cảnh báo:',r.warn)+li('dang','i-ban','Tránh:',r.avoid);
 if(deep){h+=li('caut','i-scale','Giảm liều/ngừng thuốc:',r.stop)+li('mon','i-pulse','Theo dõi:',r.mon)+(r.reval?li('mon','i-clock','Đánh giá lại:',[r.reval]):'')+li('caut','i-send','Chuyển tuyến/hội chẩn:',r.refer);}
 const foot=[];if(r.src&&r.src.length)foot.push(r.src.filter(k=>REFS[k]).map(k=>'<button class="src" data-act="ref" data-id="'+k+'">'+ic('i-book','sm')+esc(REFS[k].org)+' '+esc(REFS[k].y)+'</button>').join(''));
 if(r.link){const [lk,lt]=r.link.split('#');if(DB[lk])foot.push('<button class="src" data-act="open" data-id="'+lk+'"'+(lt?' data-view="t:'+lt+'"':'')+'>'+ic('i-send','sm')+'Mở bài: '+esc(DB[lk].name)+(lt&&DB[lk].tabs?' – '+esc((DB[lk].tabs.find(t=>t[0]===lt)||[0,''])[1].toLowerCase()):'')+'</button>');}
 if(foot.length)h+='<div class="foot">'+foot.join('')+'</div>';
 return h+'</div></section>';}

/* ---------- nút chức năng ---------- */
const QA1=[['prio','Phác đồ ưu tiên','i-star'],['opd','Điều trị ngoại trú','i-home'],['ipd','Điều trị nội trú','i-bed'],['er','Cấp cứu / ICU','i-amb'],['alt','Phác đồ thay thế','i-swap'],['comp','Khi có biến chứng','i-alc'],['fail','Khi thất bại','i-reset']];
const QA2=[['t:detail','Điều trị chi tiết (Bài giảng)','i-steth'],['all','Tất cả phác đồ phù hợp','i-layers']];
const QA3=[['drugs','Chi tiết thuốc','i-pill'],['ci','Chống chỉ định','i-ban'],['renal','Chỉnh liều theo thận','i-scale'],['hep','Chỉnh liều theo gan','i-flask'],
 ['admit','Nhập viện, chuyển tuyến','i-hosp'],['fu','Tái khám, ngừng thuốc','i-clock'],['flow','Sơ đồ quyết định','i-flow'],['ov','Tổng quan, phân độ','i-info'],['diff','Việt Nam và quốc tế','i-link'],['special','Đối tượng đặc biệt','i-users'],['calc','Công cụ tính','i-calc'],['refs','Nguồn guideline gốc','i-book']];
const QA=[...QA1,...QA2,...QA3];
const CATV=['prio','alt','opd','ipd','er','comp','fail'];
function qaAvail(d,k){if(k==='t:detail')return!!(d.lecQA&&WIDGETS[d.lecQA]);if(k==='all')return true;if(CATV.includes(k))return d.regs.some(r=>r.cat.includes(k));if(k==='flow')return!!d.flow;if(k==='calc')return!!(d.calcs&&d.calcs.length);if(k==='diff')return!!(d.diff&&d.diff.length);return true;}
function qaCount(d,k){const a=activeRegs(d);if(k==='all')return a.length;return CATV.includes(k)?a.filter(r=>r.cat.includes(k)).length:0;}

/* ---------- lưới danh mục (không cuộn ngang) ---------- */
function qaHTML(d){const av=l=>l.filter(q=>qaAvail(d,q[0]));
 const B=(q,c)=>{const k=q[0],isR=k==='all'||CATV.includes(k),n=qaCount(d,k),on=view===k;return'<button class="qb '+c+(on?' on':'')+(k==='er'?' em':'')+'" data-act="view" data-id="'+k+'" aria-pressed="'+on+'">'+ic(q[2])+'<span class="ql">'+q[1]+(k==='all'&&refMode(d)?'<small>đang ở chế độ tham khảo</small>':'')+'</span>'+(isR?'<span class="n'+(n?'':' z')+'" aria-label="'+n+' phác đồ">'+n+'</span>':'')+'</button>';};
 const a=av(QA1),b=av(QA2),c=av(QA3),shut=store.qx===0&&!c.some(q=>q[0]===view);
 return'<nav class="qn" id="nav" aria-label="Danh mục phác đồ"><div class="qg q1" style="--n:'+(a.length<=5?a.length:4)+'">'+a.map(q=>B(q,'')).join('')+'</div><div class="qg q2">'+b.map(q=>B(q,'wide')).join('')+'</div>'+
  (c.length?'<button class="qh" data-act="qx" aria-expanded="'+!shut+'"><span>Tra cứu trong bài ('+c.length+')</span>'+ic('i-chev','sm')+'</button>'+(shut?'':'<div class="qg q3">'+c.map(q=>B(q,'sub')).join('')+'</div>'):'')+'</nav>';}
/* đang xem mục có phác đồ lọc theo tình trạng lâm sàng? */
function isRegView(d){if(view==='all'||CATV.includes(view))return true;if(!view.startsWith('t:'))return false;const t=(d.tabs||[]).find(t=>'t:'+t[0]===view);return!!(t&&t[4]&&(t[4].cats||t[4].view==='regsall'));}
/* chế độ tham khảo: chưa chọn tình trạng hoặc còn thiếu thông tin bắt buộc */
function refMode(d){return d.states.length>0&&(S().size===0||needs(d).length>0);}
function viewLabel(d){if(view.startsWith('t:')){const k=view.slice(2),t=(d.tabs||[]).find(t=>t[0]===k);return t?[TLBL[k]||TC(t[1]),TICON[k]||t[2]]:['Điều trị chi tiết (Bài giảng)','i-steth'];}const q=QA.find(q=>q[0]===view);if(view==='all'&&refMode(d))return['Phác đồ tham khảo','i-layers'];return q?[q[1],q[2]]:['Phác đồ','i-layers'];}
function viewBar(d){const L=viewLabel(d);let h='<div class="vbar" id="vbar"><div class="vt">'+ic(L[1])+'<b>'+esc(L[0])+'</b></div><button class="ibtn" data-act="tonav">'+ic('i-back','sm')+'Danh mục</button></div>';
 if(!isRegView(d)||!d.states.length)return h;const set=S(),nd=needs(d),go='<button class="ibtn" data-act="tostate">'+ic('i-target','sm')+(set.size?'Bổ sung thông tin':'Nhập tình trạng')+'</button>';
 if(!set.size)return h+'<div class="vst ref" role="status">'+ic('i-info')+'<div><b>Phác đồ tham khảo mặc định</b><p>Chưa nhập tình trạng lâm sàng, nên chưa xác định được phác đồ phù hợp cho người bệnh.</p>'+go+'</div></div>';
 if(nd.length)return h+'<div class="vst ref" role="status">'+ic('i-alert')+'<div><b>Còn thiếu thông tin – chỉ để tham khảo</b><p>'+nd.map(n=>esc(n.m)).join(' ')+'</p>'+go+'</div></div>';
 const l=d.states.filter(s=>set.has(s.id)).map(s=>s.l);return h+'<div class="vst fit" role="status">'+ic('i-check')+'<div><b>Khớp với '+l.length+' tình trạng đã chọn</b><p>'+esc(l.join('; '))+'. Bác sĩ kiểm tra lại trước khi áp dụng.</p></div></div>';}
function jumpTo(sel){const e=document.querySelector(sel);if(e)e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}

/* ---------- các màn hình ---------- */
function viewRegs(d,cat){const act=activeRegs(d),list=cat==='all'?act:act.filter(r=>r.cat.includes(cat));let h='';
 h+=list.map(r=>regHTML(r,d)).join('');
 if(cat!=='all'){const other=d.regs.filter(r=>r.cat.includes(cat)&&!list.includes(r));
  if(!list.length)h+='<p class="empty">'+(S().size?'Chưa có phác đồ "'+CATN[cat]+'" khớp với tình trạng đã chọn.':'Chưa nhập tình trạng lâm sàng nên chưa hiển thị phác đồ "'+CATN[cat]+'".')+'</p>';
  if(other.length)h+='<details class="calc"><summary>'+ic('i-layers','sm')+'Các phác đồ "'+CATN[cat]+'" khác ('+other.length+') – chọn tình trạng tương ứng để áp dụng</summary><div style="padding:12px">'+other.map(r=>regHTML(r,d,1)).join('')+'</div></details>';}
 return h||'<p class="empty">Chọn tình trạng lâm sàng để hiển thị phác đồ.</p>';}
function diseaseDrugs(d){return drugKeys(d.regs);}
function drugCard(k){const x=DRUG[k];if(!x)return'';const row=(l,v,c)=>v?'<dt>'+l+'</dt><dd'+(c?' class="'+c+'"':'')+'>'+esc(v)+'</dd>':'';
 return'<article class="drug'+(hlDrug===k?' hl':'')+'" id="dg-'+k+'"><div class="dh"><span class="pill">'+ic('i-pill','sm')+'</span><div><h4>'+esc(x.n)+(x.rv?'<span class="tag rv">Chờ kiểm duyệt</span>':'')+'</h4><div class="cls">'+esc(x.cls||'')+'</div></div><button class="mini" data-act="dcopy" data-id="'+k+'">'+ic('i-copy','sm')+'</button></div>'+
 '<dl class="dxl">'+row('Hàm lượng/dạng',x.f)+row('Liều – cách tăng giảm',x.titr)+row('Liều tối đa',x.max)+row('Suy thận',x.renal)+row('Suy gan',x.hep)+row('Chống chỉ định',x.ci,'d')+row('Tương tác',x.ix)+row('Tác dụng phụ',x.ae)+row('Cách pha',x.mix)+row('Tốc độ',x.rate)+row('Ghi chú',x.note)+'</dl></article>';}
function viewDrugs(d){const act=drugKeys(activeRegs(d)),all=diseaseDrugs(d),rest=all.filter(k=>!act.includes(k));
 return'<div class="sec-t">'+ic('i-pill')+'Thuốc trong phác đồ đang hiển thị ('+act.length+')<span class="sp"><button class="ibtn" data-act="copydrugs">'+ic('i-copy','sm')+'Sao chép</button></span></div><div class="dgrid">'+act.map(drugCard).join('')+'</div>'+
  (rest.length?'<details class="calc" style="margin-top:12px"><summary>'+ic('i-layers','sm')+'Các thuốc khác của bài ('+rest.length+')</summary><div class="dgrid" style="padding:12px">'+rest.map(drugCard).join('')+'</div></details>':'');}
function drugTable(d,cols){const ks=diseaseDrugs(d),act=drugKeys(activeRegs(d));const ord=[...act,...ks.filter(k=>!act.includes(k))];
 return'<table class="tbl stack"><thead><tr><th>Thuốc</th>'+cols.map(c=>'<th>'+c[1]+'</th>').join('')+'</tr></thead><tbody>'+ord.map(k=>{const x=DRUG[k];return'<tr'+(act.includes(k)?'':' style="opacity:.75"')+'><td><b>'+esc(x.n)+'</b>'+(act.includes(k)?'':'<div class="frm">không trong phác đồ đang hiển thị</div>')+'</td>'+cols.map(c=>'<td'+(c[2]?' class="'+c[2]+'"':'')+'>'+esc(x[c[0]]||'—')+'</td>').join('')+'</tr>';}).join('')+'</tbody></table>';}
function viewRenal(d){return calcHTML('crcl',true)+'<div class="card">'+'<div class="sec-t">'+ic('i-scale')+'Điều chỉnh liều theo chức năng thận (theo CrCl Cockcroft-Gault)</div>'+drugTable(d,[['renal','Suy thận'],['max','Liều tối đa']])+'</div>';}
function viewHep(d){return calcHTML('cp',false)+'<div class="card"><div class="sec-t">'+ic('i-scale')+'Điều chỉnh liều theo chức năng gan</div>'+drugTable(d,[['hep','Suy gan'],['max','Liều tối đa']])+'</div>';}
function viewCI(d){return'<div class="card"><div class="sec-t">'+ic('i-ban')+'Chống chỉ định, tương tác, tác dụng phụ</div>'+drugTable(d,[['ci','Chống chỉ định','dg'],['ix','Tương tác quan trọng'],['ae','Tác dụng phụ']])+'</div>';}
const box=(t,ti,i,l)=>l&&l.length?'<div class="rbox t-'+t+'"><h5>'+ic(i,'sm')+ti+'</h5><ul>'+l.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'';
function viewAdmit(d){const ar=[...new Set(activeRegs(d).flatMap(r=>r.refer||[]))];return box('dang','Theo phác đồ đang hiển thị','i-alert',ar)+box('caut','Tiêu chuẩn nhập viện','i-hosp',d.admit)+box('caut','Chuyển tuyến / hội chẩn / hồi sức','i-send',d.refer)+box('prio','Tiêu chuẩn xuất viện','i-door',d.discharge);}
function viewFU(d){const a=activeRegs(d),rv=[...new Set(a.map(r=>r.reval).filter(Boolean))],st=[...new Set(a.flatMap(r=>r.stop||[]))],mn=[...new Set(a.flatMap(r=>r.mon||[]))];const m=d.mon||{};
 return box('mon','Đánh giá lại theo phác đồ đang hiển thị','i-clock',rv)+box('mon','Thời điểm tái khám','i-clock',d.fu)+box('caut','Tiêu chuẩn giảm liều / ngừng thuốc','i-scale',[...st,...(d.stop||[])])+box('mon','Cần theo dõi','i-pulse',[...mn,...(m.clin||[]),...(m.lab||[])])+'<div class="two">'+box('prio','Tiêu chuẩn đáp ứng','i-check',m.ok)+box('dang','Tiêu chuẩn thất bại','i-x',m.fail)+'</div>';}
function viewOv(d){return'<div class="card"><p style="margin-top:0">'+esc(d.def)+'</p><div class="two"><div><h4 style="margin:6px 0">Phân loại</h4><table class="tbl"><tbody>'+d.cls.map(c=>'<tr><td><b>'+esc(c[0])+'</b></td><td>'+esc(c[1])+'</td></tr>').join('')+'</tbody></table></div><div><h4 style="margin:6px 0">Mức độ nặng</h4><ul class="lst">'+d.sev.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></div>'+box('dang','Dấu hiệu nguy hiểm','i-alert',d.red)+'</div>';}
function viewSpecial(d){const s=d.special||{},L=[['elderly','Người cao tuổi'],['renal','Suy thận'],['hepatic','Suy gan'],['preg','Phụ nữ có thai'],['allergy','Dị ứng thuốc'],['multi','Nhiều bệnh phối hợp']];const h=L.filter(([k])=>s[k]).map(([k,l])=>box('caut',l,'i-users',[s[k]])).join('');return h?'<div class="two">'+h+'</div>':'<p class="empty">Xem mục Chỉnh liều theo thận/gan.</p>';}
function viewDiff(d){return'<div class="card"><table class="tbl stack"><thead><tr><th>Nội dung</th><th>Hướng dẫn quốc tế</th><th>Việt Nam (Bộ Y tế)</th></tr></thead><tbody>'+d.diff.map(x=>'<tr><td><b>'+esc(x.k)+'</b></td><td>'+esc(x.intl)+'</td><td>'+esc(x.vn)+'</td></tr>').join('')+'</tbody></table><p class="src" style="margin-top:8px">Phác đồ trong phần mềm không trộn lẫn hai nguồn: mỗi thẻ ghi rõ nguồn ở chân thẻ.</p></div>';}
function viewRefs(d){return'<div class="card">'+d.refs.map(k=>{const r=REFS[k];if(!r)return'';const v=VSTATE[r.v]||VSTATE.chk;return'<div class="ref" id="ref-'+k+'"><span class="yr">'+esc(r.y)+'</span><div><div>'+esc(r.t)+'</div><div class="meta">'+esc(r.org)+' · <span class="vstate t-'+v[1]+'" style="color:var(--tc);background:var(--tb)">'+v[0]+'</span></div>'+(r.url?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.url)+'</a>':'<div class="meta">Chưa có đường dẫn đã kiểm tra</div>')+'</div></div>';}).join('')+
 '<p class="src" style="margin-top:10px">Ngày kiểm tra cập nhật: '+CHECKED+'. Nội dung cần hội đồng chuyên môn/dược lâm sàng thẩm định trước khi áp dụng chính thức.</p></div>';}
function viewFlow(d){const F=d.flow,p=flows[cur]||(flows[cur]=[F.start]);
 let h='<div class="stepper">'+p.map((id,i)=>(i?'<span class="ar">→</span>':'')+'<button data-act="fjump" data-i="'+i+'"><b>'+(i+1)+'</b>'+esc(F.n[id].s)+'</button>').join('')+'</div>';
 p.forEach((id,i)=>{const n=F.n[id],nx=p[i+1],last=i===p.length-1;h+='<div class="node'+(last?' cur':'')+(n.end?' end t-'+(n.tone||'prio'):'')+'" id="fn-'+i+'"><div class="ns">Bước '+(i+1)+' · '+esc(n.s)+'</div><h4>'+esc(n.t)+'</h4>'+(n.d?'<p>'+esc(n.d)+'</p>':'');
  if(n.o)h+='<div class="opts">'+n.o.map(o=>'<button class="opt t-'+(o[2]||'prio')+(nx===o[1]?' sel':(nx?' dim':''))+'" data-act="fopt" data-i="'+i+'" data-n="'+o[1]+'">'+esc(o[0])+'</button>').join('')+'</div>';h+='</div>';});
 const sets=[...new Set(p.flatMap(id=>F.n[id].set||[]))].filter(x=>stDef(d,x));
 h+='<div class="hrow">'+(sets.length?'<button class="ibtn" style="border-color:var(--acc)" data-act="fapply">'+ic('i-check','sm')+'Áp dụng: '+sets.map(x=>esc(stDef(d,x).l)).join(', ')+'</button>':'')+'<button class="ibtn" data-act="freset">'+ic('i-reset','sm')+'Làm lại</button></div><p class="src" style="margin-top:8px">Sơ đồ chỉ đi tiếp theo lựa chọn của bác sĩ; không suy diễn bước chưa chọn.</p>';return h;}

/* ---------- công cụ tính ---------- */
function calcHTML(id,open){const c=CALCS[id];
 const fld=f=>f.t==='ck'?'<label class="ck"><input type="checkbox" name="'+f.k+'">'+esc(f.l)+'</label>':f.t==='sel'?'<div class="fld"><label>'+esc(f.l)+'</label><select name="'+f.k+'">'+f.o.map(o=>'<option value="'+o[0]+'">'+esc(o[1])+'</option>').join('')+'</select></div>':'<div class="fld"><label>'+esc(f.l)+'</label>'+(f.pm?'<div class="pmw"><button type="button" class="pmb" data-act="pm" data-k="'+f.k+'" data-d="-'+f.pm+'">−</button>':'')+'<input type="number" inputmode="decimal" step="'+(f.step||'any')+'" name="'+f.k+'">'+(f.pm?'<button type="button" class="pmb" data-act="pm" data-k="'+f.k+'" data-d="'+f.pm+'">+</button></div>':'')+'</div>';
 const pre=c.presets?'<div class="chips" style="margin-bottom:10px">'+c.presets.map((p,i)=>p.c.map((cc,j)=>'<button class="chip" style="min-height:36px;padding:4px 10px;font-size:13px" data-act="preset" data-c="'+id+'" data-i="'+i+'" data-j="'+j+'">'+esc(p.n)+' · '+esc(cc[2])+'</button>').join('')).join('')+'</div>':'';
 return'<details class="calc" data-calc="'+id+'"'+(open?' open':'')+'><summary>'+ic('i-calc','sm')+esc(c.name)+'<span class="r"></span></summary><div class="cb"><div>'+pre+'<div class="fgrid">'+c.f.map(fld).join('')+'</div>'+(c.note?'<p class="src" style="margin-top:8px">'+esc(c.note)+'</p>':'')+'</div><div class="res"><span class="lab">Kết quả</span><p class="empty">Nhập thông số để tính.</p></div><p class="src">Nguồn: '+esc(c.src)+'</p></div></details>';}
function runCalc(el){const id=el.dataset.calc,c=CALCS[id],v={},bad=[];
 for(const f of c.f){const inp=el.querySelector('[name="'+f.k+'"]');if(!inp)continue;
  if(f.t==='ck')v[f.k]=inp.checked;else if(inp.value==='')v[f.k]=null;else{const n=Number(inp.value);v[f.k]=isNaN(n)?inp.value:n;if(f.t==='num'&&(isNaN(n)||(f.min!=null&&n<f.min)||(f.max!=null&&n>f.max))){bad.push(f.l+' (khoảng hợp lý '+f.min+'–'+f.max+')');}}}
 const box=el.querySelector('.res'),sum=el.querySelector('summary .r');box.className='res';box.style.background='';
 if(bad.length){box.className='res t-dang';box.style.background='var(--tb)';box.innerHTML='<span class="lab">Dữ liệu không hợp lệ</span><p>'+bad.map(esc).join('<br>')+'</p>';sum.textContent='';return;}
 const miss=(c.req||[]).filter(k=>v[k]==null);if(miss.length){box.innerHTML='<span class="lab">Kết quả</span><p class="empty">Cần nhập: '+esc(miss.map(k=>c.f.find(f=>f.k===k).l).join(', '))+'. Không tự suy diễn thông số thiếu.</p>';sum.textContent='';return;}
 const r=c.run(v,el);if(r.miss){box.innerHTML='<span class="lab">Kết quả</span><p class="empty">Cần nhập: '+esc(r.miss.map(k=>c.f.find(f=>f.k===k).l).join(', '))+'.</p>';sum.textContent='';return;}
 if(r.grid){box.innerHTML='<span class="lab">'+esc(r.lab)+'</span><div style="overflow-x:auto"><table class="tbl"><thead><tr>'+r.grid.h.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+r.grid.rows.map(rw=>'<tr>'+rw.map((x,i)=>'<td'+(i?' style="text-align:center"':'')+'>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>'+esc(r.txt||'')+'</p>'+(r.warn&&r.warn.length?'<ul class="wl">'+r.warn.map(w=>'<li>'+ic('i-alert','sm')+esc(w)+'</li>').join('')+'</ul>':'');sum.textContent=r.lab;return;}
 if(r.table){box.innerHTML='<span class="lab">Theo cân nặng '+esc(v.wt)+' kg</span><table class="tbl">'+r.table.map(x=>'<tr><td>'+esc(x[0])+'</td><td style="text-align:right;white-space:nowrap"><b>'+esc(x[1])+'</b></td></tr>').join('')+'</table>';sum.textContent=v.wt+' kg';return;}
 box.className='res t-'+r.tone;box.style.background='var(--tb)';
 box.innerHTML='<span class="lab">'+esc(r.lab)+'</span><span class="big" style="color:var(--tc)">'+esc(r.big)+'</span>'+(r.big2?'<span class="lab">'+esc(r.lab2)+'</span><span class="big" style="color:var(--tc);font-size:28px">'+esc(r.big2)+'</span>':'')+'<p>'+esc(r.txt)+'</p>'+(r.warn&&r.warn.length?'<ul class="wl">'+r.warn.map(w=>'<li>'+ic('i-alert','sm')+esc(w)+'</li>').join('')+'</ul>':'')+(r.copy?'<div class="ccp"><p class="cct">'+esc(r.copy)+'</p><button class="ibtn" data-act="ccopy">'+ic('i-copy','sm')+'Sao chép lý do chỉ định vào bệnh án</button></div>':'');el._copy=r.copy||'';sum.textContent=r.lab+': '+r.big;}
const TC=x=>{if(x!==x.toLocaleUpperCase('vi'))return x;let t=x.toLocaleLowerCase('vi');t=t.charAt(0).toLocaleUpperCase('vi')+t.slice(1);return t.replace(/\bicu\b/gi,'ICU').replace(/gan b$/,'gan B').replace(/gan c$/,'gan C').replace(/\b(dka|hhs|hap|vap)\b/gi,m=>m.toUpperCase());};
function tabHas(d,o){if(o.widget||o.flow||(o.calcs&&o.calcs.length))return true;if(o.cats&&d.regs.some(r=>r.cat.some(c=>o.cats.includes(c))))return true;if(o.cats&&!o.view)return false;const v=o.view,dk=drugKeys(d.regs).length>0;
 const m={ov:!!d.def,grade:!!((d.grade&&d.grade.length)||(d.cls&&d.cls.length)),regsall:d.regs.length>0,drugs:dk,ci:dk,renal:dk,calc:(d.calcs||[]).length>0,fu:!!((d.fu||[]).length||(d.mon&&(d.mon.lab||[]).length)),admit:!!((d.admit||[]).length||(d.refer||[]).length),refs:(d.refs||[]).length>0,rel:(d.rel||[]).length>0};return m[v]!==false;}
function navHTML(d){const ts=d.tabs.filter(t=>t[0]!=='rel'&&tabHas(d,t[4]||{})),now=ts.find(t=>t[0]==='now');let rest=ts.filter(t=>t!==now),ext=[];
 const lim=d.gridMax||8;if(rest.length>lim){for(const k of ['ref','ci','adj','trend','proc']){if(rest.length<=lim)break;const t=rest.find(x=>x[0]===k);if(t){ext.unshift(t);rest=rest.filter(x=>x!==t);}}
  while(rest.length>lim){const t=rest.filter(x=>x[0]!=='src').pop();ext.unshift(t);rest=rest.filter(x=>x!==t);}}
 const act=activeRegs(d),cnt=t=>{const c=t[4]&&t[4].cats;if(!c)return'';const n=act.filter(r=>r.cat.some(x=>c.includes(x))).length;return'<span class="n'+(n?'':' z')+'" aria-label="'+n+' phác đồ">'+n+'</span>';};
 const B=(t,c)=>'<button class="'+c+(view==='t:'+t[0]?' on':'')+'" data-act="view" data-id="t:'+t[0]+'" aria-pressed="'+(view==='t:'+t[0])+'">'+ic(TICON[t[0]]||t[2])+'<span>'+esc(TLBL[t[0]]||TC(t[1]))+'</span>'+cnt(t)+'</button>';
 let h='<nav class="dnav" id="nav" aria-label="Chức năng của bài">';
 if(now)h+='<button class="dnow'+(view==='t:now'?' on':'')+(now[3]==='dang'?' em':'')+'" data-act="view" data-id="t:now">'+ic(now[2])+'<span>'+esc(TC(now[1]))+'</span>'+cnt(now)+ic('i-chev','sm')+'</button>';
 h+='<div class="dgrid">'+rest.map(t=>B(t,'dbtn')).join('')+'</div>'+(ext.length?'<div class="dlinks">'+ext.map(t=>B(t,'lk')).join('')+'</div>':'')+'</nav>';return h;}
const TICON={diag:'i-clip',grade:'i-layers',detail:'i-steth',tx:'i-steth',emp:'i-steth',dose:'i-pill',calc:'i-calc',comp:'i-alc',fu:'i-chart',src:'i-book',ci:'i-ban',ref:'i-hosp'};let relOpen=false;const TLBL={detail:'Điều trị chi tiết',src:'Guideline',dose:'Liều thuốc',calc:'Công cụ tính',fu:'Theo dõi',diag:'Chẩn đoán',grade:'Phân độ',comp:'Biến chứng'};
function relToggle(d){const rel=(d.rel||[]).filter(x=>DB[x[0]]);if(!rel.length)return'';return'<button class="relt" data-act="relt" aria-expanded="'+relOpen+'">'+ic('i-link')+'Bài bệnh lý liên quan'+ic('i-chev')+'</button>'+(relOpen?'<div class="rellist">'+rel.map(x=>'<button data-act="open" data-id="'+x[0]+'"'+(DB[x[0]].tabs&&DB[x[0]].tabs.some(t=>t[0]===x[1])?' data-view="t:'+x[1]+'"':'')+'>'+esc(DB[x[0]].name)+' ›'+(x[2]?'<small>'+esc(x[2])+'</small>':'')+'</button>').join('')+'</div>':'');}
function relLinks(d){const rel=(d.rel||[]).filter(x=>DB[x[0]]);if(!rel.length)return'';return'<div class="dlinks relrow"><span class="lkl">'+ic('i-send','sm')+'Bài liên quan:</span>'+rel.map(x=>'<button class="lk" data-act="open" data-id="'+x[0]+'"'+(DB[x[0]].tabs&&DB[x[0]].tabs.some(t=>t[0]===x[1])?' data-view="t:'+x[1]+'"':'')+' title="'+esc(x[2]||'')+'">'+esc(DB[x[0]].name)+' ›</button>').join('')+'</div>';}
function viewRel(d){const r=(d.rel||[]).filter(x=>DB[x[0]]);let h='<div class="card"><div class="sec-t">'+ic('i-send')+'Bài liên quan <small>mở đúng phần điều trị – nội dung lấy từ bài gốc, không sao chép</small></div>';
 h+=r.length?'<div class="rel">'+r.map(x=>{const dd=DB[x[0]],tb=dd.tabs&&dd.tabs.find(t=>t[0]===x[1]);return'<button class="relb" style="--c:'+G(dd.g).c+'" data-act="open" data-id="'+x[0]+'"'+(tb?' data-view="t:'+x[1]+'"':'')+'><b>'+esc(dd.name)+'</b><span>'+esc(x[2]||'')+(tb?' · '+esc(tb[1].toLowerCase()):'')+'</span><em>'+esc(G(dd.g).name+(subOf(x[0])?' › '+subOf(x[0]):''))+'</em></button>';}).join('')+'</div>':'<p class="empty">Chưa có bài liên quan.</p>';
 const back=Object.values(DB).filter(o=>o.id!==d.id&&(o.rel||[]).some(x=>x[0]===d.id));if(back.length)h+='<h4 style="margin:14px 0 6px">Các bài dẫn tới bài này</h4><div class="chipmini">'+back.map(o=>'<button data-act="open" data-id="'+o.id+'">'+esc(o.name)+'</button>').join('')+'</div>';
 return h+'</div>';}
function viewGrade(d){const g=d.grade||[];return(g.length?g.map(t=>'<div class="card"><div class="sec-t">'+ic('i-layers')+esc(t.t)+'</div><table class="tbl"><tbody>'+t.r.map(x=>'<tr><td><b>'+esc(x[0])+'</b></td><td>'+esc(x[1])+'</td></tr>').join('')+'</tbody></table>'+(t.n?'<p class="muted" style="margin-bottom:0">'+esc(t.n)+'</p>':'')+'</div>').join(''):'')+'<div class="card"><div class="sec-t">'+ic('i-info')+'Phân loại chung</div><table class="tbl"><tbody>'+d.cls.map(c=>'<tr><td><b>'+esc(c[0])+'</b></td><td>'+esc(c[1])+'</td></tr>').join('')+'</tbody></table></div>';}
function viewCalc(d){return d.calcs.map((id,i)=>calcHTML(id,i===0)).join('');}


function timerHTML(){return'<div class="card tmr" id="adrT"></div>';}
function renderTimer(){const el=document.getElementById('adrT');if(!el)return;const n=adrLog.length,tot=adrLog.reduce((s,x)=>s+x.d,0),last=adrLog[n-1];
 const opt=[['0.5','0,5 mg – người lớn (RCUK; TT51 0,5–1 mg)'],['1','1 mg – người lớn (mức trên TT51)'],['0.3','0,3 mg – 6–12 tuổi (RCUK)'],['0.15','0,15 mg – 6 tháng–6 tuổi (RCUK)'],['0.1','0,1 mg – < 6 tháng (RCUK)']];
 const cd=sel=>'<select id="'+sel+'">';
 el.innerHTML='<div class="sec-t">'+ic('i-clock')+'Ghi nhận adrenalin tiêm bắp <small>bộ đếm hỗ trợ – không phải y lệnh</small></div><div class="tmr-g"><div class="fld"><label>Liều mũi tiêm</label><select id="adrDose">'+opt.map(o=>'<option value="'+o[0]+'"'+(last&&String(last.d)===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></div><div class="fld"><label>Đánh giá lại sau</label><select id="adrInt"><option value="5"'+(adrIntv===5?' selected':'')+'>5 phút (RCUK)</option><option value="3"'+(adrIntv===3?' selected':'')+'>3 phút (TT51 tối thiểu)</option></select></div></div>'+
 '<button class="bigred" data-act="adrlog">'+ic('i-plus')+'GHI NHẬN MŨI TIÊM</button>'+
 '<div class="tmr-s"><div><span>Số mũi</span><b>'+n+'</b></div><div><span>Tổng liều</span><b>'+fmt(tot,2)+' mg</b></div><div><span>Mũi gần nhất</span><b>'+(last?new Date(last.t).toLocaleTimeString('vi-VN'):'—')+'</b></div><div><span>Đánh giá lại</span><b id="adrCd">—</b></div></div>'+
 (n>=2?'<div class="note t-dang">'+ic('i-alert','sm')+'<span><b>Đã '+n+' mũi.</b> Còn rối loạn hô hấp/tuần hoàn → <button class="lnkb" data-act="view" data-id="t:refr">PHẢN VỆ KHÁNG TRỊ</button></span></div>':'')+
 (n?'<ol class="tmr-l">'+adrLog.map(x=>'<li>'+new Date(x.t).toLocaleTimeString('vi-VN')+' – '+fmt(x.d,2)+' mg tiêm bắp</li>').join('')+'</ol><div class="hrow"><button class="ibtn" data-act="adrundo">'+ic('i-back','sm')+'Xóa mũi cuối</button><button class="ibtn" data-act="adrreset">'+ic('i-reset','sm')+'Đặt lại</button></div>':'');tickTimer();}
function tickTimer(){const e=document.getElementById('adrCd');if(!e||!adrLog.length)return;const rem=adrLog[adrLog.length-1].t+adrIntv*60000-Date.now();
 if(rem<=0){e.textContent='ĐẾN GIỜ';e.parentNode.classList.add('due');}else{const s=Math.ceil(rem/1000);e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');e.parentNode.classList.remove('due');}}
let bgLog=[],bgIntv=15;
function renderBG(){const el=document.getElementById('bgT');if(!el)return;const last=bgLog[bgLog.length-1];
 el.innerHTML='<div class="sec-t">'+ic('i-clock')+'Nhắc kiểm tra đường huyết <small>bộ đếm hỗ trợ – không phải y lệnh</small></div><div class="tmr-g"><div class="fld"><label>Glucose vừa đo (mmol/L)</label><input id="bgVal" type="number" inputmode="decimal" min="0.5" max="60" step="0.1"></div><div class="fld"><label>Kiểm tra lại sau</label><select id="bgInt">'+[[15,'15 phút (sau mỗi lần điều trị)'],[30,'30 phút'],[60,'1 giờ'],[120,'2 giờ (theo dõi tái phát)']].map(o=>'<option value="'+o[0]+'"'+(bgIntv===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></div></div>'+
 '<button class="bigred" data-act="bglog">'+ic('i-plus')+'GHI NHẬN & HẸN GIỜ</button><div class="tmr-s"><div><span>Lần đo</span><b>'+bgLog.length+'</b></div><div><span>Gần nhất</span><b>'+(last?fmt(last.v,1)+' mmol/L':'—')+'</b></div><div><span>Kiểm tra lại</span><b id="bgCd">—</b></div></div>'+
 (last&&last.v<3.9?'<div class="note t-dang">'+ic('i-alert','sm')+'<span><b>Glucose < 3,9 mmol/L.</b> Điều trị lại 15–20 g glucose'+(bgLog.filter(x=>x.v<3.9).length>=3?'; đã ≥ 3 lần → chuyển glucose TM/tìm nguyên nhân':'')+'.</span></div>':last?'<div class="note t-prio">'+ic('i-check','sm')+'<span>Glucose ≥ 3,9: cho ăn bữa có carbohydrat chậm; tiếp tục theo dõi tái phát (sulfonylurê ≥ 24 giờ).</span></div>':'')+
 (bgLog.length?'<ol class="tmr-l">'+bgLog.map(x=>'<li>'+new Date(x.t).toLocaleTimeString('vi-VN')+' – '+fmt(x.v,1)+' mmol/L</li>').join('')+'</ol><div class="hrow"><button class="ibtn" data-act="bgundo">'+ic('i-back','sm')+'Xóa lần cuối</button><button class="ibtn" data-act="bgreset">'+ic('i-reset','sm')+'Đặt lại</button></div>':'');tickBG();}
function tickBG(){const e=document.getElementById('bgCd');if(!e||!bgLog.length)return;const rem=bgLog[bgLog.length-1].t+bgLog[bgLog.length-1].i*60000-Date.now();
 if(rem<=0){e.textContent='ĐẾN GIỜ';e.parentNode.classList.add('due');}else{const s=Math.ceil(rem/1000);e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');e.parentNode.classList.remove('due');}}
setInterval(()=>{tickTimer();tickBG();},1000);
function viewTab(d,k){if(!d.tabs&&k==='detail'&&d.lecQA&&WIDGETS[d.lecQA])return WIDGETS[d.lecQA].html();const tb=(d.tabs||[]).find(t=>t[0]===k);if(!tb)return viewRegs(d,'all');const o=tb[4];let h='';
 if(o.widget==='adrTimer')h+=timerHTML();if(o.widget==='bgTimer')h+='<div class="card tmr" id="bgT"></div>';if(o.widget&&WIDGETS[o.widget])h+=WIDGETS[o.widget].html();
 if(o.regs)h+=o.regs.map(id=>d.regs.find(r=>r.id===id)).filter(Boolean).map(r=>regHTML(r,d)).join('');
 if(o.calcs)h+=o.calcs.map((id,i)=>calcHTML(id,i===0)).join('');
 if(o.flow&&d.flow)h+='<div class="card" style="margin-top:12px"><div class="sec-t">'+ic('i-flow')+'Sơ đồ quyết định</div>'+viewFlow(d)+'</div>';
 if(o.cats){const act=activeRegs(d),hit=r=>r.cat.some(c=>o.cats.includes(c)),list=act.filter(hit),other=d.regs.filter(r=>hit(r)&&!list.includes(r));
  h+=list.map(r=>regHTML(r,d)).join('')||'<p class="empty">'+(S().size?'Chưa có phác đồ khớp với tình trạng đã chọn – chọn tình trạng ở trên.':'Chưa nhập tình trạng lâm sàng nên chưa hiển thị phác đồ của mục này.')+'</p>';
  if(other.length)h+='<details class="calc"><summary>'+ic('i-layers','sm')+'Phác đồ khác trong mục này ('+other.length+') – chọn tình trạng tương ứng để áp dụng</summary><div style="padding:12px">'+other.map(r=>regHTML(r,d,1)).join('')+'</div></details>';}
 const V={rel:viewRel,grade:viewGrade,regsall:d=>viewRegs(d,'all'),calc:viewCalc,ov:viewOv,fu:viewFU,drugs:viewDrugs,renal:viewRenal,refs:viewRefs,ci:viewCI,admit:viewAdmit,hep:viewHep,special:viewSpecial};if(o.view&&V[o.view])h+=V[o.view](d);return h;}

/* ---------- màn hình chính ---------- */
function renderPlanned(it){const g=G(it.g),ready=ALL.filter(x=>x.g===it.g&&DB[x.id]);
 return'<section class="card hero"><span class="gb">'+ic(g.ic,'sm')+esc(g.name)+'</span><h1>'+esc(it.name)+'</h1><p>Bài này chưa được biên soạn và đối chiếu nguồn, nên chưa đưa vào phần điều trị – không hiển thị phác đồ khi chưa có căn cứ kiểm chứng.</p><div class="hrow"><span class="meta">'+ic('i-book','sm')+'Nguồn dự kiến: '+esc(it.src||'—')+'</span></div></section>'+
 (ready.length?'<section class="card"><div class="sec-t">'+ic('i-check')+'Bài đã sẵn sàng trong nhóm</div><div class="chips">'+ready.map(x=>'<button class="chip" data-act="open" data-id="'+x.id+'">'+esc(x.name)+'</button>').join('')+'</div></section>':'');}
function creditHTML(){return'<footer class="credit">'+CREDITS.map(c=>'<div><b>'+esc(c)+'</b></div>').join('')+'<div>Phân hệ Điều trị Nội tổng hợp · Phiên bản '+APPVER+'</div></footer>';}
function renderMain(){setAccent(groupOf(cur));const it=ALL.find(x=>x.id===cur);
 if(!DB[cur]){$('#main').innerHTML=renderPlanned(it)+creditHTML();return;}
 const d=DB[cur],g=G(d.g),set=S(),fav=store.fav.includes(cur),nrv=d.regs.filter(r=>r.rv).length;
 let h='<section class="card hero"><div class="hh"><div><h1>'+esc(d.name)+'</h1><div class="hsub"><button data-act="group" data-id="'+g.id+'">'+esc(g.name)+'</button>'+(subOf(cur)?'<span>›</span><span>'+esc(subOf(cur))+'</span>':'')+'</div></div><button class="bmk'+(fav?' on':'')+'" data-act="fav" aria-pressed="'+fav+'" aria-label="'+(fav?'Bỏ yêu thích':'Lưu vào yêu thích')+'" title="Yêu thích">'+ic('i-bmk')+'</button></div>'+
  (d.tabs?navHTML(d)+relToggle(d):'')+'<hr class="hsep"><p class="sum">'+esc(d.summary)+'</p><div class="hrow">'+
  '<div class="seg" role="group" aria-label="Chế độ đọc"><button class="'+(store.mode==='quick'?'on':'')+'" data-act="mode" data-id="quick">Đọc nhanh</button><button class="'+(store.mode==='deep'?'on':'')+'" data-act="mode" data-id="deep">Chuyên sâu</button></div>'+
  (navStack.length?'<button class="ibtn" data-act="back">'+ic('i-back','sm')+'Quay lại</button>':'')+
  '<button class="ibtn" data-act="copy">'+ic('i-copy','sm')+'Sao chép</button><button class="ibtn" data-act="print">'+ic('i-print','sm')+'In</button></div>'+
  '<div class="hrow"><span class="meta">'+ic('i-clock','sm')+'Kiểm tra cập nhật: '+(d.checked||CHECKED)+'</span><button class="meta lnkb" data-act="view" data-id="refs">'+ic('i-book','sm')+d.refs.length+' nguồn guideline</button>'+(nrv?'<span class="meta" style="color:var(--caut)">'+ic('i-alert','sm')+nrv+' phác đồ chờ kiểm duyệt</span>':'')+'</div></section>';
 const planV=d.planTab&&view==='t:'+d.planTab;const selL=d.states.filter(s=>set.has(s.id)),col=stCol&&selL.length>0;if(!planV){
 h+='<section class="card stc'+(col?' col':'')+'"><div class="sec-t">'+ic('i-target')+'Tình trạng lâm sàng'+(col?'':' <small>chọn nhiều mục; mục "chọn 1" tự loại trừ nhau</small>')+'<span class="sp">'+(selL.length?'<button class="ibtn" data-act="stcol" aria-expanded="'+!col+'">'+ic('i-chev','sm')+(col?'Chỉnh':'Thu gọn')+'</button>':'')+'<button class="ibtn" data-act="reset">'+ic('i-reset','sm')+'Đặt lại</button></span></div>';
 if(col)h+='<div class="stsum">'+selL.map(s=>'<span class="tagx'+(s.t==='dang'||s.t==='caut'?' t-'+s.t:'')+'">'+(s.t==='dang'?'! ':'')+esc(s.l)+'</span>').join('')+'</div>';
 const grs=[];let cg=null;for(const s of d.states){const lb=s.xl||s.gl;if(lb||!cg){cg={l:lb||'Tình trạng',items:[]};grs.push(cg);}cg.items.push(s);}
 if(!col)for(const gr of grs)h+='<div class="cgrp"><span>'+esc(gr.l)+'</span><div class="chips">'+gr.items.map(s=>'<button class="chip'+(s.x?' rad':'')+(s.t?' t-'+s.t:'')+(set.has(s.id)?' on':'')+'" data-act="st" data-id="'+s.id+'" aria-pressed="'+set.has(s.id)+'"><span class="bx"></span>'+esc(s.l)+'</button>').join('')+'</div></div>';
 for(const n of needs(d))h+='<div class="need">'+ic('i-alert')+'<div><b>Cần bổ sung thông tin</b><p>'+esc(n.m)+'</p>'+(n.ask?'<div class="chips">'+n.ask.map(id=>{const s=stDef(d,id);return s?'<button class="chip'+(s.x?' rad':'')+'" data-act="st" data-id="'+id+'"><span class="bx"></span>'+esc(s.l)+'</button>':''}).join('')+'</div>':'')+'</div></div>';
 h+='</section>';}h+=(d.tabs?'':qaHTML(d))+'<div class="vhead">'+viewBar(d)+'</div>';
 const V={drugs:viewDrugs,ci:viewCI,renal:viewRenal,hep:viewHep,admit:viewAdmit,fu:viewFU,flow:viewFlow,ov:viewOv,diff:viewDiff,special:viewSpecial,calc:viewCalc,refs:viewRefs};
 h+='<div class="view" id="view">'+(view.startsWith('t:')?viewTab(d,view.slice(2)):V[view]?V[view](d):viewRegs(d,view))+'</div>';
 h+='<div class="disc">'+ic('i-info','sm')+'<span>Công cụ hỗ trợ quyết định cho bác sĩ, không phải đơn thuốc tự động. Bác sĩ kiểm tra và lựa chọn trước khi sử dụng; đối chiếu tờ hướng dẫn, danh mục thuốc và quy trình bệnh viện. Mục "Chờ kiểm duyệt" chưa được xác thực đầy đủ. Không nhập thông tin định danh người bệnh.</span></div>'+creditHTML();
 $('#main').innerHTML=h;
 document.querySelectorAll('#view details.calc[open]').forEach(runCalc);renderTimer();renderBG();for(const w of Object.values(WIDGETS))w.after&&w.after();
 if(hlDrug){const e=document.getElementById('dg-'+hlDrug);if(e)setTimeout(()=>e.scrollIntoView({behavior:'smooth',block:'center'}),60);}}

/* ---------- panel hỗ trợ quyết định ---------- */
function renderRP(){const rp=$('#rp');if(!DB[cur]){rp.innerHTML=RPT()+'<div class="card"><h3>'+ic('i-info')+'Hỗ trợ quyết định</h3><p class="empty">Chọn một bài đã sẵn sàng.</p></div>'+RPR;return;}
 const d=DB[cur],set=S(),a=activeRegs(d),u=x=>[...new Set(x)];
 if(d.planTab&&view==='t:'+d.planTab){const cl=(d.calcs||[]).filter(c=>CALCS[c]);rp.innerHTML=RPT()+'<div class="card"><h3>'+ic('i-target')+'Hỗ trợ quyết định</h3><p class="empty">Phác đồ được lập ở cột giữa theo thông số bệnh nhân đã nhập. Không hiển thị phác đồ mặc định khi chưa đủ dữ liệu.</p></div>'+(cl.length?'<div class="card"><h3>'+ic('i-calc')+'Công cụ tính của bài</h3><div class="rpcalc">'+cl.map(c=>'<button data-act="rpcalc" data-id="'+c+'">'+esc(CALCS[c].name)+'</button>').join('')+'</div></div>':'')+RPR;return;}
 const pri=a.filter(r=>['prio','spec','dang'].includes(r.t)).flatMap(r=>{const out=[];for(const it of r.lines||[]){if(it.or)out.push({or:it.or});else out.push(it);}return out;});
 const li=l=>{const x=DRUG[l.d]||{n:l.d};return'<li><button class="lnk" data-act="gotodrug" data-id="'+esc(l.d)+'">'+esc(x.n)+'</button> – '+esc(l.dose)+' · '+esc(l.freq)+'</li>';};
 let pl='';const seen=new Set();for(const it of pri){if(it.or){const nm=it.or.map(o=>Array.isArray(o)?o.map(x=>(DRUG[x.d]||{}).n).join(' + '):(DRUG[o.d]||{}).n).join(' / ');if(!seen.has(nm)){seen.add(nm);pl+='<li><b>Chọn 1:</b> '+esc(nm)+'</li>';}}else if(!seen.has(it.d+it.dose)){seen.add(it.d+it.dose);pl+=li(it);}}
 const bx=(t,ti,i,l)=>l?'<div class="rbox t-'+t+'"><h5>'+ic(i,'sm')+ti+'</h5><ul>'+l+'</ul></div>':'';const L=arr=>arr.length?arr.map(x=>'<li>'+esc(x)+'</li>').join(''):'';
 let h='<div class="card"><h3>'+ic('i-target')+'Hỗ trợ quyết định</h3>'+(set.size?'<div class="sel-sum">'+[...set].map(id=>'<span>'+esc((stDef(d,id)||{}).l||id)+'</span>').join('')+'</div>':'<p class="empty">Chưa chọn tình trạng – đang hiển thị phác đồ mặc định.</p>')+'</div><div class="card">';
 const nd=needs(d);if(nd.length)h+=bx('caut','Cần bổ sung','i-alert',L(nd.map(n=>n.m)));
 h+=bx('prio','Thuốc ưu tiên','i-pill',pl)+bx('dang','Cảnh báo','i-alert',L(u(a.flatMap(r=>r.warn||[]))))+bx('dang','Cần tránh','i-ban',L(u(a.flatMap(r=>r.avoid||[]))))+bx('mon','Theo dõi','i-pulse',L(u(a.flatMap(r=>r.mon||[]))))+bx('mon','Đánh giá lại','i-clock',L(u(a.map(r=>r.reval).filter(Boolean))))+bx('caut','Chuyển tuyến / hội chẩn','i-send',L(u(a.flatMap(r=>r.refer||[]))));
 const cl=(d.calcs||[]).filter(c=>CALCS[c]);if(cl.length)h+='</div><div class="card"><h3>'+ic('i-calc')+'Công cụ tính của bài</h3><div class="rpcalc">'+cl.map(c=>'<button data-act="rpcalc" data-id="'+c+'">'+esc(CALCS[c].name)+'</button>').join('');
 rp.innerHTML=RPT()+h+'</div>'+RPR;}
const RPT=()=>'<button class="rptgl" data-act="rpt" title="Thu gọn cột phải (phím ])">'+ic('i-chev','sm')+'Thu gọn cột phải</button>';
const RPR='<button class="rprail" data-act="rpt" title="Mở cột hỗ trợ (phím ])" aria-label="Mở cột hỗ trợ quyết định">'+ic('i-target','sm')+'<span>Hỗ trợ quyết định</span></button>';
const FSL=['Nhỏ','Tiêu chuẩn','Lớn','Rất lớn'];
function fsApply(){const f=store.fs==null?1:store.fs;document.documentElement.dataset.fs=f;document.querySelectorAll('.fsz button').forEach(b=>{b.disabled=(+b.dataset.id<0&&f<=0)||(+b.dataset.id>0&&f>=3);});}
function fsStep(k){store.fs=Math.max(0,Math.min(3,(store.fs==null?1:store.fs)+k));save();fsApply();toast('Cỡ chữ: '+FSL[store.fs]);}
function rpApply(){document.body.classList.toggle('rpoff',!!store.rpoff);}
function rpCalc(id){const d=DB[cur];if(!d)return;const t=(d.tabs||[]).find(t=>t[4]&&t[4].calcs&&t[4].calcs.includes(id))||(d.tabs||[]).find(t=>t[4]&&t[4].view==='calc');openDisease(cur,{view:t?'t:'+t[0]:'calc'});setTimeout(()=>{const el=document.querySelector('#main details.calc[data-calc="'+id+'"]');if(el){el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'});}},80);}
function render(){renderGBar();renderSide();renderMain();renderRP();}

/* ---------- sao chép & in ---------- */
function regText(r){let t='== '+r.title+(r.rv?' [CHỜ KIỂM DUYỆT]':'')+' ==\n';if(r.ind)t+=r.ind+'\n';if(r.lines&&r.lines.length)t+=linesText(r.lines)+'\n';if(r.acts)t+=r.acts.map(a=>'• '+a).join('\n')+'\n';if(r.avoid)t+='Tránh: '+r.avoid.join('; ')+'\n';if(r.stop)t+='Giảm liều/ngừng: '+r.stop.join('; ')+'\n';if(r.reval)t+='Đánh giá lại: '+r.reval+'\n';if(r.src)t+='Nguồn: '+r.src.filter(k=>REFS[k]).map(k=>REFS[k].org+' '+REFS[k].y).join('; ')+'\n';return t;}
function protocolText(){const d=DB[cur],set=S();let t='PHÁC ĐỒ: '+d.name.toUpperCase()+'\nNgày tra cứu: '+new Date().toLocaleDateString('vi-VN')+'\nTình trạng: '+([...set].map(id=>(stDef(d,id)||{}).l).join('; ')||'(mặc định)')+'\n\n'+activeRegs(d).map(regText).join('\n');
 return t+'\nCông cụ hỗ trợ quyết định – bác sĩ kiểm tra trước khi sử dụng.\n'+CREDITS.join('\n');}
function copyText(t,msg){const done=()=>toast(msg||'Đã sao chép.');const fb=()=>{try{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();if(ok)done();else showText(t);}catch(e){showText(t);}};
 try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb();}catch(e){fb();}}
function showText(t){$('#mbox').innerHTML='<div class="mh"><h2>Sao chép thủ công</h2><button class="ibtn" data-act="mclose">Đóng</button></div><p class="empty">Trình duyệt chặn sao chép tự động. Chọn toàn bộ (Ctrl/⌘ + A) rồi sao chép.</p><textarea readonly>'+esc(t)+'</textarea>';$('#modal').classList.add('on');}
function printHTML(){const d=DB[cur],set=S();let h='<h1>'+esc(d.name)+'</h1><div class="pn">Ngày in: '+new Date().toLocaleDateString('vi-VN')+' · Tình trạng: '+esc([...set].map(id=>(stDef(d,id)||{}).l).join('; ')||'mặc định')+'</div>';
 for(const r of activeRegs(d)){h+='<h2>'+esc(r.title)+(r.rv?' [CHỜ KIỂM DUYỆT]':'')+'</h2>'+(r.ind?'<p>'+esc(r.ind)+'</p>':'');
  if(r.lines&&r.lines.length){h+='<table><tr><th>Thuốc</th><th>Liều</th><th>Đường</th><th>Số lần</th><th>Thời gian</th></tr>';for(const it of r.lines){const row=(x,m)=>'<tr><td>'+(m?'<i>'+m+'</i> ':'')+esc((DRUG[x.d]||{}).n)+'</td><td>'+esc(x.dose)+'</td><td>'+esc(x.route)+'</td><td>'+esc(x.freq)+'</td><td>'+esc(x.dur)+'</td></tr>';
   if(it.or){h+='<tr><td colspan="5"><b>Chọn MỘT:</b></td></tr>';it.or.forEach((o,i)=>{if(Array.isArray(o))o.forEach((x,j)=>h+=row(x,j?'+':(i?'HOẶC':'')));else h+=row(o,i?'HOẶC':'');});}else h+=row(it,'');}h+='</table>';}
  if(r.acts)h+='<ul>'+r.acts.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul>';if(r.avoid)h+='<p><b>Tránh:</b> '+esc(r.avoid.join('; '))+'</p>';}
 h+='<h2>Tài liệu tham khảo</h2><ol>'+d.refs.map(k=>REFS[k]?'<li>'+esc(REFS[k].t)+(REFS[k].url?' – '+esc(REFS[k].url):'')+'</li>':'').join('')+'</ol><p class="pn">Công cụ hỗ trợ quyết định – bác sĩ kiểm tra trước khi sử dụng.</p><p class="pn" style="text-align:center"><b>'+CREDITS.map(esc).join('<br>')+'</b></p>';return h;}
function doPrint(){const h=printHTML();$('#printArea').innerHTML=h;$('#mbox').innerHTML='<div class="mh"><h2>Bản in</h2><button class="ibtn" data-act="doprint">'+ic('i-print','sm')+'In</button><button class="ibtn" data-act="mclose">Đóng</button></div><p class="empty">Nếu hộp thoại in không mở (khung xem chặn lệnh in), dùng Ctrl/⌘ + P hoặc mở tệp HTML trực tiếp.</p><div class="card" style="margin-top:10px">'+h+'</div>';$('#modal').classList.add('on');}

/* ---------- tìm kiếm ---------- */
const DRUG_IN={};for(const d of Object.values(DB))for(const k of drugKeys(d.regs))(DRUG_IN[k]=DRUG_IN[k]||[]).push(d.id);
function searchIdx(q){const n=norm(q).trim();if(!n)return[];const out=[];
 for(const it of ALL){const d=DB[it.id],hay=norm(it.name+' '+(d?d.keys:'')+' '+G(it.g).name);if(hay.includes(n))out[norm(it.name).includes(n)?'unshift':'push']({k:'d',id:it.id,l:it.name,s:DB[it.id]||ALIAS[it.id]?G(it.g).name:'Đang xây dựng',c:G(it.g).c});}
 for(const [k,x] of Object.entries(DRUG))if(DRUG_IN[k]&&norm(x.n+' '+(x.cls||'')).includes(n))for(const id of DRUG_IN[k].slice(0,3))out.push({k:'g',id,dk:k,l:x.n,s:'Thuốc · '+DB[id].name,c:G(DB[id].g).c});
 return out.slice(0,16);}
let sItems=[],sK=0;
function renderSearch(){const q=$('#q').value,b=$('#sres');sItems=searchIdx(q);sK=0;if(!q.trim()){b.classList.remove('on');return;}
 b.innerHTML=sItems.length?sItems.map((r,i)=>'<button class="'+(i===0?'k':'')+'" data-act="sgo" data-i="'+i+'"><span style="width:9px;height:9px;border-radius:50%;background:'+r.c+';flex:none"></span>'+(r.k==='g'?ic('i-pill','sm'):'')+esc(r.l)+'<em>'+esc(r.s)+'</em></button>').join(''):'<p class="empty" style="padding:10px">Không tìm thấy.</p>';b.classList.add('on');}
function sGo(i){const r=sItems[i];if(!r)return;$('#q').value='';$('#sres').classList.remove('on');if(r.k==='g')openDisease(r.id,{view:'drugs',drug:r.dk});else openDisease(r.id);}
function openTools(){$('#mbox').innerHTML='<div class="mh"><h2>Công cụ tính</h2><button class="ibtn" data-act="mclose">Đóng</button></div>'+Object.keys(CALCS).map(id=>calcHTML(id,false)).join('');$('#modal').classList.add('on');}

/* ---------- sự kiện ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='open')openDisease(id,{view:b.dataset.view||undefined});
 else if(a==='ccopy'){const el=b.closest('details.calc');if(el&&el._copy)copyText(el._copy,'Đã sao chép lý do chỉ định (chỉ từ dữ liệu đã nhập).');}
 else if(a.startsWith('w:')){const j=a.indexOf(':',2),w=a.slice(2,j),x=a.slice(j+1);if(WIDGETS[w])WIDGETS[w].act(x,b);}
 else if(a==='relt'){relOpen=!relOpen;render();}
 else if(a==='stcol'){stCol=!stCol;render();}
 else if(a==='sopen'){document.body.classList.remove('compact');setTimeout(()=>$('#q').focus(),30);}
 else if(a==='tsub')spToggle(b,'s',id);
 else if(a==='favx'){store.fav=store.fav.includes(id)?store.fav.filter(x=>x!==id):[id,...store.fav];save();if(id===cur)render();else renderSide();toast(store.fav.includes(id)?'Đã thêm vào Yêu thích.':'Đã bỏ khỏi Yêu thích.');}
 else if(a==='spv'){spView=id;renderSide();}
 else if(a==='spall')spAll();
 else if(a==='fs')fsStep(+id);
 else if(a==='rpt'){store.rpoff=!store.rpoff;save();rpApply();}
 else if(a==='rpcalc')rpCalc(id);
 else if(a==='install'){if(window._bip){window._bip.prompt();window._bip.userChoice.finally(()=>{window._bip=null;$('#instBtn').hidden=true;});}}
 else if(a==='pin'){store.pin=store.pin===false;save();spPinApply();renderSide();$('#side').classList.remove('on');$('#scrim').classList.remove('on');toast(store.pin?'Đã ghim menu bên trái.':'Đã bỏ ghim – mở menu bằng nút ☰.');}
 else if(a==='sqx'){const i=$('#sq');i.value='';spFilter();i.focus();}
 else if(a==='group'){const f=ALL.find(x=>x.g===id&&DB[x.id])||ALL.find(x=>x.g===id);openGroups.add(id);openDisease(f.id);}
 else if(a==='tgl')spToggle(b,'g',id);
 else if(a==='st')toggleSt(id);
 else if(a==='reset'){sel[cur]=new Set();flows[cur]=null;toast('Đã đặt lại lựa chọn.');render();}
 else if(a==='view'){view=id;hlDrug=null;renderMain();jumpTo('#vbar');}
 else if(a==='tonav')jumpTo('#nav');
 else if(a==='tostate'){stCol=false;renderMain();jumpTo('.stc');}
 else if(a==='qx'){store.qx=store.qx===0?1:0;save();renderMain();}
 else if(a==='mode'){store.mode=id;save();renderMain();}
 else if(a==='gotodrug'){view='drugs';hlDrug=id;renderMain();}
 else if(a==='ref'){view='refs';renderMain();setTimeout(()=>{const el=document.getElementById('ref-'+id);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.style.background='var(--acc-bg)';}},60);}
 else if(a==='rcopy'){const r=DB[cur].regs.find(x=>x.id===id);copyText(DB[cur].name+'\n'+regText(r)+'\n'+CREDITS.join('\n'),'Đã sao chép phác đồ.');}
 else if(a==='dcopy'){const x=DRUG[id];copyText(x.n+' ('+x.f+')\nLiều: '+x.titr+'\nTối đa: '+(x.max||'—')+'\nThận: '+x.renal+'\nGan: '+x.hep+'\nCCĐ: '+x.ci,'Đã sao chép thuốc.');}
 else if(a==='copydrugs'){const ks=drugKeys(activeRegs(DB[cur]));copyText('THUỐC – '+DB[cur].name+'\n'+ks.map(k=>'• '+DRUG[k].n+': '+DRUG[k].titr).join('\n')+'\n'+CREDITS.join('\n'),'Đã sao chép.');}
 else if(a==='copy')copyText(protocolText(),'Đã sao chép toàn bộ phác đồ.');
 else if(a==='print')doPrint();
 else if(a==='doprint'){try{window.print();}catch(err){toast('Dùng Ctrl/⌘ + P.');}}
 else if(a==='fav'){store.fav=store.fav.includes(cur)?store.fav.filter(x=>x!==cur):[cur,...store.fav];save();render();}
 else if(a==='back'){const p=navStack.pop();if(p)openDisease(p.id||p,{back:1,view:p.view,y:p.y});}
 else if(a==='fopt'){const i=+b.dataset.i;flows[cur]=flows[cur].slice(0,i+1).concat(b.dataset.n);renderMain();const el=document.getElementById('fn-'+(i+1));if(el)el.scrollIntoView({behavior:'smooth',block:'nearest'});}
 else if(a==='fjump'){const el=document.getElementById('fn-'+b.dataset.i);if(el)el.scrollIntoView({behavior:'smooth',block:'center'});}
 else if(a==='freset'){flows[cur]=null;renderMain();}
 else if(a==='fapply'){const d=DB[cur],set=S(),n=[];for(const s of new Set(flows[cur].flatMap(x=>d.flow.n[x].set||[])))addSt(d,set,s,n);view='all';toast('Đã áp dụng lựa chọn từ sơ đồ.');render();}
 else if(a==='preset'){const c=CALCS[b.dataset.c],p=c.presets[+b.dataset.i],cc=p.c[+b.dataset.j],el=b.closest('details.calc');el._preset=p;
  const set=(k,v)=>{const inp=el.querySelector('[name="'+k+'"]');if(inp)inp.value=v;};if(b.dataset.c==='adr'){set('amp',cc[0]);set('vol',cc[1]);if(!el.querySelector('[name=dose]').value)set('dose','0.1');}else{set('amt',cc[0]);set('vol',cc[1]);set('u',p.u);set('du',p.du);set('dose',p.dose);}runCalc(el);toast(p.n+': '+cc[2]+(p.note?' – '+p.note:''));}
 else if(a==='pm'){const el=b.closest('details.calc'),inp=el.querySelector('[name="'+b.dataset.k+'"]');const v=Math.max(0.01,Math.round(((Number(inp.value)||0)+Number(b.dataset.d))*100)/100);inp.value=v;runCalc(el);}
 else if(a==='adrlog'){const d=Number($('#adrDose').value);adrLog.push({t:Date.now(),d});adrIntv=Number($('#adrInt').value);renderTimer();}
 else if(a==='adrundo'){adrLog.pop();renderTimer();}
 else if(a==='adrreset'){adrLog=[];renderTimer();}
 else if(a==='bglog'){const v=Number($('#bgVal').value);if(!$('#bgVal').value||!(v>=0.5&&v<=60)){toast('Nhập glucose hợp lệ 0,5–60 mmol/L');return;}bgIntv=Number($('#bgInt').value);bgLog.push({t:Date.now(),v,i:bgIntv});renderBG();}
 else if(a==='bgundo'){bgLog.pop();renderBG();}
 else if(a==='bgreset'){bgLog=[];renderBG();}
 else if(a==='tools')openTools();
 else if(a==='mclose')$('#modal').classList.remove('on');
 else if(a==='theme'){const r=document.documentElement,dk=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=dk?'light':'dark';store.theme=r.dataset.theme;save();}
 else if(a==='menu'){const on=$('#side').classList.toggle('on');$('#scrim').classList.toggle('on',on);if(on)requestAnimationFrame(spScrollCur);}
 else if(a==='sgo')sGo(+b.dataset.i);
});
document.addEventListener('input',e=>{const c=e.target.closest('details.calc');if(c)runCalc(c);if(e.target.id==='q')renderSearch();if(e.target.id==='sq')spFilter();});
document.addEventListener('change',e=>{const c=e.target.closest('details.calc');if(c)runCalc(c);});
document.addEventListener('toggle',e=>{if(e.target.matches&&e.target.matches('details.calc')&&e.target.open)runCalc(e.target);},true);
$('#q').addEventListener('keydown',e=>{const bs=[...document.querySelectorAll('#sres button')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!bs.length)return;sK=(sK+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((x,i)=>x.classList.toggle('k',i===sK));}else if(e.key==='Enter'){e.preventDefault();sGo(sK);}else if(e.key==='Escape')$('#sres').classList.remove('on');});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))$('#sres').classList.remove('on');},true);
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')$('#modal').classList.remove('on');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#modal').classList.remove('on');$('#side').classList.remove('on');$('#scrim').classList.remove('on');}const ae=document.activeElement,typing=ae&&/INPUT|SELECT|TEXTAREA/.test(ae.tagName);if(!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(e.key===']'&&innerWidth>=1200){store.rpoff=!store.rpoff;save();rpApply();return;}if(e.key==='['&&innerWidth>900){store.pin=store.pin===false;save();spPinApply();renderSide();return;}if(e.key==='='||e.key==='+'){fsStep(1);return;}if(e.key==='-'){fsStep(-1);return;}}if(e.key==='/'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();$('#q').focus();}});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&h!==cur&&(ALL.some(x=>x.id===h)||ALIAS[h]))openDisease(h);});
if(store.theme)document.documentElement.dataset.theme=store.theme;
{const h=(location.hash||'').slice(1);openDisease(ALL.some(x=>x.id===h)||ALIAS[h]?h:(store.hist[0]&&ALL.some(x=>x.id===store.hist[0])?store.hist[0]:'pud'));navStack=[];render();}

/* v2.6: thu gọn header khi cuộn, đo chiều cao header cho phần dính */
(()=>{let ly=0;const top=document.querySelector('.top'),setH=()=>{const r=document.documentElement.style,g=document.getElementById('gbar');r.setProperty('--toph',top.offsetHeight+'px');r.setProperty('--gbh',(g&&getComputedStyle(g).position==='sticky'?g.offsetHeight:0)+'px');};setH();
 if(window.ResizeObserver){const ro=new ResizeObserver(setH);ro.observe(top);const g=document.getElementById('gbar');if(g)ro.observe(g);}
 let lock=0;const setC=on=>{if(document.body.classList.contains('compact')===on)return;document.body.classList.toggle('compact',on);lock=Date.now()+400;};
 window.addEventListener('scroll',()=>{const y=window.scrollY;if(Date.now()<lock||(document.activeElement&&document.activeElement.id==='q')){ly=y;return;}if(y>160&&y>ly+6)setC(true);else if(y<ly-40||y<40)setC(false);ly=y;},{passive:true});})();

spPinApply();fsApply();rpApply();
/* v2.7.1: PWA – cài ứng dụng, dùng khi không có mạng */
if('serviceWorker' in navigator&&location.protocol==='https:'&&/github\.io$/.test(location.hostname))window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window._bip=e;$('#instBtn').hidden=false;});
window.addEventListener('appinstalled',()=>{$('#instBtn').hidden=true;toast('Đã cài ứng dụng Nội tổng hợp.');});
