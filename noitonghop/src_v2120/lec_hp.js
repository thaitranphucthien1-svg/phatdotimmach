/* ===== BÀI GIẢNG: NHIỄM HELICOBACTER PYLORI (mã 'hp') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 hp_ppi_vn:{n:'PPI trong phác đồ H. pylori – liều theo VNAGE 2022',ctx:'Bối cảnh: phác đồ VNAGE (PTMB, PALB) – không trộn với liều ACG',cls:'Ức chế bơm proton',form:'Viên',str:'Esomeprazol/omeprazol/pantoprazol 40 mg; lansoprazol 30 mg; rabeprazol 20 mg',ind:'Thành phần bắt buộc của phác đồ diệt trừ',start:'Esomeprazol 40 mg, omeprazol 40 mg, pantoprazol 40 mg, lansoprazol 30 mg hoặc rabeprazol 20 mg × 2 lần/ngày',maint:'—',max:'—',route:'Uống',interval:'2 lần/ngày, trước ăn sáng và tối 30–60 phút',dur:'14 ngày',renal:'Không chỉnh liều',hep:'Suy gan nặng: thận trọng liều cao',ae:'Đau đầu, tiêu chảy',ia:'Clopidogrel (omeprazol/esomeprazol)',lab:'—',stop:'Hết phác đồ',wt:'Liều cố định',src:['vnage22']},
 hp_ppi_acg:{n:'PPI trong phác đồ H. pylori – liều chuẩn theo ACG 2024',ctx:'Bối cảnh: phác đồ ACG 2024 (BQT tối ưu, 3 thuốc levofloxacin) – không trộn với liều VNAGE',cls:'Ức chế bơm proton',form:'Viên',str:'Theo hoạt chất',ind:'Thành phần bắt buộc',start:'Esomeprazol 20 mg, omeprazol 20 mg, pantoprazol 40 mg, lansoprazol 30 mg hoặc rabeprazol 20 mg × 2 lần/ngày',route:'Uống',interval:'2 lần/ngày trước ăn',dur:'14 ngày',renal:'Không chỉnh liều',ia:'Clopidogrel (omeprazol/esomeprazol)',wt:'Liều cố định',src:['acg_hp24']},
 hp_bis:G('bis','phác đồ 4 thuốc có bismuth (PTMB/BQT)','Ưu tiên lần đầu ở Việt Nam',{start:'120 mg × 4 lần/ngày (hoặc 240 mg × 2 lần/ngày)',dur:'14 ngày',ci:'CrCl < 30 (tích lũy bismuth)',note:'Phân/lưỡi đen vô hại – báo trước cho bệnh nhân',src:['vnage22','acg_hp24']}),
 hp_tet:G('tet','phác đồ 4 thuốc có bismuth','Thành phần PTMB/BQT',{start:'VNAGE: 500 mg × 3 lần/ngày; ACG 2024: 500 mg × 4 lần/ngày',dur:'14 ngày',ci:'Có thai, cho con bú, trẻ < 8 tuổi, CrCl < 30',ia:'Cách sữa, Ca/Mg/Al/sắt ≥ 2–3 giờ',src:['vnage22','acg_hp24']}),
 hp_met:G('met','phác đồ 4 thuốc có bismuth','Thành phần PTMB/BQT',{start:'500 mg × 3 lần/ngày (ACG: 3–4 lần)',dur:'14 ngày',ia:'Rượu (kiêng trong và 48–72 giờ sau); warfarin (tăng INR)',src:['vnage22','acg_hp24']}),
 hp_amox:G('amox','phác đồ có amoxicillin (PALB, kép P-CAB, 3 thuốc)','Không dị ứng penicillin',{start:'PALB/3 thuốc: 1 g × 2 lần/ngày; vonoprazan kép: 1 g × 3 lần/ngày',dur:'14 ngày',src:['vnage22','acg_hp24']}),
 hp_levo:G('levo','phác đồ có levofloxacin (PALB hoặc 3 thuốc khi đã biết nhạy)','Lần hai/cứu vãn; tránh dùng theo kinh nghiệm khi kháng cao',{start:'500 mg × 1 lần/ngày',dur:'14 ngày',ci:'QT dài, tiền sử viêm gân do quinolon, nhược cơ',src:['vnage22','acg_hp24']}),
 hp_cla:G('cla','phác đồ 3 thuốc có clarithromycin – CHỈ khi đã xác định nhạy','Không dùng theo kinh nghiệm tại Việt Nam (kháng cao)',{start:'500 mg × 2 lần/ngày',dur:'14 ngày',ia:'Ức chế CYP3A4 mạnh: statin, colchicin, thuốc kéo dài QT',src:['acg_hp24','vnage22']}),
 hp_vpz:G('vpz','phác đồ kép vonoprazan + amoxicillin','Thay thế lần đầu (ACG 2024) – kiểm tra lưu hành',{start:'20 mg × 2 lần/ngày',dur:'14 ngày',src:['acg_hp24']})
});
LEC.hp={title:'Nhiễm Helicobacter pylori',upd:'22/12/2026',
quick:{order:[['target','Mục tiêu','prio'],['now','Việc cần làm ở lần khám đầu','caut'],['tx','Phác đồ ưu tiên','prio'],['mon','Theo dõi – kiểm tra diệt trừ','mon'],['alarm','Dấu hiệu báo động (nội soi sớm)','dang'],['avoid','Sai lầm cần tránh','caut'],['call','Chuyển chuyên khoa khi','mon']],
 target:['Diệt trừ hoàn toàn (≥ 90% là mục tiêu của phác đồ tốt)','Kiểm tra diệt trừ cho MỌI người sau điều trị','Tuân thủ đủ 14 ngày'],
 now:['Xác định chỉ định xét nghiệm và điều trị','Hỏi dị ứng penicillin, phác đồ đã dùng, thuốc đang dùng (tương tác), có thai','Kiểm tra CrCl (tetracyclin, bismuth tránh khi < 30)','Mở '+H.tab('hpplan','tab CHỌN PHÁC ĐỒ THEO BỆNH NHÂN')+' để chọn phác đồ và in toa'],
 tx:['Lần đầu: 4 thuốc có bismuth 14 ngày (VNAGE: PTMB; ACG: BQT tối ưu) – '+d('hp_bis','bismuth')+' + '+d('hp_tet','tetracyclin')+' + '+d('hp_met','metronidazol')+' + '+d('hp_ppi_vn','PPI'),'Thay thế: PALB ('+d('hp_levo','levofloxacin')+' + '+d('hp_amox','amoxicillin')+' + bismuth + PPI) hoặc '+d('hp_vpz','vonoprazan')+' + amoxicillin','Không dùng phác đồ 3 thuốc '+d('hp_cla','clarithromycin')+' theo kinh nghiệm'],
 mon:['Test hơi thở urê hoặc kháng nguyên phân ≥ 4 tuần sau kháng sinh','Ngừng PPI ≥ 2 tuần, bismuth/kháng sinh ≥ 4 tuần trước test','Liên lạc sau 3–5 ngày nếu tác dụng phụ nhiều'],
 alarm:['Thiếu máu thiếu sắt, sụt cân','Nuốt khó, nôn kéo dài','Xuất huyết tiêu hóa','Tiền sử gia đình ung thư dạ dày, tuổi cao'],
 avoid:['3 thuốc clarithromycin theo kinh nghiệm; rút ngắn còn 7–10 ngày','Trộn liều giữa VNAGE và ACG','Dùng huyết thanh học để kiểm tra diệt trừ','Lặp lại phác đồ đã thất bại; dùng lại clarithromycin/levofloxacin đã thất bại','Bỏ kiểm tra diệt trừ'],
 call:['Thất bại ≥ 2 phác đồ (nuôi cấy/kháng sinh đồ)','Dị ứng penicillin + suy thận nặng','Dấu hiệu báo động → nội soi']},
s:{
1:H.h('Chỉ định xét nghiệm và điều trị')+s('vnage22')+s('acg_hp24')+H.ul(['Loét dạ dày – tá tràng (hiện tại hoặc tiền sử)','U MALT dạ dày, sau cắt ung thư dạ dày sớm','Khó tiêu, viêm dạ dày mạn','Dùng NSAID/aspirin dài hạn có tiền sử loét','Thiếu máu thiếu sắt không giải thích, ITP, thiếu B12','Người thân bậc một ung thư dạ dày; sống cùng nhà người nhiễm','Mọi người nhiễm H. pylori nên được diệt trừ nếu không có chống chỉ định']),
2:H.h('Tiếp cận')+H.ol(['Có dấu hiệu báo động/tuổi cao → nội soi (urease nhanh, mô bệnh học, ± nuôi cấy)','Không báo động → test không xâm lấn (hơi thở urê, kháng nguyên phân)','Chọn phác đồ theo: lần điều trị, dị ứng penicillin, kháng sinh đã dùng, CrCl, có thai, tương tác','Tư vấn tuân thủ và tác dụng phụ','Kiểm tra diệt trừ'])+H.box('caut','Có thai/cho con bú: hoãn diệt trừ đến sau sinh và sau cho con bú.'),
3:s('maas6')+s('acg_hp24')+H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['Test hơi thở urê (C13/C14)','Chẩn đoán không xâm lấn; kiểm tra diệt trừ','Dương/âm','Nhạy, đặc hiệu cao','Ngừng PPI ≥ 2 tuần, kháng sinh/bismuth ≥ 4 tuần'],
  ['Kháng nguyên phân đơn dòng','Như trên','Dương/âm','Thay thế test hơi thở','Như trên'],
  ['Urease nhanh qua sinh thiết','Khi nội soi','Dương/âm','Nhanh','Âm tính giả khi xuất huyết/PPI → kết hợp mô bệnh học'],
  ['Mô bệnh học','Khi nội soi','—','Kèm đánh giá viêm teo/dị sản','—'],
  ['Nuôi cấy – kháng sinh đồ / xét nghiệm phân tử (clarithromycin, levofloxacin)','Thất bại ≥ 2 phác đồ; khi có sẵn','Nhạy/kháng','Chọn phác đồ theo nhạy cảm','—'],
  ['Huyết thanh học','Chỉ dịch tễ; khi đang chảy máu/dùng PPI','—','KHÔNG phân biệt nhiễm hiện tại/cũ','Không dùng kiểm tra diệt trừ'],
  ['CrCl '+H.c('crcl','Tính CrCl'),'Trước kê đơn','mL/phút','Tetracyclin, bismuth tránh khi < 30','Chọn phác đồ khác']]),
4:H.h('Chẩn đoán')+H.p('Dương tính với một test xâm lấn hoặc không xâm lấn hợp lệ (đã ngừng thuốc gây âm tính giả).')+H.h('Phân biệt nguyên nhân âm tính giả')+H.tb(['Nguyên nhân','Xử trí'],[['PPI trong 2 tuần','Ngừng PPI 2 tuần (kháng H2 thay thế)'],['Kháng sinh/bismuth trong 4 tuần','Chờ đủ 4 tuần'],['Xuất huyết tiêu hóa đang diễn ra','Xét nghiệm lại sau'],['Viêm teo nặng/dị sản ruột lan rộng','Kết hợp nhiều phương pháp']]),
5:H.h('Phân tầng chọn phác đồ')+H.tb(['Tình huống','Phác đồ gợi ý','Nguồn'],[
  ['Lần đầu, không dị ứng penicillin','PTMB (VNAGE) hoặc BQT tối ưu (ACG) 14 ngày; thay thế: PALB, vonoprazan + amoxicillin','VNAGE 2022, ACG 2024'],
  ['Lần đầu, dị ứng penicillin','4 thuốc có bismuth','VNAGE, ACG'],
  ['Thất bại PTMB/BQT','PALB, hoặc phác đồ có rifabutin (nếu có)','VNAGE, ACG'],
  ['Thất bại phác đồ có clarithromycin/levofloxacin','4 thuốc có bismuth','ACG 2024'],
  ['Thất bại ≥ 2 phác đồ','Theo kháng sinh đồ','ACG, Maastricht VI'],
  ['CrCl < 30','Tránh tetracyclin, bismuth – hội chẩn dược','—']])+H.p('Tỉ lệ kháng clarithromycin và levofloxacin tại Việt Nam cao → tránh dùng theo kinh nghiệm.'),
6:H.h('Lần khám đầu')+H.ol(['Mở '+H.tab('hpplan','tab CHỌN PHÁC ĐỒ THEO BỆNH NHÂN')+' – bộ chọn có cổng xác nhận an toàn 4 mục trước khi tạo đơn','PTMB (VNAGE) 14 ngày: '+d('hp_ppi_vn','PPI liều VNAGE × 2')+' + '+d('hp_tet','tetracyclin 500 mg × 3')+' + '+d('hp_met','metronidazol 500 mg × 3')+' + '+d('hp_bis','bismuth 120 mg × 4'),'BQT tối ưu (ACG 2024) 14 ngày: '+d('hp_ppi_acg','PPI liều chuẩn × 2')+' + tetracyclin 500 mg × 4 + metronidazol 500 mg × 3–4 + bismuth 120–300 mg × 4','Hướng dẫn: giờ uống (kháng sinh trong bữa ăn, liều thứ 4 trước ngủ; PPI trước ăn 30–60 phút); kiêng rượu (metronidazol); phân đen do bismuth','Hẹn liên lạc 3–5 ngày; hẹn kiểm tra diệt trừ'])+H.box('caut','Mỗi phác đồ dùng liều của MỘT nguồn – không trộn VNAGE và ACG.'),
7:H.h('Theo đối tượng/bệnh nền')+H.tb(['Đối tượng','Điều chỉnh'],[
  ['Người cao tuổi','Rà tương tác (clarithromycin – statin, colchicin), QT dài, viêm gân (levofloxacin)'],
  ['Suy tim/rối loạn nhịp','Tránh clarithromycin, levofloxacin (QT)'],
  ['Bệnh thận mạn','CrCl < 30: tránh tetracyclin, bismuth; chỉnh amoxicillin, levofloxacin, clarithromycin theo CrCl'],
  ['Xơ gan','Metronidazol giảm liều ở Child C; thận trọng tetracyclin'],
  ['ĐTĐ','Levofloxacin gây rối loạn đường huyết'],
  ['Có thai/cho con bú','Hoãn diệt trừ'],
  ['Đang dùng warfarin','Metronidazol, levofloxacin, clarithromycin tăng INR – theo dõi INR'],
  ['Dị ứng penicillin','4 thuốc có bismuth; cân nhắc đánh giá lại nhãn dị ứng']])+H.p('Liên quan: loét → bài Loét dạ dày – tá tràng; viêm teo/dị sản → bài Viêm dạ dày.'),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh H. pylori. Số viên và lịch uống chi tiết: '+H.c('hpsched','Lịch uống thuốc và số viên')+'.')+H.tb(['Nhóm','Thuốc'],[['PPI',d('hp_ppi_vn')+' · '+d('hp_ppi_acg')],['Bismuth – tetracyclin – metronidazol',d('hp_bis')+' · '+d('hp_tet')+' · '+d('hp_met')],['Phác đồ khác',d('hp_amox')+' · '+d('hp_levo')+' · '+d('hp_cla')+' · '+d('hp_vpz')]]),
9:s('acg_hp24')+s('maas6')+H.tb(['Tình huống','Định nghĩa','Hướng'],[
  ['Thất bại diệt trừ','Test kiểm tra dương tính sau phác đồ đủ','Kiểm tra tuân thủ, liều PPI, thời gian; chọn phác đồ chưa dùng (không lặp kháng sinh đã thất bại)'],
  ['Kháng trị','Thất bại ≥ 2 phác đồ','Nội soi nuôi cấy/xét nghiệm phân tử; phác đồ theo nhạy cảm; PPI liều cao/vonoprazan'],
  ['Tái nhiễm','Dương tính lại sau đã âm tính','Điều trị như lần đầu; xét nghiệm người cùng nhà']]),
10:H.tb(['Nội dung','Khi nào'],[['Liên lạc tác dụng phụ','Ngày 3–5'],['Kiểm tra diệt trừ','≥ 4 tuần sau kháng sinh, ngừng PPI ≥ 2 tuần'],['Loét','Theo bài Loét'],['Viêm teo/dị sản','Nội soi giám sát theo nguy cơ']])+H.h('Báo ngay khi')+H.ul(['Phát ban, khó thở (dị ứng)','Tiêu chảy nhiều/có máu (C. difficile)','Đau gân (levofloxacin)']),
13:''},
treeIntro:H.p('Sơ đồ chọn hướng – dùng '+H.tab('hpplan','bộ chọn phác đồ')+' để tạo đơn.'),
tree:{start:'q1',n:{
 q1:{short:'Có thai',q:'Bệnh nhân có thai hoặc cho con bú?',y:'e_preg',n:'q2'},
 q2:{short:'Lần đầu',q:'Đây là lần điều trị đầu tiên?',y:'q3',n:'q4'},
 q3:{short:'Dị ứng',q:'Dị ứng penicillin hoặc CrCl < 30?',y:'e_special',n:'e_first'},
 q4:{short:'Thất bại BQT',q:'Đã thất bại phác đồ 4 thuốc có bismuth?',y:'e_after_bqt',n:'q5'},
 q5:{short:'≥ 2 lần',q:'Đã thất bại ≥ 2 phác đồ?',y:'e_refr',n:'e_after_other'},
 e_preg:{dx:'Có thai/cho con bú',next:'Hoãn diệt trừ',tx:'Điều trị triệu chứng an toàn',re:'Sau sinh/cai sữa',esc:'Xuất huyết, loét biến chứng',sec:2},
 e_first:{dx:'Lần đầu, không dị ứng, CrCl ≥ 30',next:'Chọn PTMB (VNAGE) hoặc BQT tối ưu (ACG)',tx:'4 thuốc có bismuth 14 ngày',re:'Kiểm tra diệt trừ ≥ 4 tuần',esc:'Thất bại',sec:6,drugs:['hp_bis','hp_tet','hp_met','hp_ppi_vn']},
 e_special:{dx:'Dị ứng penicillin hoặc suy thận nặng',next:'Dị ứng: 4 thuốc có bismuth. CrCl < 30: tránh tetracyclin/bismuth – hội chẩn dược',tx:'Theo bộ chọn phác đồ',re:'Kiểm tra diệt trừ',esc:'Không có phác đồ phù hợp → chuyên khoa',sec:7},
 e_after_bqt:{dx:'Thất bại 4 thuốc có bismuth',next:'Phác đồ chưa dùng',tx:'PALB hoặc rifabutin (nếu có) 14 ngày',re:'Kiểm tra diệt trừ',esc:'Thất bại lần 2 → kháng sinh đồ',sec:5,drugs:['hp_levo','hp_amox']},
 e_after_other:{dx:'Thất bại phác đồ có clarithromycin/levofloxacin',next:'Không dùng lại kháng sinh đã thất bại',tx:'4 thuốc có bismuth 14 ngày',re:'Kiểm tra diệt trừ',esc:'Thất bại',sec:5,drugs:['hp_bis','hp_tet','hp_met']},
 e_refr:{dx:'H. pylori kháng trị',next:'Nội soi nuôi cấy/xét nghiệm phân tử',tx:'Theo nhạy cảm',re:'—',esc:'Chuyên khoa tiêu hóa',sec:9}}},
cases:[
 {title:'Lần đầu ở người có bệnh tim đang dùng nhiều thuốc',steps:[
  {h:'Bệnh cảnh',t:'Nam 62 tuổi, rung nhĩ (warfarin, amiodaron), rối loạn lipid (simvastatin). Khó tiêu, test hơi thở dương tính. CrCl 68 mL/phút.',ask:{q:'Phác đồ nào tránh được tương tác nguy hiểm nhất?',o:[
   ['4 thuốc có bismuth 14 ngày; theo dõi INR (metronidazol tăng INR)',true,'Tránh clarithromycin (simvastatin, amiodaron – QT) và levofloxacin (QT).'],
   ['3 thuốc clarithromycin',false,'Clarithromycin + simvastatin: chống chỉ định; + amiodaron: QT dài.'],
   ['PALB',false,'Levofloxacin + amiodaron: kéo dài QT.']]}},
  {h:'Kiểm tra',t:'Sau 2 tuần hết thuốc, bệnh nhân muốn kiểm tra ngay, đang uống PPI.',ask:{q:'Hướng dẫn?',o:[
   ['Chờ ≥ 4 tuần sau kháng sinh và ngừng PPI ≥ 2 tuần rồi làm test hơi thở',true,'Tránh âm tính giả.'],
   ['Làm huyết thanh học ngay',false,'Không dùng kiểm tra diệt trừ.']]}}]},
 {title:'Thất bại phác đồ 4 thuốc có bismuth',steps:[
  {h:'Bệnh cảnh',t:'Nữ 38 tuổi, đã uống đủ PTMB 14 ngày, test hơi thở 6 tuần sau vẫn dương tính. Không dị ứng penicillin.',ask:{q:'Lựa chọn tiếp theo?',o:[
   ['PALB 14 ngày (hoặc rifabutin nếu có)',true,'Phác đồ chưa dùng, theo VNAGE 15B/ACG.'],
   ['Lặp lại PTMB',false,'Không lặp phác đồ đã thất bại khi chưa có lý do (ví dụ không tuân thủ).']]}}]}],
pearls:['Kiểm tra diệt trừ là bắt buộc – không phải tùy chọn.','14 ngày, không rút ngắn.','Liều mỗi phác đồ theo MỘT nguồn – không trộn VNAGE và ACG.','Huyết thanh học không dùng để kiểm tra diệt trừ.','Tương tác clarithromycin và QT dài của levofloxacin là "bẫy" ở người cao tuổi đa thuốc.'],
refs:[['vnage22','Bảng 3 liều, khuyến cáo 14A–16A'],['acg_hp24','BQT tối ưu, PPI liều chuẩn, vonoprazan, rifabutin'],['maas6','Kiểm tra diệt trừ, thất bại'],['asean18','Đồng thuận ASEAN'],['toronto16','Phác đồ cũ']],
pending:['Tab LIỀU THUỐC/phác đồ cũ của bài Loét và Viêm dạ dày còn dùng esomeprazol 40 mg × 2 trong BQT – khác liều chuẩn ACG 2024 (20 mg × 2) và đúng liều VNAGE; cần ghi rõ nguồn','Tỉ lệ kháng kháng sinh tại Bệnh viện – cần số liệu đơn vị']
};
LEC.register('hp');
})();
