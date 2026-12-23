/* ===== BÀI GIẢNG: NHIỄM TOAN CETON ĐTĐ (mã 'dka') và TĂNG ÁP LỰC THẨM THẤU (mã 'hhs') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
const C=(p,k,ctx,ind,x)=>G(k,ctx,ind,Object.assign({src:['hgc24']},x||{}));
Object.assign(LECD,{
 dk_nacl:C('dk','nacl09','DKA – bù dịch','Mọi DKA',{start:'1000 mL giờ đầu, sau đó 500–1000 mL/giờ trong 2–4 giờ đầu, rồi theo thể tích',dur:'Bù thiếu trong 24–48 giờ',wt:'Thể tích cố định',note:'Cao tuổi/suy tim/lọc máu: bolus 250 mL, đánh giá lại'}),
 dk_lr:C('dk','lr','DKA – bù dịch (dịch cân bằng)','Thay NaCl 0,9%',{start:'Như NaCl 0,9%',wt:'Thể tích cố định'}),
 dk_ins:C('dk','insiv','DKA – insulin truyền TM liều cố định','Sau khi K ≥ 3,5 mmol/L',{start:'0,1 đơn vị/kg/giờ (50 đơn vị/50 mL = 1 đơn vị/mL)',maint:'Glucose < 13,9 mmol/L: giảm 0,05 đơn vị/kg/giờ + thêm glucose',dur:'Đến khi β-OHB < 0,6 và pH ≥ 7,3 hoặc HCO₃ ≥ 18',stop:'K < 3,5 mmol/L (tạm dừng, bù K)',wt:'Cân nặng thực tế',note:'Đích: glucose giảm 2,8–3,9 mmol/L/giờ, β-OHB giảm ≥ 0,5 mmol/L/giờ'}),
 dk_kcl:C('dk','kcliv','DKA – bù kali','K < 5,0 mmol/L',{start:'K 3,5–5,0: 20–30 mmol/L dịch truyền; K < 3,5: 10 mmol/giờ và CHƯA cho insulin',wt:'Không theo cân nặng'}),
 dk_d5:C('dk','d5w','DKA – khi glucose < 13,9 mmol/L','Thêm song song NaCl 0,9% để tiếp tục insulin',{start:'150–250 mL/giờ',wt:'Thể tích cố định'}),
 dk_g10:C('dk','g10','DKA – khi glucose < 13,9 hoặc DKA bình đường huyết','Thay glucose 5%',{start:'100–150 mL/giờ',wt:'Thể tích cố định'}),
 dk_bicar:C('dk','nahco3iv','DKA có pH < 7,0','Chỉ khi pH < 7,0',{start:'100 mmol (100 mL 8,4%) pha nước cất đủ 400 mL truyền trong 2 giờ',maint:'Lặp lại mỗi 2 giờ đến pH > 7,0',wt:'Liều cố định'}),
 dk_phos:C('dk','kphos','DKA có phosphat rất thấp','Phosphat < 0,32 mmol/L kèm yếu cơ, suy tim, suy hô hấp',{start:'20–30 mmol phosphat thêm vào dịch truyền',wt:'Liều cố định'}),
 dk_asp:C('dk','aspart','DKA nhẹ – trung bình: insulin nhanh dưới da (tùy chọn)','Theo dõi glucose mỗi 1–2 giờ được',{start:'0,2 đơn vị/kg rồi 0,1 đơn vị/kg mỗi 1 giờ (hoặc 0,3 rồi 0,2 mỗi 2 giờ)',ci:'DKA nặng, HHS, sốc',wt:'Cân nặng thực tế'}),
 dk_glarg:C('dk','glarg','chuyển insulin dưới da sau DKA','Kết thúc DKA, ăn được',{start:'Chưa dùng insulin: tổng 0,5–0,6 đơn vị/kg/ngày (0,3 nếu suy thận/suy yếu); 50% nền',note:'Tiêm insulin nền 1–2 giờ TRƯỚC khi ngừng insulin TM',wt:'Cân nặng thực tế'}),
 hh_nacl:G('nacl09','HHS – bù dịch (ưu tiên hàng đầu)','Mọi HHS',{start:'1000 mL giờ đầu, sau đó 500–1000 mL/giờ',maint:'JBDS: cân bằng dương 2–3 L sau 6 giờ, 3–6 L sau 12 giờ',dur:'Bù thiếu trong 24–48 giờ',wt:'Thể tích cố định',src:['hgc24','jbds_hhs22']}),
 hh_nacl45:{n:'NaCl 0,45% (nhược trương)',ctx:'Bối cảnh: HHS – áp lực thẩm thấu không giảm dù đã bù đủ thể tích',cls:'Dịch tinh thể nhược trương',form:'Chai 500 mL',str:'0,45%',ind:'Chỉ khi đã bù đủ thể tích (cân bằng dương) và Na/áp lực thẩm thấu không giảm (JBDS)',ci:'Còn giảm thể tích; phù não',start:'Thay NaCl 0,9% – JBDS không quy định tốc độ riêng; chỉnh theo cân bằng dịch',route:'Truyền TM',interval:'Liên tục',dur:'Đến khi áp lực thẩm thấu giảm đúng tốc độ',ae:'Giảm Na/áp lực thẩm thấu quá nhanh – phù não',lab:'Na, áp lực thẩm thấu mỗi 1–2 giờ',stop:'Áp lực thẩm thấu giảm > 8 mOsm/kg/giờ hoặc Na giảm > 10 mmol/L/24 giờ',wt:'Thể tích cố định',src:['jbds_hhs22']},
 hh_ins:G('insiv','HHS đơn thuần – insulin liều thấp','Khi glucose không còn giảm chỉ với dịch, hoặc có ceton (JBDS); đồng thuận 2024: 0,05 đơn vị/kg/giờ',{start:'0,05 đơn vị/kg/giờ',maint:'HHS + DKA: 0,1 đơn vị/kg/giờ',stop:'K < 3,5 mmol/L',note:'Glucose giảm không quá 5 mmol/L/giờ',wt:'Cân nặng thực tế',src:['hgc24','jbds_hhs22']}),
 hh_kcl:G('kcliv','HHS – bù kali','K < 5,0',{start:'K 3,5–5,0: 20–30 mmol/L; K < 3,5: 10 mmol/giờ, chưa insulin',wt:'Không theo cân nặng',src:['hgc24']}),
 hh_d5:G('d5w','HHS – glucose < 13,9 mmol/L','Thêm glucose 5–10%',{start:'125–250 mL/giờ',note:'JBDS: giữ glucose 10–15 mmol/L trong 24 giờ đầu',wt:'Thể tích cố định',src:['hgc24','jbds_hhs22']}),
 hh_enox:G('enox','HHS – dự phòng huyết khối','Mọi HHS trừ chống chỉ định',{start:'40 mg tiêm dưới da 1 lần/ngày (CrCl < 30: 20 mg)',wt:'Liều cố định',src:['jbds_hhs22']})
});
LEC.dka={title:'Nhiễm toan ceton do đái tháo đường (DKA)',upd:'23/12/2026',
quick:{
 alarm:['K < 3,5 mmol/L (không bắt đầu insulin)','pH < 7,0; HCO₃ < 5','Sốc, rối loạn ý thức, GCS < 12','Suy thận cấp, suy tim (bù dịch thận trọng)','Có thai; người trẻ có đau đầu/ý thức giảm khi điều trị (phù não)'],
 now:['Xác nhận 3 tiêu chuẩn: glucose ≥ 11,1 (hoặc đã biết ĐTĐ) + β-OHB ≥ 3,0 + pH < 7,3/HCO₃ < 18 '+H.c('dkalab','Công cụ DKA/HHS'),'Khí máu TĨNH MẠCH, K, Na, Cl, creatinin, áp lực thẩm thấu, điện tim','Bù dịch: '+d('dk_nacl','NaCl 0,9%')+' 1 L giờ đầu','KIỂM TRA K trước insulin','Tìm yếu tố khởi phát: nhiễm khuẩn, bỏ insulin, nhồi máu, viêm tụy, SGLT2i'],
 labs:['Glucose, β-OHB mỗi 1 giờ','Khí máu TM, K mỗi 2 giờ rồi 4 giờ','Na, Cl, creatinin, phosphat','Cấy khi nghi nhiễm khuẩn; lipase; troponin; test thai'],
 tx:['K < 3,5: '+d('dk_kcl','KCl 10 mmol/giờ')+' – CHƯA insulin','K ≥ 3,5: '+d('dk_ins','insulin TM 0,1 đơn vị/kg/giờ')+' '+H.c('dkains','Tính tốc độ insulin'),'K 3,5–5,0: KCl 20–30 mmol/L dịch','Glucose < 13,9: thêm '+d('dk_d5','glucose 5%')+'/'+d('dk_g10','10%')+', giảm insulin 0,05 đơn vị/kg/giờ'],
 avoid:['Insulin khi K < 3,5','Ngừng insulin vì glucose bình thường khi còn toan','Bicarbonat khi pH ≥ 7,0','Dùng ceton niệu/anion gap để quyết định kết thúc','Ngừng insulin TM trước khi tiêm insulin nền','Bỏ sót DKA bình đường huyết do SGLT2i'],
 call:['Hồi sức/đơn vị chăm sóc cao: DKA nặng','Nội tiết: DKA tái phát, type 1 mới chẩn đoán'],
 icu:['pH < 7,0, HCO₃ < 5, β-OHB > 6','K < 3,5 hoặc > 6 lúc vào','GCS < 12, sốc, suy cơ quan']},
s:{
1:H.h('Tiêu chuẩn (đồng thuận 2024)')+s('hgc24')+H.ol(['Glucose ≥ 11,1 mmol/L (200 mg/dL) HOẶC tiền sử ĐTĐ (bất kể glucose)','β-hydroxybutyrat ≥ 3,0 mmol/L (hoặc ceton niệu ≥ 2+)','pH < 7,3 và/hoặc HCO₃ < 18 mmol/L'])+H.p('Dùng khí máu tĩnh mạch. DKA bình đường huyết: glucose < 13,9 mmol/L – gặp khi dùng SGLT2i, có thai, nhịn đói, rượu.')+H.h('Yếu tố khởi phát')+H.ul(['Nhiễm khuẩn','Bỏ/thiếu insulin, hỏng bơm insulin','ĐTĐ type 1 mới','Nhồi máu cơ tim, đột quỵ, viêm tụy','Thuốc: SGLT2i, corticoid, thuốc chống loạn thần không điển hình']),
2:s('hgc24')+s('ada26_6')+H.tb(['Thời điểm','Việc cần làm'],[['Giờ 0–1','Dịch 1 L; xét nghiệm; K → quyết định insulin'],['Giờ 1–6','Insulin 0,1 đơn vị/kg/giờ; dịch 500–1000 mL/giờ; K theo nồng độ; glucose, β-OHB mỗi giờ'],['Giờ 6–12','Glucose < 13,9: thêm glucose, giảm insulin; đánh giá biến chứng'],['12–24 giờ','Tiêu chuẩn kết thúc; chuyển insulin dưới da khi ăn được']])+H.tb(['Tình trạng','Hướng'],[['Nặng (pH < 7,0, sốc, rối loạn ý thức)','Hồi sức; bù dịch theo huyết động'],['Nhẹ – trung bình, tỉnh','Insulin TM hoặc '+d('dk_asp','insulin nhanh dưới da')+' mỗi 1–2 giờ (khi theo dõi được)']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['Glucose mao mạch','Mỗi giờ','Đích giảm 2,8–3,9 mmol/L/giờ','Đáp ứng insulin','Không đạt: kiểm tra bơm, tăng 1 đơn vị/giờ'],
  ['β-OHB máu','Mỗi 1–2 giờ','Giảm ≥ 0,5 mmol/L/giờ; kết thúc < 0,6','Đáp ứng điều trị','—'],
  ['Khí máu TM (pH, HCO₃)','Lúc vào, mỗi 2–4 giờ','pH < 7,3/HCO₃ < 18','Mức toan','pH < 7,0: bicarbonat'],
  ['K','Lúc vào, 2 giờ, rồi mỗi 4 giờ','< 3,5 / 3,5–5,0 / > 5,0','Quyết định insulin và bù K','Xem mục 06'],
  ['Na (hiệu chỉnh glucose), Cl','Lúc vào','—','Toan tăng Cl khi truyền nhiều NaCl','—'],
  ['Áp lực thẩm thấu hiệu dụng','Lúc vào','> 320 gợi ý HHS phối hợp','—','Giới hạn tốc độ như HHS'],
  ['Creatinin, ure','Lúc vào, 4–6 giờ','—','AKI trước thận','—'],
  ['Phosphat','Lúc vào','< 0,32 mmol/L + triệu chứng','Hạ phosphat','Bù phosphat'],
  ['Điện tim, troponin, lipase, cấy, test thai','Theo bối cảnh','—','Yếu tố khởi phát','—']]),
4:H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Phân biệt'],[['HHS','Glucose ≥ 33,3, áp lực thẩm thấu > 300 (hiệu dụng), β-OHB < 3, pH ≥ 7,3 – có thể phối hợp'],['Toan ceton do rượu/nhịn đói','Glucose thấp/bình thường, ĐTĐ không có; HCO₃ thường ≥ 18 (nhịn đói)'],['Toan lactic','Lactat cao, β-OHB thấp'],['Ngộ độc (methanol, ethylene glycol, salicylat)','Khoảng trống thẩm thấu, tiền sử'],['Suy thận','Ure, creatinin cao, ceton âm']]),
5:H.tb(['Dấu hiệu nặng (JBDS/đồng thuận)','Hướng'],[['β-OHB > 6 mmol/L','Đơn vị chăm sóc cao'],['HCO₃ < 5 hoặc pH < 7,0','Đơn vị chăm sóc cao; bicarbonat khi pH < 7,0'],['K < 3,5 hoặc > 6 lúc vào','Monitor; bù K trước insulin'],['GCS < 12, HA tâm thu < 90, SpO₂ < 92%','Hồi sức'],['Anion gap > 16','Theo dõi sát']])+H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[['Khoa nội','Nhẹ – trung bình, tỉnh, theo dõi giờ được'],['Hồi sức','Dấu hiệu nặng']]),
6:H.h('Dịch')+H.ul([d('dk_nacl','NaCl 0,9%')+' hoặc '+d('dk_lr','Ringer lactat')+': 1000 mL giờ đầu, sau đó 500–1000 mL/giờ'])+'<div class="lfluidwarn">'+H.box('dang','<b>Cao tuổi, suy tim, bệnh thận mạn/lọc máu:</b> bolus 250 mL, đánh giá huyết động trước mỗi lần; không áp cứng 1 L/giờ.')+'</div>'+
 H.h('Kali – quyết định insulin')+H.tb(['K (mmol/L)','Xử trí'],[['< 3,5',d('dk_kcl','KCl 10 mmol/giờ')+'; CHƯA insulin; K mỗi giờ'],['3,5–5,0','Insulin + KCl 20–30 mmol/L dịch truyền; đích K 4–5'],['> 5,0','Insulin; chưa bù K; kiểm tra lại sau 2 giờ']])+
 H.h('Insulin')+H.ul([d('dk_ins','Insulin truyền TM 0,1 đơn vị/kg/giờ')+' (liều cố định); tiếp tục insulin nền dưới da nếu đang dùng','Glucose < 13,9: '+d('dk_d5','glucose 5%')+' 150–250 mL/giờ hoặc '+d('dk_g10','glucose 10%')+' + giảm insulin 0,05 đơn vị/kg/giờ; giữ glucose 8,3–11,1 đến hết toan','pH < 7,0: '+d('dk_bicar','bicarbonat'),'Phosphat < 0,32 + triệu chứng: '+d('dk_phos','kali phosphat')])+s('hgc24'),
7:s('hgc24')+s('ada26_6')+H.tb(['Bối cảnh','Xử trí'],[
  ['DKA bình đường huyết/SGLT2i','Ngừng SGLT2i; glucose 5–10% song song NaCl 0,9% NGAY từ đầu để truyền đủ insulin; không dùng lại SGLT2i thường quy sau DKA'],
  ['HHS phối hợp','Insulin 0,1 đơn vị/kg/giờ nhưng giới hạn tốc độ giảm áp lực thẩm thấu/Na như HHS (bài HHS)'],
  ['Suy tim, lọc máu','Bolus 250 mL; lọc máu có thể cần cho quá tải/K'],
  ['Có thai','DKA có thể ở glucose thấp; hội chẩn sản; theo dõi thai'],
  ['Người trẻ','Nguy cơ phù não: đau đầu, ý thức giảm, nhịp chậm → mannitol/NaCl 3% (hồi sức)'],
  ['Người cao tuổi','Nhiễm khuẩn, nhồi máu là yếu tố khởi phát; dịch thận trọng']])+
 H.h('Kết thúc DKA và chuyển dưới da')+H.ul(['Tiêu chuẩn: β-OHB < 0,6 mmol/L VÀ pH ≥ 7,3 hoặc HCO₃ ≥ 18','Ăn được → basal-bolus: '+d('dk_glarg','insulin nền')+' 1–2 giờ TRƯỚC khi ngừng insulin TM','Chưa dùng insulin: tổng 0,5–0,6 đơn vị/kg/ngày (0,3 nếu suy thận/suy yếu), 50% nền + 50% chia 3 bữa']),
8:H.p('Chạm tên thuốc. Tốc độ bơm: '+H.c('dkains','insulin')+' · '+H.c('kdka','kali')+' · '+H.c('pump','bơm tiêm')+'.')+H.tb(['Nhóm','Thuốc'],[['Dịch',d('dk_nacl')+' · '+d('dk_lr')+' · '+d('dk_d5')+' · '+d('dk_g10')],['Insulin',d('dk_ins')+' · '+d('dk_asp')+' · '+d('dk_glarg')],['Điện giải – toan',d('dk_kcl')+' · '+d('dk_phos')+' · '+d('dk_bicar')]]),
9:s('hgc24')+H.tb(['Tình huống','Hướng'],[['Glucose/β-OHB không giảm đúng đích','Kiểm tra dây/bơm, đường truyền; tăng insulin 1 đơn vị/giờ; tìm nhiễm khuẩn'],['Toan kéo dài dù β-OHB giảm','Toan tăng Cl do NaCl – chuyển Ringer lactat'],['Hạ đường huyết khi điều trị','Tăng glucose truyền, không ngừng insulin'],['Hạ K','Tăng bù K, giảm insulin tạm thời'],['DKA tái phát','Tuân thủ, giáo dục, hỗ trợ tâm lý xã hội']]),
10:H.tb(['Nội dung','Khi nào'],[['Glucose','Mỗi giờ khi truyền insulin'],['β-OHB, khí máu TM, K','2–4 giờ'],['Cân bằng dịch','Liên tục']])+H.h('Ra viện khi')+H.ul(['Ăn uống được, insulin dưới da ổn định','Đã giáo dục "ngày ốm", đo ceton','Có hẹn nội tiết']),
13:''},
treeIntro:H.p('Sơ đồ DKA – kali quyết định insulin.'),
tree:{start:'q1',n:{
 q1:{short:'Đủ tiêu chuẩn',q:'Đủ 3 tiêu chuẩn DKA (glucose/ĐTĐ + β-OHB ≥ 3 + pH < 7,3/HCO₃ < 18)?',y:'q2',n:'e_other',u:'e_lab'},
 q2:{short:'K < 3,5',q:'K < 3,5 mmol/L?',y:'e_lowk',n:'q3'},
 q3:{short:'pH < 7',q:'pH < 7,0?',y:'e_bicar',n:'q4'},
 q4:{short:'Glucose < 13,9',q:'Glucose đã < 13,9 mmol/L?',y:'e_gluc',n:'e_ins'},
 e_lab:{dx:'Chưa đủ xét nghiệm',next:'Glucose, β-OHB, khí máu TM, K',tx:'Bù dịch nếu mất nước',re:'Ngay',esc:'—',sec:3},
 e_other:{dx:'Không đủ tiêu chuẩn DKA',next:'Nghĩ HHS, toan ceton do rượu/nhịn đói, toan lactic, ngộ độc',tx:'Theo nguyên nhân',re:'—',esc:'—',sec:4},
 e_lowk:{dx:'DKA có K < 3,5',next:'K mỗi giờ, monitor',tx:'KCl 10 mmol/giờ; CHƯA insulin; dịch',re:'1 giờ',esc:'K < 2,5/loạn nhịp → hồi sức',sec:6,drugs:['dk_kcl','dk_nacl']},
 e_bicar:{dx:'DKA nặng pH < 7,0',next:'Hồi sức',tx:'Bicarbonat 100 mmol trong 2 giờ + insulin + dịch + K',re:'Khí máu 2 giờ',esc:'Hồi sức',sec:6,drugs:['dk_bicar','dk_ins']},
 e_gluc:{dx:'DKA đang điều trị, glucose < 13,9',next:'Kiểm tra tiêu chuẩn kết thúc',tx:'Thêm glucose 5–10%, giảm insulin 0,05 đơn vị/kg/giờ',re:'Glucose mỗi giờ',esc:'—',sec:6,drugs:['dk_d5','dk_g10']},
 e_ins:{dx:'DKA, K ≥ 3,5',next:'Theo dõi giờ',tx:'Insulin 0,1 đơn vị/kg/giờ + dịch + K theo nồng độ',re:'Glucose mỗi giờ, K 2 giờ',esc:'Không đạt đích → kiểm tra bơm',sec:6,drugs:['dk_ins','dk_kcl']}}},
cases:[
 {title:'DKA có hạ kali',steps:[
  {h:'Bệnh cảnh',t:'Nữ 24 tuổi, type 1, bỏ insulin 2 ngày, nôn. Glucose 28, β-OHB 5,8, pH 7,12, HCO₃ 9, K 3,1.',ask:{q:'Bước đầu tiên về insulin?',o:[
   ['Chưa truyền insulin; bù KCl 10 mmol/giờ + dịch; bắt đầu insulin khi K ≥ 3,5',true,'Insulin làm K giảm thêm → loạn nhịp.'],
   ['Insulin 0,1 đơn vị/kg/giờ ngay',false,'Nguy hiểm khi K < 3,5.']]}},
  {h:'Giờ thứ 6',t:'Glucose 12,5; β-OHB 2,1; pH 7,25.',ask:{q:'Điều chỉnh?',o:[
   ['Thêm glucose 10%, giảm insulin 0,05 đơn vị/kg/giờ, tiếp tục đến hết toan',true,'Không ngừng insulin khi còn ceton.'],
   ['Ngừng insulin vì glucose < 13,9',false,'Toan ceton sẽ nặng lại.']]}}]},
 {title:'DKA bình đường huyết do SGLT2i',steps:[
  {h:'Bệnh cảnh',t:'Nam 58 tuổi, type 2 dùng empagliflozin, sau phẫu thuật nhịn ăn. Glucose 10,2; β-OHB 4,6; pH 7,18.',ask:{q:'Xử trí?',o:[
   ['DKA bình đường huyết: ngừng SGLT2i; glucose 5–10% song song NaCl 0,9% NGAY từ đầu + insulin TM',true,'Cần glucose để truyền đủ insulin.'],
   ['Không phải DKA vì glucose < 11,1',false,'Có ĐTĐ → không cần ngưỡng glucose.']]}}]}],
pearls:['Kali trước, insulin sau.','Không ngừng insulin vì glucose bình thường – chỉ ngừng khi hết ceton.','Dùng β-OHB máu, không dùng ceton niệu/anion gap để kết thúc.','SGLT2i gây DKA với glucose gần bình thường.','Insulin nền dưới da 1–2 giờ trước khi ngừng truyền TM.'],
refs:[['hgc24','Đồng thuận ADA/EASD/JBDS/AACE/DTS 2024'],['ada26_6','ADA 2026 mục 6: định nghĩa, phòng ngừa. Xử trí nội trú nằm ở mục 16 – CHƯA đọc'],['jbds_hhs22','JBDS (phối hợp HHS)']],
pending:['Phù não: đồng thuận 2024 nhắc mannitol và thở máy nhưng KHÔNG nêu liều – theo hồi sức','Ngưỡng phosphat: phần mềm giữ 0,32 mmol/L (1,0 mg/dL); bản Diabetologia in 1,0 mmol/L – cần đối chiếu PDF gốc','ADA 2026 mục 16 (chăm sóc nội trú)']
};
LEC.hhs={title:'Hội chứng tăng áp lực thẩm thấu (HHS)',upd:'23/12/2026',
quick:{
 alarm:['Áp lực thẩm thấu > 350 mOsm/kg','Hôn mê, co giật, dấu thần kinh khu trú','Suy thận cấp, nhồi máu cơ tim, đột quỵ, nhiễm khuẩn kèm','Na/áp lực thẩm thấu giảm quá nhanh (phù não, hủy myelin)'],
 now:['Xác nhận: glucose ≥ 33,3; áp lực thẩm thấu hiệu dụng > 300 (hoặc toàn phần > 320); β-OHB < 3; pH ≥ 7,3 '+H.c('dkalab','Công cụ DKA/HHS'),'Bù dịch ưu tiên: '+d('hh_nacl','NaCl 0,9%')+' 1 L giờ đầu','K trước insulin','Dự phòng huyết khối: '+d('hh_enox','enoxaparin')],
 labs:['Glucose, Na, K, ure, áp lực thẩm thấu mỗi giờ × 6 giờ, rồi mỗi 2 giờ '+H.c('osmtrend','Theo dõi xu hướng')+'','Creatinin, CK, troponin, cấy','β-OHB, khí máu TM (loại trừ DKA phối hợp)'],
 tx:['Dịch là điều trị chính','Insulin '+d('hh_ins','0,05 đơn vị/kg/giờ')+' (HHS + DKA: 0,1)','Glucose < 13,9: '+d('hh_d5','glucose 5–10%')+'; giữ 10–15 mmol/L trong 24 giờ đầu','K 3,5–5,0: '+d('hh_kcl','KCl')+' 20–30 mmol/L'],
 avoid:['Insulin liều cao/bolus ở HHS đơn thuần','Glucose giảm > 5 mmol/L/giờ; Na giảm > 10 mmol/L/24 giờ','NaCl 0,45% khi chưa bù đủ thể tích','Quên dự phòng huyết khối'],
 call:['Hồi sức: hôn mê, áp lực thẩm thấu > 350, suy cơ quan','Nội tiết sau ổn định'],
 icu:['Áp lực thẩm thấu > 350','GCS < 12','Suy tim, suy thận cấp nặng, sốc']},
s:{
1:H.h('Tiêu chuẩn')+s('hgc24')+s('jbds_hhs22')+H.tb(['Nguồn','Tiêu chuẩn'],[['Đồng thuận 2024','Glucose ≥ 33,3 mmol/L (600 mg/dL); áp lực thẩm thấu hiệu dụng > 300 mOsm/kg (hoặc toàn phần > 320); β-OHB < 3,0; pH ≥ 7,3 và HCO₃ ≥ 15'],['JBDS','Giảm thể tích nặng, glucose ≥ 30 mmol/L, áp lực thẩm thấu ≥ 320, không toan ceton đáng kể']])+H.p('Áp lực thẩm thấu hiệu dụng = 2 × Na + glucose (mmol/L).')+H.h('Đối tượng')+H.ul(['Người cao tuổi ĐTĐ type 2, nhiều bệnh','Nhiễm khuẩn, uống ít nước, lợi tiểu, corticoid']),
2:H.tb(['Thời điểm','Việc cần làm'],[['Giờ 0–1','Dịch 1 L; xét nghiệm; K'],['Giờ 1–6','Dịch 500–1000 mL/giờ; insulin khi glucose không còn giảm với dịch hoặc theo đồng thuận; theo dõi giờ'],['6–24 giờ','Giới hạn tốc độ; glucose 10–15 mmol/L'],['24–72 giờ','Hồi phục dần; chuyển insulin dưới da']])+s('jbds_hhs22'),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[['Áp lực thẩm thấu (đo/tính)','Mỗi giờ × 6, rồi 2 giờ','Giảm 3–8 mOsm/kg/giờ','Tốc độ điều chỉnh','Quá nhanh → giảm dịch/insulin'],['Na (đo và hiệu chỉnh)','Như trên','Giảm ≤ 10 mmol/L/24 giờ','Na tăng nhẹ ban đầu là bình thường nếu áp lực thẩm thấu giảm','—'],['Glucose','Mỗi giờ','Giảm ≤ 5 mmol/L/giờ','—','—'],['K','Lúc vào, 2 giờ, 4 giờ','—','Quyết định insulin','—'],['β-OHB, khí máu TM','Lúc vào','≥ 3/pH < 7,3: DKA phối hợp','—','Insulin 0,1 đơn vị/kg/giờ'],['Creatinin, CK, troponin, cấy, X-quang','Lúc vào','—','Biến chứng/khởi phát','—']]),
4:H.h('Chẩn đoán phân biệt')+s('hgc24')+H.tb(['Bệnh','Điểm phân biệt','Xét nghiệm'],[['DKA (có thể phối hợp)','Toan ceton rõ, khởi phát nhanh hơn','β-OHB ≥ 3, pH < 7,3'],['Đột quỵ, xuất huyết nội sọ','Dấu thần kinh khu trú không cải thiện khi áp lực thẩm thấu giảm','CT/MRI sọ'],['Tăng Na đơn thuần (mất nước tự do)','Glucose bình thường','Glucose, áp lực thẩm thấu'],['Nhiễm khuẩn huyết/viêm màng não','Sốt, cổ cứng','Cấy, chọc dịch não tủy'],['Ngộ độc rượu độc','Khoảng trống thẩm thấu tăng, toan AG tăng','Áp lực thẩm thấu đo − tính']])+H.p('Chú ý: HHS và DKA có thể cùng tồn tại (khoảng 1/3 trường hợp) – khi đó dùng insulin liều DKA nhưng giới hạn tốc độ như HHS.'),
5:H.tb(['Dấu hiệu nặng (JBDS)','Hướng'],[['Áp lực thẩm thấu > 350','Đơn vị chăm sóc cao'],['Na > 160','—'],['pH < 7,1, K < 3,5 hoặc > 6','—'],['GCS < 12, SpO₂ < 92%, HA tâm thu < 90','Hồi sức'],['Creatinin > 200 µmol/L, hạ thân nhiệt','—']]),
6:s('jbds_hhs22')+H.ul([d('hh_nacl','NaCl 0,9%')+' 1 L giờ đầu, sau đó 500–1000 mL/giờ; JBDS: cân bằng dương 2–3 L sau 6 giờ, 3–6 L sau 12 giờ','K < 3,5: KCl 10 mmol/giờ, chưa insulin; 3,5–5,0: '+d('hh_kcl','KCl')+' 20–30 mmol/L',d('hh_ins','Insulin 0,05 đơn vị/kg/giờ')+' – glucose giảm ≤ 5 mmol/L/giờ','Glucose < 13,9: '+d('hh_d5','glucose 5–10%'),d('hh_enox','Dự phòng huyết khối')])+'<div class="lfluidwarn">'+H.box('dang','<b>Suy tim, bệnh thận mạn/lọc máu:</b> bolus 250 mL, đánh giá lại sau mỗi lần; theo dõi quá tải.')+'</div>'+H.h('Bắt đầu insulin khi nào: hai nguồn')+H.tb(['Nguồn','Khuyến cáo'],[['Đồng thuận 2024'+s('hgc24'),'Insulin 0,05 đơn vị/kg/giờ khi không có hoặc chỉ có ceton nhẹ (β-OHB < 3,0; pH ≥ 7,3); bắt đầu cùng giai đoạn bù dịch, sau khi K ≥ 3,5'],['JBDS 2022'+s('jbds_hhs22'),'Bù dịch trước; insulin 0,05 đơn vị/kg/giờ khi glucose NGỪNG giảm với dịch đơn thuần, hoặc ngay từ đầu khi ceton > 1 mmol/L']])+H.p('Cả hai: luôn bù dịch trước và K ≥ 3,5. Chọn một cách và ghi rõ trong bệnh án. Người cao tuổi, suy tim, huyết động chưa ổn: cách của JBDS giảm nguy cơ tụt áp do dịch chuyển nước vào tế bào.'),
7:s('jbds_hhs22')+H.tb(['Bối cảnh','Xử trí'],[['Áp lực thẩm thấu không giảm dù cân bằng dương',d('hh_nacl45','NaCl 0,45%')+' (JBDS) – chỉ khi đã bù đủ thể tích; kiểm tra lợi niệu thẩm thấu'],['Điều chỉnh quá nhanh','Giảm tốc độ dịch/insulin; thêm glucose; theo dõi thần kinh'],['HHS + DKA','Insulin 0,1 đơn vị/kg/giờ, giới hạn tốc độ như HHS'],['Suy tim/lọc máu','Bolus nhỏ'],['Người cao tuổi','Nguy cơ huyết khối, loét tì đè – chăm sóc toàn diện']])+H.h('Hồi phục')+H.ul(['Tiêu chuẩn: áp lực thẩm thấu < 300, nước tiểu ≥ 0,5 mL/kg/giờ, ý thức về nền, glucose < 13,9','Chuyển insulin dưới da khi ăn được; nhiều người sau đó chuyển thuốc uống']),
8:H.tb(['Nhóm','Thuốc'],[['Dịch',d('hh_nacl')+' · '+d('hh_nacl45')+' · '+d('hh_d5')],['Insulin – K',d('hh_ins')+' · '+d('hh_kcl')],['Huyết khối',d('hh_enox')]])+H.p('Tốc độ: '+H.c('dkains','insulin')+' · '+H.c('kdka','kali')),
9:s('jbds_hhs22')+H.tb(['Tình huống','Định nghĩa thực hành','Hướng'],[['Glucose không giảm','Giảm < 3 mmol/L/giờ sau bù dịch đủ','Kiểm tra cân bằng dịch, đường truyền insulin; khi đã đủ dịch mới tăng insulin'],['Áp lực thẩm thấu không giảm','Giảm < 3 mOsm/kg/giờ dù cân bằng dương','Cân nhắc NaCl 0,45% (JBDS); kiểm tra lợi niệu thẩm thấu'],['Giảm quá nhanh','Áp lực thẩm thấu > 8 mOsm/kg/giờ, Na > 10 mmol/L/24 giờ, glucose > 5 mmol/L/giờ','Giảm dịch/insulin, thêm glucose; theo dõi thần kinh'],['Ý thức không cải thiện dù áp lực thẩm thấu giảm','—','Đột quỵ, nhiễm khuẩn thần kinh, hủy myelin – CT/MRI']]),
10:s('jbds_hhs22')+H.tb(['Nội dung','Khi nào'],[['Áp lực thẩm thấu, Na, glucose, K','Giờ × 6, rồi 2 giờ'],['Thần kinh','Mỗi 2–4 giờ'],['Cân bằng dịch','Liên tục']])+H.h('Ra viện')+H.ul(['Giáo dục uống đủ nước, "ngày ốm"; tái khám nội tiết']),
13:''},
treeIntro:H.p('Sơ đồ HHS – dịch trước, giới hạn tốc độ.'),
tree:{start:'q1',n:{
 q1:{short:'Tiêu chuẩn',q:'Đủ tiêu chuẩn HHS?',y:'q2',n:'e_no',u:'e_lab'},
 q2:{short:'DKA kèm',q:'β-OHB ≥ 3 hoặc pH < 7,3 (DKA phối hợp)?',y:'e_mix',n:'q3'},
 q3:{short:'K < 3,5',q:'K < 3,5?',y:'e_lowk',n:'e_std'},
 e_lab:{dx:'Chưa đủ xét nghiệm',next:'Glucose, Na, K, ure, áp lực thẩm thấu, β-OHB, khí máu',tx:'Dịch',re:'—',esc:'—',sec:3},
 e_no:{dx:'Không đủ tiêu chuẩn HHS',next:'Tăng đường huyết đơn thuần/DKA',tx:'—',re:'—',esc:'—',sec:4},
 e_mix:{dx:'HHS + DKA',next:'Theo dõi giờ',tx:'Insulin 0,1 đơn vị/kg/giờ, giới hạn tốc độ HHS',re:'Giờ',esc:'Hồi sức',sec:7,drugs:['hh_ins','hh_nacl']},
 e_lowk:{dx:'HHS có hạ K',next:'K mỗi giờ',tx:'KCl 10 mmol/giờ, chưa insulin, dịch',re:'1 giờ',esc:'—',sec:6,drugs:['hh_kcl','hh_nacl']},
 e_std:{dx:'HHS đơn thuần',next:'Theo dõi giờ × 6',tx:'Dịch 1 L giờ đầu; insulin 0,05 đơn vị/kg/giờ; K theo nồng độ; dự phòng huyết khối',re:'Áp lực thẩm thấu, Na mỗi giờ',esc:'> 350 → hồi sức',sec:6,drugs:['hh_nacl','hh_ins','hh_enox']}}},
cases:[
 {title:'Người cao tuổi lơ mơ, glucose 48 mmol/L',steps:[
  {h:'Bệnh cảnh',t:'Nữ 81 tuổi, type 2, viêm phổi, lơ mơ 2 ngày. Glucose 48, Na 152, ure 22. β-OHB 0,8, pH 7,34.',ask:{q:'Áp lực thẩm thấu hiệu dụng và chẩn đoán?',o:[
   ['2 × 152 + 48 = 352 mOsm/kg → HHS nặng',true,'> 350: đơn vị chăm sóc cao.'],
   ['DKA',false,'β-OHB < 3, pH ≥ 7,3.']]}},
  {h:'Giờ thứ 4',t:'Glucose giảm từ 48 xuống 26 trong 3 giờ sau khi dùng insulin 0,1 đơn vị/kg/giờ.',ask:{q:'Đánh giá?',o:[
   ['Giảm quá nhanh (> 5 mmol/L/giờ): giảm insulin về 0,05, thêm glucose nếu cần, theo dõi thần kinh',true,'Nguy cơ phù não, hủy myelin.'],
   ['Tốt, tiếp tục',false,'Vượt giới hạn tốc độ.']]}}]},
 {title:'Áp lực thẩm thấu không giảm',steps:[
  {h:'Bệnh cảnh',t:'Sau 12 giờ, cân bằng dương 5 L, nước tiểu nhiều, áp lực thẩm thấu vẫn 345.',ask:{q:'Cân nhắc?',o:[
   ['Đã bù đủ thể tích → cân nhắc NaCl 0,45% theo JBDS; kiểm tra lợi niệu thẩm thấu',true,'Chỉ sau khi đủ thể tích.'],
   ['Tăng insulin gấp đôi',false,'Không giải quyết thiếu nước tự do.']]}}]}],
pearls:['HHS: dịch là điều trị chính, insulin liều thấp.','Na tăng nhẹ ban đầu là bình thường nếu áp lực thẩm thấu giảm.','Giới hạn: glucose ≤ 5 mmol/L/giờ, Na ≤ 10 mmol/L/24 giờ.','Dự phòng huyết khối cho mọi HHS.','Tìm yếu tố khởi phát: nhiễm khuẩn, nhồi máu, đột quỵ.'],
refs:[['hgc24','Đọc lại 23/12/2026: insulin, dịch, K, tiêu chuẩn hồi phục'],['jbds_hhs22','JBDS HHS'],['ada26_6','ADA 2026']],
pending:['Khoa chọn thời điểm bắt đầu insulin: theo đồng thuận 2024 hay JBDS']
};
LEC.register('dka');LEC.register('hhs');
})();
