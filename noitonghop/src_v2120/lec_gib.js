/* ===== BÀI GIẢNG: XUẤT HUYẾT TIÊU HÓA TRÊN VÀ DƯỚI (mã 'gib') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 gib_nacl:G('nacl09','hồi sức thể tích ban đầu trong xuất huyết tiêu hóa','Tụt HA/sốc mất máu trong lúc chờ máu; không thay thế truyền máu',{start:'250–500 mL bolus trong 15–30 phút',maint:'Nhắc lại theo đáp ứng',dur:'Đến khi huyết động ổn định – tránh truyền quá nhiều dịch',stop:'Huyết động ổn; dấu quá tải',src:['acg_ugib21']}),
 gib_rbc:G('rbc','truyền máu hạn chế trong xuất huyết tiêu hóa','Hb < 7 g/dL (70 g/L); bệnh tim mạch: Hb < 8 g/dL. Đích 7–9 g/dL (tim mạch ≥ 10 g/dL theo ESGE). Sốc mất máu: truyền theo lâm sàng, không chờ Hb',{start:'1 đơn vị, đánh giá lại sau mỗi đơn vị',stop:'Đạt đích; xuất huyết giãn TM: không truyền tự do (tăng áp cửa)',src:['acg_ugib21','esge21']}),
 gib_erythro:G('erythro','làm sạch dạ dày trước nội soi xuất huyết tiêu hóa trên','Trước nội soi khi nghi nhiều máu trong dạ dày, không có chống chỉ định',{start:'250 mg truyền TM 20–30 phút, kết thúc 30–120 phút trước nội soi',dur:'1 liều',src:['acg_ugib21','esge26']}),
 gib_eso:G('eso','PPI liều cao truyền TM sau cầm máu nội soi ổ loét nguy cơ cao (hoặc trước nội soi)','Sau cầm máu Forrest Ia, Ib, IIa (± IIb); trước nội soi: cân nhắc, không làm chậm nội soi',{start:'Bolus 80 mg TM, sau đó truyền liên tục 8 mg/giờ',maint:'Hoặc liều cao ngắt quãng 40 mg TM × 2 lần/ngày',dur:'72 giờ sau cầm máu nội soi, sau đó uống 40 mg × 2 lần/ngày đến ngày 14',src:['acg_ugib21','esge26']}),
 gib_panto:G('panto','PPI liều cao truyền TM trong xuất huyết do loét','Như esomeprazole',{start:'Bolus 80 mg TM, sau đó truyền 8 mg/giờ',maint:'Hoặc 40 mg TM × 2 lần/ngày',dur:'72 giờ sau cầm máu nội soi',note:'Ưu tiên khi đang dùng clopidogrel',src:['acg_ugib21','esge26']}),
 gib_octr:G('octr','nghi xuất huyết do giãn TM (trước khi có nội soi)','Mọi bệnh nhân xơ gan/nghi tăng áp cửa có xuất huyết tiêu hóa trên – dùng NGAY',{start:'Bolus 50 mcg TM, sau đó truyền 50 mcg/giờ',dur:'2–5 ngày nếu xác nhận giãn TM',src:['baveno7','baveno8','aga_vaso24']}),
 gib_terli:G('terli','nghi xuất huyết do giãn TM','Thay thế octreotide/somatostatin',{start:'2 mg TM mỗi 4 giờ trong 48 giờ',maint:'Sau đó 1 mg mỗi 4 giờ',dur:'2–5 ngày',src:['baveno7','baveno8']}),
 gib_ceftri:G('ceftri','dự phòng nhiễm khuẩn khi xuất huyết tiêu hóa ở xơ gan','Mọi bệnh nhân xơ gan có xuất huyết tiêu hóa',{start:'1 g TM mỗi 24 giờ',dur:'Tối đa 7 ngày',src:['baveno7']}),
 gib_peg:G('peg','chuẩn bị ruột trước nội soi đại tràng trong xuất huyết tiêu hóa dưới','Xuất huyết tiêu hóa dưới huyết động ổn định',{start:'4–6 L uống (hoặc qua sonde), chia nhỏ mỗi 10–15 phút trong 3–4 giờ',dur:'1 lần trước nội soi',ci:'Tắc ruột, thủng, rối loạn ý thức không bảo vệ đường thở (khi qua sonde)',src:['acg_lgib23']}),
 gib_vitk:G('vitk','đảo ngược warfarin khi xuất huyết tiêu hóa nặng','Xuất huyết đe dọa tính mạng đang dùng warfarin – phối hợp PCC theo hội chẩn',{start:'5–10 mg truyền TM chậm ≥ 20 phút',src:['acgcag22','esge21']}),
 gib_pcc:G('pcc','đảo ngược warfarin/ức chế Xa khi xuất huyết đe dọa tính mạng','Không dùng thường quy; chỉ khi đe dọa tính mạng (ACG–CAG 2022)',{wt:'Cân nặng thực tế (IU/kg theo INR)',src:['acgcag22','esge21']}),
 gib_idaru:G('idaru','đảo ngược dabigatran khi xuất huyết đe dọa tính mạng','Chỉ dabigatran',{start:'5 g TM (2 lọ liên tiếp)',src:['acgcag22']})
});
LEC.gib={title:'Xuất huyết tiêu hóa trên và dưới',upd:'22/12/2026',
quick:{
 alarm:['Ngất, mạch > 100, HA tâm thu < 100 mmHg, chỉ số sốc (mạch/HATT) > 1','Nôn máu lượng lớn, rối loạn ý thức (nguy cơ hít sặc)','Đi ngoài máu đỏ lượng lớn kèm tụt HA → nghĩ xuất huyết trên ồ ạt','Xơ gan/nghi giãn TM; đang dùng chống đông/kháng tiểu cầu kép','Đau ngực, khó thở (thiếu máu cơ tim do mất máu)'],
 now:['A–B–C: đường thở (đặt ống khi nôn máu ồ ạt/GCS thấp), oxy khi SpO₂ < 92%','2 đường truyền lớn; nhóm máu, công thức máu, đông máu, ure, creatinin, men gan, lactat','Dịch tinh thể bolus nhỏ ('+d('gib_nacl','NaCl 0,9%')+'); truyền '+d('gib_rbc','hồng cầu')+' theo ngưỡng','Nghi giãn TM: '+d('gib_octr','octreotide')+'/'+d('gib_terli','terlipressin')+' + '+d('gib_ceftri','ceftriaxone')+' NGAY','Phân tầng: Glasgow-Blatchford '+H.c('gbs','Tính GBS')+'; xuất huyết dưới: Oakland '+H.c('oakland','Tính Oakland')],
 labs:['Hb (lặp mỗi 4–6 giờ khi đang chảy), tiểu cầu, INR','Ure/creatinin: ure tăng không tương xứng gợi ý nguồn trên','Nhóm máu – phản ứng chéo','Men gan, albumin (nghi xơ gan)','Lactat, khí máu khi sốc'],
 tx:['Truyền máu hạn chế: Hb < 7 g/dL (tim mạch < 8)','Xuất huyết trên không do giãn TM: '+d('gib_erythro','erythromycin')+' trước nội soi; PPI liều cao ('+d('gib_eso','esomeprazole')+'/'+d('gib_panto','pantoprazole')+')','Nội soi trên ≤ 24 giờ sau hồi sức (giãn TM: ≤ 12 giờ)','Xuất huyết dưới không ổn định: CT mạch máu → nút mạch'],
 avoid:['Acid tranexamic (HALT-IT: không giảm tử vong, tăng huyết khối)','Truyền máu tự do (đích Hb cao) – nhất là xơ gan','Truyền huyết tương/tiểu cầu thường quy để "sửa xét nghiệm"','Làm chậm nội soi vì chờ PPI','Ngừng aspirin dự phòng THỨ PHÁT kéo dài','Nội soi đại tràng khẩn thường quy < 24 giờ ở xuất huyết dưới ổn định'],
 call:['Nội soi tiêu hóa: mọi xuất huyết trên cần nội soi; giãn TM ≤ 12 giờ','Can thiệp mạch: chảy máu tái phát sau nội soi lần 2, xuất huyết dưới có thoát thuốc trên CT','Ngoại khoa: thủng, thất bại nội soi + nút mạch','Tim mạch: kháng tiểu cầu kép/stent mới; huyết học: đảo ngược chống đông'],
 icu:['Sốc mất máu không đáp ứng hồi sức ban đầu','Cần truyền máu khối lượng lớn','Nôn máu ồ ạt cần bảo vệ đường thở','Xuất huyết giãn TM Child C, ACLF']},
s:{
1:H.h('Định nghĩa và phân loại')+H.tb(['Loại','Vị trí','Biểu hiện điển hình','Nguyên nhân thường gặp'],[
  ['Xuất huyết tiêu hóa trên','Trên góc Treitz','Nôn máu, nôn bã cà phê, phân đen; máu đỏ ồ ạt kèm sốc','Loét dạ dày – tá tràng, giãn TM thực quản – dạ dày, viêm trợt, Mallory–Weiss, ung thư'],
  ['Xuất huyết tiêu hóa dưới','Đại tràng, trực tràng, hậu môn','Đi ngoài máu đỏ/đỏ sẫm','Túi thừa, trĩ, viêm đại tràng thiếu máu, sau cắt polyp, ung thư, loạn sản mạch'],
  ['Xuất huyết ruột non','Giữa góc Treitz và van hồi manh tràng','Phân đen/máu không tìm thấy nguồn ở nội soi trên và dưới','Loạn sản mạch, u, Crohn, NSAID']])+H.p('Phân đen thường gợi ý nguồn trên (có thể từ ruột non/đại tràng phải). Đi ngoài máu đỏ kèm tụt HA: khoảng 10–15% có nguồn trên – cần loại trừ.')+
 H.h('Nhóm nguy cơ')+H.ul(['Dùng NSAID, aspirin, kháng tiểu cầu kép, chống đông','Xơ gan, tăng áp cửa','Tiền sử loét, nhiễm H. pylori','Cao tuổi, suy thận, bệnh tim mạch','Nằm hồi sức thở máy, rối loạn đông máu']),
2:H.h('Tiếp cận ABC')+s('acg_ugib21')+s('esge26')+H.ol(['A – Đường thở: nôn máu lượng lớn, rối loạn ý thức → đặt nội khí quản trước nội soi','B – Oxy khi SpO₂ < 92%','C – 2 đường truyền lớn; bolus dịch tinh thể nhỏ, đánh giá lại; truyền máu theo ngưỡng','Xác định nguồn trên hay dưới; nghi giãn TM?','Phân tầng nguy cơ trước nội soi','Rà soát chống đông/kháng tiểu cầu'])+
 H.tb(['Tình trạng','Biểu hiện','Hướng'],[
  ['Không ổn định','HA tâm thu < 90, chỉ số sốc > 1, lactat tăng, cần truyền máu liên tục','Hồi sức tích cực; truyền máu theo lâm sàng; nội soi rất sớm (< 12 giờ) khi vẫn không ổn định sau hồi sức; xuất huyết dưới: CT mạch máu → nút mạch'],
  ['Ổn định – nguy cơ cao','GBS ≥ 2, xơ gan, bệnh nền nặng','Nhập viện; nội soi ≤ 24 giờ'],
  ['Ổn định – nguy cơ rất thấp','GBS 0–1 (trên); Oakland ≤ 8 (dưới)','Cân nhắc ngoại trú, nội soi ngoại trú sớm']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Ban đầu</b>','','','',''],
  ['Hb, hematocrit','Mọi bệnh nhân; lặp 4–6 giờ khi đang chảy','Hb giảm chậm sau mất máu cấp (cần 24–72 giờ để cân bằng)','Mức mất máu; ngưỡng truyền','Không chờ Hb khi sốc'],
  ['Nhóm máu, phản ứng chéo','Mọi bệnh nhân','—','Chuẩn bị truyền','—'],
  ['Ure, creatinin','Mọi bệnh nhân','Tỉ lệ ure/creatinin tăng','Gợi ý nguồn trên (tiêu hóa máu); thành phần GBS','—'],
  ['INR, tiểu cầu','Mọi bệnh nhân','INR > 2,5 khi dùng warfarin','Đảo ngược chống đông?','INR ≤ 2,5 thường vẫn nội soi cầm máu được'],
  ['Men gan, albumin, bilirubin','Nghi xơ gan','—','Xơ gan → xử trí như xuất huyết giãn TM','Vận mạch + kháng sinh'],
  ['Lactat, khí máu','Sốc','Lactat > 2 mmol/L','Giảm tưới máu','Hồi sức'],
  ['Troponin, điện tim','Đau ngực, bệnh mạch vành, cao tuổi','—','Thiếu máu cơ tim thứ phát','Ngưỡng truyền cao hơn'],
  ['<b>Phân tầng</b>','','','',''],
  ['Glasgow-Blatchford '+H.c('gbs','Tính'),'Xuất huyết trên – trước nội soi','0–1: nguy cơ rất thấp','Quyết định ngoại trú','≥ 2: nhập viện'],
  ['Rockall '+H.c('rockall','Tính')+' / AIMS65 '+H.c('aims65','Tính'),'Sau nội soi / tiên lượng tử vong','—','Tiên lượng','—'],
  ['Oakland '+H.c('oakland','Tính'),'Xuất huyết dưới','≤ 8: an toàn ra viện sớm','Quyết định ngoại trú','> 8: nhập viện'],
  ['<b>Định vị nguồn chảy máu</b>','','','',''],
  ['Nội soi dạ dày – tá tràng','Mọi xuất huyết trên','Forrest (loét), giãn TM','Chẩn đoán + cầm máu','≤ 24 giờ; giãn TM ≤ 12 giờ'],
  ['CT mạch máu (CTA)','Xuất huyết dưới không ổn định/đang chảy; xuất huyết trên chảy tái phát không nội soi được','Thoát thuốc cản quang','Định vị trước nút mạch','Can thiệp mạch'],
  ['Nội soi đại tràng (sau chuẩn bị ruột)','Xuất huyết dưới ổn định','—','Chẩn đoán + điều trị','Trong thời gian nằm viện, không cần khẩn < 24 giờ thường quy'],
  ['Nội soi viên nang/CT ruột non','Không thấy nguồn ở nội soi trên và dưới','—','Xuất huyết ruột non','Nội soi ruột non chuyên sâu']]),
4:H.h('Chẩn đoán')+H.ul(['Xuất huyết tiêu hóa: biểu hiện lâm sàng (nôn máu, phân đen, đi ngoài máu) ± giảm Hb','Định khu: lâm sàng + ure + nội soi'])+
 H.h('Chẩn đoán phân biệt')+H.tb(['Tình huống','Phân biệt','Gợi ý'],[
  ['Phân đen giả','Sắt uống, bismuth, than hoạt, thức ăn sẫm màu','Phân đen không dính, xét nghiệm máu ẩn âm, Hb ổn'],
  ['Ho ra máu nuốt vào/chảy máu mũi họng','Nguồn hô hấp/tai mũi họng','Khám mũi họng, X-quang ngực'],
  ['Nước tiểu/âm đạo có máu','Nhầm nguồn','Khám, tổng phân tích nước tiểu'],
  ['Xuất huyết trên ồ ạt biểu hiện máu đỏ','Nguồn trên','Ure tăng, tụt HA → nội soi trên trước']])+
 H.h('Nguyên nhân theo vị trí')+H.tb(['Nguồn','Gợi ý lâm sàng','Xử trí chính'],[
  ['Loét dạ dày – tá tràng','NSAID, H. pylori, đau thượng vị','Nội soi cầm máu (Forrest), PPI – xem bài Loét dạ dày – tá tràng'],
  ['Giãn TM thực quản – dạ dày','Xơ gan, lách to, cổ trướng','Vận mạch + kháng sinh + thắt TM ≤ 12 giờ – xem bài Xơ gan'],
  ['Mallory–Weiss','Nôn nhiều trước khi nôn máu','Thường tự cầm'],
  ['Túi thừa đại tràng','Cao tuổi, máu đỏ không đau','Thường tự cầm; nội soi/nút mạch'],
  ['Viêm đại tràng thiếu máu','Đau bụng rồi đi ngoài máu, bệnh mạch máu','Hỗ trợ; CT'],
  ['Trĩ/nứt hậu môn','Máu đỏ tươi bám phân, không thay đổi huyết động','Khám hậu môn, soi trực tràng']]),
5:H.tb(['Thang điểm','Thành phần','Ngưỡng hành động','Hạn chế'],[
  ['Glasgow-Blatchford '+H.c('gbs','Tính'),'Ure, Hb, HA tâm thu, mạch, phân đen, ngất, bệnh gan, suy tim','0–1: ngoại trú (ACG 2021)','Không dùng cho xuất huyết dưới'],
  ['AIMS65 '+H.c('aims65','Tính'),'Albumin < 30 g/L, INR > 1,5, rối loạn ý thức, HA tâm thu ≤ 90, tuổi ≥ 65','Tiên lượng tử vong','Kém để chọn ngoại trú'],
  ['Rockall '+H.c('rockall','Tính'),'Tuổi, sốc, bệnh kèm, chẩn đoán nội soi, dấu chảy máu','Sau nội soi','Cần nội soi'],
  ['Oakland '+H.c('oakland','Tính'),'Tuổi, giới, nhập viện vì xuất huyết dưới trước đây, thăm trực tràng có máu, mạch, HA, Hb','≤ 8: ra viện sớm','Chỉ xuất huyết dưới']])+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[
  ['Ngoại trú','GBS 0–1 hoặc Oakland ≤ 8, không bệnh nền nặng, có người chăm sóc'],
  ['Nhập viện','GBS ≥ 2, Oakland > 8, cần truyền máu'],
  ['Hồi sức','Sốc không đáp ứng, truyền máu khối lượng lớn, giãn TM Child C, bảo vệ đường thở'],
  ['Chuyển tuyến','Không có nội soi cấp cứu/can thiệp mạch – sau hồi sức ban đầu và thuốc vận mạch/PPI']]),
6:H.h('0–1 giờ')+H.ul(['ABC, 2 đường truyền, lấy máu xét nghiệm và nhóm máu',d('gib_nacl','Dịch tinh thể')+' bolus 250–500 mL, đánh giá lại; tránh truyền dịch quá mức',d('gib_rbc','Truyền hồng cầu')+': Hb < 7 g/dL (bệnh tim mạch < 8); sốc → truyền theo lâm sàng','Nghi giãn TM (xơ gan): '+d('gib_octr','octreotide')+' hoặc '+d('gib_terli','terlipressin')+' + '+d('gib_ceftri','ceftriaxone 1 g'),'Đang dùng chống đông: xem mục 07-C'])+
 H.h('1–24 giờ')+H.ul(['Xuất huyết trên không do giãn TM: '+d('gib_erythro','erythromycin 250 mg TM')+' 30–120 phút trước nội soi; PPI liều cao TM ('+d('gib_eso','esomeprazole')+'/'+d('gib_panto','pantoprazole')+') – cân nhắc trước nội soi, không làm chậm nội soi','Nội soi trên ≤ 24 giờ sau hồi sức (ESGE 2026 không khuyến cáo ≤ 12 giờ trừ khi vẫn không ổn định); giãn TM ≤ 12 giờ','Xuất huyết dưới ổn định: '+d('gib_peg','chuẩn bị ruột PEG')+' → nội soi đại tràng trong thời gian nằm viện','Xuất huyết dưới không ổn định: loại trừ nguồn trên (nội soi trên nếu ure cao) → CT mạch máu → nút mạch'])+
 H.box('dang','Không dùng acid tranexamic (HALT-IT)'+s('haltit')+'.'),
7:H.h('A. Xuất huyết tiêu hóa trên do loét – theo Forrest')+s('esge26')+H.tb(['Forrest','Nguy cơ chảy lại','Xử trí'],[
  ['Ia (phun), Ib (rỉ)','Cao','Cầm máu nội soi phối hợp (adrenalin + phương pháp thứ hai) hoặc kẹp OTS; PPI liều cao 72 giờ'],
  ['IIa (mạch máu lộ)','Cao','Cầm máu nội soi (nhiệt/cơ học/xơ hóa) + PPI liều cao 72 giờ'],
  ['IIb (cục máu đông)','Trung gian','Cân nhắc lấy cục máu đông rồi điều trị tổn thương bên dưới; không lấy được → PPI liều cao'],
  ['IIc (chấm sắc tố), III (đáy sạch)','Thấp','PPI uống, ăn sớm, ra viện sớm']])+H.p('Chi tiết loét: bài Loét dạ dày – tá tràng. Chảy máu tái phát: nội soi lại → thất bại: nút mạch → phẫu thuật.')+
 H.h('B. Xuất huyết do giãn TM')+H.p('Vận mạch + kháng sinh + truyền máu hạn chế + thắt TM ≤ 12 giờ; TIPS sớm ở Child C 10–13/Child B > 7 có chảy máu hoạt động – xem bài Xơ gan (mục 06–07).'+s('baveno8'))+
 H.h('C. Đang dùng thuốc chống huyết khối')+s('acgcag22')+H.tb(['Thuốc','Xử trí','Dùng lại'],[
  ['Aspirin dự phòng tiên phát','Ngừng; đánh giá lại chỉ định – thường không dùng lại','—'],
  ['Aspirin dự phòng thứ phát','KHÔNG ngừng (hoặc dùng lại ngay khi cầm máu)','Lý tưởng ≤ 3–5 ngày'],
  ['Kháng tiểu cầu kép','Tiếp tục aspirin; tạm ngừng P2Y12 – hội chẩn tim mạch (stent < 30–90 ngày: nguy cơ huyết khối rất cao); không truyền tiểu cầu thường quy','P2Y12 trong vòng 5 ngày'],
  ['Warfarin','Tạm ngừng; đe dọa tính mạng: '+d('gib_pcc','PCC 4 yếu tố')+' + '+d('gib_vitk','vitamin K TM')+' theo hội chẩn; không dùng huyết tương/PCC thường quy','Thường sau ~7 ngày (sớm hơn nếu van cơ học) – hội chẩn'],
  ['DOAC','Tạm ngừng (hết tác dụng 24–48 giờ, lâu hơn khi suy thận); đe dọa tính mạng: dabigatran → '+d('gib_idaru','idarucizumab')+'; ức chế Xa → andexanet (nếu có) hoặc PCC','Sau cầm máu, thường trong 7 ngày']])+
 H.h('D. Xuất huyết tiêu hóa dưới')+s('acg_lgib23')+H.ul(['Ổn định: chuẩn bị ruột → nội soi đại tràng trong thời gian nằm viện; Oakland ≤ 8 có thể ra viện và nội soi ngoại trú','Không ổn định: loại trừ nguồn trên → CT mạch máu → nút mạch; phẫu thuật khi thất bại','Túi thừa: cầm máu nội soi (kẹp, thắt) khi thấy dấu chảy máu'])+
 H.h('E. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','Ngưỡng nhập viện thấp; mạch có thể không nhanh (chẹn beta); thận trọng dịch'],
  ['Bệnh tim mạch/suy tim','Truyền máu khi Hb < 8 g/dL, đích ≥ 10 g/dL (ESGE); theo dõi quá tải dịch'],
  ['Bệnh thận mạn','Ure tăng sẵn – GBS kém chính xác; nguy cơ chảy máu do ure; liều PPI không cần chỉnh'],
  ['Xơ gan','Xử trí như giãn TM đến khi nội soi loại trừ; kháng sinh dự phòng; không truyền huyết tương thường quy'],
  ['ĐTĐ','Kiểm soát đường huyết khi nhịn ăn'],
  ['Có thai','Nội soi an toàn khi có chỉ định; hội chẩn sản'],
  ['Lọc máu','Chảy máu do ure; heparin khi lọc – lọc không heparin']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh xuất huyết tiêu hóa.')+H.tb(['Nhóm','Thuốc'],[
  ['Hồi sức',d('gib_nacl')+' · '+d('gib_rbc')],['Trước nội soi trên',d('gib_erythro')+' · '+d('gib_eso')+' · '+d('gib_panto')],['Nghi giãn TM',d('gib_octr')+' · '+d('gib_terli')+' · '+d('gib_ceftri')],['Xuất huyết dưới',d('gib_peg')],['Đảo ngược chống đông',d('gib_vitk')+' · '+d('gib_pcc')+' · '+d('gib_idaru')]])+H.p('Tốc độ bơm PPI: '+H.c('ppiinf','Công cụ tính truyền PPI')),
9:H.tb(['Tình huống','Định nghĩa','Hướng'],[
  ['Không kiểm soát được','Còn chảy máu (huyết động, Hb) dù điều trị nội soi/thuốc','Nút mạch/phẫu thuật; giãn TM: bóng chèn làm cầu nối → TIPS cứu vãn'],
  ['Chảy máu tái phát','Nôn máu/phân đen mới, tụt HA, Hb giảm ≥ 2 g/dL sau ổn định','Nội soi lại (cân nhắc kẹp OTS) → nút mạch → phẫu thuật'],
  ['Không tìm thấy nguồn','Nội soi trên + dưới bình thường','Nội soi lại nếu chuẩn bị kém; viên nang ruột non, CT mạch']]),
10:H.tb(['Nội dung','Khi nào'],[
  ['Hb','Mỗi 4–6 giờ khi đang chảy; trước ra viện; 1–2 tuần sau ra viện'],
  ['H. pylori','Xét nghiệm khi loét; âm tính trong lúc chảy máu → xét nghiệm lại'],
  ['Nội soi kiểm tra','Loét dạ dày 6–8 tuần; thắt TM theo lịch'],
  ['Thuốc chống huyết khối','Kế hoạch dùng lại ghi rõ trong giấy ra viện']])+
 H.h('Ra viện khi')+H.ul(['Huyết động ổn ≥ 24 giờ, Hb ổn định','Đã có nguyên nhân và kế hoạch điều trị (PPI, diệt H. pylori, NSBB…)','Đã quyết định về aspirin/chống đông'])+
 H.h('Quay lại ngay khi')+H.ul(['Nôn máu, phân đen mới, đi ngoài máu','Chóng mặt, ngất, khó thở']),
13:''},
treeIntro:H.p('Sơ đồ phân luồng xuất huyết tiêu hóa từ hồi sức đến định vị nguồn.'),
tree:{start:'q1',n:{
 q1:{short:'Huyết động',q:'Có sốc/không ổn định (HA tâm thu < 90, chỉ số sốc > 1, lactat tăng)?',y:'e_shock',n:'q2',u:'e_need'},
 q2:{short:'Xơ gan',q:'Có xơ gan/nghi tăng áp cửa?',y:'e_var',n:'q3'},
 q3:{short:'Nguồn trên',q:'Biểu hiện gợi ý nguồn trên (nôn máu, bã cà phê, phân đen, ure tăng)?',y:'q4',n:'q5'},
 q4:{short:'GBS',q:'Glasgow-Blatchford 0–1?',y:'e_out',n:'e_ugi'},
 q5:{short:'Oakland',q:'Xuất huyết dưới, Oakland ≤ 8?',y:'e_lgiout',n:'e_lgi'},
 e_shock:{dx:'Xuất huyết tiêu hóa có sốc',next:'Hồi sức, truyền máu theo lâm sàng; nghi nguồn trên → nội soi rất sớm (< 12 giờ); nguồn dưới → CT mạch → nút mạch',tx:'Dịch tinh thể bolus nhỏ, hồng cầu, vận mạch + kháng sinh nếu xơ gan; đảo ngược chống đông nếu đe dọa tính mạng',re:'Mỗi 15–30 phút',esc:'Hồi sức tích cực, can thiệp mạch, ngoại khoa',sec:6,drugs:['gib_rbc','gib_octr','gib_ceftri']},
 e_need:{dx:'Chưa đánh giá đủ huyết động',next:'Mạch, HA tư thế, lactat, Hb',tx:'—',re:'Ngay',esc:'—',sec:2},
 e_var:{dx:'Nghi xuất huyết do giãn TM',next:'Nội soi ≤ 12 giờ sau hồi sức',tx:'Vận mạch + ceftriaxone + truyền máu hạn chế; erythromycin trước nội soi',re:'Hb mỗi 6 giờ',esc:'Không kiểm soát → TIPS cứu vãn; Child C → TIPS sớm',sec:7,drugs:['gib_octr','gib_terli','gib_ceftri','gib_erythro']},
 e_out:{dx:'Xuất huyết trên nguy cơ rất thấp',next:'Nội soi ngoại trú sớm',tx:'PPI uống; xét nghiệm H. pylori',re:'Hb sau vài ngày',esc:'Triệu chứng tái phát',sec:5},
 e_ugi:{dx:'Xuất huyết tiêu hóa trên cần nhập viện',next:'Nội soi ≤ 24 giờ sau hồi sức',tx:'Erythromycin trước nội soi; PPI liều cao; điều trị theo Forrest',re:'Hb mỗi 6–12 giờ',esc:'Chảy máu tái phát/không ổn định',sec:7,drugs:['gib_erythro','gib_eso']},
 e_lgiout:{dx:'Xuất huyết dưới nguy cơ thấp',next:'Nội soi đại tràng ngoại trú',tx:'Ngừng NSAID; xem lại aspirin dự phòng tiên phát',re:'1–2 tuần',esc:'Chảy máu lại',sec:7},
 e_lgi:{dx:'Xuất huyết tiêu hóa dưới cần nhập viện',next:'Chuẩn bị ruột → nội soi đại tràng trong thời gian nằm viện; loại trừ nguồn trên nếu ure cao',tx:'Truyền máu hạn chế; PEG',re:'Hb mỗi 6–12 giờ',esc:'Mất ổn định → CT mạch → nút mạch',sec:7,drugs:['gib_peg']}}},
cases:[
 {title:'Phân đen ở người dùng kháng tiểu cầu kép',steps:[
  {h:'Bệnh cảnh',t:'Nam 67 tuổi, đặt stent mạch vành 6 tuần trước (aspirin + clopidogrel). Phân đen 2 ngày, chóng mặt. Mạch 108, HA 98/60, Hb 7,4 g/dL, ure tăng.',ask:{q:'Về thuốc kháng tiểu cầu?',o:[
   ['Tiếp tục aspirin; tạm ngừng clopidogrel và hội chẩn tim mạch; dùng lại P2Y12 trong 5 ngày',true,'Stent < 3 tháng: ngừng cả hai có nguy cơ huyết khối stent rất cao.'],
   ['Ngừng cả hai thuốc đến khi lành loét',false,'Nguy cơ huyết khối stent.'],
   ['Truyền tiểu cầu thường quy',false,'Không khuyến cáo (ACG–CAG 2022).']]}},
  {h:'Truyền máu',t:'',ask:{q:'Ngưỡng truyền máu ở bệnh nhân này?',o:[
   ['Hb < 8 g/dL (bệnh tim mạch), theo dõi quá tải',true,'Bệnh mạch vành → ngưỡng cao hơn.'],
   ['Hb < 7 g/dL như mọi người',false,'Bệnh tim mạch cần ngưỡng cao hơn.']]}},
  {h:'Nội soi',t:'Ổ loét tá tràng Forrest IIa. Đã cầm máu bằng clip + tiêm adrenalin.',ask:{q:'Sau nội soi?',o:[
   ['PPI liều cao 72 giờ → uống 2 lần/ngày đến ngày 14; xét nghiệm H. pylori',true,'Đúng phác đồ sau cầm máu nguy cơ cao.'],
   ['PPI uống 1 lần/ngày và cho ra viện ngay',false,'Forrest IIa nguy cơ chảy lại cao.']]}}]},
 {title:'Đi ngoài máu đỏ lượng lớn ở người cao tuổi',steps:[
  {h:'Bệnh cảnh',t:'Nữ 82 tuổi, đi ngoài máu đỏ sẫm 4 lần, HA 84/50, mạch 118. Ure tăng gấp 3 lần nền. Không xơ gan.',ask:{q:'Bước tiếp theo sau hồi sức?',o:[
   ['Ure cao + sốc: loại trừ nguồn trên bằng nội soi trên; nếu âm tính → CT mạch máu → nút mạch',true,'Đi ngoài máu đỏ kèm sốc có thể do xuất huyết trên ồ ạt.'],
   ['Chuẩn bị ruột 4 L PEG rồi nội soi đại tràng ngày mai',false,'Không phù hợp khi huyết động không ổn định.']]}},
  {h:'Kết quả',t:'Nội soi trên bình thường. CT mạch: thoát thuốc ở đại tràng sigma (túi thừa).',ask:{q:'Xử trí?',o:[
   ['Nút mạch can thiệp; ngoại khoa nếu thất bại',true,'Định vị được trên CT → nút mạch.'],
   ['Dùng acid tranexamic',false,'Không có lợi, tăng huyết khối.']]}}]}],
pearls:['"Ít máu hơn là tốt hơn": ngưỡng Hb 7 g/dL (tim mạch 8) – trừ khi đang sốc.','Ure tăng không tương xứng gợi ý nguồn trên dù biểu hiện máu đỏ.','Aspirin dự phòng thứ phát: không ngừng hoặc dùng lại sớm; dự phòng tiên phát: ngừng.','Xơ gan có xuất huyết: vận mạch + kháng sinh trước cả khi biết nguồn.','Acid tranexamic không còn chỗ trong xuất huyết tiêu hóa.'],
refs:[['acg_ugib21','Xuất huyết trên: phân tầng, truyền máu, PPI, nội soi'],['esge26','Nội soi xử trí loét, thời điểm nội soi, OTS'],['esge21','Truyền máu bệnh tim mạch, chống huyết khối'],['acg_lgib23','Xuất huyết dưới'],['bsg_lgib19','Xuất huyết dưới (BSG)'],['acgcag22','Thuốc chống huyết khối trong xuất huyết tiêu hóa'],['baveno7','Giãn TM'],['baveno8','Giãn TM, TIPS sớm'],['haltit','Acid tranexamic']],
pending:['Ngưỡng Oakland cho ra viện (ACG 2023) – chờ kiểm duyệt','Liều PCC theo INR – theo phác đồ huyết học đơn vị','Quy trình truyền máu khối lượng lớn tại Bệnh viện']
};
LEC.register('gib');
})();
