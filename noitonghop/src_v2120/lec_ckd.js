/* ===== BÀI GIẢNG: BỆNH THẬN MẠN (mã 'ckd') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d;
const R=(k,ctx,ind,x)=>Object.assign({rx:k,ctx:'Bối cảnh: bệnh thận mạn – '+ctx,ind},x||{});
Object.assign(LECD,{
 ckd_losar:R('losar','bảo vệ thận khi có albumin niệu','CKD có ĐTĐ và A2–A3; CKD không ĐTĐ và A3 (A2: gợi ý). Chỉnh đến liều tối đa dung nạp',{wt:'Không tính theo cân nặng'}),
 ckd_perin:R('perin','bảo vệ thận khi có albumin niệu','Như ARB – chọn MỘT thuốc ức chế RAS',{wt:'Không tính theo cân nặng'}),
 ckd_rami:R('rami','bảo vệ thận khi có albumin niệu','Như ARB – chọn MỘT thuốc ức chế RAS',{wt:'Không tính theo cân nặng'}),
 ckd_empa:R('empa','bảo vệ thận – tim','CKD có ĐTĐ type 2 và eGFR ≥ 20; CKD không ĐTĐ với eGFR ≥ 20 và UACR ≥ 200 mg/g hoặc suy tim; eGFR 20–45 với UACR < 200 mg/g (gợi ý)',{wt:'Không tính theo cân nặng'}),
 ckd_dapa:R('dapa','bảo vệ thận – tim','Như empagliflozin',{wt:'Không tính theo cân nặng'}),
 ckd_finer:R('finer','CKD do ĐTĐ type 2 còn albumin niệu','ĐTĐ type 2, eGFR ≥ 25, K bình thường, UACR ≥ 30 mg/g dù đã dùng liều tối đa dung nạp ức chế RAS',{wt:'Không tính theo cân nặng'}),
 ckd_sema:R('sema','ĐTĐ type 2 có CKD','ĐTĐ type 2 chưa đạt đích đường huyết dù metformin/SGLT2i, hoặc không dùng được các thuốc đó; lợi ích thận (FLOW)',{wt:'Không tính theo cân nặng'}),
 ckd_metf:R('metf','ĐTĐ type 2 có CKD','ĐTĐ type 2 với eGFR ≥ 30 (giảm liều khi eGFR 30–44)',{wt:'Không tính theo cân nặng'}),
 ckd_atorva:R('atorva','giảm nguy cơ tim mạch','≥ 50 tuổi có eGFR < 60 chưa lọc máu: statin (± ezetimib); 18–49 tuổi có nguy cơ tim mạch. Không KHỞI TRỊ statin ở người đang lọc máu',{wt:'Không tính theo cân nặng'}),
 ckd_rosu:R('rosu','giảm nguy cơ tim mạch','Như atorvastatin; chú ý giới hạn theo CrCl',{wt:'Không tính theo cân nặng'}),
 ckd_nahco3:R('nahco3','toan chuyển hóa mạn','HCO₃ máu < 18 mmol/L (cân nhắc điều trị); không để vượt giới hạn trên bình thường',{wt:'Không tính theo cân nặng'}),
 ckd_patir:R('patir','tăng K mạn để duy trì ức chế RAS','Tăng K tái diễn giúp tiếp tục thuốc bảo vệ thận',{wt:'Không tính theo cân nặng'}),
 ckd_fes:R('fes','thiếu máu thiếu sắt','Thiếu máu do CKD có thiếu sắt (theo KDIGO Anemia 2026)',{wt:'Không tính theo cân nặng'}),
 ckd_fcm:R('fcm','thiếu máu thiếu sắt cần sắt TM','Không dung nạp/không đáp ứng sắt uống; CKD nặng',{wt:'Cân nặng thực tế (giới hạn mg/kg theo tờ HDSD)'}),
 ckd_epo:R('epo','thiếu máu do CKD','Hb thấp sau khi đã điều chỉnh thiếu sắt và nguyên nhân khác; không nhằm Hb ≥ 11,5 g/dL',{wt:'Cân nặng thực tế (IU/kg)'}),
 ckd_sevel:R('sevel','tăng phosphat máu','Phosphat tăng dai dẳng/tiến triển ở CKD G3a–G5D',{wt:'Không tính theo cân nặng'}),
 ckd_calcitriol:R('calcitriol','cường cận giáp thứ phát','CKD G4–G5 có cường cận giáp nặng, tiến triển (không dùng thường quy ở G3a–G3b)',{wt:'Không tính theo cân nặng'}),
 ckd_furo:R('furo','quá tải dịch/THA phụ thuộc thể tích','Phù, THA kháng trị do quá tải; eGFR thấp cần liều cao hơn',{wt:'Không tính theo cân nặng'}),
 ckd_amlo:R('amlo','tăng huyết áp','THA chưa đạt đích sau ức chế RAS hoặc khi không dùng được RAS',{wt:'Không tính theo cân nặng'})
});
LEC.ckd={title:'Bệnh thận mạn (CKD) người lớn',upd:'22/12/2026',
quick:{order:[['target','Mục tiêu điều trị','prio'],['mon','Theo dõi định kỳ','mon'],['alarm','Dấu hiệu cần khám lại sớm/cấp cứu','dang'],['now','Việc cần làm ở lần khám đầu','caut'],['avoid','Sai lầm cần tránh','caut'],['call','Chuyển chuyên khoa thận khi','mon'],['icu','Nhập viện/cấp cứu khi','dang']],
 target:['HA tâm thu < 120 mmHg nếu dung nạp (đo chuẩn); cá thể hóa ở người cao tuổi/hạ HA tư thế'+s('kdigo_bp21'),'Giảm albumin niệu ≥ 30% (A2–A3)','Bốn trụ bảo vệ thận theo chỉ định: ức chế RAS – SGLT2i – finerenone (ĐTĐ type 2) – GLP-1 RA (ĐTĐ type 2)','HbA1c cá thể hóa 6,5–8,0% (ĐTĐ)','Natri < 2 g/ngày; đạm 0,8 g/kg/ngày ở G3–G5 (tránh > 1,3 g/kg/ngày)','Statin cho người ≥ 50 tuổi chưa lọc máu'],
 mon:['eGFR + UACR: số lần/năm theo ô màu bảng CGA (1–4 lần/năm)','K, creatinin 2–4 tuần sau khởi trị/tăng liều RAS, MRA, finerenone','Hb, HCO₃, Ca, phosphat, PTH theo giai đoạn','KFRE mỗi lần có eGFR + UACR (G3–G5)'],
 alarm:['eGFR giảm nhanh (> 25% kèm đổi giai đoạn, hoặc giảm > 5 mL/phút/năm) hoặc creatinin tăng cấp → AKI trên nền CKD','K ≥ 6,0 mmol/L; HCO₃ < 18 mmol/L','Phù/khó thở, HA không kiểm soát','Triệu chứng ure: buồn nôn, ngứa, chán ăn, lú lẫn, viêm màng ngoài tim','Ốm cấp (nôn, tiêu chảy, sốt) khi đang dùng RAS/SGLT2i/metformin/lợi tiểu – tạm ngừng ("ngày ốm")'],
 now:['Xác nhận CKD (> 3 tháng), phân loại CGA (nguyên nhân – G – A)','Tìm nguyên nhân: ĐTĐ, THA, bệnh cầu thận, thận đa nang, tắc nghẽn, thuốc','UACR, tổng phân tích nước tiểu, siêu âm thận','Rà soát thuốc: NSAID, liều thuốc theo chức năng thận'],
 avoid:['Ngừng ức chế RAS khi creatinin tăng ≤ 30% sau khởi trị','Ngừng SGLT2i vì eGFR giảm sớm có hồi phục','Dùng eGFR thay CrCl khi tờ HDSD quy định CrCl','Phối hợp ACEi + ARB','Bắt đầu lọc máu chỉ vì một giá trị eGFR khi không có triệu chứng','NSAID kéo dài'],
 call:['eGFR < 30 (G4–G5)','UACR ≥ 300 mg/g (A3) hoặc UPCR ≥ 500 mg/g','KFRE 5 năm 3–5% trở lên','eGFR giảm nhanh; tiểu máu không giải thích; trụ hồng cầu','THA kháng trị (≥ 4 thuốc); tăng K dai dẳng','Bệnh thận di truyền, sỏi tái phát, CKD không rõ nguyên nhân'],
 icu:['Tăng K có biến đổi điện tim, toan nặng, phù phổi','Biến chứng ure (bệnh não, viêm màng ngoài tim)','AKI trên nền CKD giai đoạn 2–3 – xem bài AKI']},
s:{
1:H.h('Định nghĩa')+H.p('Bất thường cấu trúc hoặc chức năng thận kéo dài > 3 tháng và ảnh hưởng sức khỏe: eGFR < 60 mL/phút/1,73 m² HOẶC dấu chứng tổn thương thận (albumin niệu ≥ 30 mg/g [≥ 3 mg/mmol], bất thường cặn lắng, rối loạn ống thận, bất thường mô bệnh học/hình ảnh, tiền sử ghép thận)'+s('kdigo_ckd24','Ch.1')+'.')+
 H.h('Phân loại CGA')+H.tb(['Thành phần','Phân nhóm'],[
  ['C – Nguyên nhân','ĐTĐ, THA, bệnh cầu thận, ống – kẽ, nang/di truyền, tắc nghẽn, không rõ'],
  ['G – eGFR (mL/phút/1,73 m²)','G1 ≥ 90 · G2 60–89 · G3a 45–59 · G3b 30–44 · G4 15–29 · G5 < 15'],
  ['A – UACR','A1 < 30 mg/g (< 3 mg/mmol) · A2 30–300 mg/g (3–30 mg/mmol) · A3 > 300 mg/g (> 30 mg/mmol)']])+
 H.h('Ai cần tầm soát')+H.ul(['ĐTĐ, THA, bệnh tim mạch, béo phì','Tiền sử AKI, sỏi thận, bệnh tự miễn, gout','Gia đình có bệnh thận, thận đa nang','Dùng thuốc độc thận lâu dài (lithium, NSAID, CNI)'])+
 H.p('Tầm soát bằng eGFR (creatinin) + UACR mẫu nước tiểu buổi sáng. Albumin niệu bất thường cần xác nhận lại (2/3 mẫu trong 3–6 tháng).'),
2:H.h('Tiếp cận ở lần khám')+H.ol(['Có AKI chồng lên CKD? (creatinin tăng so với nền gần đây, ốm cấp) → bài AKI','Xác nhận mạn tính (> 3 tháng) và phân giai đoạn CGA','Tìm nguyên nhân và yếu tố có thể đảo ngược','Đánh giá nguy cơ: tiến triển (KFRE), tim mạch','Lập kế hoạch: bốn trụ, HA, lipid, ĐTĐ, biến chứng, tần suất theo dõi'])+
 H.tb(['Tình trạng','Biểu hiện','Hướng'],[
  ['Không ổn định','K ≥ 6,5/biến đổi điện tim, phù phổi, toan nặng, ure có triệu chứng, creatinin tăng cấp','Cấp cứu/nhập viện – xử trí như AKI/biến chứng'],
  ['Ổn định – G1–G3a','Thường không triệu chứng','Điều trị nguyên nhân + bảo vệ thận – tim; theo dõi tuyến cơ sở'],
  ['Ổn định – G3b–G4','Thiếu máu, toan, rối loạn khoáng xương bắt đầu','Bổ sung điều trị biến chứng; chuyển chuyên khoa thận (G4)'],
  ['Ổn định – G5','Có thể có triệu chứng ure','Chuẩn bị điều trị thay thế thận hoặc điều trị bảo tồn tối đa']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Ban đầu</b>','','','',''],
  ['Creatinin → eGFR CKD-EPI 2021 '+H.c('egfr','Tính eGFR'),'Mọi bệnh nhân','mL/phút/1,73 m²','Phân giai đoạn G','Lặp lại để xác nhận > 3 tháng'],
  ['UACR '+H.c('upcr','Quy đổi UACR/UPCR'),'Mọi bệnh nhân','mg/g hoặc mg/mmol','Phân giai đoạn A; nguy cơ tiến triển/tim mạch','A2–A3: ức chế RAS ± SGLT2i; xác nhận bằng 2/3 mẫu'],
  ['Tổng phân tích + cặn lắng','Mọi bệnh nhân','Hồng cầu, trụ','Bệnh cầu thận','Tiểu máu không giải thích → chuyên khoa'],
  ['Siêu âm thận','Hầu hết bệnh nhân','Kích thước, nang, ứ nước','Nguyên nhân cấu trúc; thận nhỏ gợi ý mạn','—'],
  ['Na, K, HCO₃','Mọi bệnh nhân','K > 5,5; HCO₃ < 18 mmol/L','Biến chứng','Điều chỉnh thuốc, chế độ ăn'],
  ['<b>Xác nhận chức năng thận</b>','','','',''],
  ['Cystatin C → eGFRcr-cys','Khi eGFR creatinin kém tin cậy (khối cơ bất thường, cắt cụt, suy kiệt, ăn chay, vận động viên) hoặc cần quyết định quan trọng','mL/phút/1,73 m²','Chính xác hơn eGFR creatinin đơn thuần'+s('kdigo_ckd24','1.2'),'Dùng eGFRcr-cys để phân giai đoạn/quyết định thuốc'],
  ['Đo GFR (độ thanh thải chất đánh dấu)','Khi cần chính xác cao (hiến thận, thuốc độc tính hẹp)','—','Chuẩn vàng','Ít sẵn có'],
  ['CrCl Cockcroft–Gault '+H.c('crcl','Tính CrCl'),'Chỉnh liều thuốc mà tờ HDSD quy định CrCl','mL/phút (không chuẩn hóa diện tích da)','Dùng cho liều thuốc','KHÔNG thay bằng eGFR khi tờ HDSD ghi CrCl'],
  ['<b>Biến chứng (theo giai đoạn)</b>','','','',''],
  ['Hb, ferritin, TSAT','G3 trở lên, hoặc có triệu chứng','Hb < 13 (nam), < 12 g/dL (nữ)','Thiếu máu do CKD','Điều chỉnh sắt trước ESA'],
  ['Ca, phosphat, PTH, phosphatase kiềm, 25-OH vitamin D','G3a trở lên','Theo giới hạn phòng xét nghiệm','Rối loạn khoáng – xương','Phosphat cao: chế độ ăn, chất gắn phosphat'],
  ['Lipid','Lúc chẩn đoán','—','Nguy cơ tim mạch','Statin theo tuổi/giai đoạn (không cần đích LDL để chỉnh)'],
  ['HbA1c','ĐTĐ','Kém tin cậy ở G4–G5 (thiếu máu, ESA)','Kiểm soát đường huyết','Bổ sung CGM/glucose khi cần'],
  ['<b>Tiên lượng</b>','','','',''],
  ['KFRE 4 biến (tuổi, giới, eGFR, UACR) '+H.c('kfre','Tính KFRE'),'G3–G5 (eGFR 10–60)','% nguy cơ suy thận cần điều trị thay thế 2 và 5 năm','5 năm ≥ 3–5%: chuyển chuyên khoa; 2 năm > 40%: chuẩn bị điều trị thay thế thận'+s('kdigo_ckd24','2.2')+s('kfre16'),'Không dùng khi AKI hoặc eGFR > 60/< 10']]),
4:H.h('Tiêu chuẩn')+H.p('Bất thường > 3 tháng (xem mục 01). Một giá trị eGFR < 60 đơn lẻ chưa đủ – cần lặp lại; loại trừ AKI.')+
 H.h('Bảng nguy cơ CGA (màu = nguy cơ; số = lần theo dõi/năm)')+H.tb(['eGFR \\ UACR','A1 (< 30)','A2 (30–300)','A3 (> 300)'],[
  ['G1 ≥ 90','Thấp – 1','Trung bình – 1','Cao – 2'],['G2 60–89','Thấp – 1','Trung bình – 1','Cao – 2'],['G3a 45–59','Trung bình – 1','Cao – 2','Rất cao – 3'],['G3b 30–44','Cao – 2','Rất cao – 3','Rất cao – 3'],['G4 15–29','Rất cao – 3','Rất cao – 3','Rất cao – 4+'],['G5 < 15','Rất cao – 4+','Rất cao – 4+','Rất cao – 4+']])+
 H.h('Chẩn đoán phân biệt')+H.tb(['Tình huống','Phân biệt','Gợi ý'],[
  ['AKI/AKD','Creatinin thay đổi trong ngày–tuần','So với nền; thận kích thước bình thường'],
  ['Tăng creatinin không do giảm lọc','Trimethoprim, cimetidin, dolutegravir (ức chế bài tiết ống); ăn nhiều thịt; creatin','Cystatin C bình thường'],
  ['eGFR thấp giả do khối cơ lớn/eGFR cao giả do suy kiệt','Vận động viên, cắt cụt, suy dinh dưỡng','Cystatin C'],
  ['Albumin niệu thoáng qua','Sốt, vận động mạnh, nhiễm trùng tiểu, kinh nguyệt, tăng đường huyết','Xác nhận lại 2/3 mẫu']]),
5:H.h('Nguy cơ tiến triển')+H.ul(['Bảng CGA (mục 04)','KFRE 2 và 5 năm '+H.c('kfre','Tính KFRE'),'Tốc độ giảm eGFR: > 5 mL/phút/năm là nhanh'])+
 H.h('Nguy cơ tim mạch')+H.p('CKD là yếu tố nguy cơ tim mạch tương đương nhóm nguy cơ cao; phần lớn bệnh nhân tử vong do tim mạch trước khi cần lọc máu.')+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[
  ['Tuyến cơ sở/nội tổng hợp','G1–G3b ổn định, KFRE 5 năm < 3%'],
  ['Chuyên khoa thận','eGFR < 30, A3, KFRE 5 năm ≥ 3–5%, tiến triển nhanh, nguyên nhân không rõ/di truyền, biến chứng khó kiểm soát'],
  ['Chuẩn bị điều trị thay thế thận','KFRE 2 năm > 40% hoặc G5 – tư vấn lựa chọn (thận nhân tạo, lọc màng bụng, ghép, điều trị bảo tồn)'],
  ['Cấp cứu','Biến chứng đe dọa tính mạng']]),
6:H.h('Lần khám đầu')+H.ol(['Lối sống: bỏ thuốc lá, vận động ≥ 150 phút/tuần, giảm cân nếu béo phì, natri < 2 g/ngày, đạm 0,8 g/kg/ngày (G3–G5)','Ngừng/tránh NSAID; rà liều mọi thuốc','Ức chế RAS khi có chỉ định (A2–A3) – '+d('ckd_losar','losartan')+' / '+d('ckd_perin','perindopril')+' / '+d('ckd_rami','ramipril'),'SGLT2i khi eGFR ≥ 20 theo chỉ định – '+d('ckd_empa','empagliflozin')+' / '+d('ckd_dapa','dapagliflozin'),'Statin ở người ≥ 50 tuổi chưa lọc máu – '+d('ckd_atorva','atorvastatin'),'ĐTĐ type 2: '+d('ckd_metf','metformin')+' (eGFR ≥ 30), cân nhắc '+d('ckd_sema','GLP-1 RA')])+s('kdigo_ckd24','Ch.3')+
 H.h('Chuẩn độ (2–4 tuần/lần)')+H.ul(['Ức chế RAS: tăng đến liều tối đa dung nạp; kiểm tra K, creatinin 2–4 tuần sau mỗi lần chỉnh','Creatinin tăng ≤ 30% trong 4 tuần sau khởi trị/tăng liều: TIẾP TỤC thuốc','Creatinin tăng > 30%: đánh giá giảm thể tích, NSAID, hẹp động mạch thận; giảm liều/tạm ngừng','SGLT2i: eGFR giảm 3–5 mL/phút sớm là huyết động, có hồi phục – không ngừng','Còn albumin niệu ở ĐTĐ type 2 sau RAS tối đa: thêm '+d('ckd_finer','finerenone')+' (eGFR ≥ 25, K bình thường)','HA chưa đạt: thêm '+d('ckd_amlo','chẹn kênh calci')+' hoặc lợi tiểu ('+d('ckd_furo','furosemide')+' khi eGFR thấp/quá tải)'])+
 H.h('Duy trì')+H.ul(['Theo dõi theo bảng CGA; KFRE định kỳ','Điều trị biến chứng khi xuất hiện (mục 07)','Tiêm phòng cúm, phế cầu, viêm gan B (G4–G5 chuẩn bị lọc máu)','Kế hoạch "ngày ốm": tạm ngừng RAS, SGLT2i, metformin, lợi tiểu, NSAID khi nôn/tiêu chảy/sốt; dùng lại sau 24–48 giờ ăn uống bình thường'])+
 H.p('Mở '+H.tab('now','tab ĐIỀU TRỊ THEO BỆNH NHÂN')+' để chọn thuốc và liều theo eGFR/CrCl cụ thể của bệnh nhân.'),
7:H.h('A. Bốn trụ bảo vệ thận – chỉ định và thận trọng')+s('kdigo_ckd24','3.6–3.8')+H.tb(['Thuốc','Chỉ định chính','Ngưỡng eGFR','Theo dõi/thận trọng'],[
  [d('ckd_losar','ACEi hoặc ARB'),'ĐTĐ + A2–A3; không ĐTĐ + A3 (A2: gợi ý); THA','Dùng được ở mọi eGFR; tiếp tục khi eGFR < 30','K, creatinin 2–4 tuần; tiếp tục nếu creatinin tăng ≤ 30%; không phối hợp ACEi + ARB; chống chỉ định khi có thai'],
  [d('ckd_empa','SGLT2i'),'ĐTĐ type 2; không ĐTĐ có UACR ≥ 200 mg/g hoặc suy tim; eGFR 20–45 dù UACR thấp (gợi ý)','Khởi trị eGFR ≥ 20; tiếp tục đến khi lọc máu','Nhiễm trùng sinh dục, nhiễm toan ceton (ĐTĐ), giảm thể tích; ngừng tạm khi ốm/phẫu thuật'],
  [d('ckd_finer','Finerenone'),'ĐTĐ type 2 còn albumin niệu ≥ 30 mg/g dù RAS tối đa','eGFR ≥ 25','K ≤ 4,8 để tăng liều; tạm ngừng khi K > 5,5'],
  [d('ckd_sema','GLP-1 RA (semaglutide)'),'ĐTĐ type 2 – kiểm soát đường huyết, giảm nguy cơ tim mạch, lợi ích thận','Không chỉnh theo eGFR','Mất nước do nôn/tiêu chảy → AKI; tiền sử ung thư tuyến giáp thể tủy'],
  [d('ckd_atorva','Statin'),'≥ 50 tuổi chưa lọc máu; 18–49 tuổi có nguy cơ','Atorvastatin không chỉnh liều; rosuvastatin giới hạn theo CrCl','Không khởi trị ở người đang lọc máu; tiếp tục nếu đã dùng']])+
 H.h('B. Theo nguyên nhân')+H.tb(['Nguyên nhân','Điểm riêng'],[
  ['ĐTĐ','Bốn trụ; HbA1c cá thể hóa; metformin theo eGFR; chú ý hạ đường huyết khi eGFR thấp (insulin, sulfonylurê)'],
  ['THA','HA tâm thu < 120 mmHg nếu dung nạp; RAS khi có albumin niệu'],
  ['Bệnh cầu thận','Điều trị đặc hiệu (xem bài Hội chứng thận hư; viêm cầu thận – chuyên khoa thận); hỗ trợ RAS, SGLT2i'],
  ['Thận đa nang','Kiểm soát HA; tolvaptan cho thể tiến triển nhanh (chuyên khoa)'],
  ['Tắc nghẽn/sỏi','Giải quyết tắc nghẽn; phòng sỏi tái phát'],
  ['Không rõ','Chuyên khoa thận; cân nhắc sinh thiết/gen']])+
 H.h('C. Biến chứng')+H.tb(['Biến chứng','Xử trí'],[
  ['Tăng K','Chế độ ăn, điều chỉnh thuốc gây tăng K (không phải RAS trước tiên), lợi tiểu, chất gắn K ('+d('ckd_patir','patiromer')+' – bệnh viện không có; Kalimate/Kayexalate chỉ ngắn ngày) để duy trì RAS; điều trị toan'],
  ['Toan chuyển hóa','HCO₃ < 18 mmol/L: cân nhắc '+d('ckd_nahco3','natri bicarbonat uống')+'; theo dõi phù/HA do tải natri'],
  ['Thiếu máu','Tìm nguyên nhân; sắt ('+d('ckd_fes','uống')+' / '+d('ckd_fcm','TM')+') trước; '+d('ckd_epo','ESA')+' khi cần, không nhằm Hb ≥ 11,5 g/dL'+s('kdigo_an26')],
  ['Rối loạn khoáng – xương','Hạn chế phosphat ăn uống; '+d('ckd_sevel','chất gắn phosphat không calci')+' khi phosphat tăng tiến triển; '+d('ckd_calcitriol','calcitriol')+' cho cường cận giáp nặng ở G4–G5'],
  ['Quá tải dịch/THA','Hạn chế muối, '+d('ckd_furo','lợi tiểu quai')],
  ['Tăng acid uric','Không điều trị tăng acid uric không triệu chứng để làm chậm CKD; gout: điều trị theo hướng dẫn gout']])+
 H.h('D. Điều trị thay thế thận – thời điểm')+H.ul(['Chuẩn bị (tư vấn, đường vào mạch máu/catheter lọc màng bụng, đánh giá ghép) khi KFRE 2 năm > 40% hoặc eGFR < 15–20 tiến triển','Bắt đầu khi có triệu chứng/dấu hiệu: viêm thanh mạc, rối loạn toan kiềm/điện giải khó kiểm soát, ngứa, không kiểm soát được thể tích/HA, suy dinh dưỡng tiến triển, suy giảm nhận thức – thường ở eGFR 5–10 nhưng KHÔNG dựa vào một ngưỡng eGFR','Điều trị bảo tồn tối đa (không lọc máu) là lựa chọn hợp lý cho người cao tuổi nhiều bệnh – quyết định chia sẻ'])+s('kdigo_ckd24','Ch.5')+
 H.h('E. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','eGFR giảm theo tuổi – đánh giá theo albumin niệu và xu hướng; đích HA cá thể hóa (hạ HA tư thế, té ngã); nguy cơ hạ đường huyết'],
  ['Suy tim','RAS/ARNI, SGLT2i, MRA có lợi kép; theo dõi K chặt; lợi tiểu theo thể tích'],
  ['Xơ gan','eGFR creatinin ước tính quá cao (khối cơ ít) → cystatin C; tránh NSAID; thận trọng RAS khi cổ trướng/HA thấp'],
  ['ĐTĐ','Bốn trụ; chỉnh insulin/sulfonylurê; metformin theo eGFR'],
  ['Đa bệnh/đa thuốc','Rà soát thuốc mỗi lần khám; ưu tiên thuốc có lợi ích kép; tránh tương tác tăng K'],
  ['Có thai/dự định có thai','Ngừng ACEi/ARB, SGLT2i, finerenone, statin; hội chẩn sản – thận'],
  ['Đang lọc máu','Không khởi trị statin; SGLT2i ngừng khi lọc máu; liều thuốc theo phương thức lọc – đơn vị thận']]),
8:H.p('Liều lấy từ cơ sở dữ liệu đã kiểm định của module CKD (tờ HDSD + KDIGO). Chạm tên thuốc để mở bảng đầy đủ.')+H.box('caut','Liều theo chức năng thận: tờ HDSD quy định CrCl (Cockcroft–Gault) thì dùng CrCl; quy định eGFR thì dùng eGFR. Không thay thế lẫn nhau. Người rất nhỏ/rất lớn: eGFR tuyệt đối (mL/phút, không chuẩn hóa 1,73 m²) phù hợp hơn cho liều.')+
 H.tb(['Nhóm','Thuốc'],[['Ức chế RAS',d('ckd_losar')+' · '+d('ckd_perin')+' · '+d('ckd_rami')],['SGLT2i',d('ckd_empa')+' · '+d('ckd_dapa')],['nsMRA',d('ckd_finer')],['ĐTĐ',d('ckd_metf')+' · '+d('ckd_sema')],['Lipid',d('ckd_atorva')+' · '+d('ckd_rosu')],['HA/thể tích',d('ckd_amlo')+' · '+d('ckd_furo')],['Biến chứng',d('ckd_nahco3')+' · '+d('ckd_patir')+' · '+d('ckd_fes')+' · '+d('ckd_fcm')+' · '+d('ckd_epo')+' · '+d('ckd_sevel')+' · '+d('ckd_calcitriol')]]),
9:H.h('Định nghĩa trong CKD')+H.tb(['Thuật ngữ','Định nghĩa thực hành'],[
  ['Tiến triển','Giảm một bậc G kèm eGFR giảm ≥ 25% so với nền; tiến triển nhanh: giảm > 5 mL/phút/1,73 m²/năm'],
  ['Không đáp ứng albumin niệu','UACR giảm < 30% sau chuẩn độ RAS tối đa dung nạp'],
  ['THA kháng trị','HA không đạt dù ≥ 3 thuốc (gồm lợi tiểu) liều tối ưu – loại trừ đo sai, không tuân thủ, quá tải muối'],
  ['"Tái phát" – đợt mất bù','AKI chồng CKD, tăng K, quá tải khi ốm cấp']])+
 H.h('Khi CKD tiến triển dù điều trị')+H.ol(['Tuân thủ thuốc, muối, NSAID ẩn (thuốc không kê đơn, thuốc nam)','HA đo tại nhà/24 giờ','Nguyên nhân mới: tắc nghẽn, hẹp động mạch thận, bệnh cầu thận chồng lên','Albumin niệu còn cao: tối ưu bốn trụ','Chuyển chuyên khoa thận, tính KFRE, lập kế hoạch điều trị thay thế']),
10:H.tb(['Nội dung','Tần suất'],[
  ['eGFR + UACR','Theo bảng CGA: 1–4+ lần/năm'],
  ['K, creatinin','2–4 tuần sau khởi trị/tăng liều RAS, MRA, finerenone, lợi tiểu'],
  ['Hb','G3: hằng năm; G4–G5: 2 lần/năm (thường xuyên hơn khi điều trị)'],
  ['Ca, phosphat, PTH','Theo giai đoạn (G3–G5D)'],
  ['HbA1c (ĐTĐ)','3–6 tháng'],
  ['KFRE','Mỗi lần có eGFR + UACR (G3–G5)']])+
 H.h('Tái khám sớm khi')+H.ul(['Ốm cấp, nôn, tiêu chảy, sốt – áp dụng "ngày ốm"','Phù, khó thở, HA rất cao','Yếu cơ, hồi hộp (K)','Ngứa, buồn nôn, chán ăn, lú lẫn (ure)']),
13:''},
treeIntro:H.p('Sơ đồ từ phát hiện eGFR thấp/albumin niệu đến kế hoạch điều trị.'),
tree:{start:'q0',n:{
 q0:{short:'Cấp cứu',q:'Có biến chứng cấp (K ≥ 6,5/biến đổi điện tim, phù phổi, toan nặng, triệu chứng ure) hoặc creatinin tăng cấp so với nền gần đây?',y:'e_acute',n:'q1',u:'e_need0'},
 q1:{short:'> 3 tháng',q:'Bất thường (eGFR < 60 hoặc UACR ≥ 30 mg/g) đã kéo dài > 3 tháng?',y:'q2',n:'e_repeat',u:'e_repeat'},
 q2:{short:'eGFR tin cậy',q:'eGFR creatinin có đáng tin (khối cơ bình thường, không suy kiệt/cắt cụt/xơ gan)?',y:'q3',n:'e_cys',u:'e_cys'},
 q3:{short:'Albumin niệu',q:'UACR ≥ 30 mg/g (A2–A3)?',y:'q4',n:'q5'},
 q4:{short:'ĐTĐ type 2',q:'Bệnh nhân có ĐTĐ type 2?',y:'e_dm',n:'e_nodm'},
 q5:{short:'eGFR < 60',q:'eGFR < 60 (G3a trở xuống) với A1?',y:'e_g3a1',n:'e_low'},
 e_acute:{dx:'CKD có biến chứng cấp hoặc AKI chồng CKD',next:'Xử trí như bài AKI/tăng K; tìm yếu tố khởi phát',tx:'Tạm ngừng thuốc gây hại khi ốm cấp; xử trí K, quá tải, toan',re:'Theo mức độ',esc:'Biến chứng đe dọa tính mạng → hồi sức/lọc máu',sec:2},
 e_need0:{dx:'Chưa đủ dữ kiện',next:'K, điện tim, creatinin so với kết quả gần nhất, khám thể tích',tx:'—',re:'Ngay',esc:'—',sec:3},
 e_repeat:{dx:'Chưa xác nhận mạn tính',next:'Lặp eGFR + UACR sau 3 tháng; loại trừ AKI/albumin niệu thoáng qua',tx:'Kiểm soát yếu tố nguy cơ; tránh NSAID',re:'3 tháng',esc:'—',sec:4},
 e_cys:{dx:'eGFR creatinin có thể không chính xác',next:'Cystatin C → eGFRcr-cys (hoặc đo GFR)',tx:'Dùng eGFRcr-cys để phân giai đoạn và quyết định',re:'Khi có kết quả',esc:'—',sec:3},
 e_dm:{dx:'CKD do/kèm ĐTĐ type 2 có albumin niệu',next:'Phân giai đoạn CGA, KFRE; khám đáy mắt',tx:'ACEi/ARB tối đa dung nạp + SGLT2i (eGFR ≥ 20) + statin; thêm finerenone nếu còn albumin niệu (eGFR ≥ 25, K bình thường); GLP-1 RA khi cần',re:'K, creatinin 2–4 tuần sau mỗi bước; UACR 3–6 tháng',esc:'eGFR < 30, A3, KFRE 5 năm ≥ 3–5% → chuyên khoa thận',sec:7,drugs:['ckd_losar','ckd_empa','ckd_finer','ckd_sema']},
 e_nodm:{dx:'CKD không ĐTĐ có albumin niệu',next:'Tìm nguyên nhân (bệnh cầu thận? – cặn lắng, UPCR); KFRE',tx:'ACEi/ARB (A3: khuyến cáo; A2: gợi ý) + SGLT2i (UACR ≥ 200 mg/g hoặc suy tim; eGFR ≥ 20) + statin theo tuổi',re:'K, creatinin 2–4 tuần; UACR 3–6 tháng',esc:'Tiểu máu, UPCR ≥ 500 mg/g, tiến triển nhanh → chuyên khoa',sec:7,drugs:['ckd_losar','ckd_dapa']},
 e_g3a1:{dx:'CKD G3a–G5 albumin niệu A1',next:'Tìm nguyên nhân; KFRE; biến chứng theo giai đoạn',tx:'Kiểm soát HA; SGLT2i khi eGFR 20–45 (gợi ý); statin ≥ 50 tuổi; tránh độc thận; chỉnh liều thuốc',re:'Theo bảng CGA',esc:'eGFR < 30 → chuyên khoa',sec:7,drugs:['ckd_empa','ckd_atorva']},
 e_low:{dx:'Không đủ tiêu chuẩn CKD theo eGFR/UACR (có thể có dấu chứng khác: cặn lắng, hình ảnh)',next:'Xem lại cặn lắng, siêu âm; tầm soát lại hằng năm nếu có nguy cơ',tx:'Kiểm soát yếu tố nguy cơ',re:'Hằng năm',esc:'—',sec:1}}},
cases:[
 {title:'Creatinin tăng sau khởi trị thuốc bảo vệ thận',steps:[
  {h:'Bệnh cảnh',t:'Nam 63 tuổi, ĐTĐ type 2, THA. eGFR 48, UACR 640 mg/g (G3a A3), K 4,6. Bắt đầu losartan 50 mg/ngày.'},
  {h:'Sau 3 tuần',t:'Creatinin 128 → 152 µmol/L (+19%), K 5,0, HA 128/76, không triệu chứng.',ask:{q:'Xử trí?',o:[
   ['Tiếp tục losartan; cân nhắc tăng liều; kiểm tra lại sau 2–4 tuần',true,'Tăng ≤ 30% trong 4 tuần là thay đổi huyết động dự kiến, có lợi lâu dài.'],
   ['Ngừng losartan vì creatinin tăng',false,'Ngừng sai làm mất lợi ích bảo vệ thận.']]}},
  {h:'Thêm SGLT2i',t:'Thêm empagliflozin 10 mg. 4 tuần sau eGFR 48 → 44.',ask:{q:'Đánh giá?',o:[
   ['Giảm sớm có hồi phục, không phải lý do ngừng; theo dõi thể tích (đang dùng lợi tiểu?)',true,'eGFR giảm 3–5 mL/phút sớm là đặc trưng của SGLT2i.'],
   ['Ngừng empagliflozin',false,'Không cần ngừng.']]}},
  {h:'Biến thể nguy hiểm',t:'Bệnh nhân khác: creatinin tăng 45% sau 2 tuần dùng perindopril, đang uống diclofenac và furosemide liều cao, HA 98/60.',ask:{q:'Xử trí?',o:[
   ['Ngừng NSAID, giảm lợi tiểu, tạm giảm/ngừng ACEi; đánh giá giảm thể tích; cân nhắc hẹp động mạch thận nếu không giải thích được',true,'Tăng > 30% cần tìm nguyên nhân, không chấp nhận như dự kiến.'],
   ['Tiếp tục vì ACEi bảo vệ thận',false,'Vượt ngưỡng 30% kèm HA thấp và NSAID – nguy cơ AKI.']]}}]},
 {title:'CKD G4 người cao tuổi – quyết định điều trị thay thế',steps:[
  {h:'Bệnh cảnh',t:'Nữ 81 tuổi, CKD G4 (eGFR 18), UACR 900 mg/g, suy tim, ĐTĐ. KFRE 2 năm 32%, 5 năm 68%. Không triệu chứng ure. Bệnh nhân lo về chạy thận.',ask:{q:'Kế hoạch phù hợp?',o:[
   ['Chuyên khoa thận; tư vấn quyết định chia sẻ: chuẩn bị lọc máu hoặc điều trị bảo tồn tối đa; chưa lọc máu khi không triệu chứng',true,'Bắt đầu theo triệu chứng, không theo ngưỡng eGFR; người cao tuổi nhiều bệnh có thể chọn điều trị bảo tồn.'],
   ['Bắt đầu lọc máu ngay vì eGFR < 20',false,'Không bắt đầu chỉ vì eGFR.']]}},
  {h:'Thuốc',t:'Đang dùng: perindopril 5 mg, empagliflozin 10 mg, metformin 1000 mg × 2, glibenclamid 5 mg.',ask:{q:'Điều chỉnh?',o:[
   ['Ngừng metformin (eGFR < 30); đổi glibenclamid (hạ đường huyết kéo dài); tiếp tục perindopril và empagliflozin nếu dung nạp',true,'Metformin chống chỉ định eGFR < 30; sulfonylurê tác dụng dài nguy hiểm ở CKD nặng.'],
   ['Giữ nguyên toàn bộ',false,'Metformin và glibenclamid không phù hợp ở eGFR 18.']]}}]}],
pearls:['CKD = nguyên nhân + G + A: không bao giờ phân giai đoạn thiếu UACR.','Creatinin tăng ≤ 30% sau RAS và eGFR giảm sớm sau SGLT2i là "dấu hiệu thuốc có tác dụng".','Liều thuốc: CrCl hay eGFR – làm theo tờ HDSD, không tự đổi.','KFRE giúp quyết định chuyển chuyên khoa và chuẩn bị lọc máu chính xác hơn ngưỡng eGFR.','"Ngày ốm": tạm ngừng RAS, SGLT2i, metformin, lợi tiểu, NSAID khi nôn/tiêu chảy.'],
refs:[['kdigo_ckd24','Ch.1 định nghĩa, eGFR, cystatin C; Ch.2 KFRE; Ch.3 điều trị; Ch.5 điều trị thay thế thận'],['kdigo_ckd24c','Liều và chỉ định thuốc (module CKD)'],['kdigo_bp21','Đích HA'],['kdigo_an26','Thiếu máu'],['kfre16','KFRE'],['byt2388','Bệnh thận mạn (Việt Nam)','22/12/2026','Đã xác nhận văn bản tồn tại; chưa đối chiếu chi tiết']],
pending:['Đối chiếu chi tiết QĐ 2388/QĐ-BYT (bệnh thận mạn) với khuyến cáo KDIGO 2024','Ngưỡng HbA1c và chiến lược ĐTĐ cập nhật theo KDIGO ĐTĐ–CKD mới nhất','Liều tolvaptan thận đa nang – không đưa vào (chuyên khoa)']
};
LEC.register('ckd');
})();
