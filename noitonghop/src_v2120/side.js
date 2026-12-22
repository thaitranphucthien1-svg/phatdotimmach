/* ---------- v2.6.3: menu chọn bệnh – Medical Dashboard Premium ---------- */
const SUBIC={'Thực quản – dạ dày – tá tràng':'g-gi','Xuất huyết tiêu hóa':'i-drop','Bệnh gan':'i-flask','Tụy – đường mật':'i-layers','Ruột':'g-gi',
 'Nhiễm trùng hô hấp':'g-id','Bệnh đường thở':'g-resp','Màng phổi':'g-resp','Bệnh lý cầu thận':'g-renal','Rối loạn chức năng thận':'g-renal','Nhiễm khuẩn tiết niệu':'g-id',
 'Rối loạn điện giải':'i-bolt','Rối loạn toan – kiềm':'i-scale','Đái tháo đường':'i-drop','Cấp cứu chuyển hóa':'i-alert','Tuyến giáp':'g-endo',
 'Nhiễm khuẩn toàn thân':'i-pulse','Nhiễm trùng khu trú':'i-target','Bệnh nhiệt đới':'g-id','Huyết học':'i-drop','Cấp cứu – độc chất':'i-shield','Thần kinh':'i-brain'};
/* bệnh cấp cứu: chỉ gắn dấu đỏ nhỏ, không tô cả dòng */
const EMERG=new Set(['gib','cholang','sepsis','mdrbsi','dka','hhs','hypog','storm','hyperk','anaph','tox','stroke','asthma']);
let spView='all',spQ='';
const SPV=[['all','Tất cả'],['freq','Thường xem'],['rec','Gần đây'],['fav','Yêu thích']];
function spState(){if(!store.side||typeof store.side!=='object')store.side={g:{},s:{}};store.side.g=store.side.g||{};store.side.s=store.side.s||{};return store.side;}
function spGOpen(g){const s=spState();return g in s.g?!!s.g[g]:g===groupOf(cur);}
function spSOpen(k){const s=spState();return k in s.s?!!s.s[k]:true;}
function spInit(s){return String(s).split(/[\s–\-(),/]+/).filter(w=>w&&/[a-zA-ZÀ-ỹđĐ]/.test(w[0])).map(w=>norm(w)[0]).join('');}
const spHay=it=>{const d=DB[it.id];return norm(it.name+' '+it.id+' '+(d?(Array.isArray(d.keys)?d.keys.join(' '):d.keys||''):'')+' '+(it.src||''))+' '+spInit(it.name);};
function spRow(it,sub){const on=it.id===cur,fv=store.fav.includes(it.id),em=EMERG.has(it.id),ok=DB[it.id]||ALIAS[it.id];
 return '<li class="sp-li" data-h="'+esc(spHay(it))+'"><div class="sp-row'+(on?' on':'')+'"><button class="sp-r" data-act="open" data-id="'+it.id+'"'+(on?' aria-current="page"':'')+'>'+
  '<span class="sp-t">'+esc(it.name)+(sub||!ok?'<small>'+esc([sub,ok?'':'Đang xây dựng'].filter(Boolean).join(' · '))+'</small>':'')+'</span>'+(em?'<i class="sp-em" title="Bệnh cấp cứu" aria-label="Cấp cứu"></i>':'')+'</button>'+
  '<button class="sp-bm'+(fv?' on':'')+'" data-act="favx" data-id="'+it.id+'" aria-pressed="'+fv+'" aria-label="'+(fv?'Bỏ yêu thích':'Thêm yêu thích')+'">'+ic('i-bmk','sm')+'</button></div></li>';}
function spFlat(ids,empty){const its=[...new Set(ids)].map(id=>ALL.find(x=>x.id===id)).filter(Boolean);
 return its.length?'<ul class="sp-list sp-flat">'+its.map(it=>spRow(it,G(it.g).name)).join('')+'</ul>':'<p class="sp-empty">'+empty+'</p>';}
function spBody(){
 if(spView==='freq')return spFlat(Object.entries(store.cnt).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,12),'Chưa có bài nào được xem nhiều.');
 if(spView==='rec')return spFlat(store.hist.slice(0,10),'Chưa có lịch sử tra cứu.');
 if(spView==='fav')return spFlat(store.fav,'Chưa có bài yêu thích. Chạm biểu tượng dấu trang cạnh tên bệnh để thêm.');
 let h='';for(const g of GROUPS){const list=ALL.filter(x=>x.g===g.id),o=spGOpen(g.id),sub=SUB[g.id]||[],used=new Set();let inner='';
  for(const [lb,ids] of sub){const its=ids.map(i=>list.find(x=>x.id===i)).filter(Boolean);its.forEach(x=>used.add(x.id));if(!its.length)continue;const k=g.id+'|'+lb,so=spSOpen(k)||its.some(x=>x.id===cur);
   inner+='<div class="sp-grp'+(so?' open':'')+'" data-k="'+esc(k)+'"><button class="sp-gh" data-act="tsub" data-id="'+esc(k)+'" aria-expanded="'+so+'">'+ic(SUBIC[lb]||'i-layers','sm')+'<span class="nm">'+esc(lb)+'</span><span class="sp-c">'+its.length+'</span>'+ic('i-chev','sm sp-cv')+'</button>'+
    '<div class="acc"><div class="acc-in"><ul class="sp-list">'+its.map(x=>spRow(x)).join('')+'</ul></div></div></div>';}
  const rest=list.filter(x=>!used.has(x.id));if(rest.length)inner+='<ul class="sp-list">'+rest.map(x=>spRow(x)).join('')+'</ul>';
  h+='<section class="sp-sec'+(o?' open':'')+'" data-g="'+g.id+'"><button class="sp-sh" data-act="tgl" data-id="'+g.id+'" aria-expanded="'+o+'"><span class="sp-ic">'+ic(g.ic)+'</span><span class="nm">'+esc(g.name)+'</span><span class="sp-n">'+list.length+'</span>'+ic('i-chev','sm sp-cv')+'</button>'+
   '<div class="acc"><div class="acc-in">'+inner+'</div></div></section>';}
 return h+'<p class="sp-empty sp-none" hidden>Không tìm thấy bệnh phù hợp. Thử tên tiếng Anh, viết tắt hoặc gõ không dấu.</p>';}
function renderSide(){const el=$('#side'),old=el.querySelector('.sp-body'),st=old?old.scrollTop:0,foc=document.activeElement&&document.activeElement.id==='sq';
 const pin=store.pin!==false;
 el.innerHTML='<div class="sp-head"><div class="sp-top"><span class="sp-lg">'+ic('i-layers')+'</span><b>Danh mục</b><span class="sp-badge" title="Tổng số bài bệnh lý">'+ALL.length+' bệnh</span>'+
  '<button class="sp-ib" data-act="spall" aria-label="Thu gọn / mở rộng tất cả" title="Thu gọn / mở rộng tất cả">'+ic('i-fold','sm')+'</button>'+
  '<button class="sp-ib sp-pin'+(pin?' on':'')+'" data-act="pin" aria-pressed="'+pin+'" aria-label="'+(pin?'Bỏ ghim menu':'Ghim menu bên trái')+'" title="'+(pin?'Bỏ ghim menu':'Ghim menu bên trái')+'">'+ic('i-pin','sm')+'</button>'+
  '<button class="sp-ib sp-x" data-act="menu" aria-label="Đóng menu" title="Đóng menu">'+ic('i-x2','sm')+'</button></div>'+
  '<label class="sp-search">'+ic('i-search','sm')+'<input id="sq" type="search" autocomplete="off" spellcheck="false" placeholder="Tìm tên bệnh, viết tắt…" aria-label="Tìm bệnh: có hoặc không dấu, viết tắt, tên tiếng Anh" value="'+esc(spQ)+'"><button class="sp-qx" data-act="sqx" aria-label="Xóa tìm kiếm"'+(spQ?'':' hidden')+'>'+ic('i-x2','sm')+'</button></label>'+
  '<div class="sp-seg" role="tablist">'+SPV.map(([k,l])=>'<button role="tab" data-act="spv" data-id="'+k+'" aria-selected="'+(spView===k)+'"'+(spView===k?' class="on"':'')+'>'+l+'</button>').join('')+'</div></div>'+
  '<div class="sp-body">'+spBody()+'</div>';
 const b=el.querySelector('.sp-body');if(spQ)spFilter();b.scrollTop=st;
 if(foc){const i=$('#sq');i.focus();i.setSelectionRange(i.value.length,i.value.length);}}
function spFilter(){const el=$('#side'),b=el.querySelector('.sp-body');if(!b)return;const q=$('#sq').value;spQ=q;const x=el.querySelector('.sp-qx');if(x)x.hidden=!q;
 const toks=norm(q).trim().split(/\s+/).filter(Boolean);b.classList.toggle('sp-q',!!toks.length);let n=0;
 b.querySelectorAll('.sp-li').forEach(li=>{const h=li.dataset.h,m=!toks.length||toks.every(t=>h.includes(t));li.hidden=!m;if(m)n++;});
 b.querySelectorAll('.sp-grp,.sp-sec').forEach(s=>{s.hidden=!!toks.length&&!s.querySelector('.sp-li:not([hidden])');});
 const no=b.querySelector('.sp-none');if(no)no.hidden=!(toks.length&&!n);}
/* đóng/mở bằng đổi class – không dựng lại danh sách để hiệu ứng mượt */
function spToggle(btn,kind,k){const box=btn.parentElement,o=!box.classList.contains('open');box.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);spState()[kind][k]=o?1:0;save();}
function spAll(){const b=$('#side .sp-body');if(!b)return;const boxes=[...b.querySelectorAll('.sp-sec,.sp-grp')],o=!boxes.some(x=>x.classList.contains('open'));const s=spState();
 boxes.forEach(x=>{x.classList.toggle('open',o);const btn=x.firstElementChild;btn.setAttribute('aria-expanded',o);if(x.dataset.g)s.g[x.dataset.g]=o?1:0;else s.s[x.dataset.k]=o?1:0;});save();toast(o?'Đã mở rộng tất cả nhóm.':'Đã thu gọn tất cả nhóm.');}
function spPinApply(){document.body.classList.toggle('unpin',store.pin===false);}
function spOpenCur(){const it=ALL.find(x=>x.id===cur);if(!it)return;const s=spState();s.g[it.g]=1;for(const [lb,ids] of (SUB[it.g]||[]))if(ids.includes(cur))s.s[it.g+'|'+lb]=1;}
function spScrollCur(){const b=$('#side .sp-body'),r=b&&b.querySelector('.sp-row.on');if(!r||b.classList.contains('sp-q'))return;const bt=b.getBoundingClientRect(),rt=r.getBoundingClientRect();if(rt.top<bt.top+44||rt.bottom>bt.bottom)b.scrollTop+=rt.top-bt.top-bt.height/3;}
