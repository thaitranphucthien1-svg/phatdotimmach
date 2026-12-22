/* ===================== CÔNG CỤ TÍNH ===================== */
const ln=Math.log, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const fmt=(v,d=0)=>Number(v).toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:d});
/* f: k khóa, l nhãn, t num|sel|ck, min/max khoảng hợp lý (ngoài khoảng → báo dữ liệu không hợp lệ) */
const CALCS={
 cp:{name:'Child-Pugh',src:'Pugh RN et al. Br J Surg 1973 (bản dùng INR). Ngưỡng bilirubin khác ở viêm đường mật nguyên phát/xơ đường mật.',
  f:[{k:'bili',l:'Bilirubin toàn phần (µmol/L)',t:'num',min:1,max:1000},{k:'alb',l:'Albumin (g/L)',t:'num',min:5,max:70},{k:'inr',l:'INR',t:'num',min:0.8,max:15,step:'0.1'},
     {k:'asc',l:'Cổ trướng',t:'sel',o:[['','— chọn —'],['1','Không'],['2','Nhẹ / kiểm soát bằng thuốc'],['3','Vừa – nhiều / kháng trị']]},{k:'he',l:'Bệnh não gan',t:'sel',o:[['','— chọn —'],['1','Không'],['2','Độ 1–2'],['3','Độ 3–4']]}],
  req:['bili','alb','inr','asc','he'],
  run(v){const b=v.bili<34?1:v.bili<=50?2:3,a=v.alb>35?1:v.alb>=28?2:3,i=v.inr<1.7?1:v.inr<=2.3?2:3,s=b+a+i+v.asc+v.he,c=s<=6?'A':s<=9?'B':'C';
   return{big:s+' điểm',lab:'Child-Pugh '+c,tone:c==='A'?'prio':c==='B'?'caut':'dang',txt:'Bilirubin '+b+' · Albumin '+a+' · INR '+i+' · Cổ trướng '+v.asc+' · Não gan '+v.he+'. A 5–6 · B 7–9 · C 10–15.'}}},
 meld:{name:'MELD-Na và MELD 3.0',src:'MELD-Na: OPTN/UNOS 2016. MELD 3.0: Kim WR et al. Gastroenterology 2021. Giá trị < 1 làm tròn lên 1; Na giới hạn 125–137.',
  f:[{k:'bili',l:'Bilirubin (µmol/L)',t:'num',min:1,max:1000},{k:'cr',l:'Creatinin (µmol/L)',t:'num',min:10,max:2000},{k:'inr',l:'INR',t:'num',step:'0.1',min:0.8,max:15},{k:'na',l:'Natri (mmol/L)',t:'num',min:100,max:170},
     {k:'alb',l:'Albumin (g/L) – cho MELD 3.0',t:'num',min:5,max:70},{k:'sex',l:'Giới',t:'sel',o:[['','— chọn —'],['0','Nam'],['1','Nữ']]},{k:'dial',l:'Lọc máu ≥ 2 lần/tuần hoặc lọc liên tục ≥ 24 giờ',t:'ck'}],
  req:['bili','cr','inr','na'],
  run(v){const bm=Math.max(1,v.bili/17.1),im=Math.max(1,v.inr),cm=Math.max(1,v.cr/88.4),c1=v.dial?4:Math.min(cm,4),na=clamp(v.na,125,137);
   const meld=Math.round((0.957*ln(c1)+0.378*ln(bm)+1.120*ln(im)+0.643)*10);let mna=meld>11?meld+1.32*(137-na)-0.033*meld*(137-na):meld;mna=Math.min(40,Math.round(mna));
   const o={big:String(mna),lab:'MELD-Na',tone:mna>=15?'dang':mna>=10?'caut':'prio',txt:'MELD gốc '+Math.min(40,meld)+'. ≥ 15: cân nhắc giới thiệu đánh giá ghép gan.'};
   if(v.alb!=null&&v.sex!=null){const c3=v.dial?3:clamp(cm,1,3),al=clamp(v.alb/10,1.5,3.5);let m3=1.33*v.sex+4.56*ln(bm)+0.82*(137-na)-0.24*(137-na)*ln(bm)+9.09*ln(im)+11.14*ln(c3)+1.85*(3.5-al)-1.83*(3.5-al)*ln(c3)+6;o.big2=String(Math.min(40,Math.round(m3)));o.lab2='MELD 3.0';}
   else o.txt+=' Nhập albumin và giới để tính MELD 3.0.';return o}},
 bisap:{name:'BISAP (viêm tụy cấp)',src:'Wu BU et al. Gut 2008. Đánh giá trong 24 giờ đầu. BUN 25 mg/dL ≈ ure 8,9 mmol/L.',
  f:[{k:'b',l:'Ure > 8,9 mmol/L',t:'ck'},{k:'i',l:'Rối loạn ý thức (Glasgow < 15)',t:'ck'},{k:'s',l:'SIRS ≥ 2 tiêu chí',t:'ck'},{k:'a',l:'Tuổi > 60',t:'ck'},{k:'p',l:'Tràn dịch màng phổi',t:'ck'}],req:[],
  note:'SIRS: nhiệt độ > 38 hoặc < 36 °C; mạch > 90; nhịp thở > 20 hoặc PaCO2 < 32 mmHg; bạch cầu > 12 hoặc < 4 G/L.',
  run(v){const s=['b','i','s','a','p'].reduce((t,k)=>t+(v[k]?1:0),0);return{big:s+'/5',lab:'BISAP',tone:s>=3?'dang':'prio',txt:s>=3?'≥ 3: nguy cơ tử vong tăng rõ.':'< 3: nguy cơ thấp – không thay thế đánh giá suy cơ quan.'}}},
 gbs:{name:'Glasgow-Blatchford (XHTH trên)',src:'Blatchford O et al. Lancet 2000. ACG 2021: 0–1 điểm có thể ngoại trú.',
  f:[{k:'u',l:'Ure máu (mmol/L)',t:'num',min:0.5,max:100},{k:'hb',l:'Hemoglobin (g/L)',t:'num',min:20,max:220},{k:'sex',l:'Giới',t:'sel',o:[['','— chọn —'],['0','Nam'],['1','Nữ']]},{k:'sbp',l:'HA tâm thu (mmHg)',t:'num',min:30,max:260},{k:'hr',l:'Mạch (lần/phút)',t:'num',min:20,max:250},
     {k:'mel',l:'Phân đen',t:'ck'},{k:'syn',l:'Ngất',t:'ck'},{k:'liv',l:'Bệnh gan',t:'ck'},{k:'hf',l:'Suy tim',t:'ck'}],req:['u','hb','sex','sbp','hr'],
  run(v){let s=0;const u=v.u;s+=u>=25?6:u>=10?4:u>=8?3:u>=6.5?2:0;const hb=v.hb;if(v.sex===0)s+=hb<100?6:hb<120?3:hb<130?1:0;else s+=hb<100?6:hb<120?1:0;
   s+=v.sbp<90?3:v.sbp<100?2:v.sbp<110?1:0;if(v.hr>=100)s+=1;if(v.mel)s+=1;if(v.syn)s+=2;if(v.liv)s+=2;if(v.hf)s+=2;
   return{big:s+' điểm',lab:'Glasgow-Blatchford',tone:s<=1?'prio':s>=7?'dang':'caut',txt:s<=1?'Nguy cơ rất thấp: có thể ngoại trú, nội soi hẹn sớm.':'≥ 2: nhập viện, nội soi trong 24 giờ.'}}},
 crcl:{name:'Độ thanh thải creatinin và eGFR',src:'Cockcroft-Gault (dùng tra bảng chỉnh liều thuốc). CKD-EPI 2021 không hệ số chủng tộc. Không dùng khi creatinin chưa ổn định.',
  f:[{k:'age',l:'Tuổi',t:'num',min:18,max:110},{k:'wt',l:'Cân nặng (kg)',t:'num',min:20,max:250},{k:'cr',l:'Creatinin (µmol/L)',t:'num',min:15,max:2000},{k:'sex',l:'Giới',t:'sel',o:[['','— chọn —'],['0','Nam'],['1','Nữ']]}],req:['age','cr','sex'],
  run(v){const s=v.cr/88.4,F=v.sex===1,k=F?0.7:0.9,a=F?-0.241:-0.302,eg=142*Math.pow(Math.min(s/k,1),a)*Math.pow(Math.max(s/k,1),-1.2)*Math.pow(0.9938,v.age)*(F?1.012:1);
   const o={big:fmt(eg),lab:'eGFR CKD-EPI 2021 (mL/phút/1,73 m²)',tone:eg<30?'dang':eg<60?'caut':'prio',txt:''};
   if(v.wt!=null){o.big2=fmt((140-v.age)*v.wt/(72*s)*(F?0.85:1));o.lab2='CrCl Cockcroft-Gault (mL/phút)';o.txt='Dùng CrCl để tra mục Chỉnh liều thận.';}else o.txt='Nhập cân nặng để tính CrCl (chỉnh liều thuốc).';return o}},
 curb:{name:'CURB-65 (viêm phổi cộng đồng)',src:'Lim WS et al. Thorax 2003.',
  f:[{k:'c',l:'Lú lẫn mới',t:'ck'},{k:'u',l:'Ure máu (mmol/L)',t:'num',min:0.5,max:100},{k:'rr',l:'Nhịp thở (lần/phút)',t:'num',min:4,max:80},{k:'sbp',l:'HA tâm thu',t:'num',min:30,max:260},{k:'dbp',l:'HA tâm trương',t:'num',min:10,max:160},{k:'age',l:'Tuổi',t:'num',min:18,max:110}],req:['u','rr','sbp','dbp','age'],
  run(v){const s=(v.c?1:0)+(v.u>7?1:0)+(v.rr>=30?1:0)+((v.sbp<90||v.dbp<=60)?1:0)+(v.age>=65?1:0);return{big:s+'/5',lab:'CURB-65',tone:s>=3?'dang':s===2?'caut':'prio',txt:s<=1?'0–1: có thể ngoại trú.':s===2?'2: cân nhắc nhập viện.':'≥ 3: nặng; 4–5 cân nhắc ICU.'}}},
 na:{name:'Ước tính thay đổi natri khi truyền dịch (Adrogué–Madias)',src:'Adrogué HJ, Madias NE. N Engl J Med 2000. Chỉ là ƯỚC TÍNH – bắt buộc đo Na thực tế theo lịch. Giới hạn: ≤ 10 mmol/L trong 24 giờ đầu (châu Âu 2014).',
  f:[{k:'na',l:'Na máu hiện tại (mmol/L)',t:'num',min:95,max:175},{k:'wt',l:'Cân nặng (kg)',t:'num',min:20,max:250},{k:'tbw',l:'Nhóm (hệ số nước toàn cơ thể)',t:'sel',o:[['','— chọn —'],['0.6','Nam < 65 tuổi (0,6)'],['0.5','Nữ < 65 / Nam ≥ 65 (0,5)'],['0.45','Nữ ≥ 65 tuổi (0,45)']]},
     {k:'inf',l:'Dịch truyền',t:'sel',o:[['','— chọn —'],['513','NaCl 3% (513 mmol/L)'],['154','NaCl 0,9% (154)'],['130','Ringer lactat (130)'],['77','NaCl 0,45% (77)'],['0','Glucose 5% (0)']]},{k:'kinf',l:'K thêm vào dịch (mmol/L, nếu có)',t:'num',min:0,max:80},{k:'target',l:'Mức tăng Na mong muốn (mmol/L)',t:'num',min:1,max:20}],req:['na','wt','tbw','inf'],
  run(v){const tbw=v.wt*v.tbw,d=((v.inf+(v.kinf||0))-v.na)/(tbw+1);const o={big:(d>0?'+':'')+fmt(d,2)+' mmol/L',lab:'Thay đổi Na ước tính cho mỗi 1 L dịch',tone:'prio',txt:'Nước toàn cơ thể ≈ '+fmt(tbw,1)+' L.'};
   if(v.target!=null){if(d<=0){o.txt+=' Dịch này không làm tăng Na.';o.tone='caut';}else{const L=v.target/d;o.big2=fmt(L*1000,0)+' mL';o.lab2='Thể tích ước tính để tăng '+v.target+' mmol/L';if(v.target>10){o.tone='dang';o.txt+=' CẢNH BÁO: mục tiêu > 10 mmol/L/24 giờ vượt giới hạn an toàn.';}}}
   if(v.inf===513)o.txt+=' Triệu chứng nặng: 150 mL NaCl 3%/20 phút, kiểm tra Na sau 20 phút (châu Âu 2014).';return o}},
 wdose:{name:'Liều theo cân nặng',src:'Albumin: AASLD 2021, Sort 1999. Ringer lactat: ACG 2024/WATERFALL. Insulin nền: ADA 2026. Vancomycin/amikacin: liều khởi đầu – chỉnh theo nồng độ thuốc. Kiểm tra lại trước khi y lệnh.',
  f:[{k:'wt',l:'Cân nặng (kg)',t:'num',min:20,max:250}],req:['wt'],
  run(v){const w=v.wt,a=g=>fmt(g)+' g ≈ '+fmt(g/0.2)+' mL albumin 20%';
   return{table:[['Albumin SBP ngày 1 (1,5 g/kg)',a(1.5*w)],['Albumin SBP ngày 3 (1 g/kg)',a(w)],['Albumin tổn thương thận cấp (1 g/kg/ngày, tối đa 100 g)',a(Math.min(100,w))],
    ['Ringer lactat bolus 10 mL/kg (chỉ khi giảm thể tích)',fmt(10*w)+' mL'],['Ringer lactat duy trì 1,5 mL/kg/giờ',fmt(1.5*w,1)+' mL/giờ'],
    ['Insulin truyền 0,1–0,3 đơn vị/kg/giờ (tăng TG)',fmt(0.1*w,1)+' – '+fmt(0.3*w,1)+' đơn vị/giờ'],['Insulin nền khởi đầu 0,1–0,2 đơn vị/kg/ngày',fmt(0.1*w,0)+' – '+fmt(0.2*w,0)+' đơn vị/ngày'],
    ['Vancomycin duy trì 15–20 mg/kg/lần',fmt(15*w)+' – '+fmt(20*w)+' mg/lần'],['Vancomycin nạp 20–35 mg/kg (tối đa 3 g)',fmt(Math.min(3000,20*w))+' – '+fmt(Math.min(3000,35*w))+' mg'],
    ['Amikacin 15 mg/kg/ngày',fmt(15*w)+' mg/ngày'],['Paracetamol 15 mg/kg/lần (khi < 50 kg)',w<50?fmt(15*w)+' mg/lần':'≥ 50 kg: 1 g/lần']]}}},
 adrim:{name:'Adrenalin tiêm bắp theo tuổi/cân nặng (ống 1 mg/mL)',src:'RCUK 2021 (theo tuổi). TT51/2017: 0,01 mg/kg – đối chiếu bảng Phụ lục III. Hai nguồn hiển thị tách riêng, không trộn.',
  f:[{k:'wt',l:'Cân nặng (kg)',t:'num',min:1,max:250},{k:'age',l:'Nhóm tuổi',t:'sel',o:[['','— chọn —'],['a','Người lớn / > 12 tuổi'],['c3','6–12 tuổi'],['c2','6 tháng – 6 tuổi'],['c1','< 6 tháng']]}],req:['age'],
  run(v){const R={a:[0.5,'0,5 mg'],c3:[0.3,'0,3 mg'],c2:[0.15,'0,15 mg'],c1:[0.1,'0,1–0,15 mg']}[v.age];
   const o={big:R[1]+' = '+fmt(R[0],2)+' mL',lab:'RCUK 2021 – tiêm bắp, nhắc lại sau 5 phút',tone:'dang',txt:''};
   if(v.age==='a'){o.big2='0,5–1 mg = 0,5–1 mL';o.lab2='TT51 – người lớn, nhắc lại mỗi 3–5 phút';}
   else if(v.wt!=null){const t=Math.min(0.5,0.01*v.wt);o.big2=fmt(t,2)+' mg = '+fmt(t,2)+' mL';o.lab2='TT51 – 0,01 mg/kg (giới hạn 0,5 mg ở trẻ em – chờ kiểm duyệt)';}
   else o.txt='Nhập cân nặng để tính liều trẻ em theo TT51.';
   o.txt+=' Ống 1 mg/mL: số mg = số mL. Tiêm bắp mặt trước ngoài đùi.';return o}},
 adr:{name:'Adrenalin truyền TM liên tục',src:'Tốc độ (mL/giờ) = liều (µg/kg/phút) × cân nặng × 60 ÷ nồng độ (µg/mL). Khởi đầu theo TT51: 0,1 µg/kg/phút. Chỉ bác sĩ xác nhận mới thành y lệnh.',
  presets:[{n:'Adrenalin',c:[[1,50,'1 mg/50 mL (20 µg/mL)'],[1,100,'1 mg/100 mL (10 µg/mL)'],[1,250,'1 mg/250 mL (4 µg/mL)']]}],
  f:[{k:'wt',l:'Cân nặng (kg)',t:'num',min:1,max:250},{k:'amp',l:'Số ống 1 mg',t:'num',min:1,max:10},{k:'vol',l:'Thể tích cuối (mL)',t:'num',min:10,max:500},{k:'dose',l:'Liều (µg/kg/phút)',t:'num',step:'0.01',min:0.01,max:2,pm:0.05}],req:['wt','amp','vol','dose'],
  run(v){const conc=v.amp*1000/v.vol,ugmin=v.dose*v.wt,rate=ugmin*60/conc,w=[];let tone='dang';
   if(v.dose>1)w.push('Liều > 1 µg/kg/phút: rất cao – kiểm tra lại, hội chẩn hồi sức.');else if(v.dose>0.5)w.push('Liều > 0,5 µg/kg/phút: cân nhắc thêm vận mạch thứ hai.');
   if(conc>100)w.push('Nồng độ > 100 µg/mL: kiểm tra lại số ống/thể tích.');if(rate>200)w.push('Tốc độ > 200 mL/giờ: không phù hợp bơm tiêm – tăng nồng độ.');
   w.push('Bơm tiêm điện, đường truyền riêng, monitor liên tục. KHÔNG tiêm TM trực tiếp ống 1 mg/mL.');
   return{big:fmt(rate,1)+' mL/giờ',lab:'Tốc độ truyền',tone,big2:fmt(v.dose,2)+' µg/kg/phút · '+fmt(ugmin,1)+' µg/phút',lab2:'Liều đang tính',txt:'Nồng độ '+fmt(conc,1)+' µg/mL ('+v.amp+' mg/'+v.vol+' mL). Hết bơm sau ≈ '+fmt(v.vol/rate,1)+' giờ.',warn:w}}},
 fluid:{name:'Bù dịch trong phản vệ',src:'RCUK 2021: bolus 500–1000 mL (người lớn), 10 mL/kg (trẻ em). TT51: 1–2 L (người lớn), 10–20 mL/kg (trẻ em) trong 10–20 phút đầu. Đánh giá lại sau mỗi bolus.',
  f:[{k:'wt',l:'Cân nặng (kg)',t:'num',min:1,max:250},{k:'grp',l:'Đối tượng',t:'sel',o:[['','— chọn —'],['a','Người lớn'],['c','Trẻ em']]}],req:['grp'],
  run(v){if(v.grp==='a')return{table:[['RCUK – bolus người lớn','500–1000 mL'],['TT51 – người lớn','1–2 L (nhắc lại theo đáp ứng)'],['Kháng trị (RCUK)','Có thể cần 3–5 L – theo dõi quá tải']]};
   if(v.wt==null)return{miss:['wt']};const w=v.wt;return{table:[['RCUK – trẻ em 10 mL/kg',fmt(10*w)+' mL/bolus'],['TT51 – trẻ em 10–20 mL/kg (10–20 phút đầu)',fmt(10*w)+' – '+fmt(20*w)+' mL']]}}},

 pump:{name:'Tốc độ bơm tiêm điện',src:'Tốc độ (mL/giờ) = liều mỗi giờ ÷ nồng độ. Giới hạn liều là mức tham khảo từ các thẻ thuốc – không tự xác nhận y lệnh.',
  presets:[
   {n:'Noradrenalin',u:'mcg',du:'kgmin',c:[[4000,50,'4 mg/50 mL (80 mcg/mL)'],[8000,50,'8 mg/50 mL (160 mcg/mL)']],dose:0.05,min:0.01,max:1,hi:0.5,note:'Đường truyền trung tâm.'},
   {n:'Insulin nhanh (theo kg)',u:'đv',du:'kgh',c:[[50,50,'50 đơn vị/50 mL (1 đv/mL)']],dose:0.1,min:0.02,max:0.3},
   {n:'Esomeprazole/Pantoprazole',u:'mg',du:'h',c:[[80,50,'80 mg/50 mL (1,6 mg/mL)']],dose:8,min:4,max:8},
   {n:'Octreotide',u:'mcg',du:'h',c:[[500,50,'500 mcg/50 mL (10 mcg/mL)']],dose:50,min:25,max:50},
   {n:'Somatostatin',u:'mcg',du:'h',c:[[3000,48,'3 mg/48 mL (62,5 mcg/mL)']],dose:250,min:250,max:500},
   {n:'Terlipressin truyền liên tục',u:'mg',du:'day',c:[[2,50,'2 mg/50 mL'],[4,50,'4 mg/50 mL']],dose:2,min:2,max:12},
   {n:'Kali clorid (đường trung tâm)',u:'mmol',du:'h',c:[[20,50,'20 mmol/50 mL (400 mmol/L)']],dose:10,min:1,max:20,cmax:40,note:'Nồng độ > 40 mmol/L: chỉ đường trung tâm + monitor điện tim.'}],
  f:[{k:'amt',l:'Lượng thuốc trong bơm',t:'num',min:0.001,max:100000},{k:'u',l:'Đơn vị lượng thuốc',t:'sel',o:[['mg','mg'],['mcg','mcg'],['đv','đơn vị'],['mmol','mmol']]},{k:'vol',l:'Thể tích pha (mL)',t:'num',min:1,max:100},
     {k:'dose',l:'Liều chỉ định',t:'num',step:'any',min:0.0001,max:100000},{k:'du',l:'Kiểu liều',t:'sel',o:[['h','(đơn vị)/giờ'],['kgmin','(đơn vị)/kg/phút'],['kgh','(đơn vị)/kg/giờ'],['day','(đơn vị)/24 giờ']]},{k:'wt',l:'Cân nặng (kg) – khi liều theo kg',t:'num',min:20,max:250}],req:['amt','vol','dose'],
  run(v,el){if((v.du==='kgmin'||v.du==='kgh')&&v.wt==null)return{miss:['wt']};
   const conc=v.amt/v.vol,perh=v.du==='kgmin'?v.dose*60*v.wt:v.du==='kgh'?v.dose*v.wt:v.du==='day'?v.dose/24:v.dose,rate=perh/conc;
   const p=el&&el._preset,w=[];let tone='prio';
   if(p){if(v.u!==p.u)w.push('Đơn vị lượng thuốc ('+v.u+') khác đơn vị chuẩn của thuốc này ('+p.u+').');if(v.du!==p.du)w.push('Kiểu liều khác kiểu chuẩn của mẫu thuốc.');
    if(v.u===p.u&&v.du===p.du){if(v.dose>p.max){w.push('Liều vượt mức tối đa tham khảo ('+p.max+').');tone='dang';}else if(v.dose<p.min){w.push('Liều thấp hơn khoảng thường dùng ('+p.min+').');tone='caut';}else if(p.hi&&v.dose>p.hi){w.push('Liều cao (> '+p.hi+') – đánh giá lại.');tone='caut';}}
    if(p.cmax&&conc*1000>p.cmax&&v.u==='mmol'){w.push('Nồng độ '+fmt(conc*1000)+' mmol/L > '+p.cmax+' mmol/L: chỉ dùng đường trung tâm.');if(tone==='prio')tone='caut';}}
   if(v.vol>60)w.push('Thể tích > 60 mL: thường dùng máy truyền dịch thay bơm tiêm 50 mL.');
   if(rate>100){w.push('Tốc độ > 100 mL/giờ: kiểm tra lại nồng độ/đơn vị.');tone='dang';}if(rate<0.1){w.push('Tốc độ < 0,1 mL/giờ: nồng độ quá đặc – pha loãng hơn.');tone='caut';}
   return{big:fmt(rate,2)+' mL/giờ',lab:'Tốc độ bơm',tone,txt:'Nồng độ '+fmt(conc,3)+' '+v.u+'/mL · liều '+fmt(perh,2)+' '+v.u+'/giờ · bơm '+v.vol+' mL chạy hết sau ≈ '+fmt(v.vol/rate,1)+' giờ.',warn:w}}}
};
