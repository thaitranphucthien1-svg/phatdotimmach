/* ===== BÀI GIẢNG: RỐI LOẠN THĂNG BẰNG KIỀM TOAN (mã 'acidbase' – gộp toan chuyển hóa, kiềm chuyển hóa, toan/kiềm hô hấp) – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 ab_bicariv:{rx:'bicariv',ctx:'Bối cảnh: toan chuyển hóa nặng (pH ≤ 7,20) kèm AKI giai đoạn 2–3',ind:'Toan chuyển hóa nặng có AKI giai đoạn 2–3 (BICARICU-2 2025: giảm nhu cầu lọc máu, KHÔNG giảm tử vong). KHÔNG thường quy trong toan lactic; DKA chỉ khi pH < 7,0',wt:'Thể tích cố định, không theo cân nặng',src:['bicaricu2','bicar18','ssc26']},
 ab_nahco3:{rx:'nahco3',ctx:'Bối cảnh: toan chuyển hóa mạn (bệnh thận mạn HCO₃ < 18; toan ống thận; tiêu chảy kéo dài)',ind:'CKD có HCO₃ < 18 mmol/L; toan ống thận; mất HCO₃ qua tiêu hóa kéo dài',wt:'Liều cố định',src:['kdigo_ckd24c','berend14']},
 ab_nacl:G('nacl09','kiềm chuyển hóa đáp ứng NaCl (Cl niệu < 20 mmol/L) có giảm thể tích','Nôn, hút dịch dạ dày, sau lợi tiểu – có giảm thể tích',{start:'Theo mức thiếu dịch; bolus 250–500 mL, đánh giá lại',ci:'Quá tải dịch, suy tim, xơ gan cổ trướng',src:['berend14']}),
 ab_kcl:G('kclpo','kiềm chuyển hóa kèm hạ K','Bù K là điều kiện để sửa kiềm chuyển hóa',{src:['berend14']}),
 ab_aceta:G('aceta','kiềm chuyển hóa ở người quá tải dịch (suy tim, sau lợi tiểu quai)','Kiềm chuyển hóa không bù NaCl được vì quá tải',{start:'250–500 mg uống/TM',interval:'1–2 lần/ngày',dur:'Đến khi HCO₃ giảm',ae:'Hạ K, toan chuyển hóa AG bình thường',ci:'Xơ gan (tăng amoniac, bệnh não gan); hạ K chưa bù',src:['berend14']}),
 ab_spiro:G('spiro','kiềm chuyển hóa không đáp ứng NaCl (cường aldosteron, do lợi tiểu)','Kiềm chuyển hóa Cl niệu > 20 kèm hạ K do cường aldosteron/lợi tiểu',{start:'25–100 mg/ngày',stop:'K > 5,5, AKI',src:['berend14']}),
 ab_insglu:{rx:'insglu',ctx:'Bối cảnh: toan chuyển hóa có tăng K nguy hiểm',ind:'Tăng K kèm toan – điều trị K theo bài Tăng kali máu',wt:'Liều cố định',src:['ukka_k26']}
});
LEC.acidbase={title:'Rối loạn thăng bằng kiềm toan',upd:'23/12/2026',
quick:{
 alarm:['pH < 7,1 hoặc > 7,55','Sốc, lactat tăng','Rối loạn ý thức do tăng CO₂ (pH < 7,25)','Tăng K kèm toan; hạ K nặng kèm kiềm (loạn nhịp)','Khoảng trống thẩm thấu tăng (methanol, ethylene glycol)'],
 now:['Khí máu động mạch + điện giải (Na, K, Cl, HCO₃) + albumin, lactat, ceton, glucose, creatinin','Phân tích 4 bước bằng '+H.c('acidbase','công cụ toan – kiềm'),'Tìm nguyên nhân – điều trị nguyên nhân là chính','Điện tim khi K bất thường'],
 labs:['Anion gap hiệu chỉnh albumin; delta ratio','Áp lực thẩm thấu đo – tính (khoảng trống thẩm thấu)','Cl niệu (kiềm chuyển hóa)','Ceton máu, lactat'],
 tx:['Toan chuyển hóa: điều trị nguyên nhân; '+d('ab_bicariv','bicarbonat TM')+' chỉ khi pH ≤ 7,20 kèm AKI giai đoạn 2–3 (DKA: pH < 7,0)','Kiềm chuyển hóa: '+d('ab_nacl','NaCl 0,9%')+' khi đáp ứng NaCl + '+d('ab_kcl','bù K')+'; quá tải: '+d('ab_aceta','acetazolamid'),'Toan hô hấp: thông khí (NIV khi pH < 7,35, PaCO₂ > 45 ở đợt cấp COPD); oxy đích SpO₂ 88–92% nếu tăng CO₂ mạn','Kiềm hô hấp: điều trị nguyên nhân (đau, thiếu oxy, thuyên tắc phổi, nhiễm khuẩn)'],
 avoid:['Bicarbonat thường quy trong toan lactic','Bicarbonat để điều trị toan hô hấp','Quên hiệu chỉnh anion gap theo albumin','Hạ PaCO₂ quá nhanh khi thở máy ở người tăng CO₂ mạn','Acetazolamid ở xơ gan','Thở lại túi giấy khi chưa loại trừ thiếu oxy'],
 call:['Hồi sức: pH < 7,1, sốc, cần thông khí','Chống độc: nghi methanol, ethylene glycol, salicylat','Thận: AKI cần lọc máu, toan ống thận'],
 icu:['pH < 7,1, sốc','Toan hô hấp cần thông khí xâm nhập','Kiềm nặng pH > 7,55 có loạn nhịp/co giật']},
s:{
1:H.h('Định nghĩa')+H.tb(['Rối loạn tiên phát','pH','Thay đổi tiên phát','Bù trừ dự kiến'],[
  ['Toan chuyển hóa','< 7,35','HCO₃ < 22 mmol/L','Winter: PaCO₂ = 1,5 × HCO₃ + 8 ± 2'],
  ['Kiềm chuyển hóa','> 7,45','HCO₃ > 26 mmol/L','PaCO₂ = 0,7 × HCO₃ + 21 ± 2'],
  ['Toan hô hấp','< 7,35','PaCO₂ > 45 mmHg','HCO₃ tăng 1 (cấp) / 3,5–4 (mạn) mmol/L mỗi 10 mmHg PaCO₂ tăng'],
  ['Kiềm hô hấp','> 7,45','PaCO₂ < 35 mmHg','HCO₃ giảm 2 (cấp) / 4–5 (mạn) mmol/L mỗi 10 mmHg PaCO₂ giảm']])+s('berend14')+
 H.h('Khi nào cần nghĩ đến')+H.ul(['Sốc, nhiễm khuẩn huyết, suy hô hấp, AKI, DKA, ngộ độc','Nôn kéo dài, hút dịch dạ dày, dùng lợi tiểu','COPD, béo phì giảm thông khí, dùng an thần/opioid','Bất thường HCO₃ trên điện giải đồ thường quy']),
2:H.h('Phân tích 4 bước')+s('berend14')+H.ol(['pH: toan hay kiềm? (pH bình thường không loại trừ rối loạn phối hợp)','Rối loạn tiên phát: HCO₃ (chuyển hóa) hay PaCO₂ (hô hấp) đi cùng chiều pH?','Bù trừ dự kiến: ngoài khoảng → có rối loạn thứ hai','Toan chuyển hóa: anion gap hiệu chỉnh albumin → delta ratio; kiềm chuyển hóa: Cl niệu'])+H.p('Công cụ: '+H.c('acidbase','Toan – kiềm (AG, Winter, delta, bù trừ)'))+
 H.tb(['Tình trạng','Hướng'],[['Không ổn định (pH < 7,1, sốc, rối loạn ý thức do CO₂)','Hồi sức, thông khí, điều trị nguyên nhân; hội chẩn lọc máu'],['Ổn định','Tìm nguyên nhân, điều chỉnh điện giải, theo dõi khí máu']]),
3:s('berend14')+H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['Khí máu động mạch','Mọi rối loạn nghi ngờ','pH, PaCO₂ (mmHg), HCO₃ (mmol/L)','Xác định rối loạn','Khí máu TM chỉ ước lượng – không thay PaCO₂ động mạch'],
  ['Anion gap = Na − (Cl + HCO₃)','Toan chuyển hóa','Bình thường ~ 12 (albumin 40 g/L)','AG tăng: lactic, ceton, ure, độc chất','Hiệu chỉnh: AG + 0,25 × (40 − albumin g/L)'],
  ['Delta ratio = (AG − 12)/(24 − HCO₃)','AG tăng','< 1 / 1–2 / > 2','Phối hợp toan AG bình thường / đơn thuần / phối hợp kiềm chuyển hóa','—'],
  ['Lactat','Toan AG tăng, sốc','> 2 mmol/L','Toan lactic','Hồi sức, kiểm soát ổ nhiễm'],
  ['Ceton máu (β-hydroxybutyrat), glucose','Toan AG tăng','—','DKA, toan ceton do rượu/nhịn đói','Bài DKA'],
  ['Áp lực thẩm thấu đo − tính','Toan AG tăng không giải thích','Khoảng trống > 10 mOsm/kg','Methanol, ethylene glycol','Chống độc, lọc máu'],
  ['Creatinin, ure','Mọi bệnh nhân','—','Toan do ure huyết/AKI','Chỉ định lọc máu'],
  ['Cl niệu','Kiềm chuyển hóa','< 20 hoặc > 20 mmol/L','Đáp ứng/không đáp ứng NaCl','Mục 07-B'],
  ['K máu','Mọi rối loạn','—','Toan → K tăng; kiềm → K giảm','Bài Tăng/Hạ kali máu'],
  ['Anion gap niệu (Na + K − Cl niệu)','Toan AG bình thường','Âm: mất qua tiêu hóa; dương: toan ống thận','Phân biệt nguyên nhân','—']]),
4:H.h('Nguyên nhân theo nhóm')+H.tb(['Nhóm','Nguyên nhân'],(D.acidbase&&D.acidbase.cls||[]).map(r=>[r[0],r[1]]))+
 H.h('Chẩn đoán phân biệt/bẫy')+H.ul(['Albumin thấp che lấp AG tăng → luôn hiệu chỉnh','pH bình thường với HCO₃ và PaCO₂ bất thường → rối loạn phối hợp','Toan lactic do metformin, linezolid, thiếu thiamin','Toan pyroglutamic (paracetamol kéo dài, suy dinh dưỡng)','Khí máu TM vs động mạch: PaCO₂ TM cao hơn']),
5:s('gold26')+H.tb(['Rối loạn','Mức nặng','Hướng'],[
  ['Toan chuyển hóa','pH < 7,2 hoặc HCO₃ < 10–12 mmol/L','Hồi sức; cân nhắc bicarbonat theo bối cảnh; lọc máu'],
  ['Kiềm chuyển hóa','pH > 7,55: loạn nhịp, co giật, giảm thông khí','Hồi sức; lọc máu khi kháng trị'],
  ['Toan hô hấp','pH < 7,35 (cấp) – NIV; pH < 7,25 hoặc rối loạn ý thức – cân nhắc đặt nội khí quản','Thông khí'],
  ['Kiềm hô hấp','Thường không nguy hiểm tự thân','Tìm nguyên nhân nguy hiểm (thuyên tắc phổi, nhiễm khuẩn huyết, salicylat)']])+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[['Ngoại trú','Toan chuyển hóa mạn nhẹ (CKD), nguyên nhân rõ'],['Nhập viện','pH < 7,25, nguyên nhân chưa rõ, ngộ độc'],['Hồi sức','pH < 7,1, sốc, cần thông khí']]),
6:H.h('Nguyên tắc chung')+H.ol(['Điều trị nguyên nhân (sốc, nhiễm khuẩn, DKA, thông khí, nôn, lợi tiểu)','Điều chỉnh K song song (toan che lấp thiếu K; sửa toan làm K giảm)','Theo dõi khí máu, điện giải mỗi 2–6 giờ khi nặng'])+
 H.h('Bicarbonat TM – khi nào')+s('bicaricu2')+s('ssc26')+H.tb(['Bối cảnh','Khuyến cáo'],[
  ['Toan chuyển hóa nặng (pH ≤ 7,20) + AKI giai đoạn 2–3',d('ab_bicariv','Natri bicarbonat 4,2%')+': cân nhắc. BICARICU-2 (627 người): tử vong 90 ngày 62,1% so với 61,7%, không khác nhau; cần lọc máu 35% so với 50%. SSC 2026: gợi ý dùng, bằng chứng rất thấp'],
  ['Toan lactic do giảm tưới máu, không kèm AKI giai đoạn 2–3','KHÔNG dùng để nâng HA hay giảm vận mạch (SSC 2026)'],
  ['DKA','Chỉ khi pH < 7,0 (bài DKA)'],
  ['Toan AG bình thường mạn/CKD HCO₃ < 18',d('ab_nahco3','Natri bicarbonat uống')],
  ['Tăng K kèm toan','Theo bài Tăng kali máu; '+d('ab_insglu','insulin – glucose')]]),
7:H.h('A. Toan chuyển hóa')+s('berend14')+s('kdigo_ckd24')+H.tb(['Nguyên nhân','Điều trị đặc thù'],[
  ['Toan lactic','Hồi sức, kiểm soát ổ nhiễm, ngừng metformin'],
  ['DKA/toan ceton','Bài DKA; toan ceton do rượu/nhịn đói: glucose + dịch + thiamin'],
  ['AKI/ure huyết','Lọc máu khi kháng trị/quá tải'],
  ['Ngộ độc rượu độc','Fomepizol/ethanol + lọc máu – hội chẩn chống độc'],
  ['Salicylat','Kiềm hóa nước tiểu, lọc máu khi nặng'],
  ['Tiêu chảy','Bù dịch + bicarbonat/citrat uống khi kéo dài'],
  ['Toan ống thận','Bicarbonat/citrat uống, bù K (typ 1, 2); typ 4: xử trí tăng K'],
  ['Do NaCl 0,9% truyền nhiều','Chuyển dịch cân bằng (Ringer lactat)'],
  ['Bệnh thận mạn','HCO₃ < 18: bicarbonat uống, không vượt giới hạn trên']])+
 H.h('B. Kiềm chuyển hóa')+H.tb(['Phân loại','Nguyên nhân','Điều trị'],[
  ['Cl niệu < 20 (đáp ứng NaCl)','Nôn, hút dịch dạ dày, sau lợi tiểu, sau tăng CO₂ mạn',d('ab_nacl','NaCl 0,9%')+' + '+d('ab_kcl','KCl')+'; PPI nếu hút dịch dạ dày kéo dài'],
  ['Cl niệu > 20 (không đáp ứng)','Cường aldosteron, Cushing, đang dùng lợi tiểu, Bartter/Gitelman, hạ K nặng','Bù K; '+d('ab_spiro','spironolacton')+'/amilorid; tìm nguyên nhân nội tiết'],
  ['Quá tải dịch (suy tim)','Sau lợi tiểu quai',d('ab_aceta','Acetazolamid')+' (không dùng ở xơ gan)']])+
 H.h('C. Toan hô hấp')+H.ul(['Tìm nguyên nhân: COPD, an thần/opioid, thần kinh – cơ, béo phì giảm thông khí','Oxy đích SpO₂ 88–92% nếu tăng CO₂ mạn','NIV khi pH < 7,35 và PaCO₂ > 45 mmHg (đợt cấp COPD)'+s('gold26'),'pH < 7,25 hoặc rối loạn ý thức/thất bại NIV: đặt nội khí quản','Không dùng bicarbonat'])+
 H.h('D. Kiềm hô hấp')+H.ul(['Nguyên nhân: đau, lo âu, sốt/nhiễm khuẩn huyết, thuyên tắc phổi, thiếu oxy, salicylat, xơ gan, có thai','Điều trị nguyên nhân; không thở lại túi giấy khi chưa loại trừ thiếu oxy','Sau thở máy ở người tăng CO₂ mạn: tránh hạ PaCO₂ nhanh (kiềm sau tăng CO₂)'])+
 H.h('E. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Đa thuốc (lợi tiểu, metformin); ngưỡng hồi sức thấp'],['Suy tim','Bicarbonat TM gây quá tải natri; kiềm do lợi tiểu → acetazolamid'],['Bệnh thận mạn','Toan mạn – bicarbonat uống; AKI chồng → lọc máu'],['Xơ gan','Kiềm hô hấp thường gặp; tránh acetazolamid; hạ K làm nặng bệnh não gan'],['ĐTĐ','DKA, toan lactic do metformin, toan ceton SGLT2i (đường huyết có thể bình thường)'],['Có thai','Kiềm hô hấp sinh lý (PaCO₂ ~ 30 mmHg)']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh toan – kiềm.')+H.tb(['Rối loạn','Thuốc'],[['Toan chuyển hóa',d('ab_bicariv')+' · '+d('ab_nahco3')+' · '+d('ab_insglu')],['Kiềm chuyển hóa',d('ab_nacl')+' · '+d('ab_kcl')+' · '+d('ab_aceta')+' · '+d('ab_spiro')]]),
9:H.tb(['Tình huống','Hướng'],[['Toan không cải thiện dù điều trị','Nguyên nhân ẩn (thiếu máu mạc treo, ngộ độc), lọc máu'],['Kiềm chuyển hóa không hồi phục','Còn hạ K/Cl, còn mất dịch dạ dày, cường aldosteron'],['Toan hô hấp thất bại NIV','Đặt nội khí quản'],['Rối loạn phối hợp','Phân tích lại bù trừ và delta ratio']]),
10:H.tb(['Nội dung','Khi nào'],[['Khí máu, điện giải','2–6 giờ khi nặng; 12–24 giờ khi ổn'],['Khí máu sau NIV','1–2 giờ'],['CKD: HCO₃','2–4 tuần sau khởi trị bicarbonat']]),
13:''},
treeIntro:H.p('Sơ đồ phân tích khí máu 4 bước – dùng kèm '+H.c('acidbase','công cụ tính')+'.'),
tree:{start:'q1',n:{
 q1:{short:'pH',q:'pH < 7,35 (toan máu)?',y:'q2',n:'q5',u:'e_abg'},
 q2:{short:'HCO₃ thấp',q:'HCO₃ < 22 mmol/L (rối loạn tiên phát chuyển hóa)?',y:'q3',n:'e_racid'},
 q3:{short:'AG',q:'Anion gap hiệu chỉnh albumin > 12?',y:'e_hag',n:'e_nag',u:'e_needag'},
 q5:{short:'Kiềm máu',q:'pH > 7,45 (kiềm máu)?',y:'q6',n:'e_normal'},
 q6:{short:'HCO₃ cao',q:'HCO₃ > 26 mmol/L (kiềm chuyển hóa tiên phát)?',y:'q7',n:'e_ralk'},
 q7:{short:'Cl niệu',q:'Cl niệu < 20 mmol/L?',y:'e_clresp',n:'e_clres',u:'e_needcl'},
 e_abg:{dx:'Chưa có khí máu',next:'Khí máu động mạch + điện giải + albumin',tx:'—',re:'—',esc:'—',sec:3},
 e_racid:{dx:'Toan hô hấp',next:'Bù trừ cấp/mạn; tìm nguyên nhân',tx:'Thông khí; NIV khi pH < 7,35 và PaCO₂ > 45 (COPD); oxy đích 88–92%',re:'Khí máu 1–2 giờ',esc:'pH < 7,25/rối loạn ý thức → đặt nội khí quản',sec:7},
 e_hag:{dx:'Toan chuyển hóa AG tăng',next:'Lactat, ceton, creatinin, khoảng trống thẩm thấu; delta ratio',tx:'Điều trị nguyên nhân; bicarbonat TM khi pH ≤ 7,20 + AKI giai đoạn 2–3',re:'Khí máu 2–6 giờ',esc:'pH < 7,1, sốc, ngộ độc → hồi sức, lọc máu',sec:7,drugs:['ab_bicariv']},
 e_nag:{dx:'Toan chuyển hóa AG bình thường',next:'Anion gap niệu; tiêu chảy, toan ống thận, NaCl',tx:'Điều trị nguyên nhân; bicarbonat/citrat uống khi mạn',re:'12–24 giờ',esc:'—',sec:7,drugs:['ab_nahco3']},
 e_needag:{dx:'Chưa tính anion gap',next:'Na, Cl, HCO₃, albumin',tx:'—',re:'—',esc:'—',sec:3},
 e_normal:{dx:'pH bình thường',next:'HCO₃, PaCO₂ bất thường? → rối loạn phối hợp',tx:'Theo nguyên nhân',re:'—',esc:'—',sec:4},
 e_ralk:{dx:'Kiềm hô hấp',next:'Tìm nguyên nhân (thiếu oxy, thuyên tắc phổi, nhiễm khuẩn, salicylat)',tx:'Điều trị nguyên nhân',re:'—',esc:'—',sec:7},
 e_clresp:{dx:'Kiềm chuyển hóa đáp ứng NaCl',next:'Đánh giá thể tích, K',tx:'NaCl 0,9% + KCl; quá tải → acetazolamid',re:'12–24 giờ',esc:'pH > 7,55',sec:7,drugs:['ab_nacl','ab_kcl']},
 e_clres:{dx:'Kiềm chuyển hóa không đáp ứng NaCl',next:'Renin, aldosteron; rà lợi tiểu',tx:'Bù K; spironolacton/amilorid',re:'24–48 giờ',esc:'—',sec:7,drugs:['ab_spiro','ab_kcl']},
 e_needcl:{dx:'Chưa có Cl niệu',next:'Cl niệu mẫu ngẫu nhiên',tx:'—',re:'—',esc:'—',sec:3}}},
cases:[
 {title:'Toan chuyển hóa ở bệnh nhân nhiễm khuẩn huyết + AKI',steps:[
  {h:'Bệnh cảnh',t:'Nam 70 tuổi, sốc nhiễm khuẩn, AKI giai đoạn 3. pH 7,12; PaCO₂ 24; HCO₃ 8; Na 138; Cl 104; albumin 25 g/L; lactat 6.',ask:{q:'AG hiệu chỉnh và bù trừ?',o:[
   ['AG = 26; hiệu chỉnh ≈ 29,75 (tăng); Winter dự kiến 18–22 → PaCO₂ 24 cao hơn → kèm toan hô hấp',true,'AG = 138 − 112 = 26; + 0,25 × 15 = 3,75.'],
   ['AG bình thường; bù trừ phù hợp',false,'Sai tính toán; bỏ qua albumin.']]}},
  {h:'Điều trị',t:'',ask:{q:'Bicarbonat?',o:[
   ['Cân nhắc bicarbonat 4,2% (pH ≤ 7,2 + AKI giai đoạn 2–3) song song hồi sức, kiểm soát ổ nhiễm, hỗ trợ hô hấp',true,'BICARICU-2: giảm nhu cầu lọc máu, không giảm tử vong; toan hô hấp phối hợp cần hỗ trợ thông khí.'],
   ['Không bao giờ dùng bicarbonat trong toan lactic',false,'Bối cảnh AKI giai đoạn 2–3 khác toan lactic đơn thuần.']]}}]},
 {title:'Nôn kéo dài – kiềm chuyển hóa',steps:[
  {h:'Bệnh cảnh',t:'Nữ 45 tuổi, hẹp môn vị, nôn 5 ngày. pH 7,52; HCO₃ 38; PaCO₂ 48; K 2,8; Cl niệu 8.',ask:{q:'Phân tích?',o:[
   ['Kiềm chuyển hóa; PaCO₂ dự kiến 0,7 × 38 + 21 = 47,6 ± 2 → bù trừ phù hợp; Cl niệu < 20 → đáp ứng NaCl',true,'PaCO₂ 48 là bù trừ, không phải toan hô hấp.'],
   ['Toan hô hấp + kiềm chuyển hóa',false,'PaCO₂ nằm trong khoảng bù trừ dự kiến.']]}},
  {h:'Điều trị',t:'',ask:{q:'Xử trí?',o:[
   ['NaCl 0,9% + KCl, sonde giải áp + PPI; xử trí hẹp môn vị',true,'Bù Cl và K để thận thải HCO₃.'],
   ['Acetazolamid',false,'Bệnh nhân giảm thể tích – cần NaCl.']]}}]}],
pearls:['Luôn hiệu chỉnh anion gap theo albumin.','pH bình thường không loại trừ rối loạn – hai rối loạn ngược chiều có thể bù nhau.','PaCO₂ "cao" trong kiềm chuyển hóa thường là bù trừ – tính 0,7 × HCO₃ + 21.','Kiềm chuyển hóa không sửa được khi còn thiếu K và Cl.','Bicarbonat TM ở toan nặng kèm AKI giai đoạn 2–3: để giảm nhu cầu lọc máu, không phải để giảm tử vong.'],
refs:[['berend14','Tiếp cận sinh lý toan – kiềm, công thức bù trừ'],['bicaricu2','Bicarbonat ở toan nặng + AKI (đọc tóm tắt chính thức 23/12/2026)'],['bicar18','BICAR-ICU 2018 – đã được BICARICU-2 kiểm chứng lại'],['ssc26','Bicarbonat trong sốc nhiễm khuẩn'],['kdigo_ckd24','Toan chuyển hóa trong CKD'],['gold26','NIV trong đợt cấp COPD'],['ukka_k26','Tăng K']],
pending:['Liều thiamin, fomepizol trong ngộ độc – theo phác đồ chống độc','Công thức bù trừ là ước lượng – đối chiếu lâm sàng']
};
LEC.register('acidbase');
})();
