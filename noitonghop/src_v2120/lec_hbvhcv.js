/* ===== BÀI GIẢNG: VIÊM GAN VIRUS B, C MẠN (mã 'hbvhcv') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
Object.assign(LECD,{
 hv_ent:G('ent','viêm gan B mạn – thuốc ưu tiên','HBV mạn có chỉ định điều trị; ưu tiên khi suy thận/loãng xương',{start:'0,5 mg × 1 lần/ngày lúc đói (≥ 2 giờ trước/sau ăn)',maint:'Xơ gan mất bù hoặc đã kháng lamivudin: 1 mg/ngày',dur:'Kéo dài; xơ gan: suốt đời',src:['easl_hbv25','aasld_hbv25']}),
 hv_tdf:G('tdf','viêm gan B mạn – thuốc ưu tiên; có thai','HBV mạn; dự phòng lây truyền mẹ – con',{start:'300 mg × 1 lần/ngày',dur:'Kéo dài; có thai: tuần 24–28 đến sau sinh',ci:'Thận trọng/tránh khi CrCl thấp, loãng xương → entecavir/TAF',src:['easl_hbv25','aasld_hbv25','who_hbv24']}),
 hv_taf:G('taf','viêm gan B mạn – thay TDF khi nguy cơ thận/xương','HBV mạn',{start:'25 mg × 1 lần/ngày cùng bữa ăn',dur:'Kéo dài',note:'Bộ Y tế 2026 cho dùng ở xơ gan mất bù và phụ nữ có thai; nhãn thuốc ghi dữ liệu hạn chế ở Child-Pugh B/C',src:['moh_hbv26','easl_hbv25','aasld_hbv25']}),
 hv_sofvel:G('sofvel','viêm gan C mạn – phác đồ pangenotype','HCV mạn chưa điều trị, chưa xơ gan/xơ gan còn bù; xơ gan mất bù (kèm ribavirin)',{start:'1 viên (sofosbuvir 400/velpatasvir 100 mg) × 1 lần/ngày',dur:'12 tuần (mất bù: 12 tuần + ribavirin hoặc 24 tuần không ribavirin)',ia:'Amiodaron: TRÁNH phối hợp (nhịp chậm nặng, tử vong); chỉ khi không có thuốc thay thế và theo dõi điện tim nội viện; PPI làm giảm velpatasvir; rosuvastatin ≤ 10 mg',src:['aasld_hcv','easl_hcv20']}),
 hv_glepib:G('glepib','viêm gan C mạn – phác đồ pangenotype','Chưa điều trị, không xơ gan/xơ gan còn bù. CHỐNG CHỈ ĐỊNH Child-Pugh B/C',{start:'3 viên (glecaprevir 100/pibrentasvir 40 mg mỗi viên) × 1 lần/ngày cùng bữa ăn',dur:'8 tuần',note:'QĐ 2855/2024 ghi thuốc chưa có tại Việt Nam – kiểm tra lưu hành',ia:'Chống chỉ định atorvastatin, simvastatin; dabigatran, ethinylestradiol',src:['aasld_hcv','easl_hcv20']}),
 hv_sofdac:G('sofdac','viêm gan C mạn – phác đồ phổ biến tại Việt Nam','HCV mạn',{start:'Sofosbuvir 400 mg + daclatasvir 60 mg × 1 lần/ngày',dur:'12 tuần (không xơ gan hoặc xơ gan còn bù, lần đầu)',note:'Bộ Y tế 2024: xơ gan còn bù hoặc đã từng điều trị có thể cân nhắc 24 tuần (nơi kiểu gen 3 > 10%). Xơ gan mất bù: 24 tuần, hoặc 12 tuần + ribavirin',src:['moh_hcv24','easl_hcv20']}),
 hv_rbv:G('rbv','viêm gan C xơ gan mất bù – phối hợp sofosbuvir/velpatasvir','Mất bù',{start:'Khởi đầu 600 mg/ngày, tăng theo dung nạp',maint:'< 75 kg: 1000 mg/ngày; ≥ 75 kg: 1200 mg/ngày, chia 2 lần cùng bữa ăn',dur:'12 tuần',renal:'eGFR 30–59: 600 mg/ngày; 15–29: 400; < 15: 200 (Bộ Y tế 2024)',reduce:'Hb 8,5 đến < 10 g/dL: giảm liều; < 8,5: ngừng',ci:'Có thai (gây quái thai – tránh thai cả hai giới); thiếu máu nặng, bệnh tim không ổn định',wt:'Cân nặng thực tế (< 75 / ≥ 75 kg)',src:['aasld_hcv','easl_hcv20']})
});
LEC.hbvhcv={title:'Viêm gan virus B, C mạn',upd:'23/12/2026',
quick:{order:[['alarm','Dấu hiệu báo động','dang'],['now','Việc cần làm ở lần khám đầu','caut'],['tx','Điều trị','prio'],['target','Mục tiêu','prio'],['mon','Theo dõi','mon'],['avoid','Sai lầm cần tránh','caut'],['call','Chuyển chuyên khoa/nhập viện khi','mon']],
 alarm:['Vàng da, INR tăng, bệnh não gan, cổ trướng (đợt bùng phát/mất bù)','HBsAg dương tính trước hóa trị/ức chế miễn dịch (nguy cơ tái hoạt, có thể tử vong)','Ngừng thuốc HBV đột ngột → bùng phát','Khối gan mới trên siêu âm'],
 now:['HBV: HBsAg, HBeAg, HBV DNA, ALT, đánh giá xơ hóa (FIB-4 '+H.c('fib4','Tính FIB-4')+', APRI '+H.c('apri','Tính APRI')+', độ đàn hồi)','HCV: anti-HCV → HCV RNA; xơ hóa; HBsAg/anti-HBc; HIV','Chức năng thận (CrCl '+H.c('crcl','Tính')+'), rà soát tương tác thuốc','Tầm soát HCC nếu thuộc nhóm nguy cơ'],
 tx:['HBV: '+d('hv_ent','entecavir 0,5 mg')+' / '+d('hv_tdf','TDF 300 mg')+' / '+d('hv_taf','TAF 25 mg')+' khi đủ chỉ định','HCV: '+d('hv_sofvel','sofosbuvir/velpatasvir')+' hoặc '+d('hv_sofdac','sofosbuvir + daclatasvir')+' 12 tuần'],
 target:['HBV: HBV DNA không phát hiện, ALT bình thường; mất HBsAg là lý tưởng','HCV: SVR12 = khỏi','Giảm xơ gan, HCC, tử vong'],
 mon:['HBV: ALT, HBV DNA mỗi 3–6 tháng; creatinin/phosphat với TDF','Xơ gan/nhóm nguy cơ: siêu âm ± AFP mỗi 6 tháng','HCV: HCV RNA 12 tuần sau kết thúc (SVR12); xơ gan vẫn tầm soát HCC'],
 avoid:['Ngừng thuốc HBV ở người xơ gan','Bỏ dự phòng HBV khi dùng rituximab/hóa trị','Sofosbuvir + amiodaron','Glecaprevir/pibrentasvir ở xơ gan mất bù','Quên tầm soát HCC sau khi HCV đã khỏi (nếu xơ gan)'],
 call:['Xơ gan mất bù, đợt bùng phát nặng, suy gan cấp','Thất bại DAA, đồng nhiễm HIV/HDV','HCC']},
s:{
1:H.h('Định nghĩa')+H.ul(['HBV mạn: HBsAg dương tính > 6 tháng','HCV mạn: HCV RNA dương tính (anti-HCV dương chỉ là đã phơi nhiễm)'])+H.h('Ai cần tầm soát')+H.ul(['Mọi người trưởng thành ít nhất 1 lần (khu vực lưu hành cao như Việt Nam)','Có thai (HBsAg mỗi thai kỳ)','Trước hóa trị/ức chế miễn dịch/sinh học (HBsAg, anti-HBc)','Men gan tăng, xơ gan, người thân nhiễm HBV','Tiêm chích, lọc máu, HIV, nhân viên y tế'])+s('who_hbv24'),
2:H.ol(['Có mất bù/bùng phát nặng? → nhập viện','Xác định giai đoạn nhiễm (HBV: HBeAg, DNA, ALT)','Đánh giá xơ hóa','Quyết định điều trị theo tiêu chí','Tầm soát HCC; tiêm phòng viêm gan A/B cho người chưa miễn dịch'])+H.tb(['Tình trạng','Hướng'],[['Mất bù/suy gan','Nhập viện; điều trị kháng virus ngay; đánh giá ghép'],['Còn bù/chưa xơ gan','Ngoại trú theo tiêu chí']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['<b>HBV</b>','','','',''],
  ['HBsAg','Tầm soát','Dương > 6 tháng = mạn','Nhiễm','Đánh giá tiếp'],
  ['Anti-HBc (toàn phần)','Tầm soát trước ức chế miễn dịch','Dương = đã từng nhiễm','Nguy cơ tái hoạt (kể cả HBsAg âm)','Dự phòng/theo dõi theo mức nguy cơ'],
  ['HBeAg, anti-HBe','HBsAg dương','—','Pha nhiễm','—'],
  ['HBV DNA','HBsAg dương','IU/mL; ngưỡng 2.000 và 20.000','Chỉ định điều trị','Xem mục 05'],
  ['ALT','Định kỳ','Giới hạn trên: nam 30, nữ 19 U/L (Bộ Y tế 2026); AASLD: 35 và 25','Hoạt động viêm','Trên giới hạn + DNA > 2.000 → điều trị'],
  ['FIB-4 '+H.c('fib4','Tính')+', APRI '+H.c('apri','Tính')+', độ đàn hồi gan','Mọi bệnh nhân','APRI > 2 gợi ý xơ gan (WHO)','Xơ hóa','≥ F2 hoặc xơ gan → điều trị (Bộ Y tế 2026)'],
  ['Anti-HDV','HBsAg dương (theo nguy cơ/khuyến cáo mới)','—','Đồng nhiễm D','Chuyên khoa'],
  ['<b>HCV</b>','','','',''],
  ['Anti-HCV → HCV RNA','Tầm soát','RNA dương = nhiễm hiện tại','—','Điều trị DAA'],
  ['HBsAg, anti-HBc','Trước DAA','—','Tái hoạt HBV khi điều trị HCV','Theo dõi/dự phòng'],
  ['<b>Chung</b>','','','',''],
  ['Creatinin/CrCl, phosphat','Trước và trong điều trị','—','Chọn thuốc, chỉnh liều','TDF thận trọng'],
  ['Siêu âm ± AFP','Nhóm nguy cơ HCC','Mỗi 6 tháng','Tầm soát HCC','Nốt ≥ 1 cm → CT/MRI'],
  ['HIV','Mọi bệnh nhân','—','Đồng nhiễm','Phác đồ phối hợp']]),
4:H.h('Các pha nhiễm HBV mạn')+H.tb(['Pha','HBeAg','HBV DNA','ALT','Điều trị'],[
  ['Nhiễm mạn HBeAg (+) (dung nạp miễn dịch)','+','Rất cao','Bình thường','Xem lại từng người: ALT > 30 (nam)/19 (nữ), ≥ F2 hoặc có yếu tố kèm → điều trị (Bộ Y tế 2026)'],
  ['Viêm gan mạn HBeAg (+)','+','Cao','Tăng','Điều trị'],
  ['Nhiễm mạn HBeAg (−) (người mang không hoạt động)','−','< 2.000 IU/mL','Bình thường','Theo dõi'],
  ['Viêm gan mạn HBeAg (−)','−','≥ 2.000','Tăng','Điều trị'],
  ['HBsAg (−), anti-HBc (+)','−','Thường không phát hiện','Bình thường','Nguy cơ tái hoạt khi ức chế miễn dịch']])+s('easl_hbv25')+
 H.h('Chẩn đoán phân biệt men gan tăng')+H.ul(['Gan nhiễm mỡ chuyển hóa, rượu, thuốc/thảo dược','Viêm gan tự miễn, Wilson, ứ sắt','Đồng nhiễm HDV, HIV']),
5:H.h('Chỉ định điều trị HBV – Bộ Y tế 2026 (QĐ 1740), áp dụng tại Việt Nam')+s('moh_hbv26')+H.p('Từ 12 tuổi trở lên, điều trị khi có MỘT trong các nhóm:')+H.tb(['Nhóm','Tiêu chí'],[['Xơ hóa ≥ F2 hoặc xơ gan','Điều trị bất kể HBV DNA và ALT'],['HBV DNA > 2.000 IU/mL','Kèm ALT trên giới hạn bình thường (nam > 30, nữ > 19 U/L)'],['HBV DNA phát hiện được','Kèm một trong: đồng nhiễm; bệnh chuyển hóa/ĐTĐ; suy giảm miễn dịch; biểu hiện ngoài gan; gia đình có HCC hoặc xơ gan']])+H.box('mon','<b>Lưu ý:</b> giới hạn ALT hạ từ 35/25 (bản 2019) xuống 30/19 U/L. Khác AASLD ở bảng dưới: không cần ALT ≥ 2 lần, và ≥ F2 thì điều trị bất kể HBV DNA.')+H.h('Để so sánh: AASLD/IDSA 2025')+s('aasld_hbv25')+H.tb(['Nhóm','Tiêu chí'],[
  ['HBeAg (+)','ALT ≥ 2 lần giới hạn trên + HBV DNA ≥ 20.000 IU/mL'],
  ['HBeAg (−)','ALT ≥ 2 lần + HBV DNA ≥ 2.000 IU/mL'],
  ['Xơ gan','HBV DNA phát hiện được (mọi mức); mất bù: điều trị ngay'],
  ['Xơ hóa ≥ F2','HBV DNA > 2.000 IU/mL'],
  ['Khác','Tiền sử gia đình HCC, biểu hiện ngoài gan, đồng nhiễm, trước ức chế miễn dịch, có thai (dự phòng lây truyền)']])+H.box('caut','Phần mềm lấy tiêu chí Bộ Y tế 2026 làm mặc định. Điều kiện chi trả BHYT có thể khác tiêu chí chuyên môn: kiểm tra trước khi kê.')+
 H.h('Mức độ chăm sóc')+H.tb(['Nơi','Khi nào'],[['Ngoại trú','Còn bù, theo dõi định kỳ'],['Nhập viện','Đợt bùng phát (vàng da, INR tăng), mất bù'],['Chuyên khoa/ghép gan','Suy gan cấp trên mạn, xơ gan mất bù, HCC']]),
6:H.h('HBV')+H.ol(['Chọn MỘT: '+d('hv_ent','entecavir')+', '+d('hv_tdf','TDF')+' hoặc '+d('hv_taf','TAF'),'Suy thận/loãng xương: entecavir (chỉnh theo CrCl) hoặc TAF','Có thai: TDF (hoặc TAF) từ tuần 24–28 khi DNA cao, đến sau sinh; trẻ sơ sinh: HBIG + vắc xin trong 12–24 giờ. Đang dùng entecavir: đổi sang TDF/TAF ít nhất 2 tháng trước khi có thai'+s('moh_hbv26'),'Tư vấn: không tự ngừng thuốc (bùng phát)'])+
 H.h('HCV')+H.ol(['Điều trị mọi người có HCV RNA dương (trừ kỳ vọng sống ngắn)','Chưa xơ gan/xơ gan còn bù: '+d('hv_sofvel','SOF/VEL 12 tuần')+' hoặc '+d('hv_sofdac','sofosbuvir + daclatasvir 12 tuần')+s('moh_hcv24')+'; '+d('hv_glepib','G/P 8 tuần')+' khi có thuốc','Xơ gan mất bù: SOF/VEL hoặc SOF + DAC, 12 tuần kèm '+d('hv_rbv','ribavirin')+' hoặc 24 tuần không ribavirin'+s('moh_hcv24')+'. eGFR ≤ 30: 24 tuần, không ribavirin. KHÔNG dùng thuốc ức chế protease','Rà tương tác trước kê đơn (hep-druginteractions.org)'])+s('aasld_hcv')+s('easl_hcv20'),
7:H.tb(['Bối cảnh','Xử trí'],[
  ['HBV + hóa trị/ức chế miễn dịch','HBsAg (+): dự phòng (entecavir/TDF/TAF) bắt đầu 2 tuần trước, chậm nhất cùng lúc; tiếp tục ≥ 6–12 tháng sau (≥ 12–18 tháng với rituximab). HBsAg (−)/anti-HBc (+) với rituximab: dự phòng; thuốc khác: theo dõi hoặc dự phòng theo nguy cơ'],
  ['HBV cấp nặng/suy gan cấp','Entecavir/TDF; chuyển trung tâm ghép'],
  ['HBV xơ gan mất bù','Entecavir 1 mg hoặc TDF suốt đời; TAF được Bộ Y tế 2026 cho dùng'+s('moh_hbv26')+'; ghép gan'],
  ['HBV đồng nhiễm HIV','Phác đồ ARV có tenofovir'],
  ['HCV thất bại DAA','SOF/VEL/voxilaprevir 12 tuần (không dùng khi mất bù) – chuyên khoa'],
  ['HCV + HBV','HBsAg (+): dùng thuốc HBV trong khi điều trị HCV và ≥ 12 tuần sau. Chỉ anti-HBc (+): ALT mỗi 4–8 tuần và 12 tuần sau kết thúc'+s('moh_hcv24')],
  ['Tương tác DAA','Amiodaron + sofosbuvir: tránh phối hợp; statin; PPI + velpatasvir (omeprazol 20 mg uống 4 giờ sau SOF/VEL cùng bữa ăn)']])+
 H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Ưu tiên entecavir/TAF (thận, xương); rà tương tác DAA'],['Suy tim/rối loạn nhịp','Tránh phối hợp amiodaron + sofosbuvir'],['Bệnh thận mạn/lọc máu','Entecavir chỉnh theo CrCl; TAF ưu tiên; G/P dùng được ở suy thận'],['Xơ gan','HBV: không ngừng thuốc; HCV mất bù: không ức chế protease'],['ĐTĐ','Gan nhiễm mỡ phối hợp'],['Có thai','HBV: TDF; HCV: hoãn DAA đến sau sinh (thường); ribavirin chống chỉ định']]),
8:H.p('Chạm tên thuốc để mở bảng theo bối cảnh viêm gan virus. Chỉnh liều theo thận: tab CHỈNH LIỀU.')+H.tb(['Nhóm','Thuốc'],[['HBV',d('hv_ent')+' · '+d('hv_tdf')+' · '+d('hv_taf')],['HCV',d('hv_sofvel')+' · '+d('hv_glepib')+' · '+d('hv_sofdac')+' · '+d('hv_rbv')]]),
9:H.tb(['Tình huống','Định nghĩa','Hướng'],[
  ['HBV đáp ứng không đầy đủ','HBV DNA còn phát hiện sau 12 tháng (entecavir/tenofovir)','Kiểm tra tuân thủ; DNA giảm dần: tiếp tục; tăng ≥ 1 log: nghi kháng – chuyên khoa'],
  ['HBV bùng phát sau ngừng thuốc','ALT ≥ 5 lần giới hạn trên','Điều trị lại'],
  ['HCV thất bại','HCV RNA dương sau điều trị','Phác đồ cứu vãn – chuyên khoa']])+H.h('Ngừng thuốc HBV')+H.ul(['HBeAg (+) không xơ gan: chuyển đảo HBeAg + DNA không phát hiện, củng cố ≥ 12 tháng','HBeAg (−): chọn lọc; Bộ Y tế 2026: DNA dưới ngưỡng ≥ 3–4 năm và HBsAg định lượng < 100 IU/mL'+s('moh_hbv26')+'; mất HBsAg là an toàn nhất','Sau ngừng: xét nghiệm hằng tháng trong 6 tháng đầu, rồi mỗi 12 tuần trong 1–2 năm','KHÔNG ngừng khi xơ gan']),
10:H.tb(['Nội dung','Khi nào'],[['HBV đang điều trị: ALT, HBV DNA','3–6 tháng'],['TDF: creatinin, phosphat','6–12 tháng'],['HCC','Bộ Y tế 2026: MỌI người nhiễm HBV, siêu âm + AFP (hoặc AFP-L3, PIVKA-II) mỗi 3–6 tháng. HCV: mỗi 6 tháng khi ≥ F3'],['HCV: SVR12','12 tuần sau kết thúc']]),
13:''},
treeIntro:H.p('Sơ đồ quyết định điều trị viêm gan B, C.'),
tree:{start:'q0',n:{
 q0:{short:'Mất bù',q:'Có vàng da nặng, INR tăng, cổ trướng, bệnh não gan?',y:'e_decomp',n:'q1'},
 q1:{short:'Loại virus',q:'HBsAg dương tính (HBV)?',y:'q2',n:'q5'},
 q2:{short:'Xơ gan',q:'Có xơ gan (lâm sàng/độ đàn hồi/APRI > 2)?',y:'e_cirrB',n:'q3',u:'e_fib'},
 q3:{short:'Tiêu chí',q:'Đủ MỘT tiêu chí Bộ Y tế 2026: ≥ F2; hoặc DNA > 2.000 + ALT > 30 (nam)/19 (nữ); hoặc DNA phát hiện được + đồng nhiễm, ĐTĐ/bệnh chuyển hóa, suy giảm miễn dịch, biểu hiện ngoài gan, gia đình có HCC/xơ gan?',y:'e_treatB',n:'q4'},
 q4:{short:'Ức chế MD',q:'Sắp dùng hóa trị/ức chế miễn dịch?',y:'e_proph',n:'e_monB'},
 q5:{short:'HCV RNA',q:'HCV RNA dương tính?',y:'q6',n:'e_noC'},
 q6:{short:'Xơ gan mất bù',q:'Xơ gan Child-Pugh B/C?',y:'e_cDec',n:'e_cStd'},
 e_decomp:{dx:'Viêm gan virus có mất bù/bùng phát nặng',next:'Nhập viện; HBV DNA, HCV RNA',tx:'HBV: entecavir/TDF ngay; HCV mất bù: SOF/VEL + ribavirin (chuyên khoa)',re:'INR, bilirubin, creatinin hằng ngày',esc:'Suy gan cấp trên mạn → ghép gan',sec:7,drugs:['hv_ent','hv_tdf']},
 e_fib:{dx:'Chưa đánh giá xơ hóa',next:'FIB-4/APRI, độ đàn hồi gan',tx:'—',re:'—',esc:'—',sec:3},
 e_cirrB:{dx:'HBV có xơ gan',next:'Điều trị bất kể HBV DNA, ALT (Bộ Y tế 2026); tầm soát HCC, giãn TM',tx:'Entecavir/TDF suốt đời',re:'3–6 tháng',esc:'Mất bù',sec:6,drugs:['hv_ent','hv_tdf']},
 e_treatB:{dx:'Viêm gan B mạn có chỉ định điều trị',next:'CrCl, xương',tx:'Entecavir/TDF/TAF',re:'ALT, DNA 3–6 tháng',esc:'Đáp ứng kém',sec:6,drugs:['hv_ent','hv_tdf','hv_taf']},
 e_proph:{dx:'Dự phòng tái hoạt HBV',next:'Mức nguy cơ theo thuốc',tx:'Entecavir/TDF/TAF trong và sau điều trị',re:'DNA định kỳ',esc:'—',sec:7,drugs:['hv_ent']},
 e_monB:{dx:'HBV chưa đủ tiêu chí',next:'Theo dõi ALT, DNA mỗi 3–12 tháng; tầm soát HCC nếu nguy cơ',tx:'Chưa điều trị',re:'3–12 tháng',esc:'Đủ tiêu chí',sec:10},
 e_noC:{dx:'Không nhiễm HCV hiện tại',next:'Anti-HCV dương + RNA âm: đã khỏi/tự sạch',tx:'—',re:'—',esc:'—',sec:4},
 e_cDec:{dx:'HCV xơ gan mất bù',next:'Chuyên khoa/ghép gan',tx:'SOF/VEL + ribavirin 12 tuần (hoặc 24 tuần không ribavirin); KHÔNG ức chế protease',re:'Hb (ribavirin), chức năng gan',esc:'—',sec:6,drugs:['hv_sofvel','hv_rbv']},
 e_cStd:{dx:'HCV chưa xơ gan/còn bù',next:'Rà tương tác; HBsAg/anti-HBc',tx:'SOF/VEL hoặc SOF + DAC 12 tuần',re:'SVR12',esc:'Thất bại',sec:6,drugs:['hv_sofvel','hv_sofdac']}}},
cases:[
 {title:'HBsAg dương trước rituximab',steps:[
  {h:'Bệnh cảnh',t:'Nam 58 tuổi, u lympho sắp dùng R-CHOP. HBsAg âm, anti-HBc dương, HBV DNA không phát hiện.',ask:{q:'Xử trí HBV?',o:[
   ['Dự phòng entecavir/TDF/TAF trong điều trị và ≥ 12–18 tháng sau rituximab',true,'Rituximab: nguy cơ tái hoạt cao ngay cả khi HBsAg âm.'],
   ['Không cần vì HBsAg âm',false,'Tái hoạt có thể gây suy gan tối cấp.']]}}]},
 {title:'HCV ở người dùng amiodaron',steps:[
  {h:'Bệnh cảnh',t:'Nữ 66 tuổi, HCV RNA dương, xơ hóa F2, rung nhĩ đang dùng amiodaron, atorvastatin.',ask:{q:'Vấn đề chính?',o:[
   ['Tránh phối hợp sofosbuvir + amiodaron; G/P chống chỉ định atorvastatin → hội chẩn tim mạch đổi thuốc chống loạn nhịp/statin trước DAA',true,'Rà tương tác là bước bắt buộc.'],
   ['Kê SOF/VEL ngay',false,'Nhịp chậm nặng, tử vong.']]}}]}],
pearls:['Anti-HBc là "chìa khóa" trước ức chế miễn dịch.','Xơ gan: không ngừng thuốc HBV, không dùng glecaprevir/pibrentasvir khi Child B/C.','HCV: khỏi ≠ hết nguy cơ HCC nếu đã xơ gan.','Sofosbuvir + amiodaron: tránh phối hợp (nhịp chậm nặng).','ALT 40 U/L không còn là bình thường: giới hạn mới là 30 (nam), 19 (nữ).'],
refs:[['moh_hbv26','HBV – nguồn chính tại Việt Nam (đọc 23/12/2026)'],['moh_hcv24','HCV – nguồn chính tại Việt Nam (đọc 23/12/2026)'],['aasld_hbv25','Để so sánh'],['easl_hbv25','EASL HBV 2025'],['who_hbv24','WHO 2024'],['aasld_hbv18','AASLD 2018'],['aasld_hcv','HCV'],['easl_hcv20','HCV EASL']],
pending:['QĐ 1740 Phụ lục 3 (phân tầng tái hoạt HBV) và Phụ lục 6 (dự phòng mẹ – con): bản trên mạng là hình ảnh, chưa đọc được; ngưỡng DNA và tuần thai đang theo AASLD/WHO','Điều kiện chi trả BHYT cho nhóm mới được mở rộng chỉ định','Bệnh viện có thuốc DAA nào']
};
LEC.register('hbvhcv');
})();
