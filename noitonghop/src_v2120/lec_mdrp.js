/* ===== BÀI GIẢNG: VIÊM PHỔI DO VI KHUẨN ĐA KHÁNG (mã 'mdrp') – v2.12.0 – Bản dự thảo =====
   Nguồn: IDSA AMR 2024 (bảng liều đang dùng) + IDSA 2026 (thay đổi khuyến cáo, CHƯA đối chiếu bảng liều 2026); đồng thuận polymyxin 2019. */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
const RN='Liều cố định; ngày đầu giữ liều đầy đủ, sau đó chỉnh theo CrCl (AKI/CRRT: hội chẩn dược)';
const S=['idsa_amr24','idsa_amr26'];
Object.assign(LECD,{
 md_mero:G('mero','Viêm phổi do ESBL (ngoài tiết niệu) hoặc AmpC (MIC cefepim > 8 hoặc có ESBL); CRE còn nhạy meropenem','Ưu tiên cho ESBL',{start:'1 g TM mỗi 8 giờ; CRE nhạy meropenem/kháng ertapenem không có carbapenemase: 2 g mỗi 8 giờ truyền 3 giờ',dur:'7 ngày theo đáp ứng',wt:RN,src:S}),
 md_imip:G('imip','ESBL; phối hợp với sulbactam/durlobactam trong CRAB','Thay thế / phối hợp',{start:'500 mg TM mỗi 6 giờ',dur:'7 ngày (CRAB: cùng thời gian với sulbactam/durlobactam)',wt:RN,src:S}),
 md_ertap:G('ertap','ESBL – bệnh không nặng','Thay thế',{start:'1 g TM × 1 lần/ngày',dur:'7 ngày',note:'Tránh khi sốc nặng, giảm albumin nặng (nhận định lâm sàng)',wt:RN,src:S}),
 md_cefep:G('cefep','AmpC nguy cơ trung bình – cao (E. cloacae, K. aerogenes, C. freundii, H. alvei) khi MIC cefepim ≤ 8 và đã loại trừ ESBL (IDSA 2026; bản 2024 dùng ≤ 2)','Ưu tiên cho AmpC',{start:'2 g TM mỗi 8 giờ, truyền 3 giờ khi phù hợp',dur:'7 ngày',wt:RN,src:S}),
 md_cazavi:G('cazavi','CRE sinh KPC hoặc OXA-48; P. aeruginosa DTR; phối hợp aztreonam khi MBL','Ưu tiên KPC/OXA-48',{start:'2,5 g TM mỗi 8 giờ, truyền 3 giờ',dur:'7 ngày',note:'KHÔNG dùng đơn độc cho MBL (NDM, VIM, IMP)',wt:RN,src:S}),
 md_merovab:G('merovab','CRE sinh KPC','Ưu tiên KPC (không tác dụng OXA-48, MBL)',{start:'4 g (2 g/2 g) TM mỗi 8 giờ, truyền 3 giờ',dur:'7 ngày',wt:RN,src:S}),
 md_imirel:G('imirel','CRE sinh KPC; P. aeruginosa DTR','Thay thế (không tác dụng OXA-48, MBL)',{start:'1,25 g TM mỗi 6 giờ, truyền 30 phút',dur:'7 ngày',wt:RN,src:S}),
 md_cefid:G('cefid','MBL, S. maltophilia (ưu tiên IDSA 2026), CRE/DTR khi thay thế; cầu nối trong CRAB','Thay thế / ưu tiên với S. maltophilia',{start:'2 g TM mỗi 8 giờ, truyền 3 giờ',dur:'7 ngày theo đáp ứng',note:'Chỉnh theo CrCl, kể cả tăng liều khi CrCl ≥ 120',wt:RN,src:S}),
 md_aztavi:G('aztavi','CRE sinh MBL (NDM…); S. maltophilia (thay thế, nên kèm thuốc thứ hai)','Ưu tiên nhẹ với MBL (IDSA 2026)',{start:'Nạp 2 g/0,67 g, sau đó 1,5 g/0,5 g TM mỗi 6 giờ, truyền 3 giờ',dur:'7 ngày',note:'Kiểm tra lưu hành tại Việt Nam',wt:RN,src:['idsa_amr26']}),
 md_aztreo:G('aztreo','MBL – phối hợp với ceftazidim/avibactam (truyền cùng lúc)','Phối hợp khi không có aztreonam/avibactam',{start:'2 g TM mỗi 8 giờ, truyền 3 giờ, cùng thời điểm ceftazidim/avibactam',dur:'7 ngày',wt:RN,src:S}),
 md_ctz:G('ctz','Viêm phổi do P. aeruginosa DTR','Ưu tiên trong viêm phổi DTR (IDSA 2026)',{start:'3 g (2 g/1 g) TM mỗi 8 giờ, truyền 3 giờ (IDSA 2026) – liều viêm phổi',dur:'7 ngày',wt:RN,src:S}),
 md_suldur:G('suldur','CRAB xâm lấn','Ưu tiên (phối hợp imipenem hoặc meropenem)',{start:'1 g/1 g TM mỗi 6 giờ, truyền 3 giờ',dur:'7–14 ngày theo đáp ứng',note:'Thuốc mới – kiểm tra khả năng tiếp cận tại Việt Nam',wt:RN,src:S}),
 md_ampsul:G('ampsul','CRAB khi không có sulbactam/durlobactam','Liều cao + ≥ 1 thuốc khác',{start:'9 g (6 g ampicillin + 3 g sulbactam) TM mỗi 8 giờ, truyền 4 giờ (27 g/ngày)',dur:'Theo đáp ứng',note:'Chỉnh theo thận: chờ kiểm duyệt bảng liều cao',wt:RN,src:S}),
 md_polyb:G('polyb','CRAB, CRE/DTR khi không còn lựa chọn','Buộc dùng polymyxin – ưu tiên polymyxin B (trừ tiết niệu)',{start:'Nạp 2–2,5 mg/kg (20.000–25.000 IU/kg), duy trì 1,25–1,5 mg/kg TM mỗi 12 giờ',dur:'Theo đáp ứng',note:'Không chỉnh theo thận; độc thận, độc thần kinh',wt:'Cân nặng thực tế (chờ thẩm định ở béo phì)',src:['polymyxin19']}),
 md_colis:G('colis','Buộc dùng polymyxin (hoặc nhiễm khuẩn tiết niệu kèm)','Thay thế polymyxin B',{start:'Nạp 300 mg CBA (≈ 9 MIU) truyền 30–60 phút',maint:'Duy trì theo CrCl, chia mỗi 12 giờ, bắt đầu sau 12–24 giờ '+H.c('colis','Tính liều colistin'),dur:'Theo đáp ứng',note:'GHI RÕ ĐƠN VỊ: MIU – mg CBA – mg CMS khác nhau',wt:'Liều nạp cố định; duy trì theo CrCl',src:['polymyxin19']}),
 md_mino:G('mino','CRAB khi không có sulbactam/durlobactam (phối hợp); S. maltophilia (phối hợp)','Thuốc phối hợp',{start:'200 mg TM/uống mỗi 12 giờ',dur:'Theo đáp ứng',src:S}),
 md_tige:G('tige','CRAB – thuốc phối hợp khi không có lựa chọn','Phối hợp, không đơn trị viêm phổi có nhiễm khuẩn huyết',{start:'Nạp 200 mg, sau đó 100 mg TM mỗi 12 giờ (liều cao)',dur:'Theo đáp ứng',note:'Nồng độ máu thấp; buồn nôn, viêm tụy, tăng men gan',src:S}),
 md_vanco:G('vanco','Viêm phổi do MRSA','Ưu tiên',{start:'Nạp 20–35 mg/kg (nặng); duy trì 15–20 mg/kg mỗi 8–12 giờ',maint:'AUC 400–600 '+H.c('vauc','Công cụ AUC'),dur:'7 ngày',wt:'Cân nặng thực tế',src:['ats_hap16','vanco20']}),
 md_linez:G('linez','Viêm phổi do MRSA','Thay thế ngang hàng',{start:'600 mg TM/uống mỗi 12 giờ',dur:'7 ngày',note:'Tiểu cầu; serotonin',src:['ats_hap16']})
});
LEC.mdrp={title:'Viêm phổi do vi khuẩn đa kháng',upd:'23/12/2026',
quick:{
 alarm:['Sốc nhiễm khuẩn, suy hô hấp tiến triển','Cấy ra CRE, CRAB, DTR-P. aeruginosa ở bệnh nhân có viêm phổi mới','Không đáp ứng sau 48–72 giờ dù kháng sinh "nhạy"'],
 now:['Xác nhận NHIỄM KHUẨN thật (lâm sàng + X-quang mới) – không điều trị định cư','Kháng sinh đồ + MIC; xét nghiệm carbapenemase (KPC, NDM, OXA-48) với CRE/DTR','CrCl và chế độ thận (ổn định / AKI / lọc máu / CRRT) '+H.c('crcl','Tính CrCl'),'Hội chẩn nhiễm khuẩn – dược lâm sàng'],
 labs:['Kháng sinh đồ có MIC','Carbapenemase (PCR/test nhanh)','Creatinin hằng ngày','Cấy lại khi không đáp ứng'],
 tx:['ESBL: '+d('md_mero','meropenem'),'KPC: '+d('md_cazavi','ceftazidim/avibactam')+' / '+d('md_merovab','meropenem/vaborbactam'),'MBL (NDM): '+d('md_aztavi','aztreonam/avibactam')+' hoặc ceftazidim/avibactam + '+d('md_aztreo','aztreonam'),'DTR-P. aeruginosa: '+d('md_ctz','ceftolozan/tazobactam'),'CRAB: '+d('md_suldur','sulbactam/durlobactam')+' + carbapenem','S. maltophilia: '+d('md_cefid','cefiderocol')],
 avoid:['Điều trị vi khuẩn định cư','Ceftazidim/avibactam ĐƠN ĐỘC khi MBL','Piperacillin-tazobactam/cefepim cho ESBL ngoài tiết niệu dù báo nhạy','Phối hợp nhiều thuốc thường quy khi đã có thuốc mới nhạy','Nhầm đơn vị colistin (MIU – mg CBA – mg CMS)'],
 call:['Nhiễm khuẩn, dược lâm sàng: bắt buộc','Chuyển tuyến khi không có thuốc phù hợp'],
 icu:['Sốc','Thở máy','Suy đa cơ quan']},
s:{
1:H.h('Khi nào nghĩ đến vi khuẩn đa kháng')+s('idsa_amr26')+H.ul(['Viêm phổi bệnh viện/thở máy ở người đã dùng kháng sinh phổ rộng, nằm ICU lâu','Đã phân lập CRE, CRAB, DTR-P. aeruginosa, ESBL, MRSA trước đó','Đơn vị có dịch tễ đa kháng cao','Không đáp ứng kháng sinh kinh nghiệm sau 48–72 giờ'])+H.h('Thuật ngữ')+H.tb(['Thuật ngữ','Nghĩa'],[['ESBL-E','Enterobacterales sinh beta-lactamase phổ rộng'],['AmpC-E','Enterobacterales có AmpC cảm ứng nguy cơ trung bình – cao'],['CRE','Enterobacterales kháng carbapenem (KPC, MBL như NDM/VIM/IMP, OXA-48-like, hoặc không sinh carbapenemase)'],['DTR-P. aeruginosa','Kháng mọi beta-lactam truyền thống (piperacillin-tazobactam, ceftazidim, cefepim, aztreonam, meropenem, imipenem) và quinolon'],['CRAB','A. baumannii kháng carbapenem'],['S. maltophilia','Kháng tự nhiên carbapenem']])+H.box('dang','Cấy đờm/dịch hút nội khí quản dương tính KHÔNG đồng nghĩa nhiễm khuẩn. Không có viêm phổi mới → không điều trị.'),
2:H.h('Các bước')+H.ol(['Có viêm phổi thật? (thâm nhiễm mới + biểu hiện nhiễm trùng)','Định danh + kháng sinh đồ có MIC','Cơ chế kháng: KPC / MBL / OXA-48 / không sinh carbapenemase – quyết định thuốc','Mức độ nặng, ổ nhiễm khác, nguồn (catheter)','Chế độ thận: ổn định / AKI / lọc máu ngắt quãng / CRRT','Thuốc có tại cơ sở; hội chẩn nhiễm khuẩn – dược','Liều tối ưu dược động học (truyền kéo dài), đánh giá lại 48–72 giờ'])+H.box('caut','Không tự động chọn kháng sinh chỉ theo tên vi khuẩn – cần cơ chế kháng, MIC, vị trí, mức độ nặng, chức năng thận.'),
3:s('idsa_amr24')+H.tb(['Xét nghiệm','Chỉ định','Giá trị và đơn vị','Ý nghĩa','Hướng xử trí'],[
  ['Kháng sinh đồ + MIC','Mọi chủng phân lập','µg/mL theo CLSI/EUCAST','Chọn thuốc, liều','AmpC: MIC cefepim ≤ 8 và không có ESBL → cefepim liều cao; ngược lại → carbapenem'],
  ['Xét nghiệm carbapenemase','CRE, DTR-P. aeruginosa','KPC / NDM / VIM / IMP / OXA-48','Quyết định thuốc','KPC: CZA, MVB, IMR; MBL: ATM-AVI hoặc CZA + ATM; OXA-48: CZA'],
  ['Kháng ertapenem nhưng nhạy meropenem, không carbapenemase','CRE','—','Kháng do thấm/bơm đẩy','Meropenem 2 g mỗi 8 giờ truyền 3 giờ'],
  ['Cấy máu','Mọi bệnh nhân','Dương/âm','Nhiễm khuẩn huyết','Tìm nguồn; tigecyclin không đơn trị'],
  ['Cấy lại','Không đáp ứng 48–72 giờ','So sánh MIC','Kháng thuốc xuất hiện trong điều trị (CZA, IMR)','Đổi thuốc'],
  ['CrCl '+H.c('crcl','Tính'),'Mọi bệnh nhân','mL/phút','Liều; CrCl ≥ 120: một số thuốc cần tăng liều','AKI: không tin cậy'],
  ['Creatinin','Polymyxin, aminoglycosid, vancomycin','µmol/L hằng ngày','Độc thận','Chỉnh/đổi thuốc'],
  ['Nồng độ vancomycin '+H.c('vauc','AUC'),'MRSA','AUC 400–600','Hiệu quả/độc tính','Chỉnh liều'],
  ['Công thức máu','Linezolid, beta-lactam kéo dài','Tiểu cầu, bạch cầu','Ức chế tủy','Đổi thuốc'],
  ['Men gan','Tigecyclin, aztreonam','—','Độc gan','Theo dõi']]),
4:H.h('Chẩn đoán')+H.p('Viêm phổi (tiêu chuẩn như HAP/VAP) + phân lập vi khuẩn đa kháng từ bệnh phẩm đạt chuẩn hoặc máu.'+s('ats_hap16'))+H.h('Phân biệt nhiễm khuẩn và định cư')+H.tb(['Đặc điểm','Nhiễm khuẩn','Định cư'],[['X-quang','Thâm nhiễm mới/tiến triển','Không đổi'],['Lâm sàng','Sốt, đờm mủ, giảm oxy hóa','Ổn định'],['Bạch cầu, procalcitonin','Tăng','Thường không đổi'],['Xử trí','Điều trị theo cơ chế kháng','Không điều trị, kiểm soát nhiễm khuẩn']])+H.h('Lớp carbapenemase')+H.tb(['Lớp','Ví dụ','Ức chế bởi avibactam','Vaborbactam/relebactam','Aztreonam'],[['A','KPC','Có','Có','Bị thủy phân'],['B (MBL)','NDM, VIM, IMP','Không','Không','Bền (cần avibactam bảo vệ khỏi ESBL/AmpC đi kèm)'],['D','OXA-48-like','Có','Không','—']]),
5:H.h('Mức độ và yếu tố quyết định phác đồ')+H.tb(['Yếu tố','Ảnh hưởng'],[['Sốc, thở máy','Ưu tiên thuốc mới hiệu quả nhất; liều tối ưu ngay'],['Nhiễm khuẩn huyết đi kèm','Tránh tigecyclin đơn trị (nồng độ máu thấp)'],['AKI / CRRT','Dược động học thay đổi; hội chẩn dược, TDM'],['Thuốc sẵn có','Không có thuốc mới → phác đồ cầu nối + chuyển tuyến'],['Dị ứng beta-lactam','Hội chẩn; aztreonam/avibactam khi phù hợp']])+H.p('Không có thang điểm riêng cho viêm phổi đa kháng; dùng SOFA '+H.c('sofa','Tính SOFA')+' theo bài Nhiễm khuẩn huyết.')+H.box('caut','Chỉ phối hợp khi khuyến cáo: CRAB, MBL (CZA + ATM), S. maltophilia khi không dùng cefiderocol.'+s('idsa_amr26')),
6:H.h('Phác đồ theo tác nhân – cơ chế')+s('idsa_amr24')+s('idsa_amr26')+H.tb(['Tác nhân','Ưu tiên','Thay thế / lưu ý'],[
  ['ESBL-E (ngoài tiết niệu)',d('md_mero','Meropenem')+' / '+d('md_imip','imipenem'),d('md_ertap','Ertapenem')+' khi không nặng; tránh piperacillin-tazobactam, cefepim'],
  ['AmpC-E nguy cơ trung bình – cao',d('md_cefep','Cefepim')+' (MIC ≤ 8, không có ESBL)','Meropenem khi MIC > 8 hoặc có ESBL; tránh ceftriaxon khi nặng'],
  ['CRE – KPC',d('md_merovab','Meropenem/vaborbactam')+' (IDSA hơi nghiêng về thuốc này) / '+d('md_cazavi','ceftazidim/avibactam')+' / '+d('md_imirel','imipenem/relebactam'),d('md_cefid','Cefiderocol')+'; polymyxin khi không còn lựa chọn'],
  ['CRE – MBL (NDM)',d('md_aztavi','Aztreonam/avibactam')+' HOẶC '+d('md_cefid','cefiderocol'),'Không có: ceftazidim/avibactam + '+d('md_aztreo','aztreonam')+'. KHÔNG CZA đơn độc'],
  ['CRE – OXA-48-like',d('md_cazavi','Ceftazidim/avibactam'),'Cefiderocol; không MVB, IMR'],
  ['DTR-P. aeruginosa',d('md_ctz','Ceftolozan/tazobactam')+' (viêm phổi)','CZA, IMR; cefiderocol khi sinh MBL'],
  ['CRAB',d('md_suldur','Sulbactam/durlobactam')+' + imipenem hoặc meropenem','Không có: '+d('md_ampsul','ampicillin-sulbactam liều cao')+' + ≥ 1 thuốc ('+d('md_polyb','polymyxin B')+', '+d('md_mino','minocyclin')+', '+d('md_tige','tigecyclin')+', cefiderocol)'],
  ['S. maltophilia',d('md_cefid','Cefiderocol')+' đơn trị','Aztreonam/avibactam + thuốc thứ hai; không: phối hợp 2 thuốc (cotrimoxazol, minocyclin, levofloxacin – chờ kiểm duyệt)'],
  ['MRSA',d('md_vanco','Vancomycin')+' theo AUC',d('md_linez','Linezolid')]])+H.box('caut','Bảng liều đã đối chiếu Bảng 1 IDSA 2026 (23/12/2026). Chọn thuốc cho CRE, DTR, CRAB, S. maltophilia đã đối chiếu bản 2026.'),
7:H.h('A. Khi không có thuốc mới tại cơ sở (Việt Nam)')+H.ul(['KPC/OXA-48: ceftazidim/avibactam (thường có ở bệnh viện tuyến cuối) – kiểm tra danh mục','NDM: ceftazidim/avibactam + aztreonam nếu có cả hai','CRAB: ampicillin-sulbactam liều cao + polymyxin B/colistin hoặc minocyclin/tigecyclin; hội chẩn','Nhiễm khuẩn nặng không có thuốc: hội chẩn, chuyển tuyến'])+
 H.h('B. Khi buộc dùng polymyxin')+s('polymyxin19')+H.ul(['Ưu tiên '+d('md_polyb','polymyxin B')+' (không chỉnh theo thận), trừ nhiễm khuẩn tiết niệu',d('md_colis','Colistin')+': liều nạp 300 mg CBA, duy trì theo CrCl '+H.c('colis','Tính liều colistin'),'Độc thận rất thường gặp; độc thần kinh (dị cảm, yếu cơ, ngừng thở)','Không dùng polymyxin đơn trị'])+
 H.h('C. Chức năng thận')+H.tb(['Chế độ','Cách chỉnh'],[['Bệnh thận mạn ổn định','CrCl'],['AKI','Ngày đầu đầy đủ; chỉnh lại sau 24–48 giờ'],['Lọc máu ngắt quãng','Dùng sau lọc'],['CRRT','Liều cao hơn theo cường độ lọc – hội chẩn dược/TDM'],['Tăng thanh thải (CrCl ≥ 120–130)','Một số thuốc cần tăng liều (cefiderocol) – chờ kiểm duyệt']])+
 H.h('D. Kháng sinh khí dung')+H.p('IDSA 2026: không ưu tiên thường quy kháng sinh khí dung trong viêm phổi DTR.'+s('idsa_amr26')),
8:H.p('Chạm tên thuốc để mở bảng theo cơ chế kháng. Nhiều thuốc mới cần kiểm tra lưu hành và danh mục.')+H.tb(['Nhóm','Thuốc'],[['Carbapenem',d('md_mero')+' · '+d('md_imip')+' · '+d('md_ertap')],['Cephalosporin',d('md_cefep')+' · '+d('md_cefid')],['Beta-lactam + ức chế mới',d('md_cazavi')+' · '+d('md_merovab')+' · '+d('md_imirel')+' · '+d('md_aztavi')+' · '+d('md_ctz')+' · '+d('md_suldur')],['Monobactam',d('md_aztreo')],['Liều cao / cầu nối',d('md_ampsul')+' · '+d('md_polyb')+' · '+d('md_colis')+' · '+d('md_mino')+' · '+d('md_tige')],['Gram dương',d('md_vanco')+' · '+d('md_linez')]])+H.p('Tốc độ truyền kéo dài: '+H.c('pump','Tính tốc độ bơm')+'.'),
9:H.h('Không đáp ứng')+s('idsa_amr26')+H.tb(['Nguyên nhân','Việc cần làm'],[['Kháng xuất hiện trong điều trị (CZA, IMR)','Cấy lại, MIC mới, carbapenemase'],['Cơ chế kháng chưa xác định đúng','Làm lại xét nghiệm carbapenemase'],['Liều/dược động học','CRRT, tăng thanh thải, phù nề – TDM'],['Ổ chưa kiểm soát','Mủ màng phổi, áp xe, catheter'],['Tác nhân khác','Nấm, virus, đồng nhiễm']])+H.h('Tái phát')+H.ul(['Cấy lại; so sánh MIC','Kiểm soát nhiễm khuẩn, cách ly tiếp xúc','Xem lại thời gian điều trị']),
10:H.h('Theo dõi')+H.tb(['Nội dung','Tần suất'],[['Sốt, oxy hóa, huyết động','Hằng ngày'],['Creatinin','Hằng ngày (polymyxin, aminoglycosid, vancomycin)'],['Thần kinh: dị cảm, yếu cơ','Hằng ngày khi dùng polymyxin'],['Công thức máu','Linezolid, beta-lactam kéo dài'],['Men gan','Tigecyclin, aztreonam']])+H.h('Thời gian')+H.ul(['Thường 7 ngày khi đáp ứng tốt (như HAP/VAP)','CRAB: 7–14 ngày theo đáp ứng','Ngừng thuốc phối hợp khi không còn chỉ định'])+H.h('Kiểm soát nhiễm khuẩn')+H.ul(['Cách ly tiếp xúc, vệ sinh tay','Báo khoa Kiểm soát nhiễm khuẩn','Chương trình quản lý kháng sinh'])},
treeIntro:H.p('Sơ đồ chọn kháng sinh theo tác nhân và cơ chế kháng (IDSA 2024/2026).'),
tree:{start:'q0',n:{
 q0:{short:'Nhiễm khuẩn thật?',q:'Có viêm phổi mới (thâm nhiễm mới + biểu hiện nhiễm trùng)?',y:'q1',n:'e_col'},
 q1:{short:'Enterobacterales kháng carbapenem?',q:'Tác nhân là Enterobacterales kháng carbapenem (CRE)?',y:'q2',n:'q4'},
 q2:{short:'KPC / OXA-48',q:'Carbapenemase là KPC hoặc OXA-48-like?',y:'e_kpc',n:'q3',u:'e_cre'},
 q3:{short:'MBL',q:'Carbapenemase là MBL (NDM, VIM, IMP)?',y:'e_mbl',n:'e_cre',u:'e_cre'},
 q4:{short:'CRAB',q:'Tác nhân là A. baumannii kháng carbapenem?',y:'e_crab',n:'q5'},
 q5:{short:'DTR-PA',q:'Tác nhân là P. aeruginosa DTR?',y:'e_dtr',n:'q6'},
 q6:{short:'S. maltophilia',q:'Tác nhân là S. maltophilia?',y:'e_steno',n:'e_esbl'},
 e_col:{dx:'Định cư',next:'Theo dõi lâm sàng, kiểm soát nhiễm khuẩn',tx:'Không điều trị kháng sinh',re:'Khi có biểu hiện nhiễm trùng',esc:'Viêm phổi mới → cấy lại, điều trị',sec:4},
 e_kpc:{dx:'CRE sinh KPC/OXA-48',next:'Kháng sinh đồ thuốc mới',tx:'KPC: CZA/MVB/IMR; OXA-48: CZA',re:'48–72 giờ',esc:'Không đáp ứng → cấy lại',sec:6,drugs:['md_cazavi','md_merovab']},
 e_mbl:{dx:'CRE sinh MBL (NDM…)',next:'Kiểm tra có aztreonam/avibactam hoặc CZA + aztreonam',tx:'Aztreonam/avibactam hoặc CZA + aztreonam; cefiderocol',re:'48–72 giờ',esc:'Không có thuốc → chuyển tuyến',sec:6,drugs:['md_aztavi','md_cazavi','md_aztreo']},
 e_cre:{dx:'CRE chưa rõ cơ chế',next:'Làm xét nghiệm carbapenemase NGAY',tx:'Tạm thời theo dịch tễ cơ chế của đơn vị; hội chẩn nhiễm khuẩn',re:'Khi có kết quả',esc:'Nặng',sec:6},
 e_crab:{dx:'CRAB xâm lấn',next:'Kiểm tra sulbactam/durlobactam',tx:'Sulbactam/durlobactam + carbapenem; không có: ampicillin-sulbactam liều cao + polymyxin B/minocyclin',re:'48–72 giờ',esc:'Hội chẩn, chuyển tuyến',sec:6,drugs:['md_suldur','md_ampsul','md_polyb']},
 e_dtr:{dx:'P. aeruginosa DTR',next:'MIC thuốc mới; carbapenemase',tx:'Ceftolozan/tazobactam; thay thế CZA, IMR, cefiderocol',re:'48–72 giờ; cấy lại khi xấu',esc:'Nặng',sec:6,drugs:['md_ctz','md_cazavi']},
 e_steno:{dx:'S. maltophilia xâm lấn',next:'Kháng sinh đồ',tx:'Cefiderocol; thay thế aztreonam/avibactam + thuốc thứ hai',re:'48–72 giờ',esc:'Nặng',sec:6,drugs:['md_cefid','md_mino']},
 e_esbl:{dx:'ESBL / AmpC / MRSA',next:'Kháng sinh đồ, MIC cefepim',tx:'ESBL: meropenem; AmpC: cefepim (MIC ≤ 8, không ESBL); MRSA: vancomycin/linezolid',re:'48–72 giờ: chuyển uống nếu nhạy',esc:'Không đáp ứng',sec:6,drugs:['md_mero','md_cefep','md_vanco']}}},
cases:[
 {title:'K. pneumoniae kháng carbapenem trong VAP',steps:[
  {h:'Bệnh cảnh',t:'Nam 58 tuổi, VAP ngày 9, sốc, noradrenalin 0,2 µg/kg/phút. Dịch hút nội khí quản: K. pneumoniae kháng meropenem. Xét nghiệm carbapenemase: NDM dương tính. CrCl 55 mL/phút.',ask:{q:'Kháng sinh?',o:[
   ['Aztreonam/avibactam, hoặc ceftazidim/avibactam + aztreonam truyền cùng lúc',true,'MBL không bị avibactam ức chế; aztreonam bền với MBL, avibactam bảo vệ khỏi ESBL/AmpC đi kèm.'],
   ['Ceftazidim/avibactam đơn độc',false,'MBL thủy phân ceftazidim.'],
   ['Meropenem/vaborbactam',false,'Vaborbactam không tác dụng trên MBL.']]}},
  {h:'Cơ sở không có aztreonam/avibactam',t:'Có ceftazidim/avibactam và aztreonam.',ask:{q:'Cách dùng?',o:[
   ['Ceftazidim/avibactam 2,5 g mỗi 8 giờ truyền 3 giờ + aztreonam 2 g mỗi 8 giờ truyền cùng thời điểm; chỉnh theo CrCl',true,'Theo IDSA.'],
   ['Dùng aztreonam đơn độc',false,'NDM thường kèm ESBL/AmpC thủy phân aztreonam.']]}}]},
 {title:'CRAB khi không có sulbactam/durlobactam',steps:[
  {h:'Bệnh cảnh',t:'Nữ 66 tuổi, HAP ngày 12, A. baumannii kháng carbapenem, nhạy colistin, minocyclin. Không có sulbactam/durlobactam. Creatinin 140 µmol/L.',ask:{q:'Phác đồ?',o:[
   ['Ampicillin-sulbactam liều cao + polymyxin B (hoặc minocyclin); hội chẩn nhiễm khuẩn',true,'Phác đồ cầu nối theo IDSA.'],
   ['Colistin đơn trị',false,'Không dùng polymyxin đơn trị.']]}},
  {h:'Chọn polymyxin',t:'Có cả colistin và polymyxin B.',ask:{q:'Ưu tiên?',o:[
   ['Polymyxin B – không chỉnh theo thận, độc thận ít hơn',true,'Đồng thuận 2019 (trừ nhiễm khuẩn tiết niệu).'],
   ['Colistin vì rẻ, dùng đơn vị mg CMS',false,'Dễ nhầm đơn vị; ghi rõ mg CBA/MIU.']]}}]}],
pearls:['Biết cơ chế carbapenemase trước khi chọn thuốc mới: KPC ≠ MBL ≠ OXA-48.','MBL: aztreonam + avibactam – không bao giờ CZA đơn độc.','ESBL ngoài tiết niệu: carbapenem, dù piperacillin-tazobactam báo nhạy.','Polymyxin B ưu tiên hơn colistin; colistin luôn ghi rõ đơn vị.','Định cư không cần điều trị.'],
refs:[['idsa_amr24','IDSA 2024 – bảng liều'],['idsa_amr26','Bảng 1 liều; ESBL, AmpC, CRE, DTR, CRAB, S. maltophilia (đọc 23/12/2026)'],['polymyxin19','Đồng thuận polymyxin 2019'],['ats_hap16','IDSA/ATS 2016'],['vanco20','Vancomycin AUC 2020']],
pending:['Khả năng tiếp cận thuốc mới tại Việt Nam','Liều ampicillin-sulbactam liều cao theo CrCl','Phối hợp cho S. maltophilia khi không có cefiderocol','Liều tăng thanh thải thận']
};
LEC.register('mdrp');
})();
