/* ===== BÀI GIẢNG: PHẢN VỆ – SỐC PHẢN VỆ (mã 'anaph') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
REFS.nice258={t:'NICE NG258 – Anaphylaxis: assessment and referral after emergency treatment (27/05/2026; thay CG134) – mục thời gian theo dõi 1.1.7–1.1.10',org:'NICE',y:2026,url:'https://www.nice.org.uk/guidance/NG258/chapter/period-of-observation',v:'ok'};
Object.assign(LECD,{
 an_adrim_r:G('adr_im','phản vệ – tiêm bắp theo RCUK 2021','Mọi phản vệ có vấn đề đường thở/hô hấp/tuần hoàn',{start:'Người lớn 0,5 mg = 0,5 mL ống 1 mg/mL (1:1000), tiêm bắp mặt trước ngoài đùi',maint:'Nhắc lại sau 5 phút nếu ABC chưa cải thiện',max:'Sau 2 liều không đáp ứng → phản vệ kháng trị: truyền TM',wt:'Người lớn liều cố định',note:'Không trộn với liều Thông tư 51',src:['rcuk21']}),
 an_adrim_t:G('adr_im','phản vệ – tiêm bắp theo Thông tư 51/2017/TT-BYT','Phản vệ độ II trở lên',{start:'Người lớn 0,5–1 mg = 0,5–1 mL (1/2–1 ống 1 mg/mL), tiêm bắp mặt trước ngoài đùi',maint:'Nhắc lại mỗi 3–5 phút đến khi HA, mạch ổn định',max:'Sau 2–3 lần không đáp ứng → truyền TM',wt:'Người lớn liều cố định',note:'Không trộn với liều RCUK',src:['tt51']}),
 an_adriv_r:G('adr_iv','phản vệ kháng trị – truyền TM theo RCUK','Sau 2 liều tiêm bắp',{start:'1 mg/100 mL NaCl 0,9% (10 µg/mL) truyền ngoại vi liều thấp qua đường riêng, chỉnh theo đáp ứng',wt:'Theo đáp ứng',src:['rcukref']}),
 an_adriv_t:G('adr_iv','phản vệ – truyền TM theo Thông tư 51','Sau 2–3 lần tiêm bắp không đáp ứng',{start:'0,1 µg/kg/phút, chỉnh mỗi 3–5 phút theo HA, mạch, SpO₂',wt:'Cân nặng thực tế (µg/kg/phút)',src:['tt51']}),
 an_adrneb:G('adr_neb','phù thanh quản/thở rít trong phản vệ','Bổ sung, không thay tiêm bắp',{start:'5 mL dung dịch 1 mg/mL (5 mg) khí dung',src:['rcukref']}),
 an_nacl:G('nacl09','tụt HA trong phản vệ','Bù dịch',{start:'RCUK: người lớn 500–1000 mL bolus; TT51: 1–2 L trong 10–20 phút đầu',maint:'Đánh giá lại sau mỗi bolus; kháng trị có thể cần 3–5 L',wt:'Người lớn liều cố định',src:['rcuk21','tt51']}),
 an_norepi:{rx:'norepi',ctx:'Bối cảnh: phản vệ kháng trị dù truyền adrenalin',ind:'Thuốc vận mạch thứ hai tại hồi sức',wt:'Cân nặng thực tế (µg/kg/phút)',src:['rcukref']},
 an_glucag:G('glucag','phản vệ ở người đang dùng chẹn beta, đáp ứng kém adrenalin','Đang dùng chẹn beta',{start:'1–5 mg TM chậm trong 5 phút',maint:'Truyền 5–15 µg/phút theo đáp ứng',ae:'Nôn (bảo vệ đường thở), tăng đường huyết',src:['rcukref']}),
 an_salb:G('salb','co thắt phế quản kéo dài sau adrenalin','Khò khè còn tồn tại',{start:'5 mg khí dung, nhắc lại theo đáp ứng',src:['rcukref']}),
 an_hcort:G('hcort','phản vệ – thuốc hỗ trợ (không phải thuốc cứu sống)','RCUK: không dùng thường quy; cân nhắc khi phản vệ kháng trị/hen nặng',{start:'Người lớn 200 mg TM chậm',src:['rcuk21']}),
 an_mpred:G('mpred','phản vệ – thuốc hỗ trợ theo Thông tư 51','Sau adrenalin',{start:'1–2 mg/kg (tối đa 200 mg người lớn) TM mỗi 4–6 giờ',wt:'Cân nặng thực tế (tối đa 200 mg)',src:['tt51']}),
 an_diphen:G('diphen','phản vệ – kháng histamin hỗ trợ theo Thông tư 51','Sau adrenalin',{start:'Người lớn 25–50 mg tiêm bắp/TM',src:['tt51']}),
 an_cetiri:G('cetiri','triệu chứng da sau khi ổn định (RCUK)','Mày đay, ngứa',{start:'10 mg uống',src:['rcuk21']})
});
LEC.anaph={title:'Phản vệ – Sốc phản vệ',upd:'23/12/2026',
quick:{
 alarm:['Thở rít, khàn tiếng, phù lưỡi (đường thở)','Khò khè, SpO₂ giảm, tím (hô hấp)','Tụt HA, ngất, rối loạn ý thức (tuần hoàn)','Đang dùng chẹn beta','Có thể KHÔNG có biểu hiện da'],
 now:['Ngừng ngay dị nguyên (dừng thuốc đang tiêm/truyền); gọi hỗ trợ','Tư thế nằm ngửa nâng chân (khó thở: nửa ngồi; có thai: nghiêng trái) – KHÔNG cho đứng/ngồi dậy đột ngột','ADRENALIN TIÊM BẮP NGAY mặt trước ngoài đùi: '+d('an_adrim_r','0,5 mg (RCUK)')+' / '+d('an_adrim_t','0,5–1 mg (TT51)'),'Oxy 10–15 L/phút; 2 đường truyền; '+d('an_nacl','NaCl 0,9%')+' bolus','Monitor; chuẩn bị kiểm soát đường thở sớm'],
 labs:['Tryptase: càng sớm càng tốt, mẫu 2 sau 1–2 giờ (≤ 4 giờ), mẫu nền ≥ 24 giờ – KHÔNG trì hoãn cấp cứu','Khí máu, lactat khi sốc','Điện tim'],
 tx:['Nhắc lại adrenalin tiêm bắp sau 5 phút (RCUK) / 3–5 phút (TT51)','Sau 2 liều không đáp ứng: '+d('an_adriv_r','truyền adrenalin TM')+' tại hồi sức','Thở rít: '+d('an_adrneb','adrenalin khí dung')+'; khò khè: '+d('an_salb','salbutamol'),'Chẹn beta: '+d('an_glucag','glucagon')],
 avoid:['Dùng kháng histamin/corticoid TRƯỚC hoặc THAY adrenalin','Tiêm adrenalin TM bolus thường quy (nguy cơ loạn nhịp)','Tiêm dưới da (hấp thu kém)','Cho bệnh nhân đứng/ngồi dậy','Trộn liều RCUK và TT51','Cho về sớm (phản vệ hai pha)'],
 call:['Gây mê/hồi sức: thở rít, phù thanh quản tiến triển','Dị ứng – miễn dịch: sau đợt cấp'],
 icu:['Phản vệ kháng trị (sau 2 liều tiêm bắp)','Cần truyền adrenalin/vận mạch','Phù thanh quản, đặt nội khí quản','Ngừng tuần hoàn']},
s:{
1:H.h('Định nghĩa')+s('rcuk21')+H.p('Phản ứng dị ứng toàn thân, khởi phát nhanh, có thể đe dọa tính mạng: vấn đề đường thở và/hoặc hô hấp và/hoặc tuần hoàn đe dọa tính mạng, thường kèm thay đổi da – niêm mạc. CÓ THỂ không có biểu hiện ngoài da.')+H.h('Dị nguyên thường gặp')+H.ul(['Thuốc: kháng sinh beta-lactam, NSAID, thuốc cản quang, thuốc giãn cơ, vắc xin/huyết thanh','Thức ăn: hải sản, đậu phộng, trứng, sữa','Côn trùng đốt (ong)','Latex']),
2:H.ol(['Nhận diện: khởi phát đột ngột + vấn đề A/B/C ± da','Ngừng dị nguyên, gọi hỗ trợ, tư thế','Adrenalin tiêm bắp ngay','Oxy, dịch, monitor','Đánh giá lại sau 5 phút – nhắc lại','Kháng trị → truyền TM, hồi sức'])+s('tt51')+H.tb(['Tình trạng','Hướng'],[['Chỉ triệu chứng da (không vấn đề ABC)','Không phải phản vệ (RCUK) – kháng histamin, theo dõi sát vì có thể tiến triển'],['Có vấn đề A/B/C','Adrenalin tiêm bắp ngay'],['Ngừng tuần hoàn','Hồi sinh tim phổi theo ALS']]),
3:s('rcuk21')+s('tt51')+H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['Tryptase huyết thanh','Mọi phản vệ nghi ngờ','Mẫu 1 sớm; mẫu 2 sau 1–2 giờ (≤ 4 giờ); mẫu nền ≥ 24 giờ','Xác nhận hoạt hóa dưỡng bào (bình thường không loại trừ)','Không trì hoãn cấp cứu'],
  ['SpO₂, khí máu','Vấn đề hô hấp','—','Mức độ','Oxy, thông khí'],
  ['Điện tim, monitor','Mọi bệnh nhân','Loạn nhịp, thiếu máu cơ tim','Biến chứng/adrenalin','—'],
  ['Lactat','Sốc','—','Giảm tưới máu','—'],
  ['Test dị ứng (chuyên khoa)','Sau ≥ 4–6 tuần','—','Xác định dị nguyên','Tránh dị nguyên']]),
4:H.h('Phân độ (Thông tư 51/2017/TT-BYT)')+s('tt51')+H.tb(['Độ','Biểu hiện'],[['I (nhẹ)','Chỉ có triệu chứng da, tổ chức dưới da và niêm mạc: mày đay, ngứa, phù mạch'],['II (nặng)','≥ 2 biểu hiện ở nhiều cơ quan: mày đay/phù mạch xuất hiện nhanh; khó thở nhanh nông, tức ngực, khàn tiếng; đau bụng, nôn, tiêu chảy; HA chưa tụt hoặc tăng, nhịp nhanh/loạn nhịp'],['III (nguy kịch)','Đường thở (tiếng rít thanh quản, phù thanh quản); thở nhanh, khò khè, tím tái; rối loạn ý thức (vật vã, hôn mê, co giật); sốc, tụt HA'],['IV','Ngừng hô hấp, ngừng tuần hoàn']])+
 H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Phân biệt'],[['Cơn hen nặng','Không tụt HA/da; tiền sử hen'],['Phù mạch do ACEi/di truyền (bradykinin)','Không mày đay, không đáp ứng adrenalin tốt; ACEi'],['Phản ứng phế vị (ngất)','Mạch chậm, da tái lạnh, không mày đay'],['Sốc nhiễm khuẩn/tim','Bệnh cảnh'],['Hoảng loạn','Không tụt HA thật, SpO₂ bình thường'],['Hội chứng mày đay cấp đơn thuần','Không vấn đề ABC']]),
5:H.tb(['Yếu tố nguy cơ nặng','Ý nghĩa'],[['Hen kém kiểm soát','Tử vong do hô hấp'],['Bệnh tim mạch, cao tuổi','Nhạy cảm tác dụng phụ adrenalin nhưng KHÔNG chống chỉ định'],['Chẹn beta, ACEi','Đáp ứng kém/nặng hơn – glucagon'],['Dị nguyên đường TM','Khởi phát nhanh, nặng'],['Bệnh tế bào mast','Phản vệ nặng, tái phát']])+H.p('Phản vệ kháng trị (RCUK): vấn đề hô hấp/tuần hoàn còn tồn tại sau 2 liều adrenalin tiêm bắp phù hợp.')+H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[['Theo dõi tại khoa','Đáp ứng 1 liều adrenalin – theo dõi ≥ 24 giờ sau ổn định (TT51)'],['Hồi sức','Kháng trị, cần truyền adrenalin, phù thanh quản']]),
6:H.h('Phút 0–5')+H.ol(['Ngừng dị nguyên; gọi hỗ trợ; tư thế','Adrenalin tiêm bắp mặt trước ngoài đùi – chọn MỘT nguồn: '+d('an_adrim_r','RCUK 0,5 mg')+' hoặc '+d('an_adrim_t','TT51 0,5–1 mg')+' '+H.c('adrim','Công cụ liều tiêm bắp'),'Oxy lưu lượng cao; 2 đường truyền; '+d('an_nacl','NaCl 0,9%')+' bolus','Monitor'])+H.h('Phút 5–15')+H.ul(['Chưa cải thiện: nhắc lại adrenalin tiêm bắp (5 phút – RCUK; 3–5 phút – TT51)','Thở rít: '+d('an_adrneb','adrenalin khí dung')+'; chuẩn bị đặt nội khí quản sớm','Khò khè: '+d('an_salb','salbutamol')+' ± ipratropium'])+H.h('Sau 2 liều không đáp ứng (kháng trị)')+H.ul(['Hồi sức: '+d('an_adriv_r','truyền adrenalin TM (RCUK)')+' / '+d('an_adriv_t','TT51 0,1 µg/kg/phút')+' '+H.c('pump','Tính tốc độ bơm'),'Bù dịch nhanh, có thể 3–5 L','Không đáp ứng: '+d('an_norepi','noradrenalin')+'; chẹn beta: '+d('an_glucag','glucagon')])+H.box('caut','Mỗi phác đồ dùng liều của MỘT nguồn (RCUK hoặc TT51) – không trộn.'),
7:H.tb(['Bối cảnh','Xử trí'],[
  ['Phản vệ do thuốc đang truyền','Ngừng ngay, giữ đường truyền, thay dây truyền'],
  ['Phù thanh quản','Adrenalin tiêm bắp + khí dung; đặt nội khí quản sớm bởi người có kinh nghiệm; chuẩn bị mở màng nhẫn giáp'],
  ['Co thắt phế quản','Adrenalin + salbutamol/ipratropium; xử trí như hen nặng'],
  ['Đang dùng chẹn beta','Glucagon; adrenalin vẫn là thuốc đầu tay'],
  ['Ngừng tuần hoàn','ALS: adrenalin 1 mg TM mỗi 3–5 phút; bù dịch tích cực; cân nhắc hồi sinh kéo dài'+s('erc25')],
  ['Thuốc hỗ trợ','RCUK: không dùng thường quy kháng histamin TM/corticoid; '+d('an_cetiri','cetirizin')+' cho triệu chứng da sau ổn định; '+d('an_hcort','hydrocortison')+' khi kháng trị/hen. TT51: '+d('an_mpred','methylprednisolon')+', '+d('an_diphen','diphenhydramin')+' SAU adrenalin'],
  ['Có thai','Nghiêng trái; adrenalin như người lớn; theo dõi thai'],
  ['Người cao tuổi/bệnh tim mạch','Adrenalin tiêm bắp vẫn là đầu tay; theo dõi điện tim']]),
8:H.p('Chạm tên thuốc – liều tách riêng theo RCUK 2021 và Thông tư 51/2017.')+H.tb(['Nhóm','RCUK','Thông tư 51'],[['Adrenalin tiêm bắp',d('an_adrim_r'),d('an_adrim_t')],['Adrenalin truyền TM',d('an_adriv_r'),d('an_adriv_t')],['Hỗ trợ',d('an_cetiri')+' · '+d('an_hcort'),d('an_mpred')+' · '+d('an_diphen')],['Chung',d('an_nacl')+' · '+d('an_adrneb')+' · '+d('an_salb')+' · '+d('an_glucag')+' · '+d('an_norepi'),'—']]),
9:s('rcukref')+H.tb(['Tình huống','Định nghĩa','Hướng'],[['Kháng trị','Còn vấn đề hô hấp/tuần hoàn sau 2 liều tiêm bắp','Truyền adrenalin TM, hồi sức'],['Hai pha','Tái phát triệu chứng sau khi đã hết (thường trong 72 giờ)','Theo dõi đủ thời gian; xử trí như đợt đầu'],['Phản vệ tái diễn không rõ nguyên nhân','—','Chuyên khoa dị ứng; tầm soát bệnh tế bào mast']]),
10:s('tt51')+H.ul(['Theo dõi tối thiểu 24 giờ sau khi huyết động, hô hấp ổn định (TT51)','Giảm dần adrenalin/vận mạch, không ngừng đột ngột','Ghi dị nguyên vào hồ sơ, cấp thẻ theo dõi dị ứng (TT51); báo cáo phản ứng có hại','Tư vấn tránh dị nguyên; cân nhắc kê bút tiêm adrenalin; chuyển chuyên khoa dị ứng'])+H.h('Thời gian theo dõi: hai nguồn')+s('tt51')+s('nice258')+H.tb(['Tình huống','Việt Nam (Thông tư 51)','Anh (NICE NG258, 5/2026)'],[['Đáp ứng tốt 1 liều adrenalin tiêm sớm (≤ 30 phút), hết triệu chứng, có 2 bút tiêm và người giám sát','≥ 24 giờ','Có thể ra về sau 2 giờ'],['Cần 2 liều adrenalin, hoặc từng phản vệ hai pha','≥ 24 giờ','≥ 6 giờ sau khi hết triệu chứng'],['Cần > 2 liều; hen nặng; dị nguyên còn hấp thu; đến ngoài giờ; khó tiếp cận cấp cứu','≥ 24 giờ','≥ 12 giờ']])+H.box('dang','<b>Tại Việt Nam áp dụng Thông tư 51: ≥ 24 giờ.</b> Cột bên phải chỉ để tham khảo; mốc 2 giờ đòi hỏi người bệnh có sẵn 2 bút tiêm adrenalin.')+H.h('Quay lại ngay khi')+H.ul(['Khó thở, phù môi lưỡi, chóng mặt']),
13:''},
treeIntro:H.p('Sơ đồ nhận diện và xử trí phản vệ.'),
tree:{start:'q1',n:{
 q1:{short:'ABC',q:'Có vấn đề đường thở, hô hấp hoặc tuần hoàn khởi phát đột ngột (± biểu hiện da)?',y:'q2',n:'e_skin'},
 q2:{short:'Ngừng tuần hoàn',q:'Ngừng tuần hoàn?',y:'e_arrest',n:'e_im'},
 e_skin:{dx:'Chỉ triệu chứng da – chưa phải phản vệ (RCUK) / độ I (TT51)',next:'Theo dõi sát diễn biến',tx:'Kháng histamin; TT51 độ I: methylprednisolon/diphenhydramin',re:'Liên tục',esc:'Xuất hiện vấn đề ABC → adrenalin tiêm bắp ngay',sec:4,drugs:['an_cetiri','an_diphen']},
 e_arrest:{dx:'Ngừng tuần hoàn do phản vệ',next:'ALS',tx:'Ép tim, adrenalin 1 mg TM mỗi 3–5 phút, bù dịch tích cực',re:'Liên tục',esc:'Hồi sinh kéo dài/ECPR',sec:7},
 e_im:{dx:'Phản vệ',next:'Đánh giá lại sau 5 phút',tx:'Adrenalin tiêm bắp, oxy, dịch; nhắc lại; sau 2 liều không đáp ứng → truyền TM',re:'Mỗi 5 phút',esc:'Kháng trị → hồi sức',sec:6,drugs:['an_adrim_r','an_adrim_t','an_nacl']}}},
cases:[
 {title:'Phản vệ khi truyền kháng sinh ở người dùng chẹn beta',steps:[
  {h:'Bệnh cảnh',t:'Nam 68 tuổi, đang dùng bisoprolol. 5 phút sau truyền ceftriaxone: mày đay, khó thở, HA 70/40.',ask:{q:'Thứ tự xử trí?',o:[
   ['Ngừng truyền, nằm nâng chân, adrenalin tiêm bắp ngay, oxy, dịch bolus',true,'Adrenalin tiêm bắp là thuốc đầu tay.'],
   ['Methylprednisolon + diphenhydramin TM trước, theo dõi',false,'Thuốc hỗ trợ không cứu sống – làm chậm adrenalin.']]}},
  {h:'Sau 2 liều',t:'HA vẫn 75/45.',ask:{q:'Bước tiếp?',o:[
   ['Phản vệ kháng trị: truyền adrenalin TM tại hồi sức + glucagon (chẹn beta) + bù dịch nhanh',true,'RCUK.'],
   ['Tiêm adrenalin TM bolus 1 mg',false,'Chỉ dùng trong ngừng tuần hoàn.']]}}]},
 {title:'Chỉ mày đay sau ăn tôm',steps:[
  {h:'Bệnh cảnh',t:'Nữ 30 tuổi, mày đay toàn thân, không khó thở, HA 118/70, SpO₂ 99%.',ask:{q:'Xử trí?',o:[
   ['Kháng histamin, theo dõi sát vì có thể tiến triển; adrenalin ngay nếu xuất hiện vấn đề ABC',true,'Chưa phải phản vệ theo RCUK (độ I theo TT51).'],
   ['Cho về ngay',false,'Cần theo dõi.']]}}]}],
pearls:['Adrenalin tiêm bắp đùi – không có chống chỉ định tuyệt đối trong phản vệ.','Kháng histamin và corticoid không cứu sống.','Phản vệ có thể không có mày đay.','Đang dùng chẹn beta: nghĩ glucagon.','Không cho bệnh nhân đứng dậy đột ngột (tim rỗng).'],
refs:[['tt51','Thông tư 51/2017/TT-BYT'],['rcuk21','RCUK 2021'],['rcukref','RCUK phản vệ kháng trị'],['rcuk25','RCUK 2025 hồi sinh'],['erc25','ERC 2025'],['nice258','Thời gian theo dõi (đọc 23/12/2026)']],
pending:['Rút ngắn dưới 24 giờ ở ca nhẹ: chỉ khi bệnh viện có quy trình riêng được duyệt']
};
LEC.register('anaph');
})();
