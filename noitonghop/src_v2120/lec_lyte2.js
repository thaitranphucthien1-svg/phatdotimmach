/* ===== BÀI GIẢNG: HẠ ĐƯỜNG HUYẾT ('hypog'), TĂNG KALI MÁU ('hyperk'), HẠ NATRI MÁU ('hypona') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(REFS,{
 octr_tox:{t:'Austin Health Clinical Toxicology – Sulphonylureas (07/2023) và Queensland Poisons Information Centre – Octreotide (07/2023): octreotide trong hạ đường huyết do sulfonylurê',org:'Úc – chống độc',y:2023,url:'https://www.poisonsinfo.health.qld.gov.au/for-health-professionals/antidote-stocking-recommendations/octreotide',v:'ok'}});
Object.assign(LECD,{
 hg_tab:G('gtab','hạ đường huyết – tỉnh, nuốt được (quy tắc 15–15)','Glucose < 3,9 mmol/L, tỉnh',{start:'15–20 g glucose uống',maint:'Lặp lại mỗi 15 phút nếu < 3,9 (tối đa 3 lần)',wt:'Liều cố định',src:['ada26_6','jbds_hypo']}),
 hg_g10:G('g10','hạ đường huyết – không nuốt được, có đường truyền; hoặc duy trì chống tái phát','Glucose TM',{start:'150–200 mL (15–20 g) trong 15 phút',maint:'Duy trì 100 mL/giờ khi nguy cơ tái phát (sulfonylurê, insulin dài, suy thận)',wt:'Thể tích cố định',src:['jbds_hypo']}),
 hg_g20:G('g20','hạ đường huyết – glucose TM','Thay glucose 10%',{start:'75–100 mL (15–20 g) trong 15 phút',wt:'Thể tích cố định',src:['jbds_hypo']}),
 hg_g30:G('g30','hạ đường huyết – glucose TM (ưu trương)','Khi chỉ có glucose 30%',{start:'50–60 mL (15–18 g) tiêm TM chậm qua TM lớn',wt:'Thể tích cố định',note:'Ưu trương – nguy cơ viêm TM, hoại tử khi thoát mạch',src:['jbds_hypo']}),
 hg_glucag:G('glucag','hạ đường huyết nặng chưa có đường truyền','Không nuốt được, chưa có đường TM',{start:'1 mg tiêm bắp/dưới da',note:'ADA 2026 ưu tiên dạng xịt mũi 3 mg hoặc bút pha sẵn khi có',ci:'Kém hiệu quả khi cạn glycogen (rượu, suy dinh dưỡng, suy gan); tránh ở hạ đường huyết do sulfonylurê (kích thích tiết insulin)',src:['ada26_6']}),
 hg_thia:G('thiamine','hạ đường huyết ở người nghiện rượu/suy dinh dưỡng','Trước/cùng glucose – không trì hoãn glucose',{start:'100 mg TM chậm/tiêm bắp',src:['jbds_hypo']}),
 hg_octr:G('octr','hạ đường huyết tái phát do sulfonylurê','Tái phát dù truyền glucose',{start:'50 mcg tiêm dưới da mỗi 8 giờ (Queensland) hoặc 50–100 mcg mỗi 6 giờ (Austin)',maint:'Hoặc 50 mcg TM rồi truyền 25 mcg/giờ',dur:'Ít nhất 24 giờ; theo dõi glucose thêm ≥ 12 giờ sau khi ngừng',off:'Ngoài chỉ định chính thức',src:['octr_tox']}),
 hk_cagluc:{rx:'cagluc',ctx:'Bối cảnh: tăng K có biến đổi điện tim',ind:'Ổn định màng cơ tim',wt:'Liều cố định',src:['ukka_k26']},
 hk_cacl:G('cacl','tăng K + ngừng/dọa ngừng tuần hoàn','Cần tác dụng nhanh, đường trung tâm',{start:'10 mL calci clorid 10% TM trong 5 phút',note:'Tương đương ~ 6,8 mmol calci (như 30 mL calci gluconat 10%)',wt:'Liều cố định',src:['ukka_k26']}),
 hk_insglu:{rx:'insglu',ctx:'Bối cảnh: chuyển K vào tế bào',ind:'K ≥ 6,0 hoặc có biến đổi điện tim',wt:'Liều cố định',src:['ukka_k26']},
 hk_g10:G('g10','phòng hạ glucose sau insulin – glucose trong tăng K','Glucose trước điều trị < 7,0 mmol/L',{start:'50 mL/giờ × 5 giờ (25 g)',wt:'Thể tích cố định',src:['ukka_k26']}),
 hk_salb:{rx:'salb',ctx:'Bối cảnh: hỗ trợ insulin-glucose trong tăng K',ind:'Không dùng đơn độc khi tăng K nặng',wt:'Liều cố định',src:['ukka_k26']},
 hk_szc:{rx:'szck',ctx:'Bối cảnh: thải K qua ruột trong tăng K cấp – bệnh viện hiện KHÔNG có',ind:'K ≥ 6,0 (UKKA)',wt:'Liều cố định',src:['ukka_k26']},
 hk_patir:{rx:'patir',ctx:'Bối cảnh: tăng K – thay SZC; duy trì RAS – bệnh viện hiện KHÔNG có',ind:'Lựa chọn khi K ≥ 6,0 hoặc duy trì',wt:'Liều cố định',src:['ukka_k26']},
 hk_kalim:G('kalim','tăng K – khi không có SZC/patiromer','Lựa chọn thay thế, không dùng cấp cứu',{start:'15–30 g/ngày uống, chia 2–3 lần; mỗi liều pha 30–50 mL nước',dur:'Ngắn ngày, theo K',wt:'Liều cố định',src:['kalimate_pi','ukka_k26']}),
 hk_kayex:G('kayex','tăng K – khi không có SZC/patiromer','Lựa chọn thay thế, không dùng cấp cứu',{start:'15 g uống × 1–4 lần/ngày',max:'60 g/ngày',dur:'Ngắn ngày, theo K',wt:'Liều cố định',src:['fda_kayex','ukka_k26']}),
 hn_nacl3:G('nacl3','hạ Na có triệu chứng nặng/vừa','Co giật, hôn mê, nôn, lú lẫn',{start:'Nặng: 150 mL truyền trong 20 phút, kiểm tra Na sau 20 phút, nhắc lại tối đa 2 lần (đích tăng 5 mmol/L). Vừa: 150 mL × 1 lần',max:'Không tăng > 10 mmol/L/24 giờ (≤ 8 nếu nguy cơ hủy myelin cao)',wt:'Thể tích cố định (châu Âu 2014)',src:['eu_na14']}),
 hn_nacl:G('nacl09','hạ Na giảm thể tích','Giảm thể tích',{start:'0,5–1 mL/kg/giờ',wt:'Cân nặng thực tế',src:['eu_na14']}),
 hn_urea:G('urea','SIAD – tăng thải nước','SIAD, sau hạn chế nước không đủ',{start:'0,25–0,5 g/kg/ngày (thường 15–30 g/ngày)',wt:'Cân nặng thực tế',src:['eu_na14']}),
 hn_furo:G('furo','SIAD – phối hợp muối ăn','SIAD',{start:'20–40 mg uống 1 lần/ngày kèm muối',wt:'Liều cố định',src:['eu_na14']}),
 hn_d5:G('d5w','hạ Na đã tăng quá nhanh – tái hạ Na có kiểm soát','Vượt giới hạn tốc độ',{start:'10 mL/kg truyền trong 1 giờ, kiểm tra Na',wt:'Cân nặng thực tế',src:['eu_na14']}),
 hn_ddavp:G('ddavp','hạ Na đã tăng quá nhanh','Phối hợp glucose 5%',{start:'2 mcg TM, có thể nhắc lại mỗi 8 giờ',wt:'Liều cố định',src:['eu_na14']})
});
LEC.hypog={title:'Hạ đường huyết',upd:'23/12/2026',
quick:{
 alarm:['Hôn mê, co giật','Tái phát sau xử trí (sulfonylurê, insulin dài, suy thận/gan)','Người không ĐTĐ có hạ đường huyết (tìm nguyên nhân)'],
 now:['Đo glucose; không đo được mà nghi ngờ → điều trị ngay','Tỉnh: '+d('hg_tab','15–20 g glucose uống')+', kiểm tra lại sau 15 phút '+H.c('gluc','Công cụ glucose'),'Không nuốt được, có đường truyền: '+d('hg_g10','glucose 10% 150–200 mL')+' hoặc '+d('hg_g20','20% 75–100 mL'),'Chưa có đường truyền: '+d('hg_glucag','glucagon 1 mg tiêm bắp'),'Nghiện rượu: '+d('hg_thia','thiamin')+' cùng lúc (không trì hoãn glucose)'],
 labs:['Glucose mao mạch mỗi 15 phút đến ≥ 3,9, rồi 1–2 giờ','Creatinin, men gan','Không ĐTĐ: glucose, insulin, C-peptid, β-OHB, sulfonylurê niệu TRONG cơn'],
 tx:['Sau khi ≥ 3,9: ăn carbohydrat chậm','Sulfonylurê/insulin dài/suy thận: truyền glucose 10% duy trì, theo dõi ≥ 24 giờ','Sulfonylurê tái phát: '+d('hg_octr','octreotide')],
 avoid:['Glucagon ở hạ đường huyết do sulfonylurê','Đường saccarose ở người dùng acarbose (dùng glucose)','Cho về sớm khi do sulfonylurê','Bỏ hẳn insulin nền ở type 1','Glucose ưu trương qua TM nhỏ'],
 call:['Nội tiết: hạ đường huyết không ĐTĐ, tái phát'],
 icu:['Hôn mê kéo dài sau điều chỉnh glucose','Quá liều insulin/sulfonylurê có chủ đích']},
s:{
1:H.h('Định nghĩa và phân mức (ADA)')+s('ada26_6')+H.tb(['Mức','Định nghĩa'],[['1','Glucose < 3,9 mmol/L (70 mg/dL) và ≥ 3,0'],['2','Glucose < 3,0 mmol/L (54 mg/dL)'],['3','Hạ đường huyết nặng: rối loạn ý thức/thể chất cần người khác hỗ trợ']])+H.p('Không ĐTĐ: tam chứng Whipple – triệu chứng + glucose thấp + hết triệu chứng khi nâng glucose.'+s('es_hypo09'))+H.h('Nguyên nhân/yếu tố nguy cơ')+H.ul(['Insulin, sulfonylurê (gliclazid, glimepirid, glibenclamid)','Bỏ bữa, vận động nhiều, rượu','Suy thận, suy gan, nhiễm khuẩn huyết','Suy thượng thận, insulinoma (không ĐTĐ)']),
2:s('jbds_hypo')+H.ol(['Đo glucose','Tỉnh → uống; không → TM/glucagon','Kiểm tra lại sau 15 phút','Ăn khi ≥ 3,9','Tìm nguyên nhân, quyết định theo dõi'])+H.tb(['Tình trạng','Hướng'],[['Hôn mê/co giật','Glucose TM/glucagon ngay; bảo vệ đường thở'],['Tỉnh','Glucose uống']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[['Glucose mao mạch','Mọi bệnh nhân','< 3,9 mmol/L','Chẩn đoán','Xác nhận bằng glucose huyết tương khi được'],['Creatinin','Mọi bệnh nhân','—','Suy thận kéo dài tác dụng thuốc','Theo dõi lâu hơn'],['Men gan, albumin','Nghi suy gan','—','Giảm tân tạo glucose','—'],['Insulin, C-peptid, proinsulin, β-OHB, sulfonylurê','Không ĐTĐ, lấy TRONG cơn','—','Insulinoma, sulfonylurê, insulin ngoại sinh','Nội tiết'],['Cortisol','Nghi suy thượng thận','—','—','—']]),
4:H.h('Chẩn đoán phân biệt')+s('es_hypo09')+H.tb(['Bệnh','Phân biệt','Gợi ý'],[['Đột quỵ/xuất huyết nội sọ','Dấu khu trú không hết khi glucose bình thường','CT sọ'],['Co giật, sau cơn','Tiền sử động kinh','Glucose bình thường'],['Ngộ độc rượu','Hơi thở mùi rượu – NHƯNG rượu cũng gây hạ đường huyết','Đo glucose bắt buộc'],['Giả hạ đường huyết','Máy đo mao mạch sai khi tuần hoàn kém, hematocrit cao','Glucose huyết tương'],['Hạ đường huyết không ĐTĐ','Tam chứng Whipple','Insulin, C-peptid, β-OHB trong cơn']])+H.p('Người dùng chẹn beta có thể không có triệu chứng adrenergic (run, hồi hộp) – chỉ có vã mồ hôi, lú lẫn.'),
5:H.tb(['Nguy cơ tái phát/kéo dài','Theo dõi'],[['Sulfonylurê','≥ 24 giờ, truyền glucose 10% duy trì'],['Insulin nền/trộn liều cao, quá liều','12–24 giờ+'],['Suy thận/suy gan','≥ 24 giờ'],['Người cao tuổi, sống một mình','Ngưỡng nhập viện thấp']]),
6:H.ul([d('hg_tab','Glucose uống 15–20 g')+' (quy tắc 15–15); sau 3 lần không đáp ứng → TM','Glucose TM: '+d('hg_g10','10% 150–200 mL')+' / '+d('hg_g20','20% 75–100 mL')+' / '+d('hg_g30','30% 50–60 mL')+' trong 15 phút',d('hg_glucag','Glucagon 1 mg')+' khi chưa có đường truyền','Ngừng insulin truyền TM (không bỏ hẳn insulin nền ở type 1)'])+s('jbds_hypo'),
7:s('jbds_hypo')+s('ada26_6')+H.tb(['Bối cảnh','Xử trí'],[['Sulfonylurê','Nhập viện ≥ 24 giờ, '+d('hg_g10','glucose 10% 100 mL/giờ')+'; tái phát → '+d('hg_octr','octreotide')],['Insulin','Type 1: giảm insulin nền 10–20%, không bỏ; rà kỹ thuật tiêm, bữa ăn, thận'],['Acarbose','Dùng GLUCOSE (saccarose bị chặn hấp thu)'],['Nghiện rượu/suy dinh dưỡng',d('hg_thia','Thiamin')+' trước/cùng glucose; glucagon kém hiệu quả'],['Suy thận/suy gan','Theo dõi ≥ 24 giờ; giảm liều insulin 25–50% khi ra viện'],['Người cao tuổi','Nới đích HbA1c; tránh sulfonylurê tác dụng dài'],['Không ĐTĐ','Tìm nguyên nhân (insulinoma, suy thượng thận, thuốc)']]),
8:H.tb(['Nhóm','Thuốc'],[['Uống',d('hg_tab')],['TM',d('hg_g10')+' · '+d('hg_g20')+' · '+d('hg_g30')],['Khác',d('hg_glucag')+' · '+d('hg_thia')+' · '+d('hg_octr')]]),
9:s('jbds_hypo')+H.tb(['Tình huống','Hướng'],[['Không đáp ứng sau 3 lần uống','Glucose TM'],['Tái phát dù truyền glucose','Glucose 10% liên tục/20% qua TM trung tâm; octreotide nếu sulfonylurê; tìm suy thượng thận, nhiễm khuẩn huyết'],['Ý thức không hồi phục dù glucose bình thường','Phù não, đột quỵ, nguyên nhân khác – CT']]),
10:s('ada26_6')+H.tb(['Nội dung','Khi nào'],[['Glucose','Mỗi 1–2 giờ khi truyền duy trì; ≥ 24 giờ nếu sulfonylurê/suy thận'],['Rà soát thuốc','Trước ra viện: giảm/ngừng sulfonylurê, giảm insulin, nới đích HbA1c ở người cao tuổi'],['Giáo dục','Nhận biết triệu chứng, quy tắc 15–15, mang glucose theo; người nhà biết dùng glucagon'],['CGM','Cân nhắc khi hạ đường huyết tái phát/không nhận biết'],['Tái khám','1–2 tuần']])+H.h('Quay lại ngay khi')+H.ul(['Hạ đường huyết tái phát, lơ mơ']),
13:''},
treeIntro:H.p('Sơ đồ xử trí hạ đường huyết.'),
tree:{start:'q1',n:{
 q1:{short:'< 3,9',q:'Glucose < 3,9 mmol/L (hoặc nghi ngờ mà không đo được)?',y:'q2',n:'e_no'},
 q2:{short:'Nuốt được',q:'Tỉnh, nuốt được?',y:'e_oral',n:'q3'},
 q3:{short:'Đường truyền',q:'Có đường truyền TM?',y:'e_iv',n:'e_gluc'},
 e_no:{dx:'Không hạ đường huyết',next:'Tìm nguyên nhân khác',tx:'—',re:'—',esc:'—',sec:4},
 e_oral:{dx:'Hạ đường huyết, tỉnh',next:'Kiểm tra lại 15 phút',tx:'Glucose 15–20 g uống, lặp lại tối đa 3 lần; ăn khi ≥ 3,9',re:'15 phút',esc:'Không đáp ứng → TM',sec:6,drugs:['hg_tab']},
 e_iv:{dx:'Hạ đường huyết nặng, có đường truyền',next:'Kiểm tra lại 15 phút',tx:'Glucose 10% 150–200 mL hoặc 20% 75–100 mL trong 15 phút; duy trì nếu nguy cơ tái phát',re:'15 phút',esc:'Không hồi phục ý thức → CT, hồi sức',sec:6,drugs:['hg_g10','hg_g20']},
 e_gluc:{dx:'Hạ đường huyết nặng, chưa có đường truyền',next:'Đặt đường truyền ngay',tx:'Glucagon 1 mg tiêm bắp (không dùng ở sulfonylurê nếu có lựa chọn khác)',re:'15 phút',esc:'—',sec:6,drugs:['hg_glucag']}}},
cases:[
 {title:'Hạ đường huyết do glibenclamid ở người bệnh thận mạn',steps:[
  {h:'Bệnh cảnh',t:'Nam 79 tuổi, CKD G4, dùng glibenclamid. Lơ mơ, glucose 1,9. Sau glucose 20% 100 mL tỉnh lại, glucose 7,8.',ask:{q:'Xử trí tiếp?',o:[
   ['Nhập viện, glucose 10% 100 mL/giờ, theo dõi glucose 1–2 giờ ≥ 24 giờ; tái phát → octreotide; ngừng glibenclamid',true,'Sulfonylurê + suy thận: tái phát kéo dài.'],
   ['Cho về vì đã tỉnh',false,'Nguy cơ tái phát cao.']]}}]},
 {title:'Người dùng acarbose',steps:[
  {h:'Bệnh cảnh',t:'Nữ 66 tuổi, dùng insulin + acarbose, run, vã mồ hôi, glucose 3,1, tỉnh.',ask:{q:'Cho gì?',o:[
   ['Viên glucose 15–20 g',true,'Acarbose chặn hấp thu saccarose.'],
   ['Nước đường mía/bánh kẹo',false,'Hấp thu bị chặn.']]}}]}],
pearls:['Đo được thì đo, không đo được mà nghi ngờ thì điều trị.','Sulfonylurê: theo dõi ≥ 24 giờ, glucagon không phải lựa chọn tốt.','Acarbose: dùng glucose, không dùng đường mía.','Không bỏ hẳn insulin nền ở type 1.','Hạ đường huyết không ĐTĐ: lấy mẫu TRONG cơn.'],
refs:[['ada26_6','ADA 2026'],['jbds_hypo','JBDS hạ đường huyết'],['es_hypo09','Endocrine Society 2009'],['octr_tox','Liều octreotide (đọc 23/12/2026)']],
pending:['Octreotide là chỉ định ngoài nhãn: cần quy trình hoặc hội chẩn tại bệnh viện']
};
LEC.hyperk={title:'Tăng kali máu',upd:'23/12/2026',
quick:{
 alarm:['K ≥ 6,5 mmol/L','Biến đổi điện tim: T cao nhọn, PR dài, mất P, QRS giãn, nhịp chậm, hình sin','Yếu cơ, liệt','AKI, thiểu niệu'],
 now:['Điện tim + K NGAY (loại trừ tán huyết mẫu)','Biến đổi điện tim: '+d('hk_cagluc','calci gluconat 10% 30 mL')+' TM 10 phút (ngừng tuần hoàn: '+d('hk_cacl','calci clorid')+')',d('hk_insglu','Insulin 10 đơn vị + 25 g glucose')+' ± '+d('hk_salb','salbutamol 10–20 mg khí dung')+' '+H.c('hkins','Công cụ insulin – glucose'),'Ngừng thuốc tăng K (RAS, MRA, NSAID, trimethoprim, heparin)'],
 labs:['K (lặp sau 1, 2, 4, 6, 24 giờ)','Glucose mao mạch trước và 15–120 phút sau insulin','Creatinin, khí máu (toan), CK'],
 tx:['Thải K: còn nước tiểu, không giảm thể tích → lợi tiểu quai; kháng trị/AKI nặng/đang lọc máu → lọc máu cấp, liên hệ sớm','Bổ sung, tác dụng chậm: '+d('hk_kalim','Kalimate')+' hoặc '+d('hk_kayex','Kayexalate'),'Glucose trước < 7: '+d('hk_g10','glucose 10% 50 mL/giờ × 5 giờ')],
 avoid:['Chờ K lặp lại khi đã có biến đổi điện tim','Salbutamol đơn độc khi tăng K nặng','Trông cậy vào Kalimate/Kayexalate để hạ K cấp cứu; dùng kèm sorbitol','Bicarbonat TM thường quy','Quên theo dõi glucose sau insulin (hạ đường huyết)'],
 call:['Thận: lọc máu cấp, tăng K kháng trị','Tim mạch: rối loạn nhịp'],
 icu:['K ≥ 6,5 có biến đổi điện tim không đáp ứng','Cần lọc máu, monitor liên tục']},
s:{
1:H.h('Phân độ (UKKA 2026)')+s('ukka_k26')+H.tb(['Mức','K (mmol/L)'],[['Nhẹ','5,5–5,9'],['Trung bình','6,0–6,4'],['Nặng','≥ 6,5 hoặc có biến đổi điện tim']])+H.h('Nguyên nhân')+H.ul(['Giảm thải: AKI, CKD, thuốc (ACEi/ARB, MRA, NSAID, trimethoprim, heparin, CNI), suy thượng thận','Chuyển ra ngoài tế bào: toan, thiếu insulin, tiêu cơ vân, ly giải u, tán huyết','Giả tăng K: tán huyết mẫu, tiểu cầu/bạch cầu rất cao']),
2:s('ukka_k26')+H.ol(['Điện tim ngay','Biến đổi điện tim → calci','Chuyển K vào tế bào','Thải K','Tìm nguyên nhân, ngừng thuốc'])+H.tb(['Tình trạng','Hướng'],[['K ≥ 6,5 hoặc biến đổi điện tim','Cấp cứu: calci + insulin-glucose ± salbutamol + thải K, monitor'],['6,0–6,4','Insulin-glucose cân nhắc theo lâm sàng; thải K'],['5,5–5,9','Rà soát thuốc, chế độ ăn; ngoại trú lặp lại trong 3 ngày']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[['Điện tim','Mọi K ≥ 6,0','T cao nhọn → QRS giãn → hình sin','Độc tính tim','Calci ngay'],['K lặp lại (mẫu máu không tán huyết)','Nghi giả tăng K','—','Loại trừ giả','Không trì hoãn điều trị nếu điện tim bất thường'],['Glucose mao mạch','Trước, 15, 30, 45, 60, 90, 120 phút sau insulin; rồi mỗi giờ đến 6 giờ (12 giờ nếu suy thận nặng)','—','Hạ đường huyết','Glucose 10%'],['Creatinin, khí máu, CK, acid uric','Mọi bệnh nhân','—','Nguyên nhân','—'],['K sau điều trị','1, 2, 4, 6 và 24 giờ','—','Tái phát (insulin hết tác dụng sau 4–6 giờ)','Lặp lại']]),
4:H.h('Điện tim theo mức')+H.tb(['Giai đoạn','Dấu hiệu'],[['Sớm','T cao nhọn, PR dài'],['Muộn','Mất P, QRS giãn, nhịp chậm, hình sin, rung thất/vô tâm thu']])+H.h('Chẩn đoán phân biệt')+H.ul(['Giả tăng K (tán huyết, tiểu cầu > 500 G/L, bạch cầu rất cao, garô lâu)','Nhịp chậm do thuốc (chẹn beta, digoxin)']),
5:H.tb(['Mức','Nơi xử trí'],[['≥ 6,5 hoặc biến đổi điện tim','Cấp cứu, monitor'],['6,0–6,4','Lặp lại trong 1 ngày (ngoại trú)/nhập viện tùy bối cảnh'],['5,5–5,9','Lặp lại trong 3 ngày']]),
6:s('ukka_k26')+H.ol(['Biến đổi điện tim: '+d('hk_cagluc','calci gluconat 10% 30 mL')+' TM 10 phút; nhắc lại sau 5–10 phút nếu điện tim chưa cải thiện',d('hk_insglu','Insulin nhanh 10 đơn vị + 25 g glucose')+' TM 15 phút; glucose trước < 7: thêm '+d('hk_g10','glucose 10% 50 mL/giờ × 5 giờ'),d('hk_salb','Salbutamol 10–20 mg khí dung')+' (hỗ trợ)','Thải K: lợi tiểu quai khi còn nước tiểu và không thiếu dịch; lọc máu khi kháng trị/AKI nặng/bệnh nhân lọc máu','Bổ sung: '+d('hk_kalim','Kalimate 15–30 g/ngày')+' hoặc '+d('hk_kayex','Kayexalate 15 g × 1–4 lần/ngày')+'; nơi có thuốc: '+d('hk_szc','SZC')+' hoặc '+d('hk_patir','patiromer')])+H.box('caut','<b>Bệnh viện có Kalimate, Kayexalate; không có SZC, patiromer</b> (khai báo 23/12/2026). UKKA 2026 không còn dùng nhựa gắn kali thường quy ở cả tăng K cấp và mạn. Chỉ dùng như lựa chọn thay thế, ngắn ngày; không trông cậy vào nhựa để hạ K cấp cứu. Không kèm sorbitol, không dùng khi tắc ruột hoặc giảm nhu động ruột.'),
7:s('ukka_k26')+s('kdigo_ckd24c')+H.tb(['Bối cảnh','Xử trí'],[['Bệnh nhân lọc máu','K ≥ 6,5: lọc máu cấp; có biến đổi điện tim vẫn tiêm calci dù sắp lọc'],['AKI','Bài AKI – chỉ định lọc máu'],['CKD dùng RAS','Không ngừng RAS khi K tăng nhẹ: chế độ ăn, lợi tiểu, chất gắn K để duy trì'],['Toan chuyển hóa','Điều trị toan; bicarbonat khi có chỉ định riêng'],['Digoxin','Calci thận trọng – hội chẩn; cân nhắc kháng thể kháng digoxin'],['Người cao tuổi/ĐTĐ','Nguy cơ hạ đường huyết sau insulin cao hơn – theo dõi glucose đủ thời gian']])+H.p('Chi tiết theo bệnh nhân: '+H.tab('lyplan','tab chọn phác đồ điện giải')+'.'),
8:H.tb(['Nhóm','Thuốc'],[['Ổn định màng',d('hk_cagluc')+' · '+d('hk_cacl')],['Chuyển K vào tế bào',d('hk_insglu')+' · '+d('hk_g10')+' · '+d('hk_salb')],['Thải K – có tại bệnh viện',d('hk_kalim')+' · '+d('hk_kayex')],['Thải K – hướng dẫn ưu tiên, bệnh viện không có',d('hk_szc')+' · '+d('hk_patir')]]),
9:H.tb(['Tình huống','Hướng'],[['Điện tim không cải thiện sau calci','Nhắc lại calci; lọc máu'],['K tăng lại sau 4–6 giờ','Lặp insulin-glucose; thải K; lọc máu'],['Tăng K mạn tái diễn','Chế độ ăn, thuốc, chất gắn K']]),
10:s('ukka_k26')+H.tb(['Nội dung','Khi nào'],[['K','1, 2, 4, 6 và 24 giờ sau điều trị'],['Glucose mao mạch','Trước; 15, 30, 45, 60, 90, 120 phút; rồi mỗi giờ đến 6 giờ (12 giờ nếu suy thận nặng)'],['Điện tim/monitor','Đến khi K < 6,0 và điện tim bình thường'],['Ra viện','K ổn định; kế hoạch thuốc gây tăng K (giữ RAS khi có thể với chất gắn K); xét nghiệm lại 1–2 tuần'],['Chế độ ăn','Tư vấn K khi CKD']])+H.h('Quay lại ngay khi')+H.ul(['Yếu cơ, hồi hộp, ngất']),
13:''},
treeIntro:H.p('Sơ đồ xử trí tăng K theo UKKA.'),
tree:{start:'q1',n:{
 q1:{short:'Điện tim',q:'Có biến đổi điện tim do K?',y:'e_ecg',n:'q2'},
 q2:{short:'K ≥ 6,5',q:'K ≥ 6,5 mmol/L?',y:'e_severe',n:'q3'},
 q3:{short:'K ≥ 6,0',q:'K 6,0–6,4?',y:'e_mod',n:'e_mild'},
 e_ecg:{dx:'Tăng K có biến đổi điện tim',next:'Monitor',tx:'Calci TM + insulin-glucose ± salbutamol + thải K (lợi tiểu/lọc máu)',re:'Điện tim sau calci 5–10 phút; K 1–2 giờ',esc:'Không đáp ứng → lọc máu',sec:6,drugs:['hk_cagluc','hk_insglu','hk_salb']},
 e_severe:{dx:'Tăng K nặng không biến đổi điện tim',next:'Monitor',tx:'Insulin-glucose ± salbutamol + thải K (lợi tiểu/lọc máu)',re:'K 1, 2, 4, 6 giờ',esc:'Lọc máu',sec:6,drugs:['hk_insglu','hk_salb']},
 e_mod:{dx:'Tăng K trung bình',next:'Tìm nguyên nhân',tx:'Cân nhắc insulin-glucose; thải K; ngừng thuốc',re:'K trong ngày',esc:'Tăng thêm',sec:6,drugs:['hk_insglu','hk_kalim','hk_kayex']},
 e_mild:{dx:'Tăng K nhẹ',next:'Lặp lại trong 3 ngày',tx:'Rà soát thuốc, chế độ ăn',re:'3 ngày',esc:'—',sec:5}}},
cases:[
 {title:'K 7,1 + QRS giãn ở người lọc máu',steps:[
  {h:'Bệnh cảnh',t:'Nam 62 tuổi, lọc máu chu kỳ, bỏ 1 buổi lọc. K 7,1, QRS 140 ms.',ask:{q:'Ưu tiên?',o:[
   ['Calci gluconat 30 mL TM ngay + insulin-glucose + lọc máu cấp',true,'Có biến đổi điện tim vẫn tiêm calci dù sắp lọc.'],
   ['Chuyển ngay đi lọc máu, không cần calci',false,'Nguy cơ ngừng tim trước khi lọc.']]}}]},
 {title:'Hạ đường huyết sau insulin-glucose',steps:[
  {h:'Bệnh cảnh',t:'Nữ 74 tuổi, CKD G4, K 6,6, glucose trước điều trị 5,8. Đã cho insulin 10 đơn vị + 25 g glucose.',ask:{q:'Phòng hạ đường huyết?',o:[
   ['Glucose 10% 50 mL/giờ × 5 giờ; glucose mao mạch theo lịch đến 12 giờ (suy thận nặng)',true,'UKKA.'],
   ['Không cần vì đã cho 25 g glucose',false,'Insulin kéo dài hơn glucose bolus.']]}}]}],
pearls:['Điện tim trước, K lặp lại sau.','Calci không làm giảm K – chỉ bảo vệ tim.','Insulin hết tác dụng sau 4–6 giờ – K có thể tăng lại.','Glucose trước < 7: cần truyền glucose kéo dài.','Bệnh nhân lọc máu có biến đổi điện tim: calci trước, lọc sau.'],
refs:[['ukka_k26','UKKA 2026'],['kalimate_pi','Liều Kalimate'],['fda_kayex','Liều Kayexalate'],['kdigo_ckd24c','CKD'],['nice203','NICE']],
pending:['Đối chiếu tờ hướng dẫn Kalimate/Kayexalate của lô thuốc đang dùng tại khoa dược (các tờ ghi số lần/ngày và cách thụt giữ khác nhau)']
};
LEC.hypona={title:'Hạ natri máu',upd:'23/12/2026',
quick:{
 alarm:['Triệu chứng nặng: nôn, co giật, hôn mê, suy hô hấp','Hạ Na cấp (< 48 giờ)','Na tăng > 10 mmol/L/24 giờ (nguy cơ hủy myelin)','Nguy cơ hủy myelin cao: Na ≤ 105, hạ K, nghiện rượu, suy dinh dưỡng, bệnh gan'],
 now:['Đánh giá triệu chứng – mức nặng quyết định điều trị, không chỉ con số','Triệu chứng nặng: '+d('hn_nacl3','NaCl 3% 150 mL')+' trong 20 phút, đo lại Na, tối đa 2 lần nữa (đích tăng 5)','Áp lực thẩm thấu máu, áp lực thẩm thấu niệu, Na niệu, glucose (Na hiệu chỉnh '+H.c('na','Công cụ Na')+')','Rà thuốc: thiazid, SSRI, carbamazepin, desmopressin'],
 labs:['Na mỗi 4–6 giờ khi điều chỉnh (sau NaCl 3%: 20 phút)','Áp lực thẩm thấu máu, niệu; Na niệu','TSH, cortisol khi nghi','K (bù K làm tăng Na)'],
 tx:['Giảm thể tích: '+d('hn_nacl','NaCl 0,9%'),'SIAD: hạn chế nước; '+d('hn_urea','urea')+' hoặc '+d('hn_furo','furosemide + muối'),'Tăng thể tích: hạn chế nước, điều trị bệnh nền','Tăng quá nhanh: '+d('hn_d5','glucose 5%')+' ± '+d('hn_ddavp','desmopressin')],
 avoid:['Tăng Na > 10 mmol/L/24 giờ (> 8 nếu nguy cơ cao)','NaCl 0,9% ở SIAD (có thể làm Na giảm thêm)','Chờ xét nghiệm khi có triệu chứng nặng','Quên tính đến bù K và lợi niệu tự phát khi hết nguyên nhân'],
 call:['Hồi sức: triệu chứng nặng','Nội tiết/thận: SIAD kéo dài, nguyên nhân không rõ'],
 icu:['Co giật, hôn mê','Cần NaCl 3% nhiều liều, theo dõi Na sát']},
s:{
1:H.h('Phân loại (châu Âu 2014)')+s('eu_na14')+H.tb(['Theo','Phân nhóm'],[['Na','Nhẹ 130–135; trung bình 125–129; nặng < 125 mmol/L'],['Thời gian','Cấp < 48 giờ; mạn ≥ 48 giờ (không rõ → coi như mạn)'],['Triệu chứng','Nặng: nôn, co giật, hôn mê, suy hô hấp; vừa: buồn nôn, lú lẫn, đau đầu'],['Áp lực thẩm thấu','Nhược trương (< 275); đẳng trương (giả hạ Na); ưu trương (glucose, mannitol)'],['Thể tích','Giảm – bình thường (SIAD) – tăng (suy tim, xơ gan, thận hư)']]),
2:H.ol(['Triệu chứng nặng? → NaCl 3% ngay','Loại trừ hạ Na không nhược trương (glucose)','Áp lực thẩm thấu niệu: < 100 → uống nhiều nước/ít muối; > 100 → ADH hoạt động','Na niệu: < 30 → giảm thể tích hiệu dụng; > 30 → SIAD, lợi tiểu, suy thượng thận, mất muối thận','Đánh giá thể tích','Điều trị theo nguyên nhân, giới hạn tốc độ'])+s('eu_na14'),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[['Áp lực thẩm thấu máu','Mọi bệnh nhân','< 275 mOsm/kg nhược trương','Loại trừ giả hạ Na','—'],['Glucose (Na hiệu chỉnh) '+H.c('na','Tính')+'','Mọi bệnh nhân','—','Hạ Na ưu trương','—'],['Áp lực thẩm thấu niệu','Mọi bệnh nhân','≤ 100 / > 100 mOsm/kg','Uống nhiều nước vs ADH','—'],['Na niệu','Mọi bệnh nhân (trước lợi tiểu)','≤ 30 / > 30 mmol/L','Giảm thể tích hiệu dụng vs SIAD/mất muối','—'],['TSH, cortisol','Nghi SIAD','—','Suy giáp, suy thượng thận phải loại trừ trước khi chẩn đoán SIAD','—'],['K','Mọi bệnh nhân','—','Bù K làm tăng Na','Tính vào tốc độ'],['Na theo dõi','Sau NaCl 3%: 20 phút; điều chỉnh: 4–6 giờ','Tăng ≤ 10 (≤ 8)/24 giờ','—','Vượt → glucose 5% ± desmopressin']]),
4:H.h('Chẩn đoán phân biệt')+H.tb(['Nhóm','Na niệu','Ví dụ'],[['Giảm thể tích','< 30 (ngoài thận) / > 30 (thận)','Nôn, tiêu chảy / lợi tiểu, mất muối não'],['Thể tích bình thường','> 30','SIAD, suy giáp, suy thượng thận, thiazid'],['Tăng thể tích','< 30 (thường)','Suy tim, xơ gan, thận hư'],['Uống nhiều nước/ít muối','Áp lực thẩm thấu niệu < 100','Uống bia nhiều, ăn ít ("tea and toast")']]),
5:H.tb(['Yếu tố','Ý nghĩa'],[['Triệu chứng nặng','Điều trị cấp cứu bất kể Na'],['Cấp (< 48 giờ)','Nguy cơ phù não cao'],['Nguy cơ hủy myelin cao','Giới hạn ≤ 8 mmol/L/24 giờ'+s('us_na13')],['Na < 125','Nhập viện']]),
6:s('eu_na14')+H.tb(['Mức triệu chứng','Xử trí'],[['Nặng',d('hn_nacl3','NaCl 3% 150 mL')+' trong 20 phút → Na sau 20 phút → nhắc lại tối đa 2 lần đến khi tăng 5 mmol/L; sau đó NaCl 0,9% chậm, điều trị nguyên nhân'],['Vừa','NaCl 3% 150 mL × 1 lần; đích tăng 5 mmol/L/24 giờ'],['Không/nhẹ, mạn','Không nâng Na nhanh; điều trị theo thể tích và nguyên nhân']])+H.box('dang','Giới hạn: tăng ≤ 10 mmol/L trong 24 giờ đầu và ≤ 8 mmol/L mỗi 24 giờ tiếp theo (châu Âu 2014); nguy cơ hủy myelin cao: ≤ 8 mmol/L/24 giờ.'),
7:s('eu_na14')+s('us_na13')+H.tb(['Thể','Xử trí'],[['Giảm thể tích',d('hn_nacl','NaCl 0,9%')+' 0,5–1 mL/kg/giờ; Na có thể tăng nhanh khi hết giảm thể tích (ADH tắt) – theo dõi sát'],['SIAD','Hạn chế nước (500–800 mL/ngày, dưới lượng nước tiểu); '+d('hn_urea','urea 0,25–0,5 g/kg/ngày')+'; '+d('hn_furo','furosemide')+' + muối'],['Tăng thể tích','Hạn chế nước; điều trị bệnh nền; lợi tiểu quai; xơ gan: ngừng lợi tiểu khi Na < 125'],['Do thiazid','Ngừng thiazid'],['Suy giáp/suy thượng thận','Bù hormon'],['Đã tăng quá nhanh',d('hn_d5','Glucose 5% 10 mL/kg/giờ')+' ± '+d('hn_ddavp','desmopressin 2 mcg TM')]])+H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Thiazid, SSRI, ăn ít; té ngã do hạ Na nhẹ mạn'],['Suy tim','Hạn chế nước, tối ưu điều trị suy tim'],['Xơ gan','Nguy cơ hủy myelin cao; albumin; hạn chế nước'],['Bệnh thận mạn','Đáp ứng urea/lợi tiểu thay đổi'],['Nghiện rượu/suy dinh dưỡng','≤ 8 mmol/L/24 giờ']])+H.p('Chọn phác đồ theo bệnh nhân: '+H.tab('lyplan','tab chọn phác đồ điện giải')+'.'),
8:H.tb(['Nhóm','Thuốc'],[['Cấp',d('hn_nacl3')+' · '+d('hn_nacl')],['SIAD',d('hn_urea')+' · '+d('hn_furo')],['Điều chỉnh quá nhanh',d('hn_d5')+' · '+d('hn_ddavp')]])+H.p('Công cụ: '+H.c('na','Na hiệu chỉnh, tốc độ')+' · '+H.c('fwd','thiếu nước tự do')),
9:H.tb(['Tình huống','Hướng'],[['Na không tăng dù hạn chế nước','Áp lực thẩm thấu niệu cao (> 500) → urea/thuốc'],['Na tăng quá nhanh','Glucose 5% ± desmopressin'],['Hủy myelin (khởi phát 2–6 ngày sau)','Rối loạn nói, nuốt, liệt tứ chi – MRI; tái hạ Na sớm']]),
10:s('eu_na14')+H.tb(['Nội dung','Khi nào'],[['Na','Sau NaCl 3%: 20 phút; khi điều chỉnh: 4–6 giờ; rồi hằng ngày'],['Nước vào – ra, cân nặng','Hằng ngày'],['Dấu thần kinh (hủy myelin)','2–6 ngày sau điều chỉnh'],['Ra viện','Nguyên nhân đã xử lý, thuốc gây hạ Na đã rà soát, hướng dẫn hạn chế nước (SIAD)'],['Tái khám','Na sau 1 tuần']])+H.h('Quay lại ngay khi')+H.ul(['Lú lẫn, buồn nôn, té ngã, co giật']),
13:''},
treeIntro:H.p('Sơ đồ chẩn đoán – điều trị hạ Na.'),
tree:{start:'q1',n:{
 q1:{short:'Triệu chứng nặng',q:'Có triệu chứng nặng (nôn, co giật, hôn mê, suy hô hấp)?',y:'e_sev',n:'q2'},
 q2:{short:'Nhược trương',q:'Áp lực thẩm thấu máu < 275 (nhược trương)?',y:'q3',n:'e_nonhypo',u:'e_lab'},
 q3:{short:'Giảm thể tích',q:'Giảm thể tích?',y:'e_hypov',n:'q4'},
 q4:{short:'Tăng thể tích',q:'Tăng thể tích (suy tim, xơ gan, thận hư)?',y:'e_hyperv',n:'e_siad'},
 e_sev:{dx:'Hạ Na có triệu chứng nặng',next:'Na sau 20 phút',tx:'NaCl 3% 150 mL/20 phút, nhắc lại tối đa 2 lần (đích +5 mmol/L)',re:'20 phút; rồi 6, 12 giờ',esc:'Hồi sức',sec:6,drugs:['hn_nacl3']},
 e_lab:{dx:'Chưa có áp lực thẩm thấu',next:'Áp lực thẩm thấu máu, glucose',tx:'—',re:'—',esc:'—',sec:3},
 e_nonhypo:{dx:'Hạ Na không nhược trương (giả/ưu trương)',next:'Glucose, lipid, protein',tx:'Điều trị nguyên nhân',re:'—',esc:'—',sec:4},
 e_hypov:{dx:'Hạ Na giảm thể tích',next:'Na niệu',tx:'NaCl 0,9% 0,5–1 mL/kg/giờ; theo dõi Na tăng nhanh',re:'4–6 giờ',esc:'Vượt giới hạn → glucose 5%',sec:7,drugs:['hn_nacl']},
 e_hyperv:{dx:'Hạ Na tăng thể tích',next:'Bệnh nền',tx:'Hạn chế nước, lợi tiểu quai',re:'Hằng ngày',esc:'—',sec:7},
 e_siad:{dx:'Thể tích bình thường – nghi SIAD',next:'TSH, cortisol; áp lực thẩm thấu niệu, Na niệu; tìm nguyên nhân',tx:'Hạn chế nước; urea hoặc furosemide + muối',re:'Hằng ngày',esc:'—',sec:7,drugs:['hn_urea','hn_furo']}}},
cases:[
 {title:'Co giật do hạ Na',steps:[
  {h:'Bệnh cảnh',t:'Nữ 72 tuổi, dùng indapamid, nôn, co giật. Na 112, K 2,9.',ask:{q:'Xử trí?',o:[
   ['NaCl 3% 150 mL trong 20 phút, đo Na, nhắc lại đến tăng 5 mmol/L; giới hạn ≤ 8 mmol/L/24 giờ (hạ K – nguy cơ cao); ngừng indapamid',true,'Triệu chứng nặng + nguy cơ hủy myelin.'],
   ['Hạn chế nước và chờ',false,'Triệu chứng nặng cần điều trị ngay.']]}},
  {h:'Giờ 12',t:'Na đã 121 (tăng 9), bù K đang tiếp tục, nước tiểu nhiều.',ask:{q:'Hướng?',o:[
   ['Nguy cơ vượt giới hạn: glucose 5% ± desmopressin 2 mcg',true,'Bù K và lợi niệu làm Na tăng nhanh.'],
   ['Tiếp tục NaCl 3%',false,'Vượt giới hạn.']]}}]},
 {title:'SIAD do viêm phổi',steps:[
  {h:'Bệnh cảnh',t:'Nam 66 tuổi, viêm phổi, Na 124, không triệu chứng nặng, thể tích bình thường, áp lực thẩm thấu niệu 480, Na niệu 62, TSH và cortisol bình thường.',ask:{q:'Điều trị?',o:[
   ['SIAD: hạn chế nước; urea nếu không đủ; điều trị viêm phổi',true,'Châu Âu 2014.'],
   ['NaCl 0,9% 2 L',false,'Ở SIAD có thể làm Na giảm thêm.']]}}]}],
pearls:['Triệu chứng quyết định mức khẩn, không chỉ con số Na.','Giới hạn tăng ≤ 10 (≤ 8 nếu nguy cơ cao) mmol/L/24 giờ.','Bù K cũng làm tăng Na.','NaCl 0,9% không phải lựa chọn cho SIAD.','Hết nguyên nhân (giảm thể tích, thuốc) → lợi niệu → Na tăng nhanh.'],
refs:[['eu_na14','Châu Âu 2014'],['us_na13','Nhóm chuyên gia Mỹ 2013'],['ese14','ESE 2014'],['verb13','Verbalis 2013']],
pending:['Hướng dẫn riêng của Bộ Y tế về hạ natri: chưa tìm thấy','Bệnh viện có urea dạng uống hay không']
};
LEC.register('hypog');LEC.register('hyperk');LEC.register('hypona');
})();
