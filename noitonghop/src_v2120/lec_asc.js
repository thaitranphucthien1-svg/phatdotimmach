/* ===== BÀI GIẢNG: CỔ TRƯỚNG DO XƠ GAN (mã 'asc') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 as_spiro:G('spiro','cổ trướng độ 2–3 do tăng áp cửa','Lợi tiểu đầu tay',{start:'100 mg/ngày buổi sáng (± furosemide 40 mg)',maint:'Tăng 100 mg mỗi 72 giờ (cùng furosemide, tỉ lệ 100:40)',dur:'Đến khi kiểm soát; sau đó liều thấp nhất hiệu quả',lab:'Cân nặng hằng ngày; Na, K, creatinin mỗi 1–2 tuần khi chỉnh. Đích giảm ≤ 0,5 kg/ngày (không phù chân), ≤ 1 kg/ngày (có phù)',stop:'Na < 125, AKI, bệnh não gan, K > 6, chuột rút nặng',note:'Vú to nam: đổi amilorid',src:['aasld_asc21','easl_dc18']}),
 as_furo:G('furo','cổ trướng – phối hợp spironolacton','Phối hợp',{start:'40 mg/ngày buổi sáng',maint:'Tăng 40 mg cùng spironolacton',stop:'K < 3, AKI, bệnh não gan',src:['aasld_asc21']}),
 as_alb_lvp:G('alb','tháo dịch cổ trướng lượng lớn','Tháo > 5 L',{start:'6–8 g albumin/lít dịch tháo (tính toàn bộ thể tích)',route:'Truyền TM trong/ngay sau chọc tháo',wt:'Theo thể tích dịch tháo',note:'≤ 5 L: không bắt buộc (EASL cân nhắc nếu nguy cơ AKI). Công cụ: số lọ albumin',src:['aasld_asc21','easl_dc18']}),
 as_alb_sbp:G('alb','viêm phúc mạc nhiễm khuẩn tiên phát (SBP)','SBP',{start:'1,5 g/kg trong 6 giờ đầu (ngày 1)',maint:'1 g/kg ngày 3',wt:'Cân nặng thực tế lúc chẩn đoán (chờ thẩm định ở cổ trướng nhiều)',src:['sort99','aasld_asc21']}),
 as_cefotax:G('cefotax','SBP mắc phải cộng đồng','SBP cộng đồng, không dự phòng trước',{start:'2 g TM mỗi 8 giờ',dur:'5–7 ngày',src:['aasld_asc21','kasl_asc26']}),
 as_ceftri:G('ceftri','SBP mắc phải cộng đồng – thay thế cefotaxim','SBP cộng đồng',{start:'1–2 g TM 1 lần/ngày',dur:'5–7 ngày',src:['aasld_asc21','kasl_asc26']}),
 as_piptazo:G('piptazo','SBP bệnh viện/nguy cơ đa kháng','SBP bệnh viện, đã dự phòng quinolon, nhiễm trùng nặng',{start:'4,5 g TM mỗi 6–8 giờ',dur:'5–7 ngày, chỉnh theo cấy',src:['aasld_asc21','easl_dc18']}),
 as_mero:G('mero','SBP bệnh viện/nguy cơ ESBL','Nguy cơ đa kháng cao',{start:'1 g TM mỗi 8 giờ',dur:'5–7 ngày',src:['aasld_asc21','easl_dc18']}),
 as_cipro:G('cipro','dự phòng SBP','Dự phòng thứ phát; tiên phát chọn lọc',{start:'500 mg uống 1 lần/ngày',dur:'Kéo dài',src:['aasld_asc21','bsg_asc20']}),
 as_smx:G('smx','dự phòng SBP (thay quinolon)','Dự phòng',{start:'1 viên 800/160 mg uống 1 lần/ngày',dur:'Kéo dài',note:'Tăng K khi dùng cùng spironolacton',src:['bsg_asc20']})
});
LEC.asc={title:'Cổ trướng do xơ gan',upd:'23/12/2026',
quick:{
 alarm:['Sốt, đau bụng, lú lẫn, hạ HA mới → nghi SBP','Creatinin tăng ≥ 26,5 µmol/L/48 giờ (AKI/HRS-AKI)','Na < 125 mmol/L','Bụng căng khó thở (cổ trướng độ 3), tràn dịch màng phổi phải','Dịch báng có máu/bạch cầu đa nhân rất cao (viêm phúc mạc thứ phát?)'],
 now:['CHỌC DÒ chẩn đoán: cổ trướng mới, MỌI lần nhập viện, sốt/đau bụng/bệnh não gan/AKI/xuất huyết – không cần truyền huyết tương/tiểu cầu trước','Dịch: đếm tế bào, albumin (SAAG '+H.c('saag','Tính SAAG')+'), protein, cấy vào chai cấy máu tại giường ≥ 10 mL','Ngừng NSAID; đánh giá lợi tiểu theo Na, K, creatinin'],
 labs:['Bạch cầu đa nhân dịch ≥ 250/mm³ = SBP','SAAG ≥ 1,1 g/dL: tăng áp cửa','Protein dịch < 1,5 g/dL: nguy cơ SBP','Na, K, creatinin, Child-Pugh '+H.c('cp','Tính')+', MELD '+H.c('meld','Tính')],
 tx:['Độ 2: ăn nhạt ~2 g natri/ngày + '+d('as_spiro','spironolacton 100 mg')+' ± '+d('as_furo','furosemide 40 mg'),'Độ 3: tháo dịch + '+d('as_alb_lvp','albumin 6–8 g/L')+' (> 5 L)','SBP: '+d('as_cefotax','cefotaxim')+' + '+d('as_alb_sbp','albumin 1,5 g/kg ngày 1 và 1 g/kg ngày 3'),'AKI: ngừng lợi tiểu, đánh giá HRS-AKI (mục 07)'],
 avoid:['Không chọc dò vì sợ INR/tiểu cầu','Tháo > 5 L không bù albumin','Lợi tiểu khi Na < 125/AKI/bệnh não gan','Hạn chế nước khi Na ≥ 125','Đặt dẫn lưu màng bụng/màng phổi kéo dài','NSAID, ACEi/ARB ở cổ trướng'],
 call:['Ghép gan: cổ trướng độ 2–3, kháng trị, HRS-AKI','Can thiệp: TIPS cho cổ trướng kháng trị'],
 icu:['Sốc nhiễm khuẩn do SBP','HRS-AKI cần noradrenalin/lọc máu']},
s:{
1:H.h('Định nghĩa và phân độ')+H.tb(['Độ','Mô tả'],[['1','Chỉ thấy trên siêu âm'],['2','Vừa – bụng chướng cân đối'],['3','Nhiều – bụng căng']])+H.h('Phân loại theo đáp ứng')+H.ul(['Đáp ứng lợi tiểu','Tái phát (≥ 3 lần/12 tháng dù điều trị)','Kháng trị: kháng lợi tiểu (không đáp ứng liều tối đa + ăn nhạt) hoặc không dung nạp lợi tiểu (biến chứng)'])+s('aasld_asc21'),
2:H.ol(['Chọc dò chẩn đoán','Xác định nguyên nhân (SAAG)','Biến chứng: SBP, AKI/HRS-AKI, hạ Na, thoát vị rốn, tràn dịch màng phổi','Phân độ và chọn điều trị','Đánh giá ghép gan'])+H.tb(['Tình trạng','Hướng'],[['Không ổn định (sốc, SBP nặng, AKI)','Nhập viện/hồi sức'],['Cổ trướng mới/độ 3','Nhập viện chẩn đoán/tháo dịch'],['Độ 2 đáp ứng thuốc','Ngoại trú']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['Đếm tế bào – bạch cầu đa nhân','Mọi lần chọc','≥ 250/mm³','SBP','Kháng sinh + albumin'],
  ['SAAG '+H.c('saag','Tính'),'Cổ trướng mới','≥ 1,1 g/dL (≥ 11 g/L)','Tăng áp cửa','< 1,1 → nguyên nhân khác'],
  ['Protein toàn phần dịch','Cổ trướng mới','< 1,5 g/dL: nguy cơ SBP; ≥ 2,5 + SAAG cao: tim','Phân biệt, dự phòng','—'],
  ['Cấy dịch (chai cấy máu tại giường)','Nghi SBP','—','Vi khuẩn','Không chờ cấy để điều trị'],
  ['Glucose, LDH, Gram dịch','Nghi viêm phúc mạc thứ phát','≥ 2/3: protein > 1 g/dL, glucose < 50 mg/dL, LDH > giới hạn trên huyết thanh','Thủng/áp xe','CT, ngoại khoa'],
  ['Hồng cầu dịch, amylase, tế bào học, ADA','Theo nghi ngờ','—','Ung thư, tụy, lao','—'],
  ['Na, K, creatinin','Khi chỉnh lợi tiểu','Mỗi 1–2 tuần','An toàn lợi tiểu','Ngừng khi bất thường'],
  ['Natri niệu 24 giờ (hoặc Na/K niệu mẫu > 1)','Không giảm cân dù lợi tiểu','Na niệu > 78 mmol/ngày mà không giảm cân','Không tuân thủ ăn nhạt','Tư vấn chế độ ăn']]),
4:H.h('Chẩn đoán phân biệt theo SAAG')+H.tb(['SAAG','Protein','Nguyên nhân'],[['≥ 1,1','< 2,5','Xơ gan'],['≥ 1,1','≥ 2,5','Suy tim, Budd–Chiari'],['< 1,1','≥ 2,5','Ung thư phúc mạc, lao, tụy'],['< 1,1','< 2,5','Hội chứng thận hư, suy dinh dưỡng']]),
5:H.tb(['Yếu tố','Ý nghĩa'],[['Child-Pugh '+H.c('cp','Tính')+' / MELD '+H.c('meld','Tính'),'Tiên lượng; cổ trướng độ 2–3 → đánh giá ghép'],['Na < 130','Tiên lượng xấu'],['Kháng trị','Sống còn ~50% ở 6 tháng'],['Protein dịch < 1,5 g/dL','Nguy cơ SBP']]),
6:H.h('Cổ trướng độ 2')+H.ol(['Natri 2–2,3 g/ngày (≈ 5–6 g muối); không hạn chế nước trừ Na < 125',d('as_spiro','Spironolacton 100 mg')+' ± '+d('as_furo','furosemide 40 mg')+', tăng mỗi 72 giờ đến 400/160 mg','Đích giảm cân ≤ 0,5 kg/ngày (không phù), ≤ 1 kg/ngày (có phù)','Ngừng NSAID, ACEi/ARB'])+H.h('Cổ trướng độ 3')+H.ul(['Tháo dịch lượng lớn + '+d('as_alb_lvp','albumin 6–8 g/L')+' khi > 5 L; số lọ: '+H.c('albu','Công cụ albumin'),'Sau tháo: muối + lợi tiểu']),
7:H.h('A. SBP')+H.ul(['Cộng đồng: '+d('as_cefotax','cefotaxim 2 g mỗi 8 giờ')+' hoặc '+d('as_ceftri','ceftriaxone')+' 5–7 ngày','Bệnh viện/đã dự phòng/nặng: '+d('as_piptazo','piperacillin-tazobactam')+' hoặc '+d('as_mero','meropenem')+' theo dịch tễ',d('as_alb_sbp','Albumin 1,5 g/kg ngày 1 + 1 g/kg ngày 3'),'Chọc lại sau 48–72 giờ: bạch cầu đa nhân giảm < 25% hoặc lâm sàng xấu → thất bại, đổi phổ rộng hơn, tìm viêm phúc mạc thứ phát'+s('kasl_asc26'),'Dự phòng thứ phát: '+d('as_cipro','ciprofloxacin')+' hoặc '+d('as_smx','cotrimoxazol')])+
 H.h('B. AKI và HRS-AKI – nội dung dùng chung với bài AKI và Xơ gan')+'<div class="lhrs">'+LEC.HRS.crit+LEC.HRS.base+LEC.HRS.tx+LEC.HRS.fu+'</div>'+H.p('Thuốc: '+d('hrs_alb_vol','albumin thử thách thể tích')+' · '+d('hrs_alb','albumin kèm thuốc co mạch')+' · '+d('hrs_terli','terlipressin')+' · '+d('hrs_norepi','noradrenalin (HRS)'))+
 H.h('C. Cổ trướng kháng trị')+H.ul(['Tháo dịch nhắc lại + albumin','TIPS: bilirubin < 3 mg/dL, tiểu cầu > 75 G/L, không bệnh não gan tái phát, không suy tim','Ghép gan; giảm/ngừng NSBB khi HA tâm thu < 90, Na < 125–130, AKI'])+
 H.h('D. Hạ Na, tràn dịch màng phổi do gan, thoát vị rốn')+H.ul(['Hạ Na: ngừng lợi tiểu khi < 125; hạn chế nước 1–1,5 L khi thể tích tăng; tăng chậm','Tràn dịch màng phổi do gan: chọc tháo; không dẫn lưu kéo dài; TIPS/ghép','Thoát vị rốn: kiểm soát cổ trướng; phẫu thuật chọn lọc'])+
 H.h('E. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Tăng lợi tiểu thận trọng; té ngã'],['Suy tim','SAAG cao + protein cao gợi ý tim; albumin dễ quá tải'],['Bệnh thận mạn','Spironolacton thận trọng (K); cotrimoxazol tăng K'],['ĐTĐ','Kiểm soát đường huyết, nhiễm trùng'],['Có thai','Hội chẩn']]),
8:H.p('Chạm tên thuốc – albumin có bảng riêng cho tháo dịch, SBP và HRS-AKI.')+H.tb(['Nhóm','Thuốc'],[['Lợi tiểu',d('as_spiro')+' · '+d('as_furo')],['Albumin',d('as_alb_lvp')+' · '+d('as_alb_sbp')+' · '+d('hrs_alb_vol')+' · '+d('hrs_alb')],['SBP',d('as_cefotax')+' · '+d('as_ceftri')+' · '+d('as_piptazo')+' · '+d('as_mero')],['Dự phòng',d('as_cipro')+' · '+d('as_smx')],['HRS-AKI',d('hrs_terli')+' · '+d('hrs_norepi')]]),
9:H.tb(['Tình huống','Định nghĩa','Hướng'],[['Kháng lợi tiểu','Không giảm cân dù liều tối đa + ăn nhạt (Na niệu thấp)','Tháo dịch, TIPS'],['"Kháng" giả','Na niệu cao mà không giảm cân','Không tuân thủ ăn nhạt'],['SBP thất bại','Bạch cầu đa nhân giảm < 25% sau 48 giờ','Đổi kháng sinh; tìm viêm phúc mạc thứ phát'],['Tái phát','≥ 3 lần/12 tháng','Đánh giá TIPS/ghép']]),
10:H.tb(['Nội dung','Khi nào'],[['Cân nặng','Hằng ngày'],['Na, K, creatinin','1–2 tuần khi chỉnh lợi tiểu'],['SBP','Chọc lại 48 giờ'],['Ghép gan','Khi độ 2–3']])+H.h('Quay lại ngay khi')+H.ul(['Sốt, đau bụng','Lú lẫn','Tiểu ít, tăng cân nhanh']),
13:''},
treeIntro:H.p('Sơ đồ xử trí cổ trướng ở người xơ gan.'),
tree:{start:'q1',n:{
 q1:{short:'Chọc dò',q:'Đã chọc dò chẩn đoán lần này?',y:'q2',n:'e_tap'},
 q2:{short:'SBP',q:'Bạch cầu đa nhân dịch ≥ 250/mm³?',y:'e_sbp',n:'q3'},
 q3:{short:'AKI',q:'Có AKI (creatinin ≥ 26,5 µmol/L/48 giờ hoặc ≥ 1,5 lần nền)?',y:'e_aki',n:'q4'},
 q4:{short:'Độ',q:'Cổ trướng độ 3 (căng)?',y:'e_lvp',n:'q5'},
 q5:{short:'Na',q:'Na < 125 mmol/L hoặc bệnh não gan?',y:'e_hold',n:'e_diur'},
 e_tap:{dx:'Cần chọc dò chẩn đoán',next:'Chọc dò, không cần truyền huyết tương/tiểu cầu',tx:'—',re:'—',esc:'—',sec:3},
 e_sbp:{dx:'SBP',next:'Cấy; loại trừ thứ phát',tx:'Kháng sinh + albumin 1,5 g/kg ngày 1, 1 g/kg ngày 3; ngừng lợi tiểu',re:'Chọc lại 48 giờ',esc:'Sốc → hồi sức',sec:7,drugs:['as_cefotax','as_alb_sbp']},
 e_aki:{dx:'AKI ở xơ gan – đánh giá HRS-AKI',next:'Ngừng lợi tiểu, thuốc độc thận; bồi hoàn thể tích, đánh giá sau 24 giờ',tx:'HRS-AKI: terlipressin/noradrenalin + albumin 20–40 g/ngày',re:'Creatinin 24 giờ',esc:'Hồi sức, ghép gan',sec:7,drugs:['hrs_alb_vol','hrs_terli','hrs_alb']},
 e_lvp:{dx:'Cổ trướng độ 3',next:'Tháo dịch lượng lớn',tx:'Albumin 6–8 g/L khi > 5 L; sau đó muối + lợi tiểu',re:'—',esc:'Kháng trị → TIPS/ghép',sec:6,drugs:['as_alb_lvp']},
 e_hold:{dx:'Chống chỉ định tạm thời lợi tiểu',next:'Ngừng lợi tiểu; hạn chế nước nếu Na < 125',tx:'Tháo dịch + albumin nếu cần',re:'Na mỗi 24 giờ',esc:'—',sec:7},
 e_diur:{dx:'Cổ trướng độ 2 không biến chứng',next:'Ăn nhạt; lợi tiểu',tx:'Spironolacton ± furosemide',re:'Cân nặng, điện giải 1–2 tuần',esc:'Kháng trị',sec:6,drugs:['as_spiro','as_furo']}}},
cases:[
 {title:'Cổ trướng "kháng trị" nhưng natri niệu cao',steps:[
  {h:'Bệnh cảnh',t:'Nam 50 tuổi, xơ gan do rượu, spironolacton 400 + furosemide 160 mg, không giảm cân. Na niệu 24 giờ 140 mmol.',ask:{q:'Đánh giá?',o:[
   ['Không tuân thủ ăn nhạt (Na niệu > 78 mmol mà không giảm cân) – không phải kháng trị thật',true,'Thải natri đủ nhưng ăn mặn.'],
   ['Kháng lợi tiểu – làm TIPS ngay',false,'Chưa phải kháng trị.']]}}]},
 {title:'Tháo dịch 8 lít',steps:[
  {h:'Bệnh cảnh',t:'Nữ 63 tuổi, cổ trướng độ 3, tháo 8 L. Bạch cầu đa nhân 90/mm³.',ask:{q:'Albumin?',o:[
   ['48–64 g albumin (6–8 g × 8 L)',true,'Tính trên toàn bộ thể tích tháo.'],
   ['Không cần vì không có SBP',false,'Tháo > 5 L cần albumin phòng rối loạn tuần hoàn.'],
   ['1,5 g/kg',false,'Đó là liều SBP.']]}}]}],
pearls:['Chọc dò cho mọi bệnh nhân cổ trướng nhập viện.','Albumin "để làm gì?" – tháo dịch, SBP, HRS-AKI có liều khác nhau.','Na niệu cao mà không giảm cân = ăn mặn, không phải kháng trị.','Không cần truyền huyết tương trước chọc dò.','Cổ trướng độ 2–3 = thời điểm đánh giá ghép gan.'],
refs:[['aasld_asc21','Cổ trướng, SBP, HRS'],['easl_dc18','Xơ gan mất bù'],['kasl_asc26','Bản mới nhất: SBP, albumin, HRS-AKI (đọc 23/12/2026)'],['bsg_asc20','BSG cổ trướng'],['adqi24','HRS-AKI (khối dùng chung)'],['sort99','Albumin SBP'],['baveno7','NSBB, TIPS']],
pending:['Kháng sinh SBP theo dịch tễ kháng thuốc tại đơn vị','Ngưỡng Na để ngừng chẹn beta: các nguồn ghi 125 hoặc 130 mmol/L']
};
LEC.register('asc');
})();
