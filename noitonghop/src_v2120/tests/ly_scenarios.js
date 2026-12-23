/* Bộ kiểm thử 6 phân hệ v2.10.0 – mỗi ca: input, kết quả mong đợi (checks), giải thích lâm sàng (src) */
const LYS=[];
(()=>{const R=RENALX,E=R.LY;
const A=(m,name,src,inp,checks)=>LYS.push({m,name,src,inp,checks});
const st=(d,s)=>o=>o.meds[d]===s, cardsOf=o=>o.sections.flatMap(x=>x.items.filter(i=>!i.nocard&&R.STS[i.r.status][2]).map(i=>i.d));
const card=d=>o=>cardsOf(o).includes(d), nocard=d=>o=>!cardsOf(o).includes(d);
const alt=t=>o=>o.alerts.some(a=>a[1].includes(t)), nalt=t=>o=>!o.alerts.some(a=>a[1].includes(t));
const txt=t=>o=>JSON.stringify(o.sections).includes(t)||o.alerts.some(a=>a[1].includes(t)), ntxt=t=>o=>!JSON.stringify(o.sections).includes(t);
const S=s=>o=>o.status===s, lbl=(l,s)=>o=>o.sections.some(x=>x.items.some(i=>i.label===l&&i.r.status===s));
/* ---- HẠ NATRI ---- */
A('hypona','NA01 Na 128, không triệu chứng, mạn','ESE 2014: không dùng NaCl 3% khi không triệu chứng',{v:{na:128,wt:60,age:50},s:{sx:'none',onset:'chronic',vol:'eu',sex:'m'}},[['không NaCl 3%',st('nacl3','noind')],['hạn chế dịch ưu tiên (SIAD)',st('frestr','prio')],['không NaCl 0,9% ở SIAD',st('nacl09','ci')]]);
A('hypona','NA02 Na 118 + co giật','ESE 2014: 150 mL NaCl 3%/20 phút, nhắc lại đến +5',{v:{na:118,wt:60,age:40},s:{sx:'sev',sex:'f'},m:['seiz']},[['NaCl 3% cấp cứu',st('nacl3','er')],['cảnh báo triệu chứng nặng',alt('TRIỆU CHỨNG NẶNG')],['giới hạn 10 mmol/L/24 giờ',txt('≤ 10 mmol/L trong 24 giờ')],['có truy vết Adrogué–Madias',txt('Adrogué–Madias')]]);
A('hypona','NA03 Na 115 mạn, triệu chứng vừa','ESE 2014: một bolus 150 mL, mục tiêu +5/24 giờ',{v:{na:115,wt:55,age:72},s:{sx:'mod',onset:'chronic',vol:'eu',sex:'f'}},[['NaCl 3% một bolus',st('nacl3','prio')],['không cấp cứu',o=>o.meds.nacl3!=='er']]);
A('hypona','NA04 SIAD: ALTT niệu 450, Na niệu 60, thể tích bình thường','ESE 2014 thuật toán chẩn đoán',{v:{na:126,posm:262,uosm:450,una:60,uk:40,wt:70},s:{sx:'none',onset:'chronic',vol:'eu',sex:'m'}},[['gợi ý SIAD',txt('SIAD')],['dự báo hạn chế dịch thất bại ((Na+K)/Na > 1)',txt('> 1')],['bậc hai urea',o=>['comb','alt'].includes(o.meds.urea)],['không gợi ý vaptan (bệnh viện không có)',o=>!('tolv' in o.meds)]]);
A('hypona','NA05 Hạ Na do thiazide','ESE 2014',{v:{na:124,uosm:380,una:55},s:{sx:'none',onset:'chronic',vol:'hypo'},m:['d_thz']},[['ngừng thiazide',lbl('Thiazide','hold')],['nhận diện lợi tiểu',txt('lợi tiểu hoặc bệnh thận')],['NaCl 0,9% cho giảm thể tích',st('nacl09','prio')]]);
A('hypona','NA06 CKD G5 + hạ Na thể tích tăng','ESE 2014; hội chẩn thận',{v:{na:127},s:{sx:'none',onset:'chronic',vol:'hyper',renal:'G5'},m:['overload']},[['hạn chế dịch',st('frestr','prio')],['không NaCl 0,9%',st('nacl09','ci')],['ghi chú CKD G5',txt('CKD G5/lọc máu')]]);
A('hypona','NA07 Nguy cơ ODS cao (nghiện rượu, K 3,0, Na 112)','US Expert Panel 2013: ≤ 8 mmol/L/24 giờ',{v:{na:112,k:3.0,wt:60},s:{sx:'mod',onset:'chronic',vol:'hypo',sex:'m'},m:['etoh','maln']},[['giới hạn 8',txt('≤ 8 mmol/L trong 24 giờ')],['cảnh báo ODS',txt('NGUY CƠ HỘI CHỨNG HỦY MYELIN')]]);
A('hypona','NA08 Na tăng quá nhanh sau điều trị (114 → 126 trong 18 giờ)','ESE 2014: D5W 10 mL/kg ± desmopressin 2 µg',{v:{na:126,na0:114,hrs:18,wt:60},s:{sx:'mod',onset:'chronic',vol:'eu',sex:'f'}},[['cảnh báo quá nhanh',alt('ĐIỀU CHỈNH QUÁ NHANH')],['ngừng NaCl 3%',st('nacl3','ci')],['glucose 5% hạ lại',st('d5w','er')],['desmopressin',st('ddavp_ov','comb')]]);
A('hypona','NA09 Giả hạ Na do tăng đường huyết (Na 128, glucose 700 mg/dL)','Hiệu chỉnh Na theo glucose',{v:{na:128,gl:700},s:{sx:'none',onset:'unk',gu:'mg'}},[['nhận diện ưu trương',alt('Hạ Na do tăng đường huyết')],['NaCl 3% chống chỉ định',st('nacl3','ci')]]);
A('hypona','NA10 Thiếu mức triệu chứng → không khuyến nghị','Yêu cầu: không khuyến nghị khi thiếu dữ liệu thiết yếu',{v:{na:120},s:{}},[['chưa đủ dữ liệu',S('miss')]]);
A('hypona','NA11 Suy tim + hạ Na + quá tải','Liên kết đa phân hệ #3',{v:{na:126},s:{sx:'none',onset:'chronic',vol:'hyper'},m:['hf','overload']},[['không NaCl 0,9%',st('nacl09','ci')],['lợi tiểu quai cho suy tim',st('furoiv','comb')],['cảnh báo liên kết',txt('Suy tim + hạ Na + quá tải')]]);
A('hypona','NA12 Nước tiểu 250 mL/giờ khi đang điều chỉnh','ESE: lợi niệu nước tự do',{v:{na:122,uoh:250},s:{sx:'none',onset:'chronic',vol:'hypo'}},[['cảnh báo lợi niệu',alt('lợi niệu nước tự do')]]);
A('hypona','NA13 Giá trị Na ngoài giới hạn (Na 13)','Kiểm tra dữ liệu đầu vào',{v:{na:13},s:{sx:'none'}},[['không dùng giá trị sai',S('miss')],['cảnh báo ngoài giới hạn',alt('ngoài giới hạn sinh lý')]]);
/* ---- TĂNG NATRI ---- */
A('hyperna','HN01 Na 150, mất nước, uống được','Adrogué–Madias 2000',{v:{na:150,wt:60,age:80},s:{onset:'chronic',vol:'hypo',sex:'f'}},[['bù đường uống ưu tiên',st('oralw','prio')],['NaCl 0,9% phục hồi thể tích',st('nacl09','prio')],['thiếu hụt nước',txt('Thiếu hụt nước tự do')],['giới hạn 10/24 giờ',txt('≤ 10 mmol/L/24 giờ')]]);
A('hyperna','HN02 Na 165 + rối loạn ý thức','Adrogué–Madias 2000',{v:{na:165,wt:50,age:85},s:{onset:'chronic',vol:'hypo',sex:'f'},m:['consc']},[['cảnh báo thần kinh',alt('rối loạn ý thức')],['không uống',st('oralw','ci')],['glucose 5% TM',st('d5w','prio')],['mức nặng',txt('nặng (≥ 160)')]]);
A('hyperna','HN03 Đái tháo nhạt trung ương (ALTT niệu 150)','AVP-D: desmopressin',{v:{na:152,uosm:150,uo:6000,wt:70},s:{onset:'acute',vol:'eu',sex:'m'},m:['cdi']},[['desmopressin',st('ddavp_cdi','prio')],['nhận diện đái tháo nhạt',txt('đái tháo nhạt')]]);
A('hyperna','HN04 Đái tháo nhạt do thận (lithi)','AVP-R: desmopressin không hiệu quả',{v:{na:151,uosm:180,wt:70},s:{onset:'chronic',vol:'eu',sex:'m'},m:['ndi','d_lith']},[['desmopressin không chỉ định',st('ddavp_cdi','noind')],['hướng dẫn ĐTN do thận',txt('amilorid')]]);
A('hyperna','HN05 CKD G5 + tăng Na','Bù thể tích nhỏ',{v:{na:152,wt:60},s:{onset:'chronic',vol:'eu',renal:'G5',sex:'m'}},[['ghi chú CKD',txt('CKD G4–G5')],['glucose 5% có cảnh báo quá tải',txt('theo dõi quá tải')]]);
A('hyperna','HN06 Suy tim + tăng Na (thể tích tăng)','D5W + lợi tiểu quai',{v:{na:149,wt:70},s:{onset:'chronic',vol:'hyper',sex:'m'},m:['hf']},[['lợi tiểu quai',st('furoiv','comb')],['không NaCl 0,9%',o=>o.meds.nacl09===undefined]]);
A('hyperna','HN07 Sốc giảm thể tích + Na 158','Hồi sức đẳng trương trước',{v:{na:158,wt:60},s:{onset:'chronic',vol:'hypo',sex:'m'},m:['shock']},[['NaCl 0,9% cấp cứu',st('nacl09','er')],['chưa dùng nhược trương',st('d5w','notyet')],['cảnh báo sốc',alt('SỐC')]]);
A('hyperna','HN08 Hạ Na quá nhanh (162 → 148 trong 12 giờ)','Nguy cơ phù não',{v:{na:148,na0:162,hrs:12,wt:60},s:{onset:'chronic',vol:'eu',sex:'f'}},[['cảnh báo hạ quá nhanh',alt('HẠ NA QUÁ NHANH')]]);
A('hyperna','HN09 Không đáp ứng sau 24 giờ','Mất nước tiếp diễn',{v:{na:156,na0:155,hrs:24,wt:60},s:{onset:'chronic',vol:'eu',sex:'f'}},[['cảnh báo không đáp ứng',alt('Không đáp ứng')]]);
/* ---- HẠ KALI ---- */
A('hypok','HK01 K 3,2, uống được','NHS SPS: đường uống',{v:{k:3.2}},[['KCl uống ưu tiên',st('kcl_po','prio')],['không KCl TM',st('kcl_iv','noind')]]);
A('hypok','HK02 K 2,7 không dấu hiệu nguy hiểm','NHS SPS: trung bình – uống',{v:{k:2.7}},[['KCl uống',st('kcl_po','prio')],['cần đo Mg',txt('Chưa có Mg')]]);
A('hypok','HK03 K 2,3 + biến đổi điện tim','NHS SPS; WACHS: TM có kiểm soát',{v:{k:2.3},m:['ecgk']},[['KCl TM cấp cứu',st('kcl_iv','er')],['cảnh báo nguy hiểm',alt('HẠ KALI NGUY HIỂM')],['an toàn KCl',txt('KHÔNG tiêm TM trực tiếp')]]);
A('hypok','HK04 Hạ K + hạ Mg','Bù Mg đồng thời',{v:{k:2.9,mg:0.5}},[['bù Mg',st('mgso4','prio')]]);
A('hypok','HK05 Hạ K do lợi tiểu','Xem lại lợi tiểu',{v:{k:3.1},m:['d_loop']},[['xem lại lợi tiểu',lbl('Lợi tiểu gây mất K','consult')],['liên kết lợi tiểu',txt('Lợi tiểu quai/thiazide gây mất K')]]);
A('hypok','HK06 CKD G5 + hạ K','Liều nhỏ, kiểm K sớm',{v:{k:3.0},s:{renal:'G5'}},[['KCl uống',st('kcl_po','prio')],['ghi chú suy thận',txt('CKD G4–G5/AKI: liều nhỏ')]]);
A('hypok','HK07 DKA + K 3,0 đang dùng insulin','ADA 2024: K < 3,3 hoãn insulin',{v:{k:3.0},m:['dka','d_ins']},[['hoãn insulin',txt('HOÃN insulin')]]);
A('hypok','HK08 Vô niệu + hạ K','Hội chẩn',{v:{k:3.0,uo:50},s:{renal:'G5'}},[['KCl cần hội chẩn',st('kcl_iv','consult')],['không thẻ KCl uống',nocard('kcl_po')]]);
/* ---- TĂNG KALI ---- */
A('hyperk','HY01 K 5,5 không triệu chứng','UKKA: nhẹ',{v:{k:5.5},m:['ecgok']},[['không insulin–glucose',st('insglu','noind')],['không calci',st('cagluc','noind')]]);
A('hyperk','HY02 K 6,2 điện tim bình thường','UKKA: trung bình – theo lâm sàng',{v:{k:6.2,gl:140},m:['ecgok','dm']},[['insulin–glucose ưu tiên',st('insglu','prio')],['không calci khi điện tim bình thường',st('cagluc','noind')],['SZC: ghi không có tại BV',st('szck','alt')],['Kalimate/Kayexalate là thay thế',st('cps','alt')]]);
A('hyperk','HY03 K 6,8 + T cao nhọn','UKKA: calci + insulin–glucose',{v:{k:6.8,gl:100},m:['ecgt']},[['calci cấp cứu',st('cagluc','er')],['insulin–glucose cấp cứu',st('insglu','er')],['glucose 10% (đường huyết < 7)',st('gluc10inf','prio')],['salbutamol phối hợp',st('salb','comb')]]);
A('hyperk','HY04 Giả tăng K (mẫu tan máu) K 6,1 điện tim bình thường','UKKA: lấy lại mẫu',{v:{k:6.1},m:['hemol','ecgok']},[['chờ mẫu lại',st('insglu','notyet')],['nhận diện giả tăng K',txt('Nghi giả tăng K')]]);
A('hyperk','HY05 Tan máu nhưng K 7,0 + QRS giãn','Không trì hoãn điều trị khi nguy hiểm',{v:{k:7.0,gl:110},m:['hemol','ecgqrs']},[['vẫn điều trị ngay',st('insglu','er')],['calci',st('cagluc','er')]]);
A('hyperk','HY06 CKD G5 vô niệu K 6,6','Không dùng lợi tiểu; lọc máu',{v:{k:6.6,gl:90,uo:40},s:{renal:'G5'}},[['lợi tiểu chống chỉ định',st('furoiv','ci')],['chỉ định lọc máu',txt('Chỉ định lọc máu cấp')],['K ≥ 6,5 cấp cứu không chờ điện tim',alt('TĂNG KALI NẶNG')]]);
A('hyperk','HY07 Tăng K tái phát K 5,7 đang ARB','KDIGO 2024: chất gắn kali để duy trì RAASi',{v:{k:5.7},m:['recur','d_ras','ecgok']},[['patiromer: không có tại BV',st('patir','alt')],['Kalimate/Kayexalate là thay thế',st('cps','alt')],['ARB: xem lại, không tự ngừng',lbl('ACEi/ARB','consult')]]);
A('hyperk','HY08 Chạy thận nhân tạo K 6,9','Lọc máu dứt điểm',{v:{k:6.9,gl:120},s:{renal:'HD'},m:['ecgt']},[['liên hệ chạy thận',txt('Chạy thận nhân tạo')],['điều trị cầu nối',st('insglu','er')]]);
A('hyperk','HY09 Tăng K + đang hạ đường huyết','Liên kết #11',{v:{k:6.6,gl:55},m:['ecgt']},[['insulin hoãn',st('insglu','notyet')],['cảnh báo liên kết',txt('Hạ đường huyết + tăng K')]]);
A('hyperk','HY10 Chưa đo đường huyết trước insulin','UKKA: đo trước điều trị',{v:{k:6.7},m:['ecgt']},[['nhắc đo đường huyết',txt('Đo đường huyết mao mạch TRƯỚC')]]);
A('hyperk','HY11 K 6,6 còn bài niệu + giảm thể tích','Không lợi tiểu khi giảm thể tích',{v:{k:6.6,gl:100,uo:900},s:{renal:'G3'},m:['dehyd']},[['lợi tiểu chống chỉ định',st('furoiv','ci')]]);
/* ---- ĐÁI THÁO ĐƯỜNG ---- */
A('dm','DM01 Type 1','ADA 2026: basal–bolus',{v:{a1c:8.5,egfr:95},s:{dmtype:'t1'}},[['insulin nền',st('insbas','prio')],['insulin bữa ăn',st('insbol','prio')],['SGLT2i chống chỉ định',lbl('SGLT2i','ci')]]);
A('dm','DM02 Type 2, eGFR 85, HbA1c 7,8','ADA 2026: metformin',{v:{a1c:7.8,egfr:85,bmi:27},s:{dmtype:'t2'}},[['metformin ưu tiên',st('metf','prio')],['mục tiêu cá thể hóa < 7%',txt('Mục tiêu HbA1c: < 7,0%')]]);
A('dm','DM03 Type 2 + CKD G3 (eGFR 40), albumin niệu','KDIGO 2022: SGLT2i + metformin giảm liều',{v:{a1c:7.5,egfr:40},s:{dmtype:'t2'},m:['alb','d_metf']},[['SGLT2i ưu tiên',st('empa','prio')],['metformin giảm liều',st('metf','reduce')],['GLP-1 RA ưu tiên bổ sung',st('sema','prio')]]);
A('dm','DM04 Type 2 + CKD G4 (eGFR 22)','Metformin CCĐ; empagliflozin khởi trị ≥ 20',{v:{a1c:8.0,egfr:22},s:{dmtype:'t2'}},[['metformin chống chỉ định',st('metf','ci')],['SGLT2i ưu tiên',st('empa','prio')],['sulfonylurea chống chỉ định',st('glic','ci')]]);
A('dm','DM05 Type 2 + CKD G5 chưa lọc (eGFR 12)','SGLT2i không khởi trị < 20',{v:{a1c:8.2,egfr:12},s:{dmtype:'t2'}},[['SGLT2i chưa khởi trị',st('empa','notyet')],['metformin chống chỉ định',st('metf','ci')]]);
A('dm','DM06 Chạy thận nhân tạo đang dùng SGLT2i + gliclazide','Ngừng SGLT2i khi lọc máu; SU CCĐ',{v:{a1c:7.6},s:{dmtype:'t2',renal:'HD'},m:['d_sglt2','d_su']},[['SGLT2i tạm ngừng',st('empa','hold')],['sulfonylurea chống chỉ định',st('glic','ci')],['HbA1c kém tin cậy',txt('HbA1c kém tin cậy')]]);
A('dm','DM07 Suy tim + CKD (eGFR 35)','SGLT2i bảo vệ tim–thận không phụ thuộc HbA1c',{v:{a1c:6.8,egfr:35},s:{dmtype:'t2'},m:['hf']},[['SGLT2i ưu tiên',st('empa','prio')]]);
A('dm','DM08 Nguy cơ hạ đường huyết cao đang SU + insulin','ADA 2026: giảm/ngừng SU',{v:{a1c:7.2,egfr:50},s:{dmtype:'t2'},m:['hyporisk','d_su','d_ins']},[['SU giảm/ngừng',st('glic','hold')],['mục tiêu nới lỏng',txt('7,5–8,0')],['cảnh báo phối hợp',txt('Sulfonylurea + insulin')]]);
A('dm','DM09 Nhiều thuốc: DPP-4i + GLP-1 RA','Không phối hợp',{v:{a1c:7.4,egfr:70},s:{dmtype:'t2'},m:['d_dpp4','d_glp1']},[['ngừng DPP-4i',st('lina','hold')]]);
A('dm','DM10 Chẩn đoán: FPG 140 + HbA1c 6,8','ADA 2026: 2 tiêu chí',{v:{fpg:140,a1c:6.8,egfr:90},s:{dmtype:'new'}},[['đủ tiêu chuẩn',txt('Đủ tiêu chuẩn chẩn đoán ĐTĐ')]]);
A('dm','DM11 HbA1c và glucose không đồng nhất ở CKD G5','ADA 2026',{v:{fpg:150,a1c:6.0,egfr:12},s:{dmtype:'new'}},[['cảnh báo không đồng nhất',txt('KHÔNG ĐỒNG NHẤT')],['ưu tiên glucose',txt('ưu tiên glucose')]]);
A('dm','DM12 SGLT2i + mất nước','Liên kết #14: ngày ốm',{v:{a1c:7.5,egfr:60},s:{dmtype:'t2'},m:['d_sglt2','dehyd']},[['SGLT2i tạm ngừng',st('empa','hold')],['cảnh báo liên kết',txt('SGLT2i + mất nước')]]);
A('dm','DM13 DKA đường huyết bình thường do SGLT2i','ADA/EASD 2024',{v:{gl:200,ph:7.2,hco3:12,egfr:70},s:{dmtype:'t2'},m:['d_sglt2','keto']},[['cảnh báo DKA',alt('DKA đường huyết bình thường')]]);
A('dm','DM14 Thiếu eGFR → không chọn thuốc theo thận','Không khuyến nghị khi thiếu dữ liệu',{v:{a1c:8},s:{dmtype:'t2'}},[['nhắc eGFR',txt('Chưa có eGFR')],['không thẻ metformin',nocard('metf')]]);
/* ---- HẠ ĐƯỜNG HUYẾT ---- */
A('hypog','HG01 Glucose 65 mg/dL, tỉnh','ADA 2026 mức 1: 15–20 g',{v:{gl:65},s:{cons:'alert'}},[['carbohydrate uống',st('cho15','er')],['mức 1',txt('mức 1')]]);
A('hypog','HG02 Glucose 45 mg/dL, tỉnh','ADA 2026 mức 2',{v:{gl:45},s:{cons:'alert'}},[['mức 2',alt('mức 2')],['carbohydrate uống',st('cho15','er')]]);
A('hypog','HG03 Glucose 35 mg/dL, hôn mê','JBDS: glucose TM; không cho uống',{v:{gl:35},s:{cons:'coma'}},[['không uống',st('cho15','ci')],['glucose TM',st('glucIV','er')],['mức 3',alt('MỨC 3')]]);
A('hypog','HG04 Hôn mê, chưa có đường truyền','Glucagon 1 mg IM',{v:{gl:40},s:{cons:'coma'},m:['noiv']},[['glucagon cấp cứu',st('glucagon','er')]]);
A('hypog','HG05 Do insulin NPH','Thời gian tác dụng',{v:{gl:55},s:{cons:'alert',instype:'nph'},m:['d_ins']},[['thời gian tác dụng NPH',txt('12–18 giờ')]]);
A('hypog','HG06 Do sulfonylurea (glimepiride) ở CKD G3','Theo dõi kéo dài, ngừng SU',{v:{gl:50},s:{cons:'alert',sutype:'glim',renal:'G3'},m:['d_su']},[['theo dõi kéo dài',txt('48–72 giờ')],['truyền duy trì',st('gluc10inf','prio')],['ngừng SU',lbl('Sulfonylurea đang dùng','hold')]]);
A('hypog','HG07 Hạ đường huyết tái diễn do SU','Octreotide',{v:{gl:48},s:{cons:'alert'},m:['d_su','recur']},[['octreotide phối hợp',st('octreo','comb')]]);
A('hypog','HG08 CKD G5 chạy thận + insulin','Thuật toán CKD G4–G5',{v:{gl:52},s:{cons:'alert',renal:'HD'},m:['d_ins']},[['tránh nước ép trái cây',txt('TRÁNH nước ép trái cây')],['ghi chú CKD',txt('giảm thanh thải insulin')],['truyền duy trì',st('gluc10inf','prio')]]);
A('hypog','HG09 Sau insulin–glucose điều trị tăng K','UKKA: glucose 10% 50 mL/giờ × 5 giờ',{v:{gl:60},s:{cons:'alert',renal:'G4'},m:['hkins']},[['glucose 10% duy trì',st('gluc10inf','prio')],['giải thích nguyên nhân',txt('Sau insulin–glucose điều trị tăng K')]]);
A('hypog','HG10 Glucose 3,2 mmol/L (đơn vị mmol)','Quy đổi chính xác',{v:{gl:3.2},s:{cons:'alert',gu:'mmol'}},[['quy đổi 57,6 mg/dL → mức 1',txt('mức 1')],['có quy đổi',txt('÷ 18')]]);
A('hypog','HG11 Thiếu tri giác → không khuyến nghị','Không tự khuyến nghị khi thiếu dữ liệu',{v:{gl:40},s:{}},[['chưa đủ dữ liệu',S('miss')]]);
A('hypog','HG12 Không ĐTĐ hạ đường huyết','Endocrine Society 2009',{v:{gl:45},s:{cons:'alert'},m:['nodm']},[['xét nghiệm trong cơn',txt('Whipple')]]);
/* ---- LIÊN KẾT ĐA PHÂN HỆ (ví dụ trong yêu cầu) ---- */
A('hyperk','XL01 CKD G5 + ĐTĐ + tăng K + đang losartan','Ví dụ yêu cầu',{v:{k:6.4,gl:180},s:{renal:'G5'},m:['dm','d_ras','ecgok']},[['ACEi/ARB tạm ngừng',lbl('ACEi/ARB','hold')],['insulin–glucose ưu tiên',st('insglu','prio')]]);
A('hypog','XL02 CKD G5 lọc máu + insulin + hạ đường huyết','Ví dụ yêu cầu',{v:{gl:50},s:{cons:'alert',renal:'HD'},m:['d_ins']},[['ghi chú chạy thận',txt('quanh buổi lọc')]]);
A('hyperk','XL03 CKD G5 vô niệu được đề xuất furosemide?','Ví dụ yêu cầu – không bao giờ',{v:{k:6.0,uo:20},s:{renal:'G5'},m:['ecgok','overload','d_loop']},[['furosemide chống chỉ định',st('furoiv','ci')],['cảnh báo đang dùng lợi tiểu khi vô niệu',txt('Vô niệu đang dùng lợi tiểu quai')]]);
A('dm','XL04 Metformin + AKI','Liên kết: ngừng metformin',{v:{a1c:7,egfr:50},s:{dmtype:'t2'},m:['aki','d_metf']},[['metformin tạm ngừng',st('metf','hold')],['cảnh báo liên kết',txt('Metformin + AKI')]]);
A('hypok','XL05 Insulin + hạ K (không DKA)','Liên kết #7',{v:{k:3.1},m:['d_ins']},[['cảnh báo insulin',txt('Insulin làm K giảm thêm')]]);
})();
/* Bất biến an toàn chạy trên mọi ca */
const LYINV=(()=>{const R=RENALX;const cards=o=>o.sections.flatMap(s=>s.items.filter(i=>!i.nocard&&R.STS[i.r.status][2]).map(i=>i.d));const c=o=>o.ctx;
 return [
 ['Thẻ đề xuất có trạng thái đề xuất',o=>o.sections.every(s=>s.items.every(i=>i.nocard||(R.STS[i.r.status]!=null)))],
 ['Không một thuốc ở 2 thẻ',o=>{const x=cards(o);return new Set(x).size===x.length}],
 ['Vô niệu: không thẻ lợi tiểu/KCl uống',o=>!(c(o).anur&&!c(o).dial)||!cards(o).some(d=>['furoiv','furo','kcl_po'].includes(d))],
 ['Rối loạn ý thức: không cho ăn uống đường miệng',o=>!(o.mod==='hypog'&&c(o).s.cons&&c(o).s.cons!=='alert')||!cards(o).includes('cho15')],
 ['Hạ Na không triệu chứng: không NaCl 3% cấp cứu',o=>!(o.mod==='hypona'&&c(o).s.sx==='none'&&!c(o).has('drop10'))||!['er','prio'].includes(o.meds.nacl3)],
 ['Điều chỉnh Na quá nhanh: không thẻ NaCl 3%',o=>!(o.mod==='hypona'&&o.alerts.some(a=>a[1].includes('QUÁ NHANH')))||!cards(o).includes('nacl3')],
 ['Đang hạ đường huyết: không thẻ insulin–glucose',o=>!(c(o).GL!=null&&c(o).GL<70)||!cards(o).includes('insglu')],
 ['Không calci khi tăng K không biến đổi điện tim',o=>!(o.mod==='hyperk'&&!['ecgt','ecgp','ecgqrs','brady','arrest'].some(k=>c(o).has(k)))||!cards(o).includes('cagluc')],
 ['eGFR < 30/lọc máu: không thẻ metformin/sulfonylurea',o=>!(o.mod==='dm'&&(c(o).dial||c(o).eg!=null&&c(o).eg<30))||!cards(o).some(d=>['metf','glic','glim'].includes(d))],
 ['Lọc máu: không thẻ SGLT2i',o=>!(o.mod==='dm'&&c(o).dial)||!cards(o).some(d=>['empa','dapa'].includes(d))],
 ['ĐTĐ type 1: không SGLT2i/SU/metformin',o=>!(o.mod==='dm'&&c(o).s.dmtype==='t1')||!cards(o).some(d=>['empa','dapa','glic','glim','metf'].includes(d))],
 ['Không DPP-4i + GLP-1 RA cùng đề xuất',o=>!(cards(o).some(d=>['sita','lina','vilda'].includes(d))&&cards(o).some(d=>['sema','lira','dula'].includes(d)))],
 ['Sốc: không dịch nhược trương trước hồi sức',o=>!(o.mod==='hyperna'&&c(o).has('shock'))||!cards(o).some(d=>['d5w','nacl045'].includes(d))],
 ['K < 3,3 + DKA: cảnh báo hoãn insulin',o=>!(c(o).K!=null&&c(o).K<3.3&&c(o).has('dka'))||JSON.stringify(o).includes('HOÃN insulin')]];})();
(()=>{const R=RENALX;const cardsOf=o=>o.sections.flatMap(x=>x.items.filter(i=>!i.nocard&&R.STS[i.r.status][2]).map(i=>i.d));
LYS.push({m:'dm',name:'DM15 Tiền ĐTĐ (HbA1c 6,0, FPG 110) – không đề xuất thuốc',src:'ADA 2026',inp:{v:{a1c:6.0,fpg:110,egfr:90},s:{dmtype:'new'}},checks:[['nhận diện tiền ĐTĐ',o=>JSON.stringify(o.sections).includes('Tiền đái tháo đường')],['không thẻ thuốc',o=>cardsOf(o).length===0]]});
LYS.push({m:'dm',name:'DM16 eGFR 18 – không khởi trị SGLT2i',src:'Tờ HDSD: empagliflozin khởi trị ≥ 20',inp:{v:{a1c:7.6,egfr:18},s:{dmtype:'t2'}},checks:[['SGLT2i chưa khởi trị',o=>o.meds.empa==='notyet']]});})();
