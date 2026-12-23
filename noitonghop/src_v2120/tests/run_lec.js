/* Kiểm thử bài giảng ĐIỀU TRỊ CHI TIẾT v2.12.0 – ánh xạ, thuốc theo bối cảnh, HRS-AKI, cảnh báo dịch */
const fs=require('fs'),vm=require('vm');
const sb={console,localStorage:{getItem:()=>null,setItem(){}}};vm.createContext(sb);
vm.runInContext(fs.readFileSync('/tmp/data.js','utf8')+';globalThis.__={LEC,LECD,D,REFS,EXTW,DRUG};globalThis.__ALIAS=ALIAS;',sb);
const {LEC,LECD,D,REFS,EXTW}=sb.__;
let pass=0,fail=0;const F=[];const ok=(c,m)=>{if(c)pass++;else{fail++;F.push(m);}};
const IDS=['nephrotic','aki','ckd','cirr','ap','gib','pud','hp','gastritis','hbvhcv','he','asc','chole','cholang','diar','acidbase','sepsis','anaph','dka','hhs','hypog','hyperk','hypona','cap','hap','mdrp','copd','asthma','pleff','gerd','hypok','hypernat','t2d','dengue','ssti','mdrbsi'];
const PFX={nephrotic:['np_'],aki:['aki_','hrs_'],ckd:['ckd_'],cirr:['cirr_','hrs_'],ap:['ap_'],gib:['gib_'],pud:['pud_'],hp:['hp_'],gastritis:['ga_'],hbvhcv:['hv_'],he:['he_'],asc:['as_','hrs_'],chole:['ch_'],cholang:['cg_'],diar:['di_'],acidbase:['ab_'],sepsis:['sp_'],anaph:['an_'],dka:['dk_'],hhs:['hh_'],hypog:['hg_'],hyperk:['hk_'],hypona:['hn_'],cap:['cp_'],hap:['hap_'],mdrp:['md_'],copd:['co_'],asthma:['ah_'],pleff:['pl_'],gerd:['gr_'],hypok:['hk2_'],hypernat:['hna_'],t2d:['t2_'],dengue:['dg_'],ssti:['ss_'],mdrbsi:['mb_']};
const html={};
for(const id of IDS){
 ok(LEC[id],id+': có dữ liệu bài');
 const t=D[id].tabs;
 if(!t){ok(D[id].lecQA==='lec_'+id,id+': bài dạng nút – thêm nút ĐIỀU TRỊ CHI TIẾT');ok(D[id].regs&&D[id].regs.length,id+': giữ phác đồ cũ');}
 else{const tb=t.find(x=>x[0]==='detail');
 ok(tb&&tb[1]==='ĐIỀU TRỊ CHI TIẾT'&&tb[4].widget==='lec_'+id,id+': tab detail → widget lec_'+id);
 ok(t.some(x=>x[0]==='detail0'&&x[4].view==='regsall')||t.length>=6,id+': giữ các tab cũ');}
 ok(EXTW['lec_'+id],id+': widget đăng ký');
 const h=LEC.render(id);html[id]=h;
 ok(h.includes('data-lecid="'+id+'"'),id+': render đúng mã bài');
 ok(!/undefined|NaN|\[object/.test(h),id+': không có undefined/NaN trong nội dung');
 ok(h.indexOf('lquick')<h.indexOf('class="lec"'),id+': TRA CỨU NHANH đứng trước accordion');
 ok((h.match(/<details class="lecs"/g)||[]).length===13,id+': đủ 13 mục');
 ok(h.includes('Bản dự thảo – Chờ thẩm định chuyên môn'),id+': nhãn dự thảo');
 for(let n=1;n<=10;n++)ok(LEC[id].s[n]&&LEC[id].s[n].length>400,id+': mục '+n+' có nội dung sâu');
 ok(LEC[id].cases.length>=2,id+': ≥ 2 ca lâm sàng');
 ok(LEC[id].pearls.length>=3&&LEC[id].pearls.length<=5,id+': 3–5 pearls');
 ok(LEC[id].cases.some(c=>c.steps.some(st=>st.ask)),id+': ca có câu hỏi chọn trước đáp án');
 ok(LEC[id].cases.every(c=>c.steps.length>=2),id+': mọi ca tiết lộ ≥ 2 bước');
 // drug keys used in this lecture belong to its own prefix
 const keys=[...h.matchAll(/data-lecdrug="([^"]+)"/g)].map(m=>m[1]);
 ok(keys.length>=6,id+': có liên kết thuốc');
 for(const k of new Set(keys)){ok(LECD[k],id+': thuốc '+k+' tồn tại');ok(PFX[id].some(p=>k.startsWith(p)),id+': thuốc '+k+' đúng bối cảnh bài');
  const r=LEC.resolve(k);ok(r&&r.n,id+': '+k+' có tên');ok(r.src&&r.src.length,id+': '+k+' có nguồn');ok(r.ctx,id+': '+k+' có bối cảnh');
  const dh=LEC.drugHTML(k);ok(!/undefined|NaN/.test(dh),id+': bảng '+k+' không undefined');if(LECD[k].ok===false){ok(dh.includes('CHỜ XÁC MINH – CHẶN'),id+': '+k+' bị chặn');ok(!/<dt>8\. Liều khởi đầu<\/dt><dd>(?!— \(chờ)/.test(dh),id+': '+k+' không lộ liều');}
  else ok(r.start||r.maint,id+': '+k+' có liều');
  ok(r.wt!==undefined||LECD[k].ok===false,id+': '+k+' nêu cân nặng dùng tính');}
 // tree integrity
 const T=LEC[id].tree;ok(T.n[T.start],id+': nút gốc');
 for(const [nk,n] of Object.entries(T.n)){if(n.q){for(const a of ['y','n','u'])if(n[a])ok(T.n[n[a]],id+': nút '+nk+'.'+a+' → '+n[a]);ok(n.y&&n.n,id+': nút '+nk+' có Có/Không');}
  else{for(const f of ['dx','next','tx','re','esc'])ok(n[f],id+': kết '+nk+' có '+f);(n.drugs||[]).forEach(k=>ok(LECD[k]&&PFX[id].some(p=>k.startsWith(p)),id+': kết '+nk+' thuốc '+k));}}
 // all leaf reachable
 const seen=new Set();const st=[T.start];while(st.length){const x=st.pop();if(seen.has(x))continue;seen.add(x);const n=T.n[x];for(const a of ['y','n','u'])if(n[a])st.push(n[a]);}
 ok(seen.size===Object.keys(T.n).length,id+': mọi nút sơ đồ đi tới được');
 // refs
 for(const r of LEC[id].refs)ok(REFS[r[0]],id+': tài liệu '+r[0]+' có trong REFS');
 const srcs=[...h.matchAll(/class="lsrc" title="([^"]*)"/g)];ok(srcs.length>=5,id+': trích nguồn cạnh khuyến cáo');
 ok(!/\[[a-z_0-9]+(, [^\]]*)?\]<\/sup>/.test(h.replace(/\[(KDIGO|ACG|AASLD|ADQI\/ICA|Baveno|BSG|IAP\/APA|Atlanta|NEJM|JAMA|Gut|AGA|Gastroenterology|EASL|Bộ Y tế|UKKA|AASLD\/EASL|RCUK|ESC|ESH|SSC|NICE)[^\]]*\]/g,'')),id+': không có mã nguồn chưa khai báo');
}
// open order mapping AKI→CKD→nephrotic→cirr→ap→AKI then reverse
const order=['aki','ckd','nephrotic','cirr','ap','aki'];
for(const seq of [order,[...order].reverse()]){for(const id of seq){const h=LEC.render(id);ok(h.includes('data-lecid="'+id+'"')&&h===html[id],'Mở theo thứ tự: '+id+' nhất quán');for(const o of IDS)if(o!==id)ok(!h.includes('data-lecid="'+o+'"'),'Mở '+id+' không lẫn bài '+o);}}
ok(LEC.render('khongco').includes('không hiển thị nội dung bài khác'),'Mã bài không tồn tại → không lấy bài khác');
ok(LEC.drugHTML('khongco').includes('không hiển thị thuốc thay thế'),'Thuốc không tồn tại → không thay thế');
// HRS consistency
const hrsBlock=LEC.HRS.crit+LEC.HRS.base+LEC.HRS.tx+LEC.HRS.fu;
ok(LEC.aki.s[7].includes(hrsBlock)&&LEC.cirr.s[7].includes(hrsBlock)&&LEC.asc.s[7].includes(hrsBlock),'HRS-AKI: nội dung giống hệt ở AKI và Xơ gan');
ok(hrsBlock.includes('24 giờ')&&!/48 giờ albumin bắt buộc/.test(hrsBlock),'HRS-AKI theo ADQI-ICA 2024 (24 giờ)');
for(const k of ['hrs_alb_vol','hrs_alb','hrs_terli','hrs_norepi'])ok(html.aki.includes(k)&&html.cirr.includes(k),'HRS-AKI: thuốc '+k+' dùng chung');
ok(LEC.resolve('hrs_terli').start!==LEC.resolve('cirr_terli_vb').start,'Terlipressin: liều HRS khác liều xuất huyết');
// albumin by context
const alb={cirr_alb_lvp:/6–8 g/,cirr_alb_sbp:/1,5 g\/kg/,hrs_alb_vol:/1–1,5 g\/kg/,hrs_alb:/20–40 g/};
for(const [k,re] of Object.entries(alb))ok(re.test(LEC.resolve(k).start),'Albumin '+k+' đúng liều bối cảnh');
ok(LECD.np_alb.ok===false&&/KHÔNG cùng chỉ định với xơ gan/.test(LECD.np_alb.ctx),'Albumin thận hư: bối cảnh riêng, chặn liều');
const albCtx=['cirr_alb_lvp','cirr_alb_sbp','hrs_alb_vol','hrs_alb','np_alb'].map(k=>LEC.resolve(k).ctx);ok(new Set(albCtx).size===5,'Albumin: 5 bối cảnh khác nhau');
// AP fluid warning
ok(html.ap.includes('lfluidwarn')&&/suy tim/.test(LEC.FW_AP)&&/bệnh thận mạn/.test(LEC.FW_AP),'Viêm tụy: cảnh báo dịch suy tim/bệnh thận mạn');
ok(LEC.ap.s[6].includes('lfluidwarn'),'Viêm tụy: cảnh báo dịch nằm ngay mục điều trị ban đầu');
ok(/1,5 mL\/kg\/giờ/.test(LEC.resolve('ap_lr').maint)&&/10 mL\/kg/.test(LEC.resolve('ap_lr').load),'Viêm tụy: liều Ringer lactat ACG/IAP');
// AKI: dialysis not single creatinine; eGFR caveat
ok(/không dựa trên một giá trị creatinin/i.test(LEC.aki.s[6]),'AKI: lọc máu không dựa một giá trị creatinin');
ok(/Không thay CrCl bằng eGFR/.test(LEC.aki.s[8]),'AKI: cảnh báo eGFR ≠ CrCl');
ok(/FENa/.test(LEC.aki.s[3])&&/Hạn chế/.test(LEC.aki.s[3]),'AKI: FENa có giới hạn');
// CKD: CGA, cystatin, KFRE, renoprotective table
ok(/Cystatin C/.test(LEC.ckd.s[3])&&/KFRE/.test(LEC.ckd.s[3]),'CKD: cystatin C, KFRE');
ok(/30%/.test(LEC.ckd.s[6]),'CKD: ngưỡng creatinin 30% sau RAS');
// Nephrotic: MCD/FSGS/MN table, anti-PLA2R, biopsy
ok(/MCD/.test(LEC.nephrotic.s[4])&&/FSGS/.test(LEC.nephrotic.s[4])&&/màng/.test(LEC.nephrotic.s[4])&&/Anti-PLA2R/.test(LEC.nephrotic.s[3]),'Thận hư: bảng MCD/FSGS/màng + anti-PLA2R');
ok(/80 mg/.test(LEC.resolve('np_pred').max)&&/120 mg/.test(LEC.resolve('np_pred').max),'Thận hư: liều tối đa prednison');
// Cirrhosis: scores, SAAG, separate complication branches
ok(/MELD 3.0/.test(LEC.cirr.s[4])&&/Child-Pugh/.test(LEC.cirr.s[4])&&/SAAG/.test(LEC.cirr.s[3]),'Xơ gan: Child-Pugh, MELD 3.0, SAAG');
for(const b of ['A. Cổ trướng','B. Viêm phúc mạc','C. Xuất huyết','D. Bệnh não gan','E. AKI và HRS-AKI','F. Bảng chỉ định albumin'])ok(LEC.cirr.s[7].includes(b),'Xơ gan: nhánh '+b);
// AP
ok(/≥ 2\/3/.test(LEC.ap.s[4])&&/Marshall/.test(LEC.ap.s[5])&&/BISAP/.test(LEC.ap.s[5])&&/WON/.test(LEC.ap.s[7]),'Viêm tụy: tiêu chuẩn, Marshall, BISAP, ổ dịch');
// dose-blocking UI: blocked fields hidden
const blk=Object.keys(LECD).filter(k=>LECD[k].ok===false);ok(blk.length>=5,'Có danh sách thuốc chặn ('+blk.length+')');
/* v2.12.0: bỏ ca/mg/phos, gộp toan – kiềm */
for(const k of ['ca','mg','phos','gn','metacid','metalk','respab'])ok(!D[k],'Đã bỏ D.'+k);
ok(D.acidbase&&D.acidbase.regs.length===14,'Bài gộp giữ đủ 14 phác đồ cũ');
const AL=sb.__ALIAS;ok(AL&&AL.metacid.to==='acidbase'&&AL.respab.to==='acidbase'&&!AL.hyperca,'Đường dẫn cũ chuyển hướng');
for(const k in D){for(const r of (D[k].rel||[]))ok(D[r[0]]||(AL&&AL[r[0]]),'Liên kết '+k+' → '+r[0]+' còn tồn tại');}
console.log('Bài giảng: '+pass+'/'+(pass+fail)+' kiểm tra đạt');if(fail){console.log(F.slice(0,40).join('\n'));process.exit(1);}
