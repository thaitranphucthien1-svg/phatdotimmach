/* ===== BÀI GIẢNG: LOÉT DẠ DÀY – TÁ TRÀNG (mã 'pud') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 pud_panto:G('panto','loét dạ dày – tá tràng không biến chứng','Lành ổ loét; dự phòng khi dùng NSAID/aspirin/chống huyết khối',{start:'40 mg uống 1 lần/ngày trước ăn sáng 30–60 phút',maint:'Loét tá tràng 4 tuần; loét dạ dày 8 tuần (12 tuần nếu lớn); do NSAID 8 tuần',max:'40 mg × 2 lần/ngày (không lành/tái phát, phác đồ H. pylori)',note:'Ưu tiên khi dùng clopidogrel (ít tương tác CYP2C19)',src:['acg_hp24','acg_ugib21']}),
 pud_eso:G('eso','loét dạ dày – tá tràng không biến chứng','Lành ổ loét',{start:'40 mg uống 1 lần/ngày trước ăn sáng',maint:'Thời gian như pantoprazole',src:['acg_hp24']}),
 pud_ome:G('ome','loét dạ dày – tá tràng không biến chứng','Lành ổ loét',{start:'20 mg uống 1 lần/ngày trước ăn sáng',maint:'Thời gian như pantoprazole',note:'Tránh khi dùng clopidogrel',src:['acg_hp24']}),
 pud_esoiv:G('eso','sau cầm máu nội soi ổ loét nguy cơ cao (Forrest Ia, Ib, IIa)','PPI liều cao 72 giờ',{start:'Bolus 80 mg TM, sau đó truyền 8 mg/giờ (hoặc 40 mg TM × 2 lần/ngày)',maint:'Sau 72 giờ: 40 mg uống × 2 lần/ngày đến ngày 14, sau đó 1 lần/ngày',dur:'Loét tá tràng 4 tuần; loét dạ dày 8 tuần',src:['esge26','acg_ugib21']}),
 pud_bis:G('bis','diệt H. pylori trong loét – phác đồ 4 thuốc có bismuth','H. pylori dương tính',{start:'120 mg × 4 lần/ngày (hoặc 240 mg × 2 lần/ngày) – 480 mg/ngày',dur:'14 ngày',src:['acg_hp24','vnage22']}),
 pud_tet:G('tet','diệt H. pylori – phác đồ 4 thuốc có bismuth','Phối hợp bismuth + PPI + metronidazol',{start:'500 mg × 4 lần/ngày (2 g/ngày)',dur:'14 ngày',src:['acg_hp24']}),
 pud_met:G('met','diệt H. pylori – phác đồ 4 thuốc có bismuth','Phối hợp bismuth + PPI + tetracyclin',{start:'500 mg × 3–4 lần/ngày (1,5–2 g/ngày)',dur:'14 ngày',src:['acg_hp24']}),
 pud_celecox:G('celecox','bắt buộc dùng thuốc chống viêm ở người có tiền sử loét','Thay NSAID không chọn lọc, luôn kèm PPI; tránh nếu bệnh tim mạch',{src:['lanza09']}),
 pud_miso:G('miso','dự phòng loét do NSAID khi không dùng được PPI','Thay PPI',{ci:'Có thai (gây sảy thai) – chống chỉ định tuyệt đối',src:['lanza09']}),
 pud_para:G('para','giảm đau thay NSAID ở người loét','Thay NSAID',{src:['lanza09']})
});
LEC.pud={title:'Loét dạ dày – tá tràng',upd:'22/12/2026',
quick:{
 alarm:['Nôn máu, phân đen, ngất (xuất huyết)','Đau bụng dữ dội đột ngột, bụng cứng (thủng)','Nôn thức ăn cũ, sụt cân (hẹp môn vị)','Sụt cân, thiếu máu, nuốt khó, khối u (nghi ác tính)'],
 now:['Xuất huyết: xử trí theo bài Xuất huyết tiêu hóa (ABC, truyền máu hạn chế, nội soi ≤ 24 giờ)','Nghi thủng: nhịn ăn, sonde dạ dày, CT bụng, kháng sinh, hội chẩn ngoại khoa cấp cứu','Hỏi kỹ NSAID/aspirin (kể cả không kê đơn, thuốc nam), chống đông','Xét nghiệm H. pylori cho MỌI ổ loét'],
 labs:['Công thức máu, ure, creatinin, INR (khi xuất huyết)','H. pylori: sinh thiết/urease nhanh khi nội soi, hoặc test hơi thở/kháng nguyên phân','CT bụng khi nghi thủng','Gastrin khi loét nhiều ổ/tái phát/vị trí bất thường'],
 tx:['PPI liều chuẩn: '+d('pud_panto','pantoprazole 40 mg')+'/'+d('pud_eso','esomeprazole 40 mg')+'/'+d('pud_ome','omeprazole 20 mg')+' – tá tràng 4 tuần, dạ dày 8 tuần','H. pylori dương tính: diệt trừ (4 thuốc có bismuth 14 ngày) – mở tab H. pylori','Ngừng NSAID; giảm đau '+d('pud_para','paracetamol'),'Sau cầm máu nội soi nguy cơ cao: '+d('pud_esoiv','PPI liều cao 72 giờ')],
 avoid:['Không xét nghiệm H. pylori/không kiểm tra diệt trừ','Bỏ quên nội soi kiểm tra ổ loét dạ dày (bỏ sót ung thư)','Tiếp tục NSAID không cần thiết; phối hợp 2 NSAID','Omeprazole/esomeprazole với clopidogrel','Misoprostol ở phụ nữ có thai'],
 call:['Ngoại khoa: thủng, hẹp môn vị không đáp ứng, chảy máu thất bại nội soi + nút mạch','Tiêu hóa: loét kháng trị, nghi Zollinger-Ellison'],
 icu:['Sốc mất máu','Thủng có sốc nhiễm khuẩn']},
s:{
1:H.h('Định nghĩa')+s('acg_hp24')+H.p('Mất niêm mạc dạ dày/tá tràng sâu qua lớp cơ niêm (thường ≥ 5 mm); trợt là tổn thương nông hơn.')+H.h('Nguyên nhân')+H.tb(['Nguyên nhân','Đặc điểm','Xử trí'],[
  ['H. pylori','Nguyên nhân hàng đầu; tái phát cao nếu không diệt','Diệt trừ + kiểm tra sau ≥ 4 tuần'],
  ['NSAID/aspirin','Kể cả liều thấp, thuốc không kê đơn','Ngừng; nếu bắt buộc: PPI kèm theo'],
  ['Không H. pylori, không NSAID','Ít gặp: Zollinger-Ellison, Crohn, CMV, ung thư, thiếu máu cục bộ, stress','Tìm nguyên nhân đặc biệt'],
  ['Loét do stress','Hồi sức, thở máy, sốc','Dự phòng chọn lọc (xem bài Viêm dạ dày)']])+
 H.h('Khi nào nghĩ đến')+H.ul(['Đau thượng vị: tá tràng đỡ khi ăn, đau đêm; dạ dày đau sau ăn','Khó tiêu, buồn nôn','Biểu hiện đầu tiên là biến chứng (đặc biệt người cao tuổi dùng NSAID)']),
2:H.h('Tiếp cận')+H.ol(['Có biến chứng (xuất huyết, thủng, hẹp)?','Có dấu hiệu báo động → nội soi sớm','Nguyên nhân: H. pylori? NSAID?','Điều trị lành loét + nguyên nhân','Theo dõi: kiểm tra diệt trừ, nội soi lại loét dạ dày'])+
 H.tb(['Tình trạng','Biểu hiện','Hướng'],[
  ['Không ổn định','Xuất huyết có sốc; thủng','Hồi sức – bài Xuất huyết tiêu hóa; ngoại khoa'],
  ['Ổn định – có báo động','Thiếu máu, sụt cân, nuốt khó, nôn kéo dài','Nội soi sớm + sinh thiết'],
  ['Ổn định – không báo động','Khó tiêu, đau thượng vị','Test H. pylori không xâm lấn và điều trị; nội soi theo tuổi/nguy cơ']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Chẩn đoán</b>','','','',''],
  ['Nội soi dạ dày – tá tràng','Dấu báo động, biến chứng, tuổi cao','Kích thước, vị trí, Forrest (nếu chảy máu)','Chẩn đoán xác định','Loét dạ dày: sinh thiết bờ ổ loét loại trừ ác tính'],
  ['H. pylori – urease nhanh/mô bệnh học (khi nội soi)','Mọi ổ loét','Dương/âm','Nguyên nhân','Xuất huyết/đang dùng PPI → âm tính giả: xét nghiệm lại'],
  ['Test hơi thở urê / kháng nguyên phân','Không nội soi; kiểm tra diệt trừ','—','Không xâm lấn','Ngừng PPI ≥ 2 tuần, kháng sinh/bismuth ≥ 4 tuần trước test'],
  ['<b>Biến chứng</b>','','','',''],
  ['Công thức máu, ure, INR','Xuất huyết','—','Mức độ','Bài Xuất huyết tiêu hóa'],
  ['CT bụng (hoặc X-quang đứng)','Nghi thủng','Hơi tự do','Thủng','Ngoại khoa'],
  ['Điện giải, khí máu','Nôn kéo dài (hẹp môn vị)','Hạ K, hạ Cl, kiềm chuyển hóa','Hẹp môn vị','Bù dịch, K, Cl'],
  ['<b>Nguyên nhân hiếm</b>','','','',''],
  ['Gastrin huyết thanh (ngừng PPI theo chuyên khoa)','Loét nhiều ổ/tái phát/ở xa, tiêu chảy','Tăng cao','Zollinger-Ellison','Chuyên khoa'],
  ['<b>Theo dõi</b>','','','',''],
  ['Nội soi lại','Loét dạ dày','Sau 6–12 tuần','Xác nhận lành, loại trừ ung thư','Sinh thiết nếu không lành'],
  ['Kiểm tra diệt trừ H. pylori','Sau điều trị','≥ 4 tuần sau kháng sinh','Bắt buộc','Thất bại → phác đồ cứu vãn']]),
4:H.h('Chẩn đoán')+H.p('Xác định bằng nội soi. Không có nội soi: chẩn đoán lâm sàng khó tiêu, test H. pylori và điều trị thử.')+H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Phân biệt','Xét nghiệm'],[
  ['Khó tiêu chức năng','Nội soi bình thường','Nội soi'],['Trào ngược dạ dày thực quản','Ợ nóng, ợ trớ trội','Nội soi, đáp ứng PPI'],['Ung thư dạ dày','Sụt cân, thiếu máu, ổ loét bờ không đều','Sinh thiết'],['Bệnh đường mật/tụy','Đau hạ sườn phải, lan lưng','Siêu âm, lipase'],['Hội chứng vành cấp','Đau thượng vị ở người nguy cơ tim mạch','Điện tim, troponin']]),
5:H.tb(['Yếu tố','Ý nghĩa'],[['Kích thước > 2 cm, loét dạ dày khổng lồ','Lành chậm, nguy cơ biến chứng'],['NSAID + tuổi cao + chống huyết khối','Nguy cơ xuất huyết cao'],['Forrest Ia/Ib/IIa','Nguy cơ chảy lại cao'],['GBS '+H.c('gbs','Tính'),'Phân tầng xuất huyết']])+
 H.h('Nguy cơ loét do NSAID (để chọn dự phòng)')+H.tb(['Mức','Tiêu chí (Lanza 2009)','Gợi ý'],[
  ['Cao','Tiền sử loét biến chứng, hoặc > 2 yếu tố nguy cơ','Tránh NSAID; nếu bắt buộc: '+d('pud_celecox','celecoxib')+' + PPI'],
  ['Trung bình','1–2 yếu tố: > 65 tuổi, NSAID liều cao, tiền sử loét không biến chứng, dùng aspirin/corticoid/chống đông','NSAID + PPI (hoặc misoprostol)'],
  ['Thấp','Không yếu tố','NSAID đơn thuần']])+s('lanza09')+H.p('Kèm nguy cơ tim mạch: tránh NSAID; nếu bắt buộc: naproxen + PPI.'),
6:H.h('Loét không biến chứng')+H.ol(['Ngừng NSAID; giảm đau '+d('pud_para','paracetamol'),'PPI liều chuẩn 1 lần/ngày trước ăn sáng: '+d('pud_panto','pantoprazole 40 mg')+' / '+d('pud_eso','esomeprazole 40 mg')+' / '+d('pud_ome','omeprazole 20 mg'),'Thời gian: tá tràng 4 tuần; dạ dày 8 tuần (12 tuần nếu lớn); do NSAID 8 tuần','H. pylori dương tính: diệt trừ ('+d('pud_bis','bismuth')+' + '+d('pud_tet','tetracyclin')+' + '+d('pud_met','metronidazol')+' + PPI 2 lần/ngày × 14 ngày), sau đó PPI 1 lần/ngày đủ thời gian'])+s('acg_hp24')+H.p('Chọn phác đồ H. pylori theo từng bệnh nhân (dị ứng, thất bại trước, suy thận): bài Nhiễm H. pylori, tab CHỌN PHÁC ĐỒ THEO BỆNH NHÂN.'),
7:H.h('A. Xuất huyết do loét')+H.tb(['Forrest','Xử trí nội soi','Thuốc sau nội soi'],[
  ['Ia/Ib','Cầm máu phối hợp (adrenalin + phương pháp thứ hai) hoặc kẹp OTS; bột cầm máu chỉ cứu vãn',d('pud_esoiv','PPI liều cao 72 giờ')+' → uống 2 lần/ngày đến ngày 14'],
  ['IIa','Nhiệt/cơ học/xơ hóa; adrenalin không đơn độc','Như trên'],
  ['IIb','Cân nhắc lấy cục máu đông và điều trị tổn thương bên dưới','PPI liều cao 72 giờ nếu không lấy được'],
  ['IIc/III','Không cầm máu nội soi','PPI uống, ăn sớm, ra viện sớm']])+s('esge26')+H.p('Không soi lại thường quy; chảy máu tái phát → nội soi lại (cân nhắc OTS) → nút mạch → phẫu thuật.')+
 H.h('B. Thủng')+s('acg_ugib21')+H.ul(['Nhịn ăn, sonde dạ dày, bù dịch, PPI TM, kháng sinh phổ rộng theo phác đồ nhiễm khuẩn ổ bụng','Hội chẩn ngoại khoa cấp cứu','Xét nghiệm H. pylori sau'])+
 H.h('C. Hẹp môn vị')+H.ul(['Sonde giải áp, bù dịch, K, Cl; PPI TM','Nội soi + sinh thiết loại trừ ác tính','Nong bóng hoặc phẫu thuật'])+
 H.h('D. Phải tiếp tục NSAID/aspirin/chống huyết khối')+H.ul(['PPI suốt thời gian dùng thuốc nguy cơ (ưu tiên pantoprazole khi dùng clopidogrel)','Không dùng được PPI: '+d('pud_miso','misoprostol')+' (chống chỉ định khi có thai)','Aspirin dự phòng thứ phát: không tự ngừng'])+
 H.h('E. Loét H. pylori âm tính, không NSAID')+H.ul(['Xét nghiệm lại H. pylori (âm tính giả khi xuất huyết/PPI)','Hỏi lại NSAID ẩn','Gastrin; loại trừ ác tính, Crohn, CMV'])+
 H.h('F. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','Ngưỡng nội soi và nhập viện thấp; tránh NSAID'],
  ['Suy tim','Tránh NSAID (giữ muối nước)'],
  ['Bệnh thận mạn','Tránh sucralfat kéo dài (nhôm), celecoxib khi CrCl < 30; tetracyclin/bismuth tránh khi CrCl < 30'],
  ['Xơ gan','Loét kèm giãn TM – xử trí cả hai'],
  ['ĐTĐ','Triệu chứng không điển hình'],
  ['Có thai','PPI dùng được khi có chỉ định; misoprostol chống chỉ định; hoãn diệt H. pylori'],
  ['Đa thuốc','Clopidogrel → pantoprazole']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh loét.')+H.tb(['Nhóm','Thuốc'],[['PPI uống',d('pud_panto')+' · '+d('pud_eso')+' · '+d('pud_ome')],['PPI liều cao sau cầm máu',d('pud_esoiv')],['Diệt H. pylori',d('pud_bis')+' · '+d('pud_tet')+' · '+d('pud_met')],['NSAID/giảm đau',d('pud_celecox')+' · '+d('pud_miso')+' · '+d('pud_para')]])+H.p('Tốc độ PPI truyền: '+H.c('ppiinf','Công cụ')),
9:s('acg_ugib21')+H.tb(['Tình huống','Định nghĩa','Hướng'],[
  ['Loét không lành','Không lành sau 8–12 tuần điều trị đủ','Kiểm tra tuân thủ, NSAID ẩn, hút thuốc, H. pylori lại; PPI 2 lần/ngày 8–12 tuần; sinh thiết lại'],
  ['Tái phát','Loét mới sau khi lành','H. pylori chưa diệt/tái nhiễm, NSAID; Zollinger-Ellison, Crohn, CMV'],
  ['Kháng trị','Không lành sau 12 tuần PPI liều cao','Chuyên khoa; loại trừ ác tính']]),
10:s('acg_hp24')+H.tb(['Nội dung','Khi nào'],[['Loét tá tràng','Tái khám 4 tuần'],['Loét dạ dày','Nội soi lại 8–12 tuần'],['Kiểm tra diệt H. pylori','≥ 4 tuần sau kháng sinh, ngừng PPI ≥ 2 tuần'],['Sau xuất huyết','1–2 tuần: Hb']])+H.h('Quay lại ngay khi')+H.ul(['Nôn máu, phân đen','Đau bụng dữ dội','Nôn kéo dài']),
13:''},
treeIntro:H.p('Sơ đồ xử trí loét dạ dày – tá tràng.'),
tree:{start:'q1',n:{
 q1:{short:'Biến chứng',q:'Có xuất huyết, thủng hoặc hẹp môn vị?',y:'e_comp',n:'q2'},
 q2:{short:'Báo động',q:'Có dấu hiệu báo động (sụt cân, thiếu máu, nuốt khó, nôn kéo dài, tuổi cao, tiền sử gia đình ung thư dạ dày)?',y:'e_endo',n:'q3',u:'e_endo'},
 q3:{short:'H. pylori',q:'H. pylori dương tính?',y:'e_hp',n:'q4',u:'e_test'},
 q4:{short:'NSAID',q:'Đang dùng NSAID/aspirin?',y:'e_nsaid',n:'e_other'},
 e_comp:{dx:'Loét có biến chứng',next:'Xuất huyết → bài Xuất huyết tiêu hóa; thủng → CT + ngoại khoa; hẹp → sonde giải áp + nội soi',tx:'PPI TM; hồi sức',re:'Theo biến chứng',esc:'Sốc, thủng → hồi sức/ngoại khoa',sec:7,drugs:['pud_esoiv']},
 e_endo:{dx:'Cần nội soi sớm',next:'Nội soi + sinh thiết; H. pylori qua sinh thiết',tx:'PPI sau khi lấy mẫu',re:'Theo kết quả',esc:'Ác tính → ung bướu',sec:3},
 e_test:{dx:'Chưa xét nghiệm H. pylori',next:'Test hơi thở/kháng nguyên phân hoặc sinh thiết',tx:'—',re:'—',esc:'—',sec:3},
 e_hp:{dx:'Loét do H. pylori',next:'Chọn phác đồ diệt trừ',tx:'4 thuốc có bismuth 14 ngày rồi PPI đủ thời gian; kiểm tra diệt trừ ≥ 4 tuần',re:'Kiểm tra diệt trừ',esc:'Thất bại → phác đồ cứu vãn',sec:6,drugs:['pud_bis','pud_tet','pud_met','pud_panto']},
 e_nsaid:{dx:'Loét do NSAID/aspirin',next:'Đánh giá có thể ngừng NSAID',tx:'Ngừng NSAID + PPI 8 tuần; bắt buộc tiếp tục: PPI kéo dài ± celecoxib',re:'Tái khám 4–8 tuần',esc:'Biến chứng',sec:7,drugs:['pud_panto','pud_celecox','pud_para']},
 e_other:{dx:'Loét không H. pylori, không NSAID',next:'Xét nghiệm lại H. pylori, NSAID ẩn, gastrin, sinh thiết',tx:'PPI',re:'Nội soi lại',esc:'Chuyên khoa',sec:7}}},
cases:[
 {title:'Loét tá tràng do H. pylori + dùng NSAID',steps:[
  {h:'Bệnh cảnh',t:'Nam 45 tuổi, đau thượng vị về đêm 1 tháng, dùng ibuprofen vì đau lưng. Nội soi: loét hành tá tràng 8 mm, đáy sạch; urease nhanh dương tính.',ask:{q:'Điều trị?',o:[
   ['Ngừng ibuprofen; 4 thuốc có bismuth 14 ngày, sau đó PPI 1 lần/ngày đến đủ 4–8 tuần; kiểm tra diệt trừ',true,'Cả hai nguyên nhân cần xử lý.'],
   ['Chỉ PPI 4 tuần',false,'Không diệt H. pylori → tái phát cao.'],
   ['Phác đồ 3 thuốc có clarithromycin theo kinh nghiệm',false,'Kháng clarithromycin cao tại Việt Nam.']]}},
  {h:'Kiểm tra',t:'',ask:{q:'Khi nào kiểm tra diệt trừ?',o:[
   ['≥ 4 tuần sau kháng sinh, đã ngừng PPI ≥ 2 tuần, bằng test hơi thở/kháng nguyên phân',true,'Tránh âm tính giả.'],
   ['Huyết thanh học sau 2 tuần',false,'Huyết thanh còn dương nhiều tháng.']]}}]},
 {title:'Loét dạ dày lớn ở người cao tuổi dùng aspirin',steps:[
  {h:'Bệnh cảnh',t:'Nữ 76 tuổi, nhồi máu cơ tim cũ (aspirin), thiếu máu thiếu sắt, sụt 4 kg. Nội soi: loét bờ cong nhỏ 2,5 cm.',ask:{q:'Bước quan trọng?',o:[
   ['Sinh thiết nhiều mảnh bờ ổ loét; nội soi lại 8–12 tuần',true,'Loét dạ dày lớn + sụt cân → loại trừ ung thư.'],
   ['Chỉ điều trị PPI, không cần nội soi lại',false,'Bỏ sót ác tính.']]}},
  {h:'Aspirin',t:'',ask:{q:'Aspirin?',o:[
   ['Tiếp tục (dự phòng thứ phát) kèm PPI kéo dài',true,'Lợi ích tim mạch vượt nguy cơ khi có PPI.'],
   ['Ngừng vĩnh viễn',false,'Tăng nguy cơ biến cố tim mạch.']]}}]}],
pearls:['Mọi ổ loét đều cần xét nghiệm H. pylori và kiểm tra diệt trừ.','Loét dạ dày: luôn nghĩ đến ung thư – sinh thiết và nội soi lại.','Âm tính giả H. pylori khi đang chảy máu hoặc dùng PPI.','Clopidogrel → chọn pantoprazole.','Hỏi NSAID "ẩn": thuốc không kê đơn, thuốc nam, thuốc cảm.'],
refs:[['acg_hp24','H. pylori, liều PPI'],['esge26','Xử trí loét chảy máu qua nội soi'],['acg_ugib21','Xuất huyết do loét'],['lanza09','Dự phòng loét do NSAID'],['vnage22','H. pylori Việt Nam']],
pending:['Kháng sinh nhiễm khuẩn ổ bụng khi thủng – theo phác đồ đơn vị']
};
LEC.register('pud');
})();
