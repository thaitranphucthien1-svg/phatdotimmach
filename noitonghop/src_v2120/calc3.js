/* Công cụ tính Nội tiết: insulin ngoại trú, DKA/HHS, kali, áp lực thẩm thấu, glucose, Burch–Wartofsky, JTA */
const MG=g=>g*18.016;
Object.assign(CALCS,{
 insdm:{name:'Insulin ngoại trú (bắt đầu và chỉnh liều)',src:'ADA Standards of Care 2026 (Mục 9): khởi đầu nền 10 đơn vị hoặc 0,1–0,2 đơn vị/kg; chỉnh 2 đơn vị mỗi 3 ngày đến glucose đói 4,4–7,2 mmol/L; hạ đường huyết giảm 10–20%. Gợi ý – bác sĩ quyết định.',
  f:[{k:'mode',l:'Tình huống',t:'sel',o:[['','— chọn —'],['1','Bắt đầu insulin nền'],['2','Chỉnh liều insulin nền'],['3','Bắt đầu basal-bolus'],['4','Chuyển nền → trộn sẵn 2 mũi']]},{k:'wt',l:'Cân nặng (kg)',t:'num',min:30,max:250},{k:'risk',l:'Cao tuổi / suy thận / nguy cơ hạ đường huyết',t:'ck'},{k:'dose',l:'Liều insulin nền hiện tại (đơn vị/ngày)',t:'num',min:1,max:300},{k:'fbg',l:'Glucose đói trung bình 3 ngày gần nhất (mmol/L)',t:'num',min:1,max:40},{k:'hypo',l:'Có glucose < 3,9 mmol/L trong tuần',t:'ck'}],req:['mode'],
  run(v){const w=[];
   if(v.mode===1){if(v.wt==null)return{big:'10 đơn vị/ngày',lab:'Insulin nền khởi đầu (không cân nặng)',tone:'prio',txt:'Tiêm cùng giờ mỗi ngày (NPH trước ngủ). Chỉnh 2 đơn vị mỗi 3 ngày.'};
    const lo=v.risk?0.1:0.1,hi=v.risk?0.1:0.2;return{big:fmt(lo*v.wt,0)+(hi>lo?'–'+fmt(hi*v.wt,0):'')+' đơn vị/ngày',lab:'Insulin nền khởi đầu ('+(v.risk?'0,1':'0,1–0,2')+' đơn vị/kg)',tone:'prio',txt:'Hoặc 10 đơn vị/ngày. Giữ metformin ± SGLT2i/GLP-1 RA; giảm/ngừng sulfonylurê. Chỉnh 2 đơn vị mỗi 3 ngày theo glucose đói.',warn:v.risk?['Nguy cơ cao: bắt đầu thấp, đích glucose đói nới (≤ 8,3 mmol/L).']:[]};}
   if(v.mode===2){if(v.dose==null||v.fbg==null)return{miss:[v.dose==null?'dose':'fbg']};
    let nd=v.dose,act,tone='prio';const tgHi=v.risk?8.3:7.2;
    if(v.hypo||v.fbg<4.4){nd=Math.round(v.dose*(v.hypo?0.85:0.9));act='Giảm 10–20% (hạ đường huyết/glucose đói thấp)';tone='dang';}
    else if(v.fbg>tgHi){nd=v.dose+2;act='Tăng 2 đơn vị (đánh giá lại sau 3 ngày)';tone='caut';}else act='Giữ liều – đã đạt mục tiêu';
    if(v.wt!=null&&nd/v.wt>0.5)w.push('Liều nền > 0,5 đơn vị/kg/ngày: nghĩ "quá nền" – thêm GLP-1 RA hoặc insulin bữa ăn thay vì tăng tiếp.');
    return{big:nd+' đơn vị/ngày',lab:act,tone,txt:'Đích glucose đói 4,4–'+fmt(tgHi,1)+' mmol/L. Liều hiện tại '+v.dose+' đơn vị'+(v.wt?(' = '+fmt(v.dose/v.wt,2)+' đơn vị/kg'):'')+'.',warn:w};}
   if(v.mode===3){if(v.wt==null)return{miss:['wt']};const f=v.risk?0.3:0.4,t=f*v.wt,b=t/2,m=t/6;
    return{big:fmt(t,0)+' đơn vị/ngày',lab:'Tổng liều basal-bolus ('+fmt(f,1)+' đơn vị/kg; khoảng 0,3–0,5)',big2:'Nền '+fmt(b,0)+' · mỗi bữa '+fmt(m,0)+' đơn vị',lab2:'Chia 50% nền / 50% chia 3 bữa',tone:'caut',txt:'Chỉnh nền theo glucose đói; chỉnh liều bữa theo glucose trước bữa kế tiếp, 1–2 đơn vị mỗi 3 ngày.',warn:['Ngừng sulfonylurê.']};}
   if(v.mode===4){if(v.dose==null)return{miss:['dose']};const a=Math.round(v.dose*2/3),p=v.dose-a,a2=Math.round(v.dose/2);
    return{big:a+' đơn vị sáng · '+p+' đơn vị tối',lab:'Trộn sẵn 30/70: 2/3 sáng – 1/3 tối',big2:a2+' · '+(v.dose-a2)+' đơn vị',lab2:'Hoặc chia 1/2 – 1/2',tone:'caut',txt:'Tiêm trước ăn sáng và tối (người: 30 phút; analog: 0–10 phút). Chỉnh 1–2 đơn vị (10–15%) mỗi 3–7 ngày: sáng theo glucose trước ăn tối, tối theo glucose đói.',warn:['Ngừng sulfonylurê; bữa ăn phải đều.','Cách chia theo ADA (sơ đồ tăng cường insulin) – chờ kiểm duyệt.']};}}},
 dkalab:{name:'Anion gap – Na hiệu chỉnh – Áp lực thẩm thấu (DKA/HHS)',src:'Anion gap = Na − (Cl + HCO3) (bình thường ≤ 12 khi không tính K). Na hiệu chỉnh: +1,6 mmol/L (Katz) hoặc +2,4 (Hillier) mỗi 5,6 mmol/L glucose trên 5,6. Áp lực thẩm thấu hiệu dụng = 2Na + glucose; toàn phần = 2Na + glucose + ure (mmol/L). Tiêu chuẩn: đồng thuận 2024.',
  f:[{k:'na',l:'Na (mmol/L)',t:'num',min:100,max:190},{k:'cl',l:'Cl (mmol/L)',t:'num',min:60,max:150},{k:'hco3',l:'HCO3 (mmol/L)',t:'num',min:1,max:45},{k:'glu',l:'Glucose (mmol/L)',t:'num',min:1,max:150},{k:'ure',l:'Ure (mmol/L) – tùy chọn',t:'num',min:0.5,max:80},{k:'bhb',l:'β-OHB máu (mmol/L) – tùy chọn',t:'num',min:0,max:15},{k:'ph',l:'pH tĩnh mạch – tùy chọn',t:'num',min:6.5,max:7.7}],req:['na','glu'],
  run(v){const w=[],e=2*v.na+v.glu,ex=(v.glu-5.6)/5.6,c1=v.na+1.6*ex,c2=v.na+2.4*ex;let txt='Na hiệu chỉnh '+fmt(c1,1)+' (hệ số 1,6) – '+fmt(c2,1)+' mmol/L (hệ số 2,4).';
   if(v.cl!=null&&v.hco3!=null){const ag=v.na-v.cl-v.hco3;txt+=' Anion gap '+fmt(ag,0)+(ag>12?' (tăng)':'')+'.';}
   let o={big:fmt(e,0)+' mOsm/kg',lab:'Áp lực thẩm thấu hiệu dụng (2Na + glucose)',tone:e>320?'dang':e>300?'caut':'prio'};
   if(v.ure!=null){o.big2=fmt(e+v.ure,0)+' mOsm/kg';o.lab2='Áp lực thẩm thấu toàn phần (+ ure)';}
   const keto=v.bhb!=null?v.bhb>=3:null,acid=(v.ph!=null&&v.ph<7.3)||(v.hco3!=null&&v.hco3<18),hyper=e>300||(v.ure!=null&&e+v.ure>320);
   if(keto&&acid&&(v.glu>=11.1))w.push('Đủ tiêu chuẩn DKA (glucose ≥ 11,1 + β-OHB ≥ 3,0 + toan).');
   if(keto&&acid&&v.glu<11.1)w.push('Toan ceton với glucose < 11,1: nghĩ DKA BÌNH ĐƯỜNG HUYẾT (SGLT2i, có thai, nhịn đói).');
   if(v.glu>=33.3&&hyper&&keto===false&&!acid)w.push('Phù hợp HHS (glucose ≥ 33,3, tăng áp lực thẩm thấu, không toan ceton).');
   if(v.glu>=33.3&&hyper&&(keto||acid))w.push('Gợi ý HHS PHỐI HỢP DKA.');
   if(v.glu>=33.3&&hyper&&keto===null)w.push('Cần β-OHB/pH để phân biệt HHS với DKA.');
   if(c1>=145)w.push('Na hiệu chỉnh tăng: mất nước tự do nặng – điều chỉnh chậm (Na giảm ≤ 10 mmol/L/24 giờ).');
   o.txt=txt+' Glucose '+fmt(v.glu,1)+' mmol/L = '+fmt(MG(v.glu),0)+' mg/dL.';o.warn=w;return o}},
 dkains:{name:'Insulin truyền TM (DKA/HHS) – bơm tiêm điện',src:'Đồng thuận 2024: DKA 0,1 đơn vị/kg/giờ → 0,05 khi glucose < 13,9 mmol/L (thêm glucose 5–10%); HHS 0,05; HHS + DKA 0,1. Kali < 3,5 mmol/L: chưa truyền insulin.',
  f:[{k:'ty',l:'Tình trạng',t:'sel',o:[['','— chọn —'],['1','DKA'],['2','HHS đơn thuần'],['3','HHS + DKA']]},{k:'wt',l:'Cân nặng (kg)',t:'num',min:30,max:250},{k:'k',l:'Kali máu (mmol/L)',t:'num',min:1.5,max:9},{k:'glu',l:'Glucose hiện tại (mmol/L)',t:'num',min:1,max:150},{k:'conc',l:'Nồng độ pha (đơn vị/mL)',t:'num',min:0.1,max:2,presets:[['1','50 đv/50 mL'],['0.5','25 đv/50 mL']]}],req:['ty','wt','k','glu'],
  run(v){const conc=v.conc||1,w=[];
   if(v.k<3.5)return{big:'CHƯA TRUYỀN INSULIN',lab:'Kali '+fmt(v.k,1)+' < 3,5 mmol/L',tone:'dang',txt:'Bù KCl 10 mmol/giờ, kiểm tra K mỗi giờ; bắt đầu insulin khi K > 3,5 mmol/L.',warn:['Insulin khi hạ kali → nguy cơ loạn nhịp, ngừng tim.']};
   if(v.glu<3.9)return{big:'NGỪNG insulin, xử trí hạ đường huyết',lab:'Glucose '+fmt(v.glu,1)+' mmol/L',tone:'dang',txt:'Truyền glucose, kiểm tra lại sau 15 phút; khởi động lại insulin liều thấp khi glucose > 3,9 nếu còn nhiễm toan.'};
   let r=v.ty===2?0.05:0.1;if(v.glu<13.9)r=0.05;const uh=r*v.wt,ml=uh/conc;
   if(v.glu<13.9)w.push('Glucose < 13,9: đã giảm còn 0,05 đơn vị/kg/giờ – THÊM glucose 5–10%; không ngừng insulin khi còn nhiễm toan.');
   if(v.k<=5)w.push('K '+fmt(v.k,1)+': thêm 20–30 mmol KCl mỗi lít dịch.');else w.push('K > 5,0: chưa bù kali, kiểm tra lại sau 2 giờ.');
   if(v.ty!==1)w.push('HHS: glucose giảm ≤ 5 mmol/L/giờ; áp lực thẩm thấu 3–8 mOsm/kg/giờ.');
   if(v.wt>150)w.push('Cân nặng > 150 kg: kiểm tra lại (nhiều quy trình giới hạn liều tối đa).');
   return{big:fmt(ml,1)+' mL/giờ',lab:'Tốc độ bơm',big2:fmt(uh,1)+' đơn vị/giờ',lab2:fmt(r,2)+' đơn vị/kg/giờ × '+v.wt+' kg',tone:'spec',txt:'Nồng độ '+fmt(conc,2)+' đơn vị/mL. Kiểm tra glucose mỗi giờ.',warn:w}}},
 kdka:{name:'Bù kali trong DKA/HHS',src:'Đồng thuận 2024: K < 3,5 → 10 mmol/giờ, hoãn insulin; K 3,5–5,0 → 20–30 mmol mỗi lít dịch; K > 5,0 → chưa bù. KCl 10%: 1 g/10 mL ≈ 13,4 mmol K.',
  f:[{k:'k',l:'Kali máu (mmol/L)',t:'num',min:1.5,max:9},{k:'vol',l:'Thể tích chai dịch (mL)',t:'num',min:100,max:1000,presets:[['500','500 mL'],['1000','1000 mL']]},{k:'cvc',l:'Có đường truyền trung tâm + monitor',t:'ck'}],req:['k'],
  run(v){const amp=13.4;
   if(v.k>5)return{big:'Chưa bù kali',lab:'K > 5,0 mmol/L',tone:'caut',txt:'Kiểm tra lại K sau 2 giờ (sau khi bắt đầu insulin).'};
   if(v.k<3.5){const w=['Hoãn insulin đến K > 3,5.','Đường ngoại vi: nồng độ ≤ 40 mmol/L, tốc độ ≤ 10 mmol/giờ.'];return{big:'10 mmol/giờ',lab:'K < 3,5 – bù trước, CHƯA insulin',big2:'≈ '+fmt(10/amp*10,1)+' mL KCl 10%/giờ',lab2:'Quy đổi',tone:'dang',txt:'Ví dụ: 20 mmol (≈ 15 mL KCl 10%) trong 500 mL NaCl 0,9% truyền 2 giờ. Kiểm tra K mỗi giờ.',warn:w};}
   const vol=v.vol||1000,lo=20*vol/1000,hi=30*vol/1000,w=[];if(!v.cvc&&hi/vol*1000>40)w.push('Ngoại vi: không vượt 40 mmol/L.');
   return{big:fmt(lo,0)+'–'+fmt(hi,0)+' mmol',lab:'KCl thêm vào chai '+vol+' mL (20–30 mmol/L)',big2:fmt(lo/amp*10,0)+'–'+fmt(hi/amp*10,0)+' mL KCl 10% ('+fmt(lo/amp,1)+'–'+fmt(hi/amp,1)+' ống 10 mL)',lab2:'Quy đổi',tone:'prio',txt:'Mục tiêu K 4–5 mmol/L; kiểm tra K 2 giờ sau insulin rồi mỗi 4 giờ.',warn:w}}},
 osmtrend:{name:'Theo dõi tốc độ giảm (HHS): glucose – Na – áp lực thẩm thấu',src:'JBDS 2022 / đồng thuận 2024: áp lực thẩm thấu giảm 3–8 mOsm/kg/giờ; glucose ≤ 5 mmol/L/giờ (đồng thuận: 5–6,7); Na giảm ≤ 10 mmol/L/24 giờ. Áp lực thẩm thấu = 2Na + glucose + ure.',
  f:[{k:'h',l:'Khoảng thời gian giữa 2 lần đo (giờ)',t:'num',min:0.5,max:24},{k:'na1',l:'Na lần trước',t:'num',min:100,max:190},{k:'g1',l:'Glucose lần trước (mmol/L)',t:'num',min:1,max:150},{k:'u1',l:'Ure lần trước (mmol/L)',t:'num',min:0.5,max:80},{k:'na2',l:'Na hiện tại',t:'num',min:100,max:190},{k:'g2',l:'Glucose hiện tại (mmol/L)',t:'num',min:1,max:150},{k:'u2',l:'Ure hiện tại (mmol/L)',t:'num',min:0.5,max:80}],req:['h','na1','g1','u1','na2','g2','u2'],
  run(v){const o1=2*v.na1+v.g1+v.u1,o2=2*v.na2+v.g2+v.u2,ro=(o1-o2)/v.h,rg=(v.g1-v.g2)/v.h,rn=(v.na1-v.na2)/v.h*24,w=[];let tone='prio';
   if(ro>8){w.push('Áp lực thẩm thấu giảm > 8 mOsm/kg/giờ: QUÁ NHANH – giảm tốc độ dịch/insulin.');tone='dang';}else if(ro<3){w.push('Áp lực thẩm thấu giảm < 3/giờ (hoặc tăng): đánh giá lại bù dịch; nếu đủ dịch và glucose không giảm → insulin.');tone='caut';}
   if(rg>5){w.push('Glucose giảm > 5 mmol/L/giờ: QUÁ NHANH – thêm glucose 5–10%/giảm insulin.');tone='dang';}
   if(rn>10){w.push('Na giảm tương đương > 10 mmol/L/24 giờ: nguy cơ phù não/hủy myelin.');tone='dang';}
   if(v.na2>v.na1&&ro>0)w.push('Na tăng nhưng áp lực thẩm thấu giảm: chấp nhận được (glucose giảm).');
   return{big:fmt(ro,1)+' mOsm/kg/giờ',lab:'Tốc độ giảm áp lực thẩm thấu ('+fmt(o1,0)+' → '+fmt(o2,0)+')',big2:fmt(rg,1)+' mmol/L/giờ',lab2:'Tốc độ giảm glucose',tone,txt:'Na '+(rn>0?'giảm ':'tăng ')+fmt(Math.abs(rn),1)+' mmol/L quy đổi theo 24 giờ. Áp lực thẩm thấu hiện tại '+fmt(o2,0)+(o2<300?' (< 300: đạt một tiêu chuẩn hồi phục)':'')+'.',warn:w}}},
 gluc:{name:'Quy đổi glucose 10% – 20% – 30% – 50%',src:'Glucose x% = x g/100 mL. Hạ đường huyết người lớn: 15–20 g glucose TM (JBDS: glucose 10% 150–200 mL hoặc 20% 75–100 mL trong 15 phút).',
  f:[{k:'c',l:'Nồng độ',t:'sel',o:[['','— chọn —'],['10','Glucose 10%'],['20','Glucose 20%'],['30','Glucose 30%'],['50','Glucose 50%']]},{k:'g',l:'Số gam cần (g)',t:'num',min:1,max:100,presets:[['15','15 g'],['20','20 g'],['25','25 g']]},{k:'ml',l:'Hoặc thể tích có sẵn (mL)',t:'num',min:1,max:1000}],req:['c'],
  run(v){if(v.g==null&&v.ml==null)return{miss:['g']};const w=[];if(v.c>=30)w.push('Nồng độ ≥ 30%: rất ưu trương – tiêm chậm qua tĩnh mạch lớn, nguy cơ viêm/hoại tử khi thoát mạch; ưu tiên 10–20%.');
   const row=[[10,'150–200 mL'],[20,'75–100 mL'],[30,'50–67 mL (10–13 ống 5 mL)'],[50,'30–40 mL']].map(r=>r[0]+'%: '+r[1]).join(' · ');
   if(v.g!=null){const ml=v.g*100/v.c;return{big:fmt(ml,0)+' mL',lab:'Thể tích glucose '+v.c+'% cho '+fmt(v.g,0)+' g',tone:'spec',txt:(v.c===30?'= '+fmt(ml/5,1)+' ống 5 mL. ':'')+'Tham khảo 15–20 g: '+row+'.',warn:w};}
   return{big:fmt(v.ml*v.c/100,1)+' g',lab:fmt(v.ml,0)+' mL glucose '+v.c+'% chứa',tone:'spec',txt:'Tham khảo 15–20 g: '+row+'.',warn:w}}},
 bwps:{name:'Điểm Burch–Wartofsky (BWPS)',src:'Burch HB, Wartofsky L. 1993; ATA 2016: ≥ 45 gợi ý mạnh cơn bão giáp; 25–44 đe dọa; < 25 ít khả năng. Chỉ hỗ trợ – chẩn đoán lâm sàng.',
  f:[{k:'t',l:'Nhiệt độ (°C)',t:'sel',o:[['','— chọn —'],['0','< 37,2'],['5','37,2–37,7'],['10','37,8–38,2'],['15','38,3–38,8'],['20','38,9–39,3'],['25','39,4–39,9'],['30','≥ 40,0']]},
   {k:'cns',l:'Thần kinh trung ương',t:'sel',o:[['','— chọn —'],['0','Không'],['10','Nhẹ: kích động'],['20','Vừa: mê sảng, loạn thần, ngủ lịm'],['30','Nặng: co giật, hôn mê']]},
   {k:'gi',l:'Tiêu hóa – gan',t:'sel',o:[['','— chọn —'],['0','Không'],['10','Vừa: tiêu chảy, nôn, đau bụng'],['20','Nặng: vàng da không giải thích được']]},
   {k:'hr',l:'Nhịp tim (lần/phút)',t:'sel',o:[['','— chọn —'],['0','< 90'],['5','90–109'],['10','110–119'],['15','120–129'],['20','130–139'],['25','≥ 140']]},
   {k:'chf',l:'Suy tim',t:'sel',o:[['','— chọn —'],['0','Không'],['5','Nhẹ: phù chân'],['10','Vừa: ran ẩm hai đáy'],['15','Nặng: phù phổi']]},
   {k:'af',l:'Rung nhĩ',t:'ck'},{k:'pre',l:'Có yếu tố khởi phát',t:'ck'}],req:['t','cns','gi','hr','chf'],
  run(v){const s=v.t+v.cns+v.gi+v.hr+v.chf+(v.af?10:0)+(v.pre?10:0);return{big:s+' điểm',lab:'Burch–Wartofsky',tone:s>=45?'dang':s>=25?'caut':'prio',txt:s>=45?'≥ 45: gợi ý mạnh cơn bão giáp – điều trị ngay, ICU.':s>=25?'25–44: đe dọa cơn bão giáp – quyết định dựa vào lâm sàng, thường điều trị tích cực.':'< 25: ít khả năng cơn bão giáp.',warn:['Điểm có độ đặc hiệu thấp; không trì hoãn điều trị khi lâm sàng nghi ngờ.']}}},
 jta:{name:'Tiêu chuẩn Nhật Bản (JTA/JES) – cơn bão giáp',src:'Akamizu T et al. Thyroid 2012; JTA/JES 2016. Điều kiện bắt buộc: nhiễm độc giáp (FT3 và/hoặc FT4 tăng).',
  f:[{k:'tox',l:'Nhiễm độc giáp (FT3/FT4 tăng)',t:'ck'},{k:'cns',l:'Thần kinh: bồn chồn, mê sảng, loạn thần, ngủ lịm, hôn mê (GCS ≤ 14)',t:'ck'},{k:'fev',l:'Sốt ≥ 38 °C',t:'ck'},{k:'tac',l:'Nhịp tim ≥ 130 lần/phút (kể cả rung nhĩ)',t:'ck'},{k:'chf',l:'Suy tim: phù phổi, ran > 1/2 phế trường, sốc tim, NYHA IV/Killip ≥ III',t:'ck'},{k:'gi',l:'Tiêu hóa – gan: buồn nôn, nôn, tiêu chảy, bilirubin ≥ 51 µmol/L (3 mg/dL)',t:'ck'}],req:[],
  run(v){const o=[v.fev,v.tac,v.chf,v.gi].filter(Boolean).length;
   if(!v.tox)return{big:'Chưa đánh giá',lab:'Cần xác nhận nhiễm độc giáp',tone:'caut',txt:'Tiêu chuẩn chỉ áp dụng khi có nhiễm độc giáp. Nếu chưa có FT3/FT4 nhưng lâm sàng gợi ý (tiền sử Basedow, bướu giáp, lồi mắt) và đủ tiêu chí TS1 → xếp TS2 (nghi ngờ), điều trị như cơn bão giáp.'};
   if((v.cns&&o>=1)||o>=3)return{big:'TS1',lab:'Cơn bão giáp CHẮC CHẮN',tone:'dang',txt:(v.cns?'Nhiễm độc giáp + thần kinh + ≥ 1 tiêu chí khác.':'Nhiễm độc giáp + ≥ 3 tiêu chí ngoài thần kinh.')+' Điều trị ngay, ICU.'};
   if(o===2)return{big:'TS2',lab:'NGHI NGỜ cơn bão giáp',tone:'caut',txt:'Nhiễm độc giáp + 2 tiêu chí (sốt, nhịp nhanh, suy tim, tiêu hóa – gan). Điều trị như cơn bão giáp nếu lâm sàng phù hợp.'};
   return{big:'Không đủ',lab:'Chưa đủ tiêu chuẩn',tone:'prio',txt:'Theo dõi sát; đánh giá lại khi diễn tiến.'}}}
});
