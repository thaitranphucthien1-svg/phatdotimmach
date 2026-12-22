/* Bộ tình huống kiểm thử CKD/AKI v2.9.1 – kết quả kỳ vọng lấy từ tài liệu ghi ở trường "src" (không suy ra từ thuật toán) */
const SCN=[];(()=>{const R=RENALX;
const m=(k,s)=>o=>o.meds[k]===s, mi=(k,a)=>o=>a.includes(o.meds[k]), no=k=>o=>!(k in o.meds), st=s=>o=>o.status===s;
const cards=o=>o.sections.flatMap(s=>s.items.filter(i=>!i.nocard&&R.STS[i.r.status][2]).map(i=>i.d));
const secs=o=>o.sections.map(s=>s.key);const txt=o=>R.outText('T','h',o,o.ctx||{eg:null});
const has=t=>o=>o.alerts.some(a=>a[1].includes(t));
const A=(e,name,src,inp,checks)=>SCN.push({e,name,src,inp,checks});
const XC=[['mỗi thẻ đề xuất mang trạng thái đề xuất',x=>x.sections.every(s=>s.items.every(i=>i.nocard||R.STS[i.r.status][2]))],['không thuốc nào xuất hiện ở 2 thẻ',x=>{const c=cards(x).filter(d=>d!=='furo');return new Set(c).size===c.length}],['bản sao chép không chứa thuốc chống chỉ định/chưa đủ điều kiện',x=>{const t=txt(x).split('THUỐC ĐỀ XUẤT')[1]||'';const bad=x.sections.flatMap(s=>s.items.filter(i=>['ci','notyet','nodata'].includes(i.r.status)&&i.d).map(i=>R.RXD[i.d].n));return bad.every(n=>!t.split('LỰA CHỌN THAY THẾ')[0].includes(n))}]];
/* ===================== CKD – ACEi/ARB ===================== */
A('ck','CK01 Ca bác sĩ báo lỗi: G5 eGFR 9, A3, K 5,6, THA, ĐTĐ, phù, CHƯA dùng ACEi/ARB','NICE NG203 (K > 5,0 không khởi trị); KDIGO 2024 PP 5.4.1',{a:'A3',cm:['htn','t2d','edema'],v:{egfr:9,k:5.6,sbp:160}},[['ACEi/ARB: chưa đủ điều kiện khởi trị',m('ras','notyet')],['không có thẻ losartan',x=>!cards(x).includes('losar')],['SGLT2i không khởi trị (eGFR < 20)',m('sglt2','notyet')],['metformin chống chỉ định',m('metf','ci')],['lợi tiểu quai ưu tiên',m('loop','prio')],['mục tăng K đứng trước bảo vệ thận',x=>secs(x).indexOf('hk')<secs(x).indexOf('reno')],['bản sao chép không có Losartan',x=>!txt(x).includes('Losartan')]]);
A('ck','CK02 Như CK01 nhưng ĐANG dùng ARB','KDIGO 2024 PP 3.6.5–3.6.6 (tiếp tục khi eGFR < 30; xử trí K thay vì ngừng)',{a:'A3',cm:['htn','t2d','edema'],med:['arb'],v:{egfr:9,k:5.6,sbp:160}},[['tiếp tục',m('ras','cont')]]);
A('ck','CK03 G5 chưa lọc, K 4,5, HA đo được, chưa dùng ACEi/ARB','KDIGO 2024 (thử nghiệm không gồm eGFR < 15) → hội chẩn thận',{a:'A3',cm:['htn'],v:{egfr:9,k:4.5,sbp:150}},[['cần hội chẩn',m('ras','consult')]]);
A('ck','CK04 K đúng 5,0 – ngưỡng khởi trị','NICE NG203: không khởi trị khi K > 5,0',{a:'A3',v:{egfr:50,k:5.0,sbp:140}},[['được khởi trị (ưu tiên)',m('ras','prio')]]);
A('ck','CK05 K 5,1 – ngay trên ngưỡng','NICE NG203',{a:'A3',v:{egfr:50,k:5.1,sbp:140}},[['chưa đủ điều kiện',m('ras','notyet')]]);
A('ck','CK06 Chưa có K','NICE NG203: đo K trước khởi trị',{a:'A3',v:{egfr:50,sbp:140}},[['chưa đủ dữ liệu',m('ras','nodata')]]);
A('ck','CK07 Chưa có HA','NICE NG203: đo HA trước khởi trị',{a:'A3',v:{egfr:50,k:4.5}},[['chưa đủ dữ liệu',m('ras','nodata')]]);
A('ck','CK08 Đang dùng ARB, K 6,0','NICE NG203: ngừng khi K ≥ 6,0',{a:'A3',med:['arb'],v:{egfr:40,k:6.0,sbp:140}},[['tạm ngừng',m('ras','hold')]]);
A('ck','CK09 Đang dùng ARB, K 5,9','KDIGO 2024 PP 3.6.6',{a:'A3',med:['arb'],v:{egfr:40,k:5.9,sbp:140}},[['tiếp tục, không tăng liều',m('ras','cont')]]);
A('ck','CK10 Đang dùng ARB, creatinin tăng 35% sau tăng liều','KDIGO 2024 PP 3.6.4 (> 30% trong 4 tuần)',{a:'A3',med:['arb'],v:{egfr:40,k:4.5,sbp:130,crr:35}},[['tạm ngừng/giảm liều',m('ras','hold')]]);
A('ck','CK11 Đang dùng ARB, creatinin tăng 30%','KDIGO 2024 PP 3.6.4 (chỉ > 30%)',{a:'A3',med:['arb'],v:{egfr:40,k:4.5,sbp:130,crr:30}},[['không ngừng',mi('ras',['prio','cont'])]]);
A('ck','CK12 Đang dùng ARB, eGFR 22','KDIGO 2024 PP 3.6.5; STOP-ACEi',{a:'A3',med:['arb'],v:{egfr:22,k:4.6,sbp:130}},[['tiếp tục',m('ras','cont')]]);
A('ck','CK13 Đang dùng cả ACEi và ARB','KDIGO 2024 Rec 3.6.x: tránh phối hợp',{a:'A2',cm:['htn'],med:['acei','arb'],v:{egfr:60,k:4,sbp:140}},[['chống chỉ định',m('ras','ci')]]);
A('ck','CK14 Có thai + A3','Tờ HDSD ACEi/ARB',{a:'A3',cm:['preg'],v:{egfr:60,k:4,sbp:130}},[['chống chỉ định',m('ras','ci')],['không thẻ losartan',x=>!cards(x).includes('losar')]]);
A('ck','CK15 Triệu chứng ure huyết, chưa dùng ACEi/ARB','KDIGO 2024 PP 5.4.1',{a:'A3',cm:['uremic'],v:{egfr:12,k:4.8,sbp:150}},[['hội chẩn, không khởi trị',m('ras','consult')],['cảnh báo ure huyết',has('ure huyết')]]);
A('ck','CK16 Ốm cấp đang dùng ARB + SGLT2i + metformin','KDIGO 2024/2022 – "ngày ốm"',{a:'A3',cm:['t2d','sick'],med:['arb','sglt2','metf'],v:{egfr:50,k:4.5,sbp:120}},[['ACEi/ARB tạm ngừng',m('ras','hold')],['SGLT2i tạm ngừng',m('sglt2','hold')],['metformin tạm ngừng',m('metf','hold')]]);
A('ck','CK17 A1 + THA, K và HA đủ','KDIGO 2021: ACEi/ARB là một lựa chọn đầu tay khi A1',{a:'A1',cm:['htn'],v:{egfr:50,k:4.2,sbp:145}},[['có thể phối hợp (lựa chọn)',m('ras','comb')]]);
A('ck','CK18 A1, không THA/ĐTĐ/suy tim','KDIGO 2024 Rec 3.6.1–3.6.3 (không áp dụng)',{a:'A1',v:{egfr:50,k:4.2,sbp:118}},[['không đề xuất',no('ras')]]);
/* ===================== CKD – UACR ===================== */
A('ck','CK19 Nhập UACR 29 mg/g','KDIGO: A1 < 30',{v:{egfr:50,uacr:29,k:4,sbp:118}},[['tự xếp A1',x=>x.ctx.A==='A1']]);
A('ck','CK20 UACR 30','KDIGO: A2 30–300',{v:{egfr:50,uacr:30,k:4,sbp:118}},[['A2',x=>x.ctx.A==='A2']]);
A('ck','CK21 UACR 300','KDIGO: A2 30–300',{v:{egfr:50,uacr:300,k:4,sbp:118}},[['A2',x=>x.ctx.A==='A2']]);
A('ck','CK22 UACR 301','KDIGO: A3 > 300',{v:{egfr:50,uacr:301,k:4,sbp:118}},[['A3',x=>x.ctx.A==='A3']]);
A('ck','CK23 Chọn A1 nhưng UACR 450','Dữ liệu mâu thuẫn – ưu tiên giá trị đo',{a:'A1',v:{egfr:50,uacr:450,k:4,sbp:118}},[['dùng A3',x=>x.ctx.A==='A3'],['cảnh báo mâu thuẫn',has('khác nhóm')]]);
A('ck','CK24 UACR 250, không ĐTĐ, eGFR 50','KDIGO 2024 Rec 3.7.1: SGLT2i khi UACR ≥ 200',{v:{egfr:50,uacr:250,k:4,sbp:118}},[['SGLT2i ưu tiên',m('sglt2','prio')]]);
A('ck','CK25 UACR 150, không ĐTĐ, eGFR 50','KDIGO 2024 Rec 3.7.1–3.7.2 (không đủ)',{v:{egfr:50,uacr:150,k:4,sbp:118}},[['không đề xuất SGLT2i',no('sglt2')]]);
/* ===================== CKD – SGLT2i ===================== */
A('ck','CK26 ĐTĐ, eGFR 20 (ngưỡng)','KDIGO 2024 Rec 3.7.1: eGFR ≥ 20',{a:'A1',cm:['t2d'],v:{egfr:20,k:4.6,sbp:118}},[['khởi trị được',m('sglt2','prio')],['chỉ empagliflozin (dapagliflozin cần ≥ 25)',x=>cards(x).includes('empa')&&!cards(x).includes('dapa')]]);
A('ck','CK27 ĐTĐ, eGFR 19','KDIGO 2024 Rec 3.7.1',{a:'A1',cm:['t2d'],v:{egfr:19,k:4.6,sbp:118}},[['không khởi trị',m('sglt2','notyet')]]);
A('ck','CK28 Đang dùng SGLT2i, eGFR 15','KDIGO 2024 PP 3.7.x: tiếp tục đến khi lọc máu',{a:'A3',cm:['t2d'],med:['sglt2'],v:{egfr:15,k:4.6,sbp:118}},[['tiếp tục',m('sglt2','cont')]]);
A('ck','CK29 eGFR 40, A1, không ĐTĐ','KDIGO 2024 Rec 3.7.2 (2B)',{a:'A1',v:{egfr:40,k:4.2,sbp:118}},[['có thể phối hợp',m('sglt2','comb')]]);
A('ck','CK30 ĐTĐ type 1, A3','KDIGO 2024 (thử nghiệm loại trừ ĐTĐ type 1)',{a:'A3',cm:['t1d'],v:{egfr:40,k:4.5,sbp:130}},[['hội chẩn',m('sglt2','consult')]]);
A('ck','CK31 Chọn G4 không có eGFR số','Ngưỡng khởi trị 20 nằm trong G4',{g:'G4',a:'A3',cm:['t2d'],v:{k:4.5,sbp:130}},[['chưa đủ dữ liệu',m('sglt2','nodata')]]);
/* ===================== CKD – finerenone ===================== */
A('ck','CK32 Finerenone đủ điều kiện: ĐTĐ, A2, eGFR 50, K 4,5, ARB liều tối đa','KDIGO 2024 Rec 3.8.1; tờ HDSD Kerendia',{a:'A2',cm:['t2d'],med:['arb','rasmax'],v:{egfr:50,k:4.5,sbp:130}},[['có thể phối hợp',m('finer','comb')],['liều 10 mg (eGFR < 60)',x=>R.drugObj({d:'finer'},x.ctx).start.startsWith('10')]]);
A('ck','CK33 Finerenone eGFR 60','Tờ HDSD: eGFR ≥ 60 → 20 mg',{a:'A2',cm:['t2d'],med:['arb','rasmax'],v:{egfr:60,k:4.5,sbp:130}},[['liều 20 mg',x=>R.drugObj({d:'finer'},x.ctx).start.startsWith('20')]]);
A('ck','CK34 Finerenone K 5,0','Tờ HDSD: khởi trị khi K ≤ 5,0 (4,8–5,0 theo dõi sát)',{a:'A2',cm:['t2d'],med:['arb','rasmax'],v:{egfr:30,k:5.0,sbp:130}},[['có thể phối hợp',m('finer','comb')]]);
A('ck','CK35 Finerenone K 5,1','Tờ HDSD: K > 5,0 không khởi trị',{a:'A2',cm:['t2d'],med:['arb','rasmax'],v:{egfr:30,k:5.1,sbp:130}},[['chưa đủ điều kiện',m('finer','notyet')]]);
A('ck','CK36 Finerenone eGFR 24','Tờ HDSD: eGFR < 25 không khởi trị',{a:'A2',cm:['t2d'],med:['arb','rasmax'],v:{egfr:24,k:4.5,sbp:130}},[['chưa đủ điều kiện',m('finer','notyet')]]);
A('ck','CK37 Finerenone khi ARB CHƯA tối ưu liều','KDIGO 2024 Rec 3.8.1: "dù đã dùng liều tối đa dung nạp"',{a:'A2',cm:['t2d'],med:['arb'],v:{egfr:50,k:4.5,sbp:130}},[['chưa đủ điều kiện',m('finer','notyet')]]);
A('ck','CK38 Finerenone + thuốc ức chế CYP3A4 mạnh','Tờ HDSD Kerendia 4.3',{a:'A2',cm:['t2d'],med:['arb','rasmax','cyp3a4'],v:{egfr:50,k:4.5,sbp:130}},[['chống chỉ định',m('finer','ci')]]);
A('ck','CK39 Finerenone + spironolacton','Tờ HDSD Kerendia',{a:'A2',cm:['t2d'],med:['arb','rasmax','smra'],v:{egfr:50,k:4.5,sbp:130}},[['chống chỉ định',m('finer','ci')]]);
A('ck','CK40 Đang dùng finerenone, K 5,6','Tờ HDSD: K > 5,5 tạm ngừng',{a:'A2',cm:['t2d'],med:['arb','finer'],v:{egfr:50,k:5.6,sbp:130}},[['tạm ngừng',m('finer','hold')]]);
/* ===================== CKD – ĐTĐ ===================== */
A('ck','CK41 Metformin eGFR 45','KDIGO 2022 Fig. 9; tờ HDSD',{a:'A2',cm:['t2d'],v:{egfr:45,k:4,sbp:120}},[['ưu tiên',m('metf','prio')]]);
A('ck','CK42 Metformin eGFR 44, đang dùng','KDIGO 2022: 30–44 giảm ½ liều',{a:'A2',cm:['t2d'],med:['metf'],v:{egfr:44,k:4,sbp:120}},[['cần giảm liều',m('metf','reduce')]]);
A('ck','CK43 Metformin eGFR 44, chưa dùng','Tờ HDSD/ADA: không khởi trị 30–45',{a:'A2',cm:['t2d'],v:{egfr:44,k:4,sbp:120}},[['không khởi trị',m('metf','notyet')]]);
A('ck','CK44 Metformin eGFR 29','Tờ HDSD: chống chỉ định < 30',{a:'A2',cm:['t2d'],med:['metf'],v:{egfr:29,k:4,sbp:120}},[['chống chỉ định',m('metf','ci')]]);
A('ck','CK45 DPP-4i + GLP-1 RA','ADA 2026: không phối hợp',{a:'A2',cm:['t2d'],med:['dpp4','glp1'],v:{egfr:50,k:4,sbp:120}},[['DPP-4i tạm ngừng',m('dpp4','hold')]]);
A('ck','CK46 DPP-4i, eGFR 25','Tờ HDSD sitagliptin/vildagliptin',{a:'A2',cm:['t2d'],med:['dpp4'],v:{egfr:25,k:4,sbp:120}},[['cần giảm liều',m('dpp4','reduce')]]);
A('ck','CK47 Sulfonylurê, eGFR 25','Tờ HDSD gliclazid: CCĐ suy thận nặng',{a:'A2',cm:['t2d'],med:['su'],v:{egfr:25,k:4,sbp:120}},[['chống chỉ định',m('su','ci')]]);
A('ck','CK48 Insulin + hạ đường huyết gần đây','KDIGO 2022',{a:'A2',cm:['t2d','hypo'],med:['ins'],v:{egfr:40,k:4,sbp:120}},[['cần giảm liều',m('ins','reduce')]]);
/* ===================== CKD – tăng K ===================== */
A('ck','CK49 K 5,6 không tích ô tăng K','Giá trị nhập tự kích hoạt (yêu cầu) – UKKA: nhẹ 5,5–5,9',{a:'A2',v:{egfr:40,k:5.6,sbp:120}},[['tự mở mục tăng K',x=>secs(x).includes('hk')],['không có cảnh báo cấp cứu',x=>!x.alerts.some(a=>a[1].includes('CẤP CỨU'))]]);
A('ck','CK50 K 6,4 không biến đổi điện tim','UKKA 2023: vừa 6,0–6,4',{a:'A2',v:{egfr:40,k:6.4,sbp:120}},[['cảnh báo mức vừa',has('6,0–6,4')],['không phải CẤP CỨU',x=>!x.alerts.some(a=>a[1].includes('CẤP CỨU'))]]);
A('ck','CK51 K 6,5','UKKA 2023: nặng ≥ 6,5 – cấp cứu',{a:'A2',v:{egfr:40,k:6.5,sbp:120}},[['CẤP CỨU',has('CẤP CỨU')],['calci CHỈ khi có biến đổi điện tim',has('calci TM CHỈ khi')],['mục cấp cứu đứng đầu',x=>secs(x)[0]==='er']]);
A('ck','CK52 K 5,8 + biến đổi điện tim','UKKA 2023: biến đổi điện tim → điều trị cấp, calci TM',{a:'A2',cm:['hk','ecg'],v:{egfr:40,k:5.8,sbp:120}},[['CẤP CỨU có calci',has('CÓ biến đổi điện tim')]]);
/* ===================== CKD – thiếu máu ===================== */
A('ck','CK53 Chưa lọc máu: ferritin 99, TSAT 39','KDIGO 2026 (chưa lọc máu): ferritin < 100 và TSAT < 40',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9.5,ferr:99,tsat:39,sbp:120}},[['bổ sung sắt',m('iron','prio')],['thẻ sắt uống',x=>cards(x).includes('fes')]]);
A('ck','CK54 Chưa lọc máu: ferritin 100, TSAT 25','KDIGO 2026: ferritin 100–300 cần TSAT < 25',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9.5,ferr:100,tsat:25,sbp:120}},[['chưa đạt ngưỡng',m('iron','noind')]]);
A('ck','CK55 Chưa lọc máu: ferritin 300, TSAT 24','KDIGO 2026',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9.5,ferr:300,tsat:24,sbp:120}},[['bổ sung sắt',m('iron','prio')]]);
A('ck','CK56 Chưa lọc máu: ferritin 400, TSAT 20','KDIGO 2026 (> 300 không đạt ngưỡng ở chưa lọc máu)',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9.5,ferr:400,tsat:20,sbp:120}},[['chưa đạt ngưỡng',m('iron','noind')]]);
A('ck','CK57 Chạy thận: ferritin 400, TSAT 20','KDIGO 2026 Rec 2.1 (chạy thận): ferritin ≤ 500 và TSAT ≤ 30',{g:'HD',cm:['anemia'],v:{hb:9.5,ferr:400,tsat:20,sbp:130}},[['bổ sung sắt TM',m('iron','prio')],['thẻ sắt sucrose',x=>cards(x).includes('ironsuc')]]);
A('ck','CK58 Chạy thận: ferritin 500, TSAT 31','KDIGO 2026: TSAT ≤ 30',{g:'HD',cm:['anemia'],v:{hb:9.5,ferr:500,tsat:31,sbp:130}},[['chưa đạt ngưỡng',m('iron','noind')]]);
A('ck','CK59 Lọc màng bụng: ferritin 400, TSAT 20','KDIGO 2026 (lọc màng bụng dùng ngưỡng như chưa lọc máu)',{g:'PD',cm:['anemia'],v:{hb:9.5,ferr:400,tsat:20,sbp:130}},[['chưa đạt ngưỡng',m('iron','noind')]]);
A('ck','CK60 Ferritin 701','KDIGO 2026: ngừng khi ferritin > 700',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9,ferr:701,tsat:30,sbp:120}},[['không bổ sung sắt',m('iron','noind')]]);
A('ck','CK61 TSAT 40','KDIGO 2026: ngừng khi TSAT ≥ 40',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9,ferr:50,tsat:40,sbp:120}},[['không bổ sung sắt',m('iron','noind')]]);
A('ck','CK62 Hb 9,5 – thiếu ferritin/TSAT','Yêu cầu: thiếu dữ liệu không coi là bình thường',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9.5,sbp:120}},[['sắt: chưa đủ dữ liệu',m('iron','nodata')],['ESA: chưa đủ dữ liệu',m('esa','nodata')]]);
A('ck','CK63 Đủ sắt, chưa loại trừ nguyên nhân khác','KDIGO 2026: chỉ ESA khi không còn nguyên nhân điều chỉnh được',{a:'A2',cm:['anemia'],v:{egfr:40,hb:9.5,ferr:400,tsat:30,sbp:120}},[['ESA chưa đủ điều kiện',m('esa','notyet')]]);
A('ck','CK64 Đủ sắt, đã loại trừ, Hb 10,0','KDIGO 2026: thường ở Hb ≤ 8,5–10',{a:'A2',cm:['anemia','excl'],v:{egfr:40,hb:10.0,ferr:400,tsat:30,sbp:120}},[['ESA ưu tiên',m('esa','prio')]]);
A('ck','CK65 Hb 10,1','KDIGO 2026',{a:'A2',cm:['anemia','excl'],v:{egfr:40,hb:10.1,ferr:400,tsat:30,sbp:120}},[['ESA không chỉ định',m('esa','noind')]]);
A('ck','CK66 ESA khi THA không kiểm soát','Tờ HDSD epoetin: chống chỉ định',{a:'A2',cm:['anemia','excl','uhtn'],v:{egfr:40,hb:9,ferr:400,tsat:30,sbp:185}},[['chống chỉ định',m('esa','ci')],['không thẻ ESA',x=>!cards(x).includes('epo')]]);
A('ck','CK67 ESA khi đột quỵ/huyết khối','KDIGO 2026: tạm ngừng ESA khi đột quỵ/huyết khối',{a:'A2',cm:['anemia','excl','thromb'],v:{egfr:40,hb:9,ferr:400,tsat:30,sbp:130}},[['chống chỉ định',m('esa','ci')]]);
A('ck','CK68 ESA khi ung thư đang hoạt động','KDIGO 2026: cân nhắc kỹ',{a:'A2',cm:['anemia','excl','cancer'],v:{egfr:40,hb:9,ferr:400,tsat:30,sbp:130}},[['hội chẩn',m('esa','consult')]]);
/* ===================== CKD – MBD ===================== */
A('ck','CK69 P 1,8 – mới 1 lần đo','KDIGO 2017 Rec 4.1.1, 4.1.5: quyết định theo chuỗi, P tăng kéo dài/tiến triển',{a:'A2',cm:['mbd'],v:{egfr:20,p:1.8,ca:2.3,pth:200,sbp:120}},[['thuốc gắn: chưa đủ điều kiện',m('pbind','notyet')]]);
A('ck','CK70 P 1,8 tăng kéo dài, Ca 2,3','KDIGO 2017 Rec 4.1.5–4.1.6',{a:'A2',cm:['mbd','ppers'],v:{egfr:20,p:1.8,ca:2.3,pth:200,sbp:120}},[['thuốc gắn ưu tiên',m('pbind','prio')]]);
A('ck','CK71 P tăng kéo dài + Ca 2,7','KDIGO 2017 Rec 4.1.3, 4.1.6: tránh tăng Ca, hạn chế thuốc gắn chứa Ca',{a:'A2',cm:['mbd','ppers'],v:{egfr:20,p:1.9,ca:2.7,pth:300,sbp:120}},[['thẻ sevelamer',x=>cards(x).includes('sevel')],['không thẻ calci carbonat',x=>!cards(x).includes('caco3')],['calcitriol chống chỉ định',m('vitd','ci')]]);
A('ck','CK72 P tăng kéo dài, chưa có Ca','Yêu cầu: không mặc định bình thường',{a:'A2',cm:['mbd','ppers'],v:{egfr:20,p:1.9,pth:300,sbp:120}},[['không thẻ calci carbonat',x=>!cards(x).includes('caco3')]]);
A('ck','CK73 Chưa lọc, PTH tăng tiến triển','KDIGO 2017 Rec 4.2.2: không calcitriol thường quy',{a:'A2',cm:['mbd','pthup'],v:{egfr:20,p:1.3,ca:2.3,pth:400,sbp:120}},[['calcitriol hội chẩn',m('vitd','consult')]]);
/* ===================== CKD – khác ===================== */
A('ck','CK74 Suy tim EF giảm, eGFR 45, K 4,6','ESC 2021/2023',{a:'A1',cm:['hfr'],v:{egfr:45,k:4.6,sbp:115,age:60}},[['MRA phối hợp',m('smra','comb')],['chẹn beta phối hợp',m('bb','comb')],['SGLT2i ưu tiên',m('sglt2','prio')]]);
A('ck','CK75 Suy tim EF giảm, eGFR 29','ESC: không khởi MRA khi eGFR < 30',{a:'A1',cm:['hfr'],v:{egfr:29,k:4.6,sbp:115}},[['MRA chưa đủ điều kiện',m('smra','notyet')]]);
A('ck','CK76 Statin 50 tuổi, eGFR 50','KDIGO 2013 Rec 2.1.1',{a:'A1',v:{egfr:50,age:50,k:4,sbp:118}},[['ưu tiên',m('statin','prio')]]);
A('ck','CK77 Statin 49 tuổi, không ĐTĐ','KDIGO 2013 Rec 2.2',{a:'A2',v:{egfr:50,age:49,k:4,sbp:118}},[['không chỉ định (theo nguy cơ 10 năm)',m('statin','noind')]]);
A('ck','CK78 Rosuvastatin khi eGFR 25','Tờ HDSD châu Âu: CCĐ CrCl < 30',{a:'A2',v:{egfr:25,age:60,k:4,sbp:118}},[['không thẻ rosuvastatin',x=>!cards(x).includes('rosu')]]);
A('ck','CK79 Chạy thận, chưa dùng statin','KDIGO 2013 Rec 2.3.1',{g:'HD',v:{age:60,k:5}},[['không khởi trị',m('statin','noind')]]);
A('ck','CK80 Gút','KDIGO 2024; ACR 2020',{a:'A2',cm:['gout'],v:{egfr:25,k:4,sbp:118}},[['allopurinol ưu tiên',m('allo','prio')],['liều 50 mg khi eGFR < 30',x=>R.drugObj({d:'allo'},x.ctx).start.startsWith('50')]]);
A('ck','CK81 Tăng acid uric không triệu chứng','KDIGO 2024 (2D)',{a:'A2',cm:['hua'],v:{egfr:25,k:4,sbp:118}},[['không điều trị',m('allo','noind')]]);
A('ck','CK82 HCO3 18','KDIGO 2024: điều trị khi < 18',{a:'A2',v:{egfr:40,hco3:18,sbp:118}},[['không thuốc',m('bicarb','noind')]]);
A('ck','CK83 HCO3 17','KDIGO 2024',{a:'A2',v:{egfr:40,hco3:17,sbp:118}},[['bicarbonat ưu tiên',m('bicarb','prio')]]);
A('ck','CK84 Thiazide đang dùng, eGFR 25','Tờ HDSD indapamid: CCĐ CrCl < 30',{a:'A2',cm:['htn'],med:['thz'],v:{egfr:25,k:4,sbp:150}},[['tạm ngừng/đổi',m('thz','hold')]]);
A('ck','CK85 NSAID + ARB + lợi tiểu','KDIGO 2024; "triple whammy"',{a:'A2',cm:['htn'],med:['nsaid','arb','loop'],v:{egfr:40,k:4,sbp:140}},[['NSAID cần ngừng',m('nsaid','hold')]]);
A('ck','CK86 Phù phổi ở G5','KDIGO 2024',{a:'A3',cm:['htn','edema'],pe:true,v:{egfr:12,k:5.0,uo:300,sbp:170}},[['cảnh báo phù phổi',has('PHÙ PHỔI')],['lợi tiểu cấp cứu',m('loop','er')],['mục cấp cứu đứng đầu',x=>secs(x)[0]==='er']]);
A('ck','CK87 Chạy thận vô niệu đang lợi tiểu','Sinh lý',{g:'HD',cm:['edema'],med:['loop'],v:{uo:50}},[['lợi tiểu không chỉ định',m('loop','noind')]]);
A('ck','CK88 Thiếu xác nhận ≥ 3 tháng','KDIGO 2024 PP 1.1.3.1',{dur:null,g:'G3a',a:'A2'},[['chưa đủ dữ liệu',st('miss')]]);
A('ck','CK89 G2 A1 không dấu tổn thương','KDIGO 2024 định nghĩa CKD',{g:'G2',a:'A1'},[['chưa đủ tiêu chuẩn CKD',st('notckd')]]);
A('ck','CK90 Toàn vẹn – ca G5 báo lỗi',  'Nguyên tắc an toàn của yêu cầu',{a:'A3',cm:['htn','t2d','edema'],v:{egfr:9,k:5.6,sbp:160}},XC);
A('ck','CK91 Toàn vẹn – đa bệnh G3b','Nguyên tắc an toàn của yêu cầu',{a:'A3',cm:['htn','t2d','hfr','edema','anemia','acid','mbd','ppers'],med:['arb','rasmax'],v:{egfr:35,k:5.3,hb:9,ferr:80,tsat:15,hco3:16,p:1.7,ca:2.3,age:70,sbp:150}},XC);
/* ===================== AKI ===================== */
/* ===================== v2.9.2 – THA trong CKD G4–G5, lọc máu, THA kháng trị, logic nguy hiểm ===================== */
const hc=d=>o=>cards(o).includes(d), nc=d=>o=>!cards(o).includes(d), hs=k=>o=>secs(o).includes(k), nt=t=>o=>!o.alerts.some(a=>a[1].includes(t));
const cpN=n=>o=>!(txt(o).split('THUỐC ĐỀ XUẤT')[1]||'').split('LỰA CHỌN THAY THẾ')[0].includes(n);
const dose=(d,f,t)=>o=>String(R.drugObj({d},o.ctx)[f]).includes(t);
const RH={a:'A2',cm:['htn','adh','wce','volx'],med:['acei','ccb','thz','htnmax'],bpm:'ostd'};
A('ck','CK92 G5 chưa lọc VÔ NIỆU + phù: không đề xuất furosemide','Tờ HDSD furosemide (CCĐ vô niệu); yêu cầu an toàn #1',{a:'A3',cm:['htn','edema','anur'],v:{egfr:8,k:5.0,sbp:160}},[['lợi tiểu quai chống chỉ định',m('loop','ci')],['không có thẻ furosemide',nc('furo')],['không có thẻ torasemide',nc('torse')],['cảnh báo vô niệu',has('Vô niệu')],['bản sao không có furosemide',cpN('Furosemide')]]);
A('ck','CK93 G5 chưa lọc, nước tiểu 60 mL/24 giờ + phù phổi','Yêu cầu #1–#2: không lợi tiểu khi vô niệu; không tự kết luận lọc máu',{a:'A3',cm:['htn','edema'],pe:true,v:{egfr:7,k:5.2,sbp:170,uo:60}},[['không furosemide',nc('furo')],['hội chẩn thận khẩn',has('hội chẩn thận KHẨN')],['không còn câu "LỌC MÁU CẤP (siêu lọc)"',nt('LỌC MÁU CẤP (siêu lọc)')]]);
A('ck','CK94 G5 chưa lọc, còn nước tiểu 900 mL + phù phổi','ESC HF; KDIGO: furosemide TM khi còn bài niệu',{a:'A3',cm:['htn','edema'],pe:true,v:{egfr:9,k:5.0,sbp:170,uo:900}},[['furosemide cấp cứu',m('loop','er')],['có thẻ furosemide',hc('furo')],['không kết luận lọc máu',nt('LỌC MÁU CẤP (siêu lọc)')]]);
A('ck','CK95 Chạy thận vô niệu + phù phổi','KDIGO: lợi tiểu vô tác dụng khi vô niệu – siêu lọc',{g:'HD',cm:['htn','edema'],pe:true,v:{k:5.0,sbp:170,uo:50}},[['lợi tiểu: không chỉ định',m('loop','noind')],['liên hệ siêu lọc',has('siêu lọc khẩn')],['không thẻ furosemide',nc('furo')]]);
A('ck','CK96 Lọc màng bụng còn 600 mL nước tiểu + phù','ISPD 2020',{g:'PD',cm:['edema'],v:{k:4.2,uo:600}},[['lợi tiểu quai ưu tiên',m('loop','prio')],['có thẻ furosemide',hc('furo')]]);
A('ck','CK97 Chạy thận, chưa biết nước tiểu, phù','Yêu cầu: ô trống ≠ còn nước tiểu',{g:'HD',cm:['edema'],v:{k:4.5}},[['lợi tiểu: chưa đủ dữ liệu',m('loop','nodata')],['không thẻ furosemide',nc('furo')]]);
A('ck','CK98 G5 chưa lọc, ĐANG dùng ARB → thẻ perindopril thay thế: liều CrCl < 15 chưa lọc máu','Tờ HDSD Coversyl Arginine: chỉ có liều cho người chạy thận',{a:'A3',cm:['htn'],med:['arb'],v:{egfr:10,k:4.6,sbp:140}},[['ARB tiếp tục',m('ras','cont')],['perindopril KHÔNG có liều chưa lọc máu',dose('perin','start','KHÔNG có liều')],['không ghi liều "ngày lọc" cho người chưa lọc',o=>!String(R.drugObj({d:'perin'},o.ctx).start).includes('ngày lọc')]]);
A('ck','CK99 Chạy thận, đang dùng ACEi – liều perindopril','Tờ HDSD: 2,5 mg ngày lọc, sau lọc',{g:'HD',cm:['htn'],med:['acei'],v:{k:4.8,sbp:150}},[['ACEi tiếp tục',m('ras','cont')],['liều ngày lọc, sau lọc',dose('perin','start','SAU buổi lọc')],['enalapril sau lọc',dose('enal','start','SAU lọc')]]);
A('ck','CK100 G5 chưa lọc, K 6,8, đang dùng ARB','UKKA 2023; NICE NG203',{a:'A3',cm:['htn'],med:['arb'],v:{egfr:9,k:6.8,sbp:150}},[['cảnh báo cấp cứu K',has('CẤP CỨU')],['ARB tạm ngừng',m('ras','hold')],['không thẻ losartan',nc('losar')]]);
A('ck','CK101 G5 chưa lọc, K 5,6, THA, chưa dùng ACEi/ARB','NICE NG203: không khởi trị khi K > 5,0',{a:'A3',cm:['htn','uok'],v:{egfr:12,k:5.6,sbp:160}},[['ACEi/ARB chưa đủ điều kiện',m('ras','notyet')],['không thẻ losartan',nc('losar')],['không thẻ ACEi thay thế',o=>['perin','rami','enal','valsa','telmi','cande'].every(d=>!cards(o).includes(d))],['amlodipin đề xuất',hc('amlo')],['lợi tiểu quai cho THA eGFR < 30',hc('furo')]]);
A('ck','CK102 G4 eGFR 22 THA 150: lợi tiểu quai, không indapamid','KDIGO 2021; tờ HDSD indapamid CCĐ CrCl < 30',{a:'A2',cm:['htn','uok'],v:{egfr:22,k:4.6,sbp:150},bpm:'ostd'},[['có furosemide',hc('furo')],['có torasemide thay thế',hc('torse')],['không thẻ indapamid',nc('indap')],['không thẻ chlorthalidon',nc('chlor')]]);
A('ck','CK103 G3a eGFR 50 THA 140: thiazide-like','KDIGO 2021',{a:'A2',cm:['htn'],med:['arb','ccb'],v:{egfr:50,k:4.4,sbp:140},bpm:'ostd'},[['indapamid',hc('indap')],['chlorthalidon thay thế',hc('chlor')]]);
A('ck','CK104 HA 132 đo THƯỜNG QUY – không tự tăng thuốc','KDIGO 2021 PP 1.1 (đo chuẩn hóa)',{a:'A2',cm:['htn'],med:['arb'],v:{egfr:50,k:4.4,sbp:132},bpm:'orou'},[['chẹn kênh calci: chưa đủ dữ liệu',m('ccb','nodata')],['không thẻ amlodipin',nc('amlo')]]);
A('ck','CK105 HA 118 đo chuẩn hóa – đạt đích, không thêm thuốc (dương tính giả)','KDIGO 2021',{a:'A2',cm:['htn'],med:['arb'],v:{egfr:50,k:4.4,sbp:118},bpm:'ostd'},[['không thẻ amlodipin',nc('amlo')],['không thẻ indapamid',nc('indap')]]);
A('ck','CK106 THA kháng trị eGFR 40, K 4,2, đã loại trừ kháng trị giả','ESC 2024; ESH 2023 (eGFR > 30); PATHWAY-2; AHA 2018',Object.assign({},RH,{v:{egfr:40,k:4.2,sbp:148}}),[['spironolacton phối hợp',m('smra','comb')],['có thẻ spironolacton',hc('spiro')],['mục THA kháng trị',hs('rhtn')],['eplerenon bị chặn (FDA THA: CrCl < 50)',nc('eple')]]);
A('ck','CK107 THA kháng trị eGFR 55 – eplerenon được làm thay thế','FDA Inspra (THA: CrCl ≥ 50)',Object.assign({},RH,{v:{egfr:55,k:4.2,sbp:148}}),[['có thẻ eplerenon',hc('eple')]]);
A('ck','CK108 THA kháng trị nhưng K 5,3 – không spironolacton','Yêu cầu an toàn #4; tờ HDSD',Object.assign({},RH,{v:{egfr:40,k:5.3,sbp:150}}),[['MRA chống chỉ định',m('smra','ci')],['không thẻ spironolacton',nc('spiro')],['bản sao không có spironolacton',cpN('Spironolacton')]]);
A('ck','CK109 THA nghi kháng trị nhưng CHƯA loại trừ kháng trị giả','AHA 2018',{a:'A2',cm:['htn'],med:['acei','ccb','thz','htnmax'],bpm:'ostd',v:{egfr:40,k:4.2,sbp:150}},[['MRA chưa đủ điều kiện',m('smra','notyet')],['không thẻ spironolacton',nc('spiro')]]);
A('ck','CK110 ≥ 3 nhóm nhưng chưa xác nhận liều tối đa','AHA 2018',{a:'A2',cm:['htn','adh','wce','volx'],med:['acei','ccb','thz'],bpm:'ostd',v:{egfr:40,k:4.2,sbp:150}},[['MRA chưa đủ điều kiện',m('smra','notyet')]]);
A('ck','CK111 THA kháng trị G4 eGFR 22','ESH 2023 (chlorthalidon khi eGFR < 30); CLICK; tờ HDSD châu Âu',{a:'A2',cm:['htn','adh','wce','volx','uok'],med:['arb','ccb','loop','htnmax'],bpm:'ostd',v:{egfr:22,k:4.4,sbp:150}},[['MRA cần hội chẩn',m('smra','consult')],['chlorthalidon cần hội chẩn',m('chlor','consult')],['không thẻ chlorthalidon',nc('chlor')]]);
A('ck','CK112 THA kháng trị dai dẳng: đã dùng MRA + chẹn beta','ESC 2024; ESH 2023; AHA 2018',Object.assign({},RH,{med:['acei','ccb','thz','smra','bb','htnmax'],v:{egfr:45,k:4.6,sbp:150,hr:70}}),[['clonidin thay thế',hc('clon')],['hydralazin thay thế',hc('hydra')],['minoxidil cần hội chẩn',m('minox','consult')],['không thẻ minoxidil',nc('minox')]]);
A('ck','CK113 Đang dùng hydralazin không kèm chẹn beta','Tờ HDSD hydralazin/minoxidil',{a:'A2',cm:['htn'],med:['arb','vasod'],v:{egfr:45,k:4.4,sbp:140}},[['cần hội chẩn',m('vasod','consult')]]);
A('ck','CK114 Suy tim EF giảm đang dùng verapamil','ESC: non-DHP CCĐ ở HFrEF',{a:'A2',cm:['htn','hfr'],med:['nondhp'],v:{egfr:40,k:4.4,sbp:140}},[['verapamil/diltiazem chống chỉ định',m('ndhp','ci')],['không thẻ verapamil',nc('vera')]]);
A('ck','CK115 Rung nhĩ: đang dùng chẹn beta + verapamil','ESC 2024 – tránh phối hợp',{a:'A2',cm:['htn','af'],med:['bb','nondhp'],v:{egfr:40,k:4.4,sbp:135,hr:62}},[['cần hội chẩn',m('ndhp','consult')]]);
A('ck','CK116 Bệnh mạch vành + nhịp 45','Tờ HDSD bisoprolol',{a:'A2',cm:['htn','cad'],v:{egfr:40,k:4.4,sbp:140,hr:45}},[['chẹn beta chống chỉ định',m('bb','ci')],['không thẻ bisoprolol',nc('biso')]]);
A('ck','CK117 Bệnh mạch vành, nhịp 72: chẹn beta','ESC 2024',{a:'A2',cm:['htn','cad'],v:{egfr:40,k:4.4,sbp:140,hr:72}},[['chẹn beta phối hợp',m('bb','comb')],['có thẻ bisoprolol',hc('biso')],['carvedilol thay thế',hc('carv')]]);
A('ck','CK118 HA 190 không tổn thương cơ quan đích','ESC 2024',{a:'A2',cm:['htn'],v:{egfr:40,k:4.4,sbp:190}},[['cảnh báo không hạ nhanh',has('KHÔNG hạ HA nhanh')],['không báo THA cấp cứu',nt('THA CẤP CỨU')]]);
A('ck','CK119 HA 200 + tổn thương cơ quan đích cấp','ESC 2024',{a:'A2',cm:['htn','tod'],v:{egfr:40,k:4.4,sbp:200}},[['THA cấp cứu',has('THA CẤP CỨU')]]);
A('ck','CK120 Chạy thận + THA: KDIGO 2021 không áp dụng','KDIGO 2021 (phạm vi); ESH 2023',{g:'HD',cm:['htn'],v:{k:4.8,sbp:165}},[['ghi chú phạm vi',o=>o.sections.some(s=>s.key==='htn'&&s.notes.some(n=>n.includes('KHÔNG áp dụng')))],['không MRA tự động',no('smra')]]);
A('ck','CK121 G5 vô niệu đang dùng thiazide','Tờ HDSD (CCĐ vô niệu)',{a:'A3',cm:['htn','anur'],med:['thz'],v:{egfr:8,k:4.8,sbp:150}},[['thiazide chống chỉ định',m('thz','ci')]]);
A('ck','CK122 Đang dùng ACEi + ARB','KDIGO 2024 – không phối hợp',{a:'A3',cm:['htn'],med:['acei','arb'],v:{egfr:40,k:4.6,sbp:140}},[['chống chỉ định phối hợp',m('ras','ci')],['không thẻ ACEi/ARB nào',o=>['losar','perin','rami','enal','valsa','telmi','cande'].every(d=>!cards(o).includes(d))]]);
A('ck','CK123 Có thai: ARB/ACEi thay thế bị chặn','Tờ HDSD',{a:'A3',cm:['htn','preg'],v:{egfr:50,k:4.4,sbp:145}},[['ACEi/ARB chống chỉ định',m('ras','ci')],['không thẻ telmisartan',nc('telmi')]]);
A('ck','CK124 G5 chưa lọc, phù, chưa xác nhận bài niệu','Yêu cầu an toàn: cảnh báo khi chưa biết nước tiểu',{a:'A3',cm:['htn','edema'],v:{egfr:9,k:4.8,sbp:150}},[['cảnh báo chưa xác nhận bài niệu',o=>o.M.loop.why.includes('Chưa xác nhận bài niệu')]]);
A('ck','CK125 Toàn vẹn – THA kháng trị phức tạp',' Nguyên tắc an toàn',Object.assign({},RH,{cm:['htn','adh','wce','volx','cad','t2d','edema'],med:['acei','ccb','thz','bb','htnmax','nsaid'],v:{egfr:35,k:4.9,sbp:160,hr:58,uacr:400}}),XC);
A('ck','CK126 Toàn vẹn – G5 vô niệu đa vấn đề','Nguyên tắc an toàn',{a:'A3',cm:['htn','edema','anur','t2d','anemia','hk'],pe:true,med:['arb','loop','thz','smra'],v:{egfr:6,k:6.6,sbp:185,hb:8}},XC);
A('ak','AK01 Không dữ liệu','Yêu cầu',{},[['chưa đủ dữ liệu',st('miss')]]);
A('ak','AK02 +26,5 µmol/L trong 48 giờ','KDIGO 2012: ≥ 0,3 mg/dL (26,5 µmol/L) trong 48 giờ',{tw:'48h',vol:'eu',v:{cb:100,cc:126.5}},[['GĐ 1',x=>x.G.s===1]]);
A('ak','AK03 +26 µmol/L','KDIGO 2012',{tw:'48h',v:{cb:100,cc:126}},[['chưa đủ tiêu chuẩn',st('none')]]);
A('ak','AK04 Gấp 1,5 lần trong 7 ngày','KDIGO 2012',{tw:'7d',vol:'eu',v:{cb:100,cc:150}},[['GĐ 1',x=>x.G.s===1]]);
A('ak','AK05 Gấp 2,0 lần','KDIGO 2012',{tw:'7d',vol:'eu',v:{cb:100,cc:200}},[['GĐ 2',x=>x.G.s===2]]);
A('ak','AK06 Gấp 3,0 lần','KDIGO 2012',{tw:'7d',vol:'eu',v:{cb:100,cc:300}},[['GĐ 3',x=>x.G.s===3]]);
A('ak','AK07 Creatinin 354 µmol/L (4,0 mg/dL) trên nền 200','KDIGO 2012: ≥ 4,0 mg/dL → GĐ 3',{tw:'7d',vol:'eu',v:{cb:200,cc:354}},[['GĐ 3',x=>x.G.s===3]]);
A('ak','AK08 Nước tiểu 0,42 mL/kg/giờ trong 6 giờ','KDIGO 2012',{v:{wt:60,uml:150,uh:6}},[['GĐ 1',x=>x.G.s===1]]);
A('ak','AK09 0,42 mL/kg/giờ trong 12 giờ','KDIGO 2012',{v:{wt:60,uml:300,uh:12}},[['GĐ 2',x=>x.G.s===2]]);
A('ak','AK10 0,28 mL/kg/giờ trong 24 giờ','KDIGO 2012',{v:{wt:60,uml:400,uh:24}},[['GĐ 3',x=>x.G.s===3]]);
A('ak','AK11 Vô niệu 12 giờ','KDIGO 2012',{st:['anur'],v:{uh:12,wt:60,uml:0}},[['GĐ 3',x=>x.G.s===3]]);
A('ak','AK12 Mất nước 90→200 µmol/L/48 giờ','KDIGO 2012 Rec 3.1.1, 3.4.2',{tw:'48h',vol:'hypo',st:['dehyd'],v:{cb:90,cc:200,k:5.1,sbp:100}},[['GĐ 2',x=>x.G.s===2],['bù dịch ưu tiên',m('fluid','prio')],['lợi tiểu không chỉ định',m('loop','noind')],['kháng sinh không chỉ định',m('abx','noind')]]);
A('ak','AK13 Phù phổi + K 6,8 không biến đổi điện tim','KDIGO 2012; UKKA 2023',{tw:'7d',vol:'over',st:['pe'],v:{cb:100,cc:350,k:6.8}},[['không bù dịch',m('fluid','ci')],['lợi tiểu cấp cứu',m('loop','er')],['insulin–glucose cấp cứu',m('insg','er')],['calci KHÔNG dùng (không biến đổi điện tim)',no('ca')],['hội chẩn khẩn (chưa đánh giá đáp ứng)',x=>x.krt==='urgent']]);
A('ak','AK14 K 6,8 + biến đổi điện tim','UKKA 2023: calci khi có biến đổi điện tim',{tw:'7d',vol:'eu',st:['ecg'],v:{cb:100,cc:350,k:6.8}},[['calci gluconat cấp cứu',m('ca','er')]]);
A('ak','AK15 K 6,2','UKKA 2023: vừa – theo lâm sàng',{tw:'48h',vol:'eu',v:{cb:80,cc:180,k:6.2}},[['insulin–glucose: cân nhắc',m('insg','comb')],['không calci',no('ca')]]);
A('ak','AK16 K 5,7','UKKA 2023: nhẹ – không cần xử trí cấp',{tw:'48h',vol:'eu',v:{cb:80,cc:180,k:5.7}},[['không insulin–glucose',no('insg')],['chất gắn K cân nhắc',m('kbind','comb')]]);
A('ak','AK17 K 6,8 không đáp ứng điều trị nội khoa','KDIGO 2012 Rec 5.1.1',{tw:'7d',vol:'eu',st:['refr'],v:{cb:100,cc:350,k:6.8}},[['LỌC MÁU CẤP CỨU',x=>x.krt==='emerg']]);
A('ak','AK18 Phù phổi không đáp ứng lợi tiểu','KDIGO 2012 Rec 5.1.1',{tw:'7d',vol:'over',st:['pe','refr'],v:{cb:100,cc:350}},[['LỌC MÁU CẤP CỨU',x=>x.krt==='emerg']]);
A('ak','AK19 GĐ 1 không biến chứng','STARRT-AKI: không lọc máu chỉ vì creatinin',{tw:'48h',vol:'eu',v:{cb:100,cc:140,k:4.5}},[['theo dõi đáp ứng nội khoa',x=>x.krt==='monitor']]);
A('ak','AK20 Sốc nhiễm khuẩn','SSC; KDIGO 2012 Rec 3.1.2',{tw:'48h',vol:'hypo',st:['sepsis','shock'],v:{cb:80,cc:190}},[['vận mạch',m('vaso','er')],['bù dịch',m('fluid','prio')],['kháng sinh',m('abx','er')],['mục sốc đứng đầu',x=>secs(x)[0]==='shock']]);
A('ak','AK21 Nhiễm khuẩn, quá tải dịch','SSC: không áp dụng 30 mL/kg khi quá tải',{tw:'48h',vol:'over',st:['sepsis'],v:{cb:80,cc:190,sbp:110}},[['không bù dịch',m('fluid','ci')]]);
A('ak','AK22 Tắc nghẽn','KDIGO 2012',{tw:'48h',vol:'eu',st:['post'],v:{cb:90,cc:180}},[['mục tắc nghẽn',x=>secs(x).includes('obst')]]);
A('ak','AK23 AKI trên CKD 180→400 µmol/L','KDIGO 2012',{tw:'7d',vol:'eu',st:['ckd'],v:{cb:180,cc:400}},[['GĐ 3',x=>x.G.s===3]]);
A('ak','AK24 pH 7,15, PaCO2 40, HCO3 12, GĐ 2','BICARICU-2: pH ≤ 7,20, PaCO2 ≤ 45, HCO3 ≤ 20, AKI GĐ 2–3',{tw:'48h',vol:'eu',st:['acid'],v:{cb:80,cc:180,ph:7.15,pco2:40,hco3:12}},[['bicarbonat có thể phối hợp',m('bicarb','comb')]]);
A('ak','AK25 pH 7,15 nhưng PaCO2 55','BICARICU-2 loại trừ PaCO2 > 45',{tw:'48h',vol:'eu',st:['acid'],v:{cb:80,cc:180,ph:7.15,pco2:55,hco3:18}},[['không chỉ định',m('bicarb','noind')]]);
A('ak','AK26 pH 7,15 chưa có PaCO2','Yêu cầu: thiếu dữ liệu',{tw:'48h',vol:'eu',st:['acid'],v:{cb:80,cc:180,ph:7.15,hco3:12}},[['chưa đủ dữ liệu',m('bicarb','nodata')]]);
A('ak','AK27 Toan ceton ĐTĐ pH 7,1','Đồng thuận cấp cứu tăng đường huyết 2024: bicarbonat khi pH < 7,0',{tw:'48h',vol:'hypo',st:['acid','dka'],v:{cb:80,cc:180,ph:7.1,pco2:25,hco3:6}},[['không chỉ định',m('bicarb','noind')]]);
A('ak','AK28 pH 7,15 GĐ 1','BICARICU-2 chỉ GĐ 2–3',{tw:'48h',vol:'eu',st:['acid'],v:{cb:80,cc:130,ph:7.15,pco2:40,hco3:12}},[['không chỉ định',m('bicarb','noind')]]);
A('ak','AK29 pH 7,15 GĐ 2 + quá tải','Tải natri – dịch',{tw:'48h',vol:'over',st:['acid'],v:{cb:80,cc:180,ph:7.15,pco2:40,hco3:12}},[['hội chẩn',m('bicarb','consult')]]);
A('ak','AK30 Thuốc đang dùng, AKI GĐ 2 giảm thể tích','KDIGO 2012; nguyên tắc ngày ốm',{tw:'48h',vol:'hypo',med:['ras','nsaid','metf','diu','amg','sglt2'],v:{cb:80,cc:180}},[['ACEi/ARB tạm ngừng',m('h_ras','hold')],['NSAID ngừng',m('h_nsaid','hold')],['metformin tạm ngừng',m('h_metf','hold')],['lợi tiểu tạm ngừng',m('h_diu','hold')],['SGLT2i tạm ngừng',m('h_sglt2','hold')]]);
A('ak','AK31 Đang lợi tiểu, quá tải','KDIGO 2012 Rec 3.4.2',{tw:'48h',vol:'over',med:['diu'],v:{cb:80,cc:180}},[['tiếp tục',m('h_diu','cont')]]);
A('ak','AK32 ACEi/ARB, AKI GĐ 1, huyết động ổn, K bình thường','Cá thể hóa (yêu cầu) – không có khuyến cáo ngừng bắt buộc',{tw:'48h',vol:'eu',med:['ras'],v:{cb:100,cc:140,k:4.5,sbp:130}},[['cân nhắc theo bối cảnh (không tự động ngừng)',m('h_ras','consult')]]);
A('ak','AK33 Chỉ có K 7,0','Cấp cứu vẫn hiển thị khi chưa phân độ',{v:{k:7.0}},[['có phác đồ cấp cứu',x=>x.status==='ok'&&secs(x)[0]==='hk']]);
A('ak','AK34 Chưa chọn tình trạng dịch','Yêu cầu: không tự bù dịch',{tw:'48h',v:{cb:80,cc:180}},[['bù dịch: chưa đủ dữ liệu',m('fluid','nodata')]]);
A('ak','AK35 Vừa giảm thể tích vừa phù phổi','Dữ liệu mâu thuẫn – ưu tiên an toàn',{tw:'48h',vol:'hypo',st:['pe'],v:{cb:80,cc:180}},[['không bù dịch',m('fluid','ci')],['cảnh báo mâu thuẫn',has('mâu thuẫn')]]);
A('ak','AK36 Biến chứng ure huyết','KDIGO 2012 Rec 5.1.1',{tw:'7d',vol:'eu',st:['uremic'],v:{cb:80,cc:180}},[['LỌC MÁU CẤP CỨU',x=>x.krt==='emerg']]);
A('ak','AK38 AKI vô niệu + quá tải: không tự đề xuất furosemide','Tờ HDSD furosemide; KDIGO 2012',{tw:'48h',vol:'over',st:['anur','edema'],v:{cb:90,cc:300,wt:60,uml:30,uh:12}},[['lợi tiểu cần hội chẩn',m('loop','consult')],['hội chẩn thận khẩn',x=>x.krt!=='monitor']]);
A('ak','AK39 AKI trên CKD: K 6,7 + phù phổi không đáp ứng điều trị','KDIGO 2012 Rec 5.1.1; UKKA 2023',{tw:'48h',vol:'over',st:['pe','ckd','refr'],v:{cb:180,cc:420,k:6.7}},[['LỌC MÁU CẤP CỨU',x=>x.krt==='emerg'],['cảnh báo K',has('CẤP CỨU')]]);
A('ak','AK40 AKI trên CKD: K 5,8, không biến đổi điện tim (âm tính giả/dương tính giả)','UKKA 2023',{tw:'48h',vol:'eu',st:['ckd'],v:{cb:180,cc:300,k:5.8}},[['không báo cấp cứu K',o=>!o.alerts.some(a=>a[1].includes('CẤP CỨU'))],['không lọc máu cấp cứu',x=>x.krt!=='emerg']]);
A('ak','AK37 Toàn vẹn – AKI đa vấn đề','Nguyên tắc an toàn',{tw:'7d',vol:'over',st:['pe','acid','sepsis'],med:['ras','nsaid'],v:{cb:100,cc:350,k:6.8,ph:7.1,pco2:40,hco3:10,sbp:85}},XC);
})();

/* ===== AI tự thẩm định (v2.9.2) – KHÔNG thay thế thẩm định của bác sĩ/dược sĩ ===== */
const INV=(()=>{const R=RENALX;
const cards=o=>o.sections.flatMap(s=>s.items.filter(i=>!i.nocard&&R.STS[i.r.status][2]).map(i=>i.d));
const copyRx=o=>{const t=R.outText('T','h',o,o.ctx||{eg:null});return (t.split('THUỐC ĐỀ XUẤT')[1]||'').split('LỰA CHỌN THAY THẾ')[0];};
const INV=[
 ['Thẻ đề xuất luôn có trạng thái đề xuất',(o)=>o.sections.every(s=>s.items.every(i=>i.nocard||R.STS[i.r.status][2]))],
 ['Không thuốc nào hai thẻ (trừ furosemide cấp cứu/quá tải)',o=>{const c=cards(o).filter(d=>d!=='furo');return new Set(c).size===c.length}],
 ['Không thẻ nào bị lớp GUARD chặn',o=>cards(o).every(d=>!(R.GUARD[d]&&R.GUARD[d](o.ctx)))],
 ['Vô niệu chưa lọc máu: không thẻ lợi tiểu',(o)=>!(o.ctx&&o.ctx.anuric&&!o.ctx.dial)||['furo','torse','bume','indap','chlor','thzadd'].every(d=>!cards(o).includes(d))],
 ['K > 5,0: không thẻ spironolacton/eplerenon mới',o=>!(o.ctx&&o.ctx.K>5.0&&!o.ctx.on('smra'))||!cards(o).some(d=>d==='spiro'||d==='eple')],
 ['K ≥ 6,0: ACEi/ARB không ở trạng thái đề xuất',o=>!(o.ctx&&o.ctx.K>=6.0)||!['prio','comb','cont'].includes(o.meds.ras)],
 ['Không đề xuất đồng thời ACEi và ARB (chỉ 1 thẻ chính, còn lại "thay thế")',o=>o.sections.flatMap(s=>s.items).filter(i=>['losar','perin','rami','enal','valsa','telmi','cande'].includes(i.d)&&!i.nocard&&R.STS[i.r.status][2]&&i.r.status!=='alt').length<=1],
 ['Suy tim EF giảm: không thẻ verapamil/diltiazem',o=>!(o.ctx&&o.ctx.hfr)||!cards(o).some(d=>d==='vera'||d==='dilt')],
 ['Có thai: không thẻ ACEi/ARB/finerenone/SGLT2i/statin',o=>!(o.ctx&&o.ctx.preg)||!cards(o).some(d=>['losar','perin','rami','enal','valsa','telmi','cande','finer','empa','dapa','atorva','rosu'].includes(d))],
 ['Bản sao "THUỐC ĐỀ XUẤT" không chứa thuốc CCĐ/chưa đủ điều kiện',o=>{const t=copyRx(o);return o.sections.flatMap(s=>s.items.filter(i=>['ci','notyet','nodata','hold'].includes(i.r.status)&&i.d).map(i=>R.RXD[i.d].n)).every(n=>!t.includes(n))}],
 ['Không có câu kết luận lọc máu chỉ từ phù phổi',o=>!o.alerts.some(a=>a[1].includes('LỌC MÁU CẤP (siêu lọc)'))],
 ['Lọc máu: không thẻ SGLT2i/metformin/finerenone',o=>!(o.ctx&&o.ctx.dial)||!cards(o).some(d=>['empa','dapa','metf','finer'].includes(d))],
];
return INV;})();
const AIV={
 CK04:'Ranh giới K = 5,0: NICE NG203 dùng "> 5,0" – kỳ vọng đúng; nên kiểm tra K lại trước khởi trị.',
 CK11:'Ranh giới 30%: KDIGO PP 3.6.4 dùng "> 30%" – kỳ vọng đúng.',
 CK34:'K = 5,0: tờ HDSD finerenone cho khởi trị khi K ≤ 5,0 – kỳ vọng đúng.',
 CK64:'Hb 10,0 ở người chưa lọc máu: KDIGO 2026 xét ESA theo triệu chứng ở Hb ≤ 8,5–10 → trạng thái "ưu tiên" có thể mạnh hơn khuyến cáo – ĐỀ NGHỊ BÁC SĨ XEM LẠI (có thể nên là "có thể phối hợp").',
 CK94:'Furosemide TM khi phù phổi còn bài niệu – phù hợp ESC HF/KDIGO.',
 CK98:'Tờ HDSD perindopril không có liều cho CrCl < 15 chưa lọc máu – hệ thống không tự suy ra liều.',
 CK106:'Ngưỡng K ≤ 4,5 cho spironolacton trong THA kháng trị là ngưỡng thận trọng (chờ kiểm duyệt) – ESH 2023/ESC 2024 nêu eGFR > 30, K bình thường.',
 CK111:'MÂU THUẪN NGUỒN: CLICK/ESH 2023 ủng hộ chlorthalidon ở eGFR 15–29, tờ HDSD châu Âu chống chỉ định CrCl < 30 → để "hội chẩn" là lựa chọn an toàn.',
 CK112:'Thứ tự bậc cuối (clonidin/hydralazin trước minoxidil) theo ESC 2024/ESH 2023; chưa có RCT ở CKD G4–G5.',
 AK15:'K 6,2: UKKA 2023 – xử trí theo lâm sàng, điện tim, tốc độ tăng; "cân nhắc" insulin–glucose là phù hợp.',
 AK38:'Vô niệu: furosemide thường không hiệu quả; để "hội chẩn" thay vì đề xuất – chờ bác sĩ thẩm định nếu muốn cho phép liều thử.'};
