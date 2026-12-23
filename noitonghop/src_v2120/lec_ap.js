/* ===== BÀI GIẢNG: VIÊM TỤY CẤP NGƯỜI LỚN (mã 'ap') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d;
Object.assign(LECD,{
 ap_lr:{dr:'lr',ctx:'Bối cảnh: hồi sức dịch trong viêm tụy cấp (ACG 2024, IAP 2025)',cls:'Dịch tinh thể cân bằng',form:'Chai 500 mL',str:'Ringer lactat',ind:'Viêm tụy cấp – dịch tinh thể ưu tiên Ringer lactat',ci:'Quá tải dịch; thận trọng suy tim, bệnh thận mạn, tăng K nặng, tăng calci (Ringer lactat chứa calci – không pha chung ceftriaxone)',start:'Chỉ khi giảm thể tích/tụt HA: bolus 10 mL/kg (≈ 2 giờ)',load:'10 mL/kg nếu giảm thể tích; KHÔNG bolus nếu thể tích bình thường',maint:'1,5 mL/kg/giờ (mức "vừa phải")',max:'Tránh hồi sức mạnh (bolus 20 mL/kg + 3 mL/kg/giờ) – tăng quá tải dịch mà không cải thiện kết cục (WATERFALL)',route:'Truyền TM',interval:'Liên tục',dur:'Đánh giá lại trong 6 giờ đầu và liên tục trong 24–48 giờ; giảm/ngừng khi uống được và hết giảm thể tích',rate:'Ví dụ 60 kg: 90 mL/giờ',renal:'Bệnh thận mạn/thiểu niệu: bolus nhỏ hơn, đánh giá lại thường xuyên hơn; K trong Ringer lactat 4 mmol/L',hep:'—',ae:'Quá tải dịch, phù phổi, tăng áp lực ổ bụng',lab:'Mạch, HA, nước tiểu (đích > 0,5 mL/kg/giờ), SpO₂, ran phổi, hematocrit, ure/BUN, creatinin',reduce:'Dấu quá tải (khó thở, SpO₂ giảm, ran, tràn dịch màng phổi tăng), áp lực ổ bụng tăng',stop:'Hết giảm thể tích và uống được',wt:'Cân nặng thực tế (theo thử nghiệm WATERFALL); béo phì: chờ thẩm định',note:'Suy tim/bệnh thận mạn: dịch theo mục tiêu từng bước, đánh giá trước và sau MỖI lần tăng dịch',src:['acg_ap24','iap25','waterfall']},
 ap_para:{dr:'para',ctx:'Bối cảnh: giảm đau đa mô thức trong viêm tụy cấp',ind:'Nền tảng giảm đau; phối hợp opioid khi đau vừa–nặng',wt:'< 50 kg: theo mg/kg (xem liều)',src:['iap25']},
 ap_fent:{dr:'fent',ctx:'Bối cảnh: đau nặng trong viêm tụy cấp – lựa chọn khi suy thận',ind:'Đau nặng; an toàn hơn morphin khi CrCl thấp',wt:'Chuẩn độ theo đáp ứng',src:['iap25']},
 ap_morph:{dr:'morph',ctx:'Bối cảnh: đau nặng trong viêm tụy cấp (chức năng thận bình thường)',ind:'Đau nặng – opioid dùng được trong viêm tụy cấp',wt:'Chuẩn độ theo đáp ứng',src:['iap25']},
 ap_mero:{dr:'mero',ctx:'Bối cảnh: nghi/xác định NHIỄM TRÙNG hoại tử tụy – KHÔNG dùng dự phòng',ind:'Nhiễm trùng hoại tử tụy (khí trong ổ hoại tử, xấu đi sau 7–10 ngày) hoặc nhiễm trùng ngoài tụy đã xác định. Chọn theo dịch tễ kháng thuốc tại chỗ; carbapenem dành cho nghi vi khuẩn đa kháng',wt:'Liều cố định; chỉnh theo CrCl',src:['acg_ap24','iap25']},
 ap_cipro:{dr:'cipro',ctx:'Bối cảnh: nhiễm trùng hoại tử tụy – phối hợp metronidazol (thay carbapenem khi phù hợp)',ind:'Phối hợp metronidazol; kháng sinh thấm tốt vào mô tụy',wt:'Liều cố định; chỉnh theo CrCl',src:['acg_ap24']},
 ap_met:{dr:'met',ctx:'Bối cảnh: nhiễm trùng hoại tử tụy – phối hợp quinolon',ind:'Phủ kỵ khí khi phối hợp quinolon/cephalosporin',start:'500 mg TM mỗi 8 giờ',wt:'Liều cố định',src:['acg_ap24']},
 ap_indo:{n:'Indomethacin đặt trực tràng',ctx:'Bối cảnh: dự phòng viêm tụy sau ERCP',cls:'NSAID',form:'Viên đặt trực tràng 50 mg, 100 mg',ind:'Mọi người làm ERCP nếu không chống chỉ định, nhất là nguy cơ cao (ACG 2024, IAP 2025)',ci:'Suy thận, xuất huyết tiêu hóa, dị ứng NSAID, 3 tháng cuối thai kỳ',start:'100 mg đặt trực tràng, 1 liều duy nhất',route:'Đặt trực tràng',interval:'Một lần',dur:'Trong vòng 30 phút trước ERCP',ae:'Chảy máu, AKI',wt:'Liều cố định',note:'IAP 2025: diclofenac đặt trực tràng là lựa chọn tương đương; kèm Ringer lactat quanh thủ thuật',src:['acg_ap24','iap25']},
 ap_ins:{n:'Insulin truyền TM (viêm tụy do tăng triglycerid)',ctx:'Bối cảnh: viêm tụy cấp do tăng triglycerid nặng – tại hồi sức hoặc nơi theo dõi sát',cls:'Insulin',form:'Insulin thường 100 đơn vị/mL',ind:'IAP 2025: khuyến cáo khi có ĐTĐ; cân nhắc khi không ĐTĐ',ci:'Hạ đường huyết; K < 3,5 mmol/L (bù trước)',start:'0,1 đơn vị/kg/giờ (các nghiên cứu dùng 0,1–0,3)',maint:'Kèm glucose TM giữ đường huyết 8,3–11,1 mmol/L (150–200 mg/dL)',max:'0,3 đơn vị/kg/giờ',route:'Bơm tiêm điện TM',interval:'Liên tục',dur:'Đến khi triglycerid < 5,6 mmol/L (500 mg/dL)',ae:'Hạ đường huyết, hạ K',lab:'Glucose mỗi giờ, K mỗi 4–6 giờ, triglycerid hằng ngày',stop:'Hạ đường huyết, triglycerid đạt đích',wt:'Cân nặng thực tế',note:'Liều lấy từ NGHIÊN CỨU, không phải hướng dẫn: IAP 2025 không nêu liều. Một nghiên cứu so sánh cho thấy nhịn ăn và truyền dịch hạ triglycerid nhanh tương đương → không bắt buộc ở người không ĐTĐ',src:['iap25','htgp_ins']},
});
const FW='<div class="lfluidwarn">'+H.box('dang','<b>Cảnh báo dịch ở suy tim và bệnh thận mạn:</b> không áp dụng máy móc bolus 10 mL/kg + 1,5 mL/kg/giờ. Chỉ bolus khi có bằng chứng giảm thể tích; dùng thể tích nhỏ hơn, đánh giá lại sau mỗi bước (khó thở, SpO₂, ran phổi, TM cổ, siêu âm phổi/TM chủ dưới, nước tiểu, cân nặng). Có dấu quá tải → giảm/ngừng dịch, cân nhắc lợi tiểu và hội chẩn hồi sức. Người cao tuổi, bệnh thận mạn có thiểu niệu, suy tim EF giảm dễ phù phổi.')+'</div>';
LEC.FW_AP=FW;
LEC.ap={title:'Viêm tụy cấp người lớn',upd:'23/12/2026',
quick:{
 alarm:['Tụt HA/sốc, nước tiểu < 0,5 mL/kg/giờ','Khó thở, SpO₂ giảm, PaO₂/FiO₂ ≤ 300 (suy hô hấp)','Creatinin ≥ 170 µmol/L hoặc tăng nhanh (suy thận)','Sốt + vàng da + đau hạ sườn phải (viêm đường mật)','SIRS kéo dài > 48 giờ; ure/BUN tăng trong 24 giờ đầu; hematocrit tăng','Bụng căng, áp lực ổ bụng tăng; xuất huyết tiêu hóa'],
 now:['Xác nhận chẩn đoán (2/3 tiêu chuẩn)','Đánh giá thể tích và đáp ứng dịch – NHẤT LÀ khi có suy tim, bệnh thận mạn, cao tuổi','Ringer lactat theo mục tiêu ('+d('ap_lr','liều')+'); đánh giá lại trong 6 giờ đầu','Giảm đau đủ ('+d('ap_para','paracetamol')+' + '+d('ap_fent','opioid')+')','Siêu âm bụng tìm sỏi mật; triglycerid, calci; rà soát thuốc, rượu'],
 labs:['Lipase (ưu tiên) hoặc amylase > 3 lần giới hạn trên','Công thức máu, hematocrit, ure/BUN, creatinin, điện giải, glucose, calci','Bilirubin, ALT/AST, phosphatase kiềm (ALT > 150 U/L gợi ý sỏi mật)','Triglycerid','Khí máu/SpO₂, lactat khi nặng; CRP (48 giờ)'],
 tx:['Dịch vừa phải: chỉ bolus 10 mL/kg khi giảm thể tích, sau đó 1,5 mL/kg/giờ','Cho ăn đường miệng sớm (24–48 giờ) khi đỡ đau ở thể nhẹ','KHÔNG kháng sinh dự phòng','ERCP trong 24 giờ chỉ khi có viêm đường mật'],
 avoid:['Truyền dịch mạnh/không đánh giá lại → quá tải, phù phổi (đặc biệt suy tim, bệnh thận mạn)','Kháng sinh dự phòng trong viêm tụy hoại tử vô khuẩn','Chụp CT ngay lúc nhập viện khi chẩn đoán đã rõ (chưa đánh giá được hoại tử)','ERCP sớm khi không có viêm đường mật/tắc mật','Nhịn ăn kéo dài; nuôi ăn TM khi đường ruột dùng được','Can thiệp hoại tử sớm (< 4 tuần) khi chưa có vỏ bao'],
 call:['Ngoại – tiêu hóa can thiệp: viêm đường mật (ERCP), hoại tử nhiễm trùng, ổ dịch có triệu chứng','Hồi sức: suy cơ quan','Ngoại khoa: cắt túi mật cùng đợt (thể nhẹ do sỏi)'],
 icu:['Suy cơ quan kéo dài (Marshall ≥ 2) hoặc nhiều cơ quan','Sốc, suy hô hấp cần thông khí','Hội chứng chèn ép khoang bụng','SIRS kéo dài + bệnh nền nặng (cao tuổi, suy tim, bệnh thận mạn) – theo dõi sát']},
s:{
1:H.h('Khi nào nghĩ đến')+H.ul(['Đau thượng vị cấp, liên tục, lan sau lưng, kèm buồn nôn/nôn','Sau bữa ăn nhiều mỡ/uống rượu; tiền sử sỏi mật','Đau bụng kèm tăng lipase/amylase; hoặc phát hiện trên CT','Người cao tuổi: có thể đau ít, biểu hiện lú lẫn/sốc'])+
 H.h('Nguyên nhân')+H.tb(['Nguyên nhân','Gợi ý','Xét nghiệm'],[
  ['Sỏi mật (thường gặp nhất)','ALT > 150 U/L, sỏi túi mật trên siêu âm','Siêu âm bụng lúc nhập viện'],
  ['Rượu','Uống nhiều kéo dài','Tiền sử; không chẩn đoán chỉ dựa vào tiền sử uống rượu'],
  ['Tăng triglycerid','Triglycerid > 1.000 mg/dL (≈ 11,3 mmol/L); ĐTĐ kiểm soát kém, có thai','Triglycerid sớm (giảm nhanh khi nhịn ăn)'],
  ['Tăng calci','Cường cận giáp, ung thư','Calci'],
  ['Thuốc, sau ERCP, chấn thương','Azathioprin, valproat, estrogen…','Tiền sử'],
  ['U (≥ 40 tuổi không rõ nguyên nhân), tự miễn, di truyền','Viêm tụy tái phát không rõ nguyên nhân','EUS/MRI theo chuyên khoa']])+s('acg_ap24'),
2:H.h('Tiếp cận')+H.ol(['Đường thở – thở – tuần hoàn','Chẩn đoán xác định (2/3)','Đánh giá thể tích và bệnh nền (suy tim, bệnh thận mạn, cao tuổi) TRƯỚC khi quyết định tốc độ dịch','Phân tầng nặng và nguy cơ (SIRS, BISAP, Marshall, hematocrit, ure)','Nguyên nhân: sỏi mật? viêm đường mật?','Giảm đau, dinh dưỡng, theo dõi'])+
 H.tb(['Tình trạng','Biểu hiện','Hướng'],[
  ['Không ổn định','Sốc, suy hô hấp, suy thận, viêm đường mật nặng','Hồi sức; dịch theo mục tiêu; vận mạch nếu cần; ERCP trong 24 giờ nếu viêm đường mật'],
  ['Ổn định – nguy cơ cao','SIRS, BISAP ≥ 3, cao tuổi + bệnh nền, hematocrit/ure tăng','Theo dõi sát (giám sát mỗi 4–6 giờ), có thể cần đơn vị theo dõi tích cực'],
  ['Ổn định – nguy cơ thấp','Không SIRS, không suy cơ quan','Khoa nội; dịch vừa phải; ăn sớm']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Ban đầu</b>','','','',''],
  ['Lipase','Mọi bệnh nhân nghi ngờ','> 3 lần giới hạn trên','Đặc hiệu và kéo dài hơn amylase','Mức tăng KHÔNG tương quan độ nặng; không cần đo lặp để theo dõi'],
  ['Amylase','Khi không có lipase','> 3 lần giới hạn trên','Giảm nhanh; có thể bình thường ở viêm tụy do rượu/triglycerid','—'],
  ['Hematocrit, ure/BUN, creatinin','Mọi bệnh nhân; lặp ở 12–24 giờ','Hematocrit > 44%; ure tăng trong 24 giờ đầu','Cô đặc máu → nguy cơ nặng','Dịch theo mục tiêu, đánh giá lại'],
  ['Công thức máu, CRP','Mọi bệnh nhân','CRP > 150 mg/L sau 48 giờ gợi ý nặng','Nguy cơ hoại tử','—'],
  ['Khí máu/SpO₂, lactat','Nặng hoặc khó thở','PaO₂/FiO₂','Suy hô hấp (Marshall)','Oxy, hồi sức'],
  ['<b>Nguyên nhân</b>','','','',''],
  ['ALT, bilirubin, phosphatase kiềm','Mọi bệnh nhân','ALT > 150 U/L (gấp ~3 lần) gợi ý sỏi mật','Viêm tụy do sỏi','Siêu âm; bilirubin tăng + sốt → viêm đường mật'],
  ['Siêu âm bụng','Mọi bệnh nhân lúc nhập viện','Sỏi túi mật, giãn ống mật chủ','Nguyên nhân sỏi','MRCP/EUS nếu nghi sỏi ống mật chủ không có viêm đường mật'],
  ['Triglycerid, calci','Mọi bệnh nhân','TG > 1.000 mg/dL (11,3 mmol/L)','Nguyên nhân chuyển hóa','Điều trị đặc hiệu'],
  ['<b>Mức độ nặng – biến chứng</b>','','','',''],
  ['CT có thuốc cản quang','KHÔNG thường quy lúc vào; khi chẩn đoán không chắc chắn hoặc không cải thiện sau 48–72 giờ','Hoại tử, ổ dịch (đánh giá tốt sau 72–96 giờ) '+H.c('ctsi','Balthazar/CTSI'),'Biến chứng tại chỗ','Thận trọng cản quang ở bệnh thận mạn/AKI'],
  ['MRCP/EUS','Nghi sỏi ống mật chủ, không viêm đường mật','—','Chọn bệnh nhân cần ERCP','Tránh ERCP chẩn đoán'],
  ['Áp lực bàng quang','Bụng căng, thở máy, truyền nhiều dịch','> 20 mmHg + suy cơ quan mới = hội chứng chèn ép khoang bụng','Biến chứng','Giảm dịch, giải áp'],
  ['<b>Theo dõi</b>','','','',''],
  ['Ure/BUN, hematocrit, creatinin, SpO₂, nước tiểu','6–12 giờ trong 24–48 giờ đầu','Xu hướng','Đáp ứng dịch và phát hiện suy cơ quan','Chỉnh dịch']]),
4:H.h('Tiêu chuẩn chẩn đoán (≥ 2/3)')+s('atlanta12')+H.ol(['Đau bụng điển hình của viêm tụy','Lipase (hoặc amylase) > 3 lần giới hạn trên','Hình ảnh điển hình (CT có cản quang, MRI hoặc siêu âm)'])+
 H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Điểm phân biệt','Xét nghiệm'],[
  ['Thủng ổ loét dạ dày – tá tràng','Đau đột ngột dữ dội, bụng cứng như gỗ; lipase có thể tăng nhẹ','X-quang/CT: hơi tự do'],
  ['Thiếu máu mạc treo','Đau không tương xứng khám; rung nhĩ; lactat tăng','CT mạch máu'],
  ['Viêm túi mật/viêm đường mật cấp','Murphy, sốt, vàng da','Siêu âm, bilirubin'],
  ['Nhồi máu cơ tim thành dưới','Đau thượng vị, yếu tố nguy cơ tim mạch','Điện tim, troponin'],
  ['Tắc ruột','Nôn, bí trung đại tiện, bụng chướng','X-quang/CT'],
  ['Phình động mạch chủ bụng vỡ/bóc tách','Tụt HA, khối đập','CT mạch'],
  ['Tăng lipase không do viêm tụy','Suy thận, toan ceton ĐTĐ, bệnh ruột','Lâm sàng không phù hợp; hình ảnh tụy bình thường']]),
5:H.h('Phân loại Atlanta sửa đổi 2012')+s('atlanta12')+H.tb(['Mức độ','Định nghĩa','Tử vong'],[
  ['Nhẹ','Không suy cơ quan, không biến chứng tại chỗ/toàn thân','Rất thấp'],
  ['Trung bình – nặng','Suy cơ quan thoáng qua (< 48 giờ) và/hoặc biến chứng tại chỗ hoặc đợt cấp bệnh nền','Thấp–trung bình'],
  ['Nặng','Suy cơ quan kéo dài (> 48 giờ), một hoặc nhiều cơ quan','Cao']])+
 H.h('Suy cơ quan – Marshall cải biên '+H.c('marshall','Tính Marshall'))+H.p('Suy cơ quan = điểm ≥ 2 ở hô hấp (PaO₂/FiO₂ ≤ 300), thận (creatinin ≥ 170 µmol/L ≈ 1,9 mg/dL) hoặc tim mạch (HA tâm thu < 90 mmHg không đáp ứng dịch).')+
 H.h('Công cụ dự báo sớm')+H.tb(['Công cụ','Cách tính','Ý nghĩa','Hạn chế'],[
  ['SIRS','≥ 2/4: nhiệt > 38 hoặc < 36°C; mạch > 90; nhịp thở > 20 hoặc PaCO₂ < 32; bạch cầu > 12 hoặc < 4 G/L','SIRS kéo dài > 48 giờ → nguy cơ suy cơ quan, tử vong '+H.c('sirs','Tính SIRS'),'Kém đặc hiệu'],
  ['BISAP '+H.c('bisap','Tính BISAP'),'1 điểm mỗi: BUN > 25 mg/dL (ure > 8,9 mmol/L), rối loạn ý thức, SIRS, tuổi > 60, tràn dịch màng phổi – trong 24 giờ đầu','≥ 3: nguy cơ tử vong tăng'+s('bisap08'),'Độ nhạy vừa phải'],
  ['Hematocrit, ure/BUN','Hematocrit > 44%; ure tăng trong 24 giờ','Cô đặc máu, nguy cơ hoại tử','Bị ảnh hưởng bởi dịch truyền'],
  ['CTSI (Balthazar) '+H.c('ctsi','Tính CTSI'),'CT sau 72 giờ','Mức hoại tử','Không dùng sớm']])+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[
  ['Khoa nội/tiêu hóa','Nhẹ, không SIRS'],['Theo dõi tích cực','SIRS, BISAP ≥ 3, cao tuổi + bệnh nền, cần dịch nhiều ở người suy tim/bệnh thận mạn'],['Hồi sức','Suy cơ quan kéo dài/nhiều cơ quan, sốc, suy hô hấp, chèn ép khoang bụng'],['Chuyển tuyến','Cần ERCP, can thiệp hoại tử mà cơ sở không có']]),
6:H.h('0–6 giờ')+H.ul(['Ringer lactat '+d('ap_lr','(liều)')+': bolus 10 mL/kg CHỈ khi giảm thể tích; sau đó 1,5 mL/kg/giờ'+s('acg_ap24')+s('iap25'),'Đánh giá lại trong 6 giờ: mạch, HA, nước tiểu, ure/hematocrit, dấu quá tải','Giảm đau đa mô thức: '+d('ap_para','paracetamol')+' + opioid ('+d('ap_fent','fentanyl')+' khi suy thận; '+d('ap_morph','morphin')+' khi thận bình thường)','Oxy khi SpO₂ thấp'])+FW+
 H.h('6–48 giờ')+H.ul(['Tiếp tục đánh giá lại dịch mỗi 6–12 giờ; giảm dịch khi hết giảm thể tích và uống được','Thể nhẹ: cho ăn đường miệng (chế độ ít mỡ, mềm) trong 24–48 giờ khi đau giảm – không cần chờ lipase về bình thường','Thể nặng: nuôi ăn đường ruột (sonde dạ dày hoặc hỗng tràng) ưu tiên hơn nuôi ăn TM','Viêm đường mật: ERCP trong 24 giờ','Nghi sỏi ống mật chủ không viêm đường mật: MRCP/EUS rồi mới ERCP nếu xác nhận'])+
 H.h('Sau 48–72 giờ')+H.ul(['Không cải thiện → CT có cản quang tìm hoại tử/ổ dịch','Dò tìm nhiễm trùng ngoài tụy (phổi, tiết niệu, catheter)','Lên kế hoạch cắt túi mật (sỏi mật)']),
7:H.h('A. Theo nguyên nhân')+H.tb(['Nguyên nhân','Điều trị đặc hiệu'],[
  ['Sỏi mật – thể nhẹ','Cắt túi mật NỘI SOI trong cùng đợt nằm viện (trước ra viện)'+s('acg_ap24')+s('iap25')],
  ['Sỏi mật – thể nặng/hoại tử','Hoãn cắt túi mật đến khi ổ dịch gần hết/ổn định'],
  ['Sỏi mật + viêm đường mật','ERCP trong 24 giờ; kháng sinh điều trị viêm đường mật'],
  ['Rượu','Tư vấn cai rượu ngay trong đợt nằm viện; dự phòng hội chứng cai'],
  ['Tăng triglycerid','Nhịn ăn, dịch; '+d('ap_ins','insulin truyền TM')+' khi có ĐTĐ (cân nhắc khi không ĐTĐ). Thay huyết tương: chỉ cân nhắc khi suy cơ quan kéo dài kèm triglycerid cao'+s('iap25')+'. Sau đó fenofibrat, giữ triglycerid < 5,6 mmol/L (500 mg/dL), kiểm soát ĐTĐ'],
  ['Sau ERCP','Dự phòng cho mọi người làm ERCP không chống chỉ định: '+d('ap_indo','indomethacin 100 mg đặt trực tràng')+' trong 30 phút trước thủ thuật, kèm Ringer lactat']])+
 H.h('B. Biến chứng tại chỗ – ổ dịch (Atlanta 2012)')+H.tb(['Loại','Thời gian','Hoại tử','Vỏ bao','Xử trí'],[
  ['Ổ dịch quanh tụy cấp (APFC)','< 4 tuần','Không','Không','Theo dõi; đa số tự hết'],
  ['Nang giả tụy','> 4 tuần','Không','Có','Dẫn lưu chỉ khi có triệu chứng/biến chứng'],
  ['Ổ hoại tử cấp (ANC)','< 4 tuần','Có','Không','Không can thiệp sớm nếu vô khuẩn'],
  ['Hoại tử có vỏ bao (WON)','> 4 tuần','Có','Có','Can thiệp khi nhiễm trùng/triệu chứng – dẫn lưu nội soi/qua da theo bậc thang']])+
 H.h('C. Hoại tử nhiễm trùng – tiếp cận bậc thang (step-up)')+H.ol(['Nghi nhiễm trùng: xấu đi sau 7–10 ngày, sốt, khí trong ổ hoại tử trên CT','Kháng sinh thấm tốt vào mô tụy: '+d('ap_mero','carbapenem')+' hoặc '+d('ap_cipro','quinolon')+' + '+d('ap_met','metronidazol')+' (theo dịch tễ kháng thuốc); không cần chọc hút kim nhỏ thường quy','Trì hoãn can thiệp đến khi ổ hoại tử có vỏ bao (~ ≥ 4 tuần) nếu bệnh nhân ổn định'+s('pointer21'),'Can thiệp sớm (< 4 tuần) chỉ khi thất bại kháng sinh và ổ đã có vỏ bao một phần (khuyến cáo có điều kiện)'+s('iap25'),'Bậc 1: dẫn lưu qua da hoặc qua nội soi; Bậc 2: cắt lọc hoại tử nội soi/ít xâm lấn nếu không đáp ứng'])+
 H.box('dang','KHÔNG dùng kháng sinh dự phòng trong viêm tụy nặng hoặc hoại tử vô khuẩn'+s('acg_ap24')+'.')+
 H.h('D. Biến chứng toàn thân')+H.ul(['Suy hô hấp/ARDS: oxy, thông khí; giảm dịch nếu quá tải','AKI: dịch theo mục tiêu, tránh thuốc độc thận/cản quang không cần thiết – xem bài AKI','Hội chứng chèn ép khoang bụng: đo áp lực bàng quang, giảm dịch, giải áp','Huyết khối TM lách/cửa; giả phình mạch (chảy máu) – can thiệp mạch','Tăng đường huyết, hạ calci'])+
 H.h('E. Cá thể hóa – dịch và thuốc')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','Ít đau, dễ lú lẫn; dễ quá tải khi truyền dịch; BISAP tính điểm tuổi > 60'],
  ['Suy tim','Bolus nhỏ hơn, chỉ khi giảm thể tích; đánh giá trước/sau mỗi bước; theo dõi SpO₂, ran, siêu âm phổi; ngừng dịch sớm khi quá tải'],
  ['Bệnh thận mạn','Dịch từng bước, theo dõi nước tiểu/creatinin; K trong Ringer lactat; liều kháng sinh/opioid theo CrCl; ưu tiên fentanyl'],
  ['Xơ gan','Cân nhắc albumin/dịch theo bối cảnh xơ gan; thận trọng quá tải và cổ trướng'],
  ['ĐTĐ','Tăng đường huyết do stress/hoại tử – insulin; SGLT2i/GLP-1 RA: tạm ngừng'],
  ['Có thai','Nguyên nhân sỏi mật/tăng triglycerid; hội chẩn sản; tránh tia X khi có thể'],
  ['Đang lọc máu','Dịch theo đơn vị thận/siêu lọc; liều thuốc theo phương thức lọc']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh viêm tụy cấp.')+H.tb(['Nhóm','Thuốc'],[
  ['Dịch',d('ap_lr')],['Giảm đau',d('ap_para')+' · '+d('ap_fent')+' · '+d('ap_morph')],['Hoại tử nhiễm trùng',d('ap_mero')+' · '+d('ap_cipro')+' · '+d('ap_met')],['Đặc hiệu theo nguyên nhân',d('ap_ins')+' · '+d('ap_indo')]])+FW,
9:H.tb(['Tình huống','Định nghĩa/nhận biết','Hướng'],[
  ['Không cải thiện sau 48–72 giờ','Còn đau, sốt, SIRS, không ăn được','CT có cản quang: hoại tử, ổ dịch, biến chứng mạch máu; tìm nhiễm trùng ngoài tụy'],
  ['Xấu đi sau tuần 1–2','Sốt, suy cơ quan mới','Nghi hoại tử nhiễm trùng → kháng sinh, kế hoạch bậc thang'],
  ['Không dung nạp ăn','Đau tái phát khi ăn','Ăn lại từ từ; nuôi ăn qua sonde'],
  ['Tái phát','Đợt viêm tụy mới','Tìm nguyên nhân: sỏi còn sót (chưa cắt túi mật), rượu, triglycerid, u, tự miễn; EUS/MRCP']]),
10:H.tb(['Nội dung','Khi nào'],[
  ['Dấu sinh tồn, nước tiểu, SpO₂','Mỗi 4–6 giờ trong 48 giờ đầu (dày hơn khi nặng)'],
  ['Ure/BUN, hematocrit, creatinin, điện giải, glucose','12–24 giờ trong 48 giờ đầu'],
  ['CT kiểm tra','Khi lâm sàng thay đổi; không định kỳ thường quy'],
  ['Sau ra viện','Cắt túi mật (nếu chưa), cai rượu, triglycerid, đường huyết (ĐTĐ sau viêm tụy), suy tụy ngoại tiết']])+
 H.h('Ra viện khi')+H.ul(['Đau kiểm soát bằng thuốc uống, ăn được','Không suy cơ quan, không sốt','Đã cắt túi mật (thể nhẹ do sỏi) hoặc có lịch','Đã tư vấn nguyên nhân (rượu, triglycerid)'])+
 H.h('Quay lại ngay khi')+H.ul(['Đau tăng, nôn không ăn được','Sốt, vàng da','Khó thở, tiểu ít, choáng']),
13:''},
treeIntro:H.p('Sơ đồ từ chẩn đoán đến nhánh dịch – nguyên nhân – biến chứng. Không tự phát sinh y lệnh.'),
tree:{start:'q1',n:{
 q1:{short:'Chẩn đoán',q:'Đủ ≥ 2/3 tiêu chuẩn (đau điển hình, lipase/amylase > 3 lần, hình ảnh)?',y:'q2',n:'e_ddx',u:'e_needdx'},
 q2:{short:'Suy cơ quan',q:'Có suy cơ quan (Marshall ≥ 2: PaO₂/FiO₂ ≤ 300, creatinin ≥ 170 µmol/L, HA tâm thu < 90 không đáp ứng dịch) hoặc sốc?',y:'e_icu',n:'q3',u:'e_needmar'},
 q3:{short:'Suy tim/CKD',q:'Bệnh nhân có suy tim, bệnh thận mạn hoặc cao tuổi dễ quá tải?',y:'e_fluidcare',n:'q4'},
 q4:{short:'Viêm đường mật',q:'Có viêm đường mật (sốt, vàng da, đau hạ sườn phải, bilirubin tăng)?',y:'e_chol',n:'q5'},
 q5:{short:'Sỏi mật',q:'Siêu âm có sỏi túi mật/ALT > 150 U/L (nguyên nhân sỏi)?',y:'e_gs',n:'e_other'},
 e_ddx:{dx:'Không đủ tiêu chuẩn viêm tụy cấp',next:'Tìm nguyên nhân đau bụng khác (thủng tạng, thiếu máu mạc treo, nhồi máu cơ tim)',tx:'Theo nguyên nhân',re:'—',esc:'Dấu hiệu bụng ngoại khoa',sec:4},
 e_needdx:{dx:'Chưa đủ dữ kiện chẩn đoán',next:'Lipase; nếu còn nghi ngờ → CT có cản quang (thận trọng ở bệnh thận mạn)',tx:'Giảm đau, dịch theo thể tích',re:'—',esc:'—',sec:3},
 e_icu:{dx:'Viêm tụy cấp có suy cơ quan (ít nhất trung bình – nặng; nặng nếu > 48 giờ)',next:'Hồi sức; khí máu, lactat, áp lực bàng quang; tìm viêm đường mật',tx:'Dịch theo mục tiêu (không truyền mạnh), vận mạch nếu cần, oxy/thông khí; nuôi ăn đường ruột sớm; KHÔNG kháng sinh dự phòng',re:'Mỗi 1–4 giờ',esc:'Đã ở mức cao nhất – hội chẩn can thiệp khi có chỉ định',sec:6,drugs:['ap_lr','ap_fent']},
 e_needmar:{dx:'Chưa đánh giá đủ suy cơ quan',next:'SpO₂/khí máu, creatinin, HA sau dịch',tx:'—',re:'Trong 1–2 giờ',esc:'—',sec:5},
 e_fluidcare:{dx:'Viêm tụy cấp ở người dễ quá tải dịch',next:'Đánh giá thể tích kỹ (siêu âm phổi/TM chủ dưới, nước tiểu, cân nặng)',tx:'Chỉ bolus khi giảm thể tích, thể tích nhỏ; duy trì thấp hơn và đánh giá lại sau mỗi bước; quá tải → giảm/ngừng dịch ± lợi tiểu',re:'Mỗi 2–4 giờ trong 24 giờ đầu',esc:'Khó thở, SpO₂ giảm, creatinin tăng → hồi sức',sec:7,drugs:['ap_lr']},
 e_chol:{dx:'Viêm tụy do sỏi kèm viêm đường mật',next:'ERCP trong 24 giờ; cấy máu',tx:'Kháng sinh điều trị viêm đường mật; dịch theo mục tiêu',re:'Mỗi 4–6 giờ',esc:'Sốc nhiễm khuẩn → hồi sức',sec:7},
 e_gs:{dx:'Viêm tụy cấp do sỏi mật, không viêm đường mật',next:'MRCP/EUS nếu nghi sỏi ống mật chủ; KHÔNG ERCP sớm thường quy',tx:'Dịch vừa phải, ăn sớm; cắt túi mật trong cùng đợt (thể nhẹ)',re:'12–24 giờ',esc:'Xuất hiện viêm đường mật/suy cơ quan',sec:7,drugs:['ap_lr','ap_para']},
 e_other:{dx:'Viêm tụy cấp không do sỏi (rượu, triglycerid, calci, thuốc, chưa rõ)',next:'Triglycerid, calci, rà soát thuốc; ≥ 40 tuổi không rõ nguyên nhân → tìm u (EUS/MRI sau đợt cấp)',tx:'Dịch vừa phải, giảm đau, ăn sớm; điều trị nguyên nhân',re:'12–24 giờ',esc:'Suy cơ quan, không cải thiện 48–72 giờ → CT',sec:7,drugs:['ap_lr','ap_ins']}}},
cases:[
 {title:'Người cao tuổi + sỏi mật + bệnh thận mạn – khó thở tăng khi truyền dịch',steps:[
  {h:'Bệnh cảnh',t:'Nữ 78 tuổi, 55 kg, CKD G3b (creatinin nền 130 µmol/L), suy tim EF 40%. Đau thượng vị 10 giờ. Lipase 12 lần giới hạn trên, ALT 280 U/L, siêu âm có sỏi túi mật, ống mật chủ không giãn, bilirubin bình thường. HA 118/70, mạch 98, SpO₂ 95%, không ran phổi, niêm mạc khô nhẹ.',ask:{q:'Chiến lược dịch ban đầu hợp lý?',o:[
   ['Ringer lactat theo mục tiêu: bolus nhỏ (có giảm thể tích nhẹ), duy trì ≤ 1,5 mL/kg/giờ (~80 mL/giờ), đánh giá lại sau mỗi bước',true,'Có giảm thể tích nhẹ nhưng nền suy tim + CKD → dịch thận trọng, đánh giá lại thường xuyên.'],
   ['Hồi sức mạnh 20 mL/kg + 3 mL/kg/giờ để phòng hoại tử',false,'WATERFALL: hồi sức mạnh tăng quá tải mà không cải thiện kết cục.'],
   ['Không truyền dịch vì suy tim',false,'Vẫn cần bù khi giảm thể tích – nhưng có kiểm soát.']]}},
  {h:'Sau 12 giờ',t:'Đã nhận ~1.600 mL. Khó thở tăng, nhịp thở 28, SpO₂ 89% khí trời, ran ẩm hai đáy, tràn dịch màng phổi trái mới. Creatinin 175 µmol/L, nước tiểu 0,4 mL/kg/giờ.',ask:{q:'Nhận định và xử trí?',o:[
   ['Quá tải dịch + suy cơ quan (hô hấp, thận theo Marshall): giảm/ngừng dịch, oxy, cân nhắc lợi tiểu, chuyển hồi sức; theo dõi tiến triển > 48 giờ',true,'Thiểu niệu ở đây không có nghĩa cần thêm dịch – đã có quá tải.'],
   ['Thiểu niệu → tăng tốc độ dịch',false,'Làm nặng phù phổi.'],
   ['Bắt đầu kháng sinh dự phòng vì nặng',false,'Không có chỉ định kháng sinh dự phòng.']]}},
  {h:'Ngày 3',t:'Hô hấp cải thiện, hết suy cơ quan sau 36 giờ. Ăn đường miệng được.',ask:{q:'Phân loại và kế hoạch sỏi mật?',o:[
   ['Trung bình – nặng (suy cơ quan thoáng qua < 48 giờ); cắt túi mật trong cùng đợt khi ổn định nếu không có ổ dịch đáng kể và nguy cơ phẫu thuật chấp nhận được (hội chẩn)',true,'Phân loại theo thời gian suy cơ quan; cá thể hóa cắt túi mật ở người nguy cơ phẫu thuật cao.'],
   ['Nặng; chờ 6 tháng mới cắt túi mật',false,'Suy cơ quan < 48 giờ không phải "nặng"; trì hoãn dài tăng nguy cơ tái phát.']]}}]},
 {title:'Hoại tử tụy tuần 3 – sốt trở lại',steps:[
  {h:'Bệnh cảnh',t:'Nam 45 tuổi, viêm tụy do rượu, hoại tử 40% tuyến tụy. Ngày 20: sốt 39°C, bạch cầu tăng, CT có bóng khí trong ổ hoại tử chưa có vỏ bao rõ. Huyết động ổn.',ask:{q:'Xử trí?',o:[
   ['Kháng sinh thấm tốt mô tụy (theo dịch tễ); trì hoãn can thiệp đến khi ổ có vỏ bao (~ ≥ 4 tuần) nếu ổn định; tìm nhiễm trùng ngoài tụy',true,'Tiếp cận bậc thang; can thiệp sớm khi ổ chưa có vỏ bao làm tăng biến chứng.'],
   ['Phẫu thuật mở cắt lọc hoại tử ngay',false,'Phẫu thuật mở sớm có tỉ lệ biến chứng, tử vong cao.']],why:'Nếu thất bại kháng sinh và ổ đã có vỏ bao một phần, can thiệp sớm có thể cân nhắc (IAP 2025, khuyến cáo có điều kiện).'}}]}],
pearls:['Lipase để chẩn đoán, không để theo dõi độ nặng.','"Vừa phải" là từ khóa của dịch: 1,5 mL/kg/giờ, chỉ bolus khi giảm thể tích, đánh giá lại liên tục.','Suy tim/bệnh thận mạn: thiểu niệu kèm phù phổi là quá tải, không phải thiếu dịch.','Không kháng sinh dự phòng; không ERCP nếu không có viêm đường mật.','Cắt túi mật trong cùng đợt với viêm tụy nhẹ do sỏi để tránh tái phát.'],
refs:[['htgp_ins','Liều insulin khi tăng triglycerid (nghiên cứu)'],['acg_ap24','Dịch, ERCP, kháng sinh, dinh dưỡng, cắt túi mật, can thiệp ≥ 4 tuần'],['iap25','Ringer lactat, tốc độ dịch, giảm đau, thời điểm can thiệp, cắt túi mật'],['atlanta12','Chẩn đoán, phân loại mức độ, ổ dịch'],['waterfall','Hồi sức dịch mạnh vs vừa phải'],['pointer21','Thời điểm can thiệp hoại tử nhiễm trùng'],['bisap08','BISAP']],
pending:['Giao thức insulin khi tăng triglycerid: cần khoa hồi sức duyệt trước khi áp dụng','Kháng sinh hoại tử nhiễm trùng theo dịch tễ kháng thuốc tại Bệnh viện – cần dược lâm sàng','Cân nặng tính dịch ở người béo phì: IAP 2025 không đề cập']
};
LEC.register('ap');
})();
