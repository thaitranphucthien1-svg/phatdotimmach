/* ===== BÀI GIẢNG: BỆNH NÃO GAN (mã 'he') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 he_lact:G('lact','điều trị đợt bệnh não gan rõ và dự phòng thứ phát','Bệnh não gan rõ (độ 2–4); dự phòng sau đợt đầu',{start:'25 mL uống/qua sonde mỗi 1–2 giờ đến khi đi ngoài ≥ 2 lần phân mềm',maint:'15–30 mL × 2–3 lần/ngày, chỉnh để 2–3 lần phân mềm/ngày',dur:'Dự phòng thứ phát kéo dài',lab:'Số lần đi ngoài, Na, K, dấu mất nước',stop:'Tiêu chảy nhiều, mất nước, tăng Na',src:['he14','acg_he26']}),
 he_lact_enema:G('lact','thụt giữ lactulose khi không uống/không đặt sonde được','Bệnh não gan nặng, nguy cơ hít sặc',{start:'300 mL lactulose + 700 mL nước (hoặc NaCl 0,9%) thụt giữ 30–60 phút',interval:'Mỗi 4–6 giờ',dur:'Đến khi uống/qua sonde được',route:'Thụt trực tràng',src:['he14']}),
 he_rifax:G('rifax','bệnh não gan – thêm vào lactulose','Cân nhắc ngay trong đợt cấp nhập viện; khuyến cáo mạnh khi tái phát dù đã dùng lactulose',{start:'550 mg × 2 lần/ngày (hoặc 400 mg × 3)',dur:'Kéo dài (dự phòng thứ phát)',note:'TIPS chương trình: bắt đầu 14 ngày trước, kéo dài ≥ 6 tháng (ACG 2026)',src:['he14','acg_he26']}),
 he_peg:G('peg','bệnh não gan cấp – thay thế lactulose','Lựa chọn thay thế',{start:'4 L PEG-ELS uống/qua sonde trong 4 giờ',dur:'1 lần (24 giờ)',ci:'Tắc ruột; nguy cơ hít sặc khi chưa bảo vệ đường thở',src:['acg_he26','easl_dc18']}),
 he_lola:G('lola','bệnh não gan – bổ sung (bằng chứng hạn chế)','Bổ sung khi không đáp ứng',{start:'20–30 g/ngày pha 500 mL truyền TM, ≤ 5 g/giờ',dur:'3–7 ngày',ci:'Suy thận nặng (creatinin rất cao) – thận trọng',src:['easl_dc18','baveno8']}),
 he_kcl:G('kclpo','hạ K làm nặng bệnh não gan','Hạ K',{start:'20–40 mmol/ngày chia 2–3 lần',dur:'Đến K 4–5 mmol/L',src:['he14']}),
 he_thiamine:G('thiamine','loại trừ/phòng bệnh não Wernicke ở người nghiện rượu','Xơ gan do rượu, suy dinh dưỡng – cho trước glucose',{src:['easl_nut19']})
});
LEC.he={title:'Bệnh não gan',upd:'23/12/2026',
quick:{
 alarm:['GCS ≤ 8, mất phản xạ bảo vệ đường thở','Nôn máu/phân đen kèm (xuất huyết)','Sốt, sốc (nhiễm khuẩn, SBP)','Dấu thần kinh khu trú, chấn thương đầu (xuất huyết nội sọ)','Hạ đường huyết'],
 now:['Glucose mao mạch NGAY','Bảo vệ đường thở khi độ 3–4 (nằm đầu cao 30°)','Tìm yếu tố khởi phát: nhiễm trùng (cấy máu, nước tiểu, CHỌC DỊCH BÁNG), xuất huyết, táo bón, lợi tiểu, hạ K/Na, AKI, an thần, rượu','Ngừng benzodiazepin, opioid, lợi tiểu (tạm)','CT sọ não nếu có dấu khu trú/chấn thương'],
 labs:['Glucose, Na, K, creatinin, công thức máu, INR','Cấy máu, nước tiểu; dịch báng (đếm tế bào)','Khí máu khi rối loạn ý thức nặng','Amoniac: KHÔNG đo thường quy; nếu đã đo mà bình thường → tìm nguyên nhân khác'],
 tx:[d('he_lact','Lactulose')+' 25 mL mỗi 1–2 giờ đến khi đi ngoài ≥ 2 lần, sau đó chỉnh 2–3 lần phân mềm/ngày','Không uống được: qua sonde hoặc '+d('he_lact_enema','thụt giữ'),'Đợt cấp nhập viện: cân nhắc thêm sớm '+d('he_rifax','rifaximin 550 mg × 2')+'; tái phát: bắt buộc thêm','Bù '+d('he_kcl','K')+'; KHÔNG hạn chế đạm'],
 avoid:['Hạn chế đạm','Dùng amoniac để chỉnh liều/đánh giá đáp ứng','Benzodiazepin để an thần','Lactulose quá mức → mất nước, tăng Na','Bỏ sót nhiễm trùng/xuất huyết là yếu tố khởi phát'],
 call:['Hồi sức: độ 3–4','Ghép gan: sau đợt bệnh não gan rõ đầu tiên ở xơ gan','Chẩn đoán không rõ: thần kinh'],
 icu:['Độ 3–4 / GCS ≤ 8','Kèm xuất huyết giãn TM, sốc nhiễm khuẩn','Kích động không kiểm soát cần an thần']},
s:{
1:H.h('Định nghĩa')+H.p('Rối loạn chức năng não do suy gan và/hoặc thông cửa – chủ, phổ từ tối thiểu đến hôn mê. Chẩn đoán lâm sàng sau loại trừ nguyên nhân khác.'+s('he14'))+H.tb(['Phân loại','Nội dung'],[['Theo bệnh nền','A: suy gan cấp; B: thông cửa – chủ không bệnh gan; C: xơ gan'],['Theo diễn tiến','Từng đợt, tái phát (≤ 6 tháng), dai dẳng'],['Theo yếu tố khởi phát','Có/không yếu tố khởi phát'],['Theo mức độ','Kín đáo (tối thiểu + độ 1) – rõ (độ 2–4)']])+H.h('Khi nào nghĩ đến')+H.ul(['Người xơ gan thay đổi hành vi, đảo ngược giấc ngủ, lơ mơ, run vẫy','Người nhà nhận thấy "khác thường"','Lái xe kém, sai sót công việc (kín đáo)']),
2:s('he14')+s('easl_dc18')+H.ol(['Đường thở – glucose','Loại trừ nguyên nhân khác (mục 04)','Phân độ West Haven','Tìm và điều trị yếu tố khởi phát','Lactulose ± rifaximin','Dinh dưỡng, phòng tái phát'])+H.tb(['Tình trạng','Hướng'],[['Độ 3–4','Hồi sức, bảo vệ đường thở, lactulose qua sonde/thụt'],['Độ 2','Nhập viện, lactulose uống'],['Kín đáo','Ngoại trú; cân nhắc điều trị nếu ảnh hưởng chất lượng sống']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['Glucose','Mọi bệnh nhân','< 3,9 mmol/L','Hạ đường huyết giống bệnh não gan','Điều trị ngay'],
  ['Na, K, creatinin','Mọi bệnh nhân','Hạ K, hạ Na, AKI','Yếu tố khởi phát','Bù K; ngừng lợi tiểu'],
  ['Công thức máu, Hb, ure','Mọi bệnh nhân','Hb giảm, ure tăng','Xuất huyết tiêu hóa','Nội soi'],
  ['Dịch báng – bạch cầu đa nhân','Có cổ trướng','≥ 250/mm³','SBP','Kháng sinh + albumin'],
  ['Cấy máu, nước tiểu, X-quang ngực','Mọi bệnh nhân nhập viện','—','Nhiễm trùng','Kháng sinh'],
  ['CT sọ não','Dấu khu trú, chấn thương, không đáp ứng điều trị','—','Xuất huyết nội sọ','Ngoại thần kinh'],
  ['Amoniac máu','Chỉ khi chẩn đoán không chắc chắn','Bình thường giúp loại trừ','Không tương quan mức độ','Không dùng để theo dõi'+s('acg_he26')],
  ['Test tâm thần kinh (PHES, Stroop)','Nghi bệnh não gan tối thiểu','—','Kín đáo','Chuyên khoa']]),
4:H.h('Phân độ West Haven')+s('he14')+H.tb(['Độ','Biểu hiện'],[['Tối thiểu','Chỉ phát hiện bằng test tâm thần kinh'],['1','Giảm chú ý, rối loạn giấc ngủ, hưng phấn/lo âu'],['2','Lơ mơ, mất định hướng thời gian, run vẫy, thay đổi nhân cách'],['3','Ngủ gà nhưng gọi được, lú lẫn nặng, mất định hướng không gian'],['4','Hôn mê']])+
 H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Gợi ý','Xét nghiệm'],[['Hạ đường huyết','Vã mồ hôi, đáp ứng glucose','Glucose'],['Xuất huyết nội sọ','Dấu khu trú, chấn thương, rối loạn đông','CT sọ'],['Hội chứng Wernicke','Rượu, rung giật nhãn cầu, thất điều','Thiamin thử'],['Ngộ độc/cai rượu, an thần','Tiền sử','—'],['Nhiễm khuẩn thần kinh','Sốt, cổ cứng','Chọc dịch não tủy'],['Hạ Na nặng, tăng CO₂, ure huyết','—','Điện giải, khí máu'],['Động kinh không co giật','Dao động ý thức','Điện não']]),
5:H.tb(['Yếu tố','Ý nghĩa'],[['Độ West Haven','Độ 3–4: hồi sức'],['Child-Pugh '+H.c('cp','Tính')+' / MELD '+H.c('meld','Tính'),'Tiên lượng; đợt bệnh não gan rõ là chỉ định đánh giá ghép'],['Tái phát','Nguy cơ tử vong cao; cân nhắc shunt cửa – chủ tự phát']])+H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[['Ngoại trú','Kín đáo; độ 1 có người chăm sóc, yếu tố khởi phát đã xử lý'],['Nhập viện','Độ ≥ 2'],['Hồi sức','Độ 3–4, GCS ≤ 8']]),
6:H.h('0–6 giờ')+H.ul(['Đường thở; glucose; '+d('he_thiamine','thiamin')+' trước glucose ở người nghiện rượu','Ngừng thuốc an thần, lợi tiểu; bù dịch nếu mất nước','Tìm yếu tố khởi phát (mục 03)',d('he_lact','Lactulose')+' uống/sonde; không uống được: '+d('he_lact_enema','thụt giữ')])+H.h('6–72 giờ')+H.ul(['Chỉnh lactulose đạt 2–3 lần phân mềm/ngày','Bù '+d('he_kcl','K')+'; hạ Na: ngừng lợi tiểu, hạn chế nước khi Na < 125, tăng chậm ≤ 8 mmol/L/24 giờ','Cân nhắc '+d('he_rifax','rifaximin')+' ngay từ đợt cấp'+s('acg_he26'),'Không cải thiện 48–72 giờ: tìm yếu tố khởi phát ẩn, CT sọ, shunt'+'; thay thế '+d('he_peg','PEG')+'; bổ sung '+d('he_lola','LOLA')])+
 H.h('Dinh dưỡng')+H.ul(['35–40 kcal/kg/ngày; đạm 1,2–1,5 g/kg/ngày – KHÔNG hạn chế đạm','Bữa phụ tối muộn; đạm thực vật/sữa nếu không dung nạp thịt'])+s('easl_nut19'),
7:H.tb(['Bối cảnh','Xử trí'],[
  ['Yếu tố khởi phát: nhiễm trùng/SBP','Kháng sinh; SBP + albumin (bài Cổ trướng)'],
  ['Xuất huyết tiêu hóa','Bài Xuất huyết tiêu hóa/Xơ gan; lactulose loại máu khỏi ruột'],
  ['Táo bón','Lactulose, thụt'],
  ['Hạ K, hạ Na, AKI','Bù K, ngừng lợi tiểu; AKI: bài AKI/HRS-AKI'],
  ['Thuốc an thần/opioid','Ngừng; flumazenil chỉ khi chắc chắn do benzodiazepin – thận trọng'],
  ['Tái phát/dai dẳng','Rifaximin; bổ sung kẽm khi kẽm máu thấp (ACG 2026); tìm shunt cửa – chủ tự phát (CT) → nút shunt; sau TIPS: cân nhắc thu nhỏ TIPS'],
  ['Kích động','An thần liều thấp tác dụng ngắn ở hồi sức; tránh benzodiazepin']])+
 H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Loại trừ sa sút trí tuệ, đột quỵ, thuốc'],['Suy tim','Thận trọng dịch, PEG'],['Bệnh thận mạn','Lactulose, rifaximin không cần chỉnh; LOLA thận trọng; ure huyết là chẩn đoán phân biệt'],['ĐTĐ','Hạ đường huyết là chẩn đoán phân biệt; lactulose có thể ảnh hưởng đường huyết ít'],['Có thai','Hội chẩn sản – gan']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh bệnh não gan.')+H.tb(['Nhóm','Thuốc'],[['Chính',d('he_lact')+' · '+d('he_lact_enema')+' · '+d('he_rifax')],['Thay thế/bổ sung',d('he_peg')+' · '+d('he_lola')],['Hỗ trợ',d('he_kcl')+' · '+d('he_thiamine')]]),
9:s('he14')+H.tb(['Tình huống','Định nghĩa','Hướng'],[['Không đáp ứng','Không cải thiện sau 24–48 giờ điều trị đúng','Yếu tố khởi phát ẩn, chẩn đoán khác, shunt; thêm rifaximin'],['Tái phát','Đợt mới ≤ 6 tháng','Dự phòng lactulose + rifaximin; đánh giá ghép'],['Dai dẳng','Không về bình thường giữa các đợt','Shunt, TIPS; ghép gan']]),
10:H.tb(['Nội dung','Khi nào'],[['Ý thức, số lần đi ngoài','Mỗi ngày khi nằm viện'],['Điện giải, creatinin','Hằng ngày khi nằm viện'],['Tái khám','1–2 tuần sau ra viện']])+H.h('Ra viện khi')+H.ul(['Ý thức về nền','Người nhà biết chỉnh lactulose theo số lần đi ngoài','Không lái xe, nhất là trong 3 tháng sau đợt rõ (ACG 2026)','Rà soát giảm thuốc: opioid, benzodiazepin, gabapentin, PPI không cần thiết'])+H.h('Quay lại ngay khi')+H.ul(['Lơ mơ, ngủ đảo ngược','Táo bón > 2 ngày, sốt, phân đen']),
13:''},
treeIntro:H.p('Sơ đồ xử trí rối loạn ý thức ở người xơ gan.'),
tree:{start:'q1',n:{
 q1:{short:'Glucose',q:'Glucose < 3,9 mmol/L?',y:'e_hypo',n:'q2'},
 q2:{short:'Đường thở',q:'GCS ≤ 8 hoặc mất phản xạ bảo vệ đường thở?',y:'e_icu',n:'q3'},
 q3:{short:'Thần kinh khu trú',q:'Dấu thần kinh khu trú/chấn thương đầu?',y:'e_ct',n:'q4'},
 q4:{short:'Yếu tố khởi phát',q:'Đã tìm thấy yếu tố khởi phát (nhiễm trùng, xuất huyết, táo bón, điện giải, thuốc)?',y:'e_trig',n:'e_noTrig',u:'e_search'},
 e_hypo:{dx:'Hạ đường huyết',next:'Glucose TM; thiamin trước ở người nghiện rượu',tx:'Điều chỉnh rồi đánh giá lại ý thức',re:'15 phút',esc:'—',sec:4,drugs:['he_thiamine']},
 e_icu:{dx:'Bệnh não gan độ 3–4',next:'Đặt nội khí quản, hồi sức',tx:'Lactulose qua sonde/thụt giữ; tìm yếu tố khởi phát',re:'Liên tục',esc:'—',sec:6,drugs:['he_lact','he_lact_enema']},
 e_ct:{dx:'Cần loại trừ xuất huyết nội sọ',next:'CT sọ não',tx:'Điều trị bệnh não gan song song',re:'—',esc:'Ngoại thần kinh',sec:4},
 e_search:{dx:'Chưa tìm yếu tố khởi phát',next:'Cấy, chọc dịch báng, Hb/ure, điện giải, rà thuốc',tx:'Lactulose',re:'Ngay',esc:'—',sec:3},
 e_trig:{dx:'Bệnh não gan rõ có yếu tố khởi phát',next:'Điều trị yếu tố khởi phát',tx:'Lactulose đến 2–3 lần phân mềm/ngày; cân nhắc thêm rifaximin; dự phòng thứ phát',re:'Ý thức 6–12 giờ',esc:'Không đáp ứng 48 giờ',sec:7,drugs:['he_lact','he_rifax']},
 e_noTrig:{dx:'Bệnh não gan không rõ yếu tố khởi phát',next:'Tìm kỹ hơn; CT tìm shunt cửa – chủ',tx:'Lactulose + rifaximin',re:'24–48 giờ',esc:'Ghép gan',sec:9,drugs:['he_lact','he_rifax']}}},
cases:[
 {title:'Lơ mơ sau dùng thuốc ngủ và lợi tiểu',steps:[
  {h:'Bệnh cảnh',t:'Nam 61 tuổi, xơ gan Child B, được kê diazepam vì mất ngủ và tăng furosemide. Lơ mơ, mất định hướng thời gian, run vẫy. K 2,9, Na 128, creatinin tăng nhẹ. Không sốt.',ask:{q:'Độ West Haven và xử trí?',o:[
   ['Độ 2; ngừng diazepam và lợi tiểu, bù K, lactulose; vẫn chọc dịch báng/cấy để loại trừ nhiễm trùng',true,'Nhiều yếu tố khởi phát cùng lúc; không bỏ qua SBP.'],
   ['Độ 3; hạn chế đạm và đo amoniac mỗi ngày',false,'Không hạn chế đạm, không theo dõi bằng amoniac.']]}}]},
 {title:'Tái phát lần 2 trong 3 tháng',steps:[
  {h:'Bệnh cảnh',t:'Nữ 55 tuổi, đã dùng lactulose sau đợt đầu, nay tái phát dù đi ngoài 2 lần/ngày.',ask:{q:'Bước tiếp?',o:[
   ['Thêm rifaximin 550 mg × 2; tìm yếu tố khởi phát; đánh giá ghép gan; cân nhắc CT tìm shunt',true,'Dự phòng thứ phát khi tái phát.'],
   ['Tăng lactulose đến tiêu chảy 6 lần/ngày',false,'Mất nước, tăng Na làm nặng thêm.']]}}]}],
pearls:['Glucose đầu tiên – luôn luôn.','Amoniac không dùng để theo dõi.','Không hạn chế đạm.','Bệnh não gan luôn có "lý do": tìm nhiễm trùng, xuất huyết, thuốc, điện giải.','Đợt bệnh não gan rõ đầu tiên = thời điểm đánh giá ghép gan.'],
refs:[['he14','AASLD/EASL 2014'],['acg_he26','Lactulose, rifaximin, amoniac, đạm, lái xe'],['easl_dc18','Xơ gan mất bù'],['easl_nut19','Dinh dưỡng'],['baveno8','LOLA']],
pending:['Toàn văn ACG 2026 (trang tạp chí chặn truy cập): liều PEG, LOLA','Bệnh viện có rifaximin hay không']
};
LEC.register('he');
})();
