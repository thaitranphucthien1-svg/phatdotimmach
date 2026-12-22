/* ===== BÀI GIẢNG: HỘI CHỨNG THẬN HƯ NGƯỜI LỚN (mã 'nephrotic') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d;
/* ---- thuốc theo bệnh cảnh thận hư (tiền tố np_) ---- */
Object.assign(LECD,{
 np_pred:{n:'Prednison / prednisolon (glucocorticoid)',ctx:'Bối cảnh: MCD hoặc FSGS nguyên phát ở người lớn – điều trị khởi đầu',cls:'Glucocorticoid',mech:'Ức chế miễn dịch, ổn định tế bào có chân (podocyte)',form:'Viên nén',str:'Prednisolon 5 mg (phổ biến tại Việt Nam); prednison 5, 20 mg. Prednison và prednisolon tương đương 1:1 theo mg',ind:'MCD người lớn; FSGS nguyên phát có hội chứng thận hư. KHÔNG dùng cho FSGS thứ phát/di truyền (không có lợi, chỉ có hại)',ci:'Nhiễm trùng chưa kiểm soát; cân nhắc phác đồ không/ít steroid khi ĐTĐ khó kiểm soát, loãng xương nặng, loạn thần, béo phì nặng',start:'1 mg/kg/ngày uống 1 lần buổi sáng (tối đa 80 mg/ngày) HOẶC 2 mg/kg cách ngày (tối đa 120 mg/lần)',load:'Không có liều nạp',maint:'Giữ liều cao đến khi lui bệnh hoàn toàn: tối thiểu 4 tuần, tối đa 16 tuần. Bắt đầu giảm liều dần 2 tuần sau khi lui bệnh; tổng thời gian dùng glucocorticoid đến khoảng 24 tuần (MCD)',max:'80 mg/ngày (liều hằng ngày) · 120 mg/lần (liều cách ngày)',route:'Uống',interval:'1 lần/ngày buổi sáng (hoặc cách ngày)',dur:'Liều cao ≤ 16 tuần; tổng ≈ 24 tuần (MCD). Phác đồ giảm liều cụ thể: hướng dẫn không quy định – theo đơn vị thận',renal:'Không chỉnh liều theo eGFR',aki:'Không chỉnh liều; AKI trong MCD thường do giảm thể tích/hoại tử ống thận – xử trí nguyên nhân',hd:'Không cần bổ sung sau lọc',hep:'Prednison cần chuyển hóa ở gan thành prednisolon – suy gan nặng ưu tiên prednisolon',ae:'Tăng đường huyết, tăng HA, loãng xương, loét dạ dày, nhiễm trùng (kể cả PJP), loạn thần, mất ngủ, đục thủy tinh thể, suy thượng thận khi ngừng đột ngột',ia:'Thuốc cảm ứng CYP3A4 (rifampicin) giảm tác dụng; NSAID tăng loét; insulin/thuốc hạ đường huyết cần chỉnh',lab:'Glucose máu, HA, cân nặng, protein niệu (UPCR) mỗi 1–2 tuần lúc đầu; albumin, creatinin',reduce:'Sau lui bệnh 2 tuần; khi tác dụng phụ nặng cân nhắc chuyển thuốc tiết kiệm steroid',stop:'Không đáp ứng sau 16 tuần (kháng steroid) → không kéo dài, chuyển hướng điều trị; nhiễm trùng nặng: hội chẩn chuyên khoa thận',resume:'Tái phát không thường xuyên: điều trị lại tương tự đợt đầu nhưng liều thấp hơn và ngắn hơn',wt:'Hướng dẫn tính theo mg/kg nhưng không quy định loại cân nặng. Phù làm tăng cân – thực hành thường dùng cân nặng khô ước tính (trước phù). Chờ thẩm định',note:'Kèm bảo vệ dạ dày khi có nguy cơ, dự phòng loãng xương, cân nhắc dự phòng PJP khi liều cao kéo dài (liều dự phòng: chờ xác minh)',src:['kdigo_gd21','kdigo_gd21_mcd','kdigo_gn12']},
 np_losar:{rx:'losar',ctx:'Bối cảnh: giảm protein niệu và kiểm soát HA trong bệnh cầu thận',ind:'Protein niệu > 0,5 g/ngày do bệnh cầu thận (kể cả khi HA bình thường nếu dung nạp). Ở MCD đáp ứng steroid nhanh: lợi ích ít, có thể chưa cần',aki:'Tạm ngừng khi AKI, giảm thể tích, tụt HA (thường gặp khi lợi tiểu mạnh ở thận hư)',reduce:'Creatinin tăng > 30% sau khởi trị, K ≥ 6,0, HA thấp có triệu chứng',resume:'Khi hết giảm thể tích/AKI và creatinin ổn định',wt:'Không tính theo cân nặng',src:['kdigo_gd21']},
 np_rami:{rx:'rami',ctx:'Bối cảnh: giảm protein niệu trong bệnh cầu thận (thay thế ARB)',ind:'Như losartan – chọn MỘT thuốc ức chế RAS, không phối hợp ACEi + ARB',aki:'Tạm ngừng khi AKI/giảm thể tích',wt:'Không tính theo cân nặng',src:['kdigo_gd21']},
 np_furo:{rx:'furo',ctx:'Bối cảnh: phù trong hội chứng thận hư',ind:'Phù có ý nghĩa lâm sàng. Lợi tiểu quai là lựa chọn đầu tay; ăn giảm muối',maint:'Dùng 2 lần/ngày (tác dụng ngắn). Đích giảm 0,5–1 kg/ngày; tránh giảm thể tích nội mạch',note:'Kháng lợi tiểu ở thận hư: chuyển đường TM, phối hợp lợi tiểu thiazid/amilorid/acetazolamid (chặn nhiều đoạn nephron). Liều phối hợp cụ thể: chờ xác minh. Albumin máu thấp và protein trong lòng ống làm giảm đáp ứng',stop:'Tụt HA tư thế, creatinin tăng, hạ Na/K; khi đã đạt cân nặng khô',wt:'Không tính theo cân nặng',src:['kdigo_gd21']},
 np_alb:{n:'Albumin người 20%',ctx:'Bối cảnh: hội chứng thận hư – KHÔNG cùng chỉ định với xơ gan',ok:false,cls:'Dung dịch keo',ind:'KHÔNG dùng thường quy. Chỉ cân nhắc khi phù kháng lợi tiểu kèm giảm thể tích nội mạch rõ/AKI trước thận, hoặc tụt HA – quyết định cá thể với chuyên khoa thận',ci:'Quá tải dịch, phù phổi, suy tim mất bù',ae:'Quá tải tuần hoàn, phù phổi; tác dụng tạm thời vì albumin mất nhanh qua nước tiểu',lab:'HA, nước tiểu, cân nặng, SpO₂',stop:'Có dấu hiệu quá tải',wt:'—',note:'Liều và tốc độ albumin trong thận hư chưa được chuẩn hóa – CHỜ XÁC MINH, chặn sử dụng phần liều. Không áp dụng liều albumin của xơ gan (tháo dịch, SBP, HRS)',src:['kdigo_gd21']},
 np_atorva:{rx:'atorva',ctx:'Bối cảnh: rối loạn lipid do hội chứng thận hư kéo dài',ind:'Cân nhắc khi thận hư kéo dài/kháng trị hoặc nguy cơ tim mạch cao; MCD đáp ứng nhanh có thể chưa cần',ia:'Ciclosporin làm tăng nồng độ statin – nguy cơ tiêu cơ vân',wt:'Không tính theo cân nặng',src:['kdigo_gd21']},
 np_ac:{n:'Kháng đông dự phòng (heparin TLPT thấp / kháng vitamin K)',ctx:'Bối cảnh: dự phòng huyết khối trong hội chứng thận hư',ok:false,cls:'Kháng đông',ind:'Cân nhắc khi albumin máu thấp (ngưỡng ~25 g/L đo bằng BCG trong bệnh cầu thận màng) kèm nguy cơ huyết khối cao và nguy cơ chảy máu thấp – quyết định theo thuật toán KDIGO 2021 và công cụ ước tính chảy máu',ci:'Nguy cơ chảy máu cao, chảy máu đang tiến triển, giảm tiểu cầu nặng',ae:'Chảy máu',lab:'Tiểu cầu, chức năng thận, INR (kháng vitamin K)',note:'Liều, ngưỡng chính xác và lựa chọn thuốc: CHỜ XÁC MINH toàn văn Hình KDIGO 2021 (bệnh cầu thận màng) – chặn sử dụng phần liều. Đã có huyết khối: điều trị liều điều trị theo phác đồ huyết khối',src:['kdigo_gd21']},
 np_ritux:{n:'Rituximab',ctx:'Bối cảnh: bệnh cầu thận màng nguy cơ trung bình/cao; MCD/FSGS tái phát thường xuyên – phụ thuộc steroid',ok:false,cls:'Kháng thể đơn dòng kháng CD20',ind:'Do chuyên khoa thận chỉ định',ci:'Nhiễm trùng hoạt động; viêm gan B hoạt động (tầm soát HBsAg, anti-HBc trước dùng)',ae:'Phản ứng truyền, nhiễm trùng, giảm IgG, tái hoạt viêm gan B',lab:'HBV, IgG, CD19/CD20 theo đơn vị; anti-PLA2R theo dõi đáp ứng miễn dịch ở bệnh cầu thận màng',note:'Phác đồ liều: CHỜ XÁC MINH – chặn sử dụng',src:['kdigo_gd21']},
 np_cyc:{n:'Cyclophosphamid',ctx:'Bối cảnh: bệnh cầu thận màng nguy cơ rất cao (phối hợp glucocorticoid luân phiên); MCD tái phát thường xuyên',ok:false,cls:'Thuốc alkyl hóa',ind:'Do chuyên khoa thận chỉ định',ci:'Có thai, giảm bạch cầu nặng, nhiễm trùng hoạt động',ae:'Ức chế tủy, viêm bàng quang xuất huyết, vô sinh, ung thư về sau',lab:'Công thức máu định kỳ',note:'Liều và lịch: CHỜ XÁC MINH – chặn sử dụng',src:['kdigo_gd21']},
 np_cni:{n:'Thuốc ức chế calcineurin (tacrolimus / ciclosporin)',ctx:'Bối cảnh: FSGS kháng steroid; MCD có chống chỉ định steroid hoặc tái phát; bệnh cầu thận màng',ok:false,cls:'Ức chế calcineurin',ind:'Do chuyên khoa thận chỉ định; theo dõi nồng độ đáy',ci:'eGFR thấp/xơ hóa nặng (cân nhắc), THA không kiểm soát',ae:'Độc thận, tăng HA, tăng K, tăng đường huyết (tacrolimus), rậm lông/phì đại lợi (ciclosporin)',ia:'Rất nhiều tương tác qua CYP3A4 (clarithromycin, azol, diltiazem, rifampicin, bưởi chùm)',lab:'Nồng độ đáy, creatinin, K, glucose',note:'Liều khởi đầu và nồng độ đích: CHỜ XÁC MINH – chặn sử dụng',src:['kdigo_gd21']},
 np_dapa:{rx:'dapa',ctx:'Bối cảnh: protein niệu tồn dư/bệnh thận mạn do bệnh cầu thận',ind:'Cân nhắc khi protein niệu tồn dư và eGFR ≥ 20 sau giai đoạn cấp. Dữ liệu trong hội chứng thận hư đang hoạt động/đang ức chế miễn dịch liều cao còn hạn chế – chờ thẩm định',wt:'Không tính theo cân nặng',src:['kdigo_ckd24c']}
});
LEC.nephrotic={title:'Hội chứng thận hư người lớn',upd:'22/12/2026',
quick:{
 alarm:['Thiểu niệu, creatinin tăng nhanh (AKI) – nhất là sau lợi tiểu mạnh','HA thấp, mạch nhanh, tay chân lạnh: giảm thể tích nội mạch','Đau ngực, khó thở đột ngột, ho ra máu (thuyên tắc phổi); đau hông lưng + tiểu máu (huyết khối TM thận); phù chân một bên (huyết khối TM sâu)','Sốt, đau bụng, phản ứng phúc mạc (viêm phúc mạc tự phát – phế cầu), viêm mô tế bào','Phù phổi/tràn dịch màng phổi lượng nhiều, khó thở'],
 now:['Cân, HA, mạch, nước tiểu 24 giờ; đánh giá thể tích nội mạch (không chỉ nhìn phù)','Xác nhận chẩn đoán: protein niệu (UPCR), albumin máu, lipid; creatinin, điện giải','Tìm nguyên nhân thứ phát: đường huyết/HbA1c, HBV, HCV, HIV, ANA, C3/C4, anti-PLA2R; thuốc (NSAID…), ung thư theo tuổi','Hội chẩn chuyên khoa thận về sinh thiết thận'],
 labs:['UPCR (hoặc protein niệu 24 giờ), tổng phân tích nước tiểu + cặn lắng','Albumin, protein máu, cholesterol, triglycerid','Creatinin, eGFR, Na, K, Ca','Anti-PLA2R (nếu sẵn có)','D-dimer/siêu âm Doppler khi nghi huyết khối'],
 tx:['Ăn giảm muối; lợi tiểu quai khi phù ('+d('np_furo','furosemide')+')','Ức chế RAS khi không giảm thể tích/AKI ('+d('np_losar','losartan')+' hoặc '+d('np_rami','ramipril')+')','Điều trị đặc hiệu theo mô bệnh học (MCD/FSGS: '+d('np_pred','glucocorticoid')+'; bệnh cầu thận màng: theo phân tầng nguy cơ)','Cân nhắc dự phòng huyết khối theo albumin và nguy cơ chảy máu ('+d('np_ac','kháng đông')+')'],
 avoid:['Lợi tiểu mạnh khi giảm thể tích nội mạch → AKI, huyết khối','Dùng albumin thường quy hoặc áp liều albumin của xơ gan','Steroid liều cao cho FSGS thứ phát/di truyền','Bỏ qua tầm soát HBV trước ức chế miễn dịch','Bỏ sót ung thư/thuốc khi chẩn đoán bệnh cầu thận màng'],
 call:['Hội chẩn chuyên khoa thận: mọi trường hợp thận hư người lớn lần đầu (chỉ định sinh thiết)','AKI, tiểu máu + trụ hồng cầu (gợi ý viêm cầu thận), giảm bổ thể','Nghi huyết khối TM thận/thuyên tắc phổi'],
 icu:['Thuyên tắc phổi có rối loạn huyết động','Phù phổi/suy hô hấp','Sốc (nhiễm trùng hoặc giảm thể tích) không đáp ứng bù dịch ban đầu','AKI có chỉ định lọc máu cấp cứu']},
s:{
1:H.h('Khi nào nghĩ đến')+H.ul(['Phù mềm, ấn lõm, khởi phát bán cấp – mặt (buổi sáng), chi dưới, có thể phù toàn thân, tràn dịch đa màng','Nước tiểu nhiều bọt','Tình cờ: protein niệu nhiều trên que thử/UPCR, albumin máu thấp, cholesterol cao','Biến chứng là biểu hiện đầu tiên: huyết khối, nhiễm trùng, AKI'])+
 H.h('Định nghĩa')+H.p('Hội chứng thận hư = protein niệu > 3,5 g/24 giờ (hoặc UPCR > 3,5 g/g ≈ 350 mg/mmol) + albumin máu < 30 g/L (thường kèm phù và tăng lipid máu)'+s('kdigo_gd21','Ch.1')+'. Protein niệu ở ngưỡng thận hư nhưng albumin máu bình thường gợi ý FSGS thứ phát (thích nghi).')+
 H.box('caut','Tiểu máu nhiều, trụ hồng cầu, THA mới, creatinin tăng → nghĩ hội chứng viêm thận/viêm cầu thận tiến triển nhanh – cần chuyên khoa thận sớm (sinh thiết, C3/C4, ANCA, anti-GBM, ANA).')+
 H.h('Nhóm nguy cơ / cần tầm soát')+H.ul(['ĐTĐ lâu năm (bệnh thận ĐTĐ – nguyên nhân thứ phát hàng đầu)','Viêm gan B, C, HIV, giang mai','Lupus, bệnh hệ thống, amyloidosis, đa u tủy (≥ 50 tuổi)','Thuốc: NSAID (MCD), muối vàng, penicillamin, pamidronat, lithium','Ung thư (bệnh cầu thận màng, MCD liên quan u lympho)','Béo phì, thận độc nhất, sinh non (FSGS thích nghi)']),
2:H.h('Hỏi bệnh')+H.ul(['Thời gian khởi phát, tốc độ tăng cân, lượng nước tiểu','Thuốc đã dùng (NSAID, thuốc nam, lợi tiểu), nhiễm trùng gần đây','Triệu chứng hệ thống: phát ban, đau khớp, rụng tóc, sốt; sụt cân, hạch (ung thư)','Tiền sử ĐTĐ, viêm gan, gia đình có bệnh thận (FSGS di truyền)','Đau ngực/khó thở, đau hông lưng, phù chân một bên'])+
 H.h('Khám')+H.ul(['Cân nặng, HA tư thế, mạch – đánh giá thể tích nội mạch','Phù: vị trí, mức độ; tràn dịch màng phổi, cổ trướng','Dấu hiệu huyết khối TM sâu, viêm mô tế bào','Dấu hiệu bệnh hệ thống'])+
 H.h('Rẽ nhánh theo huyết động')+H.tb(['Tình trạng','Biểu hiện','Hướng xử trí'],[
  ['Không ổn định','Tụt HA, thiểu niệu, AKI; hoặc thuyên tắc phổi, suy hô hấp; sốc nhiễm trùng','Hồi sức theo nguyên nhân; ngừng lợi tiểu/ức chế RAS khi giảm thể tích; tìm nhiễm trùng; hội chẩn thận ± hồi sức '+H.go(6)],
  ['Ổn định, phù nhiều','Phù toàn thân, HA bình thường/cao, creatinin ổn','Nhập viện hoặc ngoại trú theo khả năng theo dõi; lợi tiểu thận trọng; làm hồ sơ chẩn đoán nguyên nhân'],
  ['Ổn định, phù nhẹ','Phát hiện tình cờ, creatinin bình thường','Làm xét nghiệm nguyên nhân ngoại trú, chuyển chuyên khoa thận để sinh thiết']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Ban đầu</b>','','','',''],
  ['UPCR (mẫu nước tiểu bất kỳ)','Mọi bệnh nhân','> 3,5 g/g (> 350 mg/mmol): ngưỡng thận hư','Định lượng; theo dõi đáp ứng','Protein niệu 24 giờ khi cần chính xác (UPCR sai khi khối cơ bất thường)'],
  ['Albumin máu','Mọi bệnh nhân','< 30 g/L','Mức độ nặng; nguy cơ huyết khối (thấp hơn → nguy cơ cao hơn)','Ghi rõ phương pháp đo (BCG cho kết quả cao hơn BCP) khi dùng ngưỡng kháng đông'],
  ['Tổng phân tích + cặn lắng nước tiểu','Mọi bệnh nhân','Hồng cầu biến dạng, trụ hồng cầu','Phân biệt thận hư "thuần" và viêm thận','Viêm thận → chuyên khoa thận gấp'],
  ['Creatinin, eGFR, ure, điện giải','Mọi bệnh nhân','So với nền','AKI, CKD','AKI: đánh giá thể tích, thuốc, huyết khối TM thận'],
  ['Lipid máu','Mọi bệnh nhân','Cholesterol, LDL tăng','Hậu quả thận hư','Cân nhắc statin khi kéo dài'],
  ['<b>Nguyên nhân</b>','','','',''],
  ['Glucose, HbA1c; soi đáy mắt','Mọi bệnh nhân','—','Bệnh thận ĐTĐ (bệnh võng mạc đi kèm gợi ý)','Không điển hình (khởi phát nhanh, tiểu máu, không có bệnh võng mạc) → sinh thiết'],
  ['HBsAg, anti-HBc, anti-HCV, HIV','Mọi bệnh nhân (cũng là tầm soát trước ức chế miễn dịch)','—','Bệnh cầu thận màng/MPGN thứ phát','Điều trị virus; dự phòng tái hoạt HBV trước ức chế miễn dịch'],
  ['ANA, anti-dsDNA, C3, C4','Nghi bệnh hệ thống, nữ trẻ','Giảm bổ thể','Lupus (thận hư màng lớp V), MPGN','Chuyên khoa thận/thấp'],
  ['Anti-PLA2R huyết thanh','Nghi bệnh cầu thận màng','Dương tính (ngưỡng theo bộ xét nghiệm; ELISA thường ≥ 20 RU/mL)','Đặc hiệu cao cho bệnh cầu thận màng nguyên phát','Dương tính + không có nguyên nhân thứ phát + eGFR bình thường: có thể không cần sinh thiết'+s('kdigo_gd21','Ch.3')],
  ['Điện di/chuỗi nhẹ tự do huyết thanh – nước tiểu','≥ 50 tuổi hoặc nghi amyloidosis','Chuỗi nhẹ đơn dòng','Amyloidosis AL, đa u tủy','Huyết học'],
  ['Tầm soát ung thư theo tuổi','Bệnh cầu thận màng anti-PLA2R âm tính, MCD người cao tuổi','—','Thứ phát do ung thư','Theo hướng dẫn tầm soát'],
  ['<b>Chuyên sâu</b>','','','',''],
  ['Sinh thiết thận (kính hiển vi quang học, miễn dịch huỳnh quang, hiển vi điện tử)','Hầu hết người lớn thận hư lần đầu','—','Xác định MCD/FSGS/màng/amyloid…','Chống chỉ định tương đối: thận độc nhất, rối loạn đông máu, THA không kiểm soát, thận teo nhỏ'],
  ['Xét nghiệm gen','FSGS kháng steroid, có tiền sử gia đình, khởi phát sớm','—','FSGS di truyền (không đáp ứng ức chế miễn dịch)','Tránh ức chế miễn dịch không cần thiết'],
  ['<b>Biến chứng</b>','','','',''],
  ['Siêu âm Doppler TM chi/TM thận; CT mạch phổi','Nghi huyết khối','—','Huyết khối TM sâu, TM thận, thuyên tắc phổi','Kháng đông liều điều trị'],
  ['Cấy máu, chọc dịch màng bụng','Sốt, đau bụng','Bạch cầu đa nhân dịch báng tăng','Viêm phúc mạc (phế cầu, Gram âm)','Kháng sinh sớm'],
  ['<b>Theo dõi</b>','','','',''],
  ['UPCR, albumin, creatinin','Mỗi 1–4 tuần khi điều trị tấn công','Xem định nghĩa đáp ứng ở mục 09','Đánh giá lui bệnh','Điều chỉnh điều trị'],
  ['Anti-PLA2R định lượng','Bệnh cầu thận màng','Giảm/âm tính trước khi protein niệu giảm','Đáp ứng miễn dịch đi trước đáp ứng lâm sàng vài tháng','Không vội đổi thuốc khi anti-PLA2R đang giảm']]),
4:H.h('Tiêu chuẩn chẩn đoán')+H.ul(['Protein niệu > 3,5 g/ngày (UPCR > 3,5 g/g)','Albumin máu < 30 g/L','± phù, tăng lipid máu'])+H.p('Chẩn đoán nguyên nhân dựa trên mô bệnh học + bối cảnh lâm sàng/huyết thanh.'+s('kdigo_gd21','Ch.1'))+
 H.h('Ba nguyên nhân nguyên phát thường gặp ở người lớn')+H.tb(['Đặc điểm','MCD (bệnh cầu thận thay đổi tối thiểu)','FSGS (xơ hóa cầu thận ổ – đoạn)','Bệnh cầu thận màng'],[
  ['Lâm sàng điển hình','Khởi phát đột ngột, phù nhiều; AKI có thể gặp (cao tuổi, THA)','Thận hư hoặc protein niệu dưới ngưỡng; THA, tiểu máu vi thể thường gặp','> 40 tuổi; khởi phát từ từ; nguy cơ huyết khối cao nhất'],
  ['Huyết thanh','Không đặc hiệu','Không đặc hiệu','Anti-PLA2R dương tính ~70% nguyên phát (THSD7A hiếm hơn)'],
  ['Mô bệnh học','KHVQH bình thường; HVĐT xóa chân lan tỏa','Xơ hóa ổ – đoạn; xóa chân lan tỏa (nguyên phát) hoặc từng phần (thứ phát)','Màng đáy dày, lắng đọng IgG dưới biểu mô'],
  ['Nguyên nhân thứ phát cần tìm','NSAID, lithium, u lympho Hodgkin','Thích nghi (béo phì, thận độc nhất, sinh non), virus (HIV), thuốc, di truyền','Lupus, HBV, ung thư, thuốc (NSAID, muối vàng)'],
  ['Điều trị đặc hiệu','Glucocorticoid liều cao '+d('np_pred','(liều)'),'Nguyên phát: glucocorticoid; kháng steroid: CNI. Thứ phát/di truyền: KHÔNG ức chế miễn dịch – điều trị hỗ trợ','Theo phân tầng nguy cơ (mục 05): theo dõi hoặc rituximab/cyclophosphamid + steroid/CNI'],
  ['Tiên lượng','Đáp ứng steroid cao; tái phát hay gặp','Thay đổi; đáp ứng là yếu tố tiên lượng chính','Khoảng 1/3 tự lui bệnh; 1/3 tiến triển']])+
 H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Điểm giống','Điểm phân biệt','Xét nghiệm giúp phân biệt'],[
  ['Suy tim phải/suy tim ứ huyết','Phù chi dưới','Không protein niệu ngưỡng thận hư; TM cổ nổi, NT-proBNP cao','UPCR, NT-proBNP, siêu âm tim'],
  ['Xơ gan','Phù, cổ trướng, albumin thấp','Protein niệu thấp; dấu hiệu tăng áp cửa, bilirubin, INR','UPCR, chức năng gan, siêu âm bụng'],
  ['Suy dinh dưỡng/bệnh ruột mất protein','Albumin thấp, phù','Không protein niệu','UPCR'],
  ['Viêm cầu thận (hội chứng viêm thận)','Protein niệu','Tiểu máu, trụ hồng cầu, THA, creatinin tăng nhanh','Cặn lắng, bổ thể, ANCA, anti-GBM'],
  ['Bệnh thận ĐTĐ','Protein niệu ngưỡng thận hư','ĐTĐ lâu năm, bệnh võng mạc, tiến triển từ từ','HbA1c, đáy mắt; sinh thiết khi không điển hình'],
  ['Amyloidosis','Thận hư người lớn tuổi','Thận to, gan to, bệnh cơ tim, chuỗi nhẹ đơn dòng','Điện di, chuỗi nhẹ tự do, sinh thiết (Congo đỏ)']]),
5:H.h('Phân tầng chung')+H.ul(['Mức albumin máu (thấp hơn → huyết khối, nhiễm trùng, AKI nhiều hơn)','Mức protein niệu và xu hướng eGFR','Biến chứng hiện có (huyết khối, nhiễm trùng, AKI)'])+
 H.h('Phân tầng nguy cơ mất chức năng thận – bệnh cầu thận màng (KDIGO 2021)')+s('kdigo_gd21','Ch.3')+H.tb(['Mức nguy cơ','Tiêu chí (gợi ý)','Hướng xử trí'],[
  ['Thấp','eGFR bình thường, protein niệu < 3,5 g/ngày và/hoặc albumin > 30 g/L','Điều trị hỗ trợ, theo dõi'],
  ['Trung bình','eGFR bình thường, protein niệu > 4 g/ngày và không giảm > 50% sau 6 tháng điều trị hỗ trợ (ACEi/ARB); anti-PLA2R < 50 RU/mL','Theo dõi thêm hoặc rituximab/CNI (chuyên khoa)'],
  ['Cao','eGFR < 60 và/hoặc protein niệu > 8 g/ngày kéo dài > 6 tháng; anti-PLA2R > 150 RU/mL','Rituximab, hoặc cyclophosphamid + glucocorticoid, hoặc CNI ± rituximab'],
  ['Rất cao','Hội chứng thận hư đe dọa tính mạng hoặc eGFR giảm nhanh không giải thích được','Cyclophosphamid + glucocorticoid (chuyên khoa)']])+
 H.box('caut','Ngưỡng anti-PLA2R (50 và 150 RU/mL) và các yếu tố phụ (protein niệu phân tử thấp, IgG niệu) lấy theo bảng KDIGO 2021 được trích trong y văn – chờ đối chiếu toàn văn Bảng KDIGO 2021 trước khi dùng để ra quyết định.')+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi điều trị','Khi nào'],[
  ['Ngoại trú','Phù nhẹ–vừa, huyết động ổn, creatinin bình thường, theo dõi được sát'],
  ['Nhập viện','Phù toàn thân/tràn dịch lượng nhiều, AKI, nghi huyết khối, nhiễm trùng, cần sinh thiết, khởi trị ức chế miễn dịch có nguy cơ cao'],
  ['Hồi sức','Thuyên tắc phổi rối loạn huyết động, suy hô hấp, sốc, chỉ định lọc máu cấp'],
  ['Chuyển tuyến','Không có chuyên khoa thận/sinh thiết thận; cần ức chế miễn dịch chuyên sâu']]),
6:H.h('Lần khám/nhập viện đầu – điều trị hỗ trợ cho mọi bệnh nhân')+H.tb(['Biện pháp','Nội dung','Thận trọng'],[
  ['Muối','Ăn giảm muối (natri < 2 g/ngày theo KDIGO chung cho bệnh cầu thận)','Không hạn chế đạm quá mức; đạm khoảng nhu cầu bình thường'],
  ['Lợi tiểu',d('np_furo','Furosemide')+' 2 lần/ngày; đích giảm 0,5–1 kg/ngày','Đánh giá thể tích nội mạch trước và trong khi dùng; người cao tuổi, MCD dễ giảm thể tích'],
  ['Giảm protein niệu',d('np_losar','Losartan')+' hoặc '+d('np_rami','ramipril')+' – chỉnh đến liều tối đa dung nạp','Hoãn khi giảm thể tích/AKI; MCD đáp ứng steroid nhanh có thể chưa cần'],
  ['Huyết khối','Đánh giá chỉ định dự phòng theo albumin, mô bệnh học, nguy cơ chảy máu – '+d('np_ac','kháng đông (chờ xác minh liều)'),'Bệnh cầu thận màng nguy cơ cao nhất'],
  ['Lipid',d('np_atorva','Statin')+' khi kéo dài/nguy cơ tim mạch','Tương tác với ciclosporin'],
  ['Nhiễm trùng','Tiêm phòng phế cầu, cúm (không tiêm vắc xin sống khi đang ức chế miễn dịch); tầm soát HBV','Dự phòng PJP khi ức chế miễn dịch mạnh (liều chờ xác minh)']])+s('kdigo_gd21','Ch.1')+
 H.h('Điều trị đặc hiệu khởi đầu (sau khi có mô bệnh học)')+H.ul(['MCD và FSGS nguyên phát: '+d('np_pred','glucocorticoid liều cao')+' 1 mg/kg/ngày (tối đa 80 mg) hoặc 2 mg/kg cách ngày (tối đa 120 mg)','Bệnh cầu thận màng: theo phân tầng nguy cơ '+H.go(5)+'; không dùng glucocorticoid đơn độc','FSGS thứ phát/di truyền: chỉ điều trị hỗ trợ + điều trị nguyên nhân'])+
 H.box('dang','Không khởi trị ức chế miễn dịch trước khi loại trừ nhiễm trùng hoạt động và có kết quả HBV; ức chế miễn dịch chuyên sâu (rituximab, cyclophosphamid, CNI) do chuyên khoa thận chỉ định.'),
7:H.h('A. MCD người lớn')+H.tb(['Tình huống','Hướng điều trị'],[
  ['Lần đầu, không chống chỉ định steroid',d('np_pred','Glucocorticoid liều cao')+' đến khi lui bệnh hoàn toàn (tối thiểu 4 tuần, tối đa 16 tuần); giảm dần sau lui bệnh 2 tuần; tổng ≈ 24 tuần'+s('kdigo_gd21_mcd')],
  ['Chống chỉ định/không dung nạp steroid','Cyclophosphamid, CNI hoặc mycophenolat + glucocorticoid liều thấp (liều chờ xác minh – chuyên khoa)'],
  ['Tái phát không thường xuyên','Điều trị lại glucocorticoid như đợt đầu nhưng liều thấp hơn và ngắn hơn'],
  ['Tái phát thường xuyên/phụ thuộc steroid',d('np_cyc','Cyclophosphamid')+', '+d('np_ritux','rituximab')+', '+d('np_cni','CNI')+' hoặc mycophenolat (chuyên khoa)'],
  ['Kháng steroid','Xem lại chẩn đoán (FSGS bị bỏ sót do mẫu sinh thiết?) – điều trị như FSGS kháng steroid']])+
 H.h('B. FSGS')+H.tb(['Thể','Hướng điều trị'],[
  ['Nguyên phát (thận hư + xóa chân lan tỏa)','Glucocorticoid liều cao như MCD; tối đa 16 tuần. Chống chỉ định steroid: CNI'],
  ['Kháng steroid','CNI ít nhất 6 tháng (chuyên khoa); không đáp ứng: hội chẩn, cân nhắc xét nghiệm gen'],
  ['Thứ phát (thích nghi, virus, thuốc)','Điều trị nguyên nhân + RAS + kiểm soát cân nặng/HA; KHÔNG ức chế miễn dịch'],
  ['Di truyền','Điều trị hỗ trợ; tư vấn di truyền; KHÔNG ức chế miễn dịch'],
  ['Không rõ nguyên nhân (protein niệu dưới ngưỡng, albumin bình thường)','Điều trị hỗ trợ; tìm nguyên nhân thứ phát/di truyền']])+s('kdigo_gd21','Ch.6')+
 H.h('C. Bệnh cầu thận màng')+H.ul(['Tìm và điều trị nguyên nhân thứ phát trước (HBV, lupus, ung thư, thuốc)','Nguy cơ thấp: hỗ trợ, theo dõi protein niệu, anti-PLA2R','Trung bình–cao: '+d('np_ritux','rituximab')+' là lựa chọn đầu tay phổ biến; thay thế '+d('np_cni','CNI')+' hoặc '+d('np_cyc','cyclophosphamid')+' + glucocorticoid','Rất cao: cyclophosphamid + glucocorticoid','Đánh giá đáp ứng miễn dịch bằng anti-PLA2R mỗi 3–6 tháng (đi trước đáp ứng protein niệu)'])+s('kdigo_gd21','Ch.3')+
 H.h('D. Cá thể hóa theo bệnh nền')+H.tb(['Bệnh nền','Điều chỉnh'],[
  ['Người cao tuổi','Dễ giảm thể tích/AKI khi lợi tiểu; tác dụng phụ steroid nhiều hơn → cân nhắc phác đồ ít steroid; tầm soát ung thư, amyloidosis'],
  ['Suy tim','Lợi tiểu theo cả hai bệnh; thận trọng albumin (quá tải); ức chế RAS và SGLT2i có lợi kép'],
  ['Bệnh thận mạn/eGFR thấp','Tăng liều lợi tiểu quai để đạt đáp ứng; theo dõi K khi dùng RAS; CNI thận trọng (độc thận)'],
  ['Suy gan/xơ gan','Phân biệt nguyên nhân albumin thấp; prednisolon thay prednison khi suy gan nặng; HBV/HCV là nguyên nhân cần điều trị'],
  ['ĐTĐ','Steroid làm tăng đường huyết – kế hoạch insulin; cân nhắc phác đồ ít steroid; bệnh thận ĐTĐ không điển hình → sinh thiết'],
  ['Đa bệnh/đa thuốc','Rà soát NSAID, thuốc tương tác với CNI (azol, macrolid, chẹn kênh calci non-DHP)'],
  ['Có thai','Chống chỉ định ACEi/ARB, cyclophosphamid, mycophenolat; hội chẩn sản – thận'],
  ['Lọc máu','Thận hư hiếm là vấn đề chính; cân nhắc ngừng ức chế miễn dịch khi đã suy thận giai đoạn cuối không hồi phục']]),
8:H.p('Chạm vào tên hoạt chất để mở bảng thuốc theo đúng bối cảnh thận hư. Liều có nhãn <b>CHỜ XÁC MINH</b> bị chặn sử dụng lâm sàng.')+H.tb(['Hoạt chất','Vai trò trong thận hư','Trạng thái liều'],[
  [d('np_pred'),'Điều trị đặc hiệu MCD/FSGS nguyên phát','Đã đối chiếu KDIGO'],
  [d('np_furo'),'Phù','Theo module CKD (liều chung); phối hợp kháng lợi tiểu: chờ xác minh'],
  [d('np_losar'),'Giảm protein niệu, HA','Theo module CKD'],
  [d('np_rami'),'Giảm protein niệu, HA','Theo module CKD'],
  [d('np_atorva'),'Rối loạn lipid','Theo module CKD'],
  [d('np_dapa'),'Protein niệu tồn dư/CKD','Theo module CKD'],
  [d('np_alb'),'Phù kháng trị kèm giảm thể tích','CHỜ XÁC MINH – chặn'],
  [d('np_ac'),'Dự phòng huyết khối','CHỜ XÁC MINH – chặn'],
  [d('np_ritux'),'Bệnh cầu thận màng; MCD/FSGS tái phát','CHỜ XÁC MINH – chặn'],
  [d('np_cyc'),'Bệnh cầu thận màng rất cao; MCD tái phát','CHỜ XÁC MINH – chặn'],
  [d('np_cni'),'FSGS kháng steroid; thay thế','CHỜ XÁC MINH – chặn']]),
9:H.h('Định nghĩa đáp ứng (MCD/FSGS người lớn)')+s('kdigo_gn12','Bảng 10')+s('kdigo_gd21','Ch.6')+H.tb(['Thuật ngữ','Định nghĩa'],[
  ['Lui bệnh hoàn toàn','Protein niệu < 0,3 g/ngày (UPCR < 300 mg/g), creatinin ổn định, albumin > 35 g/L'],
  ['Lui bệnh một phần','Protein niệu 0,3–3,5 g/ngày và giảm > 50% so với ban đầu, creatinin thay đổi < 25%'],
  ['Tái phát','Protein niệu > 3,5 g/ngày sau khi đã lui bệnh hoàn toàn'],
  ['Phụ thuộc steroid','Hai lần tái phát trong khi đang dùng hoặc trong vòng 2 tuần sau khi ngừng steroid'],
  ['Kháng steroid','Protein niệu tồn tại dù prednison 1 mg/kg/ngày hoặc 2 mg/kg cách ngày > 4 tháng (16 tuần)'],
  ['Tái phát thường xuyên','Chưa có định nghĩa chuẩn ở người lớn (thực hành mượn định nghĩa nhi khoa: ≥ 2 lần/6 tháng)']])+
 H.h('Khi không đáp ứng – kiểm tra trước khi đổi thuốc')+H.ol(['Tuân thủ thuốc, liều thực tế theo cân nặng','Chẩn đoán đúng chưa: mẫu sinh thiết đủ cầu thận? FSGS bị bỏ sót? Thứ phát/di truyền?','Yếu tố làm nặng: nhiễm trùng, NSAID, huyết khối TM thận, kiểm soát HA/muối kém','Bệnh cầu thận màng: anti-PLA2R đang giảm → chờ thêm, chưa phải thất bại'])+
 H.box('caut','Kháng trị/tái phát nhiều lần: chuyển chuyên khoa thận; cân nhắc xét nghiệm gen (FSGS), thuốc thế hệ mới theo hội chẩn.'),
10:H.tb(['Nội dung','Tần suất/đích'],[
  ['Cân nặng, HA, phù','Mỗi lần khám; bệnh nhân tự cân tại nhà'],
  ['UPCR, albumin, creatinin, K','1–2 tuần/lần khi tấn công; 1–3 tháng/lần khi lui bệnh'],
  ['Glucose, HA, mật độ xương, mắt','Khi dùng steroid kéo dài'],
  ['Nồng độ CNI, công thức máu','Theo thuốc đang dùng'],
  ['Anti-PLA2R','3–6 tháng/lần (bệnh cầu thận màng)']])+
 H.h('Ra viện khi')+H.ul(['Huyết động ổn, creatinin ổn định hoặc cải thiện','Phù giảm, đã có phác đồ lợi tiểu đường uống','Đã có kế hoạch điều trị đặc hiệu và hẹn tái khám chuyên khoa'])+
 H.h('Tái khám sớm/khám lại ngay khi')+H.ul(['Tăng cân > 1–2 kg trong vài ngày, nước tiểu ít','Chóng mặt khi đứng (giảm thể tích)','Sốt, đau bụng, viêm da','Đau ngực, khó thở, phù một chân, tiểu máu đại thể/đau hông lưng']),
13:''},
treeIntro:H.p('Sơ đồ đi từ phù/protein niệu đến định hướng xử trí. Chọn <b>Chưa đủ dữ kiện</b> để xem xét nghiệm cần làm.'),
tree:{start:'q1',n:{
 q1:{short:'Huyết động',q:'Bệnh nhân có dấu hiệu không ổn định: tụt HA, thiểu niệu/AKI, nghi thuyên tắc phổi, suy hô hấp hoặc nhiễm trùng nặng?',y:'e_unst',n:'q2',u:'e_need1',info:'Thận hư có giảm thể tích nội mạch dù phù toàn thân. Không đánh giá thể tích bằng mức phù.'},
 q2:{short:'Ngưỡng thận hư',q:'UPCR > 3,5 g/g (hoặc protein niệu > 3,5 g/24 giờ) VÀ albumin máu < 30 g/L?',y:'q3',n:'e_notns',u:'e_need2'},
 q3:{short:'Viêm thận',q:'Có tiểu máu nhiều/trụ hồng cầu, creatinin tăng nhanh hoặc giảm bổ thể?',y:'e_gn',n:'q4',u:'e_need3'},
 q4:{short:'Thứ phát',q:'Có nguyên nhân thứ phát rõ (ĐTĐ lâu năm có bệnh võng mạc, HBV/HCV/HIV, lupus, thuốc, ung thư, amyloidosis)?',y:'e_sec',n:'q5',u:'e_need4'},
 q5:{short:'Anti-PLA2R',q:'Anti-PLA2R dương tính (và eGFR bình thường, không nguyên nhân thứ phát)?',y:'e_mn',n:'e_bx',u:'e_bx',info:'Anti-PLA2R dương tính có thể cho phép chẩn đoán bệnh cầu thận màng không cần sinh thiết (KDIGO 2021).'},
 e_unst:{dx:'Thận hư có biến chứng cấp (giảm thể tích/AKI, huyết khối, nhiễm trùng)',next:'Đánh giá thể tích nội mạch, cấy máu, Doppler/CT mạch phổi theo nghi ngờ; creatinin, K',tx:'Ngừng lợi tiểu và ức chế RAS nếu giảm thể tích; bù dịch thận trọng; kháng sinh sớm nếu nhiễm trùng; kháng đông liều điều trị nếu huyết khối',re:'Mỗi 4–6 giờ: HA, nước tiểu; creatinin mỗi 12–24 giờ',esc:'Thuyên tắc phổi rối loạn huyết động, suy hô hấp, sốc, chỉ định lọc máu → hồi sức',sec:6,drugs:['np_furo','np_ac']},
 e_need1:{dx:'Chưa đủ dữ kiện đánh giá huyết động',next:'Đo HA tư thế, mạch, nước tiểu theo giờ, creatinin, lactat; SpO₂; khám chân và phổi',tx:'Chưa dùng lợi tiểu liều cao cho đến khi đánh giá xong',re:'Ngay sau khi có kết quả',esc:'Có dấu hiệu sốc/suy hô hấp',sec:2},
 e_notns:{dx:'Không đủ tiêu chuẩn hội chứng thận hư',next:'Phù do nguyên nhân khác (tim, gan, dinh dưỡng, thuốc) hoặc protein niệu dưới ngưỡng',tx:'Điều trị theo nguyên nhân; protein niệu dưới ngưỡng: đánh giá CKD/bệnh cầu thận',re:'Lặp UPCR, albumin',esc:'—',sec:4},
 e_need2:{dx:'Chưa đủ dữ kiện chẩn đoán',next:'UPCR mẫu nước tiểu sáng, albumin máu, tổng phân tích nước tiểu, creatinin',tx:'Chưa điều trị đặc hiệu',re:'Khi có kết quả',esc:'—',sec:3},
 e_gn:{dx:'Hội chứng thận hư – viêm thận hỗn hợp (nghi viêm cầu thận, lupus, MPGN, viêm cầu thận tiến triển nhanh)',next:'ANA, anti-dsDNA, C3/C4, ANCA, anti-GBM, HBV/HCV; sinh thiết thận khẩn',tx:'Hội chẩn chuyên khoa thận trong ngày',re:'Creatinin mỗi 24 giờ',esc:'Creatinin tăng nhanh, thiểu niệu, xuất huyết phổi',sec:7},
 e_need3:{dx:'Cần đánh giá cặn lắng và bổ thể',next:'Cặn lắng nước tiểu (hồng cầu biến dạng, trụ), C3/C4, creatinin lặp lại',tx:'Điều trị hỗ trợ trong khi chờ',re:'24–48 giờ',esc:'Creatinin tăng',sec:3},
 e_sec:{dx:'Hội chứng thận hư thứ phát',next:'Xác nhận nguyên nhân; sinh thiết nếu không điển hình (ĐTĐ không bệnh võng mạc, khởi phát nhanh)',tx:'Điều trị nguyên nhân + điều trị hỗ trợ (muối, lợi tiểu, RAS, statin); không ức chế miễn dịch theo kinh nghiệm',re:'UPCR, creatinin mỗi 1–3 tháng',esc:'Không đáp ứng, creatinin tăng → chuyên khoa thận',sec:7,drugs:['np_losar','np_furo']},
 e_need4:{dx:'Chưa loại trừ nguyên nhân thứ phát',next:'HbA1c, HBV/HCV/HIV, ANA, C3/C4, điện di (≥ 50 tuổi), rà soát thuốc',tx:'Điều trị hỗ trợ',re:'Khi có kết quả',esc:'—',sec:3},
 e_mn:{dx:'Bệnh cầu thận màng nguyên phát (anti-PLA2R dương tính)',next:'Phân tầng nguy cơ (eGFR, protein niệu, albumin, anti-PLA2R); tầm soát ung thư theo tuổi; HBV trước ức chế miễn dịch',tx:'Hỗ trợ cho mọi bệnh nhân; rituximab/CNI/cyclophosphamid theo nguy cơ (chuyên khoa); đánh giá kháng đông dự phòng',re:'Anti-PLA2R, UPCR mỗi 3–6 tháng',esc:'eGFR giảm nhanh, thận hư đe dọa tính mạng',sec:7,drugs:['np_ritux','np_ac']},
 e_bx:{dx:'Hội chứng thận hư nguyên phát chưa rõ mô bệnh học (MCD/FSGS/màng anti-PLA2R âm tính…)',next:'Sinh thiết thận (KHVQH, MDHQ, HVĐT); xét nghiệm gen nếu nghi di truyền',tx:'Điều trị hỗ trợ; MCD/FSGS nguyên phát: glucocorticoid liều cao sau khi có mô bệnh học (hoặc trước nếu chống chỉ định sinh thiết – hội chẩn)',re:'UPCR 1–2 tuần/lần khi điều trị',esc:'AKI, huyết khối, nhiễm trùng',sec:7,drugs:['np_pred']}}},
cases:[
 {title:'Phù toàn thân sau dùng lợi tiểu – thiểu niệu, HA thấp, creatinin tăng',steps:[
  {h:'Bệnh cảnh',t:'Nam 68 tuổi, phù toàn thân 3 tuần, tăng 9 kg. UPCR 9,2 g/g, albumin 17 g/L, creatinin nền 88 µmol/L. Được dùng furosemide TM liều cao 3 ngày, giảm 6 kg.'},
  {h:'Diễn tiến',t:'Ngày 4: nước tiểu 300 mL/24 giờ, HA 88/56 mmHg, mạch 112 lần/phút, chóng mặt khi ngồi dậy. Creatinin 212 µmol/L. Vẫn còn phù chân.',ask:{q:'Nhận định ưu tiên?',o:[
   ['Giảm thể tích nội mạch do lợi tiểu quá mức → AKI trước thận',true,'Phù còn nhưng thể tích nội mạch giảm (albumin rất thấp); HA thấp, mạch nhanh, tụt HA tư thế.'],
   ['Quá tải dịch – tăng liều lợi tiểu',false,'Còn phù không có nghĩa nội mạch quá tải; tăng lợi tiểu làm AKI nặng thêm.'],
   ['Bệnh tiến triển cần steroid ngay',false,'Chưa có mô bệnh học; AKI cấp cần xử trí nguyên nhân huyết động trước.']],why:'Ở thận hư nặng, phù kẽ và giảm thể tích nội mạch cùng tồn tại.'}},
  {h:'Xử trí',t:'',ask:{q:'Bước tiếp theo phù hợp nhất?',o:[
   ['Ngừng lợi tiểu và ức chế RAS; đánh giá lại thể tích; loại trừ huyết khối TM thận, nhiễm trùng, thuốc độc thận; hội chẩn thận',true,'Giải quyết nguyên nhân AKI và tìm biến chứng.'],
   ['Truyền albumin theo liều xơ gan 1 g/kg × 2 ngày',false,'Không áp liều albumin của xơ gan; albumin trong thận hư chỉ cân nhắc cá thể (liều chờ xác minh).'],
   ['Lọc máu ngay',false,'Chưa có chỉ định cấp cứu; AKI trước thận có thể hồi phục.']],why:'Theo dõi nước tiểu theo giờ, creatinin 12–24 giờ; tìm nguyên nhân thận hư (sinh thiết khi ổn định).'}},
  {h:'Kết cục',t:'Sau ngừng lợi tiểu và bù dịch thận trọng, HA 112/70, nước tiểu tăng, creatinin về 120 µmol/L sau 72 giờ. Sinh thiết: MCD. Bắt đầu glucocorticoid liều cao.'}]},
 {title:'Bệnh cầu thận màng – albumin rất thấp, nguy cơ huyết khối, ĐTĐ',steps:[
  {h:'Bệnh cảnh',t:'Nữ 56 tuổi, ĐTĐ type 2 (HbA1c 8,1%, không bệnh võng mạc), phù 2 tháng. UPCR 7,5 g/g, albumin 21 g/L, eGFR 72. Anti-PLA2R dương tính. HBsAg âm, anti-HBc dương, HBV DNA không phát hiện.',ask:{q:'Cần sinh thiết thận để chẩn đoán?',o:[
   ['Có thể không cần: anti-PLA2R dương tính, eGFR bình thường, không nguyên nhân thứ phát rõ',true,'KDIGO 2021 cho phép chẩn đoán bệnh cầu thận màng không sinh thiết trong bối cảnh này; vẫn cân nhắc sinh thiết nếu nghi bệnh thận ĐTĐ phối hợp.'],
   ['Bắt buộc sinh thiết vì có ĐTĐ',false,'ĐTĐ không bệnh võng mạc, khởi phát nhanh + anti-PLA2R dương tính gợi ý bệnh cầu thận màng; sinh thiết tùy cá thể.']]}},
  {h:'Điều trị',t:'Phân tầng: protein niệu > 3,5 g, eGFR bình thường. Nguy cơ chảy máu thấp.',ask:{q:'Điểm cần lưu ý TRƯỚC khi dùng rituximab?',o:[
   ['Anti-HBc dương tính: nguy cơ tái hoạt HBV → hội chẩn dự phòng kháng virus',true,'Rituximab gây tái hoạt HBV cả ở HBsAg âm/anti-HBc dương.'],
   ['Không cần quan tâm HBV vì HBsAg âm',false,'Sai – anti-HBc dương vẫn có nguy cơ.']]}},
  {h:'Huyết khối',t:'Albumin 21 g/L (BCG), bệnh cầu thận màng, nguy cơ chảy máu thấp.',ask:{q:'Kháng đông dự phòng?',o:[
   ['Cân nhắc kháng đông dự phòng theo thuật toán KDIGO 2021 (liều chờ xác minh)',true,'Albumin < 25 g/L ở bệnh cầu thận màng + chảy máu thấp: nhóm được cân nhắc dự phòng.'],
   ['Không bao giờ dùng kháng đông dự phòng',false,'Bệnh cầu thận màng là thể nguy cơ huyết khối cao nhất.']],why:'Steroid nếu dùng sẽ làm tăng đường huyết – chuẩn bị kế hoạch insulin.'}}]}],
pearls:['Phù không đồng nghĩa quá tải nội mạch: thận hư nặng có thể giảm thể tích nội mạch.','Albumin máu là "nhiệt kế" nguy cơ: càng thấp càng dễ huyết khối, nhiễm trùng, AKI.','Anti-PLA2R giảm trước protein niệu nhiều tháng – đừng vội kết luận thất bại điều trị.','FSGS thứ phát/di truyền không đáp ứng ức chế miễn dịch – xác định thể trước khi dùng steroid.','Luôn tầm soát HBV (HBsAg, anti-HBc) trước steroid liều cao/rituximab.'],
refs:[['kdigo_gd21','Ch.1 nguyên tắc chung; Ch.3 bệnh cầu thận màng; Ch.5 MCD; Ch.6 FSGS'],['kdigo_gd21_mcd','Thời gian steroid, giảm liều, tái phát MCD'],['kdigo_gn12','Liều prednison (giữ nguyên ở 2021), định nghĩa đáp ứng FSGS người lớn'],['byt2388','Bệnh thận mạn và một số bệnh lý thận (Việt Nam)','22/12/2026','Đã xác nhận văn bản tồn tại; chưa đối chiếu chi tiết chương thận hư'],['kdigo_ckd24c','Thuốc ức chế RAS, SGLT2i, statin (qua module CKD)']],
pending:['Liều albumin trong thận hư (không có chuẩn) – chặn','Ngưỡng và liều kháng đông dự phòng theo Hình KDIGO 2021 – chặn','Phác đồ rituximab, cyclophosphamid, CNI, mycophenolat – chặn','Phác đồ giảm liều prednison cụ thể – theo đơn vị thận','Liều phối hợp lợi tiểu khi kháng lợi tiểu – chặn','Liều dự phòng PJP – chặn','Đối chiếu chi tiết QĐ 2388/QĐ-BYT chương thận hư']
};
LEC.register('nephrotic');
})();
