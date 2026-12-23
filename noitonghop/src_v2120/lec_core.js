/* ===================== v2.12.0 – BÀI GIẢNG "ĐIỀU TRỊ CHI TIẾT" TƯƠNG TÁC (Nội tổng hợp) =====================
   Khung: TRA CỨU NHANH KHI TRỰC + 13 mục accordion + sơ đồ quyết định tương tác + ca lâm sàng + bảng thuốc theo bệnh cảnh.
   Mỗi bài có mã ổn định (id bệnh trong D), dữ liệu riêng; không dùng dữ liệu bài khác làm dự phòng.
   Trạng thái: "Bản dự thảo – Chờ thẩm định chuyên môn". Tác giả: ThS. BS. Thái Trần Phúc Thiện. */
const LEC={},LECD={};
(()=>{
const I=(id,c='')=>'<svg class="i '+c+'"><use href="#'+id+'"/></svg>';
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
/* ---------- helper biên soạn (dùng trong các file nội dung) ---------- */
const H={
 /* bảng: hàng đầu tiêu đề; trên màn hình nhỏ chuyển thành thẻ */
 tb(head,rows,cap){return(cap?'<div class="ltcap">'+cap+'</div>':'')+(head.length>=3?'<div class="lswipe">Vuốt ngang trong bảng để xem đủ cột →</div>':'')+'<div class="mtw"><table class="mt lt'+(head.length<3?' lt2':'')+'"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td data-l="'+esc(String(head[i]).replace(/<[^>]+>/g,''))+'">'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';},
 ul(a){return'<ul class="lul">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';},
 ol(a){return'<ol class="lul">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';},
 h(t){return'<div class="lh">'+t+'</div>';},
 p(t){return'<p>'+t+'</p>';},
 box(tone,t){return'<div class="note t-'+tone+'">'+I(tone==='dang'?'i-alert':'i-info','sm')+'<span>'+t+'</span></div>';},
 /* trích dẫn ngay cạnh khuyến cáo: mã tài liệu trong REFS + mục */
 s(k,sec){const r=REFS[k];return'<sup class="lsrc" title="'+esc(r?r.t:k)+'">['+esc(r?(r.org+' '+r.y):k)+(sec?', '+esc(sec):'')+']</sup>';},
 /* tên hoạt chất → mở bảng thuốc theo bệnh cảnh */
 d(key,label){return'<button class="ldrug" data-lecdrug="'+key+'">'+(label||((resolve(key)||{}).n)||key)+'</button>';},
 go(n,label){return'<button class="lgo" data-lecgo="'+n+'">'+(label||'→ mục '+String(n).padStart(2,'0'))+'</button>';},
 /* mở công cụ tính có sẵn trong bài (tab CÔNG CỤ TÍNH) */
 c(id,label){(LEC._cq||(LEC._cq=[])).push(id);return'<button class="lgo" data-leccalc="'+id+'">'+I('i-calc','sm')+(label||id)+'</button>';},
 /* chuyển sang tab khác của cùng bài */
 tab(t,label){return'<button class="lgo" data-lectab="'+t+'">'+label+'</button>';}
};
LEC.H=H;
/* nhập thuốc từ DRUG chung với bối cảnh của bài: G(k,ctx,ind,{...}) */
LEC.G=(k,ctx,ind,x)=>Object.assign({dr:k,ctx:'Bối cảnh: '+ctx,ind,wt:'Liều cố định – không tính theo cân nặng'},x||{});
const SECT=['Phát hiện và nhận diện bệnh','Tiếp cận bệnh nhân trên lâm sàng','Chỉ định cận lâm sàng và diễn giải kết quả','Tiêu chuẩn chẩn đoán và chẩn đoán phân biệt','Phân tầng nguy cơ và mức độ nặng','Điều trị và xử trí ban đầu','Điều trị theo thể bệnh, nguyên nhân và biến chứng','Liều thuốc và cách sử dụng','Không đáp ứng, kháng trị và tái phát','Theo dõi, ra viện và tái khám','Sơ đồ tiếp cận chẩn đoán – điều trị tương tác','Ca lâm sàng minh họa và clinical pearls','Tài liệu tham khảo và trạng thái thẩm định'];
LEC.SECT=SECT;
/* ---------- bảng thuốc ---------- */
const DF=[['n','1. Tên hoạt chất'],['cls','2. Nhóm thuốc'],['mech','3. Cơ chế tác dụng'],['form','4. Dạng bào chế'],['str','5. Hàm lượng'],['ind','6. Chỉ định (bệnh cảnh này)'],['ci','7. Chống chỉ định'],['start','8. Liều khởi đầu'],['load','9. Liều nạp'],['maint','10. Liều duy trì'],['max','11. Liều tối đa'],['route','12. Đường dùng'],['interval','13. Khoảng cách liều'],['dur','14. Thời gian điều trị'],['mix','15. Cách pha'],['conc','16. Nồng độ sau pha'],['rate','17. Tốc độ truyền'],['renal','18. Chức năng thận (ổn định)'],['aki','18b. AKI đang diễn tiến'],['hd','20a. Lọc máu ngắt quãng'],['crrt','20b. Lọc máu liên tục'],['hep','19. Chức năng gan'],['ae','21. Tác dụng không mong muốn'],['ia','22. Tương tác quan trọng'],['lab','23. Xét nghiệm theo dõi'],['reduce','24. Khi nào giảm liều'],['stop','25. Khi nào ngừng'],['resume','26. Khi nào dùng lại'],['wt','Cân nặng dùng để tính'],['note','Ghi chú']];
const DOSEF=['start','load','maint','max','interval','dur','mix','conc','rate'];
/* nhập dữ liệu liều đã kiểm định từ module CKD/AKI (RENALX.RXD) hoặc DRUG chung – bối cảnh bài ghi đè */
function resolve(key){const x=LECD[key];if(!x)return null;let base={};
 if(x.rx&&typeof RENALX!=='undefined'&&RENALX.RXD[x.rx]){const o=RENALX.drugObj({d:x.rx},Object.assign({eg:null,ge:()=>null,dial:null},x.rxc||{}));base={n:o.n,cls:o.cls,str:o.str,start:o.start,maint:o.maint,max:o.max,route:o.route,interval:o.freq,dur:o.dur,mix:o.mix,rate:o.rate,renal:o.renal,hd:o.hd,crrt:o.pd?'Lọc màng bụng: '+o.pd:null,ci:o.ci,ia:o.ia,ae:o.ae,stop:o.stop,lab:o.lab,note:o.mon,src:o.src};}
 else if(x.dr&&typeof DRUG!=='undefined'&&DRUG[x.dr]){const o=DRUG[x.dr];base={n:o.n,cls:o.cls,form:o.f,maint:o.titr,max:o.max,renal:o.renal,hep:o.hep,ci:o.ci,ia:o.ix,ae:o.ae,rate:o.rate};}
 const r=Object.assign({},base);for(const k in x)if(x[k]!=null&&k!=='src'&&k!=='rx'&&k!=='dr'&&k!=='rxc')r[k]=x[k];r.src=[...new Set([...(x.src||[]),...(base.src||[])])];if(x.dr&&!x.src)r.src.push('DRUG DB của ứng dụng (mục LIỀU THUỐC)');return r;}
LEC.resolve=resolve;
function drugHTML(key){const x=resolve(key);if(!x)return'<p>Không tìm thấy thuốc mã <b>'+esc(key)+'</b> – không hiển thị thuốc thay thế.</p>';
 const blocked=x.ok===false;let h='<div class="ldh"><b>'+x.n+'</b><small>'+(x.ctx||'')+'</small></div>';
 if(blocked)h+=H.box('dang','<b>CHỜ XÁC MINH – CHẶN SỬ DỤNG LÂM SÀNG phần liều</b>: chưa đối chiếu được nguồn chính thức cho liều trong bệnh cảnh này. Không dùng các ô liều bên dưới để kê đơn.');
 h+='<dl class="ldl">'+DF.map(([k,l])=>{let v=x[k];if(v==null||v==='')return'';if(blocked&&DOSEF.includes(k))v='— (chờ xác minh)';return'<dt>'+l+'</dt><dd>'+v+'</dd>';}).join('')+'</dl>';
 h+='<div class="lsrcl"><b>27. Nguồn xác minh</b>: '+(x.src||[]).map(k=>REFS[k]?esc(REFS[k].t):esc(k)).join(' · ')+(x.off?'<br><b>Ngoài chỉ định được phê duyệt</b>: '+x.off:'')+'</div>';
 return h;}
LEC.drugHTML=drugHTML;
function openDrug(key){let ov=document.getElementById('lecOv');if(!ov){ov=document.createElement('div');ov.id='lecOv';ov.className='lecov';document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-lecclose]'))closeDrug();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on'))closeDrug();});}
 ov._y=window.scrollY;ov.innerHTML='<div class="lecpn" role="dialog" aria-modal="true" aria-label="Thông tin thuốc"><div class="lecph"><span>BẢNG THÔNG TIN THUỐC</span><button class="ibtn" data-lecclose="1">Đóng ✕</button></div><div class="lecpb">'+drugHTML(key)+'</div></div>';ov.classList.add('on');document.body.classList.add('lecnos');}
function closeDrug(){const ov=document.getElementById('lecOv');if(!ov)return;ov.classList.remove('on');document.body.classList.remove('lecnos');const y=ov._y;if(y!=null)window.scrollTo(0,y);}
LEC.openDrug=openDrug;LEC.closeDrug=closeDrug;
/* ---------- sơ đồ quyết định ---------- */
const TS={};/* trạng thái theo bài: lịch sử nút */
function treeHTML(id){const L=LEC[id],T=L.tree;if(!T)return'';const st=TS[id]||(TS[id]={path:[T.start],open:false});const cur=st.path[st.path.length-1];const n=T.n[cur];
 if(!n)return H.box('dang','Lỗi sơ đồ: không có nút '+esc(cur));
 let h='<div class="ltree" data-tree="'+id+'"><div class="ltp">'+st.path.map((p,i)=>'<span>'+(i+1)+'. '+(T.n[p].short||(T.n[p].q?T.n[p].q.slice(0,38)+'…':T.n[p].dx||p))+'</span>').join(' › ')+'</div>';
 if(n.q){h+='<div class="ltq"><b>Câu hỏi:</b> '+n.q+'</div>';
  h+='<div class="ltb"><button class="chip" data-tact="'+id+'|y">Có</button><button class="chip" data-tact="'+id+'|n">Không</button><button class="chip" data-tact="'+id+'|u">Chưa đủ dữ kiện</button></div>';
  if(n.info)h+='<details class="pdd"><summary>Giải thích</summary><div>'+n.info+'</div></details>';}
 else{h+='<div class="ltend"><div><b>Hướng chẩn đoán:</b> '+n.dx+'</div><div><b>Việc cần làm tiếp:</b> '+n.next+'</div><div><b>Điều trị cần cân nhắc:</b> '+n.tx+'</div><div><b>Đánh giá lại:</b> '+n.re+'</div><div><b>Chuyển mức chăm sóc khi:</b> '+n.esc+'</div></div>';}
 h+='<div class="ltb">'+(n.sec?H.go(n.sec,'Đến mục điều trị tương ứng'):'')+(n.drugs||[]).map(k=>H.d(k)).join('')+'</div>';
 h+='<div class="ltb"><button class="ibtn" data-tact="'+id+'|back"'+(st.path.length<2?' disabled':'')+'>← Quay lại</button><button class="ibtn" data-tact="'+id+'|reset">Làm lại từ đầu</button></div>';
 h+='<p class="lnote">Sơ đồ hỗ trợ tư duy – không tự phát sinh y lệnh.</p></div>';return h;}
function treeAct(id,a){const T=LEC[id].tree,st=TS[id];const cur=st.path[st.path.length-1],n=T.n[cur];
 if(a==='back'){if(st.path.length>1)st.path.pop();}else if(a==='reset'){st.path=[T.start];}
 else{const nx=n[a];if(nx&&T.n[nx])st.path.push(nx);}}
/* ---------- ca lâm sàng tiết lộ từng bước ---------- */
const CS={};
function caseHTML(id,ci){const c=LEC[id].cases[ci],k=id+':'+ci,st=CS[k]||(CS[k]={step:0,pick:{},ans:{}});let h='<div class="lcase"><div class="lch">Ca '+(ci+1)+' – '+c.title+'</div>';
 c.steps.forEach((s,si)=>{if(si>st.step)return;h+='<div class="lcs"><div class="lcst">'+s.h+'</div><div>'+s.t+'</div>';
  if(s.ask){h+='<div class="lcq"><b>'+s.ask.q+'</b>'+s.ask.o.map((o,oi)=>'<button class="chip'+(st.pick[si]===oi?' on':'')+'" data-cact="'+k+'|pick|'+si+'|'+oi+'">'+o[0]+'</button>').join('')+'</div>';
   if(st.pick[si]!=null&&!st.ans[si])h+='<button class="ibtn" data-cact="'+k+'|ans|'+si+'">Xem đáp án và giải thích</button>';
   if(st.ans[si])h+='<div class="lcans">'+s.ask.o.map((o,oi)=>'<div class="'+(o[1]?'ok':'no')+'">'+(o[1]?'✓ ':'✗ ')+'<b>'+o[0]+'</b> – '+o[2]+'</div>').join('')+(s.ask.why?'<div class="lcwhy">'+s.ask.why+'</div>':'')+'</div>';}
  h+='</div>';});
 const needAns=c.steps[st.step]&&c.steps[st.step].ask&&!st.ans[st.step];
 if(st.step<c.steps.length-1)h+='<button class="ibtn" data-cact="'+k+'|next"'+(needAns?' disabled title="Chọn và xem đáp án trước"':'')+'>Dữ kiện tiếp theo ▸</button>';
 h+=' <button class="ibtn" data-cact="'+k+'|reset">Làm lại ca</button></div>';return h;}
function caseAct(k,a,si,oi){const st=CS[k];const [id,ci]=k.split(':');const c=LEC[id].cases[+ci];
 if(a==='pick')st.pick[si]=+oi;else if(a==='ans')st.ans[si]=true;else if(a==='next'){if(st.step<c.steps.length-1)st.step++;}else if(a==='reset')CS[k]={step:0,pick:{},ans:{}};}
/* ---------- khung bài giảng ---------- */
const POS=id=>'nth_lec_'+id;
const loadPos=id=>{try{return JSON.parse(localStorage.getItem(POS(id))||'{}')}catch(e){return{}}};
const savePos=(id,o)=>{try{localStorage.setItem(POS(id),JSON.stringify(o))}catch(e){}};
function render(id){const L=LEC[id];if(!L)return H.box('dang','Chưa có bài giảng chi tiết cho mã bệnh <b>'+esc(id)+'</b> – không hiển thị nội dung bài khác.');
 const pos=loadPos(id),open=new Set(pos.open||[]);
 let h='<div class="lec2" data-lecid="'+id+'"><div class="lstat">'+I('i-info','sm')+'<span><b>Bản dự thảo – Chờ thẩm định chuyên môn.</b> Chưa được bác sĩ chuyên khoa và dược lâm sàng duyệt; không dùng thay y lệnh. Cập nhật: '+L.upd+'.</span></div>'+(pos.y>400?'<button class="ibtn lres" data-lecresume="1">'+I('i-bmk','sm')+'Tiếp tục đọc từ vị trí lần trước</button>':'');
 const q=L.quick;h+='<div class="lquick"><div class="lqh">'+I('i-amb')+' TRA CỨU NHANH KHI TRỰC – '+L.title+'</div><div class="lqg">';
 for(const [k,t,tone] of (q.order||[['alarm','Dấu hiệu báo động','dang'],['now','Việc cần làm ngay','dang'],['labs','Xét nghiệm ưu tiên','caut'],['tx','Điều trị ban đầu','prio'],['avoid','Sai lầm cần tránh','caut'],['call','Gọi hỗ trợ / hội chẩn','mon'],['icu','Chuyển hồi sức tích cực','dang']]))if(q[k])h+='<div class="lqc t-'+tone+'"><div class="lqt">'+t+'</div>'+H.ul(q[k])+'</div>';
 h+='</div></div>';
 h+='<div class="lec">'+SECT.map((t,i)=>{const n=i+1;const body=n===11?(L.treeIntro||'')+'<div class="ltreew" id="lt_'+id+'">'+treeHTML(id)+'</div>':n===12?L.cases.map((c,ci)=>'<div id="lc_'+id+'_'+ci+'">'+caseHTML(id,ci)+'</div>').join('')+H.h('Clinical pearls')+H.ul(L.pearls):n===13?refHTML(L):(L.s[n]||H.box('caut','Mục đang biên soạn.'));
  return'<details class="lecs" data-n="'+n+'"'+(open.has(n)?' open':'')+'><summary><span class="lecn">'+String(n).padStart(2,'0')+'</span><span class="lect">'+t+'</span></summary><div class="lecb">'+body+'</div></details>';}).join('')+'</div></div>';
 return h;}
function refHTML(L){return H.tb(['Tài liệu','Hội/tổ chức','Năm','Mục/bảng dùng','DOI/đường dẫn','Ngày kiểm tra','Trạng thái'],L.refs.map(r=>{const R=REFS[r[0]]||{t:r[0]};return[esc(R.t),esc(R.org||''),esc(R.y||''),r[1],R.url?'<a href="'+R.url+'" target="_blank" rel="noopener">'+esc(R.url.replace(/^https?:\/\//,'').slice(0,46))+'</a>':'—',r[2]||L.upd,r[3]||(({ok:'Đã đối chiếu nội dung đã dùng; chờ thẩm định chuyên môn',part:'Mới đối chiếu một phần; chờ thẩm định',abs:'Mới đọc bản tóm tắt; chưa đối chiếu toàn văn',chk:'CHƯA đối chiếu toàn văn – chờ kiểm duyệt',exist:'CHƯA đối chiếu – mới xác nhận có văn bản'})[R.v]||'CHƯA đối chiếu – chờ kiểm duyệt')];}))+H.box('caut','<b>Trạng thái thẩm định chuyên môn:</b> Bản dự thảo – Chờ thẩm định chuyên môn (chưa có người duyệt, chưa có ngày duyệt). Liều thuốc có nhãn "chờ xác minh" bị chặn sử dụng lâm sàng.')+(L.pending&&L.pending.length?H.h('Danh sách chờ xác minh')+H.ul(L.pending):'');}
LEC.render=render;
/* ---------- gắn sự kiện (một lần, ủy quyền) ---------- */
let bound=false;
function bind(){if(bound)return;bound=true;
 document.addEventListener('click',e=>{const t=e.target;
  const dr=t.closest('[data-lecdrug]');if(dr){e.preventDefault();openDrug(dr.dataset.lecdrug);return;}
  const go=t.closest('[data-lecgo]');if(go){const w=go.closest('.lec2');if(!w)return;const d=w.querySelector('details.lecs[data-n="'+go.dataset.lecgo+'"]');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'});}return;}
  const lc=t.closest('[data-leccalc]');if(lc){e.preventDefault();if(typeof rpCalc==='function')rpCalc(lc.dataset.leccalc);return;}
  const lt=t.closest('[data-lectab]');if(lt){e.preventDefault();if(typeof openDisease==='function'&&typeof cur!=='undefined')openDisease(cur,{view:'t:'+lt.dataset.lectab});return;}
  const rs=t.closest('[data-lecresume]');if(rs){const w=rs.closest('.lec2');const p=loadPos(w.dataset.lecid);if(p.y)window.scrollTo({top:p.y,behavior:'smooth'});return;}
  const ta=t.closest('[data-tact]');if(ta){const [id,a]=ta.dataset.tact.split('|');treeAct(id,a);const box=document.getElementById('lt_'+id);if(box)box.innerHTML=treeHTML(id);return;}
  const ca=t.closest('[data-cact]');if(ca){const [k,a,si,oi]=ca.dataset.cact.split('|');caseAct(k,a,si,oi);const [id,ci]=k.split(':');const box=document.getElementById('lc_'+id+'_'+ci);if(box)box.innerHTML=caseHTML(id,+ci);return;}
 },true);
 document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches||!d.matches('details.lecs'))return;const w=d.closest('.lec2');if(!w)return;const id=w.dataset.lecid;const open=[...w.querySelectorAll('details.lecs[open]')].map(x=>+x.dataset.n);const p=loadPos(id);p.open=open;savePos(id,p);},true);
 let tmr;window.addEventListener('scroll',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{const w=document.querySelector('.lec2');if(!w||document.body.classList.contains('lecnos'))return;const p=loadPos(w.dataset.lecid);p.y=window.scrollY;savePos(w.dataset.lecid,p);},250);},{passive:true});}
LEC.bind=bind;
/* ---------- đăng ký vào bài: tab "ĐIỀU TRỊ CHI TIẾT" mới, giữ tab cũ thành "PHÁC ĐỒ TÓM TẮT" ---------- */
LEC.register=function(id){const d=D[id];if(!d||!LEC[id])return false;const W='lec_'+id;
 /* ca 1 bước có câu hỏi → tách thành bệnh cảnh + câu hỏi để tiết lộ từng bước */
 (LEC[id].cases||[]).forEach(c=>{if(c.steps.length===1&&c.steps[0].ask){const st=c.steps[0];c.steps=[{h:st.h,t:st.t},{h:'Câu hỏi',t:'',ask:st.ask}];}});
 if(LEC._cq&&LEC._cq.length){d.calcs=[...new Set([...(d.calcs||[]),...LEC._cq])];LEC._cq=[];}
 EXTW[W]={html:()=>'<div class="card pw lecw" id="lecW_'+id+'">'+render(id)+'</div>',after(){if(!document.getElementById('lecW_'+id))return;bind();},act(){}};
 if(!d.tabs){d.lecQA=W;return true;} /* bài dạng nút chức năng (không tab): thêm nút ĐIỀU TRỊ CHI TIẾT */
 d.tabs=d.tabs.map(t=>t.slice()); /* bản sao riêng: một số bài dùng chung mảng tab (hap/mdrp) */
 const i=d.tabs.findIndex(t=>t[0]==='detail');
 if(i>=0){const old=d.tabs[i];if(!d.tabs.some(t=>t[0]==='detail0'))d.tabs.splice(i+1,0,['detail0','PHÁC ĐỒ TÓM TẮT',old[2],old[3],old[4]]);d.tabs[i]=['detail','ĐIỀU TRỊ CHI TIẾT','i-book','prio',{widget:W}];}
 else d.tabs.splice(Math.min(2,d.tabs.length),0,['detail','ĐIỀU TRỊ CHI TIẾT','i-book','prio',{widget:W}]);
 return true;};
})();
