/* ===== BÀI GIẢNG: VIÊM ĐƯỜNG MẬT CẤP (mã 'cholang') – v2.12.0 – Bản dự thảo ===== */
(()=>{const H=LEC.H,s=H.s,d=H.d,G=LEC.G;
const A=(k,ctx,ind,x)=>G(k,'viêm đường mật cấp – '+ctx,ind,Object.assign({wt:'Liều cố định; chỉnh theo CrCl',src:['tg18','tg18mx']},x||{}));
Object.assign(LECD,{
 cg_ceftri:A('ceftri','độ I–II cộng đồng','Độ I–II (± metronidazol)',{start:'2 g TM 1 lần/ngày',dur:'4–7 ngày sau kiểm soát nguồn'}),
 cg_cefaz:A('cefaz','độ I cộng đồng','Độ I',{start:'2 g TM mỗi 8 giờ'}),
 cg_piptazo:A('piptazo','độ II–III, liên quan chăm sóc y tế, nguy cơ Pseudomonas','Độ II–III',{start:'4,5 g TM mỗi 6 giờ (truyền kéo dài khi phù hợp)',dur:'4–7 ngày sau kiểm soát nguồn'}),
 cg_cefep:A('cefep','độ III/Pseudomonas – phối hợp metronidazol','Độ III',{start:'2 g TM mỗi 8 giờ'}),
 cg_mero:A('mero','độ III/sốc, nguy cơ ESBL','Độ III',{start:'1 g TM mỗi 8 giờ'}),
 cg_ertap:A('ertap','nguy cơ ESBL độ I–II','ESBL',{start:'1 g TM 1 lần/ngày'}),
 cg_met:A('met','phủ kỵ khí (nối mật – ruột, phối hợp cephalosporin/quinolon)','Phối hợp',{start:'500 mg TM mỗi 8 giờ'}),
 cg_vanco:A('vanco','độ III/liên quan chăm sóc y tế – phủ Enterococcus','Thêm vào phác đồ độ III',{wt:'Cân nặng thực tế (mg/kg); chỉnh theo nồng độ/AUC'}),
 cg_cipro:A('cipro','dị ứng beta-lactam (+ metronidazol)','Dị ứng beta-lactam',{start:'400 mg TM mỗi 12 giờ'}),
 cg_norepi:{rx:'norepi',ctx:'Bối cảnh: viêm đường mật độ III có sốc nhiễm khuẩn',ind:'Tụt HA sau bù dịch',wt:'Liều µg/kg/phút – cân nặng thực tế',src:['tg18mx']}
});
LEC.cholang={title:'Viêm đường mật cấp',upd:'23/12/2026',
quick:{
 alarm:['Sốc (tam chứng Charcot + tụt HA + rối loạn ý thức = ngũ chứng Reynolds)','Rối loạn ý thức','Creatinin tăng, thiểu niệu','INR > 1,5, tiểu cầu < 100 G/L','Tuổi ≥ 75, sốt ≥ 39°C (tiêu chí độ II)'],
 now:['Cấy máu → kháng sinh (trong 1 giờ nếu sốc)','Hồi sức dịch; '+d('cg_norepi','noradrenalin')+' nếu tụt HA sau dịch','Siêu âm/CT; MRCP khi chưa rõ','Phân độ Tokyo 2018 → quyết định thời điểm dẫn lưu đường mật'],
 labs:['Bilirubin, ALP, GGT, AST/ALT','Bạch cầu, CRP, procalcitonin','Creatinin, INR, tiểu cầu, lactat, khí máu','Lipase (viêm tụy do sỏi)'],
 tx:['Độ I: '+d('cg_ceftri','ceftriaxone')+'/'+d('cg_cefaz','cefazolin')+'; dẫn lưu nếu không đáp ứng 24 giờ','Độ II: '+d('cg_piptazo','piperacillin-tazobactam')+' hoặc ceftriaxone ± '+d('cg_met','metronidazol')+' + DẪN LƯU SỚM (ERCP trong 48 giờ)','Độ III: kháng sinh phổ rộng + '+d('cg_vanco','vancomycin')+' + dẫn lưu KHẨN khi huyết động cho phép'],
 avoid:['Trì hoãn dẫn lưu ở độ II–III','Cố lấy hết sỏi khi bệnh nhân không ổn định (chỉ cần đặt stent/dẫn lưu)','Kéo dài kháng sinh quá 4–7 ngày sau kiểm soát nguồn (trừ Enterococcus/Streptococcus trong máu)','Quinolon theo kinh nghiệm khi kháng cao'],
 call:['Tiêu hóa can thiệp: ERCP','Chẩn đoán hình ảnh can thiệp: dẫn lưu qua da (PTBD) khi không ERCP được','Chuyển tuyến: không có ERCP và độ II–III (sau liều kháng sinh đầu)'],
 icu:['Độ III','Sốc nhiễm khuẩn']},
s:{
1:H.h('Tiêu chuẩn Tokyo 2018')+s('tg18dx')+H.tb(['Nhóm','Tiêu chí'],[['A – Viêm toàn thân','Sốt > 38°C/rét run; xét nghiệm viêm (bạch cầu, CRP)'],['B – Ứ mật','Vàng da (bilirubin ≥ 2 mg/dL ≈ 34 µmol/L); men gan > 1,5 lần giới hạn trên'],['C – Hình ảnh','Giãn đường mật; bằng chứng nguyên nhân (sỏi, hẹp, stent)']])+H.p('Nghi ngờ: A + B hoặc A + C. Xác định: A + B + C.')+H.h('Nguyên nhân')+H.ul(['Sỏi ống mật chủ (thường gặp nhất)','Hẹp lành tính/ác tính (u đầu tụy, u đường mật)','Stent tắc, sau ERCP','Ký sinh trùng (sán lá gan)']),
2:s('tg18mx')+H.ol(['Huyết động – hồi sức','Cấy máu, kháng sinh','Phân độ','Hình ảnh xác định tắc nghẽn và nguyên nhân','Dẫn lưu đường mật theo độ','Điều trị nguyên nhân khi ổn định'])+H.tb(['Tình trạng','Hướng'],[['Độ III','Hồi sức + dẫn lưu khẩn'],['Độ II','Dẫn lưu sớm'],['Độ I','Kháng sinh; dẫn lưu nếu không đáp ứng 24 giờ']]),
3:H.tb(['Xét nghiệm','Chỉ định','Giá trị','Ý nghĩa','Hướng xử trí'],[
  ['Bilirubin, ALP, GGT, AST/ALT','Mọi bệnh nhân','Bilirubin ≥ 5 mg/dL: tiêu chí độ II','Ứ mật','—'],
  ['Bạch cầu, CRP','Mọi bệnh nhân','Bạch cầu > 12 hoặc < 4 G/L: tiêu chí độ II','Viêm','—'],
  ['Albumin','Mọi bệnh nhân','< 0,7 lần giới hạn dưới: tiêu chí độ II','Phân độ','—'],
  ['Creatinin, INR, tiểu cầu, PaO₂/FiO₂','Mọi bệnh nhân','Theo tiêu chí độ III','Suy cơ quan','Hồi sức'],
  ['Cấy máu (trước kháng sinh)','Mọi bệnh nhân','—','Vi khuẩn','Xuống thang'],
  ['Cấy dịch mật','Khi ERCP/PTBD','—','Vi khuẩn','—'],
  ['Siêu âm bụng','Đầu tay','Giãn đường mật trong/ngoài gan','Tắc nghẽn','CT/MRCP'],
  ['CT có cản quang','Nghi u, áp xe gan, biến chứng','—','Nguyên nhân','Thận trọng ở AKI'],
  ['MRCP/EUS','Chẩn đoán chưa rõ, chưa cần dẫn lưu khẩn','—','Sỏi ống mật chủ, hẹp','ERCP điều trị'],
  ['Lipase','Đau lan lưng','—','Viêm tụy kèm','Bài Viêm tụy cấp']]),
4:H.h('Chẩn đoán phân biệt')+H.tb(['Bệnh','Phân biệt'],[['Viêm túi mật cấp','Không giãn đường mật, bilirubin thường bình thường'],['Áp xe gan','CT'],['Viêm gan cấp','Men gan rất cao, không giãn đường mật'],['Viêm tụy cấp','Lipase, CT'],['Nhiễm khuẩn huyết nguồn khác','Không ứ mật']]),
5:H.h('Phân độ Tokyo 2018')+s('tg18mx')+H.tb(['Độ','Tiêu chí'],[['III (nặng)','Suy ≥ 1 cơ quan: tim mạch (vận mạch), thần kinh, hô hấp (PaO₂/FiO₂ < 300), thận (thiểu niệu, creatinin > 2 mg/dL), gan (INR > 1,5), huyết học (tiểu cầu < 100 G/L)'],['II (vừa)','≥ 2 trong: bạch cầu > 12 hoặc < 4 G/L; sốt ≥ 39°C; tuổi ≥ 75; bilirubin ≥ 5 mg/dL; albumin < 0,7 lần giới hạn dưới'],['I (nhẹ)','Không đủ II/III']]),
6:H.h('0–1 giờ')+H.ul(['Cấy máu; kháng sinh theo độ (mục 08) – trong 1 giờ nếu sốc','Dịch tinh thể; '+d('cg_norepi','noradrenalin')+' khi tụt HA sau dịch'])+H.h('Thời điểm dẫn lưu')+H.tb(['Độ','Dẫn lưu'],[['III','KHẨN ngay khi huyết động cho phép: ERCP đặt stent/dẫn lưu mũi – mật; không cố lấy hết sỏi'],['II','Sớm: ERCP trong 48 giờ (ASGE 2021)'+s('asge21')+'; không ERCP được → PTBD'],['I','Kháng sinh; dẫn lưu nếu không đáp ứng sau 24 giờ; điều trị nguyên nhân (ERCP lấy sỏi) khi ổn định']]),
7:s('tg18')+s('idsa_amr26')+H.tb(['Bối cảnh','Xử trí'],[
  ['Nguy cơ ESBL',d('cg_ertap','Ertapenem')+' (độ I–II), '+d('cg_mero','meropenem')+' (độ III/sốc)'],
  ['Nguy cơ Pseudomonas (stent, nằm viện, kháng sinh gần đây)',d('cg_piptazo','Piperacillin-tazobactam')+', '+d('cg_cefep','cefepim')+' + metronidazol, meropenem'],
  ['Độ III/liên quan chăm sóc y tế','Thêm '+d('cg_vanco','vancomycin')+' (Enterococcus); linezolid/daptomycin nếu VRE'],
  ['Dị ứng beta-lactam',d('cg_cipro','Ciprofloxacin')+' + metronidazol (khi kháng thấp) hoặc aztreonam + metronidazol'],
  ['Cơ sở không có ERCP','Độ II–III: chuyển tuyến sau hồi sức và liều kháng sinh đầu; không chuyển được → PTBD'],
  ['Viêm tụy do sỏi kèm viêm đường mật','ERCP trong 24 giờ (bài Viêm tụy cấp)'],
  ['Hẹp ác tính','Dẫn lưu (stent) + hội chẩn ung bướu']])+
 H.h('Cá thể hóa')+H.tb(['Đối tượng','Điều chỉnh'],[['Người cao tuổi','Tuổi ≥ 75 là tiêu chí độ II; triệu chứng không điển hình'],['Suy tim','Dịch thận trọng'],['Bệnh thận mạn/AKI','Chỉnh kháng sinh theo CrCl '+H.c('crcl','Tính')+'; tránh cản quang không cần'],['Xơ gan','Rối loạn đông – cân nhắc khi cắt cơ vòng'],['ĐTĐ','Kiểm soát đường huyết'],['Có thai','ERCP giảm tia X; hội chẩn']]),
8:H.p('Chạm tên thuốc – liều theo bối cảnh viêm đường mật. Tốc độ bơm vận mạch: '+H.c('pump','Công cụ bơm tiêm'))+H.tb(['Độ','Kháng sinh (chọn MỘT)'],[['I cộng đồng',d('cg_cefaz')+' · '+d('cg_ceftri')+' · '+d('cg_ertap')],['II cộng đồng',d('cg_piptazo')+' · '+d('cg_ceftri')+' ± '+d('cg_met')+' · '+d('cg_ertap')],['III/liên quan chăm sóc y tế',d('cg_piptazo')+' · '+d('cg_cefep')+' + '+d('cg_met')+' · '+d('cg_mero')+' + '+d('cg_vanco')],['Dị ứng',d('cg_cipro')+' + '+d('cg_met')],['Sốc',d('cg_norepi')]])+H.box('caut','Thời gian: 4–7 ngày sau kiểm soát nguồn (tổng quan 12/2026 ủng hộ đợt ngắn sau khi dẫn lưu tốt, thời gian tối ưu chưa rõ); Enterococcus/Streptococcus trong máu ≥ 2 tuần. Xuống thang theo cấy; chuyển uống khi ổn định.'),
9:s('tg18mx')+H.tb(['Tình huống','Hướng'],[['Không đáp ứng sau dẫn lưu','Kiểm tra dẫn lưu thông; áp xe gan; vi khuẩn kháng'],['Tái phát','Sỏi sót, hẹp, stent tắc → ERCP lại'],['Sốt kéo dài','CT tìm áp xe']]),
10:H.tb(['Nội dung','Khi nào'],[['Lâm sàng, bạch cầu, bilirubin, creatinin','24 giờ'],['ERCP lấy sỏi hoàn toàn','Khi ổn định nếu chỉ đặt stent tạm'],['Cắt túi mật','Khi có sỏi túi mật kèm']])+H.h('Quay lại ngay khi')+H.ul(['Sốt, rét run, vàng da tái phát']),
13:''},
treeIntro:H.p('Sơ đồ phân độ – thời điểm dẫn lưu.'),
tree:{start:'q1',n:{
 q1:{short:'Chẩn đoán',q:'Đủ tiêu chuẩn Tokyo (A + B + C, hoặc nghi ngờ cao)?',y:'q2',n:'e_dx',u:'e_dx'},
 q2:{short:'Độ III',q:'Có suy ≥ 1 cơ quan?',y:'e_g3',n:'q3'},
 q3:{short:'Độ II',q:'≥ 2 tiêu chí độ II?',y:'e_g2',n:'e_g1'},
 e_dx:{dx:'Chưa xác định',next:'Siêu âm, men gan, bilirubin; MRCP',tx:'—',re:'—',esc:'—',sec:3},
 e_g3:{dx:'Viêm đường mật độ III',next:'Hồi sức; ERCP dẫn lưu khẩn',tx:'Kháng sinh phổ rộng + vancomycin; vận mạch',re:'Liên tục',esc:'Hồi sức; PTBD nếu ERCP không được',sec:6,drugs:['cg_piptazo','cg_mero','cg_vanco','cg_norepi']},
 e_g2:{dx:'Viêm đường mật độ II',next:'ERCP trong 48 giờ',tx:'Kháng sinh độ II',re:'24 giờ',esc:'Xấu đi → độ III',sec:6,drugs:['cg_piptazo','cg_ceftri','cg_met']},
 e_g1:{dx:'Viêm đường mật độ I',next:'Kháng sinh; đánh giá đáp ứng 24 giờ',tx:'Ceftriaxone/cefazolin; ERCP lấy sỏi khi ổn định',re:'24 giờ',esc:'Không đáp ứng → dẫn lưu',sec:6,drugs:['cg_ceftri','cg_cefaz']}}},
cases:[
 {title:'Ngũ chứng Reynolds',steps:[
  {h:'Bệnh cảnh',t:'Nam 79 tuổi, sốt rét run, vàng da, lú lẫn, HA 80/50 sau 2 L dịch. Siêu âm: giãn đường mật, sỏi ống mật chủ.',ask:{q:'Phân độ và ưu tiên?',o:[
   ['Độ III; kháng sinh phổ rộng trong 1 giờ + vancomycin, noradrenalin, ERCP dẫn lưu khẩn (đặt stent, không cố lấy sỏi)',true,'Kiểm soát nguồn là điều trị quyết định.'],
   ['Kháng sinh 3 ngày rồi mới ERCP',false,'Trì hoãn dẫn lưu ở độ III làm tăng tử vong.']]}}]},
 {title:'Cơ sở không có ERCP',steps:[
  {h:'Bệnh cảnh',t:'Nữ 68 tuổi, viêm đường mật độ II tại bệnh viện tuyến huyện không có ERCP.',ask:{q:'Xử trí?',o:[
   ['Cấy máu, kháng sinh liều đầu, hồi sức, chuyển tuyến có ERCP; không chuyển được → PTBD',true,'Dẫn lưu sớm là bắt buộc ở độ II.'],
   ['Điều trị kháng sinh tại chỗ đến khi hết sốt',false,'Bỏ lỡ dẫn lưu.']]}}]}],
pearls:['Viêm đường mật là "áp xe trong ống" – dẫn lưu là điều trị chính.','Độ III: đặt stent, không cố lấy sỏi.','Tuổi ≥ 75 đã là một tiêu chí độ II.','Kháng sinh 4–7 ngày sau kiểm soát nguồn.','Không có ERCP: chuyển tuyến sớm hoặc PTBD.'],
refs:[['tg18dx','Chẩn đoán, phân độ'],['tg18mx','Lưu đồ, thời điểm dẫn lưu'],['tg18','Kháng sinh; vẫn là bản Tokyo hiện hành khi kiểm tra 23/12/2026'],['ueg_chol26','Tổng quan 12/2026: phân độ Tokyo, thời gian kháng sinh'],['asge21','ERCP trong viêm đường mật'],['idsa_amr26','Vi khuẩn đa kháng']],
pending:['Đợt kháng sinh dưới 4 ngày sau dẫn lưu: chưa đủ dữ liệu để đưa vào phác đồ','Liều vancomycin theo AUC – dùng công cụ vancomycin của ứng dụng; dịch tễ kháng thuốc tại đơn vị']
};
LEC.register('cholang');
})();
