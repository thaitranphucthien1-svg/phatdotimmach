/* ===== BÀI GIẢNG: XƠ GAN CÒN BÙ VÀ MẤT BÙ (mã 'cirr') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d;
Object.assign(REFS,{attire21:{t:'China L et al. A Randomized Trial of Albumin Infusions in Hospitalized Patients with Cirrhosis (ATTIRE). N Engl J Med 2021;384:808–817',org:'NEJM',y:2021,url:'https://doi.org/10.1056/NEJMoa2022166',v:'chk'}});
Object.assign(LECD,{
 cirr_spiro:{dr:'spiro',ctx:'Bối cảnh: cổ trướng độ 2 do tăng áp cửa',ind:'Cổ trướng độ 2 (vừa); độ 3 sau tháo dịch lớn. Dùng đơn trị ở lần đầu cổ trướng vừa, hoặc phối hợp furosemide',start:'100 mg/ngày buổi sáng (± furosemide 40 mg)',dur:'Đến khi kiểm soát cổ trướng; sau đó giảm đến liều thấp nhất hiệu quả',lab:'Na, K, creatinin; cân nặng hằng ngày. Đích giảm cân ≤ 0,5 kg/ngày nếu không phù chân, ≤ 1 kg/ngày nếu có phù',stop:'Na < 125 mmol/L (cân nhắc), K > 6 mmol/L, AKI, bệnh não gan, chuột rút nặng',wt:'Không tính theo cân nặng',src:['aasld_asc21','bsg_asc20']},
 cirr_furo:{dr:'furo',ctx:'Bối cảnh: cổ trướng – phối hợp spironolacton (tỉ lệ 100:40)',ind:'Phối hợp spironolacton khi cổ trướng tái phát/không đáp ứng đơn trị hoặc tăng K',start:'40 mg/ngày uống',stop:'Như spironolacton; hạ K',wt:'Không tính theo cân nặng',src:['aasld_asc21']},
 cirr_alb_lvp:{dr:'alb',ctx:'Bối cảnh: tháo dịch cổ trướng lượng lớn (LVP)',ind:'Tháo > 5 L dịch cổ trướng: phòng rối loạn tuần hoàn sau tháo dịch',start:'6–8 g albumin cho mỗi lít dịch đã tháo (tính trên TOÀN BỘ thể tích)',load:'—',maint:'—',max:'Theo thể tích tháo',route:'Truyền TM trong/sau tháo dịch',interval:'Một lần mỗi lần tháo',dur:'—',wt:'Theo thể tích dịch tháo, không theo cân nặng',note:'Ví dụ: tháo 7 L → 42–56 g (≈ 2–3 chai albumin 20% 100 mL). Tháo < 5 L: thường không cần, trừ ACLF/AKI (cá thể hóa)',src:['aasld_asc21','aga_vaso24']},
 cirr_alb_sbp:{dr:'alb',ctx:'Bối cảnh: viêm phúc mạc nhiễm khuẩn tiên phát (SBP)',ind:'SBP – giảm AKI và tử vong; lợi ích rõ nhất khi creatinin > 1 mg/dL (88 µmol/L), BUN > 30 mg/dL hoặc bilirubin > 4 mg/dL (68 µmol/L)',start:'1,5 g/kg trong 6 giờ đầu sau chẩn đoán (ngày 1)',maint:'1 g/kg ngày 3',max:'Theo nghiên cứu gốc: thận trọng quá tải; cá thể hóa ở suy tim',route:'Truyền TM',interval:'Ngày 1 và ngày 3',dur:'2 liều',wt:'Cân nặng thực tế lúc chẩn đoán (nghiên cứu Sort 1999) – người cổ trướng nhiều cân nhắc cân nặng khô ước tính (chờ thẩm định)',src:['sort99','aasld_asc21']},
 cirr_cefotax:{dr:'cefotax',ctx:'Bối cảnh: điều trị SBP mắc phải cộng đồng',ind:'SBP cộng đồng, không dùng kháng sinh dự phòng trước đó, vùng ít kháng thuốc. SBP bệnh viện/đã dự phòng quinolon/nhiễm trùng nặng: phổ rộng hơn theo dịch tễ kháng thuốc tại chỗ',note:'Chọc lại dịch báng sau 48 giờ: bạch cầu đa nhân giảm < 25% → nghĩ kháng thuốc/viêm phúc mạc thứ phát',wt:'Liều cố định; chỉnh theo CrCl',src:['aasld_asc21']},
 cirr_ceftri:{n:'Ceftriaxone',ctx:'Bối cảnh: dự phòng nhiễm khuẩn trong xuất huyết tiêu hóa ở xơ gan',cls:'Cephalosporin thế hệ 3',form:'Lọ bột 1 g',str:'1 g',ind:'Mọi bệnh nhân xơ gan có xuất huyết tiêu hóa (đặc biệt giãn TM)',ci:'Dị ứng cephalosporin',start:'1 g TM mỗi 24 giờ',maint:'1 g mỗi 24 giờ',max:'1 g/ngày (liều dự phòng)',route:'Tiêm/truyền TM',interval:'24 giờ',dur:'Tối đa 7 ngày',renal:'Thường không cần chỉnh liều',hep:'Thận trọng khi suy gan + suy thận nặng',ae:'Dị ứng, tiêu chảy, C. difficile, bùn mật',ia:'Không pha/truyền chung dung dịch chứa calci',lab:'—',stop:'Hết chảy máu, đủ 7 ngày hoặc chuyển kháng sinh điều trị',wt:'Liều cố định',src:['baveno7','baveno8']},
 cirr_cipro:{dr:'cipro',ctx:'Bối cảnh: dự phòng SBP dài hạn (sau SBP hoặc nguy cơ cao)',ind:'Dự phòng thứ phát sau SBP; dự phòng tiên phát khi protein dịch báng < 1,5 g/dL kèm suy gan/suy thận (cá thể hóa)',start:'500 mg uống 1 lần/ngày',maint:'500 mg/ngày',dur:'Kéo dài đến khi hết cổ trướng/ghép gan',wt:'Liều cố định',src:['bsg_asc20','aasld_asc21']},
 cirr_smx:{dr:'smx',ctx:'Bối cảnh: dự phòng SBP dài hạn (thay thế quinolon)',start:'800/160 mg uống 1 lần/ngày',maint:'1 viên 800/160 mg/ngày',dur:'Kéo dài',note:'Tăng K khi phối hợp spironolacton',wt:'Liều cố định',src:['bsg_asc20']},
 cirr_octr:{dr:'octr',ctx:'Bối cảnh: xuất huyết do vỡ giãn TM (thuốc vận mạch)',ind:'Nghi xuất huyết do giãn TM – bắt đầu NGAY, trước nội soi',start:'Bolus 50 mcg TM (có thể nhắc lại trong giờ đầu nếu còn chảy)',load:'50 mcg TM',maint:'Truyền 50 mcg/giờ',dur:'2–5 ngày sau cầm máu nội soi; có thể ngừng sau 24 giờ nếu đã cầm máu và đã bắt đầu NSBB (Baveno VIII)',note:'Phác đồ octreotide + midodrine cho HRS kém hiệu quả hơn terlipressin/noradrenalin – chỉ khi không có lựa chọn khác',wt:'Không tính theo cân nặng',src:['aga_vaso24','baveno8']},
 cirr_terli_vb:{n:'Terlipressin',ctx:'Bối cảnh: xuất huyết do vỡ giãn TM – KHÁC liều HRS-AKI',cls:'Đồng đẳng vasopressin',form:'Lọ bột 1 mg',str:'1 mg',ind:'Xuất huyết giãn TM (thay thế octreotide/somatostatin)',ci:'Bệnh mạch vành/mạch ngoại biên/mạc treo, giảm oxy máu, quá tải dịch',start:'2 mg TM mỗi 4 giờ trong 48 giờ đầu hoặc đến khi cầm máu',maint:'1 mg TM mỗi 4 giờ',max:'12 mg/24 giờ',route:'Tiêm TM',interval:'4 giờ',dur:'2–5 ngày (Baveno VIII: có thể ngừng sau 24 giờ nếu đã cầm máu và bắt đầu NSBB)',renal:'Không chỉnh liều',ae:'Thiếu máu cục bộ, hạ Na, phù phổi, đau bụng',lab:'Na, SpO₂, điện tim',stop:'Biến cố thiếu máu cục bộ; hạ Na nặng',wt:'Liều cố định',src:['baveno8','aga_vaso24']},
 cirr_erythro:{n:'Erythromycin TM',ctx:'Bối cảnh: chuẩn bị nội soi cấp cứu xuất huyết giãn TM',cls:'Macrolid (dùng như thuốc tăng nhu động)',ind:'Làm sạch dạ dày trước nội soi khi không có chống chỉ định',ci:'QT kéo dài',start:'250 mg TM',route:'Truyền TM',interval:'Một liều',dur:'30–90 phút trước nội soi',ia:'Thuốc kéo dài QT',wt:'Liều cố định',src:['baveno8']},
 cirr_carv:{dr:'carv',ctx:'Bối cảnh: tăng áp cửa có ý nghĩa lâm sàng (CSPH) – phòng mất bù/xuất huyết',ind:'Lựa chọn NSBB ưu tiên khi có CSPH (phòng mất bù) và dự phòng tiên phát xuất huyết giãn TM',max:'12,5 mg/ngày',stop:'HA tâm thu < 90 mmHg, HA trung bình < 65 mmHg, AKI/HRS-AKI, SBP có tụt HA, Na < 125–130 mmol/L – giảm/tạm ngừng',resume:'Khi huyết động và thận ổn định',wt:'Không tính theo cân nặng',src:['aasld_ph23','baveno8']},
 cirr_prop:{dr:'prop',ctx:'Bối cảnh: dự phòng xuất huyết giãn TM (thay thế carvedilol) – phối hợp thắt TM thực quản ở dự phòng thứ phát',ind:'Dự phòng tiên phát/thứ phát',stop:'Như carvedilol',wt:'Không tính theo cân nặng',src:['aasld_ph17','aasld_ph23']},
 cirr_lact:{dr:'lact',ctx:'Bối cảnh: bệnh não gan',ind:'Điều trị đợt bệnh não gan rõ (độ 2–4) và dự phòng thứ phát sau đợt đầu',lab:'Số lần đi ngoài (đích 2–3 lần phân mềm/ngày), Na, K, dấu mất nước',stop:'Tiêu chảy nhiều, mất nước, tăng Na',wt:'Không tính theo cân nặng',src:['he14','acg_he26']},
 cirr_rifax:{dr:'rifax',ctx:'Bối cảnh: bệnh não gan tái phát dù lactulose',ind:'ACG 2026: cân nhắc thêm vào lactulose ngay trong đợt cấp; khuyến cáo mạnh khi tái phát',wt:'Không tính theo cân nặng',src:['he14','acg_he26']}
});
LEC.cirr={title:'Xơ gan còn bù và mất bù',upd:'23/12/2026',
quick:{
 alarm:['Nôn máu, phân đen, tụt HA (xuất huyết giãn TM)','Sốt, đau bụng, lú lẫn, hạ HA mới, AKI không giải thích (SBP – nhiễm trùng)','Lú lẫn, ngủ gà, run vẫy (bệnh não gan); GCS ≤ 8: bảo vệ đường thở','Creatinin tăng ≥ 26,5 µmol/L, nước tiểu giảm (AKI/HRS-AKI)','Na < 125 mmol/L, K > 6 mmol/L','Vàng da tăng nhanh, INR tăng, suy đa cơ quan (ACLF)'],
 now:['Đường thở – huyết động; hai đường truyền lớn nếu xuất huyết','Chọc dò dịch báng chẩn đoán cho MỌI bệnh nhân xơ gan cổ trướng nhập viện','Thuốc vận mạch ('+d('cirr_octr','octreotide')+'/'+d('cirr_terli_vb','terlipressin')+') + '+d('cirr_ceftri','ceftriaxone')+' NGAY khi nghi xuất huyết giãn TM; nội soi trong 12 giờ','Ngừng lợi tiểu, NSBB (nếu tụt HA/AKI), NSAID, thuốc độc thận khi AKI','Tìm yếu tố khởi phát: nhiễm trùng, xuất huyết, rượu, thuốc, táo bón, rối loạn điện giải'],
 labs:['Công thức máu, INR, bilirubin, albumin, creatinin, Na, K, glucose','Dịch báng: đếm tế bào (bạch cầu đa nhân), albumin (SAAG), protein toàn phần, cấy vào chai cấy máu tại giường','Cấy máu, nước tiểu, X-quang ngực','Child-Pugh '+H.c('cp','Tính Child-Pugh')+' và MELD 3.0 '+H.c('meld','Tính MELD')],
 tx:['Xuất huyết: vận mạch + kháng sinh + truyền máu hạn chế (Hb ngưỡng 7 g/dL, đích 7–9) + thắt TM qua nội soi','SBP: '+d('cirr_cefotax','kháng sinh')+' + '+d('cirr_alb_sbp','albumin 1,5 g/kg ngày 1, 1 g/kg ngày 3'),'Bệnh não gan: điều trị yếu tố khởi phát + '+d('cirr_lact','lactulose'),'HRS-AKI: '+d('hrs_terli','terlipressin')+' + '+d('hrs_alb','albumin 20–40 g/ngày')+' (sau 24 giờ bồi hoàn không đáp ứng)'],
 avoid:['Truyền huyết tương/tiểu cầu để "sửa INR" trước thủ thuật thường quy','Truyền máu tự do (đích Hb cao làm tăng áp cửa, chảy máu lại)','Tháo dịch > 5 L không bù albumin','Dùng NSAID, aminoglycosid; benzodiazepin ở bệnh não gan','Lợi tiểu khi AKI/Na < 125/bệnh não gan','Áp liều albumin của SBP cho mọi nhiễm trùng (không có lợi ngoài SBP)'],
 call:['Tiêu hóa – nội soi: mọi xuất huyết tiêu hóa trên ở xơ gan (trong 12 giờ)','Can thiệp mạch: TIPS cấp cứu/sớm','Đơn vị ghép gan: MELD ≥ 15, mất bù (cổ trướng độ 2–3, bệnh não gan, HRS-AKI, xuất huyết), HCC trong tiêu chuẩn'],
 icu:['Xuất huyết giãn TM có sốc hoặc không kiểm soát được','Bệnh não gan độ 3–4 (bảo vệ đường thở)','HRS-AKI cần noradrenalin, suy hô hấp','ACLF độ 2–3, sốc nhiễm khuẩn']},
s:{
1:H.h('Khi nào nghĩ đến xơ gan')+H.ul(['Yếu tố nguy cơ: rượu, viêm gan B/C, gan nhiễm mỡ liên quan rối loạn chuyển hóa (béo phì, ĐTĐ), bệnh gan tự miễn, ứ sắt','Dấu hiệu: sao mạch, bàn tay son, vú to nam, lách to, tuần hoàn bàng hệ, cổ trướng, vàng da','Xét nghiệm: tiểu cầu < 150 G/L, albumin thấp, INR tăng; FIB-4 '+H.c('fib4','Tính FIB-4')+' cao','Hình ảnh: gan bờ không đều, lách to; độ đàn hồi gan cao'])+
 H.h('Còn bù và mất bù')+H.tb(['Giai đoạn','Định nghĩa','Ý nghĩa'],[
  ['Bệnh gan mạn tiến triển còn bù (cACLD)','Chưa có biến cố mất bù; độ đàn hồi gan ≥ 10–15 kPa gợi ý','Tầm soát CSPH, HCC'],
  ['CSPH','HVPG ≥ 10 mmHg; không xâm lấn: độ đàn hồi gan ≥ 25 kPa, hoặc phối hợp độ đàn hồi + tiểu cầu theo Baveno','Có chỉ định NSBB (carvedilol) để phòng mất bù'+s('baveno8')],
  ['Mất bù','Cổ trướng, xuất huyết giãn TM, bệnh não gan rõ (vàng da đơn thuần ở một số định nghĩa)','Tiên lượng xấu – đánh giá ghép gan'],
  ['Tái bù (recompensation)','> 6 tháng không mất bù khi đã loại bỏ nguyên nhân (cai rượu, điều trị virus) + Child-Pugh A5–6','Có thể giảm điều trị theo chuyên khoa'+s('baveno8')]]),
2:H.h('Tiếp cận ban đầu')+H.ol(['Huyết động, đường thở (xuất huyết, bệnh não gan nặng)','Xác định biến chứng hiện tại (cổ trướng, SBP, xuất huyết, bệnh não gan, AKI, hạ Na)','Yếu tố khởi phát','Mức độ nặng: Child-Pugh, MELD 3.0; suy cơ quan (ACLF)','Nguyên nhân xơ gan và điều trị nguyên nhân'])+
 H.tb(['Tình trạng','Biểu hiện','Hướng'],[
  ['Không ổn định','Xuất huyết có sốc, bệnh não gan độ 3–4, sốc nhiễm khuẩn, suy hô hấp','Hồi sức – xử trí theo nhánh biến chứng '+H.go(7)],
  ['Ổn định – mất bù','Cổ trướng, bệnh não gan nhẹ, AKI giai đoạn 1','Nhập viện; chọc dò dịch báng; tìm yếu tố khởi phát'],
  ['Ổn định – còn bù','Không biến chứng','Ngoại trú: điều trị nguyên nhân, đánh giá CSPH, tầm soát HCC/giãn TM']])+
 H.h('Hỏi bệnh – khám')+H.ul(['Rượu (lượng, lần cuối – nguy cơ cai rượu), thuốc (NSAID, an thần, thảo dược)','Nôn máu, phân đen, táo bón, sốt, đau bụng, lú lẫn, ngủ đảo ngược','Khám: ý thức, run vẫy, vàng da, cổ trướng (độ), phù, lách, dấu mất nước, nhiễm trùng da']),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Ban đầu</b>','','','',''],
  ['Bilirubin, albumin, INR, creatinin, Na','Mọi bệnh nhân','Theo Child-Pugh/MELD','Mức độ nặng','Tính '+H.c('cp','Child-Pugh')+' '+H.c('meld','MELD 3.0')],
  ['Công thức máu, tiểu cầu','Mọi bệnh nhân','Tiểu cầu < 150 G/L gợi ý tăng áp cửa','Xuất huyết, cường lách','Không truyền tiểu cầu thường quy'],
  ['Glucose','Rối loạn ý thức','< 3,9 mmol/L','Hạ đường huyết giống bệnh não gan','Điều trị ngay'],
  ['<b>Dịch cổ trướng</b>','','','',''],
  ['Đếm tế bào – bạch cầu đa nhân','Mọi lần chọc chẩn đoán','≥ 250/mm³ = SBP','Chẩn đoán SBP','Kháng sinh + albumin ngay'],
  ['SAAG = albumin máu − albumin dịch '+H.c('saag','Tính SAAG'),'Cổ trướng mới','≥ 1,1 g/dL (≥ 11 g/L): tăng áp cửa; < 1,1: nguyên nhân khác (lao, ung thư phúc mạc, tụy, thận hư)','Nguyên nhân cổ trướng','SAAG thấp → tìm nguyên nhân khác'],
  ['Protein toàn phần dịch','Cổ trướng mới','< 1,5 g/dL: nguy cơ SBP cao; ≥ 2,5 g/dL + SAAG cao: gợi ý tim','Phân biệt tim – gan; chỉ định dự phòng SBP','—'],
  ['Cấy dịch (bơm vào chai cấy máu tại giường ≥ 10 mL)','Nghi SBP','—','Định danh vi khuẩn','Không chờ kết quả cấy để điều trị'],
  ['Glucose, LDH dịch; nhuộm Gram','Nghi viêm phúc mạc thứ phát','Protein > 1 g/dL, glucose < 50 mg/dL, LDH dịch > giới hạn trên huyết thanh (≥ 2/3)','Thủng tạng/ổ áp xe','CT bụng, ngoại khoa'],
  ['<b>Nguyên nhân</b>','','','',''],
  ['HBsAg, HBV DNA; anti-HCV, HCV RNA','Mọi bệnh nhân','—','Điều trị virus làm cải thiện tiên lượng','Bài Viêm gan B, C'],
  ['Ferritin, TSAT; tự kháng thể; ceruloplasmin (< 40 tuổi)','Theo nghi ngờ','—','Nguyên nhân hiếm','Chuyên khoa'],
  ['<b>Biến chứng – tầm soát</b>','','','',''],
  ['Siêu âm gan ± AFP','Mọi xơ gan','Mỗi 6 tháng','Tầm soát HCC','Nốt ≥ 1 cm → CT/MRI 4 pha'],
  ['Nội soi thực quản – dạ dày','Khi không thể dùng tiêu chí không xâm lấn hoặc không dùng NSBB','Giãn TM, dấu đỏ','Dự phòng xuất huyết','Thắt TM hoặc NSBB'],
  ['Độ đàn hồi gan + tiểu cầu','Còn bù','Theo tiêu chí Baveno','Loại trừ/xác định CSPH','Carvedilol khi có CSPH'],
  ['Amoniac máu','KHÔNG cần để chẩn đoán/theo dõi bệnh não gan','—','Giá trị bình thường có giá trị loại trừ; không dùng để chỉnh liều','Điều trị theo lâm sàng'+s('acg_he26')]]),
4:H.h('Mức độ nặng – Child-Pugh '+H.c('cp','Tính'))+H.tb(['Thông số','1 điểm','2 điểm','3 điểm'],[
  ['Bilirubin','< 34 µmol/L (< 2 mg/dL)','34–50 µmol/L (2–3 mg/dL)','> 50 µmol/L (> 3 mg/dL)'],
  ['Albumin','> 35 g/L','28–35 g/L','< 28 g/L'],
  ['INR','< 1,7','1,7–2,3','> 2,3'],
  ['Cổ trướng','Không','Nhẹ/kiểm soát bằng thuốc','Vừa – nhiều/kháng trị'],
  ['Bệnh não gan','Không','Độ 1–2','Độ 3–4']])+H.p('A: 5–6 · B: 7–9 · C: 10–15. Hạn chế: cổ trướng và bệnh não gan đánh giá chủ quan; albumin bị ảnh hưởng khi truyền albumin.')+
 H.h('MELD-Na và MELD 3.0 '+H.c('meld','Tính'))+H.p('MELD 3.0 = 1,33 (nếu nữ) + 4,56·ln(bilirubin) + 0,82·(137 − Na) − 0,24·(137 − Na)·ln(bilirubin) + 9,09·ln(INR) + 11,14·ln(creatinin) + 1,85·(3,5 − albumin) − 1,83·(3,5 − albumin)·ln(creatinin) + 6 (bilirubin, creatinin mg/dL; albumin g/dL). Giới hạn: giá trị < 1 làm tròn thành 1; creatinin tối đa 3,0; Na 125–137; albumin 1,5–3,5'+s('meld3')+'. MELD 3.0 bù sai lệch creatinin thấp ở nữ.')+
 H.h('Chẩn đoán phân biệt cổ trướng')+H.tb(['Nguyên nhân','SAAG','Protein dịch','Gợi ý'],[
  ['Xơ gan','≥ 1,1','< 2,5 g/dL','Dấu hiệu bệnh gan mạn'],
  ['Suy tim/viêm màng ngoài tim co thắt','≥ 1,1','≥ 2,5 g/dL','TM cổ nổi, NT-proBNP cao'],
  ['Hội chứng Budd–Chiari','≥ 1,1','Thường ≥ 2,5 g/dL','Doppler gan'],
  ['Ung thư phúc mạc','< 1,1','≥ 2,5 g/dL','Tế bào học'],
  ['Lao phúc mạc','< 1,1','≥ 2,5 g/dL','Tế bào lympho, ADA'],
  ['Viêm tụy','< 1,1','Cao','Amylase dịch rất cao'],
  ['Hội chứng thận hư','< 1,1','< 2,5 g/dL','Protein niệu ngưỡng thận hư']])+
 H.h('Bệnh não gan – độ West Haven')+H.tb(['Độ','Biểu hiện'],[['Tối thiểu/độ 1 (kín đáo)','Chỉ phát hiện bằng test; giảm chú ý, rối loạn giấc ngủ'],['2','Lơ mơ, mất định hướng thời gian, run vẫy'],['3','Ngủ gà nhưng gọi được, lú lẫn nặng, mất định hướng không gian'],['4','Hôn mê']])+H.p('Loại trừ: hạ đường huyết, nhiễm trùng thần kinh, xuất huyết nội sọ (té ngã, rối loạn đông máu), ngộ độc rượu/cai rượu, thuốc an thần, hội chứng Wernicke, hạ Na.'),
5:H.tb(['Thang điểm','Cách tính','Ý nghĩa','Hạn chế'],[
  ['Child-Pugh','5 thông số (mục 04)','Tiên lượng chung; chọn bệnh nhân TIPS sớm (C 10–13; B > 7 có chảy máu hoạt động); liều thuốc theo gan','Chủ quan; trần/sàn'],
  ['MELD-Na / MELD 3.0','Công thức (mục 04)','Tử vong 90 ngày; ưu tiên ghép gan; MELD ≥ 15 → đánh giá ghép','Ảnh hưởng bởi thuốc chống đông (INR), lọc máu'],
  ['ACLF (EASL-CLIF)','Số cơ quan suy','Tử vong 28 ngày rất cao ở độ 2–3','Cần hồi sức và đơn vị ghép']])+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[
  ['Ngoại trú','Còn bù; cổ trướng độ 2 đáp ứng thuốc; bệnh não gan kín đáo'],
  ['Nhập viện','Mọi đợt mất bù mới, SBP, xuất huyết, bệnh não gan độ ≥ 2, AKI, Na < 125'],
  ['Hồi sức','Xuất huyết có sốc/không kiểm soát, bệnh não gan độ 3–4, sốc, ACLF độ 2–3, cần noradrenalin'],
  ['Chuyển tuyến/ghép','Cần TIPS, ghép gan, HCC điều trị chuyên sâu']]),
6:H.h('Nhánh cấp cứu theo giờ')+H.tb(['Thời điểm','Xuất huyết giãn TM','SBP/nhiễm trùng','Bệnh não gan'],[
  ['0–1 giờ','Đường thở; 2 đường truyền; '+d('cirr_octr','octreotide')+' hoặc '+d('cirr_terli_vb','terlipressin')+'; '+d('cirr_ceftri','ceftriaxone 1 g'),'Chọc dò dịch báng, cấy máu; kháng sinh ngay khi bạch cầu đa nhân ≥ 250','Glucose; bảo vệ đường thở nếu GCS ≤ 8; tìm yếu tố khởi phát'],
  ['1–6 giờ','Truyền hồng cầu khi Hb < 7 g/dL (đích 7–9); '+d('cirr_erythro','erythromycin 250 mg TM')+' 30–90 phút trước nội soi','Albumin 1,5 g/kg trong 6 giờ đầu','Lactulose uống/sonde/thụt'],
  ['≤ 12 giờ','Nội soi – thắt TM thực quản (hoặc keo cho giãn TM dạ dày)','Ngừng lợi tiểu, NSBB nếu tụt HA/AKI','Đánh giá đáp ứng sau 24–48 giờ'],
  ['≤ 72 giờ','TIPS sớm (preemptive) nếu Child C 10–13 hoặc Child B > 7 có chảy máu hoạt động lúc nội soi (hoặc HVPG ≥ 20)'+s('baveno8'),'Chọc lại sau 48 giờ nếu không cải thiện','—'],
  ['Sau đó','Vận mạch 2–5 ngày (hoặc ngừng sau 24 giờ nếu cầm máu + đã bắt đầu NSBB); kháng sinh ≤ 7 ngày; dự phòng thứ phát NSBB + thắt TM','Kháng sinh 5–7 ngày; dự phòng thứ phát','Dự phòng thứ phát lactulose']])+
 H.box('dang','Không truyền huyết tương/tiểu cầu thường quy để sửa INR/tiểu cầu trong xuất huyết giãn TM; INR không phản ánh nguy cơ chảy máu ở xơ gan.')+
 H.h('Xơ gan còn bù – lần khám đầu')+H.ul(['Điều trị nguyên nhân (cai rượu, kháng virus B/C, giảm cân/ĐTĐ)','Đánh giá CSPH → '+d('cirr_carv','carvedilol')+' khi có CSPH','Tầm soát HCC mỗi 6 tháng','Tiêm phòng viêm gan A, B, cúm, phế cầu','Dinh dưỡng: không hạn chế đạm; bữa phụ buổi tối']),
7:H.h('A. Cổ trướng')+H.tb(['Độ','Xử trí'],[
  ['Độ 1 (chỉ thấy trên siêu âm)','Hạn chế muối; theo dõi'],
  ['Độ 2 (vừa)','Natri ≈ 2 g/ngày (90 mmol); '+d('cirr_spiro','spironolacton 100 mg')+' ± '+d('cirr_furo','furosemide 40 mg')+'; tăng đồng thời mỗi 3–5 ngày đến tối đa 400/160 mg'+s('aasld_asc21')],
  ['Độ 3 (căng)','Tháo dịch lượng lớn + '+d('cirr_alb_lvp','albumin 6–8 g/L dịch tháo (khi > 5 L)')+'; sau đó muối + lợi tiểu'],
  ['Kháng trị','Không đáp ứng liều tối đa, tái phát sớm, hoặc không dung nạp lợi tiểu → tháo dịch lặp lại + albumin; đánh giá TIPS; chuyển ghép gan; thận trọng NSBB khi HA thấp']])+
 H.p('Hạn chế dịch (1–1,5 L/ngày) chỉ khi Na < 125 mmol/L kèm thể tích tăng'+s('bsg_asc20')+'. Chuyển đánh giá ghép khi cổ trướng độ 2–3.')+
 H.h('B. Viêm phúc mạc nhiễm khuẩn tiên phát (SBP)')+H.ul(['Chẩn đoán: bạch cầu đa nhân dịch báng ≥ 250/mm³, không có ổ nhiễm trùng ổ bụng cần phẫu thuật','Điều trị: '+d('cirr_cefotax','cefotaxim')+' hoặc kháng sinh theo dịch tễ (bệnh viện/đã dự phòng → phổ rộng hơn) + '+d('cirr_alb_sbp','albumin 1,5 g/kg ngày 1, 1 g/kg ngày 3'),'Ngừng lợi tiểu, cân nhắc ngừng NSBB khi tụt HA/AKI','Dự phòng thứ phát: '+d('cirr_cipro','ciprofloxacin 500 mg/ngày')+' hoặc '+d('cirr_smx','cotrimoxazol 800/160 mg/ngày'),'Dự phòng tiên phát: protein dịch < 1,5 g/dL kèm suy gan/suy thận – cá thể hóa'])+
 H.h('C. Xuất huyết do vỡ giãn TM')+H.p('Xem nhánh cấp cứu ở mục 06. Dự phòng thứ phát: NSBB ('+d('cirr_carv','carvedilol')+'/'+d('cirr_prop','propranolol')+') + thắt TM mỗi 2–4 tuần đến hết giãn; TIPS khi chảy máu lại.')+
 H.h('D. Bệnh não gan')+H.ol(['Tìm và điều trị yếu tố khởi phát (nhiễm trùng, xuất huyết, táo bón, lợi tiểu, hạ K, hạ Na, an thần)','Cho '+d('cirr_lact','lactulose')+' đến 2–3 lần phân mềm/ngày (uống, sonde, thụt giữ)','Cân nhắc thêm ngay trong đợt cấp, bắt buộc khi tái phát: '+d('cirr_rifax','rifaximin 550 mg × 2')+'; L-ornithin L-aspartat là lựa chọn bổ sung','Không dùng amoniac để chỉnh điều trị; không hạn chế đạm','Dự phòng thứ phát lactulose sau đợt đầu; thêm rifaximin khi tái phát'])+s('he14')+s('acg_he26')+
 H.h('E. AKI và HRS-AKI – nội dung dùng chung với bài AKI')+H.p('Phân loại AKI ở xơ gan theo KDIGO (tăng ≥ 0,3 mg/dL trong 48 giờ hoặc ≥ 1,5 lần nền, và/hoặc tiêu chuẩn nước tiểu).')+'<div class="lhrs">'+LEC.HRS.crit+LEC.HRS.base+LEC.HRS.tx+LEC.HRS.fu+'</div>'+H.p('Thuốc: '+d('hrs_alb_vol','albumin thử thách thể tích')+' · '+d('hrs_alb','albumin kèm thuốc co mạch')+' · '+d('hrs_terli','terlipressin')+' · '+d('hrs_norepi','noradrenalin (HRS)'))+
 H.h('F. Bảng chỉ định albumin trong xơ gan')+H.tb(['Bối cảnh','Liều','Chỉ định/không chỉ định','Nguồn'],[
  [d('cirr_alb_lvp','Tháo dịch > 5 L'),'6–8 g/L dịch tháo','Có chỉ định','AASLD 2021, AGA 2024'],
  [d('cirr_alb_sbp','SBP'),'1,5 g/kg ngày 1 + 1 g/kg ngày 3','Có chỉ định (rõ nhất ở nhóm nguy cơ cao)','Sort 1999, AASLD 2021'],
  [d('hrs_alb_vol','AKI – thử thách thể tích'),'1–1,5 g/kg (20–25%), cá thể hóa','Có chỉ định khi nghi giảm thể tích','ADQI-ICA 2024'],
  [d('hrs_alb','HRS-AKI kèm thuốc co mạch'),'20–40 g/ngày','Có chỉ định','ADQI-ICA 2024'],
  ['Nâng albumin máu thường quy ở bệnh nhân nằm viện','—','KHÔNG chỉ định (ATTIRE)'+s('attire21'),'ATTIRE 2021'],
  ['Nhiễm trùng ngoài SBP','—','Không dùng thường quy','AGA 2024'],
  ['Thận hư','—','Bối cảnh khác – xem bài Hội chứng thận hư (không dùng liều xơ gan)','KDIGO 2021']])+
 H.h('G. Hạ natri, tràn dịch màng phổi do gan, HCC')+H.ul(['Hạ Na thể tích tăng: ngừng lợi tiểu khi Na < 125; hạn chế dịch; tránh điều chỉnh nhanh (nguy cơ hủy myelin cao ở xơ gan) – xem bài Hạ natri máu','Tràn dịch màng phổi do gan: không đặt dẫn lưu màng phổi lâu dài; chọc tháo + điều trị cổ trướng; TIPS/ghép','HCC: siêu âm ± AFP mỗi 6 tháng; nốt ≥ 1 cm → CT/MRI 4 pha; hội chẩn đa chuyên khoa'])+
 H.h('H. NSBB – TIPS – ghép gan')+H.tb(['Biện pháp','Chỉ định','Thận trọng/ngừng'],[
  [d('cirr_carv','NSBB (carvedilol ưu tiên)'),'CSPH (phòng mất bù); dự phòng tiên phát/thứ phát xuất huyết','HA tâm thu < 90, HA trung bình < 65, AKI/HRS-AKI, SBP có tụt HA, Na < 125–130: giảm/tạm ngừng'],
  ['TIPS','Xuất huyết không kiểm soát/chảy máu lại; TIPS sớm ở nhóm nguy cơ cao; cổ trướng kháng trị','Bệnh não gan tái phát, suy tim, MELD rất cao, bilirubin cao'],
  ['Ghép gan','MELD ≥ 15 hoặc mất bù (cổ trướng độ 2–3, HRS-AKI, bệnh não gan, xuất huyết), HCC','Chuyển sớm, không chờ quá nặng']])+
 H.h('I. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','Creatinin thấp do khối cơ ít – AKI dễ bị bỏ sót; nhạy cảm an thần; té ngã khi lợi tiểu'],
  ['Suy tim','Albumin dễ gây quá tải; NSBB và lợi tiểu theo cả hai bệnh; SAAG cao + protein dịch cao gợi ý nguyên nhân tim'],
  ['Bệnh thận mạn','eGFR creatinin ước tính quá cao → cystatin C; tránh NSAID; lợi tiểu cần thận trọng'],
  ['ĐTĐ','Metformin thận trọng khi mất bù/AKI; insulin ưu tiên ở mất bù; HbA1c kém tin cậy'],
  ['Đa bệnh – kháng đông','DOAC: dùng được ở Child A, thận trọng Child B, không dùng Child C'+s('baveno8')],
  ['Có thai','Hội chẩn sản – gan; tầm soát giãn TM trong thai kỳ'],
  ['Lọc máu','MELD dùng creatinin quy ước khi lọc máu; điều chỉnh thuốc theo cả gan và thận']]),
8:H.p('Mỗi thuốc mở theo đúng bối cảnh: albumin có 4 bảng khác nhau (tháo dịch, SBP, thử thách thể tích, HRS-AKI); terlipressin có 2 bảng (xuất huyết giãn TM, HRS-AKI).')+H.tb(['Nhóm','Thuốc'],[
  ['Cổ trướng',d('cirr_spiro')+' · '+d('cirr_furo')+' · '+d('cirr_alb_lvp')],
  ['SBP',d('cirr_cefotax')+' · '+d('cirr_alb_sbp')+' · '+d('cirr_cipro')+' · '+d('cirr_smx')],
  ['Xuất huyết giãn TM',d('cirr_octr')+' · '+d('cirr_terli_vb')+' · '+d('cirr_ceftri')+' · '+d('cirr_erythro')],
  ['Tăng áp cửa',d('cirr_carv')+' · '+d('cirr_prop')],
  ['Bệnh não gan',d('cirr_lact')+' · '+d('cirr_rifax')],
  ['HRS-AKI',d('hrs_alb_vol')+' · '+d('hrs_alb')+' · '+d('hrs_terli')+' · '+d('hrs_norepi')]])+
 H.box('caut','Liều theo chức năng gan: tờ HDSD thường dùng Child-Pugh – ghi rõ hạng Child-Pugh khi tra liều. Paracetamol: tối đa 2 g/ngày ở bệnh gan. Tránh NSAID, aminoglycosid, benzodiazepin.'),
9:H.tb(['Biến chứng','Không đáp ứng/kháng trị','Hướng tiếp'],[
  ['Cổ trướng','Kháng lợi tiểu (không đáp ứng liều tối đa + ăn nhạt) hoặc không dung nạp lợi tiểu; tái phát độ 2–3 trong 4 tuần','Tháo dịch + albumin lặp lại, TIPS, ghép'],
  ['SBP','Bạch cầu đa nhân dịch báng giảm < 25% sau 48 giờ','Nghĩ kháng thuốc/viêm phúc mạc thứ phát → đổi kháng sinh, CT bụng'],
  ['Xuất huyết giãn TM','Chảy máu không kiểm soát hoặc chảy máu lại sớm (≤ 5 ngày)','Nội soi lại/TIPS cấp cứu; bóng chèn tạm thời làm cầu nối'],
  ['Bệnh não gan','Không cải thiện sau 24–48 giờ điều trị đúng','Tìm yếu tố khởi phát ẩn (nhiễm trùng sâu, xuất huyết, shunt cửa – chủ tự phát), chẩn đoán khác'],
  ['HRS-AKI','Không giảm creatinin sau 48 giờ ở liều tối đa','Ngừng thuốc co mạch; cân nhắc lọc máu làm cầu nối ghép']]),
10:H.tb(['Nội dung','Tần suất'],[
  ['Cân nặng, Na, K, creatinin','Mỗi 1–2 tuần khi chỉnh lợi tiểu; sau đó mỗi 1–3 tháng'],
  ['Child-Pugh, MELD','Mỗi lần khám/nhập viện'],
  ['Siêu âm ± AFP','6 tháng/lần'],
  ['Nội soi giám sát sau thắt TM','Theo kế hoạch nội soi'],
  ['Tình trạng dinh dưỡng, cơ','Mỗi lần khám']])+
 H.h('Ra viện khi')+H.ul(['Hết chảy máu, huyết động ổn; đã có NSBB/lịch thắt TM','Ý thức về bình thường; có lactulose ± rifaximin, hướng dẫn chỉnh liều theo số lần đi ngoài','Creatinin ổn định; lợi tiểu đã điều chỉnh; kháng sinh dự phòng khi có chỉ định','Hẹn tái khám 1–2 tuần; chuyển đánh giá ghép khi có chỉ định'])+
 H.h('Quay lại ngay khi')+H.ul(['Nôn máu, phân đen','Sốt, đau bụng, bụng to nhanh','Lú lẫn, ngủ gà, đảo ngược giấc ngủ','Tiểu ít, tăng cân nhanh, chóng mặt']),
13:''},
treeIntro:H.p('Sơ đồ phân nhánh theo biến chứng – mỗi điểm kết dẫn đến đúng nhánh điều trị và đúng bảng thuốc.'),
tree:{start:'q1',n:{
 q1:{short:'Xuất huyết',q:'Có nôn máu/phân đen hoặc nghi xuất huyết tiêu hóa?',y:'e_vb',n:'q2',u:'e_needgi'},
 q2:{short:'Nhiễm trùng/SBP',q:'Có cổ trướng VÀ (sốt, đau bụng, lú lẫn, AKI hoặc mới nhập viện) – đã chọc dò dịch báng: bạch cầu đa nhân ≥ 250/mm³?',y:'e_sbp',n:'q3',u:'e_tap',info:'Mọi bệnh nhân xơ gan cổ trướng nhập viện cần chọc dò chẩn đoán.'},
 q3:{short:'AKI',q:'Creatinin tăng ≥ 26,5 µmol/L trong 48 giờ hoặc ≥ 1,5 lần nền (và/hoặc nước tiểu ≤ 0,5 mL/kg/giờ ≥ 6 giờ)?',y:'q3b',n:'q4',u:'e_needcr'},
 q3b:{short:'Đáp ứng thể tích',q:'Sau ngừng lợi tiểu/thuốc độc thận và bồi hoàn thể tích 24 giờ, creatinin/nước tiểu CÓ cải thiện?',y:'e_akipre',n:'e_hrs',u:'e_volch'},
 q4:{short:'Bệnh não gan',q:'Có rối loạn ý thức/hành vi (độ West Haven ≥ 2) không do nguyên nhân khác?',y:'e_he',n:'q5',u:'e_needhe'},
 q5:{short:'Cổ trướng',q:'Có cổ trướng độ 2–3?',y:'e_asc',n:'e_comp'},
 e_vb:{dx:'Xuất huyết tiêu hóa trên ở xơ gan – nghi vỡ giãn TM',next:'Nội soi trong 12 giờ sau hồi sức; Child-Pugh để quyết định TIPS sớm',tx:'Octreotide/terlipressin NGAY + ceftriaxone 1 g/ngày + truyền máu hạn chế (Hb < 7) + erythromycin trước nội soi + thắt TM',re:'Hb mỗi 6–12 giờ; dấu chảy máu lại',esc:'Sốc/không kiểm soát → hồi sức, TIPS cấp cứu, bóng chèn tạm thời',sec:6,drugs:['cirr_octr','cirr_terli_vb','cirr_ceftri','cirr_erythro']},
 e_needgi:{dx:'Chưa đủ dữ kiện xuất huyết',next:'Thăm trực tràng, Hb, ure (tăng trong xuất huyết trên), dấu sinh tồn tư thế',tx:'Chuẩn bị đường truyền',re:'Ngay',esc:'—',sec:2},
 e_sbp:{dx:'Viêm phúc mạc nhiễm khuẩn tiên phát (SBP)',next:'Cấy dịch, cấy máu; loại trừ viêm phúc mạc thứ phát (protein, glucose, LDH dịch)',tx:'Kháng sinh ngay (cefotaxim hoặc theo dịch tễ) + albumin 1,5 g/kg ngày 1 + 1 g/kg ngày 3; ngừng lợi tiểu',re:'Chọc lại sau 48 giờ nếu không cải thiện',esc:'Sốc nhiễm khuẩn, ACLF → hồi sức',sec:7,drugs:['cirr_cefotax','cirr_alb_sbp']},
 e_tap:{dx:'Chưa chọc dò dịch báng',next:'Chọc dò chẩn đoán ngay (không cần truyền huyết tương/tiểu cầu trước); đếm tế bào, albumin, protein, cấy',tx:'—',re:'Khi có kết quả',esc:'—',sec:3},
 e_needcr:{dx:'Chưa đủ dữ kiện creatinin',next:'Tìm creatinin nền (ổn định thấp nhất trong 3 tháng); đo nước tiểu',tx:'—',re:'24 giờ',esc:'—',sec:3},
 e_akipre:{dx:'AKI ở xơ gan đáp ứng thể tích (trước thận – lợi tiểu, xuất huyết, tiêu chảy)',next:'Tìm và điều trị nguyên nhân; theo dõi creatinin',tx:'Giữ ngừng lợi tiểu đến khi ổn định; dùng lại thận trọng',re:'Creatinin mỗi 24–48 giờ',esc:'Tái phát/không hồi phục',sec:7,drugs:['hrs_alb_vol']},
 e_volch:{dx:'Chưa thử thách thể tích đủ',next:'Ngừng lợi tiểu, NSAID, NSBB nếu tụt HA; bồi hoàn: tinh thể 250–500 mL hoặc albumin 20–25% 1–1,5 g/kg; đánh giá lại sau 24 giờ',tx:'—',re:'24 giờ',esc:'—',sec:7,drugs:['hrs_alb_vol']},
 e_hrs:{dx:'HRS-AKI (nếu không có sốc, thuốc độc thận gần đây, tổn thương cấu trúc thận)',next:'Đánh giá ghép gan; SpO₂, điện tim trước terlipressin',tx:'Terlipressin (truyền liên tục 2 mg/ngày hoặc 1 mg mỗi 6 giờ) hoặc noradrenalin + albumin 20–40 g/ngày',re:'Creatinin mỗi 24 giờ; tăng liều nếu chưa giảm 25% sau 24 giờ',esc:'Suy hô hấp/phù phổi, cần noradrenalin, chỉ định lọc máu → hồi sức',sec:7,drugs:['hrs_terli','hrs_alb','hrs_norepi']},
 e_he:{dx:'Bệnh não gan rõ',next:'Loại trừ hạ đường huyết, chấn thương sọ, nhiễm trùng; tìm yếu tố khởi phát',tx:'Lactulose đến 2–3 lần phân mềm/ngày; cân nhắc thêm rifaximin sớm; bảo vệ đường thở khi độ 3–4',re:'Ý thức mỗi 4–6 giờ',esc:'Độ 3–4/GCS ≤ 8 → hồi sức',sec:7,drugs:['cirr_lact','cirr_rifax']},
 e_needhe:{dx:'Chưa loại trừ nguyên nhân khác gây rối loạn ý thức',next:'Glucose, Na, khí máu, CT sọ nếu té ngã/dấu thần kinh khu trú, tầm soát rượu/thuốc',tx:'—',re:'Ngay',esc:'—',sec:4},
 e_asc:{dx:'Cổ trướng do tăng áp cửa (xác nhận SAAG ≥ 1,1 g/dL)',next:'Phân độ; đánh giá kháng trị; chuyển đánh giá ghép (độ 2–3)',tx:'Độ 2: muối ~2 g/ngày + spironolacton ± furosemide; độ 3: tháo dịch + albumin 6–8 g/L (> 5 L)',re:'Cân nặng, Na, K, creatinin 1–2 tuần',esc:'Kháng trị → TIPS/ghép',sec:7,drugs:['cirr_spiro','cirr_furo','cirr_alb_lvp']},
 e_comp:{dx:'Xơ gan chưa có biến chứng cấp tại thời điểm này',next:'Đánh giá CSPH (độ đàn hồi + tiểu cầu), tầm soát HCC, điều trị nguyên nhân',tx:'Carvedilol khi có CSPH; tiêm phòng; dinh dưỡng',re:'3–6 tháng',esc:'Mất bù mới',sec:6,drugs:['cirr_carv']}}},
cases:[
 {title:'Cổ trướng + lú lẫn + creatinin tăng',steps:[
  {h:'Bệnh cảnh',t:'Nam 58 tuổi, xơ gan do rượu (Child C 11, MELD 3.0 26), đang dùng spironolacton 200 mg + furosemide 80 mg + propranolol 40 mg × 2. Nhập viện vì bụng to, lơ mơ, mất định hướng thời gian, run vẫy. Nhiệt độ 37,8°C, HA 94/58. Creatinin nền 80 → 168 µmol/L. Na 128.',ask:{q:'Bước chẩn đoán KHÔNG được bỏ qua?',o:[
   ['Chọc dò dịch báng chẩn đoán ngay (đếm tế bào, albumin, protein, cấy vào chai cấy máu)',true,'SBP là yếu tố khởi phát thường gặp của cả bệnh não gan và AKI.'],
   ['Chờ truyền huyết tương cho INR < 1,5 rồi mới chọc',false,'Không cần sửa INR trước chọc dò dịch báng.'],
   ['Đo amoniac máu để chẩn đoán bệnh não gan',false,'Không cần; chẩn đoán lâm sàng.']]}},
  {h:'Kết quả',t:'Bạch cầu đa nhân dịch báng 620/mm³. Cấy đang chờ.',ask:{q:'Xử trí phối hợp đúng nhất?',o:[
   ['Kháng sinh ngay + albumin 1,5 g/kg ngày 1, 1 g/kg ngày 3; ngừng lợi tiểu và propranolol (HA thấp, AKI); lactulose; tránh an thần',true,'Đủ các nhánh: SBP, AKI, bệnh não gan.'],
   ['Kháng sinh + tăng furosemide để giảm cổ trướng',false,'Lợi tiểu làm nặng AKI và bệnh não gan.'],
   ['Albumin 6–8 g/L như tháo dịch',false,'Nhầm bối cảnh liều albumin.']]}},
  {h:'Sau 24 giờ',t:'Đã ngừng lợi tiểu và bồi hoàn thể tích (albumin theo phác đồ SBP). Creatinin 205 µmol/L, nước tiểu 0,3 mL/kg/giờ. Không sốc, không dùng thuốc độc thận, siêu âm thận bình thường, protein niệu âm tính. SpO₂ 96%.',ask:{q:'Chẩn đoán và điều trị?',o:[
   ['HRS-AKI → terlipressin (ưu tiên truyền liên tục) + albumin 20–40 g/ngày; đánh giá ghép gan',true,'Đủ tiêu chuẩn ADQI-ICA 2024: không đáp ứng sau 24 giờ, không nguyên nhân khác.'],
   ['Chờ thêm 48 giờ albumin rồi mới chẩn đoán',false,'ADQI-ICA 2024 không còn yêu cầu 48 giờ albumin.'],
   ['Lọc máu ngay',false,'Chưa có chỉ định cấp cứu; điều trị đặc hiệu trước.']],why:'Theo dõi SpO₂ và ran phổi vì terlipressin + albumin dễ gây quá tải.'}}]},
 {title:'Xuất huyết giãn TM – Child C – quyết định TIPS sớm',steps:[
  {h:'Bệnh cảnh',t:'Nữ 52 tuổi, xơ gan do viêm gan B, nôn máu 2 lần. HA 86/50, mạch 120. Hb 6,4 g/dL. Child-Pugh 11.',ask:{q:'Trong giờ đầu, đúng nhất?',o:[
   ['Octreotide/terlipressin + ceftriaxone 1 g + truyền hồng cầu (ngưỡng 7, đích 7–9) + chuẩn bị nội soi ≤ 12 giờ',true,'Gói xử trí chuẩn.'],
   ['Truyền máu đến Hb 10 g/dL và huyết tương để INR < 1,5',false,'Truyền tự do làm tăng áp cửa và chảy máu lại.']]}},
  {h:'Sau nội soi',t:'Đã thắt TM thực quản, cầm máu. Huyết động ổn.',ask:{q:'Bước tiếp theo trong 72 giờ?',o:[
   ['Cân nhắc TIPS sớm (Child C 10–13) nếu không có chống chỉ định',true,'Baveno VIII: TIPS sớm cải thiện sống còn ở nhóm này.'],
   ['Chỉ dùng NSBB và hẹn thắt lại',false,'Bỏ lỡ chỉ định TIPS sớm.']],why:'Kháng sinh ≤ 7 ngày; vận mạch 2–5 ngày; điều trị kháng virus B lâu dài.'}}]}],
pearls:['Mọi bệnh nhân xơ gan cổ trướng nhập viện đều cần chọc dò dịch báng chẩn đoán – kể cả khi "chỉ nhập vì bụng to".','Albumin có nhiều liều theo bối cảnh – luôn hỏi "albumin để làm gì?" trước khi kê.','INR cao ở xơ gan không có nghĩa dễ chảy máu – không truyền huyết tương thường quy.','HRS-AKI chỉ cần 24 giờ không đáp ứng bồi hoàn (ADQI-ICA 2024) – không chờ 48 giờ.','Carvedilol khi có CSPH giúp phòng mất bù – nhưng phải giảm/ngừng khi HA thấp, AKI.'],
refs:[['aasld_asc21','Cổ trướng, SBP, HRS – lợi tiểu, albumin, chọc dò'],['kasl_asc26','SBP, albumin, terlipressin truyền (bản mới nhất, Hàn Quốc)'],['bsg_asc20','Hạn chế dịch, dự phòng SBP'],['baveno8','CSPH, xuất huyết giãn TM, TIPS sớm, erythromycin, tái bù, DOAC'],['baveno7','Kháng sinh dự phòng trong xuất huyết'],['aasld_ph23','Carvedilol, tăng áp cửa'],['aasld_ph17','Propranolol'],['aga_vaso24','Thuốc vận mạch và albumin'],['adqi24','AKI/HRS-AKI ở xơ gan (khối dùng chung)'],['he14','Bệnh não gan'],['acg_he26','Bệnh não gan – amoniac, lactulose, rifaximin','22/12/2026','Đọc danh sách khuyến cáo và bài tóm tắt 23/12/2026'],['meld3','MELD 3.0'],['sort99','Albumin trong SBP'],['attire21','Albumin để nâng albumin máu – không có lợi'],['easl_dc18','Xơ gan mất bù (EASL)']],
pending:['Kháng sinh SBP theo dịch tễ kháng thuốc tại Bệnh viện – cần dược lâm sàng/kiểm soát nhiễm khuẩn','Cách pha terlipressin truyền liên tục (liều đã rõ: 2 mg/ngày, tăng đến 12 mg/ngày) – chờ dược lâm sàng','Ngưỡng Na chính xác để giảm/ngừng NSBB (125 hay 130 mmol/L) – nguồn khác nhau, chờ thẩm định','Cân nặng tính albumin SBP ở bệnh nhân cổ trướng nhiều – chờ thẩm định','Trần liều albumin SBP theo cân nặng: hướng dẫn đã đọc không nêu']
};
LEC.register('cirr');
})();
