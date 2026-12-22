/* ===== BÀI GIẢNG: HEN PHẾ QUẢN CẤP (mã 'asthma') – v2.12.0 – Bản dự thảo =====
   Nguồn: GINA 2025. Hướng dẫn Bộ Y tế: chưa đối chiếu trong bài này. */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 ah_salb_mdi:G('salb','cơn hen cấp nhẹ – trung bình – bình xịt qua buồng đệm','Cắt cơn đầu tay',{start:'4–10 nhát (100 mcg/nhát) qua buồng đệm mỗi 20 phút trong giờ đầu',maint:'Sau đó mỗi 1–4 giờ theo đáp ứng',dur:'Đến khi ổn định',src:['gina25']}),
 ah_salb_neb:G('salb','cơn hen nặng – khí dung bằng oxy','Cắt cơn – cơn nặng',{start:'2,5–5 mg khí dung mỗi 20 phút × 3 lần',maint:'Sau đó mỗi 1–4 giờ; đe dọa tính mạng: khí dung liên tục',dur:'Theo đáp ứng',note:'Theo dõi nhịp tim, kali, lactat',src:['gina25']}),
 ah_budfor:G('budfor','cơn hen nhẹ – trung bình (cắt cơn chống viêm) và sau cơn (MART)','Thay SABA ở người đang dùng budesonid-formoterol',{start:'Cắt cơn: 1 liều hít 160/4,5 mcg, nhắc lại sau vài phút nếu cần',maint:'Sau cơn: 1–2 liều × 2 lần/ngày + 1 liều khi cần',max:'12 liều hít/ngày (formoterol 54 mcg)',dur:'Kéo dài; đánh giá lại 2–7 ngày',src:['gina25']}),
 ah_ipra:G('ipra','cơn hen nặng tại cấp cứu','Phối hợp SABA trong giờ đầu',{start:'0,5 mg khí dung mỗi 20 phút × 3 lần trong giờ đầu',dur:'Giờ đầu (không cần sau khi nhập viện)',src:['gina25']}),
 ah_pred:G('pred','cơn hen cấp – corticoid uống','Mọi cơn trung bình – nặng',{start:'40–50 mg uống × 1 lần/ngày buổi sáng',dur:'5–7 ngày, không cần giảm dần',src:['gina25']}),
 ah_mpred:G('mpred','cơn hen nặng không uống được','Thay thế đường TM',{start:'40 mg TM × 1 lần/ngày',dur:'Chuyển uống sớm',src:['gina25']}),
 ah_hcort:G('hcort','cơn hen nặng không uống được','Thay thế đường TM',{start:'100 mg TM mỗi 6–8 giờ',dur:'Chuyển uống sớm',src:['gina25']}),
 ah_mg:G('mgso4','cơn hen nặng không đáp ứng điều trị ban đầu','Bổ sung',{start:'2 g truyền TM trong 20 phút, 1 liều',dur:'1 liều',note:'Theo dõi HA, phản xạ gân xương; thận trọng suy thận',src:['gina25']})
});
LEC.asthma={title:'Hen phế quản cấp',upd:'22/12/2026',
quick:{
 alarm:['Lơ mơ, lú lẫn, phổi im lặng (đe dọa tính mạng)','Nói từng từ, ngồi cúi người, co kéo','Nhịp thở > 30, mạch > 120, SpO₂ < 90%','PEF ≤ 50% dự đoán/tốt nhất','PaCO₂ bình thường hoặc tăng ở cơn nặng'],
 now:['Đánh giá mức độ: khả năng nói, nhịp thở, mạch, SpO₂, PEF','Oxy đích SpO₂ 93–95%',d('ah_salb_mdi','Salbutamol 4–10 nhát')+' qua buồng đệm mỗi 20 phút (nặng: '+d('ah_salb_neb','khí dung')+' + '+d('ah_ipra','ipratropium')+')',d('ah_pred','Prednisolon 40–50 mg')+' trong giờ đầu','Đánh giá lại sau 1 giờ'],
 labs:['PEF trước và sau điều trị','SpO₂; khí máu khi nặng/SpO₂ < 92%','X-quang chỉ khi nghi biến chứng (tràn khí, viêm phổi)','Kali (SABA liều cao)'],
 tx:['Không đáp ứng: '+d('ah_mg','magnesi sulfat 2 g TM'),'Không uống được: '+d('ah_mpred','methylprednisolon')+' / '+d('ah_hcort','hydrocortison'),'Ra viện: ICS duy trì ('+d('ah_budfor','budesonid-formoterol')+' MART)'],
 avoid:['Thuốc an thần','Theophyllin/aminophyllin thường quy','Kháng sinh khi không có bằng chứng nhiễm khuẩn','Cho về chỉ với SABA, không có ICS','Bỏ qua PaCO₂ "bình thường" ở cơn nặng'],
 call:['Hồi sức: đe dọa tính mạng, không đáp ứng, tăng CO₂','Hô hấp: hen nặng, cơn tái phát'],
 icu:['Lơ mơ, lú lẫn, phổi im lặng','PaCO₂ tăng, toan hô hấp','Mệt cơ, ngừng thở','Không đáp ứng sau điều trị tích cực']},
s:{
1:H.h('Nhận diện cơn hen cấp')+s('gina25')+H.p('Khó thở, khò khè, ho, nặng ngực tăng dần so với thường ngày, kèm giảm chức năng phổi (PEF/FEV₁), cần thay đổi điều trị.')+H.tb(['Yếu tố nguy cơ tử vong do hen','Ý nghĩa'],[['Tiền sử đặt nội khí quản hoặc vào ICU vì hen','Nguy cơ rất cao'],['Nhập viện/cấp cứu vì hen trong năm qua','Ngưỡng nhập viện thấp hơn'],['Đang hoặc vừa ngừng corticoid uống','Hen không kiểm soát'],['Không dùng ICS, dùng > 1 bình SABA/tháng','Kiểm soát kém'],['Bệnh tâm thần, vấn đề tâm lý xã hội, kém tuân thủ','Đến muộn'],['Dị ứng thức ăn (người hen)','Phản vệ kèm']])+H.box('caut','Mọi khò khè không phải hen: suy tim, dị vật, rối loạn dây thanh, phản vệ, COPD – đặc biệt người > 40 tuổi hút thuốc.'),
2:H.h('Tiếp cận tại cấp cứu')+s('gina25')+H.ol(['Đánh giá nhanh mức độ (bảng mục 05) và dấu hiệu đe dọa tính mạng','Oxy đích SpO₂ 93–95%','SABA lặp lại mỗi 20 phút trong giờ đầu; nặng: thêm ipratropium','Corticoid toàn thân trong giờ đầu','Đánh giá lại sau 1 giờ: PEF, SpO₂, khả năng nói','Không đáp ứng: magnesi sulfat TM, gọi hồi sức','Quyết định nhập viện hay ra về'])+H.tb(['Thời điểm','Việc cần làm'],[['0–20 phút','Oxy, SABA (± ipratropium), PEF ban đầu'],['20–60 phút','SABA lặp; corticoid uống/TM'],['1 giờ','PEF, SpO₂: ≥ 60–80% → chuẩn bị ra về; < 60% → tiếp tục, cân nhắc nhập viện'],['1–4 giờ','Không đáp ứng: MgSO₄, hồi sức']]),
3:s('gina25')+H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['PEF','Mọi bệnh nhân hợp tác được','% dự đoán hoặc tốt nhất','≤ 50%: nặng; > 60–80% sau điều trị: có thể ra về','Theo dõi đáp ứng'],
  ['SpO₂','Mọi bệnh nhân','%','< 90%: nặng','Oxy đích 93–95%'],
  ['Khí máu động mạch '+H.c('acidbase','Phân tích khí máu'),'Cơn nặng, SpO₂ < 92%, PEF < 50%','PaCO₂ bình thường hoặc tăng (> 45 mmHg)','Mệt cơ, sắp suy hô hấp','Hồi sức'],
  ['X-quang ngực','Nghi biến chứng, không đáp ứng, sốt','Tràn khí, viêm phổi, xẹp phổi','Không làm thường quy','Xử trí biến chứng'],
  ['Kali','SABA liều cao','mmol/L','Hạ kali','Bù kali'],
  ['Lactat','SABA liều cao kéo dài','> 2 mmol/L','Tăng do salbutamol (beta-2)','Không hiểu nhầm là giảm tưới máu'],
  ['Công thức máu','Nhập viện','Bạch cầu ái toan','Kiểu hình hen','Ghi nhận cho điều trị lâu dài'],
  ['ECG','Người cao tuổi, nhịp nhanh nhiều','—','Thiếu máu cơ tim, loạn nhịp','Theo dõi']]),
4:H.h('Chẩn đoán')+H.p('Người có hen (hoặc tiền sử gợi ý: khò khè từng đợt, biến thiên chức năng phổi, đáp ứng giãn phế quản) có triệu chứng nặng lên cấp tính kèm giảm PEF.'+s('gina25'))+H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Gợi ý','Phân biệt'],[['Phản vệ','Mày đay, tụt HA, phù mạch, tiếp xúc dị nguyên','Adrenalin tiêm bắp (bài Phản vệ)'],['Suy tim cấp (hen tim)','Tuổi cao, bệnh tim, ran ẩm, phù','BNP, siêu âm'],['Đợt cấp COPD','Hút thuốc, khó thở mạn','Oxy đích 88–92%'],['Rối loạn dây thanh','Khò khè thì hít vào, khàn tiếng','Nội soi thanh quản'],['Dị vật đường thở','Đột ngột, một bên','X-quang, nội soi'],['Tràn khí màng phổi','Đau ngực, mất rì rào một bên','X-quang'],['Thuyên tắc phổi','Không khò khè rõ, yếu tố nguy cơ','CT mạch phổi']]),
5:H.h('Phân độ mức độ cơn hen (GINA 2025)')+s('gina25')+H.tb(['Mức','Dấu hiệu'],[['Nhẹ – trung bình','Nói được câu, thích ngồi hơn nằm, không kích thích; nhịp thở tăng; không co kéo cơ phụ; mạch 100–120; SpO₂ 90–95%; PEF > 50%'],['Nặng','Nói từng từ, ngồi cúi người ra trước, kích thích; nhịp thở > 30; co kéo cơ phụ; mạch > 120; SpO₂ < 90%; PEF ≤ 50%'],['Đe dọa tính mạng','Lơ mơ, lú lẫn hoặc phổi im lặng']])+H.box('dang','Ở cơn nặng, PaCO₂ "bình thường" là dấu hiệu mệt cơ – không yên tâm.')+H.h('Nơi điều trị')+H.tb(['Nơi','Khi nào'],[['Ra về','PEF > 60–80% sau điều trị, SpO₂ > 94% khí trời, ổn định'],['Nhập viện','Cơn nặng không đáp ứng sau 1 giờ; PEF < 60% sau điều trị; SpO₂ < 92%; yếu tố nguy cơ tử vong'],['ICU','Đe dọa tính mạng, không đáp ứng, tăng CO₂']]),
6:H.h('Điều trị ban đầu')+s('gina25')+H.tb(['Thuốc','Liều','Ghi chú'],[[d('ah_salb_mdi','Salbutamol bình xịt + buồng đệm'),'4–10 nhát mỗi 20 phút trong giờ đầu','Hiệu quả tương đương khí dung ở cơn nhẹ – trung bình'],[d('ah_budfor','Budesonid-formoterol'),'1 liều hít khi cần, nhắc lại sau vài phút; tối đa 12 liều/ngày','Người đang dùng MART'],[d('ah_salb_neb','Salbutamol khí dung'),'2,5–5 mg mỗi 20 phút × 3','Cơn nặng; chạy bằng oxy'],[d('ah_ipra','Ipratropium'),'0,5 mg mỗi 20 phút × 3 trong giờ đầu','Cơn nặng'],[d('ah_pred','Prednisolon'),'40–50 mg/ngày × 5–7 ngày','Trong giờ đầu; uống hiệu quả như TM'],[d('ah_mpred','Methylprednisolon')+' / '+d('ah_hcort','hydrocortison'),'40 mg TM/ngày / 100 mg TM mỗi 6–8 giờ','Khi không uống được'],[d('ah_mg','Magnesi sulfat'),'2 g TM trong 20 phút','Cơn nặng không đáp ứng điều trị ban đầu']])+H.h('Oxy')+H.ul(['Đích SpO₂ 93–95% (người lớn) – tránh oxy quá mức','Khí dung bằng oxy ở cơn nặng'])+H.box('caut','Không dùng thường quy: an thần, kháng sinh (khi không có bằng chứng nhiễm khuẩn), theophyllin/aminophyllin TM.'),
7:H.h('A. Đe dọa tính mạng')+H.ul(['Báo hồi sức; chuẩn bị đặt nội khí quản (người có kinh nghiệm)','Khí dung SABA liên tục + ipratropium; corticoid TM; '+d('ah_mg','MgSO₄'),'Thở máy: tần số thấp, thời gian thở ra dài, chấp nhận tăng CO₂ – tránh auto-PEEP, tràn khí','Thông khí không xâm nhập: bằng chứng hạn chế, chỉ ở nơi có kinh nghiệm – chờ kiểm duyệt'])+
 H.h('B. Biến chứng')+H.tb(['Biến chứng','Xử trí'],[['Tràn khí màng phổi/trung thất','Dẫn lưu; thận trọng thông khí áp lực dương'],['Hạ kali, tăng lactat','Bù kali; lactat do salbutamol'],['Viêm phổi','Kháng sinh theo bài Viêm phổi cộng đồng'],['Tăng glucose','Theo dõi khi dùng corticoid']])+
 H.h('C. Đối tượng đặc biệt')+H.tb(['Đối tượng','Điều chỉnh'],[['Có thai','Điều trị như người không có thai; oxy đủ (SpO₂ ≥ 95%), theo dõi thai; corticoid không bị chống chỉ định'],['Người cao tuổi','Nghĩ COPD, suy tim chồng lấp; SABA gây nhịp nhanh, hạ kali'],['Dị ứng NSAID/aspirin (bệnh hô hấp do aspirin)','Tránh NSAID'],['Đang dùng chẹn beta không chọn lọc','Có thể gây co thắt – xem lại chỉ định']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh cơn hen cấp. Liều người lớn, cố định, không tính theo cân nặng.')+H.tb(['Nhóm','Thuốc'],[['Cắt cơn',d('ah_salb_mdi')+' · '+d('ah_salb_neb')+' · '+d('ah_budfor')],['Kháng cholinergic',d('ah_ipra')],['Corticoid',d('ah_pred')+' · '+d('ah_mpred')+' · '+d('ah_hcort')],['Bổ sung',d('ah_mg')]])+H.p('Liều trẻ em không thuộc phạm vi bài này.'),
9:H.h('Không đáp ứng sau 1 giờ')+s('gina25')+H.tb(['Nguyên nhân','Việc cần làm'],[['Cơn nặng thật','MgSO₄, khí dung liên tục, hồi sức'],['Kỹ thuật dùng thuốc','Kiểm tra buồng đệm, khí dung'],['Biến chứng','X-quang: tràn khí'],['Chẩn đoán khác','Phản vệ, suy tim, rối loạn dây thanh, dị vật'],['Mệt cơ','Khí máu: PaCO₂ tăng → hồi sức']])+H.h('Cơn tái phát, hen kiểm soát kém')+H.ul(['Kiểm tra kỹ thuật hít, tuân thủ, yếu tố khởi phát','Tăng bậc điều trị ICS; MART với budesonid-formoterol','Hen nặng: hội chẩn chuyên khoa, cân nhắc sinh học','Không bao giờ điều trị chỉ với SABA']),
10:H.h('Tiêu chuẩn ra viện')+s('gina25')+H.ul(['PEF > 60–80% dự đoán/tốt nhất','SpO₂ > 94% khí trời','Triệu chứng ổn định','Có ICS duy trì và kế hoạch hành động bằng văn bản'])+H.h('Đơn ra viện')+H.ul([d('ah_pred','Prednisolon 40–50 mg')+' đủ 5–7 ngày','ICS-formoterol duy trì và cắt cơn ('+d('ah_budfor','budesonid-formoterol')+')','Kiểm tra kỹ thuật hít trước khi về'])+H.h('Tái khám')+H.tb(['Thời điểm','Nội dung'],[['2–7 ngày','Triệu chứng, PEF, tuân thủ'],['1–3 tháng','Đánh giá kiểm soát hen, điều chỉnh bậc'],['Liên tục','Tránh yếu tố khởi phát, cai thuốc lá, tiêm phòng cúm']])},
treeIntro:H.p('Sơ đồ xử trí cơn hen cấp theo GINA 2025.'),
tree:{start:'q1',n:{
 q1:{short:'Đe dọa tính mạng',q:'Lơ mơ, lú lẫn hoặc phổi im lặng?',y:'e_lt',n:'q2'},
 q2:{short:'Cơn nặng',q:'Nói từng từ, nhịp thở > 30, mạch > 120, SpO₂ < 90% hoặc PEF ≤ 50%?',y:'e_sev',n:'e_mm',u:'e_sev',info:'Chưa đánh giá được PEF → xử trí như cơn nặng nếu lâm sàng nghi ngờ.'},
 e_mm:{dx:'Cơn hen nhẹ – trung bình',next:'PEF sau 1 giờ',tx:'SABA bình xịt 4–10 nhát mỗi 20 phút; prednisolon 40–50 mg; oxy đích 93–95%',re:'1 giờ',esc:'Không đáp ứng → như cơn nặng',sec:6,drugs:['ah_salb_mdi','ah_pred','ah_budfor']},
 e_sev:{dx:'Cơn hen nặng',next:'Khí máu, theo dõi sát',tx:'SABA khí dung + ipratropium mỗi 20 phút × 3; corticoid; MgSO₄ nếu không đáp ứng',re:'Mỗi 20–60 phút',esc:'PaCO₂ tăng, mệt cơ → ICU',sec:6,drugs:['ah_salb_neb','ah_ipra','ah_pred','ah_mg']},
 e_lt:{dx:'Cơn hen đe dọa tính mạng',next:'Báo hồi sức, chuẩn bị đặt nội khí quản',tx:'Khí dung liên tục, corticoid TM, MgSO₄',re:'Liên tục',esc:'Hồi sức tích cực',sec:7,drugs:['ah_salb_neb','ah_mpred','ah_mg']}}},
cases:[
 {title:'PaCO₂ "bình thường" ở cơn nặng',steps:[
  {h:'Bệnh cảnh',t:'Nữ 28 tuổi, hen, khó thở 6 giờ, nói từng từ, nhịp thở 32, mạch 128, SpO₂ 89%. Đã khí dung salbutamol 3 lần + ipratropium, prednisolon 50 mg. Khí máu: pH 7,38, PaCO₂ 44 mmHg.',ask:{q:'Nhận định?',o:[
   ['Đáng lo – PaCO₂ bình thường ở cơn nặng là dấu hiệu mệt cơ; MgSO₄ 2 g TM, báo hồi sức',true,'Cơn nặng thường có PaCO₂ thấp do thở nhanh.'],
   ['Khí máu bình thường – yên tâm, tiếp tục khí dung',false,'Bỏ sót nguy cơ suy hô hấp.']]}},
  {h:'Sau 1 giờ',t:'Lơ mơ, rì rào phế nang giảm hai bên, PaCO₂ 58.',ask:{q:'Hướng?',o:[
   ['Đặt nội khí quản bởi người có kinh nghiệm; thở máy tần số thấp, thở ra dài',true,'Đe dọa tính mạng.'],
   ['Thêm diazepam để bệnh nhân bớt kích thích',false,'An thần chống chỉ định khi chưa kiểm soát đường thở.']]}}]},
 {title:'Ra về sau cơn hen trung bình',steps:[
  {h:'Bệnh cảnh',t:'Nam 35 tuổi, chỉ dùng salbutamol khi cần, 2 bình/tháng. Sau 1 giờ điều trị: PEF 75% dự đoán, SpO₂ 96%.',ask:{q:'Đơn ra về?',o:[
   ['Prednisolon 40–50 mg × 5–7 ngày + budesonid-formoterol duy trì và cắt cơn, tái khám 2–7 ngày',true,'Không bao giờ ra về chỉ với SABA.'],
   ['Tiếp tục salbutamol khi cần, không cần thêm',false,'SABA đơn độc làm tăng nguy cơ cơn nặng, tử vong.']]}},
  {h:'Câu hỏi của bệnh nhân',t:'Hỏi có cần giảm liều prednisolon dần không.',ask:{q:'Trả lời?',o:[
   ['Không cần giảm dần khi dùng ≤ 1–2 tuần',true,'GINA.'],
   ['Phải giảm dần 2 tuần để tránh suy thượng thận',false,'Không cần với đợt ngắn.']]}}]}],
pearls:['Đích SpO₂ ở hen là 93–95%, khác COPD.','PaCO₂ bình thường ở cơn nặng = sắp kiệt sức.','Corticoid uống trong giờ đầu, hiệu quả như TM.','Không ra về chỉ với SABA – luôn có ICS.','Bình xịt + buồng đệm tương đương khí dung ở cơn nhẹ – trung bình.'],
refs:[['gina25','GINA 2025 – nguồn chính']],
pending:['Đối chiếu hướng dẫn Bộ Y tế về hen phế quản người lớn','Vai trò thông khí không xâm nhập trong cơn hen nặng','Quy trình MgSO₄ tại đơn vị']
};
LEC.register('asthma');
})();
