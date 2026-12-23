/* ===== BÀI GIẢNG: TRÀN DỊCH MÀNG PHỔI (mã 'pleff') – v2.12.0 – Bản dự thảo =====
   Nguồn: BTS 2023 (bệnh màng phổi + thủ thuật màng phổi); MIST2 2011; tiêu chuẩn Light 1972. */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 pl_furo:G('furo','tràn dịch màng phổi do suy tim','Điều trị nguyên nhân',{start:'40–80 mg TM chậm hoặc uống, 1–2 lần/ngày, tăng theo đáp ứng',dur:'Đến khi hết quá tải',note:'Đã dùng lợi tiểu: dịch có thể thành "dịch tiết giả" – dùng chênh lệch albumin máu – dịch > 12 g/L',src:['bts_pl23']}),
 pl_spiro:G('spiro','tràn dịch màng phổi do xơ gan (hepatic hydrothorax)','Lợi tiểu đầu tay',{start:'100 mg uống × 1 lần/ngày, tăng dần',max:'400 mg/ngày',dur:'Kéo dài',note:'Theo dõi kali, creatinin',src:['bts_pl23']}),
 pl_furo_cirr:G('furo','tràn dịch màng phổi do xơ gan – phối hợp spironolacton','Phối hợp',{start:'40 mg uống × 1 lần/ngày',max:'160 mg/ngày',dur:'Kéo dài',src:['bts_pl23']}),
 pl_augm:G('augm','nhiễm trùng màng phổi mắc phải cộng đồng','Phủ kỵ khí – ưu tiên',{start:'1,2 g TM mỗi 8 giờ',maint:'Chuyển uống 625 mg × 3 lần/ngày khi cải thiện',dur:'Thường vài tuần theo đáp ứng và dẫn lưu – chờ kiểm duyệt theo BTS 2023',src:['bts_pl23']}),
 pl_cefur:G('cefur','nhiễm trùng màng phổi cộng đồng – phối hợp metronidazol','Thay thế',{n:'Cefuroxim (đường TM)',start:'1,5 g TM mỗi 8 giờ',dur:'Theo đáp ứng',note:'Dạng TM là cefuroxim natri (khác viên cefuroxim axetil)',wt:'Liều cố định; chỉnh theo CrCl',src:['bts_pl23']}),
 pl_ceftri:G('ceftri','nhiễm trùng màng phổi cộng đồng – phối hợp metronidazol','Thay thế',{start:'2 g TM × 1 lần/ngày',dur:'Theo đáp ứng',src:['bts_pl23']}),
 pl_met:G('met','nhiễm trùng màng phổi – phủ kỵ khí khi dùng cephalosporin','Phối hợp',{start:'500 mg TM/uống mỗi 8 giờ',dur:'Theo đáp ứng',note:'Tránh rượu; bệnh thần kinh ngoại biên khi dùng kéo dài',src:['bts_pl23']}),
 pl_piptazo:G('piptazo','nhiễm trùng màng phổi mắc phải bệnh viện','Kinh nghiệm',{start:'4,5 g TM mỗi 6 giờ',dur:'Theo đáp ứng',wt:'Liều cố định; chỉnh theo CrCl',src:['bts_pl23']}),
 pl_mero:G('mero','nhiễm trùng màng phổi bệnh viện – nguy cơ ESBL/đa kháng','Kinh nghiệm',{start:'1 g TM mỗi 8 giờ',dur:'Theo đáp ứng',wt:'Liều cố định; chỉnh theo CrCl',src:['bts_pl23']}),
 pl_vanco:G('vanco','nhiễm trùng màng phổi bệnh viện có nguy cơ MRSA','Thêm khi nguy cơ MRSA',{start:'15–20 mg/kg TM mỗi 8–12 giờ',maint:'Chỉnh theo AUC '+H.c('vauc','AUC vancomycin'),wt:'Cân nặng thực tế',src:['bts_pl23','vanco20']}),
 pl_alte:G('alte','ổ dịch nhiễm trùng tồn lưu dù dẫn lưu + kháng sinh','Phối hợp với dornase (MIST2)',{start:'10 mg pha 30 mL NaCl 0,9% bơm qua ống dẫn lưu, kẹp 1 giờ rồi mở',interval:'2 lần/ngày, xen kẽ dornase',dur:'3 ngày (6 liều)',note:'Không dùng alteplase đơn độc; chống chỉ định: rò phế quản – màng phổi',src:['mist2','bts_pl23']}),
 pl_dnase:G('dnase','ổ dịch nhiễm trùng tồn lưu – phối hợp alteplase','Phối hợp (MIST2)',{start:'5 mg pha 30 mL bơm qua ống dẫn lưu sau alteplase, kẹp 1 giờ',interval:'2 lần/ngày',dur:'3 ngày (6 liều)',note:'Không dùng đơn độc',src:['mist2','bts_pl23']}),
 pl_octr:G('octr','tràn dưỡng chấp','Ngoài chỉ định chính thức',{start:'100–200 mcg tiêm dưới da × 3 lần/ngày',dur:'Theo đáp ứng',off:'Octreotide cho tràn dưỡng chấp chưa có chỉ định được phê duyệt',src:['bts_pl23']})
});
LEC.pleff={title:'Tràn dịch màng phổi',upd:'23/12/2026',
quick:{
 alarm:['Khó thở nặng, SpO₂ giảm, tràn dịch lượng lớn','Sốt + tràn dịch (nghi nhiễm trùng màng phổi)','Dịch mủ, pH < 7,2','Dịch máu, tụt HA (tràn máu)','Đẩy trung thất sang bên đối diện'],
 now:['Siêu âm màng phổi tại giường','Khó thở do dịch nhiều: chọc tháo dưới siêu âm, mỗi lần ≤ 1,5 L','Sốt + tràn dịch: chọc dò SỚM, đo pH bằng máy khí máu','Một bên/không điển hình: chọc dò chẩn đoán','Đánh giá thuốc chống đông trước thủ thuật'],
 labs:['Protein, LDH dịch và máu (tiêu chuẩn Light '+H.c('light','Tính Light')+')','pH dịch (máy khí máu), glucose','Tế bào, Gram + cấy (cả chai cấy máu)','Tế bào học (lượng dịch đủ lớn)','ADA (nghi lao), triglycerid (nghi dưỡng chấp), Hct (dịch máu)'],
 tx:['Dịch thấm: điều trị nguyên nhân ('+d('pl_furo','furosemid')+' khi suy tim)','Nhiễm trùng (mủ, pH < 7,2, Gram/cấy dương): dẫn lưu ống nhỏ + '+d('pl_augm','amoxicillin-clavulanat'),'Ổ dịch tồn lưu: '+d('pl_alte','alteplase')+' + '+d('pl_dnase','dornase')+' hoặc phẫu thuật'],
 avoid:['Chọc tháo > 1,5 L một lần (phù phổi tái giãn nở)','Chọc dò không có siêu âm','Đặt dẫn lưu thường quy ở tràn dịch do xơ gan','Aminoglycosid cho nhiễm trùng màng phổi','Chọc dò ở tràn dịch hai bên điển hình suy tim đáp ứng lợi tiểu'],
 call:['Ngoại lồng ngực: mủ màng phổi thất bại, tràn máu, dưỡng chấp kéo dài','Hô hấp can thiệp: ác tính tái phát (IPC, gây dính talc)'],
 icu:['Suy hô hấp','Tràn máu có huyết động không ổn định','Sốc nhiễm khuẩn từ nhiễm trùng màng phổi']},
s:{
1:H.h('Nhận diện')+s('bts_pl23')+H.p('Khó thở, đau ngực kiểu màng phổi, ho khan; khám: gõ đục, rung thanh giảm, rì rào phế nang giảm. Nhiều trường hợp phát hiện tình cờ trên X-quang/siêu âm.')+H.tb(['Bối cảnh','Nguyên nhân thường gặp'],[['Hai bên, có suy tim/xơ gan/thận hư','Dịch thấm'],['Một bên + sốt, viêm phổi','Cạnh viêm phổi, mủ màng phổi'],['Một bên, sụt cân, hút thuốc','Ác tính'],['Người trẻ, sốt kéo dài, vùng lưu hành lao','Lao màng phổi'],['Sau chấn thương, thủ thuật, chống đông','Tràn máu'],['Sau phẫu thuật lồng ngực, ung thư hạch','Tràn dưỡng chấp']])+H.p('Siêu âm nhạy hơn X-quang, xác định vách hóa, hướng dẫn chọc dò.'+s('bts_proc23')),
2:H.h('Tiếp cận')+s('bts_pl23')+H.ol(['Có cần xử trí cấp? (suy hô hấp, sốt, tràn máu)','Siêu âm: lượng dịch, vách hóa, dày màng phổi','Có cần chọc dò? Hai bên điển hình suy tim/xơ gan/thận hư đáp ứng điều trị: có thể không cần','Chọc dò dưới siêu âm; gửi đủ xét nghiệm','Phân loại dịch thấm – dịch tiết (Light)','Dịch tiết: tìm nhiễm trùng, lao, ác tính, thuyên tắc phổi, bệnh tự miễn','Quyết định dẫn lưu theo pH, mủ, Gram/cấy'])+H.tb(['Câu hỏi','Hành động'],[['Sốt + tràn dịch?','Chọc dò trong vài giờ, đo pH'],['Khó thở nhiều?','Chọc tháo ≤ 1,5 L/lần'],['Chưa rõ nguyên nhân sau 2 lần chọc dò?','CT ngực có cản quang, sinh thiết màng phổi']]),
3:s('bts_pl23')+H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['Protein + LDH dịch/máu '+H.c('light','Tiêu chuẩn Light'),'Mọi lần chọc dò chẩn đoán','Dịch tiết khi ≥ 1: protein dịch/máu > 0,5; LDH dịch/máu > 0,6; LDH dịch > 2/3 giới hạn trên của máu','Phân loại','Dịch tiết: tìm nguyên nhân'],
  ['Chênh lệch albumin máu – dịch','Nghi "dịch tiết giả" ở người dùng lợi tiểu','> 12 g/L','Thực chất là dịch thấm','Điều trị nguyên nhân'+s('light72')],
  ['pH dịch (máy khí máu, bơm tiêm heparin, không lẫn khí)','Nghi nhiễm trùng','≤ 7,2: nguy cơ cao; 7,2–7,4: trung gian; ≥ 7,4: thấp','Nhiễm trùng màng phổi','≤ 7,2: dẫn lưu; trung gian: xem LDH, glucose (≤ 4,0 mmol/L), vách hóa trên siêu âm/CT'],
  ['Glucose dịch','Khi không đo được pH','< 3,3 mmol/L','Mủ, lao, viêm khớp dạng thấp, ác tính','Dẫn lưu nếu nghi nhiễm trùng'],
  ['LDH dịch','Nghi nhiễm trùng','> 1000 IU/L','Viêm mạnh/mủ','Cân nhắc dẫn lưu'],
  ['Gram + cấy (cả chai cấy máu)','Nghi nhiễm trùng','Dương/âm','Nhiễm trùng màng phổi','Dẫn lưu + kháng sinh theo cấy'],
  ['Tế bào học','Nghi ác tính','Dương tính (độ nhạy ~ 60%)','Ác tính','Âm tính chưa loại trừ – sinh thiết'],
  ['Công thức tế bào','Mọi lần','Neutrophil / lympho ưu thế','Lympho: lao, ác tính, suy tim mạn','Định hướng'],
  ['ADA','Nghi lao (vùng lưu hành cao)','Cao (ngưỡng theo phòng xét nghiệm)','Gợi ý lao','Kết hợp lympho; sinh thiết khi chưa chắc'],
  ['Triglycerid','Dịch đục, nghi dưỡng chấp','> 1,24 mmol/L (110 mg/dL)','Tràn dưỡng chấp','Chế độ ăn, hội chẩn ngoại'],
  ['Hct dịch/máu','Dịch máu','> 0,5','Tràn máu màng phổi','Dẫn lưu, hội chẩn ngoại lồng ngực'],
  ['NT-proBNP dịch/máu','Nghi suy tim','Cao','Hỗ trợ chẩn đoán dịch do tim','—']]),
4:H.h('Phân loại và chẩn đoán phân biệt')+s('light72')+H.tb(['Loại','Nguyên nhân','Gợi ý'],[['Dịch thấm','Suy tim, xơ gan, thận hư, suy thận, giảm albumin','Hai bên, bệnh nền rõ'],['Dịch tiết – nhiễm trùng','Cạnh viêm phổi, mủ màng phổi','Sốt, pH thấp, neutrophil'],['Dịch tiết – lao','Lao màng phổi','Lympho, ADA cao, sốt kéo dài'],['Dịch tiết – ác tính','Ung thư phổi, vú, lymphoma, u trung biểu mô, di căn','Dịch máu, tái phát nhanh'],['Dịch tiết – khác','Thuyên tắc phổi, viêm tụy, bệnh tự miễn, thuốc, sau phẫu thuật tim','Bối cảnh'],['Đặc biệt','Tràn máu (Hct > 0,5); dưỡng chấp (TG > 1,24 mmol/L)','Dịch đỏ / trắng đục']])+H.h('Nhiễm trùng màng phổi')+H.tb(['Thể','Tiêu chí','Xử trí'],[['Cạnh viêm phổi đơn giản','pH ≥ 7,2, dịch trong, Gram/cấy âm','Kháng sinh, theo dõi'],['Cạnh viêm phổi phức tạp','pH < 7,2 (hoặc glucose thấp), LDH > 1000, vách hóa','Dẫn lưu + kháng sinh'],['Mủ màng phổi','Mủ đại thể hoặc Gram/cấy dương','Dẫn lưu + kháng sinh']]),
5:H.h('Đánh giá mức độ')+s('bts_pl23')+H.tb(['Yếu tố','Ý nghĩa'],[['Suy hô hấp','Chọc tháo khẩn'],['Nhiễm trùng màng phổi','Dẫn lưu sớm; nguy cơ tử vong đáng kể'],['Tràn máu > 1500 mL ngay hoặc > 200 mL/giờ × 2–4 giờ','Hội chẩn ngoại lồng ngực (tiêu chí kinh điển)'],['Tràn dịch ác tính tái phát nhanh','Cân nhắc IPC hoặc gây dính sớm']])+H.h('Tiên lượng nhiễm trùng màng phổi')+H.p('Thang RAPID (BTS 2023) gồm: ure máu (Renal), tuổi (Age), dịch mủ (Purulence), nguồn nhiễm (Infection source – cộng đồng/bệnh viện), albumin máu (Dietary) – dùng tiên lượng, không quyết định điều trị. Nhóm nguy cơ: 0–2 thấp, 3–4 trung bình, 5–7 cao. Điểm từng thành phần: chờ kiểm duyệt.')+H.box('caut','Đang dùng chống đông: cân nhắc nguy cơ – lợi ích trước thủ thuật theo BTS 2023 Clinical Statement.'+s('bts_proc23')),
6:H.h('Xử trí ban đầu')+s('bts_proc23')+H.ul(['Oxy khi giảm oxy máu','Mọi thủ thuật màng phổi dưới hướng dẫn siêu âm','Chọc tháo giảm triệu chứng: ≤ 1,5 L mỗi lần; ngừng khi ho nhiều, đau ngực, khó thở tăng (phù phổi tái giãn nở)','Sốt + tràn dịch: chọc dò sớm, đo pH bằng máy khí máu'])+H.h('Theo nguyên nhân chính')+H.tb(['Nguyên nhân','Điều trị'],[['Suy tim',d('pl_furo','Furosemid')+'; chọc tháo khi khó thở nhiều; tối ưu điều trị suy tim'],['Xơ gan',d('pl_spiro','Spironolacton')+' + '+d('pl_furo_cirr','furosemid')+'; ăn nhạt; chọc tháo khi cần; TRÁNH dẫn lưu; cân nhắc TIPS, ghép gan'],['Suy thận','Tối ưu siêu lọc/lọc máu; tìm nguyên nhân khác nếu dịch tiết'],['Cạnh viêm phổi đơn giản','Kháng sinh như viêm phổi; chọc lại nếu tăng/sốt kéo dài'],['Nhiễm trùng màng phổi','Dẫn lưu ống nhỏ (12–14F) dưới siêu âm + kháng sinh phủ kỵ khí']]),
7:H.h('A. Nhiễm trùng màng phổi')+s('bts_pl23')+H.tb(['Nguồn','Kháng sinh'],[['Cộng đồng',d('pl_augm','Amoxicillin-clavulanat')+' HOẶC '+d('pl_cefur','cefuroxim TM')+'/'+d('pl_ceftri','ceftriaxon')+' + '+d('pl_met','metronidazol')],['Bệnh viện',d('pl_piptazo','Piperacillin-tazobactam')+' hoặc '+d('pl_mero','meropenem')+' ± '+d('pl_vanco','vancomycin')+' (nguy cơ MRSA)']])+H.ul(['Tránh aminoglycosid (thâm nhập kém, bất hoạt trong mủ)','Ổ dịch tồn lưu dù dẫn lưu + kháng sinh: '+d('pl_alte','alteplase 10 mg')+' + '+d('pl_dnase','dornase 5 mg')+' × 2 lần/ngày × 3 ngày'+s('mist2')+' hoặc phẫu thuật nội soi (VATS)','Thời gian kháng sinh: theo đáp ứng, thường 2–6 tuần (số này lấy từ bản BTS tham vấn 2022, chờ đối chiếu bản chính thức)'])+
 H.h('B. Lao màng phổi')+H.ul(['Điều trị theo Chương trình chống lao quốc gia (phác đồ chuẩn 6 tháng)','Không dẫn lưu thường quy; chọc tháo khi khó thở','Lympho ưu thế + ADA cao gợi ý; sinh thiết khi chưa chắc'])+
 H.h('C. Ác tính')+H.ul(['Chọc tháo giảm triệu chứng','Tái phát: ống thông màng phổi lưu (IPC) hoặc gây dính bằng talc (BTS 2023)','Phổi không nở: ưu tiên IPC'])+
 H.h('D. Tràn máu')+H.ul(['Dẫn lưu, hồi sức','Hội chẩn ngoại lồng ngực khi dẫn lưu nhiều hoặc huyết động không ổn định'])+
 H.h('E. Tràn dưỡng chấp')+H.ul(['Chế độ ăn ít mỡ, triglycerid chuỗi trung bình; dinh dưỡng TM khi lưu lượng cao',d('pl_octr','Octreotid')+' (ngoài chỉ định)','Kéo dài: thắt ống ngực/nút mạch']),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh màng phổi.')+H.tb(['Nhóm','Thuốc'],[['Lợi tiểu',d('pl_furo')+' · '+d('pl_furo_cirr')+' · '+d('pl_spiro')],['Kháng sinh cộng đồng',d('pl_augm')+' · '+d('pl_cefur')+' · '+d('pl_ceftri')+' · '+d('pl_met')],['Kháng sinh bệnh viện',d('pl_piptazo')+' · '+d('pl_mero')+' · '+d('pl_vanco')],['Nội màng phổi',d('pl_alte')+' · '+d('pl_dnase')],['Khác',d('pl_octr')]])+H.p('Chỉnh liều kháng sinh theo CrCl '+H.c('crcl','Tính CrCl')+'.'),
9:H.h('Không đáp ứng')+s('bts_pl23')+H.tb(['Tình huống','Việc cần làm'],[['Sốt kéo dài, ổ dịch còn','Siêu âm/CT: ống lệch vị trí, vách hóa → tPA/DNase hoặc phẫu thuật'],['Kháng sinh không phù hợp','Xem lại cấy, kỵ khí'],['Dịch tiết chưa rõ nguyên nhân','CT có cản quang, sinh thiết màng phổi (siêu âm/CT/nội soi màng phổi)'],['Dịch thấm không đáp ứng','Xem lại chẩn đoán; tối ưu điều trị nguyên nhân']])+H.h('Tái phát')+H.ul(['Ác tính: IPC hoặc talc','Xơ gan: TIPS, ghép gan','Suy tim: tối ưu điều trị nền']),
10:H.h('Theo dõi')+H.tb(['Nội dung','Tần suất'],[['Nhiệt độ, khó thở, lượng dịch dẫn lưu','Hằng ngày'],['CRP, bạch cầu','2–3 ngày'],['Siêu âm/X-quang','Khi thay đổi lâm sàng, trước rút ống']])+H.h('Rút dẫn lưu, ngừng kháng sinh')+H.ul(['Rút khi dịch ít, lâm sàng cải thiện, ổ dịch hết trên siêu âm','Ngừng kháng sinh khi hết nhiễm trùng lâm sàng, CRP giảm, ổ dịch được dẫn lưu'])+H.h('Tái khám')+H.ul(['2–4 tuần sau ra viện (X-quang)','Dịch tiết chưa rõ nguyên nhân: theo dõi đến khi có chẩn đoán'])},
treeIntro:H.p('Sơ đồ tiếp cận tràn dịch màng phổi theo BTS 2023.'),
tree:{start:'q1',n:{
 q1:{short:'Cấp cứu',q:'Suy hô hấp do dịch lượng lớn, hoặc dịch máu kèm tụt HA?',y:'e_urg',n:'q2'},
 q2:{short:'Dịch thấm điển hình',q:'Tràn dịch hai bên, có suy tim/xơ gan/thận hư rõ, không sốt, không đau ngực kiểu màng phổi?',y:'e_trans',n:'q3',u:'q3'},
 q3:{short:'Nhiễm trùng',q:'Dịch mủ, pH < 7,2 hoặc Gram/cấy dương?',y:'e_inf',n:'q4',u:'e_tap',info:'Chưa chọc dò → chọc dò dưới siêu âm, đo pH.'},
 q4:{short:'Dịch tiết',q:'Tiêu chuẩn Light: dịch tiết?',y:'e_exu',n:'e_trans2',u:'e_tap'},
 e_urg:{dx:'Tràn dịch gây suy hô hấp / tràn máu',next:'Siêu âm tại giường',tx:'Chọc tháo ≤ 1,5 L; tràn máu: dẫn lưu, hồi sức',re:'Liên tục',esc:'Ngoại lồng ngực / hồi sức',sec:6},
 e_trans:{dx:'Nhiều khả năng dịch thấm',next:'Điều trị nguyên nhân, theo dõi',tx:'Suy tim: furosemid; xơ gan: spironolacton + furosemid',re:'3–5 ngày',esc:'Không đáp ứng/không điển hình → chọc dò',sec:6,drugs:['pl_furo','pl_spiro']},
 e_tap:{dx:'Cần chọc dò chẩn đoán',next:'Chọc dò dưới siêu âm, đủ xét nghiệm',tx:'Theo kết quả',re:'Khi có kết quả',esc:'Sốt cao/xấu đi',sec:3},
 e_inf:{dx:'Nhiễm trùng màng phổi (phức tạp/mủ)',next:'Dẫn lưu ống nhỏ dưới siêu âm',tx:'Amoxicillin-clavulanat (cộng đồng) hoặc piperacillin-tazobactam/meropenem (bệnh viện)',re:'24–72 giờ',esc:'Ổ dịch tồn lưu → tPA/DNase hoặc phẫu thuật',sec:7,drugs:['pl_augm','pl_piptazo','pl_alte','pl_dnase']},
 e_exu:{dx:'Dịch tiết không nhiễm trùng rõ',next:'Tế bào học, ADA, CT ngực; sinh thiết khi chưa chắc',tx:'Theo nguyên nhân: lao, ác tính, thuyên tắc phổi',re:'Khi có kết quả',esc:'Hô hấp can thiệp',sec:7},
 e_trans2:{dx:'Dịch thấm (Light)',next:'Kiểm tra chênh lệch albumin nếu đang dùng lợi tiểu',tx:'Điều trị nguyên nhân',re:'Theo bệnh nền',esc:'—',sec:6,drugs:['pl_furo']}}},
cases:[
 {title:'Sốt và tràn dịch sau viêm phổi',steps:[
  {h:'Bệnh cảnh',t:'Nam 52 tuổi, viêm phổi thùy dưới trái đã điều trị ceftriaxon + azithromycin 4 ngày, vẫn sốt 38,8 °C. Siêu âm: tràn dịch trái lượng vừa, có vách.',ask:{q:'Bước tiếp?',o:[
   ['Chọc dò dưới siêu âm, đo pH bằng máy khí máu, Gram, cấy',true,'Sốt + tràn dịch: chọc dò sớm.'],
   ['Đổi sang meropenem và chờ thêm 3 ngày',false,'Bỏ sót ổ mủ cần dẫn lưu.']]}},
  {h:'Kết quả',t:'Dịch đục, pH 7,05, LDH 1800 IU/L, Gram âm tính.',ask:{q:'Xử trí?',o:[
   ['Đặt dẫn lưu ống nhỏ dưới siêu âm; đổi sang amoxicillin-clavulanat (phủ kỵ khí)',true,'pH < 7,2 → dẫn lưu; cần phủ kỵ khí.'],
   ['Thêm amikacin',false,'Aminoglycosid thâm nhập kém, bất hoạt trong mủ.']]}}]},
 {title:'Tràn dịch ở người xơ gan',steps:[
  {h:'Bệnh cảnh',t:'Nữ 60 tuổi, xơ gan Child-Pugh B, tràn dịch phải lượng nhiều, khó thở. Chọc dò: dịch thấm, không nhiễm trùng.',ask:{q:'Điều trị?',o:[
   ['Ăn nhạt, spironolacton + furosemid; chọc tháo khi khó thở; tránh đặt dẫn lưu',true,'Hepatic hydrothorax.'],
   ['Đặt dẫn lưu màng phổi lưu để dịch ra liên tục',false,'Biến chứng cao: mất dịch, protein, nhiễm trùng, suy thận.']]}},
  {h:'Tái phát nhiều lần',t:'Cần chọc tháo mỗi tuần.',ask:{q:'Hướng?',o:[
   ['Hội chẩn gan mật: TIPS, đánh giá ghép gan',true,'Điều trị nguyên nhân.'],
   ['Gây dính bằng talc thường quy',false,'Hiệu quả thấp do dịch tái tích lũy nhanh.']]}}]}],
pearls:['Sốt + tràn dịch: chọc dò sớm, đo pH bằng máy khí máu.','pH < 7,2 = cần dẫn lưu.','Chọc tháo ≤ 1,5 L mỗi lần.','Tràn dịch do xơ gan: tránh dẫn lưu màng phổi.','Đang dùng lợi tiểu: dùng chênh lệch albumin > 12 g/L để nhận ra "dịch tiết giả".'],
refs:[['bts_pl23','pH, glucose, RAPID, tPA/DNase (đọc bản tóm tắt chính thức)'],['bts_proc23','BTS 2023 – thủ thuật màng phổi'],['mist2','MIST2 2011 – tPA/DNase'],['light72','Tiêu chuẩn Light 1972'],['vanco20','Vancomycin AUC 2020']],
pending:['Thời gian kháng sinh cho nhiễm trùng màng phổi theo BTS 2023','Điểm từng thành phần RAPID','Ngưỡng ADA theo phòng xét nghiệm tại chỗ']
};
LEC.register('pleff');
})();
