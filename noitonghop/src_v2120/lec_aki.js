/* ===== BÀI GIẢNG: TỔN THƯƠNG THẬN CẤP (mã 'aki') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d;
Object.assign(REFS,{preserve18:{t:'Weisbord SD et al. Outcomes after Angiography with Sodium Bicarbonate and Acetylcysteine (PRESERVE). N Engl J Med 2018;378:603–614',org:'NEJM',y:2018,url:'https://doi.org/10.1056/NEJMoa1710933',v:'chk'}});
Object.assign(LECD,{
 aki_lr:{rx:'lr',ctx:'Bối cảnh: AKI nghi do giảm thể tích – thử thách dịch có kiểm soát',ind:'AKI có bằng chứng giảm thể tích/đáp ứng dịch. Ưu tiên dịch tinh thể đẳng trương (KDIGO 2012), dịch cân bằng thường được chọn trước NaCl 0,9% khi truyền nhiều',wt:'Bolus thể tích cố định, không theo kg',src:['kdigo_aki12']},
 aki_nacl:{rx:'nacl',ctx:'Bối cảnh: AKI cần bù thể tích – khi không có dịch cân bằng hoặc có kiềm chuyển hóa/hạ clo',wt:'Bolus thể tích cố định',src:['kdigo_aki12']},
 aki_furo:{rx:'furoiv',ctx:'Bối cảnh: AKI có QUÁ TẢI DỊCH – không dùng để phòng/điều trị AKI',ind:'Chỉ để kiểm soát quá tải thể tích (KDIGO 2012: không dùng lợi tiểu để dự phòng hay điều trị AKI ngoài mục đích này)',wt:'Không tính theo cân nặng',src:['kdigo_aki12']},
 aki_norepi:{rx:'norepi',ctx:'Bối cảnh: AKI kèm sốc/tụt HA sau bù đủ dịch',ind:'Duy trì HA trung bình ≥ 65 mmHg (cá thể hóa: THA mạn có thể cần cao hơn)',wt:'Liều theo µg/kg/phút – cân nặng thực tế',src:['kdigo_aki12']},
 aki_bicar:{rx:'bicariv',ctx:'Bối cảnh: AKI kèm toan chuyển hóa nặng',ind:'Toan chuyển hóa nặng (pH < 7,20) ở AKI giai đoạn 2–3 trong khi chờ/thay thế lọc máu (BICAR-ICU, BICARICU-2)',wt:'Thể tích cố định',src:['bicaricu2']},
 aki_cagluc:{rx:'cagluc',ctx:'Bối cảnh: AKI có tăng K và biến đổi điện tim',ind:'Ổn định màng tế bào cơ tim khi K tăng có biến đổi điện tim',wt:'Liều cố định',src:['ukka_k26']},
 aki_insglu:{rx:'insglu',ctx:'Bối cảnh: AKI có tăng K – chuyển K vào tế bào',ind:'K ≥ 6,0 mmol/L hoặc biến đổi điện tim',wt:'Liều cố định',src:['ukka_k26']},
 aki_salb:{rx:'salb',ctx:'Bối cảnh: tăng K trong AKI – phối hợp insulin-glucose',wt:'Liều cố định',src:['ukka_k26']},
 aki_szc:{rx:'szck',ctx:'Bối cảnh: tăng K trong AKI – thải K qua ruột',wt:'Liều cố định',src:['ukka_k26']}
});
const KD='Tiêu chuẩn và phân giai đoạn AKI theo KDIGO 2012'+s('kdigo_aki12','2.1');
LEC.aki={title:'Tổn thương thận cấp (AKI) người lớn',upd:'22/12/2026',
quick:{
 alarm:['K ≥ 6,5 mmol/L hoặc có biến đổi điện tim (sóng T cao nhọn, QRS giãn, nhịp chậm)','Phù phổi, SpO₂ giảm do quá tải không đáp ứng lợi tiểu','Toan chuyển hóa nặng (pH < 7,15–7,20)','Vô niệu, thiểu niệu kéo dài; ure rất cao có triệu chứng (lơ mơ, co giật, viêm màng ngoài tim, chảy máu)','Ngộ độc chất lọc được (lithium, methanol, ethylene glycol, salicylat)','Sốc, nhiễm trùng nặng'],
 now:['Điện tim + K máu ngay; xử trí tăng K nếu có','Đánh giá thể tích (HA, mạch, TM cổ, phổi, phù, cân nặng) – quyết định bù dịch hay lợi tiểu','Dừng thuốc độc thận/làm nặng: NSAID, ACEi/ARB, lợi tiểu (nếu giảm thể tích), aminoglycosid, cản quang; rà liều thuốc thải qua thận','Đặt/đo nước tiểu theo giờ; siêu âm bàng quang loại trừ bí tiểu','Siêu âm thận – loại trừ tắc nghẽn'],
 labs:['Creatinin so với nền (tìm giá trị cũ), ure, Na, K, Cl, HCO₃/khí máu','Tổng phân tích nước tiểu + cặn lắng; UPCR/UACR','Na niệu, creatinin niệu, ure niệu (FENa/FEUrea) – lấy trước lợi tiểu nếu được','CK (nghi tiêu cơ vân), lactat, cấy máu (nghi nhiễm trùng)','Siêu âm thận – bàng quang'],
 tx:['Giảm thể tích: dịch tinh thể từng bolus ('+d('aki_lr','Ringer lactat')+'), đánh giá lại sau MỖI bolus','Quá tải: '+d('aki_furo','furosemide TM')+'; không đáp ứng → cân nhắc lọc máu','Tụt HA sau đủ dịch: '+d('aki_norepi','noradrenalin')+' đích HA trung bình ≥ 65 mmHg','Tăng K: '+d('aki_cagluc','calci gluconat')+' (khi có biến đổi điện tim) + '+d('aki_insglu','insulin-glucose')+' ± '+d('aki_salb','salbutamol')],
 avoid:['Truyền dịch "theo thói quen" khi đã quá tải','Dùng lợi tiểu để "biến AKI thiểu niệu thành không thiểu niệu"','Dùng eGFR (CKD-EPI) hoặc Cockcroft–Gault như giá trị ổn định khi creatinin đang thay đổi','Quyết định lọc máu chỉ dựa trên một giá trị creatinin/ure','Bỏ sót tắc nghẽn (bí tiểu, sỏi, u tiền liệt tuyến)','Quên chỉnh liều kháng sinh/thuốc thải qua thận'],
 call:['Chuyên khoa thận: AKI giai đoạn 3, nghi bệnh cầu thận/viêm thận kẽ, AKI không rõ nguyên nhân, cần lọc máu','Tiết niệu: tắc nghẽn (thận ứ nước) cần dẫn lưu','Tim mạch: hội chứng tim – thận'],
 icu:['Tăng K đe dọa tính mạng, toan nặng, phù phổi cần thông khí','Sốc cần vận mạch','Cần lọc máu liên tục do huyết động không ổn định']},
s:{
1:H.h('Định nghĩa – '+KD)+H.p('AKI khi có ít nhất một: creatinin tăng ≥ 0,3 mg/dL (≥ 26,5 µmol/L) trong 48 giờ; hoặc tăng ≥ 1,5 lần nền (đã biết hoặc giả định xảy ra trong 7 ngày); hoặc nước tiểu < 0,5 mL/kg/giờ trong 6 giờ.')+
 H.tb(['Giai đoạn','Creatinin','Nước tiểu','Ví dụ (người 60 kg)'],[
  ['1','1,5–1,9 lần nền HOẶC tăng ≥ 26,5 µmol/L (0,3 mg/dL)','< 0,5 mL/kg/giờ trong 6–12 giờ','Nền 80 → 115 µmol/L trong 36 giờ (tăng 35 µmol/L); hoặc < 30 mL/giờ × 8 giờ'],
  ['2','2,0–2,9 lần nền','< 0,5 mL/kg/giờ ≥ 12 giờ','Nền 90 → 200 µmol/L (2,2 lần); hoặc < 30 mL/giờ × 14 giờ'],
  ['3','≥ 3,0 lần nền HOẶC creatinin ≥ 353,6 µmol/L (4,0 mg/dL) HOẶC bắt đầu điều trị thay thế thận','< 0,3 mL/kg/giờ ≥ 24 giờ HOẶC vô niệu ≥ 12 giờ','Nền 150 → 360 µmol/L (2,4 lần nhưng ≥ 353,6 → giai đoạn 3); hoặc < 18 mL/giờ × 24 giờ']])+
 H.box('caut','Chọn giai đoạn cao nhất theo creatinin HOẶC nước tiểu. Nước tiểu tính theo cân nặng – người béo phì dễ bị phân loại quá mức (cân nhắc cân nặng lý tưởng/hiệu chỉnh – chờ thẩm định). Quy đổi creatinin: 1 mg/dL = 88,4 µmol/L.')+
 H.h('Creatinin nền')+H.ul(['Ưu tiên giá trị ổn định gần nhất trong 7–365 ngày trước','Không có: dùng creatinin thấp nhất trong lần nhập viện, hoặc theo dõi diễn tiến; tránh "đoán" quá mức','Phân biệt với CKD: thận nhỏ, thiếu máu mạn, cường cận giáp, creatinin cao cũ → AKI trên nền CKD vẫn có thể xảy ra'])+
 H.h('Nhóm nguy cơ cần theo dõi creatinin/nước tiểu')+H.ul(['Cao tuổi, CKD, ĐTĐ, suy tim, xơ gan','Nhiễm trùng/sốc, phẫu thuật lớn (tim, mạch), chấn thương','Thuốc độc thận, thuốc cản quang, tiêu cơ vân','Giảm thể tích (nôn, tiêu chảy, lợi tiểu, ăn uống kém)'])+
 H.h('Bệnh thận cấp (AKD)')+H.p('Rối loạn chức năng thận kéo dài 7–90 ngày sau khởi phát; > 90 ngày là CKD. Cần kế hoạch theo dõi sau ra viện.'),
2:H.h('Tiếp cận theo trình tự')+H.ol(['Có biến chứng đe dọa tính mạng? (K, toan, quá tải, ure) → xử trí ngay '+H.go(6),'Xác nhận AKI và giai đoạn (so với nền)','Phân loại: trước thận – tại thận – sau thận (song song, không tuần tự máy móc)','Đánh giá thể tích và tưới máu','Rà soát thuốc và phơi nhiễm (cản quang, độc chất)','Xét nghiệm định hướng nguyên nhân'])+
 H.tb(['Tình trạng','Biểu hiện','Hướng'],[
  ['Không ổn định','Sốc, phù phổi, K ≥ 6,5 hoặc biến đổi điện tim, pH < 7,15, rối loạn ý thức do ure','Hồi sức – xử trí biến chứng – hội chẩn thận/hồi sức về lọc máu'],
  ['Ổn định – giảm thể tích','Mất dịch, HA tư thế, niêm mạc khô','Bù dịch tinh thể từng bolus, đánh giá lại'],
  ['Ổn định – quá tải','Phù, ran phổi, TM cổ nổi, tăng cân','Lợi tiểu quai; tìm nguyên nhân tim – thận'],
  ['Ổn định – thể tích bình thường','Không rõ mất dịch/quá tải','Tìm nguyên nhân tại thận/sau thận; dừng thuốc độc thận']])+
 H.h('Hỏi bệnh – khám')+H.ul(['Thuốc mới trong 1–2 tuần (NSAID, ACEi/ARB, lợi tiểu, kháng sinh, PPI, thuốc nam), cản quang','Nôn, tiêu chảy, ăn uống kém, chảy máu','Tiểu khó, tiểu đêm, tiền liệt tuyến; đau hông lưng','Sốt, phát ban, đau khớp (viêm thận kẽ, bệnh hệ thống); ho ra máu (hội chứng phổi – thận)','Chấn thương, nằm lâu, co giật (tiêu cơ vân)','Khám: HA tư thế, cầu bàng quang, ran phổi, phù, ban, dấu tắc mạch cholesterol (sau can thiệp mạch)']),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Ban đầu</b>','','','',''],
  ['Creatinin, ure','Mọi bệnh nhân; lặp mỗi 12–24 giờ','So với nền; ure/creatinin (mg/dL) > 20 gợi ý trước thận (kém đặc hiệu: XHTH, steroid tăng ure)','Xác định, phân giai đoạn','Theo dõi xu hướng – không chỉ một giá trị'],
  ['K, Na, Cl, HCO₃ / khí máu','Mọi bệnh nhân','K ≥ 6,0 nặng; ≥ 6,5 nguy hiểm. pH < 7,20 nặng','Biến chứng','Xử trí tăng K, toan '+H.go(6)],
  ['Điện tim','K tăng hoặc AKI nặng','T cao nhọn, PR dài, QRS giãn','Độc tính tim của K','Calci TM ngay khi có biến đổi'],
  ['Nước tiểu theo giờ','Mọi AKI nằm viện','mL/kg/giờ','Phân giai đoạn, đáp ứng điều trị','Đặt thông tiểu khi cần đo chính xác (cân nhắc nguy cơ nhiễm trùng)'],
  ['Siêu âm bàng quang (đo nước tiểu tồn dư)','Mọi AKI, nhất là nam cao tuổi','Tồn dư > 100–200 mL bất thường','Bí tiểu','Đặt thông tiểu'],
  ['<b>Nguyên nhân</b>','','','',''],
  ['Tổng phân tích nước tiểu + cặn lắng','Mọi bệnh nhân','Trụ hạt nâu bùn (hoại tử ống thận), trụ hồng cầu (viêm cầu thận), bạch cầu/trụ bạch cầu (viêm thận kẽ, nhiễm trùng)','Định hướng tại thận','Trụ hồng cầu → chuyên khoa thận gấp'],
  ['FENa = (Na niệu × Cr máu)/(Na máu × Cr niệu) × 100 '+H.c('fena','Tính FENa/FEUrea'),'AKI thiểu niệu, chưa dùng lợi tiểu','< 1% gợi ý trước thận; > 2% gợi ý hoại tử ống thận','Phân biệt trước thận – tại thận','Hạn chế: lợi tiểu, CKD, cản quang, tiêu cơ vân, nhiễm trùng sớm, viêm cầu thận cấp, suy tim/xơ gan (FENa thấp dù có tổn thương)'],
  ['FEUrea','Đang dùng lợi tiểu','< 35% gợi ý trước thận; > 50% gợi ý tại thận','Ít bị lợi tiểu ảnh hưởng','Kém tin cậy ở người cao tuổi, nhiễm trùng'],
  ['Siêu âm thận','Hầu hết AKI (bắt buộc khi không rõ nguyên nhân)','Thận ứ nước; kích thước thận; độ hồi âm','Tắc nghẽn; gợi ý CKD (thận nhỏ)','Ứ nước → dẫn lưu (tiết niệu)'],
  ['CK','Chấn thương, nằm lâu, co giật, statin, nhiệt','CK rất cao (thường > 5.000 U/L có ý nghĩa nguy cơ AKI)','Tiêu cơ vân','Bù dịch sớm; theo dõi K, Ca, phosphat'],
  ['UPCR/UACR','Nghi bệnh cầu thận','Protein niệu nhiều','Bệnh cầu thận','Chuyên khoa thận'],
  ['<b>Chuyên sâu (theo nghi ngờ)</b>','','','',''],
  ['ANA, C3/C4, ANCA, anti-GBM, HBV/HCV/HIV','Viêm thận/AKI không giải thích được','—','Viêm cầu thận tiến triển nhanh','Sinh thiết, ức chế miễn dịch (chuyên khoa)'],
  ['Điện di/chuỗi nhẹ tự do','> 50 tuổi, thiếu máu, tăng Ca, protein toàn phần cao','—','Bệnh thận trụ do đa u tủy','Huyết học'],
  ['Phết máu ngoại vi, LDH, haptoglobin, tiểu cầu','Thiếu máu tan máu + giảm tiểu cầu','Mảnh vỡ hồng cầu','Bệnh vi mạch huyết khối (HUS/TTP)','Cấp cứu huyết học'],
  ['Nồng độ thuốc (vancomycin, aminoglycosid, lithium)','Đang dùng','—','Độc thận/quá liều','Chỉnh liều; lọc máu (lithium)'],
  ['<b>Theo dõi</b>','','','',''],
  ['Creatinin, điện giải, nước tiểu, cân nặng, cân bằng dịch','Hằng ngày (12 giờ khi nặng)','—','Diễn tiến, hồi phục','Chỉnh dịch, thuốc']]),
4:H.p(KD+': xem bảng ở mục 01. Chẩn đoán AKI là chẩn đoán hội chứng – luôn tìm nguyên nhân.')+
 H.h('Chẩn đoán phân biệt theo cơ chế')+H.tb(['Nhóm','Nguyên nhân thường gặp','Dấu hiệu gợi ý','Xét nghiệm giúp phân biệt'],[
  ['Trước thận','Giảm thể tích, suy tim, xơ gan, thuốc (NSAID, ACEi/ARB), sốc sớm','HA thấp/tư thế, nước tiểu cô đặc; hồi phục nhanh khi điều chỉnh','FENa < 1%, FEUrea < 35%, cặn lắng sạch'],
  ['Tại thận – ống thận','Hoại tử ống thận (thiếu máu kéo dài, nhiễm trùng, độc chất, cản quang), tiêu cơ vân','Không hồi phục sau bù dịch','Trụ hạt nâu, FENa > 2%'],
  ['Tại thận – kẽ thận','Thuốc (beta-lactam, PPI, NSAID), nhiễm trùng','Sốt, ban, tăng bạch cầu ái toan (không thường gặp đủ)','Bạch cầu niệu, trụ bạch cầu'],
  ['Tại thận – cầu thận/mạch máu','Viêm cầu thận tiến triển nhanh, HUS/TTP, tắc mạch cholesterol, THA ác tính','Tiểu máu, protein niệu, THA, triệu chứng hệ thống','Trụ hồng cầu, bổ thể, ANCA, anti-GBM, mảnh vỡ hồng cầu'],
  ['Sau thận','Phì đại/ung thư tiền liệt tuyến, sỏi hai bên/thận độc nhất, u vùng chậu, cục máu đông','Bí tiểu, cầu bàng quang, đau hông','Siêu âm: thận ứ nước, nước tiểu tồn dư'],
  ['Bối cảnh đặc biệt','HRS-AKI ở xơ gan; hội chứng tim – thận; hội chứng chèn ép khoang bụng','Xơ gan cổ trướng; suy tim sung huyết; bụng căng','Xem mục 07']]),
5:H.tb(['Yếu tố','Ý nghĩa'],[
  ['Giai đoạn KDIGO','Giai đoạn càng cao → tử vong, lọc máu, CKD về sau càng nhiều'],
  ['Thời gian kéo dài','> 48 giờ (AKI kéo dài) hoặc > 7 ngày (AKD) tiên lượng xấu hơn'],
  ['Nguyên nhân','Tắc nghẽn/trước thận hồi phục tốt nếu xử trí sớm; viêm cầu thận tiến triển nhanh cần điều trị đặc hiệu khẩn'],
  ['Bệnh nền','CKD, suy tim, xơ gan, cao tuổi'],
  ['Biến chứng','Tăng K, toan, quá tải → nguy cơ tử vong sớm']])+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[
  ['Ngoại trú (theo dõi sát)','Giai đoạn 1, nguyên nhân rõ và đã loại bỏ (ví dụ ngừng NSAID), không biến chứng, xét nghiệm lại trong 48–72 giờ'],
  ['Nhập viện','Giai đoạn 2–3, biến chứng điện giải/thể tích, nguyên nhân chưa rõ, bệnh nền nặng'],
  ['Hồi sức','Sốc, suy hô hấp, cần lọc máu liên tục, tăng K/toan nặng'],
  ['Chuyển tuyến','Cần lọc máu mà cơ sở không có; cần sinh thiết/điều trị chuyên khoa thận']]),
6:H.h('Giờ đầu – xử trí biến chứng đe dọa tính mạng')+H.tb(['Biến chứng','Xử trí ban đầu','Bước tiếp'],[
  ['Tăng K có biến đổi điện tim/K ≥ 6,5',d('aki_cagluc','Calci gluconat 10%')+' TM; '+d('aki_insglu','insulin nhanh + glucose')+'; '+d('aki_salb','salbutamol khí dung')+'; dừng thuốc tăng K','Thải K: lợi tiểu (nếu còn nước tiểu, không giảm thể tích), '+d('aki_szc','SZC')+' (bệnh viện không có; Kalimate/Kayexalate tác dụng chậm); không đáp ứng → lọc máu. Xem bài Tăng kali máu'],
  ['Phù phổi/quá tải','Oxy/thở máy không xâm nhập; '+d('aki_furo','furosemide TM'),'Không đáp ứng lợi tiểu → lọc máu (siêu lọc)'],
  ['Toan chuyển hóa nặng','Điều trị nguyên nhân; '+d('aki_bicar','bicarbonat TM')+' khi pH < 7,20 ở AKI giai đoạn 2–3','Lọc máu khi kháng trị/quá tải không cho phép bù bicarbonat'],
  ['Biến chứng ure','—','Lọc máu (viêm màng ngoài tim, bệnh não, chảy máu do ure)']])+
 H.h('Giờ 1–6: điều chỉnh huyết động – thể tích (gói KDIGO)')+s('kdigo_aki12','3.1–3.8')+H.ol(['Giảm thể tích: dịch tinh thể đẳng trương từng bolus 250–500 mL ('+d('aki_lr','Ringer lactat')+' hoặc '+d('aki_nacl','NaCl 0,9%')+'), đánh giá lại sau mỗi bolus; dừng khi hết đáp ứng hoặc có dấu quá tải','Tụt HA sau đủ dịch: '+d('aki_norepi','noradrenalin')+' đích HA trung bình ≥ 65 mmHg (cá thể hóa ở người THA mạn)','Không dùng dịch keo tinh bột (HES); albumin chỉ trong bối cảnh đặc biệt (xơ gan – xem mục 07)','Dừng/giảm: NSAID, ACEi/ARB, MRA, SGLT2i (khi giảm thể tích/ốm cấp), metformin, aminoglycosid; tránh cản quang nếu được','Kiểm soát đường huyết (tránh tăng đường huyết)','Chỉnh liều mọi thuốc thải qua thận'])+
 H.h('Giờ 6–24 và sau đó')+H.ul(['Đánh giá lại thể tích, nước tiểu, creatinin, K mỗi 6–12 giờ','Có nguyên nhân sau thận → dẫn lưu; trước thận → hồi phục khi điều chỉnh','Không hồi phục: nghĩ hoại tử ống thận/nguyên nhân tại thận – tránh tiếp tục truyền dịch khi đã đủ','Dinh dưỡng: không hạn chế đạm để trì hoãn lọc máu'])+
 H.h('Chỉ định điều trị thay thế thận (lọc máu) – không dựa trên một giá trị creatinin')+H.tb(['Chỉ định','Gợi ý'],[
  ['Tăng K','Kháng trị điều trị nội khoa hoặc tái phát nhanh'],
  ['Toan chuyển hóa','Nặng, kháng trị (đặc biệt pH < 7,15) hoặc không thể bù bicarbonat vì quá tải'],
  ['Quá tải dịch','Phù phổi/không đáp ứng lợi tiểu'],
  ['Biến chứng ure','Viêm màng ngoài tim, bệnh não, chảy máu do ure'],
  ['Ngộ độc','Chất lọc được: lithium, methanol, ethylene glycol, salicylat, metformin (toan lactic)'],
  ['Tổng thể','Xu hướng diễn tiến và khả năng hồi phục, cân bằng dịch, bệnh nền – không chỉ creatinin/ure']])+s('kdigo_aki12','5.1')+
 H.p('Khởi đầu lọc máu sớm (tăng tốc) không giảm tử vong so với chiến lược chuẩn ở bệnh nhân không có chỉ định cấp cứu, và làm tăng tỉ lệ phụ thuộc lọc máu ở ngày 90 (STARRT-AKI)'+s('starrt20')+'. Lọc máu liên tục ưu tiên khi huyết động không ổn định.')+
 H.box('caut','KDIGO AKI 2026 hiện là bản dự thảo – không dùng như khuyến cáo chính thức trong bài này.'),
7:H.h('Theo nguyên nhân/bối cảnh')+H.tb(['Bối cảnh','Điều trị đặc thù','Lưu ý'],[
  ['Giảm thể tích','Bù dịch tinh thể, điều trị nguyên nhân mất dịch','Đánh giá lại liên tục để tránh quá tải'],
  ['Nhiễm trùng (AKI liên quan nhiễm trùng)','Kháng sinh sớm, kiểm soát ổ; dịch theo đáp ứng; vận mạch','Chỉnh liều kháng sinh theo AKI – liều nạp KHÔNG giảm; sau đó theo chức năng thận/nồng độ thuốc'],
  ['Hội chứng tim – thận (quá tải, suy tim)','Lợi tiểu quai TM; tối ưu huyết động; creatinin tăng nhẹ khi giải sung huyết hiệu quả không nhất thiết là tổn thương','Không thử thách dịch khi đã sung huyết – xem ca lâm sàng 1'],
  ['Tắc nghẽn','Thông tiểu/dẫn lưu thận qua da/JJ','Đa niệu sau giải tắc – theo dõi điện giải, bù dịch'],
  ['Thuốc cản quang','Phòng ngừa ở người nguy cơ cao: dịch tinh thể đẳng trương quanh thủ thuật; dùng liều cản quang thấp nhất','N-acetylcystein/bicarbonat không cho lợi ích trong PRESERVE'+s('preserve18')+' → không dùng thường quy'],
  ['Tiêu cơ vân','Bù dịch tinh thể sớm, đích nước tiểu cao (liều theo phác đồ – chờ xác minh); theo dõi K, Ca, phosphat','Không bù calci khi hạ Ca không triệu chứng (lắng đọng)'],
  ['Viêm thận kẽ do thuốc','Ngừng thuốc nghi ngờ; glucocorticoid theo chuyên khoa','Sinh thiết khi không chắc chắn'],
  ['Viêm cầu thận tiến triển nhanh','Chuyên khoa thận khẩn: sinh thiết, ức chế miễn dịch, thay huyết tương (anti-GBM)','Không trì hoãn chờ hết thiểu niệu'],
  ['HRS-AKI (xơ gan có cổ trướng)','Xem khối HRS-AKI bên dưới (nội dung giống hệt bài Xơ gan)','—']])+
 H.h('HRS-AKI – nội dung dùng chung với bài Xơ gan')+'<div class="lhrs">'+LEC.HRS.crit+LEC.HRS.base+LEC.HRS.tx+LEC.HRS.fu+'</div>'+H.p('Thuốc: '+d('hrs_alb_vol','albumin thử thách thể tích')+' · '+d('hrs_alb','albumin kèm thuốc co mạch')+' · '+d('hrs_terli','terlipressin')+' · '+d('hrs_norepi','noradrenalin (HRS)'))+
 H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','Creatinin thấp do khối cơ ít – AKI dễ bị đánh giá thấp; bí tiểu thường gặp; thận trọng dịch'],
  ['Suy tim','Dịch từng bolus nhỏ, đánh giá lại; ưu tiên lợi tiểu khi sung huyết; tạm ngừng thuốc tim mạch gây tụt HA, dùng lại sớm khi ổn định'],
  ['CKD nền','"AKI trên nền CKD": so với nền riêng; nguy cơ không hồi phục cao hơn; chỉnh liều thuốc chặt chẽ'],
  ['Xơ gan','Ngưỡng creatinin thấp do khối cơ ít; tránh NSAID, lợi tiểu quá mức, tháo dịch lớn không albumin; HRS-AKI'],
  ['ĐTĐ','Ngừng metformin và SGLT2i khi AKI/ốm cấp; insulin giảm thải → nguy cơ hạ đường huyết'],
  ['Có thai','Tiền sản giật/HELLP, xuất huyết, nhiễm trùng – hội chẩn sản'],
  ['Đang lọc máu/ghép thận','Theo đơn vị thận; ghép thận: nồng độ CNI, thải ghép, tắc niệu quản']]),
8:H.p('Chạm tên thuốc để mở bảng thuốc theo bối cảnh AKI.')+H.box('caut','Liều thuốc trong AKI: creatinin chưa ổn định → eGFR (CKD-EPI) và Cockcroft–Gault đều không phản ánh đúng chức năng thận hiện tại. Không thay CrCl bằng eGFR khi tờ HDSD quy định CrCl. Liều nạp kháng sinh không giảm; liều duy trì chỉnh theo diễn tiến, nồng độ thuốc và dược lâm sàng. Đang lọc máu: theo phương thức lọc (ngắt quãng/liên tục).')+
 H.tb(['Thuốc','Vai trò'],[[d('aki_lr'),'Bù thể tích'],[d('aki_nacl'),'Bù thể tích'],[d('aki_furo'),'Quá tải dịch'],[d('aki_norepi'),'Tụt HA sau đủ dịch'],[d('aki_bicar'),'Toan nặng'],[d('aki_cagluc'),'Tăng K có biến đổi điện tim'],[d('aki_insglu'),'Tăng K'],[d('aki_salb'),'Tăng K'],[d('aki_szc'),'Tăng K'],[d('hrs_alb_vol'),'Xơ gan – thử thách thể tích'],[d('hrs_alb'),'HRS-AKI'],[d('hrs_terli'),'HRS-AKI'],[d('hrs_norepi'),'HRS-AKI']])+
 H.p('Xem thêm '+H.tab('now','tab ĐIỀU TRỊ THEO BỆNH NHÂN')+' để tính liều theo chức năng thận cụ thể.'),
9:H.h('Định nghĩa trong AKI')+H.tb(['Thuật ngữ','Định nghĩa thực hành'],[
  ['Không đáp ứng dịch','Sau bolus đủ, HA/tưới máu/nước tiểu không cải thiện → ngừng bù dịch, tìm nguyên nhân khác'],
  ['Kháng lợi tiểu','Nước tiểu không tăng có ý nghĩa sau liều lợi tiểu quai TM đủ (đã tăng liều) ở bệnh nhân quá tải → cân nhắc lọc máu'],
  ['AKI kéo dài','Không hồi phục trong 48 giờ'],
  ['Không hồi phục/AKD','Còn rối loạn 7–90 ngày'],
  ['Tái phát','AKI mới sau khi đã hồi phục – tìm phơi nhiễm lặp lại (thuốc, giảm thể tích)']])+
 H.h('Khi AKI không cải thiện – kiểm tra')+H.ol(['Có bỏ sót tắc nghẽn? (siêu âm lại, nước tiểu tồn dư)','Còn thuốc độc thận/liều chưa chỉnh?','Thể tích: quá tải do truyền dịch tiếp tục? Hay vẫn giảm thể tích?','Cặn lắng mới (trụ hồng cầu) → bệnh cầu thận','Hội chứng chèn ép khoang bụng (bụng căng, thở máy)','Bệnh vi mạch huyết khối, tắc mạch cholesterol']),
10:H.tb(['Nội dung','Khi nào'],[
  ['Creatinin, điện giải','Mỗi 12–24 giờ khi nằm viện; trước ra viện; 1–2 tuần sau ra viện (AKI giai đoạn 2–3)'],
  ['Nước tiểu, cân nặng, cân bằng dịch','Hằng ngày'],
  ['Đánh giá lại thuốc','Trước ra viện: thuốc đã ngừng (ACEi/ARB, SGLT2i, lợi tiểu, metformin) – kế hoạch dùng lại khi creatinin ổn định'],
  ['Theo dõi sau AKI','Creatinin, UACR trong vòng 3 tháng (phát hiện AKD/CKD mới)']])+
 H.h('Ra viện khi')+H.ul(['Creatinin ổn định/giảm, nước tiểu đủ, điện giải ổn','Nguyên nhân đã được xử trí','Có kế hoạch xét nghiệm lại và dùng lại thuốc'])+
 H.h('Khám lại sớm khi')+H.ul(['Nước tiểu giảm, phù tăng, khó thở','Nôn/tiêu chảy, không ăn uống được (nguy cơ tái phát)','Mệt, yếu cơ, hồi hộp (tăng K)']),
13:''},
treeIntro:H.p('Sơ đồ ưu tiên biến chứng nguy hiểm, sau đó phân loại nguyên nhân.'),
tree:{start:'q1',n:{
 q1:{short:'Biến chứng nguy hiểm',q:'Có biến chứng đe dọa tính mạng: K ≥ 6,5 hoặc biến đổi điện tim, phù phổi, pH < 7,15, biến chứng ure, ngộ độc chất lọc được?',y:'e_emerg',n:'q2',u:'e_need0'},
 q2:{short:'Tiêu chuẩn KDIGO',q:'Đủ tiêu chuẩn AKI theo KDIGO (tăng ≥ 26,5 µmol/L trong 48 giờ, ≥ 1,5 lần nền trong 7 ngày, hoặc nước tiểu < 0,5 mL/kg/giờ × 6 giờ)?',y:'q3',n:'e_notaki',u:'e_needbase'},
 q3:{short:'Giảm thể tích',q:'Có bằng chứng giảm thể tích/tụt HA (mất dịch, HA tư thế, đáp ứng dịch)?',y:'e_pre',n:'q3b',u:'e_needvol'},
 q3b:{short:'Sung huyết',q:'Có quá tải/sung huyết (ran phổi, TM cổ nổi, phù, suy tim)?',y:'e_cong',n:'q4',u:'e_needvol'},
 q4:{short:'Tắc nghẽn',q:'Siêu âm có thận ứ nước hoặc nước tiểu tồn dư lớn?',y:'e_obst',n:'q5',u:'e_needus'},
 q5:{short:'Cầu thận/hệ thống',q:'Có trụ hồng cầu/tiểu máu + protein niệu, hoặc triệu chứng hệ thống (ban, ho ra máu, thiếu máu tan máu)?',y:'e_gn',n:'q6',u:'e_needsed'},
 q6:{short:'Xơ gan',q:'Bệnh nhân xơ gan có cổ trướng?',y:'e_hrs',n:'e_atn',u:'e_atn'},
 e_emerg:{dx:'AKI có biến chứng đe dọa tính mạng',next:'Điện tim, khí máu, K; hội chẩn thận/hồi sức về lọc máu cấp',tx:'Tăng K: calci + insulin-glucose + salbutamol; phù phổi: oxy/thông khí, lợi tiểu; toan: bicarbonat khi phù hợp; lọc máu nếu kháng trị',re:'K và khí máu sau 1–2 giờ',esc:'Không đáp ứng → lọc máu cấp cứu; huyết động không ổn định → lọc máu liên tục ở hồi sức',sec:6,drugs:['aki_cagluc','aki_insglu','aki_furo']},
 e_need0:{dx:'Chưa đủ dữ kiện về biến chứng',next:'Điện tim, K, khí máu, SpO₂, khám phổi ngay',tx:'Chưa trì hoãn xử trí nếu có biến đổi điện tim',re:'Trong 30–60 phút',esc:'—',sec:3},
 e_notaki:{dx:'Chưa đủ tiêu chuẩn AKI (có thể CKD ổn định hoặc dao động)',next:'Lặp creatinin sau 24–48 giờ; tìm giá trị nền',tx:'Tránh thuốc độc thận',re:'24–48 giờ',esc:'—',sec:1},
 e_needbase:{dx:'Chưa xác định được creatinin nền',next:'Tìm kết quả cũ (7–365 ngày); nếu không có, theo dõi xu hướng creatinin và nước tiểu',tx:'Xử trí như AKI nếu nghi ngờ cao',re:'12–24 giờ',esc:'—',sec:1},
 e_pre:{dx:'AKI trước thận (giảm thể tích/tụt HA)',next:'Bù dịch tinh thể từng bolus; tìm nguồn mất dịch',tx:'Ringer lactat/NaCl 0,9% bolus 250–500 mL, đánh giá lại; noradrenalin nếu tụt HA sau đủ dịch; dừng NSAID, ACEi/ARB, lợi tiểu',re:'Sau mỗi bolus; creatinin sau 12–24 giờ',esc:'Sốc cần vận mạch → hồi sức',sec:6,drugs:['aki_lr','aki_norepi']},
 e_cong:{dx:'AKI kèm sung huyết (hội chứng tim – thận/quá tải)',next:'Siêu âm tim, NT-proBNP; đánh giá huyết động',tx:'Lợi tiểu quai TM; KHÔNG thử thách dịch; tối ưu điều trị suy tim',re:'Nước tiểu 2–6 giờ sau liều lợi tiểu',esc:'Kháng lợi tiểu → siêu lọc/lọc máu',sec:7,drugs:['aki_furo']},
 e_needvol:{dx:'Chưa đánh giá được thể tích',next:'HA tư thế, nâng chân thụ động, siêu âm TM chủ dưới/phổi tại giường, cân bằng dịch',tx:'Bolus nhỏ có theo dõi nếu không có sung huyết',re:'Ngay sau đánh giá',esc:'—',sec:2},
 e_obst:{dx:'AKI sau thận (tắc nghẽn)',next:'Xác định vị trí tắc; hội chẩn tiết niệu',tx:'Thông tiểu (bí tiểu); dẫn lưu thận qua da/JJ (tắc niệu quản); kháng sinh nếu nhiễm trùng trên tắc nghẽn',re:'Nước tiểu, điện giải mỗi 6–12 giờ (đa niệu sau giải tắc)',esc:'Nhiễm trùng trên nền tắc nghẽn → cấp cứu dẫn lưu',sec:7},
 e_needus:{dx:'Chưa loại trừ tắc nghẽn',next:'Siêu âm bàng quang tại giường và siêu âm thận',tx:'—',re:'Trong ngày',esc:'—',sec:3},
 e_gn:{dx:'Nghi AKI do bệnh cầu thận/mạch máu (viêm cầu thận tiến triển nhanh, HUS/TTP)',next:'Cặn lắng, C3/C4, ANCA, anti-GBM, ANA, phết máu, LDH; sinh thiết',tx:'Hội chẩn chuyên khoa thận KHẨN',re:'Creatinin mỗi 12–24 giờ',esc:'Xuất huyết phổi, creatinin tăng nhanh → hồi sức, thay huyết tương/lọc máu',sec:7},
 e_needsed:{dx:'Chưa có cặn lắng nước tiểu',next:'Tổng phân tích + cặn lắng tươi, UPCR',tx:'—',re:'Trong ngày',esc:'—',sec:3},
 e_hrs:{dx:'AKI ở xơ gan – đánh giá HRS-AKI theo ADQI-ICA 2024',next:'Ngừng lợi tiểu/thuốc độc thận; bồi hoàn thể tích; đánh giá lại sau 24 giờ; tìm nhiễm trùng (chọc dịch báng), XHTH',tx:'Không đáp ứng sau 24 giờ + đủ tiêu chuẩn: thuốc co mạch + albumin 20–40 g/ngày',re:'Creatinin mỗi 24 giờ; SpO₂ khi dùng terlipressin',esc:'Suy hô hấp, cần noradrenalin hoặc lọc máu → hồi sức; đánh giá ghép gan',sec:7,drugs:['hrs_alb_vol','hrs_terli','hrs_alb']},
 e_atn:{dx:'AKI tại thận – nghi hoại tử ống thận (thiếu máu, nhiễm trùng, độc chất, cản quang) hoặc viêm thận kẽ',next:'Cặn lắng (trụ hạt nâu, bạch cầu), CK, rà soát thuốc, nồng độ thuốc',tx:'Loại bỏ nguyên nhân; thể tích bình thường – tránh quá tải; chỉnh liều thuốc; lọc máu khi có chỉ định',re:'Creatinin, K, nước tiểu hằng ngày',esc:'Biến chứng/chỉ định lọc máu',sec:7}}},
cases:[
 {title:'Thiểu niệu + khó thở + sung huyết',steps:[
  {h:'Bệnh cảnh',t:'Nam 74 tuổi, suy tim EF 30%, CKD nền creatinin 140 µmol/L. Nhập viện vì khó thở tăng 5 ngày, phù chân, tăng 6 kg. HA 132/80, SpO₂ 89% khí trời, ran ẩm hai đáy, TM cổ nổi.'},
  {h:'Diễn tiến',t:'Creatinin 260 µmol/L, K 5,6 mmol/L, nước tiểu 0,3 mL/kg/giờ trong 12 giờ. Bác sĩ trực đề nghị truyền 1.000 mL NaCl 0,9% "để tăng tưới máu thận".',ask:{q:'Giai đoạn AKI và hướng xử trí?',o:[
   ['Giai đoạn 2 (1,86 lần nền nhưng nước tiểu < 0,5 mL/kg/giờ ≥ 12 giờ); KHÔNG truyền dịch; lợi tiểu quai TM',true,'Tiêu chuẩn nước tiểu đưa lên giai đoạn 2. Sung huyết rõ → truyền dịch làm nặng phù phổi.'],
   ['Giai đoạn 1; truyền dịch thử thách',false,'Sai giai đoạn (bỏ qua tiêu chuẩn nước tiểu) và sai hướng điều trị (đang quá tải).'],
   ['Giai đoạn 3; lọc máu ngay',false,'Chưa đủ giai đoạn 3; chưa thử lợi tiểu.']],why:'Chọn giai đoạn cao nhất theo creatinin HOẶC nước tiểu.'}},
  {h:'Sau 6 giờ',t:'Đã tiêm furosemide TM hai lần (tăng liều), nước tiểu chỉ 150 mL/6 giờ. SpO₂ 86% dù oxy mask, thở 30 lần/phút. K 6,1.',ask:{q:'Bước tiếp theo?',o:[
   ['Hội chẩn hồi sức/thận: lọc máu (siêu lọc) vì quá tải kháng lợi tiểu kèm suy hô hấp; xử trí tăng K trong khi chờ',true,'Chỉ định lọc máu dựa trên quá tải kháng trị và biến chứng, không dựa vào một giá trị creatinin.'],
   ['Chờ creatinin > 500 µmol/L mới lọc',false,'Không có ngưỡng creatinin bắt buộc; quá tải đe dọa tính mạng là chỉ định.']]}}]},
 {title:'Nhiễm trùng + nhiều thuốc độc thận + tăng K',steps:[
  {h:'Bệnh cảnh',t:'Nữ 66 tuổi, ĐTĐ (metformin, empagliflozin, perindopril), dùng ibuprofen 5 ngày vì đau khớp. Nhập viện viêm thận bể thận, sốt 39°C, HA 92/58. Hôm qua chụp CT có cản quang. Creatinin nền 75 → 230 µmol/L. K 6,7, điện tim T cao nhọn.',ask:{q:'Xử trí ĐẦU TIÊN?',o:[
   ['Calci gluconat TM + insulin-glucose + salbutamol; theo dõi điện tim',true,'Tăng K có biến đổi điện tim là ưu tiên số 1.'],
   ['Siêu âm thận trước rồi mới xử trí K',false,'Không trì hoãn xử trí K có biến đổi điện tim.']]}},
  {h:'Song song',t:'',ask:{q:'Rà soát thuốc – ngừng những thuốc nào?',o:[
   ['Ibuprofen, perindopril, empagliflozin, metformin; chỉnh liều kháng sinh theo AKI (giữ liều nạp)',true,'Đều làm nặng AKI/tăng K/toan lactic khi AKI và ốm cấp.'],
   ['Chỉ ngừng ibuprofen',false,'Bỏ sót ACEi (tăng K), SGLT2i và metformin (ốm cấp/AKI).']],why:'Dùng lại ACEi/SGLT2i/metformin khi hết ốm cấp và creatinin ổn định – ghi rõ trong giấy ra viện.'}},
  {h:'Diễn tiến',t:'Sau bù dịch 1.500 mL và kháng sinh, HA 118/70, nước tiểu tăng. Siêu âm: không ứ nước. Ngày 3 creatinin 150 µmol/L.',ask:{q:'Kế hoạch theo dõi sau ra viện?',o:[
   ['Creatinin, K sau 1–2 tuần; creatinin + UACR trong 3 tháng; kế hoạch dùng lại thuốc',true,'Phát hiện AKD/CKD mới và tránh bỏ quên thuốc bảo vệ thận.'],
   ['Không cần theo dõi vì đã hồi phục',false,'AKI làm tăng nguy cơ CKD về sau.']]}}]}],
pearls:['Chọn giai đoạn AKI cao nhất theo creatinin hoặc nước tiểu – đừng bỏ quên tiêu chuẩn nước tiểu.','"Bao nhiêu dịch" quan trọng không kém "dịch gì": đánh giá lại sau mỗi bolus.','Lợi tiểu chỉ để xử trí quá tải, không làm thận hồi phục.','Không quyết định lọc máu theo một con số creatinin – nhìn biến chứng và xu hướng.','Creatinin chưa ổn định → mọi công thức eGFR/CrCl đều sai; liều nạp kháng sinh giữ nguyên.'],
refs:[['kdigo_aki12','2.1 định nghĩa/giai đoạn; 3.1–3.8 dự phòng và điều trị; 5.1 lọc máu'],['adqi24','HRS-AKI (khối dùng chung)'],['starrt20','Thời điểm lọc máu'],['preserve18','Dự phòng AKI do cản quang'],['ukka_k26','Xử trí tăng K'],['bicaricu2','Bicarbonat trong toan nặng'],['byt2388','Bệnh thận (Việt Nam)','22/12/2026','Đã xác nhận văn bản tồn tại; chưa đối chiếu chương AKI']],
pending:['Liều dịch trong tiêu cơ vân – chờ xác minh','Cân nặng dùng để tính nước tiểu mL/kg/giờ ở người béo phì – chờ thẩm định','KDIGO AKI 2026 (dự thảo) – không dùng','Bảng pha/tốc độ terlipressin truyền liên tục – chờ dược lâm sàng']
};
LEC.register('aki');
})();
