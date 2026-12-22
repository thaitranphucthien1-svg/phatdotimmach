/* ===== BÀI GIẢNG: TIÊU CHẢY CẤP VÀ MẠN (mã 'diar') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 di_lr:G('lr','mất nước nặng do tiêu chảy (phác đồ C của WHO)','Mất nước nặng/sốc',{start:'100 mL/kg: 30 mL/kg trong 30 phút, sau đó 70 mL/kg trong 2,5 giờ',dur:'3 giờ, đánh giá lại',ci:'Suy tim, bệnh thận mạn nặng: chia nhỏ, đánh giá sau mỗi phần',wt:'Cân nặng thực tế',note:'Người cao tuổi/suy tim: đánh giá quá tải sau mỗi phần',src:['who_ors']}),
 di_ors:G('ors','bù nước đường uống','Không mất nước (phác đồ A) hoặc có mất nước (phác đồ B)',{start:'Phác đồ A: 200–400 mL sau mỗi lần đi ngoài; phác đồ B: 75 mL/kg trong 4 giờ',wt:'Cân nặng thực tế (phác đồ B)',src:['who_ors']}),
 di_loper:G('loper','giảm triệu chứng tiêu chảy không sốt, không phân máu','Tiêu chảy cấp không viêm; IBS-D',{start:'4 mg lần đầu, sau đó 2 mg sau mỗi lần phân lỏng',max:'16 mg/ngày',dur:'≤ 48 giờ (cấp)',ci:'Sốt, phân máu, nghi STEC hoặc C. difficile',src:['acg_diar16','idsa_diar17']}),
 di_azi:G('azi','lỵ có sốt/tiêu chảy du lịch nặng','Kinh nghiệm khi có chỉ định kháng sinh (ưu tiên ở Đông Nam Á do kháng quinolon)',{start:'1 g liều duy nhất hoặc 500 mg/ngày',dur:'1–3 ngày',src:['idsa_diar17','acg_diar16']}),
 di_cipro:G('cipro','lỵ có sốt (thay thế)','Khi nhạy cảm',{start:'500 mg × 2 lần/ngày',dur:'3 ngày',src:['idsa_diar17']}),
 di_met:G('met','Giardia/lỵ amip; C. difficile khi không có lựa chọn khác','Ký sinh trùng',{start:'Giardia 250 mg × 3/ngày; lỵ amip 500–750 mg × 3/ngày',dur:'Giardia 5–7 ngày; amip 7–10 ngày',src:['idsa_diar17']}),
 di_tinid:G('tinid','Giardia/lỵ amip','Thay metronidazol',{start:'2 g/ngày',dur:'Giardia 1 ngày; amip 3–5 ngày',src:['idsa_diar17']}),
 di_paromo:G('paromo','diệt kén amip sau metronidazol','Lỵ amip',{start:'25–35 mg/kg/ngày chia 3 lần',dur:'7 ngày',wt:'Cân nặng thực tế',src:['idsa_diar17']}),
 di_fidax:G('fidax','C. difficile lần đầu/tái phát','Lựa chọn ưu tiên (IDSA 2021)',{start:'200 mg × 2 lần/ngày',dur:'10 ngày (hoặc phác đồ kéo dài đến ngày 25)',src:['idsa_cdi21']}),
 di_vancpo:G('vancpo','C. difficile','Lần đầu (thay fidaxomicin); tối cấp: 500 mg × 4',{start:'125 mg uống × 4 lần/ngày',dur:'10 ngày',src:['idsa_cdi21']}),
 di_rifax:G('rifax','IBS-D sau loại trừ nguyên nhân thực thể','IBS-D',{start:'550 mg × 3 lần/ngày',dur:'14 ngày (có thể nhắc lại)',src:['bsg_cd18']}),
 di_doxy:G('doxy','tả','Tả',{start:'300 mg liều duy nhất',dur:'1 liều',src:['idsa_diar17']})
});
LEC.diar={title:'Tiêu chảy cấp và mạn',upd:'22/12/2026',
quick:{
 alarm:['Mất nước nặng/sốc: lơ mơ, mạch nhanh nhẹ, HA tụt, không uống được','Phân máu + thiếu máu tán huyết/suy thận/giảm tiểu cầu (nghi HUS – STEC)','Đau bụng nhiều, bụng chướng, giảm nhu động (phình đại tràng nhiễm độc)','Sốt cao, người già, suy giảm miễn dịch','Sau kháng sinh/nằm viện: nghĩ C. difficile'],
 now:['Đánh giá mức mất nước (mạch, HA tư thế, niêm mạc, nước tiểu, ý thức)','Bù nước: '+d('di_ors','ORS')+' hoặc '+d('di_lr','Ringer lactat')+' khi nặng','Điện giải, creatinin, glucose khi mất nước vừa–nặng','Hỏi: phân máu, sốt, kháng sinh gần đây, du lịch, thức ăn, người xung quanh'],
 labs:['Na, K, HCO₃, creatinin','Cấy phân/PCR đa tác nhân khi sốt, phân máu, nặng, > 7 ngày, suy giảm miễn dịch','Độc tố Shiga/STEC khi phân máu','C. difficile khi ≥ 3 lần phân không thành khuôn/24 giờ sau kháng sinh/nằm viện','Công thức máu, tiểu cầu, LDH khi nghi HUS'],
 tx:['Không mất nước: ORS 200–400 mL sau mỗi lần đi ngoài; ăn uống bình thường','Có mất nước: ORS 75 mL/kg/4 giờ','Nặng: Ringer lactat 100 mL/kg/3 giờ (thận trọng suy tim/thận)','Kháng sinh chỉ khi lỵ có sốt/nặng: '+d('di_azi','azithromycin')],
 avoid:['Kháng sinh và loperamid khi nghi STEC (tăng HUS)','Loperamid khi sốt, phân máu, C. difficile','Kháng sinh thường quy cho tiêu chảy cấp không biến chứng','Truyền dịch nhanh ở người suy tim/bệnh thận mạn không đánh giá lại','Tiếp tục PPI không chỉ định ở C. difficile'],
 call:['Truyền nhiễm: C. difficile tối cấp/tái phát, suy giảm miễn dịch','Tiêu hóa: tiêu chảy mạn có dấu báo động (nội soi)','Ngoại khoa: phình đại tràng nhiễm độc'],
 icu:['Sốc giảm thể tích không đáp ứng','HUS cần lọc máu','C. difficile tối cấp']},
s:{
1:H.h('Định nghĩa')+s('acg_diar16')+H.tb(['Loại','Thời gian'],[['Cấp','≥ 3 lần phân lỏng/24 giờ, < 14 ngày'],['Kéo dài','14–30 ngày'],['Mạn','> 4 tuần']])+H.h('Phân loại tiêu chảy cấp')+H.tb(['Kiểu','Đặc điểm','Tác nhân thường gặp'],[['Không viêm (xuất tiết)','Phân nước, không sốt cao, không máu','Virus, ETEC, tả, độc tố tụ cầu'],['Viêm (lỵ)','Sốt, phân máu/nhầy, đau quặn','Shigella, Campylobacter, Salmonella, STEC, amip, C. difficile']]),
2:H.ol(['Đánh giá mất nước – bù nước là ưu tiên','Dấu hiệu viêm (sốt, máu) → xét nghiệm phân','Bối cảnh: kháng sinh/nằm viện (C. difficile), du lịch, suy giảm miễn dịch, người cao tuổi','Quyết định kháng sinh (ít khi cần)','Tiêu chảy mạn: hướng tiếp cận khác (mục 07)'])+H.tb(['Mức mất nước','Biểu hiện','Phác đồ'],[['Nặng','Lơ mơ, mạch nhanh nhẹ, HA tụt, không uống được','C – truyền TM'],['Có mất nước','Khát, niêm mạc khô, mạch nhanh, nước tiểu giảm','B – ORS 75 mL/kg/4 giờ'],['Không mất nước','Bình thường','A – ORS sau mỗi lần đi ngoài']])+s('who_ors'),
3:s('idsa_diar17')+H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['<b>Tiêu chảy cấp</b>','','','',''],
  ['Điện giải, creatinin, glucose','Mất nước vừa–nặng, người cao tuổi','Hạ K, toan, AKI','Biến chứng','Bù'],
  ['Cấy phân/PCR đa tác nhân','Sốt, phân máu, nặng, > 7 ngày, suy giảm miễn dịch, dịch tễ ổ dịch','—','Tác nhân','Kháng sinh đích'],
  ['Độc tố Shiga (STEC)','Phân máu','—','Nguy cơ HUS','Không kháng sinh, không loperamid'],
  ['C. difficile (GDH + độc tố hoặc PCR theo quy trình)','≥ 3 lần phân không thành khuôn/24 giờ, không dùng nhuận tràng, sau kháng sinh/nằm viện','—','Nhiễm C. difficile','Điều trị'],
  ['Soi phân ký sinh trùng/kháng nguyên Giardia','Kéo dài, du lịch','—','Ký sinh trùng','Điều trị'],
  ['Công thức máu, tiểu cầu, LDH, creatinin','Nghi HUS (5–10 ngày sau tiêu chảy máu)','Thiếu máu tán huyết, giảm tiểu cầu, AKI','HUS','Lọc máu nếu cần'],
  ['<b>Tiêu chảy mạn</b>','','','',''],
  ['Công thức máu, ferritin, CRP, TSH, tTG-IgA (+ IgA toàn phần)','Mọi bệnh nhân','—','Thiếu máu, viêm, cường giáp, celiac','—'],
  ['Calprotectin phân','Phân biệt viêm/không viêm','Tăng → nội soi','IBD','Nội soi đại tràng'],
  ['Nội soi đại tràng + sinh thiết ngẫu nhiên','Calprotectin tăng, dấu báo động (sụt cân, máu, thiếu máu, > 50 tuổi, tiền sử gia đình)','—','IBD, ung thư, viêm đại tràng vi thể','—'],
  ['Elastase phân; sinh thiết tá tràng; test acid mật','Nghi kém hấp thu','—','Suy tụy ngoại tiết, celiac, tiêu chảy acid mật','—']])+s('bsg_cd18'),
4:H.h('Chẩn đoán phân biệt')+H.tb(['Nhóm','Gợi ý'],[['Thuốc (metformin, kháng sinh, magnesi, colchicin, thuốc nhuận tràng)','Tiền sử'],['Ngộ độc thức ăn (độc tố)','Khởi phát trong vài giờ, nhiều người'],['Viêm ruột thừa/thiếu máu mạc treo','Đau khu trú, người cao tuổi'],['Cường giáp, đái tháo đường (bệnh thần kinh tự chủ)','TSH, đường huyết'],['Phân tràn quanh u phân','Người cao tuổi nằm lâu – thăm trực tràng'],['IBD đợt đầu','Máu, kéo dài, calprotectin']]),
5:H.tb(['Yếu tố','Ý nghĩa'],[['Mất nước nặng','Truyền TM, nhập viện'],['Người cao tuổi, suy giảm miễn dịch, bệnh nền','Ngưỡng nhập viện thấp'],['C. difficile nặng','Bạch cầu ≥ 15 G/L hoặc creatinin > 1,5 mg/dL'],['C. difficile tối cấp','Tụt HA/sốc, liệt ruột, phình đại tràng']])+s('idsa_cdi21')+H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[['Ngoại trú','Không/có mất nước uống được'],['Nhập viện','Mất nước nặng, không uống được, HUS, C. difficile nặng, người già suy kiệt'],['Hồi sức','Sốc, C. difficile tối cấp, HUS cần lọc máu']]),
6:H.ul(['Phác đồ A: '+d('di_ors','ORS')+' 200–400 mL sau mỗi lần đi ngoài; ăn uống bình thường','Phác đồ B: ORS 75 mL/kg trong 4 giờ, đánh giá lại','Phác đồ C: '+d('di_lr','Ringer lactat')+' 100 mL/kg (30 mL/kg/30 phút, rồi 70 mL/kg/2,5 giờ), 2 đường truyền; bổ sung ORS khi uống được',d('di_loper','Loperamid')+' khi không sốt, không phân máu (≤ 48 giờ)','Kháng sinh kinh nghiệm chỉ khi lỵ có sốt/nặng/suy giảm miễn dịch: '+d('di_azi','azithromycin')+' (hoặc '+d('di_cipro','ciprofloxacin')+' khi nhạy); cấy phân trước'])+FWD(),
7:H.h('A. Theo tác nhân')+s('idsa_diar17')+H.tb(['Tác nhân','Điều trị'],[
  ['STEC (E. coli sinh độc tố Shiga)','KHÔNG kháng sinh, KHÔNG loperamid; bù dịch; theo dõi HUS 5–7 ngày'],
  ['Tả','Bù nước tích cực; '+d('di_doxy','doxycyclin 300 mg')+' liều duy nhất hoặc azithromycin 1 g'],
  ['Giardia',d('di_met','Metronidazol')+' 250 mg × 3 × 5–7 ngày hoặc '+d('di_tinid','tinidazol 2 g')+' 1 liều'],
  ['Lỵ amip','Metronidazol 500–750 mg × 3 × 7–10 ngày (hoặc tinidazol) → '+d('di_paromo','paromomycin')+' diệt kén']])+
 H.h('B. Clostridioides difficile')+s('idsa_cdi21')+H.tb(['Tình huống','Điều trị'],[
  ['Lần đầu','Ngừng kháng sinh gây bệnh nếu được; '+d('di_fidax','fidaxomicin 200 mg × 2')+' × 10 ngày (ưu tiên) hoặc '+d('di_vancpo','vancomycin uống 125 mg × 4')+' × 10 ngày; metronidazol chỉ khi không có lựa chọn'],
  ['Tối cấp','Vancomycin uống/sonde 500 mg × 4 + metronidazol TM 500 mg mỗi 8 giờ; liệt ruột: thêm vancomycin thụt; hội chẩn ngoại'],
  ['Tái phát','Fidaxomicin (chuẩn/kéo dài) hoặc vancomycin giảm dần – ngắt quãng; ≥ 2 lần tái phát: cấy ghép vi sinh vật phân'],
  ['Chung','Ngừng PPI nếu không chỉ định; vệ sinh tay bằng xà phòng (cồn không diệt bào tử); cách ly tiếp xúc']])+
 H.h('C. Tiêu chảy mạn')+H.ul(['Xét nghiệm nền + calprotectin (mục 03)','Calprotectin tăng/báo động → nội soi đại tràng + sinh thiết ngẫu nhiên','Kém hấp thu: elastase, celiac, acid mật','IBS-D (sau loại trừ): loperamid khi cần, '+d('di_rifax','rifaximin')+', amitriptylin liều thấp, chế độ ăn ít FODMAP'])+
 H.h('D. Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Mất nước nhanh, AKI; thận trọng loperamid; tạm ngừng lợi tiểu, ACEi/ARB, metformin, SGLT2i khi mất nước ("ngày ốm")'],['Suy tim','Truyền dịch từng phần, đánh giá lại; ưu tiên ORS khi được'],['Bệnh thận mạn','ORS thận trọng (K); bù dịch có theo dõi; chỉnh liều kháng sinh'],['Xơ gan','Tiêu chảy có thể khởi phát bệnh não gan/AKI; lactulose quá liều là nguyên nhân'],['ĐTĐ','Theo dõi đường huyết; metformin gây tiêu chảy'],['Có thai','Tránh quinolon, tinidazol quý 1'],['Suy giảm miễn dịch','Ngưỡng xét nghiệm và điều trị thấp; Cryptosporidium, CMV']]),
8:H.p('Chạm tên thuốc – liều theo bối cảnh tiêu chảy.')+H.tb(['Nhóm','Thuốc'],[['Bù dịch',d('di_ors')+' · '+d('di_lr')],['Triệu chứng',d('di_loper')],['Kháng sinh vi khuẩn',d('di_azi')+' · '+d('di_cipro')+' · '+d('di_doxy')],['Ký sinh trùng',d('di_met')+' · '+d('di_tinid')+' · '+d('di_paromo')],['C. difficile',d('di_fidax')+' · '+d('di_vancpo')],['IBS-D',d('di_rifax')]])+H.p('Tính dịch: '+H.c('fluid','Công cụ dịch')),
9:H.tb(['Tình huống','Hướng'],[['Không cải thiện sau 7 ngày','Xét nghiệm phân, ký sinh trùng, C. difficile'],['C. difficile không đáp ứng','Xem lại chẩn đoán, tối cấp?'],['Tiêu chảy mạn không rõ nguyên nhân','Nội soi + sinh thiết, test acid mật, chuyên khoa']]),
10:H.tb(['Nội dung','Khi nào'],[['Dấu mất nước, nước vào – ra','Mỗi 4–6 giờ khi nằm viện'],['Điện giải, creatinin','24 giờ khi mất nước nặng'],['STEC','Công thức máu, creatinin 5–7 ngày'],['C. difficile','Theo dõi tái phát 8 tuần']])+H.h('Quay lại ngay khi')+H.ul(['Không uống được, tiểu ít, lơ mơ','Phân máu, sốt cao, đau bụng nhiều']),
13:''},
treeIntro:H.p('Sơ đồ tiếp cận tiêu chảy cấp.'),
tree:{start:'q1',n:{
 q1:{short:'Mất nước nặng',q:'Có mất nước nặng/sốc?',y:'e_C',n:'q2'},
 q2:{short:'C. difficile',q:'Dùng kháng sinh/nằm viện gần đây và ≥ 3 lần phân không thành khuôn/24 giờ?',y:'e_cdi',n:'q3'},
 q3:{short:'Lỵ',q:'Có sốt và/hoặc phân máu?',y:'q4',n:'e_simple'},
 q4:{short:'STEC',q:'Phân máu không sốt cao/nghi STEC (độc tố Shiga dương)?',y:'e_stec',n:'e_dys'},
 e_C:{dx:'Mất nước nặng',next:'Điện giải, creatinin, glucose',tx:'Ringer lactat 100 mL/kg/3 giờ (thận trọng suy tim/thận); ORS khi uống được',re:'Sau mỗi phần dịch',esc:'Sốc không đáp ứng → hồi sức',sec:6,drugs:['di_lr']},
 e_cdi:{dx:'Nghi C. difficile',next:'Xét nghiệm C. difficile; phân độ nặng',tx:'Fidaxomicin hoặc vancomycin uống; ngừng kháng sinh gây bệnh, PPI',re:'48–72 giờ',esc:'Tối cấp → hồi sức, ngoại khoa',sec:7,drugs:['di_fidax','di_vancpo']},
 e_simple:{dx:'Tiêu chảy cấp không viêm',next:'Không cần xét nghiệm phân thường quy nếu < 7 ngày',tx:'ORS; loperamid nếu cần',re:'48–72 giờ',esc:'Kéo dài > 7 ngày, xuất hiện sốt/máu',sec:6,drugs:['di_ors','di_loper']},
 e_stec:{dx:'Nghi STEC',next:'Công thức máu, tiểu cầu, creatinin, LDH 5–7 ngày',tx:'Bù dịch; KHÔNG kháng sinh, KHÔNG loperamid',re:'Hằng ngày',esc:'HUS → lọc máu',sec:7},
 e_dys:{dx:'Lỵ có sốt',next:'Cấy phân/PCR trước kháng sinh',tx:'Azithromycin (hoặc ciprofloxacin khi nhạy); bù dịch',re:'48–72 giờ',esc:'Nhiễm khuẩn huyết',sec:7,drugs:['di_azi','di_cipro']}}},
cases:[
 {title:'Tiêu chảy máu sau ăn thịt bò tái',steps:[
  {h:'Bệnh cảnh',t:'Nữ 30 tuổi, đau quặn, tiêu chảy máu 3 ngày, sốt nhẹ 37,8°C. Độc tố Shiga dương tính.',ask:{q:'Điều trị?',o:[
   ['Bù dịch; KHÔNG kháng sinh, KHÔNG loperamid; theo dõi công thức máu, creatinin 5–7 ngày',true,'Kháng sinh/thuốc chống nhu động tăng nguy cơ HUS.'],
   ['Ciprofloxacin 3 ngày',false,'Tăng nguy cơ HUS.']]}}]},
 {title:'Tiêu chảy sau kháng sinh ở người cao tuổi',steps:[
  {h:'Bệnh cảnh',t:'Nam 78 tuổi, đang dùng ceftriaxone ngày 6 cho viêm phổi và PPI. Đi ngoài 6 lần/ngày phân lỏng, bạch cầu 18 G/L, creatinin 1,8 mg/dL (nền 1,0).',ask:{q:'Nhận định và xử trí?',o:[
   ['C. difficile nặng (bạch cầu ≥ 15, creatinin > 1,5); fidaxomicin hoặc vancomycin uống; rút ngắn/ngừng ceftriaxone nếu được; ngừng PPI',true,'Theo IDSA 2021.'],
   ['Loperamid và tiếp tục kháng sinh',false,'Loperamid chống chỉ định trong C. difficile.']]}}]}],
pearls:['Bù nước là điều trị chính – kháng sinh hiếm khi cần.','Phân máu: nghĩ STEC trước khi cho kháng sinh.','C. difficile: ngừng kháng sinh gây bệnh và PPI không cần thiết.','Người cao tuổi: tạm ngừng lợi tiểu, ACEi/ARB, metformin, SGLT2i khi mất nước.','Tiêu chảy mạn: calprotectin giúp chọn ai cần nội soi.'],
refs:[['who_ors','Phác đồ A, B, C'],['idsa_diar17','Tiêu chảy nhiễm trùng'],['acg_diar16','Tiêu chảy cấp người lớn'],['idsa_cdi21','C. difficile'],['bsg_cd18','Tiêu chảy mạn']],
pending:['Phác đồ C (100 mL/kg) xây dựng chủ yếu cho trẻ em/người trẻ – áp dụng người cao tuổi, suy tim, bệnh thận mạn cần cá thể hóa (chờ thẩm định)','Kháng azithromycin/quinolon tại địa phương']
};
function FWD(){return '<div class="lfluidwarn">'+H.box('dang','<b>Người cao tuổi, suy tim, bệnh thận mạn:</b> chia nhỏ dịch truyền, đánh giá lại sau mỗi phần (khó thở, SpO₂, ran phổi, TM cổ, nước tiểu) – không áp dụng máy móc 100 mL/kg.')+'</div>';}
LEC.register('diar');
})();
